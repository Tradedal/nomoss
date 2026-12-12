import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CalculateIsolinesRequest as Schemas_CalculateIsolinesRequest,
  CalculateIsolinesResponseContent as Schemas_CalculateIsolinesResponseContent,
  CalculateRouteMatrixRequest as Schemas_CalculateRouteMatrixRequest,
  CalculateRouteMatrixResponseContent as Schemas_CalculateRouteMatrixResponseContent,
  CalculateRoutesRequest as Schemas_CalculateRoutesRequest,
  CalculateRoutesResponseContent as Schemas_CalculateRoutesResponseContent,
  InternalServerException as Schemas_InternalServerException,
  OptimizeWaypointsRequest as Schemas_OptimizeWaypointsRequest,
  OptimizeWaypointsResponseContent as Schemas_OptimizeWaypointsResponseContent,
  SnapToRoadsRequest as Schemas_SnapToRoadsRequest,
  SnapToRoadsResponseContent as Schemas_SnapToRoadsResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const geoRoutesService: AwsServiceDefinition = {
  service: "com.amazonaws.georoutes#RoutesService",
  version: "2020-11-19",
  protocol: "restJson1",
  signingName: "geo-routes",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://routes.geo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://routes.geo.{region}.us-gov.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-routes.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-routes.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-routes.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-routes.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-routes.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://routes.geo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://routes.geo-fips.{region}.us-gov.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-routes-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-routes-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-routes-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-routes-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-routes-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://routes.geo.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://routes.geo.{region}.us-gov.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-routes.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-routes.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-routes.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-routes.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-routes.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://routes.geo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://routes.geo-fips.{region}.us-gov.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-routes-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-routes-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-routes-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-routes-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-routes-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const geoRoutesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const geoRoutesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const geoRoutesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const geoRoutesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const calculateIsolinesOperation = () =>
  ({
    name: "CalculateIsolines",
    method: "POST",
    path: "/v2/isolines",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CalculateIsolinesRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_CalculateIsolinesRequest.mapFields(
        FxStruct_pick([
          "IsolineGranularity",
          "Origin",
          "DepartureTime",
          "Destination",
          "DepartNow",
          "Thresholds",
          "Traffic",
          "TravelModeOptions",
          "DestinationOptions",
          "OriginOptions",
          "TravelMode",
          "Allow",
          "OptimizeIsolineFor",
          "OptimizeRoutingFor",
          "IsolineGeometryFormat",
          "Avoid",
          "ArrivalTime",
        ]),
      ),
    },
    input: Schemas_CalculateIsolinesRequest,
    output: Schemas_CalculateIsolinesResponseContent,
    errors: [
      geoRoutesErrorAccessDeniedException,
      geoRoutesErrorInternalServerException,
      geoRoutesErrorThrottlingException,
      geoRoutesErrorValidationException,
    ],
  }) as const;

const calculateRouteMatrixOperation = () =>
  ({
    name: "CalculateRouteMatrix",
    method: "POST",
    path: "/v2/route-matrix",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CalculateRouteMatrixRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_CalculateRouteMatrixRequest.mapFields(
        FxStruct_pick([
          "DepartureTime",
          "Origins",
          "DepartNow",
          "Exclude",
          "Traffic",
          "TravelModeOptions",
          "Destinations",
          "RoutingBoundary",
          "TravelMode",
          "Allow",
          "OptimizeRoutingFor",
          "Avoid",
        ]),
      ),
    },
    input: Schemas_CalculateRouteMatrixRequest,
    output: Schemas_CalculateRouteMatrixResponseContent,
    errors: [
      geoRoutesErrorAccessDeniedException,
      geoRoutesErrorInternalServerException,
      geoRoutesErrorThrottlingException,
      geoRoutesErrorValidationException,
    ],
  }) as const;

const calculateRoutesOperation = () =>
  ({
    name: "CalculateRoutes",
    method: "POST",
    path: "/v2/routes",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CalculateRoutesRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_CalculateRoutesRequest.mapFields(
        FxStruct_pick([
          "Origin",
          "DepartureTime",
          "Destination",
          "Exclude",
          "Traffic",
          "TravelModeOptions",
          "Driver",
          "Languages",
          "OriginOptions",
          "TravelMode",
          "MaxAlternatives",
          "OptimizeRoutingFor",
          "InstructionsMeasurementSystem",
          "Avoid",
          "ArrivalTime",
          "Waypoints",
          "LegGeometryFormat",
          "DepartNow",
          "LegAdditionalFeatures",
          "DestinationOptions",
          "Tolls",
          "Allow",
          "TravelStepType",
          "SpanAdditionalFeatures",
        ]),
      ),
    },
    input: Schemas_CalculateRoutesRequest,
    output: Schemas_CalculateRoutesResponseContent,
    errors: [
      geoRoutesErrorAccessDeniedException,
      geoRoutesErrorInternalServerException,
      geoRoutesErrorThrottlingException,
      geoRoutesErrorValidationException,
    ],
  }) as const;

