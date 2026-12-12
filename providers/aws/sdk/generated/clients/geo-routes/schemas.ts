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
  Schema_isPattern(
    new globalThis.RegExp(
      "^([1-2][0-9]{3})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]|60)(\\.[0-9]{0,9})?(Z|[+-]([01][0-9]|2[0-3]):[0-5][0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Z]{2}|[A-Z]{3})$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^,;!]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](Z|[+-]([0-1]?[0-9]|2[0-3]):[0-5][0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("#[0-9A-Fa-f]{6}", "u")),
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

export const IsolineAllowOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hot: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Hov: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "IsolineAllowOptions" }),
);

export type IsolineAllowOptions = typeof IsolineAllowOptions.Type;

export const GeometryFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeometryFormat" }),
);

export type GeometryFormat = typeof GeometryFormat.Type;

export const IsolineGranularityOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(31).annotate({
            expected: "a value greater than or equal to 31",
          }),
        ),
      ),
    ),
    MaxResolution: Schema_optionalKey(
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
  }).annotate({ identifier: "IsolineGranularityOptions" }),
);

export type IsolineGranularityOptions = typeof IsolineGranularityOptions.Type;

export const IsolineOptimizationObjective = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "IsolineOptimizationObjective" }),
);

export type IsolineOptimizationObjective =
  typeof IsolineOptimizationObjective.Type;

export const RoutingObjective = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoutingObjective" }),
);

export type RoutingObjective = typeof RoutingObjective.Type;

export const IsolineThresholds = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "password", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(300000).annotate({
              expected: "a value less than or equal to 300000",
            }),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "password", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10800).annotate({
              expected: "a value less than or equal to 10800",
            }),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "IsolineThresholds" }),
);

export type IsolineThresholds = typeof IsolineThresholds.Type;

export const IsolineTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsolineTravelMode" }),
);

export type IsolineTravelMode = typeof IsolineTravelMode.Type;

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

export const RouteMatrixAllowOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hot: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Hov: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteMatrixAllowOptions", format: "password" }),
);

export type RouteMatrixAllowOptions = typeof RouteMatrixAllowOptions.Type;

export const RouteMatrixExclusionOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Countries: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "RouteMatrixExclusionOptions" }),
);

export type RouteMatrixExclusionOptions =
  typeof RouteMatrixExclusionOptions.Type;

export const RouteMatrixTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteMatrixTravelMode" }),
);

export type RouteMatrixTravelMode = typeof RouteMatrixTravelMode.Type;

export const RouteAllowOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hot: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Hov: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteAllowOptions" }),
);

export type RouteAllowOptions = typeof RouteAllowOptions.Type;

export const RouteExclusionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Countries: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(3),
        schemaPattern_2,
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "RouteExclusionOptions" }),
);

export type RouteExclusionOptions = typeof RouteExclusionOptions.Type;

export const MeasurementSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MeasurementSystem" }),
);

export type MeasurementSystem = typeof MeasurementSystem.Type;

export const RouteLegAdditionalFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteLegAdditionalFeature",
    format: "password",
  }),
);

export type RouteLegAdditionalFeature = typeof RouteLegAdditionalFeature.Type;

export const RouteSpanAdditionalFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteSpanAdditionalFeature" }),
);

export type RouteSpanAdditionalFeature = typeof RouteSpanAdditionalFeature.Type;

export const RouteTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTravelMode" }),
);

export type RouteTravelMode = typeof RouteTravelMode.Type;

export const RouteTravelStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTravelStepType" }),
);

export type RouteTravelStepType = typeof RouteTravelStepType.Type;

export const WaypointOptimizationExclusionOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Countries: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "WaypointOptimizationExclusionOptions" }),
  );

export type WaypointOptimizationExclusionOptions =
  typeof WaypointOptimizationExclusionOptions.Type;

export const WaypointOptimizationSequencingObjective =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "WaypointOptimizationSequencingObjective",
    }),
  );

export type WaypointOptimizationSequencingObjective =
  typeof WaypointOptimizationSequencingObjective.Type;

export const WaypointOptimizationOriginOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "WaypointOptimizationOriginOptions" }),
  );

export type WaypointOptimizationOriginOptions =
  typeof WaypointOptimizationOriginOptions.Type;

export const WaypointOptimizationTravelMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "WaypointOptimizationTravelMode" }),
);

export type WaypointOptimizationTravelMode =
  typeof WaypointOptimizationTravelMode.Type;

export const WaypointOptimizationConnection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Distance: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      From: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      RestDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      To: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      TravelDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      WaitDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "WaypointOptimizationConnection" }),
);

export type WaypointOptimizationConnection =
  typeof WaypointOptimizationConnection.Type;

export const WaypointOptimizationOptimizedWaypoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ArrivalTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern),
        ),
      ),
      ClusterIndex: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      DepartureTime: Schema_String.annotate({ format: "password" }).check(
        schemaPattern,
      ),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    }).annotate({ identifier: "WaypointOptimizationOptimizedWaypoint" }),
  );

export type WaypointOptimizationOptimizedWaypoint =
  typeof WaypointOptimizationOptimizedWaypoint.Type;

export const WaypointOptimizationTimeBreakdown =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RestDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      ServiceDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      TravelDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      WaitDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "WaypointOptimizationTimeBreakdown" }),
  );

export type WaypointOptimizationTimeBreakdown =
  typeof WaypointOptimizationTimeBreakdown.Type;

export const RoadSnapTracePoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Speed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RoadSnapTracePoint" }),
);

export type RoadSnapTracePoint = typeof RoadSnapTracePoint.Type;

export const RoadSnapTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoadSnapTravelMode" }),
);

export type RoadSnapTravelMode = typeof RoadSnapTravelMode.Type;

export const RoadSnapSnappedGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ).check(Schema_isMinLength(2)),
      ),
    ),
    Polyline: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "RoadSnapSnappedGeometry" }),
);

export type RoadSnapSnappedGeometry = typeof RoadSnapSnappedGeometry.Type;

export const RoadSnapSnappedTracePoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Confidence: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    OriginalPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    SnappedPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
  }).annotate({ identifier: "RoadSnapSnappedTracePoint" }),
);

export type RoadSnapSnappedTracePoint = typeof RoadSnapSnappedTracePoint.Type;

export const TrafficUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrafficUsage" }),
);

export type TrafficUsage = typeof TrafficUsage.Type;

export const IsolineShapeGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Polygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            )
              .annotate({ format: "password" })
              .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(4)),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    PolylinePolygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "IsolineShapeGeometry" }),
);

export type IsolineShapeGeometry = typeof IsolineShapeGeometry.Type;

export const RouteMatrixErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteMatrixErrorCode" }),
);

export type RouteMatrixErrorCode = typeof RouteMatrixErrorCode.Type;

export const RouteDriverScheduleInterval = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DriveDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      RestDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RouteDriverScheduleInterval" }),
);

export type RouteDriverScheduleInterval =
  typeof RouteDriverScheduleInterval.Type;

export const RouteEmissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Co2EmissionClass: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "RouteEmissionType" }),
);

export type RouteEmissionType = typeof RouteEmissionType.Type;

export const RouteTollVehicleCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTollVehicleCategory",
    format: "password",
  }),
);

export type RouteTollVehicleCategory = typeof RouteTollVehicleCategory.Type;

export const RoutePedestrianOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Speed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1.8).annotate({
            expected: "a value greater than or equal to 1.8",
          }),
          Schema_isLessThanOrEqualTo(7.2).annotate({
            expected: "a value less than or equal to 7.2",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RoutePedestrianOptions" }),
);

export type RoutePedestrianOptions = typeof RoutePedestrianOptions.Type;

export const RouteResponseNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteResponseNoticeCode" }),
);

export type RouteResponseNoticeCode = typeof RouteResponseNoticeCode.Type;

export const RouteNoticeImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteNoticeImpact" }),
);

export type RouteNoticeImpact = typeof RouteNoticeImpact.Type;

export const WaypointOptimizationClusteringAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "WaypointOptimizationClusteringAlgorithm",
      format: "password",
    }),
  );

export type WaypointOptimizationClusteringAlgorithm =
  typeof WaypointOptimizationClusteringAlgorithm.Type;

export const WaypointOptimizationDrivingDistanceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DrivingDistance: Schema_Number.annotate({ default: 5 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(50000).annotate({
          expected: "a value less than or equal to 50000",
        }),
      ),
    }).annotate({ identifier: "WaypointOptimizationDrivingDistanceOptions" }),
  );

export type WaypointOptimizationDrivingDistanceOptions =
  typeof WaypointOptimizationDrivingDistanceOptions.Type;

export const WaypointOptimizationRestProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Profile: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(2),
      ),
    }).annotate({ identifier: "WaypointOptimizationRestProfile" }),
);

export type WaypointOptimizationRestProfile =
  typeof WaypointOptimizationRestProfile.Type;

export const WaypointOptimizationServiceTimeTreatment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "WaypointOptimizationServiceTimeTreatment",
      format: "password",
    }),
  );

export type WaypointOptimizationServiceTimeTreatment =
  typeof WaypointOptimizationServiceTimeTreatment.Type;

export const WaypointOptimizationPedestrianOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Speed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1.8).annotate({
              expected: "a value greater than or equal to 1.8",
            }),
            Schema_isLessThanOrEqualTo(7.2).annotate({
              expected: "a value less than or equal to 7.2",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "WaypointOptimizationPedestrianOptions" }),
  );

export type WaypointOptimizationPedestrianOptions =
  typeof WaypointOptimizationPedestrianOptions.Type;

export const RoadSnapNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RoadSnapNoticeCode",
    format: "password",
  }),
);

export type RoadSnapNoticeCode = typeof RoadSnapNoticeCode.Type;

export const IsolineZoneCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsolineZoneCategory" }),
);

export type IsolineZoneCategory = typeof IsolineZoneCategory.Type;

export const MatchingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MatchingStrategy" }),
);

export type MatchingStrategy = typeof MatchingStrategy.Type;

export const SideOfStreetMatchingStrategy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SideOfStreetMatchingStrategy" }),
);

export type SideOfStreetMatchingStrategy =
  typeof SideOfStreetMatchingStrategy.Type;

export const IsolineEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "IsolineEngineType",
    format: "password",
  }),
);

export type IsolineEngineType = typeof IsolineEngineType.Type;

export const IsolineVehicleLicensePlate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastCharacter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
  }).annotate({ identifier: "IsolineVehicleLicensePlate", format: "password" }),
);

export type IsolineVehicleLicensePlate = typeof IsolineVehicleLicensePlate.Type;

export const IsolineHazardousCargoType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "IsolineHazardousCargoType",
    format: "password",
  }),
);

export type IsolineHazardousCargoType = typeof IsolineHazardousCargoType.Type;

export const IsolineTrailerOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AxleCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    TrailerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IsolineTrailerOptions" }),
);

export type IsolineTrailerOptions = typeof IsolineTrailerOptions.Type;

export const IsolineTruckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsolineTruckType" }),
);

export type IsolineTruckType = typeof IsolineTruckType.Type;

export const WeightPerAxleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Single: Schema_optionalKey(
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
    Tandem: Schema_optionalKey(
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
    Triple: Schema_optionalKey(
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
    Quad: Schema_optionalKey(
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
    Quint: Schema_optionalKey(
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
  }).annotate({ identifier: "WeightPerAxleGroup" }),
);

export type WeightPerAxleGroup = typeof WeightPerAxleGroup.Type;

export const IsolineConnectionGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ).check(Schema_isMinLength(2)),
      ),
    ),
    Polyline: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "IsolineConnectionGeometry" }),
);

export type IsolineConnectionGeometry = typeof IsolineConnectionGeometry.Type;

export const RouteMatrixAvoidanceAreaGeometry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BoundingBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      Polygon: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_Array(
                Schema_Number.annotate({ format: "double" }).check(
                  Schema_isFinite(),
                ),
              )
                .annotate({ format: "password" })
                .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
            ).check(Schema_isMinLength(4)),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      PolylinePolygon: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "RouteMatrixAvoidanceAreaGeometry" }),
  );

export type RouteMatrixAvoidanceAreaGeometry =
  typeof RouteMatrixAvoidanceAreaGeometry.Type;

export const RouteMatrixZoneCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteMatrixZoneCategory",
    format: "password",
  }),
);

export type RouteMatrixZoneCategory = typeof RouteMatrixZoneCategory.Type;

export const RouteMatrixAutoCircle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Margin: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200000).annotate({
            expected: "a value less than or equal to 200000",
          }),
        ),
      ),
    ),
    MaxRadius: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200000).annotate({
            expected: "a value less than or equal to 200000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteMatrixAutoCircle" }),
);

export type RouteMatrixAutoCircle = typeof RouteMatrixAutoCircle.Type;

export const Circle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Center: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Radius: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Circle", format: "password" }),
);

export type Circle = typeof Circle.Type;

export const RouteMatrixVehicleLicensePlate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LastCharacter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
        ),
      ),
    }).annotate({
      identifier: "RouteMatrixVehicleLicensePlate",
      format: "password",
    }),
);

export type RouteMatrixVehicleLicensePlate =
  typeof RouteMatrixVehicleLicensePlate.Type;

export const RouteMatrixHazardousCargoType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteMatrixHazardousCargoType",
      format: "password",
    }),
);

export type RouteMatrixHazardousCargoType =
  typeof RouteMatrixHazardousCargoType.Type;

export const RouteMatrixTrailerOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrailerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteMatrixTrailerOptions" }),
);

export type RouteMatrixTrailerOptions = typeof RouteMatrixTrailerOptions.Type;

export const RouteMatrixTruckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteMatrixTruckType",
    format: "password",
  }),
);

export type RouteMatrixTruckType = typeof RouteMatrixTruckType.Type;

export const RouteZoneCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteZoneCategory",
    format: "password",
  }),
);

export type RouteZoneCategory = typeof RouteZoneCategory.Type;

export const RouteEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteEngineType", format: "password" }),
);

export type RouteEngineType = typeof RouteEngineType.Type;

export const RouteVehicleLicensePlate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastCharacter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteVehicleLicensePlate" }),
);

