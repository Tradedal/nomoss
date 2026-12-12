import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
} from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  DeleteEarthObservationJobInput as Schemas_DeleteEarthObservationJobInput,
  DeleteVectorEnrichmentJobInput as Schemas_DeleteVectorEnrichmentJobInput,
  ExportEarthObservationJobInput as Schemas_ExportEarthObservationJobInput,
  ExportEarthObservationJobResponseContent as Schemas_ExportEarthObservationJobResponseContent,
  ExportVectorEnrichmentJobInput as Schemas_ExportVectorEnrichmentJobInput,
  ExportVectorEnrichmentJobResponseContent as Schemas_ExportVectorEnrichmentJobResponseContent,
  GetEarthObservationJobInput as Schemas_GetEarthObservationJobInput,
  GetEarthObservationJobResponseContent as Schemas_GetEarthObservationJobResponseContent,
  GetRasterDataCollectionInput as Schemas_GetRasterDataCollectionInput,
  GetRasterDataCollectionResponseContent as Schemas_GetRasterDataCollectionResponseContent,
  GetTileInput as Schemas_GetTileInput,
  GetVectorEnrichmentJobInput as Schemas_GetVectorEnrichmentJobInput,
  GetVectorEnrichmentJobResponseContent as Schemas_GetVectorEnrichmentJobResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListEarthObservationJobInput as Schemas_ListEarthObservationJobInput,
  ListEarthObservationJobsResponseContent as Schemas_ListEarthObservationJobsResponseContent,
  ListRasterDataCollectionsInput as Schemas_ListRasterDataCollectionsInput,
  ListRasterDataCollectionsResponseContent as Schemas_ListRasterDataCollectionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVectorEnrichmentJobInput as Schemas_ListVectorEnrichmentJobInput,
  ListVectorEnrichmentJobsResponseContent as Schemas_ListVectorEnrichmentJobsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchRasterDataCollectionInput as Schemas_SearchRasterDataCollectionInput,
  SearchRasterDataCollectionResponseContent as Schemas_SearchRasterDataCollectionResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartEarthObservationJobInput as Schemas_StartEarthObservationJobInput,
  StartEarthObservationJobResponseContent as Schemas_StartEarthObservationJobResponseContent,
  StartVectorEnrichmentJobInput as Schemas_StartVectorEnrichmentJobInput,
  StartVectorEnrichmentJobResponseContent as Schemas_StartVectorEnrichmentJobResponseContent,
  StopEarthObservationJobInput as Schemas_StopEarthObservationJobInput,
  StopVectorEnrichmentJobInput as Schemas_StopVectorEnrichmentJobInput,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const sageMakerGeospatialService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakergeospatial#SageMakerGeospatial",
  version: "2020-05-27",
  protocol: "restJson1",
  signingName: "sagemaker-geospatial",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sagemaker-geospatial.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sagemaker-geospatial.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sagemaker-geospatial.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sagemaker-geospatial.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sagemaker-geospatial.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sagemaker-geospatial.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sagemaker-geospatial-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sagemaker-geospatial-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sagemaker-geospatial-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sagemaker-geospatial-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sagemaker-geospatial-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sagemaker-geospatial-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sagemaker-geospatial.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sagemaker-geospatial.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sagemaker-geospatial.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sagemaker-geospatial.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sagemaker-geospatial.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sagemaker-geospatial.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sagemaker-geospatial-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sagemaker-geospatial-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sagemaker-geospatial-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sagemaker-geospatial-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sagemaker-geospatial-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sagemaker-geospatial-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerGeospatialErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const sageMakerGeospatialErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const sageMakerGeospatialErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const sageMakerGeospatialErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const sageMakerGeospatialErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const sageMakerGeospatialErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const sageMakerGeospatialErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const deleteEarthObservationJobOperation = () =>
  ({
    name: "DeleteEarthObservationJob",
    method: "DELETE",
    path: "/earth-observation-jobs/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEarthObservationJobInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteEarthObservationJobInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const deleteVectorEnrichmentJobOperation = () =>
  ({
    name: "DeleteVectorEnrichmentJob",
    method: "DELETE",
    path: "/vector-enrichment-jobs/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVectorEnrichmentJobInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteVectorEnrichmentJobInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const exportEarthObservationJobOperation = () =>
  ({
    name: "ExportEarthObservationJob",
    method: "POST",
    path: "/export-earth-observation-job",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExportEarthObservationJobInput.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "OutputConfig",
          "ExportSourceImages",
          "Arn",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_ExportEarthObservationJobInput,
    output: Schemas_ExportEarthObservationJobResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorServiceQuotaExceededException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const exportVectorEnrichmentJobOperation = () =>
  ({
    name: "ExportVectorEnrichmentJob",
    method: "POST",
    path: "/export-vector-enrichment-jobs",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExportVectorEnrichmentJobInput.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "OutputConfig",
          "Arn",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_ExportVectorEnrichmentJobInput,
    output: Schemas_ExportVectorEnrichmentJobResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorServiceQuotaExceededException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const getEarthObservationJobOperation = () =>
  ({
    name: "GetEarthObservationJob",
    method: "GET",
    path: "/earth-observation-jobs/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEarthObservationJobInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetEarthObservationJobInput,
    output: Schemas_GetEarthObservationJobResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const getRasterDataCollectionOperation = () =>
  ({
    name: "GetRasterDataCollection",
    method: "GET",
    path: "/raster-data-collection/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRasterDataCollectionInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetRasterDataCollectionInput,
    output: Schemas_GetRasterDataCollectionResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const getTileOperation = () =>
  ({
    name: "GetTile",
    method: "GET",
    path: "/tile/:z/:x/:y",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTileInput.mapFields(FxStruct_pick(["x", "y", "z"])),
      query: Schemas_GetTileInput.mapFields(
        FxStruct_pick([
          "ImageAssets",
          "ImageMask",
          "ExecutionRoleArn",
          "Target",
          "PropertyFilters",
          "OutputDataType",
          "TimeRangeFilter",
          "OutputFormat",
          "Arn",
        ]),
      ),
    },
    input: Schemas_GetTileInput,
    output: HttpApiSchema_StreamUint8Array({
      contentType: "application/x-binary",
    }),
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const getVectorEnrichmentJobOperation = () =>
  ({
    name: "GetVectorEnrichmentJob",
    method: "GET",
    path: "/vector-enrichment-jobs/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVectorEnrichmentJobInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetVectorEnrichmentJobInput,
    output: Schemas_GetVectorEnrichmentJobResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const listEarthObservationJobsOperation = () =>
  ({
    name: "ListEarthObservationJobs",
    method: "POST",
    path: "/list-earth-observation-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEarthObservationJobInput.mapFields(
        FxStruct_pick([
          "StatusEquals",
          "NextToken",
          "SortBy",
          "MaxResults",
          "SortOrder",
        ]),
      ),
    },
    input: Schemas_ListEarthObservationJobInput,
    output: Schemas_ListEarthObservationJobsResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const listRasterDataCollectionsOperation = () =>
  ({
    name: "ListRasterDataCollections",
    method: "GET",
    path: "/raster-data-collections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRasterDataCollectionsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListRasterDataCollectionsInput,
    output: Schemas_ListRasterDataCollectionsResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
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
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const listVectorEnrichmentJobsOperation = () =>
  ({
    name: "ListVectorEnrichmentJobs",
    method: "POST",
    path: "/list-vector-enrichment-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListVectorEnrichmentJobInput.mapFields(
        FxStruct_pick([
          "StatusEquals",
          "NextToken",
          "SortBy",
          "MaxResults",
          "SortOrder",
        ]),
      ),
    },
    input: Schemas_ListVectorEnrichmentJobInput,
    output: Schemas_ListVectorEnrichmentJobsResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const searchRasterDataCollectionOperation = () =>
  ({
    name: "SearchRasterDataCollection",
    method: "POST",
    path: "/search-raster-data-collection",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchRasterDataCollectionInput.mapFields(
        FxStruct_pick(["NextToken", "RasterDataCollectionQuery", "Arn"]),
      ),
    },
    input: Schemas_SearchRasterDataCollectionInput,
    output: Schemas_SearchRasterDataCollectionResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const startEarthObservationJobOperation = () =>
  ({
    name: "StartEarthObservationJob",
    method: "POST",
    path: "/earth-observation-jobs",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartEarthObservationJobInput.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "KmsKeyId",
          "InputConfig",
          "ClientToken",
          "JobConfig",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_StartEarthObservationJobInput,
    output: Schemas_StartEarthObservationJobResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorServiceQuotaExceededException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const startVectorEnrichmentJobOperation = () =>
  ({
    name: "StartVectorEnrichmentJob",
    method: "POST",
    path: "/vector-enrichment-jobs",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartVectorEnrichmentJobInput.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "KmsKeyId",
          "InputConfig",
          "ClientToken",
          "JobConfig",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_StartVectorEnrichmentJobInput,
    output: Schemas_StartVectorEnrichmentJobResponseContent,
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorServiceQuotaExceededException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const stopEarthObservationJobOperation = () =>
  ({
    name: "StopEarthObservationJob",
    method: "POST",
    path: "/earth-observation-jobs/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopEarthObservationJobInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_StopEarthObservationJobInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const stopVectorEnrichmentJobOperation = () =>
  ({
    name: "StopVectorEnrichmentJob",
    method: "POST",
    path: "/vector-enrichment-jobs/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopVectorEnrichmentJobInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_StopVectorEnrichmentJobInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorConflictException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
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
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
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
      sageMakerGeospatialErrorAccessDeniedException,
      sageMakerGeospatialErrorInternalServerException,
      sageMakerGeospatialErrorResourceNotFoundException,
      sageMakerGeospatialErrorThrottlingException,
      sageMakerGeospatialErrorValidationException,
    ],
  }) as const;

/** Use this operation to delete an Earth Observation job. Success means AWS accepted the request. */
export const makeDeleteEarthObservationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      deleteEarthObservationJobOperation(),
    ),
  );

/** Use this operation to delete a Vector Enrichment job. Success means AWS accepted the request. */
export const makeDeleteVectorEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      deleteVectorEnrichmentJobOperation(),
    ),
  );

/** Use this operation to export results of an Earth Observation job and optionally source images used as input to the EOJ to an Amazon S3 location. */
export const makeExportEarthObservationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      exportEarthObservationJobOperation(),
    ),
  );

/** Use this operation to copy results of a Vector Enrichment job to an Amazon S3 location. */
export const makeExportVectorEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      exportVectorEnrichmentJobOperation(),
    ),
  );

/** Get the details for a previously initiated Earth Observation job. */
export const makeGetEarthObservationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      getEarthObservationJobOperation(),
    ),
  );

/** Use this operation to get details of a specific raster data collection. */
export const makeGetRasterDataCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      getRasterDataCollectionOperation(),
    ),
  );

/** Gets a web mercator tile for the given Earth Observation job. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetTile = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(sageMakerGeospatialService)(
        getTileOperation(),
      ),
      FxEffect_map((response) => ({ BinaryFile: response })),
    ),
  );

/** Retrieves details of a Vector Enrichment Job for a given job Amazon Resource Name (ARN). */
export const makeGetVectorEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      getVectorEnrichmentJobOperation(),
    ),
  );

/** Use this operation to get a list of the Earth Observation jobs associated with the calling Amazon Web Services account. This call returns one page. Use listEarthObservationJobsPages to read subsequent pages. */
export const makeListEarthObservationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      listEarthObservationJobsOperation(),
    ),
  );

/** Use this operation to get raster data collections. This call returns one page. Use listRasterDataCollectionsPages to read subsequent pages. */
export const makeListRasterDataCollections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      listRasterDataCollectionsOperation(),
    ),
  );

/** Lists the tags attached to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      listTagsForResourceOperation(),
    ),
  );

/** Retrieves a list of vector enrichment jobs. This call returns one page. Use listVectorEnrichmentJobsPages to read subsequent pages. */
export const makeListVectorEnrichmentJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      listVectorEnrichmentJobsOperation(),
    ),
  );

/** Allows you run image query on a specific raster data collection to get a list of the satellite imagery matching the selected filters. This call returns one page. Use searchRasterDataCollectionPages to read subsequent pages. */
export const makeSearchRasterDataCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      searchRasterDataCollectionOperation(),
    ),
  );

/** Use this operation to create an Earth observation job. */
export const makeStartEarthObservationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      startEarthObservationJobOperation(),
    ),
  );

