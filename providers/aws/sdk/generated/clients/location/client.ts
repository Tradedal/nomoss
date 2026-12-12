import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateTrackerConsumerRequest as Schemas_AssociateTrackerConsumerRequest,
  BatchDeleteDevicePositionHistoryRequest as Schemas_BatchDeleteDevicePositionHistoryRequest,
  BatchDeleteDevicePositionHistoryResponseContent as Schemas_BatchDeleteDevicePositionHistoryResponseContent,
  BatchDeleteGeofenceRequest as Schemas_BatchDeleteGeofenceRequest,
  BatchDeleteGeofenceResponseContent as Schemas_BatchDeleteGeofenceResponseContent,
  BatchEvaluateGeofencesRequest as Schemas_BatchEvaluateGeofencesRequest,
  BatchEvaluateGeofencesResponseContent as Schemas_BatchEvaluateGeofencesResponseContent,
  BatchGetDevicePositionRequest as Schemas_BatchGetDevicePositionRequest,
  BatchGetDevicePositionResponseContent as Schemas_BatchGetDevicePositionResponseContent,
  BatchPutGeofenceRequest as Schemas_BatchPutGeofenceRequest,
  BatchPutGeofenceResponseContent as Schemas_BatchPutGeofenceResponseContent,
  BatchUpdateDevicePositionRequest as Schemas_BatchUpdateDevicePositionRequest,
  BatchUpdateDevicePositionResponseContent as Schemas_BatchUpdateDevicePositionResponseContent,
  CalculateRouteMatrixRequest as Schemas_CalculateRouteMatrixRequest,
  CalculateRouteMatrixResponseContent as Schemas_CalculateRouteMatrixResponseContent,
  CalculateRouteRequest as Schemas_CalculateRouteRequest,
  CalculateRouteResponseContent as Schemas_CalculateRouteResponseContent,
  CancelJobRequest as Schemas_CancelJobRequest,
  CancelJobResponseContent as Schemas_CancelJobResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateGeofenceCollectionRequest as Schemas_CreateGeofenceCollectionRequest,
  CreateGeofenceCollectionResponseContent as Schemas_CreateGeofenceCollectionResponseContent,
  CreateKeyRequest as Schemas_CreateKeyRequest,
  CreateKeyResponseContent as Schemas_CreateKeyResponseContent,
  CreateMapRequest as Schemas_CreateMapRequest,
  CreateMapResponseContent as Schemas_CreateMapResponseContent,
  CreatePlaceIndexRequest as Schemas_CreatePlaceIndexRequest,
  CreatePlaceIndexResponseContent as Schemas_CreatePlaceIndexResponseContent,
  CreateRouteCalculatorRequest as Schemas_CreateRouteCalculatorRequest,
  CreateRouteCalculatorResponseContent as Schemas_CreateRouteCalculatorResponseContent,
  CreateTrackerRequest as Schemas_CreateTrackerRequest,
  CreateTrackerResponseContent as Schemas_CreateTrackerResponseContent,
  DeleteGeofenceCollectionRequest as Schemas_DeleteGeofenceCollectionRequest,
  DeleteKeyRequest as Schemas_DeleteKeyRequest,
  DeleteMapRequest as Schemas_DeleteMapRequest,
  DeletePlaceIndexRequest as Schemas_DeletePlaceIndexRequest,
  DeleteRouteCalculatorRequest as Schemas_DeleteRouteCalculatorRequest,
  DeleteTrackerRequest as Schemas_DeleteTrackerRequest,
  DescribeGeofenceCollectionRequest as Schemas_DescribeGeofenceCollectionRequest,
  DescribeGeofenceCollectionResponseContent as Schemas_DescribeGeofenceCollectionResponseContent,
  DescribeKeyRequest as Schemas_DescribeKeyRequest,
  DescribeKeyResponseContent as Schemas_DescribeKeyResponseContent,
  DescribeMapRequest as Schemas_DescribeMapRequest,
  DescribeMapResponseContent as Schemas_DescribeMapResponseContent,
  DescribePlaceIndexRequest as Schemas_DescribePlaceIndexRequest,
  DescribePlaceIndexResponseContent as Schemas_DescribePlaceIndexResponseContent,
  DescribeRouteCalculatorRequest as Schemas_DescribeRouteCalculatorRequest,
  DescribeRouteCalculatorResponseContent as Schemas_DescribeRouteCalculatorResponseContent,
  DescribeTrackerRequest as Schemas_DescribeTrackerRequest,
  DescribeTrackerResponseContent as Schemas_DescribeTrackerResponseContent,
  DisassociateTrackerConsumerRequest as Schemas_DisassociateTrackerConsumerRequest,
  ForecastGeofenceEventsRequest as Schemas_ForecastGeofenceEventsRequest,
  ForecastGeofenceEventsResponseContent as Schemas_ForecastGeofenceEventsResponseContent,
  GetDevicePositionHistoryRequest as Schemas_GetDevicePositionHistoryRequest,
  GetDevicePositionHistoryResponseContent as Schemas_GetDevicePositionHistoryResponseContent,
  GetDevicePositionRequest as Schemas_GetDevicePositionRequest,
  GetDevicePositionResponseContent as Schemas_GetDevicePositionResponseContent,
  GetGeofenceRequest as Schemas_GetGeofenceRequest,
  GetGeofenceResponseContent as Schemas_GetGeofenceResponseContent,
  GetJobRequest as Schemas_GetJobRequest,
  GetJobResponseContent as Schemas_GetJobResponseContent,
  GetMapGlyphsRequest as Schemas_GetMapGlyphsRequest,
  GetMapGlyphsResponse as Schemas_GetMapGlyphsResponse,
  GetMapSpritesRequest as Schemas_GetMapSpritesRequest,
  GetMapSpritesResponse as Schemas_GetMapSpritesResponse,
  GetMapStyleDescriptorRequest as Schemas_GetMapStyleDescriptorRequest,
  GetMapStyleDescriptorResponse as Schemas_GetMapStyleDescriptorResponse,
  GetMapTileRequest as Schemas_GetMapTileRequest,
  GetMapTileResponse as Schemas_GetMapTileResponse,
  GetPlaceRequest as Schemas_GetPlaceRequest,
  GetPlaceResponseContent as Schemas_GetPlaceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDevicePositionsRequest as Schemas_ListDevicePositionsRequest,
  ListDevicePositionsResponseContent as Schemas_ListDevicePositionsResponseContent,
  ListGeofenceCollectionsRequest as Schemas_ListGeofenceCollectionsRequest,
  ListGeofenceCollectionsResponseContent as Schemas_ListGeofenceCollectionsResponseContent,
  ListGeofencesRequest as Schemas_ListGeofencesRequest,
  ListGeofencesResponseContent as Schemas_ListGeofencesResponseContent,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListKeysRequest as Schemas_ListKeysRequest,
  ListKeysResponseContent as Schemas_ListKeysResponseContent,
  ListMapsRequest as Schemas_ListMapsRequest,
  ListMapsResponseContent as Schemas_ListMapsResponseContent,
  ListPlaceIndexesRequest as Schemas_ListPlaceIndexesRequest,
  ListPlaceIndexesResponseContent as Schemas_ListPlaceIndexesResponseContent,
  ListRouteCalculatorsRequest as Schemas_ListRouteCalculatorsRequest,
  ListRouteCalculatorsResponseContent as Schemas_ListRouteCalculatorsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTrackerConsumersRequest as Schemas_ListTrackerConsumersRequest,
  ListTrackerConsumersResponseContent as Schemas_ListTrackerConsumersResponseContent,
  ListTrackersRequest as Schemas_ListTrackersRequest,
  ListTrackersResponseContent as Schemas_ListTrackersResponseContent,
  PutGeofenceRequest as Schemas_PutGeofenceRequest,
  PutGeofenceResponseContent as Schemas_PutGeofenceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchPlaceIndexForPositionRequest as Schemas_SearchPlaceIndexForPositionRequest,
  SearchPlaceIndexForPositionResponseContent as Schemas_SearchPlaceIndexForPositionResponseContent,
  SearchPlaceIndexForSuggestionsRequest as Schemas_SearchPlaceIndexForSuggestionsRequest,
  SearchPlaceIndexForSuggestionsResponseContent as Schemas_SearchPlaceIndexForSuggestionsResponseContent,
  SearchPlaceIndexForTextRequest as Schemas_SearchPlaceIndexForTextRequest,
  SearchPlaceIndexForTextResponseContent as Schemas_SearchPlaceIndexForTextResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartJobRequest as Schemas_StartJobRequest,
  StartJobResponseContent as Schemas_StartJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateGeofenceCollectionRequest as Schemas_UpdateGeofenceCollectionRequest,
  UpdateGeofenceCollectionResponseContent as Schemas_UpdateGeofenceCollectionResponseContent,
  UpdateKeyRequest as Schemas_UpdateKeyRequest,
  UpdateKeyResponseContent as Schemas_UpdateKeyResponseContent,
  UpdateMapRequest as Schemas_UpdateMapRequest,
  UpdateMapResponseContent as Schemas_UpdateMapResponseContent,
  UpdatePlaceIndexRequest as Schemas_UpdatePlaceIndexRequest,
  UpdatePlaceIndexResponseContent as Schemas_UpdatePlaceIndexResponseContent,
  UpdateRouteCalculatorRequest as Schemas_UpdateRouteCalculatorRequest,
  UpdateRouteCalculatorResponseContent as Schemas_UpdateRouteCalculatorResponseContent,
  UpdateTrackerRequest as Schemas_UpdateTrackerRequest,
  UpdateTrackerResponseContent as Schemas_UpdateTrackerResponseContent,
  ValidationException as Schemas_ValidationException,
  VerifyDevicePositionRequest as Schemas_VerifyDevicePositionRequest,
  VerifyDevicePositionResponseContent as Schemas_VerifyDevicePositionResponseContent,
} from "./schemas.js";