export type RouteVehicleLicensePlate = typeof RouteVehicleLicensePlate.Type;

export const RouteHazardousCargoType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteHazardousCargoType",
    format: "password",
  }),
);

export type RouteHazardousCargoType = typeof RouteHazardousCargoType.Type;

export const RouteTrailerOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AxleCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    TrailerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteTrailerOptions" }),
);

export type RouteTrailerOptions = typeof RouteTrailerOptions.Type;

export const RouteTruckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTruckType", format: "password" }),
);

export type RouteTruckType = typeof RouteTruckType.Type;

export const RouteAccessibilityAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteAccessibilityAttribute",
      format: "password",
    }),
);

export type RouteAccessibilityAttribute =
  typeof RouteAccessibilityAttribute.Type;

export const RouteIntermodalPedestrianOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxDistance: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(6000).annotate({
              expected: "a value less than or equal to 6000",
            }),
          ),
        ),
      ),
      Speed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1.8).annotate({
              expected: "a value greater than or equal to 1.8",
            }),
            Schema_isLessThanOrEqualTo(7.2).annotate({
              expected: "a value less than or equal to 7.2",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteIntermodalPedestrianOptions" }),
  );

export type RouteIntermodalPedestrianOptions =
  typeof RouteIntermodalPedestrianOptions.Type;

export const RouteTransitMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTransitMode",
    format: "password",
  }),
);

export type RouteTransitMode = typeof RouteTransitMode.Type;

export const RouteTransitPedestrianOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxDistance: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(6000).annotate({
              expected: "a value less than or equal to 6000",
            }),
          ),
        ),
      ),
      Speed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1.8).annotate({
              expected: "a value greater than or equal to 1.8",
            }),
            Schema_isLessThanOrEqualTo(7.2).annotate({
              expected: "a value less than or equal to 7.2",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteTransitPedestrianOptions" }),
);

export type RouteTransitPedestrianOptions =
  typeof RouteTransitPedestrianOptions.Type;

export const RouteLegGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ).check(Schema_isMinLength(2)),
      ),
    ),
    Polyline: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteLegGeometry" }),
);

export type RouteLegGeometry = typeof RouteLegGeometry.Type;

export const RouteLegTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteLegTravelMode",
    format: "password",
  }),
);

export type RouteLegTravelMode = typeof RouteLegTravelMode.Type;

export const RouteLegType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteLegType", format: "password" }),
);

export type RouteLegType = typeof RouteLegType.Type;

export const LocalizedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    Value: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "LocalizedString" }),
);

export type LocalizedString = typeof LocalizedString.Type;

export const WaypointOptimizationAvoidanceAreaGeometry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BoundingBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
    }).annotate({ identifier: "WaypointOptimizationAvoidanceAreaGeometry" }),
  );

export type WaypointOptimizationAvoidanceAreaGeometry =
  typeof WaypointOptimizationAvoidanceAreaGeometry.Type;

export const WaypointOptimizationRestCycleDurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RestDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      WorkDuration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "WaypointOptimizationRestCycleDurations" }),
  );

export type WaypointOptimizationRestCycleDurations =
  typeof WaypointOptimizationRestCycleDurations.Type;

export const WaypointOptimizationHazardousCargoType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "WaypointOptimizationHazardousCargoType",
      format: "password",
    }),
  );

export type WaypointOptimizationHazardousCargoType =
  typeof WaypointOptimizationHazardousCargoType.Type;

export const WaypointOptimizationTrailerOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrailerCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(255).annotate({
              expected: "a value less than or equal to 255",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "WaypointOptimizationTrailerOptions" }),
  );

export type WaypointOptimizationTrailerOptions =
  typeof WaypointOptimizationTrailerOptions.Type;

export const WaypointOptimizationTruckType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "WaypointOptimizationTruckType",
      format: "password",
    }),
);

export type WaypointOptimizationTruckType =
  typeof WaypointOptimizationTruckType.Type;

export const WaypointOptimizationConstraint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "WaypointOptimizationConstraint",
      format: "password",
    }),
);

export type WaypointOptimizationConstraint =
  typeof WaypointOptimizationConstraint.Type;

export const RoadSnapHazardousCargoType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RoadSnapHazardousCargoType",
    format: "password",
  }),
);

export type RoadSnapHazardousCargoType = typeof RoadSnapHazardousCargoType.Type;

export const RoadSnapTrailerOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrailerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RoadSnapTrailerOptions" }),
);

export type RoadSnapTrailerOptions = typeof RoadSnapTrailerOptions.Type;

export const Corridor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineString: Schema_Array(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    ).check(Schema_isMinLength(2)),
    Radius: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Corridor", format: "password" }),
);

export type Corridor = typeof Corridor.Type;

export const PolylineCorridor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Polyline: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
    ),
    Radius: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "PolylineCorridor", format: "password" }),
);

export type PolylineCorridor = typeof PolylineCorridor.Type;

export const RouteRentalMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteRentalMode", format: "password" }),
);

export type RouteRentalMode = typeof RouteRentalMode.Type;

export const RouteIntermodalEnabledLegs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteIntermodalEnabledLegs",
    format: "password",
  }),
);

export type RouteIntermodalEnabledLegs = typeof RouteIntermodalEnabledLegs.Type;

export const RouteTaxiMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTaxiMode", format: "password" }),
);

export type RouteTaxiMode = typeof RouteTaxiMode.Type;

export const RouteVehicleMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteVehicleMode",
    format: "password",
  }),
);

export type RouteVehicleMode = typeof RouteVehicleMode.Type;

export const RouteTollSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteTollSystem" }),
);

export type RouteTollSystem = typeof RouteTollSystem.Type;

export const RouteRentalAgency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }),
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteRentalAgency" }),
);

export type RouteRentalAgency = typeof RouteRentalAgency.Type;

export const RouteTaxiAgency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }),
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteTaxiAgency" }),
);

export type RouteTaxiAgency = typeof RouteTaxiAgency.Type;

export const RouteTransitAgency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }),
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteTransitAgency" }),
);

export type RouteTransitAgency = typeof RouteTransitAgency.Type;

export const RouteDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteDirection", format: "password" }),
);

export type RouteDirection = typeof RouteDirection.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek", format: "password" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const RouteFerryAfterTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteFerryAfterTravelStepType",
      format: "password",
    }),
);

export type RouteFerryAfterTravelStepType =
  typeof RouteFerryAfterTravelStepType.Type;

export const RouteFerryPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteFerryPlace" }),
);

export type RouteFerryPlace = typeof RouteFerryPlace.Type;

export const RouteFerryBeforeTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteFerryBeforeTravelStepType",
      format: "password",
    }),
);

export type RouteFerryBeforeTravelStepType =
  typeof RouteFerryBeforeTravelStepType.Type;

export const RouteFerryNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteFerryNoticeCode" }),
);

export type RouteFerryNoticeCode = typeof RouteFerryNoticeCode.Type;

export const RoutePassThroughPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RoutePassThroughPlace" }),
);

export type RoutePassThroughPlace = typeof RoutePassThroughPlace.Type;

export const RouteFerryOverviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Distance: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  }).annotate({ identifier: "RouteFerryOverviewSummary" }),
);

export type RouteFerryOverviewSummary = typeof RouteFerryOverviewSummary.Type;

export const RouteFerryTravelOnlySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RouteFerryTravelOnlySummary" }),
);

export type RouteFerryTravelOnlySummary =
  typeof RouteFerryTravelOnlySummary.Type;

export const RouteFerryTravelStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteFerryTravelStepType",
    format: "password",
  }),
);

export type RouteFerryTravelStepType = typeof RouteFerryTravelStepType.Type;

export const RoutePedestrianAfterTravelStepType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RoutePedestrianAfterTravelStepType",
      format: "password",
    }),
  );

export type RoutePedestrianAfterTravelStepType =
  typeof RoutePedestrianAfterTravelStepType.Type;

export const RoutePedestrianNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoutePedestrianNoticeCode" }),
);

export type RoutePedestrianNoticeCode = typeof RoutePedestrianNoticeCode.Type;

export const RouteSpanDynamicSpeedDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BestCaseSpeed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      TurnDuration: Schema_optionalKey(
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
      TypicalSpeed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteSpanDynamicSpeedDetails" }),
);

export type RouteSpanDynamicSpeedDetails =
  typeof RouteSpanDynamicSpeedDetails.Type;

export const RouteSpanPedestrianAccessAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RouteSpanPedestrianAccessAttribute",
      format: "password",
    }),
  );

export type RouteSpanPedestrianAccessAttribute =
  typeof RouteSpanPedestrianAccessAttribute.Type;

export const RouteSpanRoadAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteSpanRoadAttribute",
    format: "password",
  }),
);

export type RouteSpanRoadAttribute = typeof RouteSpanRoadAttribute.Type;

export const RouteSpanSpeedLimitDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Unlimited: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteSpanSpeedLimitDetails" }),
);

export type RouteSpanSpeedLimitDetails = typeof RouteSpanSpeedLimitDetails.Type;

export const RoutePedestrianOverviewSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Distance: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Duration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RoutePedestrianOverviewSummary" }),
);

export type RoutePedestrianOverviewSummary =
  typeof RoutePedestrianOverviewSummary.Type;

export const RoutePedestrianTravelOnlySummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Duration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RoutePedestrianTravelOnlySummary" }),
  );

export type RoutePedestrianTravelOnlySummary =
  typeof RoutePedestrianTravelOnlySummary.Type;

export const RoutePedestrianTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RoutePedestrianTravelStepType",
      format: "password",
    }),
);

export type RoutePedestrianTravelStepType =
  typeof RoutePedestrianTravelStepType.Type;

export const RouteChargeStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArrivalCharge: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ConsumablePower: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    DesiredCharge: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteChargeStepDetails" }),
);

export type RouteChargeStepDetails = typeof RouteChargeStepDetails.Type;

export const RouteVehicleAfterTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteVehicleAfterTravelStepType",
      format: "password",
    }),
);

export type RouteVehicleAfterTravelStepType =
  typeof RouteVehicleAfterTravelStepType.Type;

export const RouteVehicleIncidentSeverity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteVehicleIncidentSeverity",
      format: "password",
    }),
);

export type RouteVehicleIncidentSeverity =
  typeof RouteVehicleIncidentSeverity.Type;

export const RouteVehicleIncidentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteVehicleIncidentType",
    format: "password",
  }),
);

export type RouteVehicleIncidentType = typeof RouteVehicleIncidentType.Type;

export const RouteVehicleNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteVehicleNoticeCode" }),
);

export type RouteVehicleNoticeCode = typeof RouteVehicleNoticeCode.Type;

export const RouteSpanCarAccessAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteSpanCarAccessAttribute",
      format: "password",
    }),
);

export type RouteSpanCarAccessAttribute =
  typeof RouteSpanCarAccessAttribute.Type;

export const RouteSpanGateAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteSpanGateAttribute",
    format: "password",
  }),
);

export type RouteSpanGateAttribute = typeof RouteSpanGateAttribute.Type;

export const RouteSpanRailwayCrossingAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RouteSpanRailwayCrossingAttribute",
      format: "password",
    }),
  );

export type RouteSpanRailwayCrossingAttribute =
  typeof RouteSpanRailwayCrossingAttribute.Type;

export const RouteSpanScooterAccessAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteSpanScooterAccessAttribute",
      format: "password",
    }),
);

export type RouteSpanScooterAccessAttribute =
  typeof RouteSpanScooterAccessAttribute.Type;

export const RouteSpanTruckAccessAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteSpanTruckAccessAttribute",
      format: "password",
    }),
);

export type RouteSpanTruckAccessAttribute =
  typeof RouteSpanTruckAccessAttribute.Type;

export const RouteVehicleOverviewSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BestCaseDuration: Schema_optionalKey(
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
      Distance: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Duration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      TypicalDuration: Schema_optionalKey(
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
    }).annotate({ identifier: "RouteVehicleOverviewSummary" }),
);

export type RouteVehicleOverviewSummary =
  typeof RouteVehicleOverviewSummary.Type;

export const RouteVehicleTravelOnlySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BestCaseDuration: Schema_optionalKey(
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
      Duration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      TypicalDuration: Schema_optionalKey(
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
    }).annotate({ identifier: "RouteVehicleTravelOnlySummary" }),
);

export type RouteVehicleTravelOnlySummary =
  typeof RouteVehicleTravelOnlySummary.Type;

export const RouteTollPaymentSite = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
  }).annotate({ identifier: "RouteTollPaymentSite" }),
);

export type RouteTollPaymentSite = typeof RouteTollPaymentSite.Type;

export const RouteVehicleTravelStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteVehicleTravelStepType",
    format: "password",
  }),
);

export type RouteVehicleTravelStepType = typeof RouteVehicleTravelStepType.Type;

export const RouteRentalAfterTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteRentalAfterTravelStepType",
      format: "password",
    }),
);

export type RouteRentalAfterTravelStepType =
  typeof RouteRentalAfterTravelStepType.Type;

export const RouteAttributionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteAttributionType",
    format: "password",
  }),
);

export type RouteAttributionType = typeof RouteAttributionType.Type;

export const RouteRentalBeforeTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteRentalBeforeTravelStepType",
      format: "password",
    }),
);

export type RouteRentalBeforeTravelStepType =
  typeof RouteRentalBeforeTravelStepType.Type;

export const RouteWebLinkDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteWebLinkDeviceType",
    format: "password",
  }),
);

export type RouteWebLinkDeviceType = typeof RouteWebLinkDeviceType.Type;

export const RouteRentalOverviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Distance: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  }).annotate({ identifier: "RouteRentalOverviewSummary" }),
);

export type RouteRentalOverviewSummary = typeof RouteRentalOverviewSummary.Type;

export const RouteRentalTravelOnlySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RouteRentalTravelOnlySummary" }),
);

export type RouteRentalTravelOnlySummary =
  typeof RouteRentalTravelOnlySummary.Type;

export const RouteRentalTravelStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteRentalTravelStepType",
    format: "password",
  }),
);

export type RouteRentalTravelStepType = typeof RouteRentalTravelStepType.Type;

export const RouteTaxiAfterTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteTaxiAfterTravelStepType",
      format: "password",
    }),
);