/** Creates a Vector Enrichment job for the supplied job type. Currently, there are two supported job types: reverse geocoding and map matching. */
export const makeStartVectorEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      startVectorEnrichmentJobOperation(),
    ),
  );

/** Use this operation to stop an existing earth observation job. Success means AWS accepted the request. */
export const makeStopEarthObservationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      stopEarthObservationJobOperation(),
    ),
  );

/** Stops the Vector Enrichment job for a given job ARN. Success means AWS accepted the request. */
export const makeStopVectorEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(
      stopVectorEnrichmentJobOperation(),
    ),
  );

/** The resource you want to tag. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(tagResourceOperation()),
  );

/** The resource you want to untag. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGeospatialService)(untagResourceOperation()),
  );

/** The makeSageMakerGeospatialClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerGeospatialClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sageMakerGeospatialService);
    const bindStreamingOperation = aws.bindStreamingOperation(
      sageMakerGeospatialService,
    );
    const bindOperationPages = aws.bindOperationPages(
      sageMakerGeospatialService,
    );
    const listEarthObservationJobsOperationDefinition =
      listEarthObservationJobsOperation();
    const listRasterDataCollectionsOperationDefinition =
      listRasterDataCollectionsOperation();
    const listVectorEnrichmentJobsOperationDefinition =
      listVectorEnrichmentJobsOperation();
    const searchRasterDataCollectionOperationDefinition =
      searchRasterDataCollectionOperation();
    return {
      /** Use this operation to delete an Earth Observation job. Success means AWS accepted the request. */
      deleteEarthObservationJob: bindOperation(
        deleteEarthObservationJobOperation(),
      ),
      /** Use this operation to delete a Vector Enrichment job. Success means AWS accepted the request. */
      deleteVectorEnrichmentJob: bindOperation(
        deleteVectorEnrichmentJobOperation(),
      ),
      /** Use this operation to export results of an Earth Observation job and optionally source images used as input to the EOJ to an Amazon S3 location. */
      exportEarthObservationJob: bindOperation(
        exportEarthObservationJobOperation(),
      ),
      /** Use this operation to copy results of a Vector Enrichment job to an Amazon S3 location. */
      exportVectorEnrichmentJob: bindOperation(
        exportVectorEnrichmentJobOperation(),
      ),
      /** Get the details for a previously initiated Earth Observation job. */
      getEarthObservationJob: bindOperation(getEarthObservationJobOperation()),
      /** Use this operation to get details of a specific raster data collection. */
      getRasterDataCollection: bindOperation(
        getRasterDataCollectionOperation(),
      ),
      /** Gets a web mercator tile for the given Earth Observation job. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getTile: FxFunction_flow(
        bindStreamingOperation(getTileOperation()),
        FxEffect_map((response) => ({ BinaryFile: response })),
      ),
      /** Retrieves details of a Vector Enrichment Job for a given job Amazon Resource Name (ARN). */
      getVectorEnrichmentJob: bindOperation(getVectorEnrichmentJobOperation()),
      /** Use this operation to get a list of the Earth Observation jobs associated with the calling Amazon Web Services account. This call returns one page. Use listEarthObservationJobsPages to read subsequent pages. */
      listEarthObservationJobs: bindOperation(
        listEarthObservationJobsOperationDefinition,
      ),
      /** Use this operation to get raster data collections. This call returns one page. Use listRasterDataCollectionsPages to read subsequent pages. */
      listRasterDataCollections: bindOperation(
        listRasterDataCollectionsOperationDefinition,
      ),
      /** Lists the tags attached to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves a list of vector enrichment jobs. This call returns one page. Use listVectorEnrichmentJobsPages to read subsequent pages. */
      listVectorEnrichmentJobs: bindOperation(
        listVectorEnrichmentJobsOperationDefinition,
      ),
      /** Allows you run image query on a specific raster data collection to get a list of the satellite imagery matching the selected filters. This call returns one page. Use searchRasterDataCollectionPages to read subsequent pages. */
      searchRasterDataCollection: bindOperation(
        searchRasterDataCollectionOperationDefinition,
      ),
      /** Use this operation to create an Earth observation job. */
      startEarthObservationJob: bindOperation(
        startEarthObservationJobOperation(),
      ),
      /** Creates a Vector Enrichment job for the supplied job type. Currently, there are two supported job types: reverse geocoding and map matching. */
      startVectorEnrichmentJob: bindOperation(
        startVectorEnrichmentJobOperation(),
      ),
      /** Use this operation to stop an existing earth observation job. Success means AWS accepted the request. */
      stopEarthObservationJob: bindOperation(
        stopEarthObservationJobOperation(),
      ),
      /** Stops the Vector Enrichment job for a given job ARN. Success means AWS accepted the request. */
      stopVectorEnrichmentJob: bindOperation(
        stopVectorEnrichmentJobOperation(),
      ),
      /** The resource you want to tag. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** The resource you want to untag. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEarthObservationJobsPages: bindOperationPages(
        listEarthObservationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRasterDataCollectionsPages: bindOperationPages(
        listRasterDataCollectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVectorEnrichmentJobsPages: bindOperationPages(
        listVectorEnrichmentJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchRasterDataCollectionPages: bindOperationPages(
        searchRasterDataCollectionOperationDefinition,
      ),
    };
  },
);