const optimizeWaypointsOperation = () =>
  ({
    name: "OptimizeWaypoints",
    method: "POST",
    path: "/v2/optimize-waypoints",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_OptimizeWaypointsRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_OptimizeWaypointsRequest.mapFields(
        FxStruct_pick([
          "OptimizeSequencingFor",
          "Origin",
          "Waypoints",
          "DepartureTime",
          "Destination",
          "Exclude",
          "Traffic",
          "TravelModeOptions",
          "DestinationOptions",
          "Driver",
          "Clustering",
          "OriginOptions",
          "TravelMode",
          "Avoid",
        ]),
      ),
    },
    input: Schemas_OptimizeWaypointsRequest,
    output: Schemas_OptimizeWaypointsResponseContent,
    errors: [
      geoRoutesErrorAccessDeniedException,
      geoRoutesErrorInternalServerException,
      geoRoutesErrorThrottlingException,
      geoRoutesErrorValidationException,
    ],
  }) as const;

const snapToRoadsOperation = () =>
  ({
    name: "SnapToRoads",
    method: "POST",
    path: "/v2/snap-to-roads",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SnapToRoadsRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SnapToRoadsRequest.mapFields(
        FxStruct_pick([
          "TracePoints",
          "SnappedGeometryFormat",
          "TravelModeOptions",
          "SnapRadius",
          "TravelMode",
        ]),
      ),
    },
    input: Schemas_SnapToRoadsRequest,
    output: Schemas_SnapToRoadsResponseContent,
    errors: [
      geoRoutesErrorAccessDeniedException,
      geoRoutesErrorInternalServerException,
      geoRoutesErrorThrottlingException,
      geoRoutesErrorValidationException,
    ],
  }) as const;

/** Calculates areas that can be reached within specified time or distance thresholds from a given point. For example, you can use this operation to determine the area within a 30-minute drive of a store location, find neighborhoods within walking distance of a school, or identify delivery zones based on drive time. */
export const makeCalculateIsolines = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoRoutesService)(calculateIsolinesOperation()),
  );

/** Use CalculateRouteMatrix to compute results for all pairs of Origins to Destinations. Each row corresponds to one entry in Origins. Each entry in the row corresponds to the route from that entry in Origins to an entry in Destinations positions. */
export const makeCalculateRouteMatrix = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoRoutesService)(calculateRouteMatrixOperation()),
  );

/** CalculateRoutes computes routes given the following required parameters: Origin and Destination. */
export const makeCalculateRoutes = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoRoutesService)(calculateRoutesOperation()),
  );

/** OptimizeWaypoints calculates the optimal order to travel between a set of waypoints to minimize either the travel time or the distance travelled during the journey, based on road network restrictions and the traffic pattern data. */
export const makeOptimizeWaypoints = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoRoutesService)(optimizeWaypointsOperation()),
  );

/** SnapToRoads matches GPS trace to roads most likely traveled on. */
export const makeSnapToRoads = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoRoutesService)(snapToRoadsOperation()),
  );

/** The makeGeoRoutesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGeoRoutesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(geoRoutesService);
    return {
      /** Calculates areas that can be reached within specified time or distance thresholds from a given point. For example, you can use this operation to determine the area within a 30-minute drive of a store location, find neighborhoods within walking distance of a school, or identify delivery zones based on drive time. */
      calculateIsolines: bindOperation(calculateIsolinesOperation()),
      /** Use CalculateRouteMatrix to compute results for all pairs of Origins to Destinations. Each row corresponds to one entry in Origins. Each entry in the row corresponds to the route from that entry in Origins to an entry in Destinations positions. */
      calculateRouteMatrix: bindOperation(calculateRouteMatrixOperation()),
      /** CalculateRoutes computes routes given the following required parameters: Origin and Destination. */
      calculateRoutes: bindOperation(calculateRoutesOperation()),
      /** OptimizeWaypoints calculates the optimal order to travel between a set of waypoints to minimize either the travel time or the distance travelled during the journey, based on road network restrictions and the traffic pattern data. */
      optimizeWaypoints: bindOperation(optimizeWaypointsOperation()),
      /** SnapToRoads matches GPS trace to roads most likely traveled on. */
      snapToRoads: bindOperation(snapToRoadsOperation()),
    };
  },
);