export type RouteTaxiAfterTravelStepType =
  typeof RouteTaxiAfterTravelStepType.Type;

export const RouteTaxiBeforeTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteTaxiBeforeTravelStepType",
      format: "password",
    }),
);

export type RouteTaxiBeforeTravelStepType =
  typeof RouteTaxiBeforeTravelStepType.Type;

export const RouteTaxiNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTaxiNoticeCode" }),
);

export type RouteTaxiNoticeCode = typeof RouteTaxiNoticeCode.Type;

export const RouteTaxiOverviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Distance: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  }).annotate({ identifier: "RouteTaxiOverviewSummary" }),
);

export type RouteTaxiOverviewSummary = typeof RouteTaxiOverviewSummary.Type;

export const RouteTaxiTravelOnlySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  }).annotate({ identifier: "RouteTaxiTravelOnlySummary" }),
);

export type RouteTaxiTravelOnlySummary = typeof RouteTaxiTravelOnlySummary.Type;

export const RouteTaxiTravelStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTaxiTravelStepType",
    format: "password",
  }),
);

export type RouteTaxiTravelStepType = typeof RouteTaxiTravelStepType.Type;

export const RouteTransitAfterTravelStepType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteTransitAfterTravelStepType",
      format: "password",
    }),
);

export type RouteTransitAfterTravelStepType =
  typeof RouteTransitAfterTravelStepType.Type;

export const RouteTransitTripStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTransitTripStatus",
    format: "password",
  }),
);

export type RouteTransitTripStatus = typeof RouteTransitTripStatus.Type;

export const RouteTransitBeforeTravelStepType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RouteTransitBeforeTravelStepType",
      format: "password",
    }),
  );

export type RouteTransitBeforeTravelStepType =
  typeof RouteTransitBeforeTravelStepType.Type;

export const RouteTransitIncidentEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTransitIncidentEffect",
    format: "password",
  }),
);

export type RouteTransitIncidentEffect = typeof RouteTransitIncidentEffect.Type;

export const RouteTransitIncidentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTransitIncidentType",
    format: "password",
  }),
);

export type RouteTransitIncidentType = typeof RouteTransitIncidentType.Type;

export const RouteTransitIntermediateStopAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RouteTransitIntermediateStopAttribute",
      format: "password",
    }),
  );

export type RouteTransitIntermediateStopAttribute =
  typeof RouteTransitIntermediateStopAttribute.Type;

export const RouteTransitNoticeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTransitNoticeCode" }),
);

export type RouteTransitNoticeCode = typeof RouteTransitNoticeCode.Type;

export const RouteTransitOverviewSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Distance: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RouteTransitOverviewSummary" }),
);

export type RouteTransitOverviewSummary =
  typeof RouteTransitOverviewSummary.Type;

export const RouteTransitTravelOnlySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    }).annotate({ identifier: "RouteTransitTravelOnlySummary" }),
);

export type RouteTransitTravelOnlySummary =
  typeof RouteTransitTravelOnlySummary.Type;

export const RouteTransitTravelStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTransitTravelStepType",
    format: "password",
  }),
);

export type RouteTransitTravelStepType = typeof RouteTransitTravelStepType.Type;

export const RouteTollPriceValueRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Min: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Max: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "RouteTollPriceValueRange" }),
);

export type RouteTollPriceValueRange = typeof RouteTollPriceValueRange.Type;

export const RouteSideOfStreet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteSideOfStreet",
    format: "password",
  }),
);

export type RouteSideOfStreet = typeof RouteSideOfStreet.Type;

export const RoutePedestrianPlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RoutePedestrianPlaceType",
    format: "password",
  }),
);

export type RoutePedestrianPlaceType = typeof RoutePedestrianPlaceType.Type;

export const RouteRoadType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteRoadType", format: "password" }),
);

export type RouteRoadType = typeof RouteRoadType.Type;

export const RouteSteeringDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteSteeringDirection",
    format: "password",
  }),
);

export type RouteSteeringDirection = typeof RouteSteeringDirection.Type;

export const RouteTurnIntensity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTurnIntensity",
    format: "password",
  }),
);

export type RouteTurnIntensity = typeof RouteTurnIntensity.Type;

export const RouteVehiclePlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteVehiclePlaceType",
    format: "password",
  }),
);

export type RouteVehiclePlaceType = typeof RouteVehiclePlaceType.Type;

export const RouteTollPaymentMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTollPaymentMethod",
    format: "password",
  }),
);

export type RouteTollPaymentMethod = typeof RouteTollPaymentMethod.Type;

export const RouteTransponder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SystemName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteTransponder" }),
);

export type RouteTransponder = typeof RouteTransponder.Type;

export const RouteRentalPlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteRentalPlaceType",
    format: "password",
  }),
);

export type RouteRentalPlaceType = typeof RouteRentalPlaceType.Type;

export const RouteTaxiPlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTaxiPlaceType",
    format: "password",
  }),
);

export type RouteTaxiPlaceType = typeof RouteTaxiPlaceType.Type;

export const RouteTransitPlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "RouteTransitPlaceType",
    format: "password",
  }),
);

export type RouteTransitPlaceType = typeof RouteTransitPlaceType.Type;

export const RouteAccessibilityAvailability = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RouteAccessibilityAvailability" }),
);

export type RouteAccessibilityAvailability =
  typeof RouteAccessibilityAvailability.Type;

export const RouteNoticeDetailRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Min: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteNoticeDetailRange" }),
);

export type RouteNoticeDetailRange = typeof RouteNoticeDetailRange.Type;

export const RouteWeightConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteWeightConstraintType" }),
);

export type RouteWeightConstraintType = typeof RouteWeightConstraintType.Type;

export const RouteTollPassValidityPeriodType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "RouteTollPassValidityPeriodType",
      format: "password",
    }),
);

export type RouteTollPassValidityPeriodType =
  typeof RouteTollPassValidityPeriodType.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_Array(ValidationExceptionField),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const IsolineTrafficOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowEventThresholdOverride: Schema_optionalKey(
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
    Usage: Schema_optionalKey(optionalRestJsonMember(TrafficUsage)),
  }).annotate({ identifier: "IsolineTrafficOptions" }),
);

export type IsolineTrafficOptions = typeof IsolineTrafficOptions.Type;

export const RouteMatrixTrafficOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowEventThresholdOverride: Schema_optionalKey(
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
    Usage: Schema_optionalKey(optionalRestJsonMember(TrafficUsage)),
  }).annotate({ identifier: "RouteMatrixTrafficOptions" }),
);

export type RouteMatrixTrafficOptions = typeof RouteMatrixTrafficOptions.Type;

export const RouteTrafficOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowEventThresholdOverride: Schema_optionalKey(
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
    Usage: Schema_optionalKey(optionalRestJsonMember(TrafficUsage)),
  }).annotate({ identifier: "RouteTrafficOptions" }),
);

export type RouteTrafficOptions = typeof RouteTrafficOptions.Type;

export const WaypointOptimizationTrafficOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Usage: Schema_optionalKey(optionalRestJsonMember(TrafficUsage)),
    }).annotate({ identifier: "WaypointOptimizationTrafficOptions" }),
  );

export type WaypointOptimizationTrafficOptions =
  typeof WaypointOptimizationTrafficOptions.Type;

export const RouteMatrixEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Distance: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Error: Schema_optionalKey(optionalRestJsonMember(RouteMatrixErrorCode)),
  }).annotate({ identifier: "RouteMatrixEntry" }),
);

export type RouteMatrixEntry = typeof RouteMatrixEntry.Type;

export const RouteDriverOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Schedule: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteDriverScheduleInterval)),
    ),
  }).annotate({ identifier: "RouteDriverOptions" }),
);

export type RouteDriverOptions = typeof RouteDriverOptions.Type;

export const RouteTollOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllTransponders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    AllVignettes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Currency: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_3,
        ),
      ),
    ),
    EmissionType: Schema_optionalKey(optionalRestJsonMember(RouteEmissionType)),
    VehicleCategory: Schema_optionalKey(
      optionalRestJsonMember(RouteTollVehicleCategory),
    ),
  }).annotate({ identifier: "RouteTollOptions" }),
);

export type RouteTollOptions = typeof RouteTollOptions.Type;

export const RouteResponseNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RouteResponseNoticeCode,
    Impact: Schema_optionalKey(optionalRestJsonMember(RouteNoticeImpact)),
  }).annotate({ identifier: "RouteResponseNotice" }),
);

export type RouteResponseNotice = typeof RouteResponseNotice.Type;

export const WaypointOptimizationClusteringOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Algorithm: WaypointOptimizationClusteringAlgorithm,
      DrivingDistanceOptions: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationDrivingDistanceOptions),
      ),
    }).annotate({ identifier: "WaypointOptimizationClusteringOptions" }),
  );

export type WaypointOptimizationClusteringOptions =
  typeof WaypointOptimizationClusteringOptions.Type;

export const RoadSnapNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RoadSnapNoticeCode,
    Title: Schema_String.annotate({ format: "password" }),
    TracePointIndexes: Schema_Array(Schema_Number.check(Schema_isFinite()))
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
  }).annotate({ identifier: "RoadSnapNotice" }),
);

export type RoadSnapNotice = typeof RoadSnapNotice.Type;

export const IsolineAvoidanceZoneCategory = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Category: Schema_optionalKey(optionalRestJsonMember(IsolineZoneCategory)),
    }).annotate({ identifier: "IsolineAvoidanceZoneCategory" }),
);

export type IsolineAvoidanceZoneCategory =
  typeof IsolineAvoidanceZoneCategory.Type;

export const IsolineMatchingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NameHint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OnRoadThreshold: Schema_optionalKey(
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
    Radius: Schema_optionalKey(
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
    Strategy: Schema_optionalKey(optionalRestJsonMember(MatchingStrategy)),
  }).annotate({ identifier: "IsolineMatchingOptions" }),
);

export type IsolineMatchingOptions = typeof IsolineMatchingOptions.Type;

export const RouteMatchingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NameHint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    OnRoadThreshold: Schema_optionalKey(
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
    Radius: Schema_optionalKey(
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
    Strategy: Schema_optionalKey(optionalRestJsonMember(MatchingStrategy)),
  }).annotate({ identifier: "RouteMatchingOptions" }),
);

export type RouteMatchingOptions = typeof RouteMatchingOptions.Type;

export const RouteMatrixMatchingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NameHint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OnRoadThreshold: Schema_optionalKey(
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
    Radius: Schema_optionalKey(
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
    Strategy: Schema_optionalKey(optionalRestJsonMember(MatchingStrategy)),
  }).annotate({ identifier: "RouteMatrixMatchingOptions" }),
);

export type RouteMatrixMatchingOptions = typeof RouteMatrixMatchingOptions.Type;

export const IsolineSideOfStreetOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    UseWith: Schema_optionalKey(
      optionalRestJsonMember(SideOfStreetMatchingStrategy),
    ),
  }).annotate({ identifier: "IsolineSideOfStreetOptions" }),
);

export type IsolineSideOfStreetOptions = typeof IsolineSideOfStreetOptions.Type;

export const RouteSideOfStreetOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    UseWith: Schema_optionalKey(
      optionalRestJsonMember(SideOfStreetMatchingStrategy),
    ),
  }).annotate({ identifier: "RouteSideOfStreetOptions" }),
);

export type RouteSideOfStreetOptions = typeof RouteSideOfStreetOptions.Type;

export const WaypointOptimizationSideOfStreetOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      UseWith: Schema_optionalKey(
        optionalRestJsonMember(SideOfStreetMatchingStrategy),
      ),
    }).annotate({ identifier: "WaypointOptimizationSideOfStreetOptions" }),
  );

export type WaypointOptimizationSideOfStreetOptions =
  typeof WaypointOptimizationSideOfStreetOptions.Type;

export const RouteMatrixSideOfStreetOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      UseWith: Schema_optionalKey(
        optionalRestJsonMember(SideOfStreetMatchingStrategy),
      ),
    }).annotate({ identifier: "RouteMatrixSideOfStreetOptions" }),
);

export type RouteMatrixSideOfStreetOptions =
  typeof RouteMatrixSideOfStreetOptions.Type;

export const IsolineCarOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineType: Schema_optionalKey(optionalRestJsonMember(IsolineEngineType)),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(IsolineVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IsolineCarOptions" }),
);

export type IsolineCarOptions = typeof IsolineCarOptions.Type;

export const IsolineScooterOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineType: Schema_optionalKey(optionalRestJsonMember(IsolineEngineType)),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(IsolineVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IsolineScooterOptions" }),
);

export type IsolineScooterOptions = typeof IsolineScooterOptions.Type;

export const IsolineTruckOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AxleCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    EngineType: Schema_optionalKey(optionalRestJsonMember(IsolineEngineType)),
    GrossWeight: Schema_optionalKey(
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
    HazardousCargos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IsolineHazardousCargoType).check(
          Schema_isMaxLength(11),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Height: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    HeightAboveFirstAxle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    KpraLength: Schema_optionalKey(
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
    Length: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(IsolineVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    PayloadCapacity: Schema_optionalKey(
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
    TireCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    Trailer: Schema_optionalKey(optionalRestJsonMember(IsolineTrailerOptions)),
    TruckType: Schema_optionalKey(optionalRestJsonMember(IsolineTruckType)),
    TunnelRestrictionCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1),
        ),
      ),
    ),
    WeightPerAxle: Schema_optionalKey(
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
    WeightPerAxleGroup: Schema_optionalKey(
      optionalRestJsonMember(WeightPerAxleGroup),
    ),
    Width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IsolineTruckOptions" }),
);

export type IsolineTruckOptions = typeof IsolineTruckOptions.Type;

export const IsolineConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromPolygonIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Geometry: IsolineConnectionGeometry,
    ToPolygonIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "IsolineConnection" }),
);

export type IsolineConnection = typeof IsolineConnection.Type;

export const RouteMatrixAvoidanceArea = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Geometry: RouteMatrixAvoidanceAreaGeometry,
  }).annotate({ identifier: "RouteMatrixAvoidanceArea" }),
);

export type RouteMatrixAvoidanceArea = typeof RouteMatrixAvoidanceArea.Type;