export const locationService: AwsServiceDefinition = {
  service: "com.amazonaws.location#LocationService",
  version: "2020-11-19",
  protocol: "restJson1",
  signingName: "geo",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://geo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://geo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://geo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://geo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-fips.{region}.api.amazonwebservices.eu",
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

const locationErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const locationErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const locationErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const locationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const locationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const locationErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const locationErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const associateTrackerConsumerOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "AssociateTrackerConsumer",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/consumers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateTrackerConsumerRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_AssociateTrackerConsumerRequest.mapFields(
        FxStruct_pick(["ConsumerArn"]),
      ),
    },
    input: Schemas_AssociateTrackerConsumerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const batchDeleteDevicePositionHistoryOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "BatchDeleteDevicePositionHistory",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/delete-positions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteDevicePositionHistoryRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_BatchDeleteDevicePositionHistoryRequest.mapFields(
        FxStruct_pick(["DeviceIds"]),
      ),
    },
    input: Schemas_BatchDeleteDevicePositionHistoryRequest,
    output: Schemas_BatchDeleteDevicePositionHistoryResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const batchDeleteGeofenceOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "BatchDeleteGeofence",
    method: "POST",
    path: "/geofencing/v0/collections/:CollectionName/delete-geofences",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteGeofenceRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
      payload: Schemas_BatchDeleteGeofenceRequest.mapFields(
        FxStruct_pick(["GeofenceIds"]),
      ),
    },
    input: Schemas_BatchDeleteGeofenceRequest,
    output: Schemas_BatchDeleteGeofenceResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const batchEvaluateGeofencesOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "BatchEvaluateGeofences",
    method: "POST",
    path: "/geofencing/v0/collections/:CollectionName/positions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchEvaluateGeofencesRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
      payload: Schemas_BatchEvaluateGeofencesRequest.mapFields(
        FxStruct_pick(["DevicePositionUpdates"]),
      ),
    },
    input: Schemas_BatchEvaluateGeofencesRequest,
    output: Schemas_BatchEvaluateGeofencesResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const batchGetDevicePositionOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "BatchGetDevicePosition",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/get-positions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetDevicePositionRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_BatchGetDevicePositionRequest.mapFields(
        FxStruct_pick(["DeviceIds"]),
      ),
    },
    input: Schemas_BatchGetDevicePositionRequest,
    output: Schemas_BatchGetDevicePositionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const batchPutGeofenceOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "BatchPutGeofence",
    method: "POST",
    path: "/geofencing/v0/collections/:CollectionName/put-geofences",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchPutGeofenceRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
      payload: Schemas_BatchPutGeofenceRequest.mapFields(
        FxStruct_pick(["Entries"]),
      ),
    },
    input: Schemas_BatchPutGeofenceRequest,
    output: Schemas_BatchPutGeofenceResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const batchUpdateDevicePositionOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "BatchUpdateDevicePosition",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/positions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateDevicePositionRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_BatchUpdateDevicePositionRequest.mapFields(
        FxStruct_pick(["Updates"]),
      ),
    },
    input: Schemas_BatchUpdateDevicePositionRequest,
    output: Schemas_BatchUpdateDevicePositionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const calculateRouteOperation = () =>
  ({
    hostPrefix: "routes.",
    name: "CalculateRoute",
    method: "POST",
    path: "/routes/v0/calculators/:CalculatorName/calculate/route",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CalculateRouteRequest.mapFields(
        FxStruct_pick(["CalculatorName"]),
      ),
      query: Schemas_CalculateRouteRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_CalculateRouteRequest.mapFields(
        FxStruct_pick([
          "OptimizeFor",
          "WaypointPositions",
          "DepartureTime",
          "DepartNow",
          "IncludeLegGeometry",
          "TravelMode",
          "DeparturePosition",
          "TruckModeOptions",
          "DestinationPosition",
          "CarModeOptions",
          "DistanceUnit",
          "ArrivalTime",
        ]),
      ),
    },
    input: Schemas_CalculateRouteRequest,
    output: Schemas_CalculateRouteResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const calculateRouteMatrixOperation = () =>
  ({
    hostPrefix: "routes.",
    name: "CalculateRouteMatrix",
    method: "POST",
    path: "/routes/v0/calculators/:CalculatorName/calculate/route-matrix",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CalculateRouteMatrixRequest.mapFields(
        FxStruct_pick(["CalculatorName"]),
      ),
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
          "TruckModeOptions",
          "DepartNow",
          "DeparturePositions",
          "CarModeOptions",
          "DistanceUnit",
          "DestinationPositions",
          "TravelMode",
        ]),
      ),
    },
    input: Schemas_CalculateRouteMatrixRequest,
    output: Schemas_CalculateRouteMatrixResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const cancelJobOperation = () =>
  ({
    hostPrefix: "metadata.",
    name: "CancelJob",
    method: "POST",
    path: "/metadata/v0/jobs/cancel-job",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_CancelJobRequest,
    output: Schemas_CancelJobResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const createGeofenceCollectionOperation = () =>
  ({
    hostPrefix: "cp.geofencing.",
    name: "CreateGeofenceCollection",
    method: "POST",
    path: "/geofencing/v0/collections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateGeofenceCollectionRequest.mapFields(
        FxStruct_pick([
          "Description",
          "PricingPlanDataSource",
          "KmsKeyId",
          "CollectionName",
          "PricingPlan",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateGeofenceCollectionRequest,
    output: Schemas_CreateGeofenceCollectionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const createKeyOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "CreateKey",
    method: "POST",
    path: "/metadata/v0/keys",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateKeyRequest.mapFields(
        FxStruct_pick([
          "KeyName",
          "Description",
          "NoExpiry",
          "ExpireTime",
          "Restrictions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateKeyRequest,
    output: Schemas_CreateKeyResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const createMapOperation = () =>
  ({
    hostPrefix: "cp.maps.",
    name: "CreateMap",
    method: "POST",
    path: "/maps/v0/maps",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMapRequest.mapFields(
        FxStruct_pick([
          "MapName",
          "Description",
          "Configuration",
          "PricingPlan",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateMapRequest,
    output: Schemas_CreateMapResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const createPlaceIndexOperation = () =>
  ({
    hostPrefix: "cp.places.",
    name: "CreatePlaceIndex",
    method: "POST",
    path: "/places/v0/indexes",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePlaceIndexRequest.mapFields(
        FxStruct_pick([
          "IndexName",
          "Description",
          "PricingPlan",
          "DataSourceConfiguration",
          "Tags",
          "DataSource",
        ]),
      ),
    },
    input: Schemas_CreatePlaceIndexRequest,
    output: Schemas_CreatePlaceIndexResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const createRouteCalculatorOperation = () =>
  ({
    hostPrefix: "cp.routes.",
    name: "CreateRouteCalculator",
    method: "POST",
    path: "/routes/v0/calculators",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRouteCalculatorRequest.mapFields(
        FxStruct_pick([
          "CalculatorName",
          "Description",
          "PricingPlan",
          "Tags",
          "DataSource",
        ]),
      ),
    },
    input: Schemas_CreateRouteCalculatorRequest,
    output: Schemas_CreateRouteCalculatorResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const createTrackerOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "CreateTracker",
    method: "POST",
    path: "/tracking/v0/trackers",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTrackerRequest.mapFields(
        FxStruct_pick([
          "TrackerName",
          "Description",
          "KmsKeyId",
          "PricingPlanDataSource",
          "EventBridgeEnabled",
          "KmsKeyEnableGeospatialQueries",
          "PricingPlan",
          "PositionFiltering",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateTrackerRequest,
    output: Schemas_CreateTrackerResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorServiceQuotaExceededException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const deleteGeofenceCollectionOperation = () =>
  ({
    hostPrefix: "cp.geofencing.",
    name: "DeleteGeofenceCollection",
    method: "DELETE",
    path: "/geofencing/v0/collections/:CollectionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGeofenceCollectionRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
    },
    input: Schemas_DeleteGeofenceCollectionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const deleteKeyOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "DeleteKey",
    method: "DELETE",
    path: "/metadata/v0/keys/:KeyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteKeyRequest.mapFields(FxStruct_pick(["KeyName"])),
      query: Schemas_DeleteKeyRequest.mapFields(
        FxStruct_pick(["ForceDelete"]),
      ).pipe(
        FxSchema_encodeKeys({
          ForceDelete: "forceDelete",
        }),
      ),
    },
    input: Schemas_DeleteKeyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const deleteMapOperation = () =>
  ({
    hostPrefix: "cp.maps.",
    name: "DeleteMap",
    method: "DELETE",
    path: "/maps/v0/maps/:MapName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMapRequest.mapFields(FxStruct_pick(["MapName"])),
    },
    input: Schemas_DeleteMapRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const deletePlaceIndexOperation = () =>
  ({
    hostPrefix: "cp.places.",
    name: "DeletePlaceIndex",
    method: "DELETE",
    path: "/places/v0/indexes/:IndexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePlaceIndexRequest.mapFields(
        FxStruct_pick(["IndexName"]),
      ),
    },
    input: Schemas_DeletePlaceIndexRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const deleteRouteCalculatorOperation = () =>
  ({
    hostPrefix: "cp.routes.",
    name: "DeleteRouteCalculator",
    method: "DELETE",
    path: "/routes/v0/calculators/:CalculatorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRouteCalculatorRequest.mapFields(
        FxStruct_pick(["CalculatorName"]),
      ),
    },
    input: Schemas_DeleteRouteCalculatorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const deleteTrackerOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "DeleteTracker",
    method: "DELETE",
    path: "/tracking/v0/trackers/:TrackerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTrackerRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
    },
    input: Schemas_DeleteTrackerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const describeGeofenceCollectionOperation = () =>
  ({
    hostPrefix: "cp.geofencing.",
    name: "DescribeGeofenceCollection",
    method: "GET",
    path: "/geofencing/v0/collections/:CollectionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeGeofenceCollectionRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
    },
    input: Schemas_DescribeGeofenceCollectionRequest,
    output: Schemas_DescribeGeofenceCollectionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const describeKeyOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "DescribeKey",
    method: "GET",
    path: "/metadata/v0/keys/:KeyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeKeyRequest.mapFields(FxStruct_pick(["KeyName"])),
    },
    input: Schemas_DescribeKeyRequest,
    output: Schemas_DescribeKeyResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const describeMapOperation = () =>
  ({
    hostPrefix: "cp.maps.",
    name: "DescribeMap",
    method: "GET",
    path: "/maps/v0/maps/:MapName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeMapRequest.mapFields(FxStruct_pick(["MapName"])),
    },
    input: Schemas_DescribeMapRequest,
    output: Schemas_DescribeMapResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const describePlaceIndexOperation = () =>
  ({
    hostPrefix: "cp.places.",
    name: "DescribePlaceIndex",
    method: "GET",
    path: "/places/v0/indexes/:IndexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePlaceIndexRequest.mapFields(
        FxStruct_pick(["IndexName"]),
      ),
    },
    input: Schemas_DescribePlaceIndexRequest,
    output: Schemas_DescribePlaceIndexResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const describeRouteCalculatorOperation = () =>
  ({
    hostPrefix: "cp.routes.",
    name: "DescribeRouteCalculator",
    method: "GET",
    path: "/routes/v0/calculators/:CalculatorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRouteCalculatorRequest.mapFields(
        FxStruct_pick(["CalculatorName"]),
      ),
    },
    input: Schemas_DescribeRouteCalculatorRequest,
    output: Schemas_DescribeRouteCalculatorResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const describeTrackerOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "DescribeTracker",
    method: "GET",
    path: "/tracking/v0/trackers/:TrackerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTrackerRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
    },
    input: Schemas_DescribeTrackerRequest,
    output: Schemas_DescribeTrackerResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const disassociateTrackerConsumerOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "DisassociateTrackerConsumer",
    method: "DELETE",
    path: "/tracking/v0/trackers/:TrackerName/consumers/:ConsumerArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateTrackerConsumerRequest.mapFields(
        FxStruct_pick(["TrackerName", "ConsumerArn"]),
      ),
    },
    input: Schemas_DisassociateTrackerConsumerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const forecastGeofenceEventsOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "ForecastGeofenceEvents",
    method: "POST",
    path: "/geofencing/v0/collections/:CollectionName/forecast-geofence-events",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ForecastGeofenceEventsRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
      payload: Schemas_ForecastGeofenceEventsRequest.mapFields(
        FxStruct_pick([
          "SpeedUnit",
          "DeviceState",
          "NextToken",
          "MaxResults",
          "DistanceUnit",
          "TimeHorizonMinutes",
        ]),
      ),
    },
    input: Schemas_ForecastGeofenceEventsRequest,
    output: Schemas_ForecastGeofenceEventsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getDevicePositionOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "GetDevicePosition",
    method: "GET",
    path: "/tracking/v0/trackers/:TrackerName/devices/:DeviceId/positions/latest",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDevicePositionRequest.mapFields(
        FxStruct_pick(["TrackerName", "DeviceId"]),
      ),
    },
    input: Schemas_GetDevicePositionRequest,
    output: Schemas_GetDevicePositionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getDevicePositionHistoryOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "GetDevicePositionHistory",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/devices/:DeviceId/list-positions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDevicePositionHistoryRequest.mapFields(
        FxStruct_pick(["TrackerName", "DeviceId"]),
      ),
      payload: Schemas_GetDevicePositionHistoryRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "StartTimeInclusive",
          "EndTimeExclusive",
        ]),
      ),
    },
    input: Schemas_GetDevicePositionHistoryRequest,
    output: Schemas_GetDevicePositionHistoryResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getGeofenceOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "GetGeofence",
    method: "GET",
    path: "/geofencing/v0/collections/:CollectionName/geofences/:GeofenceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGeofenceRequest.mapFields(
        FxStruct_pick(["CollectionName", "GeofenceId"]),
      ),
    },
    input: Schemas_GetGeofenceRequest,
    output: Schemas_GetGeofenceResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    hostPrefix: "metadata.",
    name: "GetJob",
    method: "GET",
    path: "/metadata/v0/jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_GetJobRequest,
    output: Schemas_GetJobResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getMapGlyphsOperation = () =>
  ({
    hostPrefix: "maps.",
    name: "GetMapGlyphs",
    method: "GET",
    path: "/maps/v0/maps/:MapName/glyphs/:FontStack/:FontUnicodeRange",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMapGlyphsRequest.mapFields(
        FxStruct_pick(["MapName", "FontStack", "FontUnicodeRange"]),
      ),
      query: Schemas_GetMapGlyphsRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetMapGlyphsRequest,
    output: Schemas_GetMapGlyphsResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetMapGlyphsResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetMapGlyphsResponse.fields.CacheControl,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
            }),
          }),
        },
      ),
    ),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getMapSpritesOperation = () =>
  ({
    hostPrefix: "maps.",
    name: "GetMapSprites",
    method: "GET",
    path: "/maps/v0/maps/:MapName/sprites/:FileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMapSpritesRequest.mapFields(
        FxStruct_pick(["MapName", "FileName"]),
      ),
      query: Schemas_GetMapSpritesRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetMapSpritesRequest,
    output: Schemas_GetMapSpritesResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetMapSpritesResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetMapSpritesResponse.fields.CacheControl,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
            }),
          }),
        },
      ),
    ),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getMapStyleDescriptorOperation = () =>
  ({
    hostPrefix: "maps.",
    name: "GetMapStyleDescriptor",
    method: "GET",
    path: "/maps/v0/maps/:MapName/style-descriptor",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMapStyleDescriptorRequest.mapFields(
        FxStruct_pick(["MapName"]),
      ),
      query: Schemas_GetMapStyleDescriptorRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetMapStyleDescriptorRequest,
    output: Schemas_GetMapStyleDescriptorResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetMapStyleDescriptorResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetMapStyleDescriptorResponse.fields.CacheControl,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
            }),
          }),
        },
      ),
    ),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getMapTileOperation = () =>
  ({
    hostPrefix: "maps.",
    name: "GetMapTile",
    method: "GET",
    path: "/maps/v0/maps/:MapName/tiles/:Z/:X/:Y",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMapTileRequest.mapFields(
        FxStruct_pick(["MapName", "X", "Y", "Z"]),
      ),
      query: Schemas_GetMapTileRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetMapTileRequest,
    output: Schemas_GetMapTileResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetMapTileResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetMapTileResponse.fields.CacheControl,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
            }),
          }),
        },
      ),
    ),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const getPlaceOperation = () =>
  ({
    hostPrefix: "places.",
    name: "GetPlace",
    method: "GET",
    path: "/places/v0/indexes/:IndexName/places/:PlaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPlaceRequest.mapFields(
        FxStruct_pick(["IndexName", "PlaceId"]),
      ),
      query: Schemas_GetPlaceRequest.mapFields(
        FxStruct_pick(["Language", "Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Language: "language",
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetPlaceRequest,
    output: Schemas_GetPlaceResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listDevicePositionsOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "ListDevicePositions",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/list-positions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDevicePositionsRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_ListDevicePositionsRequest.mapFields(
        FxStruct_pick(["FilterGeometry", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDevicePositionsRequest,
    output: Schemas_ListDevicePositionsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listGeofenceCollectionsOperation = () =>
  ({
    hostPrefix: "cp.geofencing.",
    name: "ListGeofenceCollections",
    method: "POST",
    path: "/geofencing/v0/list-collections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListGeofenceCollectionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGeofenceCollectionsRequest,
    output: Schemas_ListGeofenceCollectionsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listGeofencesOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "ListGeofences",
    method: "POST",
    path: "/geofencing/v0/collections/:CollectionName/list-geofences",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGeofencesRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
      payload: Schemas_ListGeofencesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGeofencesRequest,
    output: Schemas_ListGeofencesResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    hostPrefix: "metadata.",
    name: "ListJobs",
    method: "POST",
    path: "/metadata/v0/jobs/list-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick(["NextToken", "Filter", "MaxResults"]),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listKeysOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "ListKeys",
    method: "POST",
    path: "/metadata/v0/list-keys",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListKeysRequest.mapFields(
        FxStruct_pick(["NextToken", "Filter", "MaxResults"]),
      ),
    },
    input: Schemas_ListKeysRequest,
    output: Schemas_ListKeysResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listMapsOperation = () =>
  ({
    hostPrefix: "cp.maps.",
    name: "ListMaps",
    method: "POST",
    path: "/maps/v0/list-maps",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMapsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListMapsRequest,
    output: Schemas_ListMapsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listPlaceIndexesOperation = () =>
  ({
    hostPrefix: "cp.places.",
    name: "ListPlaceIndexes",
    method: "POST",
    path: "/places/v0/list-indexes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPlaceIndexesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPlaceIndexesRequest,
    output: Schemas_ListPlaceIndexesResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listRouteCalculatorsOperation = () =>
  ({
    hostPrefix: "cp.routes.",
    name: "ListRouteCalculators",
    method: "POST",
    path: "/routes/v0/list-calculators",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRouteCalculatorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListRouteCalculatorsRequest,
    output: Schemas_ListRouteCalculatorsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listTrackerConsumersOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "ListTrackerConsumers",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/list-consumers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTrackerConsumersRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_ListTrackerConsumersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTrackerConsumersRequest,
    output: Schemas_ListTrackerConsumersResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const listTrackersOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "ListTrackers",
    method: "POST",
    path: "/tracking/v0/list-trackers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTrackersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTrackersRequest,
    output: Schemas_ListTrackersResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const putGeofenceOperation = () =>
  ({
    hostPrefix: "geofencing.",
    name: "PutGeofence",
    method: "PUT",
    path: "/geofencing/v0/collections/:CollectionName/geofences/:GeofenceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutGeofenceRequest.mapFields(
        FxStruct_pick(["CollectionName", "GeofenceId"]),
      ),
      payload: Schemas_PutGeofenceRequest.mapFields(
        FxStruct_pick(["Geometry", "GeofenceProperties"]),
      ),
    },
    input: Schemas_PutGeofenceRequest,
    output: Schemas_PutGeofenceResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorConflictException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const searchPlaceIndexForPositionOperation = () =>
  ({
    hostPrefix: "places.",
    name: "SearchPlaceIndexForPosition",
    method: "POST",
    path: "/places/v0/indexes/:IndexName/search/position",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchPlaceIndexForPositionRequest.mapFields(
        FxStruct_pick(["IndexName"]),
      ),
      query: Schemas_SearchPlaceIndexForPositionRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SearchPlaceIndexForPositionRequest.mapFields(
        FxStruct_pick(["Language", "Position", "MaxResults"]),
      ),
    },
    input: Schemas_SearchPlaceIndexForPositionRequest,
    output: Schemas_SearchPlaceIndexForPositionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const searchPlaceIndexForSuggestionsOperation = () =>
  ({
    hostPrefix: "places.",
    name: "SearchPlaceIndexForSuggestions",
    method: "POST",
    path: "/places/v0/indexes/:IndexName/search/suggestions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchPlaceIndexForSuggestionsRequest.mapFields(
        FxStruct_pick(["IndexName"]),
      ),
      query: Schemas_SearchPlaceIndexForSuggestionsRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SearchPlaceIndexForSuggestionsRequest.mapFields(
        FxStruct_pick([
          "FilterCountries",
          "Language",
          "FilterBBox",
          "MaxResults",
          "Text",
          "BiasPosition",
          "FilterCategories",
        ]),
      ),
    },
    input: Schemas_SearchPlaceIndexForSuggestionsRequest,
    output: Schemas_SearchPlaceIndexForSuggestionsResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const searchPlaceIndexForTextOperation = () =>
  ({
    hostPrefix: "places.",
    name: "SearchPlaceIndexForText",
    method: "POST",
    path: "/places/v0/indexes/:IndexName/search/text",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchPlaceIndexForTextRequest.mapFields(
        FxStruct_pick(["IndexName"]),
      ),
      query: Schemas_SearchPlaceIndexForTextRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SearchPlaceIndexForTextRequest.mapFields(
        FxStruct_pick([
          "FilterCountries",
          "Language",
          "FilterBBox",
          "MaxResults",
          "Text",
          "BiasPosition",
          "FilterCategories",
        ]),
      ),
    },
    input: Schemas_SearchPlaceIndexForTextRequest,
    output: Schemas_SearchPlaceIndexForTextResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const startJobOperation = () =>
  ({
    hostPrefix: "metadata.",
    name: "StartJob",
    method: "POST",
    path: "/metadata/v0/jobs",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartJobRequest.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "Action",
          "InputOptions",
          "ClientToken",
          "ActionOptions",
          "OutputOptions",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_StartJobRequest,
    output: Schemas_StartJobResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const updateGeofenceCollectionOperation = () =>
  ({
    hostPrefix: "cp.geofencing.",
    name: "UpdateGeofenceCollection",
    method: "PATCH",
    path: "/geofencing/v0/collections/:CollectionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGeofenceCollectionRequest.mapFields(
        FxStruct_pick(["CollectionName"]),
      ),
      payload: Schemas_UpdateGeofenceCollectionRequest.mapFields(
        FxStruct_pick(["Description", "PricingPlanDataSource", "PricingPlan"]),
      ),
    },
    input: Schemas_UpdateGeofenceCollectionRequest,
    output: Schemas_UpdateGeofenceCollectionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const updateKeyOperation = () =>
  ({
    hostPrefix: "cp.metadata.",
    name: "UpdateKey",
    method: "PATCH",
    path: "/metadata/v0/keys/:KeyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateKeyRequest.mapFields(FxStruct_pick(["KeyName"])),
      payload: Schemas_UpdateKeyRequest.mapFields(
        FxStruct_pick([
          "Description",
          "NoExpiry",
          "ExpireTime",
          "ForceUpdate",
          "Restrictions",
        ]),
      ),
    },
    input: Schemas_UpdateKeyRequest,
    output: Schemas_UpdateKeyResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const updateMapOperation = () =>
  ({
    hostPrefix: "cp.maps.",
    name: "UpdateMap",
    method: "PATCH",
    path: "/maps/v0/maps/:MapName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMapRequest.mapFields(FxStruct_pick(["MapName"])),
      payload: Schemas_UpdateMapRequest.mapFields(
        FxStruct_pick(["Description", "PricingPlan", "ConfigurationUpdate"]),
      ),
    },
    input: Schemas_UpdateMapRequest,
    output: Schemas_UpdateMapResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const updatePlaceIndexOperation = () =>
  ({
    hostPrefix: "cp.places.",
    name: "UpdatePlaceIndex",
    method: "PATCH",
    path: "/places/v0/indexes/:IndexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePlaceIndexRequest.mapFields(
        FxStruct_pick(["IndexName"]),
      ),
      payload: Schemas_UpdatePlaceIndexRequest.mapFields(
        FxStruct_pick([
          "Description",
          "PricingPlan",
          "DataSourceConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdatePlaceIndexRequest,
    output: Schemas_UpdatePlaceIndexResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const updateRouteCalculatorOperation = () =>
  ({
    hostPrefix: "cp.routes.",
    name: "UpdateRouteCalculator",
    method: "PATCH",
    path: "/routes/v0/calculators/:CalculatorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRouteCalculatorRequest.mapFields(
        FxStruct_pick(["CalculatorName"]),
      ),
      payload: Schemas_UpdateRouteCalculatorRequest.mapFields(
        FxStruct_pick(["Description", "PricingPlan"]),
      ),
    },
    input: Schemas_UpdateRouteCalculatorRequest,
    output: Schemas_UpdateRouteCalculatorResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const updateTrackerOperation = () =>
  ({
    hostPrefix: "cp.tracking.",
    name: "UpdateTracker",
    method: "PATCH",
    path: "/tracking/v0/trackers/:TrackerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTrackerRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_UpdateTrackerRequest.mapFields(
        FxStruct_pick([
          "Description",
          "PricingPlanDataSource",
          "EventBridgeEnabled",
          "KmsKeyEnableGeospatialQueries",
          "PricingPlan",
          "PositionFiltering",
        ]),
      ),
    },
    input: Schemas_UpdateTrackerRequest,
    output: Schemas_UpdateTrackerResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

const verifyDevicePositionOperation = () =>
  ({
    hostPrefix: "tracking.",
    name: "VerifyDevicePosition",
    method: "POST",
    path: "/tracking/v0/trackers/:TrackerName/positions/verify",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_VerifyDevicePositionRequest.mapFields(
        FxStruct_pick(["TrackerName"]),
      ),
      payload: Schemas_VerifyDevicePositionRequest.mapFields(
        FxStruct_pick(["DeviceState", "DistanceUnit"]),
      ),
    },
    input: Schemas_VerifyDevicePositionRequest,
    output: Schemas_VerifyDevicePositionResponseContent,
    errors: [
      locationErrorAccessDeniedException,
      locationErrorInternalServerException,
      locationErrorResourceNotFoundException,
      locationErrorThrottlingException,
      locationErrorValidationException,
    ],
  }) as const;

/** Creates an association between a geofence collection and a tracker resource. This allows the tracker resource to communicate location data to the linked geofence collection. Success means AWS accepted the request. */
export const makeAssociateTrackerConsumer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(associateTrackerConsumerOperation()),
  );

/** Deletes the position history of one or more devices from a tracker resource. */
export const makeBatchDeleteDevicePositionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(
      batchDeleteDevicePositionHistoryOperation(),
    ),
  );

/** Deletes a batch of geofences from a geofence collection. */
export const makeBatchDeleteGeofence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(batchDeleteGeofenceOperation()),
  );

/** Evaluates device positions against the geofence geometries from a given geofence collection. */
export const makeBatchEvaluateGeofences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(batchEvaluateGeofencesOperation()),
  );

/** Lists the latest device positions for requested devices. */
export const makeBatchGetDevicePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(batchGetDevicePositionOperation()),
  );

/** A batch request for storing geofence geometries into a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request. */
export const makeBatchPutGeofence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(batchPutGeofenceOperation()),
  );

/** Uploads position update data for one or more devices to a tracker resource (up to 10 devices per batch). Amazon Location uses the data when it reports the last known device position and position history. Amazon Location retains location data for 30 days. */
export const makeBatchUpdateDevicePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(batchUpdateDevicePositionOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to CalculateRoutes or CalculateIsolines unless you require Grab data. */
export const makeCalculateRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(calculateRouteOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the V2 CalculateRouteMatrix unless you require Grab data. */
export const makeCalculateRouteMatrix = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(calculateRouteMatrixOperation()),
  );

/** CancelJob cancels a job that is currently running or pending. If the job is already in a terminal state (Completed, Failed, or Cancelled), the operation returns successfully with the current status. */
export const makeCancelJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(cancelJobOperation()),
  );

/** Creates a geofence collection, which manages and stores geofences. */
export const makeCreateGeofenceCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(createGeofenceCollectionOperation()),
  );

/** Creates an API key resource in your Amazon Web Services account, which lets you grant actions for Amazon Location resources to the API key bearer. */
export const makeCreateKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(createKeyOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. */
export const makeCreateMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(createMapOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. */
export const makeCreatePlaceIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(createPlaceIndexOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. */
export const makeCreateRouteCalculator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(createRouteCalculatorOperation()),
  );

/** Creates a tracker resource in your Amazon Web Services account, which lets you retrieve current and historical location of devices. */
export const makeCreateTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(createTrackerOperation()),
  );

/** Deletes a geofence collection from your Amazon Web Services account. Success means AWS accepted the request. */
export const makeDeleteGeofenceCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(deleteGeofenceCollectionOperation()),
  );

/** Deletes the specified API key. The API key must have been deactivated more than 90 days previously. Success means AWS accepted the request. */
export const makeDeleteKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(deleteKeyOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. Success means AWS accepted the request. */
export const makeDeleteMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(deleteMapOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. Success means AWS accepted the request. */
export const makeDeletePlaceIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(deletePlaceIndexOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. Success means AWS accepted the request. */
export const makeDeleteRouteCalculator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(deleteRouteCalculatorOperation()),
  );

/** Deletes a tracker resource from your Amazon Web Services account. Success means AWS accepted the request. */
export const makeDeleteTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(deleteTrackerOperation()),
  );

/** Retrieves the geofence collection details. */
export const makeDescribeGeofenceCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(describeGeofenceCollectionOperation()),
  );

/** Retrieves the API key resource details. */
export const makeDescribeKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(describeKeyOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. */
export const makeDescribeMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(describeMapOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. */
export const makeDescribePlaceIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(describePlaceIndexOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. */
export const makeDescribeRouteCalculator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(describeRouteCalculatorOperation()),
  );

/** Retrieves the tracker resource details. */
export const makeDescribeTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(describeTrackerOperation()),
  );

/** Removes the association between a tracker resource and a geofence collection. Success means AWS accepted the request. */
export const makeDisassociateTrackerConsumer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(disassociateTrackerConsumerOperation()),
  );

/** This action forecasts future geofence events that are likely to occur within a specified time horizon if a device continues moving at its current speed. Each forecasted event is associated with a geofence from a provided geofence collection. A forecast event can have one of the following states: This call returns one page. Use forecastGeofenceEventsPages to read subsequent pages. */
export const makeForecastGeofenceEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(forecastGeofenceEventsOperation()),
  );

/** Retrieves a device's most recent position according to its sample time. */
export const makeGetDevicePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getDevicePositionOperation()),
  );

/** Retrieves the device position history from a tracker resource within a specified range of time. This call returns one page. Use getDevicePositionHistoryPages to read subsequent pages. */
export const makeGetDevicePositionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getDevicePositionHistoryOperation()),
  );

/** Retrieves the geofence details from a geofence collection. */
export const makeGetGeofence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getGeofenceOperation()),
  );

/** GetJob retrieves detailed information about a specific job, including its current status, configuration, and error information if the job failed. */
export const makeGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getJobOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetGlyphs unless you require Grab data. */
export const makeGetMapGlyphs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getMapGlyphsOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetSprites unless you require Grab data. */
export const makeGetMapSprites = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getMapSpritesOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetStyleDescriptor unless you require Grab data. */
export const makeGetMapStyleDescriptor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getMapStyleDescriptorOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetTile unless you require Grab data. */
export const makeGetMapTile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getMapTileOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the V2 GetPlace operation unless you require Grab data. */
export const makeGetPlace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(getPlaceOperation()),
  );

/** A batch request to retrieve all device positions. This call returns one page. Use listDevicePositionsPages to read subsequent pages. */
export const makeListDevicePositions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listDevicePositionsOperation()),
  );

/** Lists geofence collections in your Amazon Web Services account. This call returns one page. Use listGeofenceCollectionsPages to read subsequent pages. */
export const makeListGeofenceCollections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listGeofenceCollectionsOperation()),
  );

/** Lists geofences stored in a given geofence collection. This call returns one page. Use listGeofencesPages to read subsequent pages. */
export const makeListGeofences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listGeofencesOperation()),
  );

/** ListJobs retrieves a list of jobs with optional filtering and pagination support. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listJobsOperation()),
  );

/** Lists API key resources in your Amazon Web Services account. This call returns one page. Use listKeysPages to read subsequent pages. */
export const makeListKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listKeysOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. This call returns one page. Use listMapsPages to read subsequent pages. */
export const makeListMaps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listMapsOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. This call returns one page. Use listPlaceIndexesPages to read subsequent pages. */
export const makeListPlaceIndexes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listPlaceIndexesOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. This call returns one page. Use listRouteCalculatorsPages to read subsequent pages. */
export const makeListRouteCalculators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listRouteCalculatorsOperation()),
  );