export const RouteMatrixAvoidanceZoneCategory =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Category: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixZoneCategory),
      ),
    }).annotate({ identifier: "RouteMatrixAvoidanceZoneCategory" }),
  );

export type RouteMatrixAvoidanceZoneCategory =
  typeof RouteMatrixAvoidanceZoneCategory.Type;

export const RouteMatrixBoundaryGeometry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AutoCircle: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixAutoCircle),
      ),
      Circle: Schema_optionalKey(optionalRestJsonMember(Circle)),
      BoundingBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      Polygon: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_Array(
                Schema_Number.annotate({ format: "double" }).check(
                  Schema_isFinite(),
                ),
              )
                .annotate({ format: "password" })
                .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
            ).check(Schema_isMinLength(4)),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "RouteMatrixBoundaryGeometry" }),
);

export type RouteMatrixBoundaryGeometry =
  typeof RouteMatrixBoundaryGeometry.Type;

export const RouteMatrixCarOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteMatrixCarOptions" }),
);

export type RouteMatrixCarOptions = typeof RouteMatrixCarOptions.Type;

export const RouteMatrixScooterOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteMatrixScooterOptions" }),
);

export type RouteMatrixScooterOptions = typeof RouteMatrixScooterOptions.Type;

export const RouteMatrixTruckOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AxleCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    GrossWeight: Schema_optionalKey(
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
    HazardousCargos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteMatrixHazardousCargoType).check(
          Schema_isMaxLength(11),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Height: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    KpraLength: Schema_optionalKey(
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
    Length: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    PayloadCapacity: Schema_optionalKey(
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
    Trailer: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixTrailerOptions),
    ),
    TruckType: Schema_optionalKey(optionalRestJsonMember(RouteMatrixTruckType)),
    TunnelRestrictionCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1),
        ),
      ),
    ),
    WeightPerAxle: Schema_optionalKey(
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
    WeightPerAxleGroup: Schema_optionalKey(
      optionalRestJsonMember(WeightPerAxleGroup),
    ),
    Width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteMatrixTruckOptions" }),
);

export type RouteMatrixTruckOptions = typeof RouteMatrixTruckOptions.Type;

export const RouteAvoidanceZoneCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Category: RouteZoneCategory,
  }).annotate({ identifier: "RouteAvoidanceZoneCategory" }),
);

export type RouteAvoidanceZoneCategory = typeof RouteAvoidanceZoneCategory.Type;

export const RouteZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Category: Schema_optionalKey(optionalRestJsonMember(RouteZoneCategory)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteZone" }),
);

export type RouteZone = typeof RouteZone.Type;

export const RouteCarOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineType: Schema_optionalKey(optionalRestJsonMember(RouteEngineType)),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteCarOptions" }),
);

export type RouteCarOptions = typeof RouteCarOptions.Type;

export const RouteScooterOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineType: Schema_optionalKey(optionalRestJsonMember(RouteEngineType)),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteScooterOptions" }),
);

export type RouteScooterOptions = typeof RouteScooterOptions.Type;

export const RouteTruckOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AxleCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    EngineType: Schema_optionalKey(optionalRestJsonMember(RouteEngineType)),
    GrossWeight: Schema_optionalKey(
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
    HazardousCargos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteHazardousCargoType).check(
          Schema_isMaxLength(11),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Height: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    HeightAboveFirstAxle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    KpraLength: Schema_optionalKey(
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
    Length: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    LicensePlate: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleLicensePlate),
    ),
    MaxSpeed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3.6).annotate({
            expected: "a value greater than or equal to 3.6",
          }),
          Schema_isLessThanOrEqualTo(252).annotate({
            expected: "a value less than or equal to 252",
          }),
        ),
      ),
    ),
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    PayloadCapacity: Schema_optionalKey(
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
    TireCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    Trailer: Schema_optionalKey(optionalRestJsonMember(RouteTrailerOptions)),
    TruckType: Schema_optionalKey(optionalRestJsonMember(RouteTruckType)),
    TunnelRestrictionCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
        ),
      ),
    ),
    WeightPerAxle: Schema_optionalKey(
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
    WeightPerAxleGroup: Schema_optionalKey(
      optionalRestJsonMember(WeightPerAxleGroup),
    ),
    Width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteTruckOptions" }),
);

export type RouteTruckOptions = typeof RouteTruckOptions.Type;

export const RouteTransitOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessibilityAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteAccessibilityAttribute).check(
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    AllowedModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteTransitMode).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(15),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    ExcludedModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteTransitMode).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(15),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    MaxTransfers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
    ),
    Pedestrian: Schema_optionalKey(
      optionalRestJsonMember(RouteTransitPedestrianOptions),
    ),
  }).annotate({ identifier: "RouteTransitOptions" }),
);

export type RouteTransitOptions = typeof RouteTransitOptions.Type;

export const RouteFerrySpan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_3,
        ),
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
    Duration: Schema_optionalKey(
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
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LocalizedString)),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteFerrySpan" }),
);

export type RouteFerrySpan = typeof RouteFerrySpan.Type;

export const RouteTransitSpan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_3,
        ),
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
    Duration: Schema_optionalKey(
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
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LocalizedString)),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteTransitSpan" }),
);

export type RouteTransitSpan = typeof RouteTransitSpan.Type;

export const RouteContinueStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Intersection: Schema_Array(LocalizedString),
  }).annotate({ identifier: "RouteContinueStepDetails" }),
);

export type RouteContinueStepDetails = typeof RouteContinueStepDetails.Type;

export const WaypointOptimizationAvoidanceArea =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Geometry: WaypointOptimizationAvoidanceAreaGeometry,
    }).annotate({ identifier: "WaypointOptimizationAvoidanceArea" }),
  );

export type WaypointOptimizationAvoidanceArea =
  typeof WaypointOptimizationAvoidanceArea.Type;

export const WaypointOptimizationRestCycles = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LongCycle: WaypointOptimizationRestCycleDurations,
      ShortCycle: WaypointOptimizationRestCycleDurations,
    }).annotate({ identifier: "WaypointOptimizationRestCycles" }),
);

export type WaypointOptimizationRestCycles =
  typeof WaypointOptimizationRestCycles.Type;

export const WaypointOptimizationTruckOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GrossWeight: Schema_optionalKey(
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
      HazardousCargos: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(WaypointOptimizationHazardousCargoType).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      Height: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
          ),
        ),
      ),
      Length: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(30000).annotate({
              expected: "a value less than or equal to 30000",
            }),
          ),
        ),
      ),
      Trailer: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationTrailerOptions),
      ),
      TruckType: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationTruckType),
      ),
      TunnelRestrictionCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1),
          ),
        ),
      ),
      WeightPerAxle: Schema_optionalKey(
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
      Width: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "WaypointOptimizationTruckOptions" }),
  );

export type WaypointOptimizationTruckOptions =
  typeof WaypointOptimizationTruckOptions.Type;

export const WaypointOptimizationFailedConstraint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Constraint: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationConstraint),
      ),
      Reason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "WaypointOptimizationFailedConstraint" }),
  );

export type WaypointOptimizationFailedConstraint =
  typeof WaypointOptimizationFailedConstraint.Type;

export const RoadSnapTruckOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrossWeight: Schema_optionalKey(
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
    HazardousCargos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RoadSnapHazardousCargoType).check(
          Schema_isMaxLength(11),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Height: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    Length: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    Trailer: Schema_optionalKey(optionalRestJsonMember(RoadSnapTrailerOptions)),
    TunnelRestrictionCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1),
        ),
      ),
    ),
    Width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RoadSnapTruckOptions" }),
);

export type RoadSnapTruckOptions = typeof RoadSnapTruckOptions.Type;

export const IsolineAvoidanceAreaGeometry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BoundingBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      Corridor: Schema_optionalKey(optionalRestJsonMember(Corridor)),
      Polygon: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_Array(
                Schema_Number.annotate({ format: "double" }).check(
                  Schema_isFinite(),
                ),
              )
                .annotate({ format: "password" })
                .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
            ).check(Schema_isMinLength(4)),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      PolylineCorridor: Schema_optionalKey(
        optionalRestJsonMember(PolylineCorridor),
      ),
      PolylinePolygon: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "IsolineAvoidanceAreaGeometry" }),
);

export type IsolineAvoidanceAreaGeometry =
  typeof IsolineAvoidanceAreaGeometry.Type;

export const RouteAvoidanceAreaGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Corridor: Schema_optionalKey(optionalRestJsonMember(Corridor)),
    BoundingBox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Polygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            )
              .annotate({ format: "password" })
              .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(4)),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    PolylineCorridor: Schema_optionalKey(
      optionalRestJsonMember(PolylineCorridor),
    ),
    PolylinePolygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "RouteAvoidanceAreaGeometry" }),
);

export type RouteAvoidanceAreaGeometry = typeof RouteAvoidanceAreaGeometry.Type;

export const RouteRentalTransportModeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AvailableSeats: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Category: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Color: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Engine: Schema_optionalKey(optionalRestJsonMember(RouteEngineType)),
      LicensePlate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Mode: RouteRentalMode,
      Model: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      TextColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "RouteRentalTransportModeDetails" }),
);

export type RouteRentalTransportModeDetails =
  typeof RouteRentalTransportModeDetails.Type;

export const RouteIntermodalRentalOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowedModes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteRentalMode).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      EnabledFor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteIntermodalEnabledLegs).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      ExcludedModes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteRentalMode).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteIntermodalRentalOptions" }),
);

export type RouteIntermodalRentalOptions =
  typeof RouteIntermodalRentalOptions.Type;

export const RouteIntermodalTransitOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowedModes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteTransitMode).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(15),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      EnabledFor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteIntermodalEnabledLegs).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      ExcludedModes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteTransitMode).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(15),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteIntermodalTransitOptions" }),
);

export type RouteIntermodalTransitOptions =
  typeof RouteIntermodalTransitOptions.Type;

export const RouteIntermodalTaxiOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowedModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteTaxiMode).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    EnabledFor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteIntermodalEnabledLegs).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    ExcludedModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteTaxiMode).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteIntermodalTaxiOptions" }),
);

export type RouteIntermodalTaxiOptions = typeof RouteIntermodalTaxiOptions.Type;

export const RouteTaxiTransportModeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AvailableSeats: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Category: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Color: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Engine: Schema_optionalKey(optionalRestJsonMember(RouteEngineType)),
      LicensePlate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Mode: RouteTaxiMode,
      Model: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      TextColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "RouteTaxiTransportModeDetails" }),
);

export type RouteTaxiTransportModeDetails =
  typeof RouteTaxiTransportModeDetails.Type;

export const RouteIntermodalVehicleOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowedModes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteVehicleMode).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      EnabledFor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteIntermodalEnabledLegs).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      ExcludedModes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteVehicleMode).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteIntermodalVehicleOptions" }),
);

export type RouteIntermodalVehicleOptions =
  typeof RouteIntermodalVehicleOptions.Type;

export const RouteNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Direction: Schema_optionalKey(optionalRestJsonMember(RouteDirection)),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    Value: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "RouteNumber" }),
);

export type RouteNumber = typeof RouteNumber.Type;

export const WaypointOptimizationAccessHoursEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DayOfWeek: DayOfWeek,
      TimeOfDay: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_5,
      ),
    }).annotate({ identifier: "WaypointOptimizationAccessHoursEntry" }),
  );

export type WaypointOptimizationAccessHoursEntry =
  typeof WaypointOptimizationAccessHoursEntry.Type;

export const RouteFerryAfterTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteFerryAfterTravelStepType,
  }).annotate({ identifier: "RouteFerryAfterTravelStep" }),
);

export type RouteFerryAfterTravelStep = typeof RouteFerryAfterTravelStep.Type;

export const RouteFerryArrival = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteFerryPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteFerryArrival" }),
);

export type RouteFerryArrival = typeof RouteFerryArrival.Type;

export const RouteFerryDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteFerryPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteFerryDeparture" }),
);

export type RouteFerryDeparture = typeof RouteFerryDeparture.Type;

export const RouteFerryBeforeTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteFerryBeforeTravelStepType,
  }).annotate({ identifier: "RouteFerryBeforeTravelStep" }),
);

export type RouteFerryBeforeTravelStep = typeof RouteFerryBeforeTravelStep.Type;

export const RouteFerryNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RouteFerryNoticeCode,
    Impact: Schema_optionalKey(optionalRestJsonMember(RouteNoticeImpact)),
  }).annotate({ identifier: "RouteFerryNotice" }),
);

export type RouteFerryNotice = typeof RouteFerryNotice.Type;

export const RoutePassThroughWaypoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Place: RoutePassThroughPlace,
  }).annotate({ identifier: "RoutePassThroughWaypoint" }),
);

export type RoutePassThroughWaypoint = typeof RoutePassThroughWaypoint.Type;

export const RouteFerrySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overview: Schema_optionalKey(
      optionalRestJsonMember(RouteFerryOverviewSummary),
    ),
    TravelOnly: Schema_optionalKey(
      optionalRestJsonMember(RouteFerryTravelOnlySummary),
    ),
  }).annotate({ identifier: "RouteFerrySummary" }),
);

export type RouteFerrySummary = typeof RouteFerrySummary.Type;

export const RouteFerryTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteFerryTravelStepType,
  }).annotate({ identifier: "RouteFerryTravelStep" }),
);

export type RouteFerryTravelStep = typeof RouteFerryTravelStep.Type;

export const RoutePedestrianAfterTravelStep = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Instruction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Type: RoutePedestrianAfterTravelStepType,
    }).annotate({ identifier: "RoutePedestrianAfterTravelStep" }),
);

export type RoutePedestrianAfterTravelStep =
  typeof RoutePedestrianAfterTravelStep.Type;

export const RoutePedestrianNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RoutePedestrianNoticeCode,
    Impact: Schema_optionalKey(optionalRestJsonMember(RouteNoticeImpact)),
  }).annotate({ identifier: "RoutePedestrianNotice" }),
);

export type RoutePedestrianNotice = typeof RoutePedestrianNotice.Type;

export const RoutePedestrianSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overview: Schema_optionalKey(
      optionalRestJsonMember(RoutePedestrianOverviewSummary),
    ),
    TravelOnly: Schema_optionalKey(
      optionalRestJsonMember(RoutePedestrianTravelOnlySummary),
    ),
  }).annotate({ identifier: "RoutePedestrianSummary" }),
);

export type RoutePedestrianSummary = typeof RoutePedestrianSummary.Type;

export const RouteVehicleAfterTravelStep = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChargeStepDetails: Schema_optionalKey(
        optionalRestJsonMember(RouteChargeStepDetails),
      ),
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Instruction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Type: RouteVehicleAfterTravelStepType,
    }).annotate({ identifier: "RouteVehicleAfterTravelStep" }),
);

export type RouteVehicleAfterTravelStep =
  typeof RouteVehicleAfterTravelStep.Type;

export const RouteVehicleIncident = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Severity: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleIncidentSeverity),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteVehicleIncidentType)),
  }).annotate({ identifier: "RouteVehicleIncident" }),
);

export type RouteVehicleIncident = typeof RouteVehicleIncident.Type;

export const RouteVehicleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overview: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleOverviewSummary),
    ),
    TravelOnly: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleTravelOnlySummary),
    ),
  }).annotate({ identifier: "RouteVehicleSummary" }),
);

export type RouteVehicleSummary = typeof RouteVehicleSummary.Type;

export const RouteRentalAfterTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteRentalAfterTravelStepType,
  }).annotate({ identifier: "RouteRentalAfterTravelStep" }),
);

export type RouteRentalAfterTravelStep = typeof RouteRentalAfterTravelStep.Type;

export const RouteRentalBeforeTravelStep = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Instruction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Type: RouteRentalBeforeTravelStepType,
    }).annotate({ identifier: "RouteRentalBeforeTravelStep" }),
);

export type RouteRentalBeforeTravelStep =
  typeof RouteRentalBeforeTravelStep.Type;

export const RouteWebLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnchorText: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Description: Schema_String.annotate({ format: "password" }),
    DeviceType: Schema_optionalKey(
      optionalRestJsonMember(RouteWebLinkDeviceType),
    ),
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteWebLink" }),
);

export type RouteWebLink = typeof RouteWebLink.Type;

export const RouteRentalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overview: Schema_optionalKey(
      optionalRestJsonMember(RouteRentalOverviewSummary),
    ),
    TravelOnly: Schema_optionalKey(
      optionalRestJsonMember(RouteRentalTravelOnlySummary),
    ),
  }).annotate({ identifier: "RouteRentalSummary" }),
);

export type RouteRentalSummary = typeof RouteRentalSummary.Type;

export const RouteTaxiAfterTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteTaxiAfterTravelStepType,
  }).annotate({ identifier: "RouteTaxiAfterTravelStep" }),
);

export type RouteTaxiAfterTravelStep = typeof RouteTaxiAfterTravelStep.Type;

export const RouteTaxiBeforeTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteTaxiBeforeTravelStepType,
  }).annotate({ identifier: "RouteTaxiBeforeTravelStep" }),
);

export type RouteTaxiBeforeTravelStep = typeof RouteTaxiBeforeTravelStep.Type;

export const RouteTaxiNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RouteTaxiNoticeCode,
    Impact: Schema_optionalKey(optionalRestJsonMember(RouteNoticeImpact)),
  }).annotate({ identifier: "RouteTaxiNotice" }),
);

export type RouteTaxiNotice = typeof RouteTaxiNotice.Type;

export const RouteTaxiSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overview: Schema_optionalKey(
      optionalRestJsonMember(RouteTaxiOverviewSummary),
    ),
    TravelOnly: Schema_optionalKey(
      optionalRestJsonMember(RouteTaxiTravelOnlySummary),
    ),
  }).annotate({ identifier: "RouteTaxiSummary" }),
);

export type RouteTaxiSummary = typeof RouteTaxiSummary.Type;

export const RouteTransitAfterTravelStep = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Instruction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Type: RouteTransitAfterTravelStepType,
    }).annotate({ identifier: "RouteTransitAfterTravelStep" }),
);

export type RouteTransitAfterTravelStep =
  typeof RouteTransitAfterTravelStep.Type;

export const RouteTransitBeforeTravelStep = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Instruction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Type: RouteTransitBeforeTravelStepType,
    }).annotate({ identifier: "RouteTransitBeforeTravelStep" }),
);

export type RouteTransitBeforeTravelStep =
  typeof RouteTransitBeforeTravelStep.Type;

export const RouteTransitIncident = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Effect: RouteTransitIncidentEffect,
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Type: RouteTransitIncidentType,
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteTransitIncident" }),
);

export type RouteTransitIncident = typeof RouteTransitIncident.Type;

export const RouteTransitNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RouteTransitNoticeCode,
    Impact: Schema_optionalKey(optionalRestJsonMember(RouteNoticeImpact)),
  }).annotate({ identifier: "RouteTransitNotice" }),
);

export type RouteTransitNotice = typeof RouteTransitNotice.Type;

export const RouteTransitSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overview: Schema_optionalKey(
      optionalRestJsonMember(RouteTransitOverviewSummary),
    ),
    TravelOnly: Schema_optionalKey(
      optionalRestJsonMember(RouteTransitTravelOnlySummary),
    ),
  }).annotate({ identifier: "RouteTransitSummary" }),
);

export type RouteTransitSummary = typeof RouteTransitSummary.Type;

export const RouteTransitTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Type: RouteTransitTravelStepType,
  }).annotate({ identifier: "RouteTransitTravelStep" }),
);

export type RouteTransitTravelStep = typeof RouteTransitTravelStep.Type;

export const RouteTollPriceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Currency: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_3,
    ),
    Estimate: Schema_Boolean.annotate({ format: "password" }),
    Range: Schema_Boolean.annotate({ format: "password" }),
    RangeValue: Schema_optionalKey(
      optionalRestJsonMember(RouteTollPriceValueRange),
    ),
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "RouteTollPriceSummary" }),
);

export type RouteTollPriceSummary = typeof RouteTollPriceSummary.Type;

export const RouteTollPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Currency: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_3,
    ),
    Estimate: Schema_Boolean.annotate({ format: "password" }),
    PerDuration: Schema_optionalKey(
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
    Range: Schema_Boolean.annotate({ format: "password" }),
    RangeValue: Schema_optionalKey(
      optionalRestJsonMember(RouteTollPriceValueRange),
    ),
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "RouteTollPrice" }),
);

export type RouteTollPrice = typeof RouteTollPrice.Type;

export const RouteRoundaboutExitStepDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Intersection: Schema_Array(LocalizedString),
      RelativeExit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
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
      RoundaboutAngle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-360).annotate({
              expected: "a value greater than or equal to -360",
            }),
            Schema_isLessThanOrEqualTo(360).annotate({
              expected: "a value less than or equal to 360",
            }),
          ),
        ),
      ),
      SteeringDirection: Schema_optionalKey(
        optionalRestJsonMember(RouteSteeringDirection),
      ),
    }).annotate({ identifier: "RouteRoundaboutExitStepDetails" }),
);

export type RouteRoundaboutExitStepDetails =
  typeof RouteRoundaboutExitStepDetails.Type;

export const RouteKeepStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Intersection: Schema_Array(LocalizedString),
    SteeringDirection: Schema_optionalKey(
      optionalRestJsonMember(RouteSteeringDirection),
    ),
    TurnAngle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    TurnIntensity: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnIntensity),
    ),
  }).annotate({ identifier: "RouteKeepStepDetails" }),
);

export type RouteKeepStepDetails = typeof RouteKeepStepDetails.Type;

export const RouteRoundaboutEnterStepDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Intersection: Schema_Array(LocalizedString),
      SteeringDirection: Schema_optionalKey(
        optionalRestJsonMember(RouteSteeringDirection),
      ),
      TurnAngle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-180).annotate({
              expected: "a value greater than or equal to -180",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
      TurnIntensity: Schema_optionalKey(
        optionalRestJsonMember(RouteTurnIntensity),
      ),
    }).annotate({ identifier: "RouteRoundaboutEnterStepDetails" }),
);

export type RouteRoundaboutEnterStepDetails =
  typeof RouteRoundaboutEnterStepDetails.Type;

export const RouteRoundaboutPassStepDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Intersection: Schema_Array(LocalizedString),
      SteeringDirection: Schema_optionalKey(
        optionalRestJsonMember(RouteSteeringDirection),
      ),
      TurnAngle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-180).annotate({
              expected: "a value greater than or equal to -180",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
      TurnIntensity: Schema_optionalKey(
        optionalRestJsonMember(RouteTurnIntensity),
      ),
    }).annotate({ identifier: "RouteRoundaboutPassStepDetails" }),
);

export type RouteRoundaboutPassStepDetails =
  typeof RouteRoundaboutPassStepDetails.Type;

export const RouteTurnStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Intersection: Schema_Array(LocalizedString),
    SteeringDirection: Schema_optionalKey(
      optionalRestJsonMember(RouteSteeringDirection),
    ),
    TurnAngle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    TurnIntensity: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnIntensity),
    ),
  }).annotate({ identifier: "RouteTurnStepDetails" }),
);

export type RouteTurnStepDetails = typeof RouteTurnStepDetails.Type;

export const RouteContinueHighwayStepDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Intersection: Schema_Array(LocalizedString),
      SteeringDirection: Schema_optionalKey(
        optionalRestJsonMember(RouteSteeringDirection),
      ),
      TurnAngle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-180).annotate({
              expected: "a value greater than or equal to -180",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
      TurnIntensity: Schema_optionalKey(
        optionalRestJsonMember(RouteTurnIntensity),
      ),
    }).annotate({ identifier: "RouteContinueHighwayStepDetails" }),
);

export type RouteContinueHighwayStepDetails =
  typeof RouteContinueHighwayStepDetails.Type;

export const RouteEnterHighwayStepDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Intersection: Schema_Array(LocalizedString),
      SteeringDirection: Schema_optionalKey(
        optionalRestJsonMember(RouteSteeringDirection),
      ),
      TurnAngle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-180).annotate({
              expected: "a value greater than or equal to -180",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
      TurnIntensity: Schema_optionalKey(
        optionalRestJsonMember(RouteTurnIntensity),
      ),
    }).annotate({ identifier: "RouteEnterHighwayStepDetails" }),
);

export type RouteEnterHighwayStepDetails =
  typeof RouteEnterHighwayStepDetails.Type;

export const RouteExitStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Intersection: Schema_Array(LocalizedString),
    RelativeExit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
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
    SteeringDirection: Schema_optionalKey(
      optionalRestJsonMember(RouteSteeringDirection),
    ),
    TurnAngle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    TurnIntensity: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnIntensity),
    ),
  }).annotate({ identifier: "RouteExitStepDetails" }),
);

export type RouteExitStepDetails = typeof RouteExitStepDetails.Type;

export const RouteRampStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Intersection: Schema_Array(LocalizedString),
    SteeringDirection: Schema_optionalKey(
      optionalRestJsonMember(RouteSteeringDirection),
    ),
    TurnAngle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    TurnIntensity: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnIntensity),
    ),
  }).annotate({ identifier: "RouteRampStepDetails" }),
);

export type RouteRampStepDetails = typeof RouteRampStepDetails.Type;

export const RouteUTurnStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Intersection: Schema_Array(LocalizedString),
    SteeringDirection: Schema_optionalKey(
      optionalRestJsonMember(RouteSteeringDirection),
    ),
    TurnAngle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    TurnIntensity: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnIntensity),
    ),
  }).annotate({ identifier: "RouteUTurnStepDetails" }),
);

export type RouteUTurnStepDetails = typeof RouteUTurnStepDetails.Type;

export const RouteAccessibilityAvailabilityDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Wheelchair: Schema_optionalKey(
        optionalRestJsonMember(RouteAccessibilityAvailability),
      ),
    }).annotate({ identifier: "RouteAccessibilityAvailabilityDetails" }),
  );

export type RouteAccessibilityAvailabilityDetails =
  typeof RouteAccessibilityAvailabilityDetails.Type;

export const RouteWeightConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: RouteWeightConstraintType,
    Value: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  }).annotate({ identifier: "RouteWeightConstraint" }),
);

export type RouteWeightConstraint = typeof RouteWeightConstraint.Type;

export const RouteTollPassValidityPeriod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Period: RouteTollPassValidityPeriodType,
      PeriodCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteTollPassValidityPeriod" }),
);

export type RouteTollPassValidityPeriod =
  typeof RouteTollPassValidityPeriod.Type;

export const SnapToRoadsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Notices: Schema_Array(RoadSnapNotice),
    SnappedGeometry: Schema_optionalKey(
      optionalRestJsonMember(RoadSnapSnappedGeometry),
    ),
    SnappedGeometryFormat: GeometryFormat,
    SnappedTracePoints: Schema_Array(RoadSnapSnappedTracePoint),
  }),
);

export type SnapToRoadsResponseContent = typeof SnapToRoadsResponseContent.Type;

export const IsolineDestinationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvoidActionsForDistance: Schema_optionalKey(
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
    Matching: Schema_optionalKey(
      optionalRestJsonMember(IsolineMatchingOptions),
    ),
    SideOfStreet: Schema_optionalKey(
      optionalRestJsonMember(IsolineSideOfStreetOptions),
    ),
  }).annotate({ identifier: "IsolineDestinationOptions" }),
);

export type IsolineDestinationOptions = typeof IsolineDestinationOptions.Type;

export const IsolineOriginOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvoidActionsForDistance: Schema_optionalKey(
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
    Matching: Schema_optionalKey(
      optionalRestJsonMember(IsolineMatchingOptions),
    ),
    SideOfStreet: Schema_optionalKey(
      optionalRestJsonMember(IsolineSideOfStreetOptions),
    ),
  }).annotate({ identifier: "IsolineOriginOptions" }),
);

export type IsolineOriginOptions = typeof IsolineOriginOptions.Type;