/** Returns a list of tags that are applied to the specified Amazon Location resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listTagsForResourceOperation()),
  );

/** Lists geofence collections currently associated to the given tracker resource. This call returns one page. Use listTrackerConsumersPages to read subsequent pages. */
export const makeListTrackerConsumers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listTrackerConsumersOperation()),
  );

/** Lists tracker resources in your Amazon Web Services account. This call returns one page. Use listTrackersPages to read subsequent pages. */
export const makeListTrackers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(listTrackersOperation()),
  );

/** Stores a geofence geometry in a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request. */
export const makePutGeofence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(putGeofenceOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to ReverseGeocode or SearchNearby unless you require Grab data. */
export const makeSearchPlaceIndexForPosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(searchPlaceIndexForPositionOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to Suggest or Autocomplete unless you require Grab data. */
export const makeSearchPlaceIndexForSuggestions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(
      searchPlaceIndexForSuggestionsOperation(),
    ),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to Geocode or SearchText unless you require Grab data. */
export const makeSearchPlaceIndexForText = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(searchPlaceIndexForTextOperation()),
  );

/** StartJob starts a new asynchronous bulk processing job. You specify the input data location in Amazon S3, the action to perform, and the output location where results are written. */
export const makeStartJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(startJobOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified Amazon Location Service resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Amazon Location resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(untagResourceOperation()),
  );

/** Updates the specified properties of a given geofence collection. */
export const makeUpdateGeofenceCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(updateGeofenceCollectionOperation()),
  );