export const RouteDestinationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvoidActionsForDistance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    AvoidUTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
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
    Matching: Schema_optionalKey(optionalRestJsonMember(RouteMatchingOptions)),
    SideOfStreet: Schema_optionalKey(
      optionalRestJsonMember(RouteSideOfStreetOptions),
    ),
    StopDuration: Schema_optionalKey(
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
  }).annotate({ identifier: "RouteDestinationOptions" }),
);

export type RouteDestinationOptions = typeof RouteDestinationOptions.Type;

export const RouteOriginOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvoidActionsForDistance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    AvoidUTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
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
    Matching: Schema_optionalKey(optionalRestJsonMember(RouteMatchingOptions)),
    SideOfStreet: Schema_optionalKey(
      optionalRestJsonMember(RouteSideOfStreetOptions),
    ),
  }).annotate({ identifier: "RouteOriginOptions" }),
);

export type RouteOriginOptions = typeof RouteOriginOptions.Type;

export const RouteWaypoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvoidActionsForDistance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    AvoidUTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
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
    Matching: Schema_optionalKey(optionalRestJsonMember(RouteMatchingOptions)),
    PassThrough: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    SideOfStreet: Schema_optionalKey(
      optionalRestJsonMember(RouteSideOfStreetOptions),
    ),
    StopDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(49999).annotate({
            expected: "a value less than or equal to 49999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteWaypoint" }),
);

export type RouteWaypoint = typeof RouteWaypoint.Type;

export const RouteMatrixDestinationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AvoidActionsForDistance: Schema_optionalKey(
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
      Matching: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixMatchingOptions),
      ),
      SideOfStreet: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixSideOfStreetOptions),
      ),
    }).annotate({ identifier: "RouteMatrixDestinationOptions" }),
);

export type RouteMatrixDestinationOptions =
  typeof RouteMatrixDestinationOptions.Type;

export const RouteMatrixOriginOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvoidActionsForDistance: Schema_optionalKey(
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
    Matching: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixMatchingOptions),
    ),
    SideOfStreet: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixSideOfStreetOptions),
    ),
  }).annotate({ identifier: "RouteMatrixOriginOptions" }),
);

export type RouteMatrixOriginOptions = typeof RouteMatrixOriginOptions.Type;

export const IsolineTravelModeOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Car: Schema_optionalKey(optionalRestJsonMember(IsolineCarOptions)),
    Scooter: Schema_optionalKey(optionalRestJsonMember(IsolineScooterOptions)),
    Truck: Schema_optionalKey(optionalRestJsonMember(IsolineTruckOptions)),
  }).annotate({ identifier: "IsolineTravelModeOptions" }),
);

export type IsolineTravelModeOptions = typeof IsolineTravelModeOptions.Type;

export const Isoline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connections: Schema_Array(IsolineConnection),
    DistanceThreshold: Schema_optionalKey(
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
    Geometries: Schema_Array(IsolineShapeGeometry),
    TimeThreshold: Schema_optionalKey(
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
  }).annotate({ identifier: "Isoline" }),
);

export type Isoline = typeof Isoline.Type;

export const RouteMatrixAvoidanceOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Areas: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteMatrixAvoidanceArea).check(Schema_isMaxLength(250)),
        ),
      ),
      CarShuttleTrains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      ControlledAccessHighways: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      DirtRoads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      Ferries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      TollRoads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      TollTransponders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      TruckRoadTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(3),
            ),
          ).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(12),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      Tunnels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      UTurns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      ZoneCategories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteMatrixAvoidanceZoneCategory).check(
            Schema_isMaxLength(3),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RouteMatrixAvoidanceOptions" }),
);

export type RouteMatrixAvoidanceOptions =
  typeof RouteMatrixAvoidanceOptions.Type;

export const RouteMatrixBoundary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Geometry: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixBoundaryGeometry),
    ),
    Unbounded: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteMatrixBoundary" }),
);

export type RouteMatrixBoundary = typeof RouteMatrixBoundary.Type;

export const RouteMatrixTravelModeOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Car: Schema_optionalKey(optionalRestJsonMember(RouteMatrixCarOptions)),
      Scooter: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixScooterOptions),
      ),
      Truck: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixTruckOptions),
      ),
    }).annotate({ identifier: "RouteMatrixTravelModeOptions" }),
);

export type RouteMatrixTravelModeOptions =
  typeof RouteMatrixTravelModeOptions.Type;

export const WaypointOptimizationAvoidanceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Areas: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(WaypointOptimizationAvoidanceArea).check(
            Schema_isMaxLength(20),
          ),
        ),
      ),
      CarShuttleTrains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      ControlledAccessHighways: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      DirtRoads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      Ferries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      TollRoads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      Tunnels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      UTurns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "WaypointOptimizationAvoidanceOptions" }),
  );

export type WaypointOptimizationAvoidanceOptions =
  typeof WaypointOptimizationAvoidanceOptions.Type;

export const WaypointOptimizationDriverOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RestCycles: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationRestCycles),
      ),
      RestProfile: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationRestProfile),
      ),
      TreatServiceTimeAs: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationServiceTimeTreatment),
      ),
    }).annotate({ identifier: "WaypointOptimizationDriverOptions" }),
  );

export type WaypointOptimizationDriverOptions =
  typeof WaypointOptimizationDriverOptions.Type;

export const WaypointOptimizationTravelModeOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Pedestrian: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationPedestrianOptions),
      ),
      Truck: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationTruckOptions),
      ),
    }).annotate({ identifier: "WaypointOptimizationTravelModeOptions" }),
  );

export type WaypointOptimizationTravelModeOptions =
  typeof WaypointOptimizationTravelModeOptions.Type;

export const WaypointOptimizationImpedingWaypoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedConstraints: Schema_Array(WaypointOptimizationFailedConstraint),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    }).annotate({ identifier: "WaypointOptimizationImpedingWaypoint" }),
  );

export type WaypointOptimizationImpedingWaypoint =
  typeof WaypointOptimizationImpedingWaypoint.Type;

export const RoadSnapTravelModeOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Truck: Schema_optionalKey(optionalRestJsonMember(RoadSnapTruckOptions)),
  }).annotate({ identifier: "RoadSnapTravelModeOptions" }),
);

export type RoadSnapTravelModeOptions = typeof RoadSnapTravelModeOptions.Type;

export const IsolineAvoidanceArea = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Except: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IsolineAvoidanceAreaGeometry)),
    ),
    Geometry: IsolineAvoidanceAreaGeometry,
  }).annotate({ identifier: "IsolineAvoidanceArea" }),
);

export type IsolineAvoidanceArea = typeof IsolineAvoidanceArea.Type;

export const RouteAvoidanceArea = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Except: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteAvoidanceAreaGeometry)),
    ),
    Geometry: RouteAvoidanceAreaGeometry,
  }).annotate({ identifier: "RouteAvoidanceArea" }),
);

export type RouteAvoidanceArea = typeof RouteAvoidanceArea.Type;

export const RouteIntermodalOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessibilityAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteAccessibilityAttribute).check(
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    MaxTransfers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
    ),
    Pedestrian: Schema_optionalKey(
      optionalRestJsonMember(RouteIntermodalPedestrianOptions),
    ),
    Rental: Schema_optionalKey(
      optionalRestJsonMember(RouteIntermodalRentalOptions),
    ),
    Taxi: Schema_optionalKey(
      optionalRestJsonMember(RouteIntermodalTaxiOptions),
    ),
    Transit: Schema_optionalKey(
      optionalRestJsonMember(RouteIntermodalTransitOptions),
    ),
    Vehicle: Schema_optionalKey(
      optionalRestJsonMember(RouteIntermodalVehicleOptions),
    ),
  }).annotate({ identifier: "RouteIntermodalOptions" }),
);

export type RouteIntermodalOptions = typeof RouteIntermodalOptions.Type;

export const RouteMajorRoadLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoadName: Schema_optionalKey(optionalRestJsonMember(LocalizedString)),
    RouteNumber: Schema_optionalKey(optionalRestJsonMember(RouteNumber)),
  }).annotate({ identifier: "RouteMajorRoadLabel" }),
);

export type RouteMajorRoadLabel = typeof RouteMajorRoadLabel.Type;

export const RoutePedestrianSpan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BestCaseDuration: Schema_optionalKey(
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
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_3,
        ),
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
    Duration: Schema_optionalKey(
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
    DynamicSpeed: Schema_optionalKey(
      optionalRestJsonMember(RouteSpanDynamicSpeedDetails),
    ),
    FunctionalClassification: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Incidents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LocalizedString)),
    ),
    PedestrianAccess: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanPedestrianAccessAttribute).check(
          Schema_isMaxLength(6),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
        ),
      ),
    ),
    RoadAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanRoadAttribute).check(
          Schema_isMaxLength(12),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    RouteNumbers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteNumber)),
    ),
    SpeedLimit: Schema_optionalKey(
      optionalRestJsonMember(RouteSpanSpeedLimitDetails),
    ),
    TypicalDuration: Schema_optionalKey(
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
  }).annotate({ identifier: "RoutePedestrianSpan" }),
);

export type RoutePedestrianSpan = typeof RoutePedestrianSpan.Type;

export const RouteVehicleSpan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BestCaseDuration: Schema_optionalKey(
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
    CarAccess: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanCarAccessAttribute).check(
          Schema_isMaxLength(3),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_3,
        ),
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
    Duration: Schema_optionalKey(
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
    DynamicSpeed: Schema_optionalKey(
      optionalRestJsonMember(RouteSpanDynamicSpeedDetails),
    ),
    FunctionalClassification: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    Gate: Schema_optionalKey(optionalRestJsonMember(RouteSpanGateAttribute)),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Incidents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LocalizedString)),
    ),
    Notices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    RailwayCrossing: Schema_optionalKey(
      optionalRestJsonMember(RouteSpanRailwayCrossingAttribute),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
        ),
      ),
    ),
    RoadAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanRoadAttribute).check(
          Schema_isMaxLength(12),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    RouteNumbers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteNumber)),
    ),
    ScooterAccess: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanScooterAccessAttribute).check(
          Schema_isMaxLength(3),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    SpeedLimit: Schema_optionalKey(
      optionalRestJsonMember(RouteSpanSpeedLimitDetails),
    ),
    TollSystems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    TruckAccess: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanTruckAccessAttribute).check(
          Schema_isMaxLength(3),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    TruckRoadTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    TypicalDuration: Schema_optionalKey(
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
    Zones: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "RouteVehicleSpan" }),
);

export type RouteVehicleSpan = typeof RouteVehicleSpan.Type;

export const RouteRoad = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoadName: Schema_Array(LocalizedString),
    RouteNumber: Schema_Array(RouteNumber),
    Towards: Schema_Array(LocalizedString),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteRoadType)),
  }).annotate({ identifier: "RouteRoad" }),
);

export type RouteRoad = typeof RouteRoad.Type;

export const RouteSignpostLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteNumber: Schema_optionalKey(optionalRestJsonMember(RouteNumber)),
    Text: Schema_optionalKey(optionalRestJsonMember(LocalizedString)),
  }).annotate({ identifier: "RouteSignpostLabel" }),
);

export type RouteSignpostLabel = typeof RouteSignpostLabel.Type;

export const WaypointOptimizationAccessHours = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      From: WaypointOptimizationAccessHoursEntry,
      To: WaypointOptimizationAccessHoursEntry,
    }).annotate({ identifier: "WaypointOptimizationAccessHours" }),
);

export type WaypointOptimizationAccessHours =
  typeof WaypointOptimizationAccessHours.Type;

export const RouteFerryLegDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTravelSteps: Schema_Array(RouteFerryAfterTravelStep),
    Arrival: RouteFerryArrival,
    BeforeTravelSteps: Schema_Array(RouteFerryBeforeTravelStep),
    Departure: RouteFerryDeparture,
    Notices: Schema_Array(RouteFerryNotice),
    PassThroughWaypoints: Schema_Array(RoutePassThroughWaypoint),
    RouteName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Spans: Schema_Array(RouteFerrySpan),
    Summary: Schema_optionalKey(optionalRestJsonMember(RouteFerrySummary)),
    TravelSteps: Schema_Array(RouteFerryTravelStep),
  }).annotate({ identifier: "RouteFerryLegDetails" }),
);

export type RouteFerryLegDetails = typeof RouteFerryLegDetails.Type;

export const RouteAttribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributionType: Schema_optionalKey(
      optionalRestJsonMember(RouteAttributionType),
    ),
    WebLink: RouteWebLink,
  }).annotate({ identifier: "RouteAttribution" }),
);

export type RouteAttribution = typeof RouteAttribution.Type;

export const RouteTollSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Total: Schema_optionalKey(optionalRestJsonMember(RouteTollPriceSummary)),
  }).annotate({ identifier: "RouteTollSummary" }),
);

export type RouteTollSummary = typeof RouteTollSummary.Type;

export const RouteRentalTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContinueStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteContinueStepDetails),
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
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    ExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteExitStepDetails),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    KeepStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteKeepStepDetails),
    ),
    RampStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRampStepDetails),
    ),
    RoundaboutEnterStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutEnterStepDetails),
    ),
    RoundaboutExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutExitStepDetails),
    ),
    RoundaboutPassStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutPassStepDetails),
    ),
    TurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnStepDetails),
    ),
    Type: RouteRentalTravelStepType,
    UTurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteUTurnStepDetails),
    ),
  }).annotate({ identifier: "RouteRentalTravelStep" }),
);

export type RouteRentalTravelStep = typeof RouteRentalTravelStep.Type;

export const RouteTaxiTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContinueStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteContinueStepDetails),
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
    Duration: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    ExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteExitStepDetails),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    KeepStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteKeepStepDetails),
    ),
    RampStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRampStepDetails),
    ),
    RoundaboutEnterStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutEnterStepDetails),
    ),
    RoundaboutExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutExitStepDetails),
    ),
    RoundaboutPassStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutPassStepDetails),
    ),
    TurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnStepDetails),
    ),
    Type: RouteTaxiTravelStepType,
    UTurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteUTurnStepDetails),
    ),
  }).annotate({ identifier: "RouteTaxiTravelStep" }),
);

export type RouteTaxiTravelStep = typeof RouteTaxiTravelStep.Type;

export const RouteTransitTransportModeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Accessibility: Schema_optionalKey(
        optionalRestJsonMember(RouteAccessibilityAvailabilityDetails),
      ),
      Color: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
        ),
      ),
      Headsign: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      LongRouteName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Mode: RouteTransitMode,
      RouteName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      ShortRouteName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      TextColor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
        ),
      ),
    }).annotate({ identifier: "RouteTransitTransportModeDetails" }),
  );

export type RouteTransitTransportModeDetails =
  typeof RouteTransitTransportModeDetails.Type;

export const RouteAccessPointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accessibility: Schema_optionalKey(
      optionalRestJsonMember(RouteAccessibilityAvailabilityDetails),
    ),
  }).annotate({ identifier: "RouteAccessPointDetails" }),
);

export type RouteAccessPointDetails = typeof RouteAccessPointDetails.Type;

export const RouteStationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accessibility: Schema_optionalKey(
      optionalRestJsonMember(RouteAccessibilityAvailabilityDetails),
    ),
    PlatformName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ShortName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RouteStationDetails" }),
);

export type RouteStationDetails = typeof RouteStationDetails.Type;

export const RouteViolatedConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllHazardsRestricted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    AxleCount: Schema_optionalKey(
      optionalRestJsonMember(RouteNoticeDetailRange),
    ),
    HazardousCargos: Schema_Array(RouteHazardousCargoType).check(
      Schema_isMaxLength(11),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    MaxHeight: Schema_optionalKey(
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
    MaxKpraLength: Schema_optionalKey(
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
    MaxLength: Schema_optionalKey(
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
    MaxPayloadCapacity: Schema_optionalKey(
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
    MaxWeight: Schema_optionalKey(
      optionalRestJsonMember(RouteWeightConstraint),
    ),
    MaxWeightPerAxle: Schema_optionalKey(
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
    MaxWeightPerAxleGroup: Schema_optionalKey(
      optionalRestJsonMember(WeightPerAxleGroup),
    ),
    MaxWidth: Schema_optionalKey(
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
    Occupancy: Schema_optionalKey(
      optionalRestJsonMember(RouteNoticeDetailRange),
    ),
    RestrictedTimes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TimeDependent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TrailerCount: Schema_optionalKey(
      optionalRestJsonMember(RouteNoticeDetailRange),
    ),
    TravelMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TruckRoadType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TruckType: Schema_optionalKey(optionalRestJsonMember(RouteTruckType)),
    TunnelRestrictionCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteViolatedConstraints" }),
);

export type RouteViolatedConstraints = typeof RouteViolatedConstraints.Type;

export const RouteTollPass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IncludesReturnTrip: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    SeniorPass: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TransferCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    TripCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ValidityPeriod: Schema_optionalKey(
      optionalRestJsonMember(RouteTollPassValidityPeriod),
    ),
  }).annotate({ identifier: "RouteTollPass" }),
);

export type RouteTollPass = typeof RouteTollPass.Type;

export const RouteMatrixDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixDestinationOptions),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
  }).annotate({ identifier: "RouteMatrixDestination" }),
);

export type RouteMatrixDestination = typeof RouteMatrixDestination.Type;

export const RouteMatrixOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_optionalKey(
      optionalRestJsonMember(RouteMatrixOriginOptions),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
  }).annotate({ identifier: "RouteMatrixOrigin" }),
);

export type RouteMatrixOrigin = typeof RouteMatrixOrigin.Type;

export const CalculateIsolinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ArrivalTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern),
        ),
      ),
      DepartureTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern),
        ),
      ),
      IsolineGeometryFormat: GeometryFormat,
      Isolines: Schema_Array(Isoline).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      SnappedDestination: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ),
      ),
      SnappedOrigin: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ),
      ),
    }),
  );

export type CalculateIsolinesResponseContent =
  typeof CalculateIsolinesResponseContent.Type;

export const CalculateRouteMatrixResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ErrorCount: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      RouteMatrix: Schema_Array(Schema_Array(RouteMatrixEntry)),
      RoutingBoundary: RouteMatrixBoundary,
    }),
  );

export type CalculateRouteMatrixResponseContent =
  typeof CalculateRouteMatrixResponseContent.Type;

export const OptimizeWaypointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Connections: Schema_Array(WaypointOptimizationConnection),
      Distance: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      Duration: Schema_Number.annotate({
        format: "password",
        default: 0,
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      ImpedingWaypoints: Schema_Array(WaypointOptimizationImpedingWaypoint),
      OptimizedWaypoints: Schema_Array(WaypointOptimizationOptimizedWaypoint),
      TimeBreakdown: WaypointOptimizationTimeBreakdown,
    }),
  );

export type OptimizeWaypointsResponseContent =
  typeof OptimizeWaypointsResponseContent.Type;

export const SnapToRoadsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    SnappedGeometryFormat: Schema_optionalKey(
      optionalRestJsonMember(GeometryFormat),
    ),
    SnapRadius: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    TracePoints: Schema_Array(RoadSnapTracePoint).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(5000),
    ),
    TravelMode: Schema_optionalKey(optionalRestJsonMember(RoadSnapTravelMode)),
    TravelModeOptions: Schema_optionalKey(
      optionalRestJsonMember(RoadSnapTravelModeOptions),
    ),
  }),
);

export type SnapToRoadsRequest = typeof SnapToRoadsRequest.Type;

export const IsolineAvoidanceOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Areas: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IsolineAvoidanceArea)),
    ),
    CarShuttleTrains: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    ControlledAccessHighways: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    DirtRoads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Ferries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    SeasonalClosure: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TollRoads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TollTransponders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TruckRoadTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(12),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Tunnels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    UTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    ZoneCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IsolineAvoidanceZoneCategory).check(
          Schema_isMaxLength(3),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IsolineAvoidanceOptions" }),
);

export type IsolineAvoidanceOptions = typeof IsolineAvoidanceOptions.Type;

export const RouteAvoidanceOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Areas: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteAvoidanceArea)),
    ),
    CarShuttleTrains: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    ControlledAccessHighways: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    DirtRoads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Ferries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    SeasonalClosure: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TollRoads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TollTransponders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TruckRoadTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(12),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Tunnels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    UTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    ZoneCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteAvoidanceZoneCategory).check(Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "RouteAvoidanceOptions" }),
);

export type RouteAvoidanceOptions = typeof RouteAvoidanceOptions.Type;

export const RouteTravelModeOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Car: Schema_optionalKey(optionalRestJsonMember(RouteCarOptions)),
    Pedestrian: Schema_optionalKey(
      optionalRestJsonMember(RoutePedestrianOptions),
    ),
    Scooter: Schema_optionalKey(optionalRestJsonMember(RouteScooterOptions)),
    Truck: Schema_optionalKey(optionalRestJsonMember(RouteTruckOptions)),
    Intermodal: Schema_optionalKey(
      optionalRestJsonMember(RouteIntermodalOptions),
    ),
    Transit: Schema_optionalKey(optionalRestJsonMember(RouteTransitOptions)),
  }).annotate({ identifier: "RouteTravelModeOptions" }),
);

export type RouteTravelModeOptions = typeof RouteTravelModeOptions.Type;

export const RouteSignpost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Labels: Schema_Array(RouteSignpostLabel),
  }).annotate({ identifier: "RouteSignpost" }),
);

export type RouteSignpost = typeof RouteSignpost.Type;

export const WaypointOptimizationDestinationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessHours: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationAccessHours),
      ),
      AppointmentTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern),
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
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      ServiceDuration: Schema_optionalKey(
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
      SideOfStreet: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationSideOfStreetOptions),
      ),
    }).annotate({ identifier: "WaypointOptimizationDestinationOptions" }),
  );

export type WaypointOptimizationDestinationOptions =
  typeof WaypointOptimizationDestinationOptions.Type;

export const WaypointOptimizationWaypoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccessHours: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationAccessHours),
      ),
      AppointmentTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern),
        ),
      ),
      Before: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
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
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ServiceDuration: Schema_optionalKey(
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
      SideOfStreet: Schema_optionalKey(
        optionalRestJsonMember(WaypointOptimizationSideOfStreetOptions),
      ),
    }).annotate({ identifier: "WaypointOptimizationWaypoint" }),
);

export type WaypointOptimizationWaypoint =
  typeof WaypointOptimizationWaypoint.Type;

export const RouteSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Duration: Schema_optionalKey(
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
    Tolls: Schema_optionalKey(optionalRestJsonMember(RouteTollSummary)),
  }).annotate({ identifier: "RouteSummary" }),
);

export type RouteSummary = typeof RouteSummary.Type;

export const RouteTransitNextDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Delay: Schema_optionalKey(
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
    PlatformName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(RouteTransitTripStatus)),
    Time: Schema_String.annotate({ format: "password" }).check(schemaPattern),
    Transport: Schema_optionalKey(
      optionalRestJsonMember(RouteTransitTransportModeDetails),
    ),
  }).annotate({ identifier: "RouteTransitNextDeparture" }),
);

export type RouteTransitNextDeparture = typeof RouteTransitNextDeparture.Type;

export const RoutePedestrianPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessPointDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteAccessPointDetails),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    SideOfStreet: Schema_optionalKey(optionalRestJsonMember(RouteSideOfStreet)),
    StationDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteStationDetails),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RoutePedestrianPlaceType)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RoutePedestrianPlace" }),
);

export type RoutePedestrianPlace = typeof RoutePedestrianPlace.Type;

export const RouteVehiclePlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    SideOfStreet: Schema_optionalKey(optionalRestJsonMember(RouteSideOfStreet)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    AccessPointDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteAccessPointDetails),
    ),
    StationDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteStationDetails),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteVehiclePlaceType)),
  }).annotate({ identifier: "RouteVehiclePlace" }),
);

export type RouteVehiclePlace = typeof RouteVehiclePlace.Type;

export const RouteRentalPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessPointDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteAccessPointDetails),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    StationDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteStationDetails),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteRentalPlaceType)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteRentalPlace" }),
);

export type RouteRentalPlace = typeof RouteRentalPlace.Type;

export const RouteTaxiPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessPointDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteAccessPointDetails),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    StationDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteStationDetails),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteTaxiPlaceType)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteTaxiPlace" }),
);

export type RouteTaxiPlace = typeof RouteTaxiPlace.Type;

export const RouteTransitPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    OriginalPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      ),
    ),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(3)),
    StationDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteStationDetails),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteTransitPlaceType)),
    WaypointIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteTransitPlace" }),
);

export type RouteTransitPlace = typeof RouteTransitPlace.Type;

export const RouteVehicleNoticeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ViolatedConstraints: Schema_optionalKey(
      optionalRestJsonMember(RouteViolatedConstraints),
    ),
  }).annotate({ identifier: "RouteVehicleNoticeDetail" }),
);

export type RouteVehicleNoticeDetail = typeof RouteVehicleNoticeDetail.Type;

export const RouteTollRate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicableTimes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ConvertedPrice: Schema_optionalKey(optionalRestJsonMember(RouteTollPrice)),
    Id: Schema_String.annotate({ format: "password" }),
    LocalPrice: RouteTollPrice,
    Name: Schema_String.annotate({ format: "password" }),
    Pass: Schema_optionalKey(optionalRestJsonMember(RouteTollPass)),
    PaymentMethods: Schema_Array(RouteTollPaymentMethod).check(
      Schema_isMaxLength(8),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    Transponders: Schema_Array(RouteTransponder),
  }).annotate({ identifier: "RouteTollRate" }),
);

export type RouteTollRate = typeof RouteTollRate.Type;

export const CalculateRouteMatrixRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Allow: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixAllowOptions),
      ),
      Avoid: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixAvoidanceOptions),
      ),
      DepartNow: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      DepartureTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern),
        ),
      ),
      Destinations: Schema_Array(RouteMatrixDestination).check(
        Schema_isMinLength(1),
      ),
      Exclude: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixExclusionOptions),
      ),
      Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      OptimizeRoutingFor: Schema_optionalKey(
        optionalRestJsonMember(RoutingObjective),
      ),
      Origins: Schema_Array(RouteMatrixOrigin).check(Schema_isMinLength(1)),
      RoutingBoundary: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixBoundary),
      ),
      Traffic: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixTrafficOptions),
      ),
      TravelMode: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixTravelMode),
      ),
      TravelModeOptions: Schema_optionalKey(
        optionalRestJsonMember(RouteMatrixTravelModeOptions),
      ),
    }),
);

export type CalculateRouteMatrixRequest =
  typeof CalculateRouteMatrixRequest.Type;

export const CalculateIsolinesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Allow: Schema_optionalKey(optionalRestJsonMember(IsolineAllowOptions)),
    ArrivalTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Avoid: Schema_optionalKey(optionalRestJsonMember(IsolineAvoidanceOptions)),
    DepartNow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    DepartureTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    DestinationOptions: Schema_optionalKey(
      optionalRestJsonMember(IsolineDestinationOptions),
    ),
    IsolineGeometryFormat: Schema_optionalKey(
      optionalRestJsonMember(GeometryFormat),
    ),
    IsolineGranularity: Schema_optionalKey(
      optionalRestJsonMember(IsolineGranularityOptions),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    OptimizeIsolineFor: Schema_optionalKey(
      optionalRestJsonMember(IsolineOptimizationObjective),
    ),
    OptimizeRoutingFor: Schema_optionalKey(
      optionalRestJsonMember(RoutingObjective),
    ),
    Origin: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    OriginOptions: Schema_optionalKey(
      optionalRestJsonMember(IsolineOriginOptions),
    ),
    Thresholds: IsolineThresholds,
    Traffic: Schema_optionalKey(optionalRestJsonMember(IsolineTrafficOptions)),
    TravelMode: Schema_optionalKey(optionalRestJsonMember(IsolineTravelMode)),
    TravelModeOptions: Schema_optionalKey(
      optionalRestJsonMember(IsolineTravelModeOptions),
    ),
  }),
);

export type CalculateIsolinesRequest = typeof CalculateIsolinesRequest.Type;