/** Updates the specified properties of a given API key resource. */
export const makeUpdateKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(updateKeyOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. */
export const makeUpdateMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(updateMapOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. */
export const makeUpdatePlaceIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(updatePlaceIndexOperation()),
  );

/** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. */
export const makeUpdateRouteCalculator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(updateRouteCalculatorOperation()),
  );

/** Updates the specified properties of a given tracker resource. */
export const makeUpdateTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(updateTrackerOperation()),
  );

/** Verifies the integrity of the device's position by determining if it was reported behind a proxy, and by comparing it to an inferred position estimated based on the device's state. */
export const makeVerifyDevicePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(locationService)(verifyDevicePositionOperation()),
  );

/** The makeLocationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLocationClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(locationService);
    const bindOperationPages = aws.bindOperationPages(locationService);
    const forecastGeofenceEventsOperationDefinition =
      forecastGeofenceEventsOperation();
    const getDevicePositionHistoryOperationDefinition =
      getDevicePositionHistoryOperation();
    const listDevicePositionsOperationDefinition =
      listDevicePositionsOperation();
    const listGeofenceCollectionsOperationDefinition =
      listGeofenceCollectionsOperation();
    const listGeofencesOperationDefinition = listGeofencesOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listKeysOperationDefinition = listKeysOperation();
    const listMapsOperationDefinition = listMapsOperation();
    const listPlaceIndexesOperationDefinition = listPlaceIndexesOperation();
    const listRouteCalculatorsOperationDefinition =
      listRouteCalculatorsOperation();
    const listTrackerConsumersOperationDefinition =
      listTrackerConsumersOperation();
    const listTrackersOperationDefinition = listTrackersOperation();
    return {
      /** Creates an association between a geofence collection and a tracker resource. This allows the tracker resource to communicate location data to the linked geofence collection. Success means AWS accepted the request. */
      associateTrackerConsumer: bindOperation(
        associateTrackerConsumerOperation(),
      ),
      /** Deletes the position history of one or more devices from a tracker resource. */
      batchDeleteDevicePositionHistory: bindOperation(
        batchDeleteDevicePositionHistoryOperation(),
      ),
      /** Deletes a batch of geofences from a geofence collection. */
      batchDeleteGeofence: bindOperation(batchDeleteGeofenceOperation()),
      /** Evaluates device positions against the geofence geometries from a given geofence collection. */
      batchEvaluateGeofences: bindOperation(batchEvaluateGeofencesOperation()),
      /** Lists the latest device positions for requested devices. */
      batchGetDevicePosition: bindOperation(batchGetDevicePositionOperation()),
      /** A batch request for storing geofence geometries into a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request. */
      batchPutGeofence: bindOperation(batchPutGeofenceOperation()),
      /** Uploads position update data for one or more devices to a tracker resource (up to 10 devices per batch). Amazon Location uses the data when it reports the last known device position and position history. Amazon Location retains location data for 30 days. */
      batchUpdateDevicePosition: bindOperation(
        batchUpdateDevicePositionOperation(),
      ),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to CalculateRoutes or CalculateIsolines unless you require Grab data. */
      calculateRoute: bindOperation(calculateRouteOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the V2 CalculateRouteMatrix unless you require Grab data. */
      calculateRouteMatrix: bindOperation(calculateRouteMatrixOperation()),
      /** CancelJob cancels a job that is currently running or pending. If the job is already in a terminal state (Completed, Failed, or Cancelled), the operation returns successfully with the current status. */
      cancelJob: bindOperation(cancelJobOperation()),
      /** Creates a geofence collection, which manages and stores geofences. */
      createGeofenceCollection: bindOperation(
        createGeofenceCollectionOperation(),
      ),
      /** Creates an API key resource in your Amazon Web Services account, which lets you grant actions for Amazon Location resources to the API key bearer. */
      createKey: bindOperation(createKeyOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. */
      createMap: bindOperation(createMapOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. */
      createPlaceIndex: bindOperation(createPlaceIndexOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. */
      createRouteCalculator: bindOperation(createRouteCalculatorOperation()),
      /** Creates a tracker resource in your Amazon Web Services account, which lets you retrieve current and historical location of devices. */
      createTracker: bindOperation(createTrackerOperation()),
      /** Deletes a geofence collection from your Amazon Web Services account. Success means AWS accepted the request. */
      deleteGeofenceCollection: bindOperation(
        deleteGeofenceCollectionOperation(),
      ),
      /** Deletes the specified API key. The API key must have been deactivated more than 90 days previously. Success means AWS accepted the request. */
      deleteKey: bindOperation(deleteKeyOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. Success means AWS accepted the request. */
      deleteMap: bindOperation(deleteMapOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. Success means AWS accepted the request. */
      deletePlaceIndex: bindOperation(deletePlaceIndexOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. Success means AWS accepted the request. */
      deleteRouteCalculator: bindOperation(deleteRouteCalculatorOperation()),
      /** Deletes a tracker resource from your Amazon Web Services account. Success means AWS accepted the request. */
      deleteTracker: bindOperation(deleteTrackerOperation()),
      /** Retrieves the geofence collection details. */
      describeGeofenceCollection: bindOperation(
        describeGeofenceCollectionOperation(),
      ),
      /** Retrieves the API key resource details. */
      describeKey: bindOperation(describeKeyOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. */
      describeMap: bindOperation(describeMapOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. */
      describePlaceIndex: bindOperation(describePlaceIndexOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. */
      describeRouteCalculator: bindOperation(
        describeRouteCalculatorOperation(),
      ),
      /** Retrieves the tracker resource details. */
      describeTracker: bindOperation(describeTrackerOperation()),
      /** Removes the association between a tracker resource and a geofence collection. Success means AWS accepted the request. */
      disassociateTrackerConsumer: bindOperation(
        disassociateTrackerConsumerOperation(),
      ),
      /** This action forecasts future geofence events that are likely to occur within a specified time horizon if a device continues moving at its current speed. Each forecasted event is associated with a geofence from a provided geofence collection. A forecast event can have one of the following states: This call returns one page. Use forecastGeofenceEventsPages to read subsequent pages. */
      forecastGeofenceEvents: bindOperation(
        forecastGeofenceEventsOperationDefinition,
      ),
      /** Retrieves a device's most recent position according to its sample time. */
      getDevicePosition: bindOperation(getDevicePositionOperation()),
      /** Retrieves the device position history from a tracker resource within a specified range of time. This call returns one page. Use getDevicePositionHistoryPages to read subsequent pages. */
      getDevicePositionHistory: bindOperation(
        getDevicePositionHistoryOperationDefinition,
      ),
      /** Retrieves the geofence details from a geofence collection. */
      getGeofence: bindOperation(getGeofenceOperation()),
      /** GetJob retrieves detailed information about a specific job, including its current status, configuration, and error information if the job failed. */
      getJob: bindOperation(getJobOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetGlyphs unless you require Grab data. */
      getMapGlyphs: bindOperation(getMapGlyphsOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetSprites unless you require Grab data. */
      getMapSprites: bindOperation(getMapSpritesOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetStyleDescriptor unless you require Grab data. */
      getMapStyleDescriptor: bindOperation(getMapStyleDescriptorOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to GetTile unless you require Grab data. */
      getMapTile: bindOperation(getMapTileOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the V2 GetPlace operation unless you require Grab data. */
      getPlace: bindOperation(getPlaceOperation()),
      /** A batch request to retrieve all device positions. This call returns one page. Use listDevicePositionsPages to read subsequent pages. */
      listDevicePositions: bindOperation(
        listDevicePositionsOperationDefinition,
      ),
      /** Lists geofence collections in your Amazon Web Services account. This call returns one page. Use listGeofenceCollectionsPages to read subsequent pages. */
      listGeofenceCollections: bindOperation(
        listGeofenceCollectionsOperationDefinition,
      ),
      /** Lists geofences stored in a given geofence collection. This call returns one page. Use listGeofencesPages to read subsequent pages. */
      listGeofences: bindOperation(listGeofencesOperationDefinition),
      /** ListJobs retrieves a list of jobs with optional filtering and pagination support. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** Lists API key resources in your Amazon Web Services account. This call returns one page. Use listKeysPages to read subsequent pages. */
      listKeys: bindOperation(listKeysOperationDefinition),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. This call returns one page. Use listMapsPages to read subsequent pages. */
      listMaps: bindOperation(listMapsOperationDefinition),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. This call returns one page. Use listPlaceIndexesPages to read subsequent pages. */
      listPlaceIndexes: bindOperation(listPlaceIndexesOperationDefinition),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. This call returns one page. Use listRouteCalculatorsPages to read subsequent pages. */
      listRouteCalculators: bindOperation(
        listRouteCalculatorsOperationDefinition,
      ),
      /** Returns a list of tags that are applied to the specified Amazon Location resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists geofence collections currently associated to the given tracker resource. This call returns one page. Use listTrackerConsumersPages to read subsequent pages. */
      listTrackerConsumers: bindOperation(
        listTrackerConsumersOperationDefinition,
      ),
      /** Lists tracker resources in your Amazon Web Services account. This call returns one page. Use listTrackersPages to read subsequent pages. */
      listTrackers: bindOperation(listTrackersOperationDefinition),
      /** Stores a geofence geometry in a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request. */
      putGeofence: bindOperation(putGeofenceOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to ReverseGeocode or SearchNearby unless you require Grab data. */
      searchPlaceIndexForPosition: bindOperation(
        searchPlaceIndexForPositionOperation(),
      ),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to Suggest or Autocomplete unless you require Grab data. */
      searchPlaceIndexForSuggestions: bindOperation(
        searchPlaceIndexForSuggestionsOperation(),
      ),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to Geocode or SearchText unless you require Grab data. */
      searchPlaceIndexForText: bindOperation(
        searchPlaceIndexForTextOperation(),
      ),
      /** StartJob starts a new asynchronous bulk processing job. You specify the input data location in Amazon S3, the action to perform, and the output location where results are written. */
      startJob: bindOperation(startJobOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified Amazon Location Service resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified Amazon Location resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified properties of a given geofence collection. */
      updateGeofenceCollection: bindOperation(
        updateGeofenceCollectionOperation(),
      ),
      /** Updates the specified properties of a given API key resource. */
      updateKey: bindOperation(updateKeyOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend upgrading to the Maps API V2 unless you require Grab data. */
      updateMap: bindOperation(updateMapOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Places API V2 unless you require Grab data. */
      updatePlaceIndex: bindOperation(updatePlaceIndexOperation()),
      /** This operation is no longer current and may be deprecated in the future. We recommend you upgrade to the Routes API V2 unless you require Grab data. */
      updateRouteCalculator: bindOperation(updateRouteCalculatorOperation()),
      /** Updates the specified properties of a given tracker resource. */
      updateTracker: bindOperation(updateTrackerOperation()),
      /** Verifies the integrity of the device's position by determining if it was reported behind a proxy, and by comparing it to an inferred position estimated based on the device's state. */
      verifyDevicePosition: bindOperation(verifyDevicePositionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      forecastGeofenceEventsPages: bindOperationPages(
        forecastGeofenceEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDevicePositionHistoryPages: bindOperationPages(
        getDevicePositionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevicePositionsPages: bindOperationPages(
        listDevicePositionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGeofenceCollectionsPages: bindOperationPages(
        listGeofenceCollectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGeofencesPages: bindOperationPages(listGeofencesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeysPages: bindOperationPages(listKeysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMapsPages: bindOperationPages(listMapsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlaceIndexesPages: bindOperationPages(
        listPlaceIndexesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRouteCalculatorsPages: bindOperationPages(
        listRouteCalculatorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrackerConsumersPages: bindOperationPages(
        listTrackerConsumersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrackersPages: bindOperationPages(listTrackersOperationDefinition),
    };
  },
);