export const CalculateRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Allow: Schema_optionalKey(optionalRestJsonMember(RouteAllowOptions)),
    ArrivalTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Avoid: Schema_optionalKey(optionalRestJsonMember(RouteAvoidanceOptions)),
    DepartNow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    DepartureTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Destination: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    DestinationOptions: Schema_optionalKey(
      optionalRestJsonMember(RouteDestinationOptions),
    ),
    Driver: Schema_optionalKey(optionalRestJsonMember(RouteDriverOptions)),
    Exclude: Schema_optionalKey(optionalRestJsonMember(RouteExclusionOptions)),
    InstructionsMeasurementSystem: Schema_optionalKey(
      optionalRestJsonMember(MeasurementSystem),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Languages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
    LegAdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteLegAdditionalFeature).check(
          Schema_isMaxLength(12),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    LegGeometryFormat: Schema_optionalKey(
      optionalRestJsonMember(GeometryFormat),
    ),
    MaxAlternatives: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    OptimizeRoutingFor: Schema_optionalKey(
      optionalRestJsonMember(RoutingObjective),
    ),
    Origin: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    OriginOptions: Schema_optionalKey(
      optionalRestJsonMember(RouteOriginOptions),
    ),
    SpanAdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RouteSpanAdditionalFeature).check(
          Schema_isMaxLength(24),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Tolls: Schema_optionalKey(optionalRestJsonMember(RouteTollOptions)),
    Traffic: Schema_optionalKey(optionalRestJsonMember(RouteTrafficOptions)),
    TravelMode: Schema_optionalKey(optionalRestJsonMember(RouteTravelMode)),
    TravelModeOptions: Schema_optionalKey(
      optionalRestJsonMember(RouteTravelModeOptions),
    ),
    TravelStepType: Schema_optionalKey(
      optionalRestJsonMember(RouteTravelStepType),
    ),
    Waypoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteWaypoint)),
    ),
  }),
);

export type CalculateRoutesRequest = typeof CalculateRoutesRequest.Type;

export const RoutePedestrianTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContinueStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteContinueStepDetails),
    ),
    CurrentRoad: Schema_optionalKey(optionalRestJsonMember(RouteRoad)),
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
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    ExitNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LocalizedString)),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    KeepStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteKeepStepDetails),
    ),
    NextRoad: Schema_optionalKey(optionalRestJsonMember(RouteRoad)),
    RoundaboutEnterStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutEnterStepDetails),
    ),
    RoundaboutExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutExitStepDetails),
    ),
    RoundaboutPassStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutPassStepDetails),
    ),
    Signpost: Schema_optionalKey(optionalRestJsonMember(RouteSignpost)),
    TurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnStepDetails),
    ),
    Type: RoutePedestrianTravelStepType,
  }).annotate({ identifier: "RoutePedestrianTravelStep" }),
);

export type RoutePedestrianTravelStep = typeof RoutePedestrianTravelStep.Type;

export const RouteVehicleTravelStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContinueHighwayStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteContinueHighwayStepDetails),
    ),
    ContinueStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteContinueStepDetails),
    ),
    CurrentRoad: Schema_optionalKey(optionalRestJsonMember(RouteRoad)),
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
    Duration: Schema_Number.annotate({ format: "password", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    EnterHighwayStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteEnterHighwayStepDetails),
    ),
    ExitNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LocalizedString)),
    ),
    ExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteExitStepDetails),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Instruction: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    KeepStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteKeepStepDetails),
    ),
    NextRoad: Schema_optionalKey(optionalRestJsonMember(RouteRoad)),
    RampStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRampStepDetails),
    ),
    RoundaboutEnterStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutEnterStepDetails),
    ),
    RoundaboutExitStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutExitStepDetails),
    ),
    RoundaboutPassStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRoundaboutPassStepDetails),
    ),
    Signpost: Schema_optionalKey(optionalRestJsonMember(RouteSignpost)),
    TurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteTurnStepDetails),
    ),
    Type: RouteVehicleTravelStepType,
    UTurnStepDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteUTurnStepDetails),
    ),
  }).annotate({ identifier: "RouteVehicleTravelStep" }),
);

export type RouteVehicleTravelStep = typeof RouteVehicleTravelStep.Type;

export const OptimizeWaypointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Avoid: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationAvoidanceOptions),
    ),
    Clustering: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationClusteringOptions),
    ),
    DepartureTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    DestinationOptions: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationDestinationOptions),
    ),
    Driver: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationDriverOptions),
    ),
    Exclude: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationExclusionOptions),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    OptimizeSequencingFor: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationSequencingObjective),
    ),
    Origin: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    OriginOptions: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationOriginOptions),
    ),
    Traffic: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationTrafficOptions),
    ),
    TravelMode: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationTravelMode),
    ),
    TravelModeOptions: Schema_optionalKey(
      optionalRestJsonMember(WaypointOptimizationTravelModeOptions),
    ),
    Waypoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WaypointOptimizationWaypoint)),
    ),
  }),
);

export type OptimizeWaypointsRequest = typeof OptimizeWaypointsRequest.Type;

export const RoutePedestrianArrival = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RoutePedestrianPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RoutePedestrianArrival" }),
);

export type RoutePedestrianArrival = typeof RoutePedestrianArrival.Type;

export const RoutePedestrianDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RoutePedestrianPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RoutePedestrianDeparture" }),
);

export type RoutePedestrianDeparture = typeof RoutePedestrianDeparture.Type;

export const RouteVehicleArrival = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteVehiclePlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteVehicleArrival" }),
);

export type RouteVehicleArrival = typeof RouteVehicleArrival.Type;

export const RouteVehicleDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteVehiclePlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteVehicleDeparture" }),
);

export type RouteVehicleDeparture = typeof RouteVehicleDeparture.Type;

export const RouteRentalArrival = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteRentalPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteRentalArrival" }),
);

export type RouteRentalArrival = typeof RouteRentalArrival.Type;

export const RouteRentalDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteRentalPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteRentalDeparture" }),
);

export type RouteRentalDeparture = typeof RouteRentalDeparture.Type;

export const RouteTaxiArrival = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteTaxiPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteTaxiArrival" }),
);

export type RouteTaxiArrival = typeof RouteTaxiArrival.Type;

export const RouteTaxiDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: RouteTaxiPlace,
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteTaxiDeparture" }),
);

export type RouteTaxiDeparture = typeof RouteTaxiDeparture.Type;

export const RouteTransitArrival = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Delay: Schema_optionalKey(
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
    Place: RouteTransitPlace,
    Status: Schema_optionalKey(optionalRestJsonMember(RouteTransitTripStatus)),
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteTransitArrival" }),
);

export type RouteTransitArrival = typeof RouteTransitArrival.Type;

export const RouteTransitDeparture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Delay: Schema_optionalKey(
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
    Place: RouteTransitPlace,
    Status: Schema_optionalKey(optionalRestJsonMember(RouteTransitTripStatus)),
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
  }).annotate({ identifier: "RouteTransitDeparture" }),
);

export type RouteTransitDeparture = typeof RouteTransitDeparture.Type;

export const RouteVehicleNotice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RouteVehicleNoticeCode,
    Details: Schema_Array(RouteVehicleNoticeDetail),
    Impact: Schema_optionalKey(optionalRestJsonMember(RouteNoticeImpact)),
  }).annotate({ identifier: "RouteVehicleNotice" }),
);

export type RouteVehicleNotice = typeof RouteVehicleNotice.Type;

export const RouteToll = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_3,
        ),
      ),
    ),
    PaymentSites: Schema_Array(RouteTollPaymentSite),
    Rates: Schema_Array(RouteTollRate),
    Systems: Schema_Array(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "RouteToll" }),
);

export type RouteToll = typeof RouteToll.Type;

export const RoutePedestrianLegDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTravelSteps: Schema_Array(RoutePedestrianAfterTravelStep).annotate({
      default: [],
    }),
    Arrival: RoutePedestrianArrival,
    Departure: RoutePedestrianDeparture,
    Notices: Schema_Array(RoutePedestrianNotice),
    PassThroughWaypoints: Schema_Array(RoutePassThroughWaypoint),
    Spans: Schema_Array(RoutePedestrianSpan),
    Summary: Schema_optionalKey(optionalRestJsonMember(RoutePedestrianSummary)),
    TravelSteps: Schema_Array(RoutePedestrianTravelStep),
  }).annotate({ identifier: "RoutePedestrianLegDetails" }),
);

export type RoutePedestrianLegDetails = typeof RoutePedestrianLegDetails.Type;

export const RouteRentalLegDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTravelSteps: Schema_Array(RouteRentalAfterTravelStep),
    Agency: RouteRentalAgency,
    Arrival: RouteRentalArrival,
    Attributions: Schema_Array(RouteAttribution),
    BeforeTravelSteps: Schema_Array(RouteRentalBeforeTravelStep),
    BookingWebLinks: Schema_Array(RouteWebLink),
    Departure: RouteRentalDeparture,
    Summary: Schema_optionalKey(optionalRestJsonMember(RouteRentalSummary)),
    Transport: RouteRentalTransportModeDetails,
    TravelSteps: Schema_Array(RouteRentalTravelStep),
  }).annotate({ identifier: "RouteRentalLegDetails" }),
);

export type RouteRentalLegDetails = typeof RouteRentalLegDetails.Type;

export const RouteTaxiLegDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTravelSteps: Schema_Array(RouteTaxiAfterTravelStep),
    Agency: RouteTaxiAgency,
    Arrival: RouteTaxiArrival,
    Attributions: Schema_Array(RouteAttribution),
    BeforeTravelSteps: Schema_Array(RouteTaxiBeforeTravelStep),
    BookingWebLinks: Schema_Array(RouteWebLink),
    Departure: RouteTaxiDeparture,
    Notices: Schema_Array(RouteTaxiNotice),
    Summary: Schema_optionalKey(optionalRestJsonMember(RouteTaxiSummary)),
    Transport: RouteTaxiTransportModeDetails,
    TravelSteps: Schema_Array(RouteTaxiTravelStep),
  }).annotate({ identifier: "RouteTaxiLegDetails" }),
);

export type RouteTaxiLegDetails = typeof RouteTaxiLegDetails.Type;

export const RouteTransitIntermediateStop = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteTransitIntermediateStopAttribute).check(
            Schema_isMaxLength(2),
          ),
        ),
      ),
      Departure: RouteTransitDeparture,
      Duration: Schema_Number.annotate({ format: "password" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
      GeometryOffset: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Transport: Schema_optionalKey(
        optionalRestJsonMember(RouteTransitTransportModeDetails),
      ),
    }).annotate({ identifier: "RouteTransitIntermediateStop" }),
);

export type RouteTransitIntermediateStop =
  typeof RouteTransitIntermediateStop.Type;

export const RouteVehicleLegDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTravelSteps: Schema_Array(RouteVehicleAfterTravelStep).annotate({
      default: [],
    }),
    Arrival: RouteVehicleArrival,
    Departure: RouteVehicleDeparture,
    Incidents: Schema_Array(RouteVehicleIncident),
    Notices: Schema_Array(RouteVehicleNotice),
    PassThroughWaypoints: Schema_Array(RoutePassThroughWaypoint),
    Spans: Schema_Array(RouteVehicleSpan),
    Summary: Schema_optionalKey(optionalRestJsonMember(RouteVehicleSummary)),
    Tolls: Schema_Array(RouteToll),
    TollSystems: Schema_Array(RouteTollSystem),
    TravelSteps: Schema_Array(RouteVehicleTravelStep),
    TruckRoadTypes: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(3),
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(12),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    Zones: Schema_Array(RouteZone),
  }).annotate({ identifier: "RouteVehicleLegDetails" }),
);

export type RouteVehicleLegDetails = typeof RouteVehicleLegDetails.Type;

export const RouteTransitLegDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTravelSteps: Schema_Array(RouteTransitAfterTravelStep),
    Agency: Schema_optionalKey(optionalRestJsonMember(RouteTransitAgency)),
    Arrival: RouteTransitArrival,
    Attributions: Schema_Array(RouteAttribution),
    BeforeTravelSteps: Schema_Array(RouteTransitBeforeTravelStep),
    BookingWebLinks: Schema_Array(RouteWebLink),
    Departure: RouteTransitDeparture,
    Incidents: Schema_Array(RouteTransitIncident),
    IntermediateStops: Schema_Array(RouteTransitIntermediateStop),
    NextDepartures: Schema_Array(RouteTransitNextDeparture),
    Notices: Schema_Array(RouteTransitNotice),
    PassThroughWaypoints: Schema_Array(RoutePassThroughWaypoint),
    Spans: Schema_Array(RouteTransitSpan),
    Summary: Schema_optionalKey(optionalRestJsonMember(RouteTransitSummary)),
    Transport: RouteTransitTransportModeDetails,
    TravelSteps: Schema_Array(RouteTransitTravelStep),
  }).annotate({ identifier: "RouteTransitLegDetails" }),
);

export type RouteTransitLegDetails = typeof RouteTransitLegDetails.Type;

export const RouteLeg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FerryLegDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteFerryLegDetails),
    ),
    Geometry: RouteLegGeometry,
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PedestrianLegDetails: Schema_optionalKey(
      optionalRestJsonMember(RoutePedestrianLegDetails),
    ),
    TravelMode: RouteLegTravelMode,
    Type: RouteLegType,
    VehicleLegDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteVehicleLegDetails),
    ),
    RentalLegDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteRentalLegDetails),
    ),
    TaxiLegDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteTaxiLegDetails),
    ),
    TransitLegDetails: Schema_optionalKey(
      optionalRestJsonMember(RouteTransitLegDetails),
    ),
  }).annotate({ identifier: "RouteLeg" }),
);

export type RouteLeg = typeof RouteLeg.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Legs: Schema_Array(RouteLeg),
    MajorRoadLabels: Schema_Array(RouteMajorRoadLabel).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(2),
    ),
    Summary: Schema_optionalKey(optionalRestJsonMember(RouteSummary)),
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const CalculateRoutesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LegGeometryFormat: GeometryFormat,
      Notices: Schema_Array(RouteResponseNotice),
      Routes: Schema_Array(Route),
    }),
);

export type CalculateRoutesResponseContent =
  typeof CalculateRoutesResponseContent.Type;
