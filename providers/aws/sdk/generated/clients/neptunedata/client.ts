import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpRequiredBlobBody,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BadRequestException as Schemas_BadRequestException,
  BulkLoadIdNotFoundException as Schemas_BulkLoadIdNotFoundException,
  CancelGremlinQueryInput as Schemas_CancelGremlinQueryInput,
  CancelGremlinQueryResponseContent as Schemas_CancelGremlinQueryResponseContent,
  CancelIndexRebuildInput as Schemas_CancelIndexRebuildInput,
  CancelIndexRebuildResponseContent as Schemas_CancelIndexRebuildResponseContent,
  CancelLoaderJobInput as Schemas_CancelLoaderJobInput,
  CancelLoaderJobResponseContent as Schemas_CancelLoaderJobResponseContent,
  CancelledByMaintenanceException as Schemas_CancelledByMaintenanceException,
  CancelledByUserException as Schemas_CancelledByUserException,
  CancelMLDataProcessingJobInput as Schemas_CancelMLDataProcessingJobInput,
  CancelMLDataProcessingJobResponseContent as Schemas_CancelMLDataProcessingJobResponseContent,
  CancelMLModelTrainingJobInput as Schemas_CancelMLModelTrainingJobInput,
  CancelMLModelTrainingJobResponseContent as Schemas_CancelMLModelTrainingJobResponseContent,
  CancelMLModelTransformJobInput as Schemas_CancelMLModelTransformJobInput,
  CancelMLModelTransformJobResponseContent as Schemas_CancelMLModelTransformJobResponseContent,
  CancelOpenCypherQueryInput as Schemas_CancelOpenCypherQueryInput,
  CancelOpenCypherQueryResponseContent as Schemas_CancelOpenCypherQueryResponseContent,
  ClientTimeoutException as Schemas_ClientTimeoutException,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConstraintViolationException as Schemas_ConstraintViolationException,
  CreateMLEndpointInput as Schemas_CreateMLEndpointInput,
  CreateMLEndpointResponseContent as Schemas_CreateMLEndpointResponseContent,
  DeleteMLEndpointInput as Schemas_DeleteMLEndpointInput,
  DeleteMLEndpointResponseContent as Schemas_DeleteMLEndpointResponseContent,
  DeletePropertygraphStatisticsResponseContent as Schemas_DeletePropertygraphStatisticsResponseContent,
  DeleteSparqlStatisticsResponseContent as Schemas_DeleteSparqlStatisticsResponseContent,
  ExecuteFastResetInput as Schemas_ExecuteFastResetInput,
  ExecuteFastResetResponseContent as Schemas_ExecuteFastResetResponseContent,
  ExecuteGremlinExplainQueryInput as Schemas_ExecuteGremlinExplainQueryInput,
  ExecuteGremlinExplainQueryOutput as Schemas_ExecuteGremlinExplainQueryOutput,
  ExecuteGremlinProfileQueryInput as Schemas_ExecuteGremlinProfileQueryInput,
  ExecuteGremlinProfileQueryOutput as Schemas_ExecuteGremlinProfileQueryOutput,
  ExecuteGremlinQueryInput as Schemas_ExecuteGremlinQueryInput,
  ExecuteGremlinQueryResponseContent as Schemas_ExecuteGremlinQueryResponseContent,
  ExecuteOpenCypherExplainQueryInput as Schemas_ExecuteOpenCypherExplainQueryInput,
  ExecuteOpenCypherExplainQueryOutput as Schemas_ExecuteOpenCypherExplainQueryOutput,
  ExecuteOpenCypherQueryInput as Schemas_ExecuteOpenCypherQueryInput,
  ExecuteOpenCypherQueryResponseContent as Schemas_ExecuteOpenCypherQueryResponseContent,
  ExpiredStreamException as Schemas_ExpiredStreamException,
  FailureByQueryException as Schemas_FailureByQueryException,
  GetEngineStatusResponseContent as Schemas_GetEngineStatusResponseContent,
  GetGremlinQueryStatusInput as Schemas_GetGremlinQueryStatusInput,
  GetGremlinQueryStatusResponseContent as Schemas_GetGremlinQueryStatusResponseContent,
  GetIndexRebuildStatusInput as Schemas_GetIndexRebuildStatusInput,
  GetIndexRebuildStatusResponseContent as Schemas_GetIndexRebuildStatusResponseContent,
  GetLoaderJobStatusInput as Schemas_GetLoaderJobStatusInput,
  GetLoaderJobStatusResponseContent as Schemas_GetLoaderJobStatusResponseContent,
  GetMLDataProcessingJobInput as Schemas_GetMLDataProcessingJobInput,
  GetMLDataProcessingJobResponseContent as Schemas_GetMLDataProcessingJobResponseContent,
  GetMLEndpointInput as Schemas_GetMLEndpointInput,
  GetMLEndpointResponseContent as Schemas_GetMLEndpointResponseContent,
  GetMLModelTrainingJobInput as Schemas_GetMLModelTrainingJobInput,
  GetMLModelTrainingJobResponseContent as Schemas_GetMLModelTrainingJobResponseContent,
  GetMLModelTransformJobInput as Schemas_GetMLModelTransformJobInput,
  GetMLModelTransformJobResponseContent as Schemas_GetMLModelTransformJobResponseContent,
  GetOpenCypherQueryStatusInput as Schemas_GetOpenCypherQueryStatusInput,
  GetOpenCypherQueryStatusResponseContent as Schemas_GetOpenCypherQueryStatusResponseContent,
  GetPropertygraphStatisticsResponseContent as Schemas_GetPropertygraphStatisticsResponseContent,
  GetPropertygraphStreamInput as Schemas_GetPropertygraphStreamInput,
  GetPropertygraphStreamResponseContent as Schemas_GetPropertygraphStreamResponseContent,
  GetPropertygraphSummaryInput as Schemas_GetPropertygraphSummaryInput,
  GetPropertygraphSummaryResponseContent as Schemas_GetPropertygraphSummaryResponseContent,
  GetRDFGraphSummaryInput as Schemas_GetRDFGraphSummaryInput,
  GetRDFGraphSummaryResponseContent as Schemas_GetRDFGraphSummaryResponseContent,
  GetSparqlStatisticsResponseContent as Schemas_GetSparqlStatisticsResponseContent,
  GetSparqlStreamInput as Schemas_GetSparqlStreamInput,
  GetSparqlStreamResponseContent as Schemas_GetSparqlStreamResponseContent,
  GetStorageInfoResponseContent as Schemas_GetStorageInfoResponseContent,
  IllegalArgumentException as Schemas_IllegalArgumentException,
  InternalFailureException as Schemas_InternalFailureException,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidNumericDataException as Schemas_InvalidNumericDataException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListGremlinQueriesInput as Schemas_ListGremlinQueriesInput,
  ListGremlinQueriesResponseContent as Schemas_ListGremlinQueriesResponseContent,
  ListIndexRebuildsResponseContent as Schemas_ListIndexRebuildsResponseContent,
  ListLoaderJobsInput as Schemas_ListLoaderJobsInput,
  ListLoaderJobsResponseContent as Schemas_ListLoaderJobsResponseContent,
  ListMLDataProcessingJobsInput as Schemas_ListMLDataProcessingJobsInput,
  ListMLDataProcessingJobsResponseContent as Schemas_ListMLDataProcessingJobsResponseContent,
  ListMLEndpointsInput as Schemas_ListMLEndpointsInput,
  ListMLEndpointsResponseContent as Schemas_ListMLEndpointsResponseContent,
  ListMLModelTrainingJobsInput as Schemas_ListMLModelTrainingJobsInput,
  ListMLModelTrainingJobsResponseContent as Schemas_ListMLModelTrainingJobsResponseContent,
  ListMLModelTransformJobsInput as Schemas_ListMLModelTransformJobsInput,
  ListMLModelTransformJobsResponseContent as Schemas_ListMLModelTransformJobsResponseContent,
  ListOpenCypherQueriesInput as Schemas_ListOpenCypherQueriesInput,
  ListOpenCypherQueriesResponseContent as Schemas_ListOpenCypherQueriesResponseContent,
  LoadUrlAccessDeniedException as Schemas_LoadUrlAccessDeniedException,
  MalformedQueryException as Schemas_MalformedQueryException,
  ManagePropertygraphStatisticsInput as Schemas_ManagePropertygraphStatisticsInput,
  ManagePropertygraphStatisticsResponseContent as Schemas_ManagePropertygraphStatisticsResponseContent,
  ManageSparqlStatisticsInput as Schemas_ManageSparqlStatisticsInput,
  ManageSparqlStatisticsResponseContent as Schemas_ManageSparqlStatisticsResponseContent,
  MemoryLimitExceededException as Schemas_MemoryLimitExceededException,
  MethodNotAllowedException as Schemas_MethodNotAllowedException,
  MissingParameterException as Schemas_MissingParameterException,
  MLResourceNotFoundException as Schemas_MLResourceNotFoundException,
  ParsingException as Schemas_ParsingException,
  PreconditionsFailedException as Schemas_PreconditionsFailedException,
  QueryLimitExceededException as Schemas_QueryLimitExceededException,
  QueryLimitException as Schemas_QueryLimitException,
  QueryTooLargeException as Schemas_QueryTooLargeException,
  ReadOnlyViolationException as Schemas_ReadOnlyViolationException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  S3Exception as Schemas_S3Exception,
  ServerShutdownException as Schemas_ServerShutdownException,
  StartIndexRebuildInput as Schemas_StartIndexRebuildInput,
  StartIndexRebuildResponseContent as Schemas_StartIndexRebuildResponseContent,
  StartLoaderJobInput as Schemas_StartLoaderJobInput,
  StartLoaderJobResponseContent as Schemas_StartLoaderJobResponseContent,
  StartMLDataProcessingJobInput as Schemas_StartMLDataProcessingJobInput,
  StartMLDataProcessingJobResponseContent as Schemas_StartMLDataProcessingJobResponseContent,
  StartMLModelTrainingJobInput as Schemas_StartMLModelTrainingJobInput,
  StartMLModelTrainingJobResponseContent as Schemas_StartMLModelTrainingJobResponseContent,
  StartMLModelTransformJobInput as Schemas_StartMLModelTransformJobInput,
  StartMLModelTransformJobResponseContent as Schemas_StartMLModelTransformJobResponseContent,
  StatisticsNotAvailableException as Schemas_StatisticsNotAvailableException,
  StreamRecordsNotFoundException as Schemas_StreamRecordsNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  TimeLimitExceededException as Schemas_TimeLimitExceededException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  Unit as Schemas_Unit,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const neptunedataService: AwsServiceDefinition = {
  service: "com.amazonaws.neptunedata#AmazonNeptuneDataplane",
  version: "2023-08-01",
  protocol: "restJson1",
  signingName: "neptune-db",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://neptune-db.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://neptune-db.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://neptune-db.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://neptune-db.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://neptune-db.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://neptune-db.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://neptune-db-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://neptune-db-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://neptune-db-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://neptune-db-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://neptune-db-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://neptune-db-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://neptune-db.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://neptune-db.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://neptune-db.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://neptune-db.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://neptune-db.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://neptune-db.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://neptune-db-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://neptune-db-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://neptune-db-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://neptune-db-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://neptune-db-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://neptune-db-fips.{region}.api.amazonwebservices.eu",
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

const neptunedataErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const neptunedataErrorClientTimeoutException = {
  name: "ClientTimeoutException",
  retryable: {},
  schema: Schemas_ClientTimeoutException,
};

const neptunedataErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: {},
  schema: Schemas_ConcurrentModificationException,
};

const neptunedataErrorConstraintViolationException = {
  name: "ConstraintViolationException",
  retryable: {},
  schema: Schemas_ConstraintViolationException,
};

const neptunedataErrorFailureByQueryException = {
  name: "FailureByQueryException",
  retryable: {},
  schema: Schemas_FailureByQueryException,
};

const neptunedataErrorIllegalArgumentException = {
  name: "IllegalArgumentException",
  retryable: null,
  schema: Schemas_IllegalArgumentException,
};

const neptunedataErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const neptunedataErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const neptunedataErrorMissingParameterException = {
  name: "MissingParameterException",
  retryable: null,
  schema: Schemas_MissingParameterException,
};

const neptunedataErrorParsingException = {
  name: "ParsingException",
  retryable: null,
  schema: Schemas_ParsingException,
};

const neptunedataErrorPreconditionsFailedException = {
  name: "PreconditionsFailedException",
  retryable: null,
  schema: Schemas_PreconditionsFailedException,
};

const neptunedataErrorTimeLimitExceededException = {
  name: "TimeLimitExceededException",
  retryable: {},
  schema: Schemas_TimeLimitExceededException,
};

const neptunedataErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {},
  schema: Schemas_TooManyRequestsException,
};

const neptunedataErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const neptunedataErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const neptunedataErrorCancelledByMaintenanceException = {
  name: "CancelledByMaintenanceException",
  retryable: {},
  schema: Schemas_CancelledByMaintenanceException,
};

const neptunedataErrorCancelledByUserException = {
  name: "CancelledByUserException",
  retryable: null,
  schema: Schemas_CancelledByUserException,
};

const neptunedataErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const neptunedataErrorMethodNotAllowedException = {
  name: "MethodNotAllowedException",
  retryable: null,
  schema: Schemas_MethodNotAllowedException,
};

const neptunedataErrorReadOnlyViolationException = {
  name: "ReadOnlyViolationException",
  retryable: null,
  schema: Schemas_ReadOnlyViolationException,
};

const neptunedataErrorServerShutdownException = {
  name: "ServerShutdownException",
  retryable: null,
  schema: Schemas_ServerShutdownException,
};

const neptunedataErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const neptunedataErrorBulkLoadIdNotFoundException = {
  name: "BulkLoadIdNotFoundException",
  retryable: {},
  schema: Schemas_BulkLoadIdNotFoundException,
};

const neptunedataErrorLoadUrlAccessDeniedException = {
  name: "LoadUrlAccessDeniedException",
  retryable: null,
  schema: Schemas_LoadUrlAccessDeniedException,
};

const neptunedataErrorMLResourceNotFoundException = {
  name: "MLResourceNotFoundException",
  retryable: null,
  schema: Schemas_MLResourceNotFoundException,
};

const neptunedataErrorInvalidNumericDataException = {
  name: "InvalidNumericDataException",
  retryable: null,
  schema: Schemas_InvalidNumericDataException,
};

const neptunedataErrorStatisticsNotAvailableException = {
  name: "StatisticsNotAvailableException",
  retryable: null,
  schema: Schemas_StatisticsNotAvailableException,
};

const neptunedataErrorMalformedQueryException = {
  name: "MalformedQueryException",
  retryable: null,
  schema: Schemas_MalformedQueryException,
};

const neptunedataErrorMemoryLimitExceededException = {
  name: "MemoryLimitExceededException",
  retryable: {},
  schema: Schemas_MemoryLimitExceededException,
};

const neptunedataErrorQueryLimitExceededException = {
  name: "QueryLimitExceededException",
  retryable: {},
  schema: Schemas_QueryLimitExceededException,
};

const neptunedataErrorQueryLimitException = {
  name: "QueryLimitException",
  retryable: null,
  schema: Schemas_QueryLimitException,
};

const neptunedataErrorQueryTooLargeException = {
  name: "QueryTooLargeException",
  retryable: null,
  schema: Schemas_QueryTooLargeException,
};

const neptunedataErrorExpiredStreamException = {
  name: "ExpiredStreamException",
  retryable: null,
  schema: Schemas_ExpiredStreamException,
};

const neptunedataErrorStreamRecordsNotFoundException = {
  name: "StreamRecordsNotFoundException",
  retryable: null,
  schema: Schemas_StreamRecordsNotFoundException,
};

const neptunedataErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const neptunedataErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const neptunedataErrorS3Exception = {
  name: "S3Exception",
  retryable: {},
  schema: Schemas_S3Exception,
};

const cancelGremlinQueryOperation = () =>
  ({
    name: "CancelGremlinQuery",
    method: "DELETE",
    path: "/gremlin/status/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelGremlinQueryInput.mapFields(
        FxStruct_pick(["queryId"]),
      ),
    },
    input: Schemas_CancelGremlinQueryInput,
    output: Schemas_CancelGremlinQueryResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const cancelIndexRebuildOperation = () =>
  ({
    name: "CancelIndexRebuild",
    method: "POST",
    path: "/storage/indexes/rebuilds/:rebuildId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelIndexRebuildInput.mapFields(
        FxStruct_pick(["rebuildId"]),
      ),
    },
    input: Schemas_CancelIndexRebuildInput,
    output: Schemas_CancelIndexRebuildResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorCancelledByMaintenanceException,
      neptunedataErrorCancelledByUserException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMethodNotAllowedException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorServerShutdownException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
      neptunedataErrorValidationException,
    ],
  }) as const;

const cancelLoaderJobOperation = () =>
  ({
    name: "CancelLoaderJob",
    method: "DELETE",
    path: "/loader/:loadId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelLoaderJobInput.mapFields(FxStruct_pick(["loadId"])),
    },
    input: Schemas_CancelLoaderJobInput,
    output: Schemas_CancelLoaderJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorBulkLoadIdNotFoundException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorLoadUrlAccessDeniedException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const cancelMLDataProcessingJobOperation = () =>
  ({
    name: "CancelMLDataProcessingJob",
    method: "DELETE",
    path: "/ml/dataprocessing/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelMLDataProcessingJobInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_CancelMLDataProcessingJobInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn", "clean"]),
      ),
    },
    input: Schemas_CancelMLDataProcessingJobInput,
    output: Schemas_CancelMLDataProcessingJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const cancelMLModelTrainingJobOperation = () =>
  ({
    name: "CancelMLModelTrainingJob",
    method: "DELETE",
    path: "/ml/modeltraining/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelMLModelTrainingJobInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_CancelMLModelTrainingJobInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn", "clean"]),
      ),
    },
    input: Schemas_CancelMLModelTrainingJobInput,
    output: Schemas_CancelMLModelTrainingJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const cancelMLModelTransformJobOperation = () =>
  ({
    name: "CancelMLModelTransformJob",
    method: "DELETE",
    path: "/ml/modeltransform/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelMLModelTransformJobInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_CancelMLModelTransformJobInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn", "clean"]),
      ),
    },
    input: Schemas_CancelMLModelTransformJobInput,
    output: Schemas_CancelMLModelTransformJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const cancelOpenCypherQueryOperation = () =>
  ({
    name: "CancelOpenCypherQuery",
    method: "DELETE",
    path: "/opencypher/status/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelOpenCypherQueryInput.mapFields(
        FxStruct_pick(["queryId"]),
      ),
      query: Schemas_CancelOpenCypherQueryInput.mapFields(
        FxStruct_pick(["silent"]),
      ),
    },
    input: Schemas_CancelOpenCypherQueryInput,
    output: Schemas_CancelOpenCypherQueryResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidNumericDataException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const createMLEndpointOperation = () =>
  ({
    name: "CreateMLEndpoint",
    method: "POST",
    path: "/ml/endpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMLEndpointInput.mapFields(
        FxStruct_pick([
          "neptuneIamRoleArn",
          "modelName",
          "mlModelTransformJobId",
          "instanceCount",
          "instanceType",
          "update",
          "volumeEncryptionKMSKey",
          "id",
          "mlModelTrainingJobId",
        ]),
      ),
    },
    input: Schemas_CreateMLEndpointInput,
    output: Schemas_CreateMLEndpointResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const deleteMLEndpointOperation = () =>
  ({
    name: "DeleteMLEndpoint",
    method: "DELETE",
    path: "/ml/endpoints/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMLEndpointInput.mapFields(FxStruct_pick(["id"])),
      query: Schemas_DeleteMLEndpointInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn", "clean"]),
      ),
    },
    input: Schemas_DeleteMLEndpointInput,
    output: Schemas_DeleteMLEndpointResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const deletePropertygraphStatisticsOperation = () =>
  ({
    name: "DeletePropertygraphStatistics",
    method: "DELETE",
    path: "/propertygraph/statistics",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_DeletePropertygraphStatisticsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const deleteSparqlStatisticsOperation = () =>
  ({
    name: "DeleteSparqlStatistics",
    method: "DELETE",
    path: "/sparql/statistics",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_DeleteSparqlStatisticsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const executeFastResetOperation = () =>
  ({
    name: "ExecuteFastReset",
    method: "POST",
    path: "/system",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteFastResetInput.mapFields(
        FxStruct_pick(["action", "token"]),
      ),
    },
    input: Schemas_ExecuteFastResetInput,
    output: Schemas_ExecuteFastResetResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMethodNotAllowedException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorServerShutdownException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const executeGremlinExplainQueryOperation = () =>
  ({
    name: "ExecuteGremlinExplainQuery",
    method: "POST",
    path: "/gremlin/explain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteGremlinExplainQueryInput.mapFields(
        FxStruct_pick(["gremlin"]),
      ),
    },
    input: Schemas_ExecuteGremlinExplainQueryInput,
    output: Schemas_ExecuteGremlinExplainQueryOutput.pipe(
      HttpApiSchema_encodeToWithHeaders(
        { body: awsHttpBlobBody("output", "text/plain"), headers: {} },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["output"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorCancelledByMaintenanceException,
      neptunedataErrorCancelledByUserException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMalformedQueryException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorQueryLimitExceededException,
      neptunedataErrorQueryLimitException,
      neptunedataErrorQueryTooLargeException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const executeGremlinProfileQueryOperation = () =>
  ({
    name: "ExecuteGremlinProfileQuery",
    method: "POST",
    path: "/gremlin/profile",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteGremlinProfileQueryInput.mapFields(
        FxStruct_pick([
          "profile.indexOps",
          "gremlin",
          "profile.chop",
          "profile.serializer",
          "profile.results",
        ]),
      ),
    },
    input: Schemas_ExecuteGremlinProfileQueryInput,
    output: Schemas_ExecuteGremlinProfileQueryOutput.pipe(
      HttpApiSchema_encodeToWithHeaders(
        { body: awsHttpBlobBody("output", "text/plain"), headers: {} },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["output"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorCancelledByMaintenanceException,
      neptunedataErrorCancelledByUserException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMalformedQueryException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorQueryLimitExceededException,
      neptunedataErrorQueryLimitException,
      neptunedataErrorQueryTooLargeException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const executeGremlinQueryOperation = () =>
  ({
    name: "ExecuteGremlinQuery",
    method: "POST",
    path: "/gremlin",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ExecuteGremlinQueryInput.mapFields(
        FxStruct_pick(["serializer"]),
      ).pipe(
        FxSchema_encodeKeys({
          serializer: "accept",
        }),
      ),
      payload: Schemas_ExecuteGremlinQueryInput.mapFields(
        FxStruct_pick(["gremlin"]),
      ),
    },
    input: Schemas_ExecuteGremlinQueryInput,
    output: Schemas_ExecuteGremlinQueryResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorCancelledByMaintenanceException,
      neptunedataErrorCancelledByUserException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMalformedQueryException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorQueryLimitExceededException,
      neptunedataErrorQueryLimitException,
      neptunedataErrorQueryTooLargeException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const executeOpenCypherExplainQueryOperation = () =>
  ({
    name: "ExecuteOpenCypherExplainQuery",
    method: "POST",
    path: "/opencypher/explain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteOpenCypherExplainQueryInput.mapFields(
        FxStruct_pick(["query", "explain", "parameters"]),
      ),
    },
    input: Schemas_ExecuteOpenCypherExplainQueryInput,
    output: Schemas_ExecuteOpenCypherExplainQueryOutput.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("results", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["results"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorCancelledByMaintenanceException,
      neptunedataErrorCancelledByUserException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidNumericDataException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMalformedQueryException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorQueryLimitExceededException,
      neptunedataErrorQueryLimitException,
      neptunedataErrorQueryTooLargeException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const executeOpenCypherQueryOperation = () =>
  ({
    name: "ExecuteOpenCypherQuery",
    method: "POST",
    path: "/opencypher",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteOpenCypherQueryInput.mapFields(
        FxStruct_pick(["query", "parameters"]),
      ),
    },
    input: Schemas_ExecuteOpenCypherQueryInput,
    output: Schemas_ExecuteOpenCypherQueryResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorCancelledByMaintenanceException,
      neptunedataErrorCancelledByUserException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidNumericDataException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMalformedQueryException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorQueryLimitExceededException,
      neptunedataErrorQueryLimitException,
      neptunedataErrorQueryTooLargeException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getEngineStatusOperation = () =>
  ({
    name: "GetEngineStatus",
    method: "GET",
    path: "/status",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetEngineStatusResponseContent,
    errors: [
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getGremlinQueryStatusOperation = () =>
  ({
    name: "GetGremlinQueryStatus",
    method: "GET",
    path: "/gremlin/status/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGremlinQueryStatusInput.mapFields(
        FxStruct_pick(["queryId"]),
      ),
    },
    input: Schemas_GetGremlinQueryStatusInput,
    output: Schemas_GetGremlinQueryStatusResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getIndexRebuildStatusOperation = () =>
  ({
    name: "GetIndexRebuildStatus",
    method: "GET",
    path: "/storage/indexes/rebuilds/:rebuildId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIndexRebuildStatusInput.mapFields(
        FxStruct_pick(["rebuildId"]),
      ),
    },
    input: Schemas_GetIndexRebuildStatusInput,
    output: Schemas_GetIndexRebuildStatusResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMethodNotAllowedException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
      neptunedataErrorValidationException,
    ],
  }) as const;

const getLoaderJobStatusOperation = () =>
  ({
    name: "GetLoaderJobStatus",
    method: "GET",
    path: "/loader/:loadId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLoaderJobStatusInput.mapFields(
        FxStruct_pick(["loadId"]),
      ),
      query: Schemas_GetLoaderJobStatusInput.mapFields(
        FxStruct_pick(["errorsPerPage", "details", "page", "errors"]),
      ),
    },
    input: Schemas_GetLoaderJobStatusInput,
    output: Schemas_GetLoaderJobStatusResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorBulkLoadIdNotFoundException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorLoadUrlAccessDeniedException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getMLDataProcessingJobOperation = () =>
  ({
    name: "GetMLDataProcessingJob",
    method: "GET",
    path: "/ml/dataprocessing/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMLDataProcessingJobInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_GetMLDataProcessingJobInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_GetMLDataProcessingJobInput,
    output: Schemas_GetMLDataProcessingJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getMLEndpointOperation = () =>
  ({
    name: "GetMLEndpoint",
    method: "GET",
    path: "/ml/endpoints/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMLEndpointInput.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetMLEndpointInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_GetMLEndpointInput,
    output: Schemas_GetMLEndpointResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getMLModelTrainingJobOperation = () =>
  ({
    name: "GetMLModelTrainingJob",
    method: "GET",
    path: "/ml/modeltraining/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMLModelTrainingJobInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_GetMLModelTrainingJobInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_GetMLModelTrainingJobInput,
    output: Schemas_GetMLModelTrainingJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getMLModelTransformJobOperation = () =>
  ({
    name: "GetMLModelTransformJob",
    method: "GET",
    path: "/ml/modeltransform/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMLModelTransformJobInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_GetMLModelTransformJobInput.mapFields(
        FxStruct_pick(["neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_GetMLModelTransformJobInput,
    output: Schemas_GetMLModelTransformJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getOpenCypherQueryStatusOperation = () =>
  ({
    name: "GetOpenCypherQueryStatus",
    method: "GET",
    path: "/opencypher/status/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOpenCypherQueryStatusInput.mapFields(
        FxStruct_pick(["queryId"]),
      ),
    },
    input: Schemas_GetOpenCypherQueryStatusInput,
    output: Schemas_GetOpenCypherQueryStatusResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidNumericDataException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getPropertygraphStatisticsOperation = () =>
  ({
    name: "GetPropertygraphStatistics",
    method: "GET",
    path: "/propertygraph/statistics",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetPropertygraphStatisticsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getPropertygraphStreamOperation = () =>
  ({
    name: "GetPropertygraphStream",
    method: "GET",
    path: "/propertygraph/stream",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetPropertygraphStreamInput.mapFields(
        FxStruct_pick(["commitNum", "opNum", "iteratorType", "limit"]),
      ),
      headers: Schemas_GetPropertygraphStreamInput.mapFields(
        FxStruct_pick(["encoding"]),
      ).pipe(
        FxSchema_encodeKeys({
          encoding: "Accept-Encoding",
        }),
      ),
    },
    input: Schemas_GetPropertygraphStreamInput,
    output: Schemas_GetPropertygraphStreamResponseContent,
    errors: [
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorExpiredStreamException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorStreamRecordsNotFoundException,
      neptunedataErrorThrottlingException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getPropertygraphSummaryOperation = () =>
  ({
    name: "GetPropertygraphSummary",
    method: "GET",
    path: "/propertygraph/statistics/summary",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetPropertygraphSummaryInput.mapFields(
        FxStruct_pick(["mode"]),
      ),
    },
    input: Schemas_GetPropertygraphSummaryInput,
    output: Schemas_GetPropertygraphSummaryResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getRDFGraphSummaryOperation = () =>
  ({
    name: "GetRDFGraphSummary",
    method: "GET",
    path: "/rdf/statistics/summary",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetRDFGraphSummaryInput.mapFields(FxStruct_pick(["mode"])),
    },
    input: Schemas_GetRDFGraphSummaryInput,
    output: Schemas_GetRDFGraphSummaryResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getSparqlStatisticsOperation = () =>
  ({
    name: "GetSparqlStatistics",
    method: "GET",
    path: "/sparql/statistics",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetSparqlStatisticsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getSparqlStreamOperation = () =>
  ({
    name: "GetSparqlStream",
    method: "GET",
    path: "/sparql/stream",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetSparqlStreamInput.mapFields(
        FxStruct_pick(["commitNum", "opNum", "iteratorType", "limit"]),
      ),
      headers: Schemas_GetSparqlStreamInput.mapFields(
        FxStruct_pick(["encoding"]),
      ).pipe(
        FxSchema_encodeKeys({
          encoding: "Accept-Encoding",
        }),
      ),
    },
    input: Schemas_GetSparqlStreamInput,
    output: Schemas_GetSparqlStreamResponseContent,
    errors: [
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorExpiredStreamException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorStreamRecordsNotFoundException,
      neptunedataErrorThrottlingException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const getStorageInfoOperation = () =>
  ({
    name: "GetStorageInfo",
    method: "GET",
    path: "/storage/info",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetStorageInfoResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMethodNotAllowedException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorServerShutdownException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listGremlinQueriesOperation = () =>
  ({
    name: "ListGremlinQueries",
    method: "GET",
    path: "/gremlin/status",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGremlinQueriesInput.mapFields(
        FxStruct_pick(["includeWaiting"]),
      ),
    },
    input: Schemas_ListGremlinQueriesInput,
    output: Schemas_ListGremlinQueriesResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listIndexRebuildsOperation = () =>
  ({
    name: "ListIndexRebuilds",
    method: "GET",
    path: "/storage/indexes/rebuilds",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_ListIndexRebuildsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMethodNotAllowedException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listLoaderJobsOperation = () =>
  ({
    name: "ListLoaderJobs",
    method: "GET",
    path: "/loader",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListLoaderJobsInput.mapFields(
        FxStruct_pick(["includeQueuedLoads", "limit"]),
      ),
    },
    input: Schemas_ListLoaderJobsInput,
    output: Schemas_ListLoaderJobsResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorBulkLoadIdNotFoundException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorLoadUrlAccessDeniedException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listMLDataProcessingJobsOperation = () =>
  ({
    name: "ListMLDataProcessingJobs",
    method: "GET",
    path: "/ml/dataprocessing",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMLDataProcessingJobsInput.mapFields(
        FxStruct_pick(["maxItems", "neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_ListMLDataProcessingJobsInput,
    output: Schemas_ListMLDataProcessingJobsResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listMLEndpointsOperation = () =>
  ({
    name: "ListMLEndpoints",
    method: "GET",
    path: "/ml/endpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMLEndpointsInput.mapFields(
        FxStruct_pick(["maxItems", "neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_ListMLEndpointsInput,
    output: Schemas_ListMLEndpointsResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listMLModelTrainingJobsOperation = () =>
  ({
    name: "ListMLModelTrainingJobs",
    method: "GET",
    path: "/ml/modeltraining",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMLModelTrainingJobsInput.mapFields(
        FxStruct_pick(["maxItems", "neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_ListMLModelTrainingJobsInput,
    output: Schemas_ListMLModelTrainingJobsResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listMLModelTransformJobsOperation = () =>
  ({
    name: "ListMLModelTransformJobs",
    method: "GET",
    path: "/ml/modeltransform",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMLModelTransformJobsInput.mapFields(
        FxStruct_pick(["maxItems", "neptuneIamRoleArn"]),
      ),
    },
    input: Schemas_ListMLModelTransformJobsInput,
    output: Schemas_ListMLModelTransformJobsResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const listOpenCypherQueriesOperation = () =>
  ({
    name: "ListOpenCypherQueries",
    method: "GET",
    path: "/opencypher/status",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOpenCypherQueriesInput.mapFields(
        FxStruct_pick(["includeWaiting"]),
      ),
    },
    input: Schemas_ListOpenCypherQueriesInput,
    output: Schemas_ListOpenCypherQueriesResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorFailureByQueryException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidNumericDataException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorParsingException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorTimeLimitExceededException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const managePropertygraphStatisticsOperation = () =>
  ({
    name: "ManagePropertygraphStatistics",
    method: "POST",
    path: "/propertygraph/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ManagePropertygraphStatisticsInput.mapFields(
        FxStruct_pick(["mode"]),
      ),
    },
    input: Schemas_ManagePropertygraphStatisticsInput,
    output: Schemas_ManagePropertygraphStatisticsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const manageSparqlStatisticsOperation = () =>
  ({
    name: "ManageSparqlStatistics",
    method: "POST",
    path: "/sparql/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ManageSparqlStatisticsInput.mapFields(
        FxStruct_pick(["mode"]),
      ),
    },
    input: Schemas_ManageSparqlStatisticsInput,
    output: Schemas_ManageSparqlStatisticsResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorStatisticsNotAvailableException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const startIndexRebuildOperation = () =>
  ({
    name: "StartIndexRebuild",
    method: "POST",
    path: "/storage/indexes/rebuilds",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_StartIndexRebuildInput.mapFields(
        FxStruct_pick(["scope", "writeBufferSize", "concurrency"]),
      ),
      payload: Schemas_StartIndexRebuildInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StartIndexRebuildInput,
    output: Schemas_StartIndexRebuildResponseContent,
    errors: [
      neptunedataErrorAccessDeniedException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConcurrentModificationException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMemoryLimitExceededException,
      neptunedataErrorMethodNotAllowedException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorReadOnlyViolationException,
      neptunedataErrorResourceNotFoundException,
      neptunedataErrorServerShutdownException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const startLoaderJobOperation = () =>
  ({
    name: "StartLoaderJob",
    method: "POST",
    path: "/loader",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartLoaderJobInput.mapFields(
        FxStruct_pick([
          "updateSingleCardinalityProperties",
          "iamRoleArn",
          "parallelism",
          "format",
          "userProvidedEdgeIds",
          "source",
          "failOnError",
          "dependencies",
          "mode",
          "queueRequest",
          "parserConfiguration",
          "edgeOnlyLoad",
          "region",
        ]),
      ),
    },
    input: Schemas_StartLoaderJobInput,
    output: Schemas_StartLoaderJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorBulkLoadIdNotFoundException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInternalFailureException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorLoadUrlAccessDeniedException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorS3Exception,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const startMLDataProcessingJobOperation = () =>
  ({
    name: "StartMLDataProcessingJob",
    method: "POST",
    path: "/ml/dataprocessing",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartMLDataProcessingJobInput.mapFields(
        FxStruct_pick([
          "neptuneIamRoleArn",
          "processingTimeOutInSeconds",
          "inputDataS3Location",
          "processedDataS3Location",
          "processingInstanceType",
          "volumeEncryptionKMSKey",
          "modelType",
          "sagemakerIamRoleArn",
          "securityGroupIds",
          "processingInstanceVolumeSizeInGB",
          "configFileName",
          "s3OutputEncryptionKMSKey",
          "subnets",
          "id",
          "previousDataProcessingJobId",
        ]),
      ),
    },
    input: Schemas_StartMLDataProcessingJobInput,
    output: Schemas_StartMLDataProcessingJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const startMLModelTrainingJobOperation = () =>
  ({
    name: "StartMLModelTrainingJob",
    method: "POST",
    path: "/ml/modeltraining",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartMLModelTrainingJobInput.mapFields(
        FxStruct_pick([
          "neptuneIamRoleArn",
          "trainingInstanceType",
          "maxHPONumberOfTrainingJobs",
          "baseProcessingInstanceType",
          "dataProcessingJobId",
          "maxHPOParallelTrainingJobs",
          "volumeEncryptionKMSKey",
          "trainModelS3Location",
          "sagemakerIamRoleArn",
          "previousModelTrainingJobId",
          "securityGroupIds",
          "s3OutputEncryptionKMSKey",
          "subnets",
          "enableManagedSpotTraining",
          "id",
          "trainingInstanceVolumeSizeInGB",
          "customModelTrainingParameters",
          "trainingTimeOutInSeconds",
        ]),
      ),
    },
    input: Schemas_StartMLModelTrainingJobInput,
    output: Schemas_StartMLModelTrainingJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

const startMLModelTransformJobOperation = () =>
  ({
    name: "StartMLModelTransformJob",
    method: "POST",
    path: "/ml/modeltransform",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartMLModelTransformJobInput.mapFields(
        FxStruct_pick([
          "neptuneIamRoleArn",
          "customModelTransformParameters",
          "baseProcessingInstanceType",
          "dataProcessingJobId",
          "volumeEncryptionKMSKey",
          "sagemakerIamRoleArn",
          "modelTransformOutputS3Location",
          "trainingJobName",
          "securityGroupIds",
          "s3OutputEncryptionKMSKey",
          "subnets",
          "id",
          "mlModelTrainingJobId",
          "baseProcessingInstanceVolumeSizeInGB",
        ]),
      ),
    },
    input: Schemas_StartMLModelTransformJobInput,
    output: Schemas_StartMLModelTransformJobResponseContent,
    errors: [
      neptunedataErrorBadRequestException,
      neptunedataErrorClientTimeoutException,
      neptunedataErrorConstraintViolationException,
      neptunedataErrorIllegalArgumentException,
      neptunedataErrorInvalidArgumentException,
      neptunedataErrorInvalidParameterException,
      neptunedataErrorMissingParameterException,
      neptunedataErrorMLResourceNotFoundException,
      neptunedataErrorPreconditionsFailedException,
      neptunedataErrorTooManyRequestsException,
      neptunedataErrorUnsupportedOperationException,
    ],
  }) as const;

/** Cancels a Gremlin query. See Gremlin query cancellation for more information. */
export const makeCancelGremlinQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelGremlinQueryOperation()),
  );

/** Cancels an in-progress index rebuild operation. */
export const makeCancelIndexRebuild = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelIndexRebuildOperation()),
  );

/** Cancels a specified load job. This is an HTTP DELETE request. See Neptune Loader Get-Status API for more information. */
export const makeCancelLoaderJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelLoaderJobOperation()),
  );

/** Cancels a Neptune ML data processing job. See The dataprocessing command. */
export const makeCancelMLDataProcessingJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelMLDataProcessingJobOperation()),
  );

/** Cancels a Neptune ML model training job. See Model training using the modeltraining command. */
export const makeCancelMLModelTrainingJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelMLModelTrainingJobOperation()),
  );

/** Cancels a specified model transform job. See Use a trained model to generate new model artifacts. */
export const makeCancelMLModelTransformJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelMLModelTransformJobOperation()),
  );

/** Cancels a specified openCypher query. See Neptune openCypher status endpoint for more information. */
export const makeCancelOpenCypherQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(cancelOpenCypherQueryOperation()),
  );

/** Creates a new Neptune ML inference endpoint that lets you query one specific model that the model-training process constructed. See Managing inference endpoints using the endpoints command. */
export const makeCreateMLEndpoint = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(createMLEndpointOperation()),
  );

/** Cancels the creation of a Neptune ML inference endpoint. See Managing inference endpoints using the endpoints command. */
export const makeDeleteMLEndpoint = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(deleteMLEndpointOperation()),
  );

/** Deletes statistics for Gremlin and openCypher (property graph) data. */
export const makeDeletePropertygraphStatistics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(
      deletePropertygraphStatisticsOperation(),
    ),
  );

/** Deletes SPARQL statistics */
export const makeDeleteSparqlStatistics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(deleteSparqlStatisticsOperation()),
  );

/** The fast reset REST API lets you reset a Neptune graph quicky and easily, removing all of its data. */
export const makeExecuteFastReset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(executeFastResetOperation()),
  );

/** Executes a Gremlin Explain query. */
export const makeExecuteGremlinExplainQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(
      executeGremlinExplainQueryOperation(),
    ),
  );

/** Executes a Gremlin Profile query, which runs a specified traversal, collects various metrics about the run, and produces a profile report as output. See Gremlin profile API in Neptune for details. */
export const makeExecuteGremlinProfileQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(
      executeGremlinProfileQueryOperation(),
    ),
  );

/** This commands executes a Gremlin query. Amazon Neptune is compatible with Apache TinkerPop3 and Gremlin, so you can use the Gremlin traversal language to query the graph, as described under The Graph in the Apache TinkerPop3 documentation. More details can also be found in Accessing a Neptune graph with Gremlin. */
export const makeExecuteGremlinQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(executeGremlinQueryOperation()),
  );

/** Executes an openCypher explain request. See The openCypher explain feature for more information. */
export const makeExecuteOpenCypherExplainQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(
      executeOpenCypherExplainQueryOperation(),
    ),
  );

/** Executes an openCypher query. See Accessing the Neptune Graph with openCypher for more information. */
export const makeExecuteOpenCypherQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(executeOpenCypherQueryOperation()),
  );

/** Retrieves the status of the graph database on the host. */
export const makeGetEngineStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getEngineStatusOperation()),
  );

/** Gets the status of a specified Gremlin query. */
export const makeGetGremlinQueryStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getGremlinQueryStatusOperation()),
  );

/** Retrieves the status of an index rebuild operation. */
export const makeGetIndexRebuildStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getIndexRebuildStatusOperation()),
  );

/** Gets status information about a specified load job. Neptune keeps track of the most recent 1,024 bulk load jobs, and stores the last 10,000 error details per job. */
export const makeGetLoaderJobStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getLoaderJobStatusOperation()),
  );

/** Retrieves information about a specified data processing job. See The dataprocessing command. */
export const makeGetMLDataProcessingJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getMLDataProcessingJobOperation()),
  );

/** Retrieves details about an inference endpoint. See Managing inference endpoints using the endpoints command. */
export const makeGetMLEndpoint = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getMLEndpointOperation()),
  );

/** Retrieves information about a Neptune ML model training job. See Model training using the modeltraining command. */
export const makeGetMLModelTrainingJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getMLModelTrainingJobOperation()),
  );

/** Gets information about a specified model transform job. See Use a trained model to generate new model artifacts. */
export const makeGetMLModelTransformJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getMLModelTransformJobOperation()),
  );

/** Retrieves the status of a specified openCypher query. */
export const makeGetOpenCypherQueryStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getOpenCypherQueryStatusOperation()),
  );

/** Gets property graph statistics (Gremlin and openCypher). */
export const makeGetPropertygraphStatistics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(
      getPropertygraphStatisticsOperation(),
    ),
  );

/** Gets a stream for a property graph. */
export const makeGetPropertygraphStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getPropertygraphStreamOperation()),
  );

/** Gets a graph summary for a property graph. */
export const makeGetPropertygraphSummary = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getPropertygraphSummaryOperation()),
  );

/** Gets a graph summary for an RDF graph. */
export const makeGetRDFGraphSummary = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getRDFGraphSummaryOperation()),
  );

/** Gets RDF statistics (SPARQL). */
export const makeGetSparqlStatistics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getSparqlStatisticsOperation()),
  );

/** Gets a stream for an RDF graph. */
export const makeGetSparqlStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getSparqlStreamOperation()),
  );

/** Retrieves storage information for the Neptune database instance, including approximate total storage used and per-category size and entry counts. Storage categories include: */
export const makeGetStorageInfo = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(getStorageInfoOperation()),
  );

/** Lists active Gremlin queries. See Gremlin query status API for details about the output. */
export const makeListGremlinQueries = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listGremlinQueriesOperation()),
  );

/** Retrieves a list of all index rebuild operation identifiers. */
export const makeListIndexRebuilds = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listIndexRebuildsOperation()),
  );

/** Retrieves a list of the loadIds for all active loader jobs. */
export const makeListLoaderJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listLoaderJobsOperation()),
  );

/** Returns a list of Neptune ML data processing jobs. See Listing active data-processing jobs using the Neptune ML dataprocessing command. */
export const makeListMLDataProcessingJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listMLDataProcessingJobsOperation()),
  );

/** Lists existing inference endpoints. See Managing inference endpoints using the endpoints command. */
export const makeListMLEndpoints = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listMLEndpointsOperation()),
  );

/** Lists Neptune ML model-training jobs. See Model training using the modeltraining command. */
export const makeListMLModelTrainingJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listMLModelTrainingJobsOperation()),
  );

/** Returns a list of model transform job IDs. See Use a trained model to generate new model artifacts. */
export const makeListMLModelTransformJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listMLModelTransformJobsOperation()),
  );

/** Lists active openCypher queries. See Neptune openCypher status endpoint for more information. */
export const makeListOpenCypherQueries = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(listOpenCypherQueriesOperation()),
  );

/** Manages the generation and use of property graph statistics. */
export const makeManagePropertygraphStatistics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(
      managePropertygraphStatisticsOperation(),
    ),
  );

/** Manages the generation and use of RDF graph statistics. */
export const makeManageSparqlStatistics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(manageSparqlStatisticsOperation()),
  );

/** Initiates an index rebuild operation to optimize storage and improve query performance. The rebuild operation reorganizes index to reclaim space and improve efficiency. */
export const makeStartIndexRebuild = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(startIndexRebuildOperation()),
  );

/** Starts a Neptune bulk loader job to load data from an Amazon S3 bucket into a Neptune DB instance. See Using the Amazon Neptune Bulk Loader to Ingest Data. */
export const makeStartLoaderJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(startLoaderJobOperation()),
  );

/** Creates a new Neptune ML data processing job for processing the graph data exported from Neptune for training. See The dataprocessing command. */
export const makeStartMLDataProcessingJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(startMLDataProcessingJobOperation()),
  );

/** Creates a new Neptune ML model training job. See Model training using the modeltraining command. */
export const makeStartMLModelTrainingJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(startMLModelTrainingJobOperation()),
  );

/** Creates a new model transform job. See Use a trained model to generate new model artifacts. */
export const makeStartMLModelTransformJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(neptunedataService)(startMLModelTransformJobOperation()),
  );

/** The makeNeptunedataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNeptunedataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(neptunedataService);
    return {
      /** Cancels a Gremlin query. See Gremlin query cancellation for more information. */
      cancelGremlinQuery: bindOperation(cancelGremlinQueryOperation()),
      /** Cancels an in-progress index rebuild operation. */
      cancelIndexRebuild: bindOperation(cancelIndexRebuildOperation()),
      /** Cancels a specified load job. This is an HTTP DELETE request. See Neptune Loader Get-Status API for more information. */
      cancelLoaderJob: bindOperation(cancelLoaderJobOperation()),
      /** Cancels a Neptune ML data processing job. See The dataprocessing command. */
      cancelMLDataProcessingJob: bindOperation(
        cancelMLDataProcessingJobOperation(),
      ),
      /** Cancels a Neptune ML model training job. See Model training using the modeltraining command. */
      cancelMLModelTrainingJob: bindOperation(
        cancelMLModelTrainingJobOperation(),
      ),
      /** Cancels a specified model transform job. See Use a trained model to generate new model artifacts. */
      cancelMLModelTransformJob: bindOperation(
        cancelMLModelTransformJobOperation(),
      ),
      /** Cancels a specified openCypher query. See Neptune openCypher status endpoint for more information. */
      cancelOpenCypherQuery: bindOperation(cancelOpenCypherQueryOperation()),
      /** Creates a new Neptune ML inference endpoint that lets you query one specific model that the model-training process constructed. See Managing inference endpoints using the endpoints command. */
      createMLEndpoint: bindOperation(createMLEndpointOperation()),
      /** Cancels the creation of a Neptune ML inference endpoint. See Managing inference endpoints using the endpoints command. */
      deleteMLEndpoint: bindOperation(deleteMLEndpointOperation()),
      /** Deletes statistics for Gremlin and openCypher (property graph) data. */
      deletePropertygraphStatistics: bindOperation(
        deletePropertygraphStatisticsOperation(),
      ),
      /** Deletes SPARQL statistics */
      deleteSparqlStatistics: bindOperation(deleteSparqlStatisticsOperation()),
      /** The fast reset REST API lets you reset a Neptune graph quicky and easily, removing all of its data. */
      executeFastReset: bindOperation(executeFastResetOperation()),
      /** Executes a Gremlin Explain query. */
      executeGremlinExplainQuery: bindOperation(
        executeGremlinExplainQueryOperation(),
      ),
      /** Executes a Gremlin Profile query, which runs a specified traversal, collects various metrics about the run, and produces a profile report as output. See Gremlin profile API in Neptune for details. */
      executeGremlinProfileQuery: bindOperation(
        executeGremlinProfileQueryOperation(),
      ),
      /** This commands executes a Gremlin query. Amazon Neptune is compatible with Apache TinkerPop3 and Gremlin, so you can use the Gremlin traversal language to query the graph, as described under The Graph in the Apache TinkerPop3 documentation. More details can also be found in Accessing a Neptune graph with Gremlin. */
      executeGremlinQuery: bindOperation(executeGremlinQueryOperation()),
      /** Executes an openCypher explain request. See The openCypher explain feature for more information. */
      executeOpenCypherExplainQuery: bindOperation(
        executeOpenCypherExplainQueryOperation(),
      ),
      /** Executes an openCypher query. See Accessing the Neptune Graph with openCypher for more information. */
      executeOpenCypherQuery: bindOperation(executeOpenCypherQueryOperation()),
      /** Retrieves the status of the graph database on the host. */
      getEngineStatus: bindOperation(getEngineStatusOperation()),
      /** Gets the status of a specified Gremlin query. */
      getGremlinQueryStatus: bindOperation(getGremlinQueryStatusOperation()),
      /** Retrieves the status of an index rebuild operation. */
      getIndexRebuildStatus: bindOperation(getIndexRebuildStatusOperation()),
      /** Gets status information about a specified load job. Neptune keeps track of the most recent 1,024 bulk load jobs, and stores the last 10,000 error details per job. */
      getLoaderJobStatus: bindOperation(getLoaderJobStatusOperation()),
      /** Retrieves information about a specified data processing job. See The dataprocessing command. */
      getMLDataProcessingJob: bindOperation(getMLDataProcessingJobOperation()),
      /** Retrieves details about an inference endpoint. See Managing inference endpoints using the endpoints command. */
      getMLEndpoint: bindOperation(getMLEndpointOperation()),
      /** Retrieves information about a Neptune ML model training job. See Model training using the modeltraining command. */
      getMLModelTrainingJob: bindOperation(getMLModelTrainingJobOperation()),
      /** Gets information about a specified model transform job. See Use a trained model to generate new model artifacts. */
      getMLModelTransformJob: bindOperation(getMLModelTransformJobOperation()),
      /** Retrieves the status of a specified openCypher query. */
      getOpenCypherQueryStatus: bindOperation(
        getOpenCypherQueryStatusOperation(),
      ),
      /** Gets property graph statistics (Gremlin and openCypher). */
      getPropertygraphStatistics: bindOperation(
        getPropertygraphStatisticsOperation(),
      ),
      /** Gets a stream for a property graph. */
      getPropertygraphStream: bindOperation(getPropertygraphStreamOperation()),
      /** Gets a graph summary for a property graph. */
      getPropertygraphSummary: bindOperation(
        getPropertygraphSummaryOperation(),
      ),
      /** Gets a graph summary for an RDF graph. */
      getRDFGraphSummary: bindOperation(getRDFGraphSummaryOperation()),
      /** Gets RDF statistics (SPARQL). */
      getSparqlStatistics: bindOperation(getSparqlStatisticsOperation()),
      /** Gets a stream for an RDF graph. */
      getSparqlStream: bindOperation(getSparqlStreamOperation()),
      /** Retrieves storage information for the Neptune database instance, including approximate total storage used and per-category size and entry counts. Storage categories include: */
      getStorageInfo: bindOperation(getStorageInfoOperation()),
      /** Lists active Gremlin queries. See Gremlin query status API for details about the output. */
      listGremlinQueries: bindOperation(listGremlinQueriesOperation()),
      /** Retrieves a list of all index rebuild operation identifiers. */
      listIndexRebuilds: bindOperation(listIndexRebuildsOperation()),
      /** Retrieves a list of the loadIds for all active loader jobs. */
      listLoaderJobs: bindOperation(listLoaderJobsOperation()),
      /** Returns a list of Neptune ML data processing jobs. See Listing active data-processing jobs using the Neptune ML dataprocessing command. */
      listMLDataProcessingJobs: bindOperation(
        listMLDataProcessingJobsOperation(),
      ),
      /** Lists existing inference endpoints. See Managing inference endpoints using the endpoints command. */
      listMLEndpoints: bindOperation(listMLEndpointsOperation()),
      /** Lists Neptune ML model-training jobs. See Model training using the modeltraining command. */
      listMLModelTrainingJobs: bindOperation(
        listMLModelTrainingJobsOperation(),
      ),
      /** Returns a list of model transform job IDs. See Use a trained model to generate new model artifacts. */
      listMLModelTransformJobs: bindOperation(
        listMLModelTransformJobsOperation(),
      ),
      /** Lists active openCypher queries. See Neptune openCypher status endpoint for more information. */
      listOpenCypherQueries: bindOperation(listOpenCypherQueriesOperation()),
      /** Manages the generation and use of property graph statistics. */
      managePropertygraphStatistics: bindOperation(
        managePropertygraphStatisticsOperation(),
      ),
      /** Manages the generation and use of RDF graph statistics. */
      manageSparqlStatistics: bindOperation(manageSparqlStatisticsOperation()),
      /** Initiates an index rebuild operation to optimize storage and improve query performance. The rebuild operation reorganizes index to reclaim space and improve efficiency. */
      startIndexRebuild: bindOperation(startIndexRebuildOperation()),
      /** Starts a Neptune bulk loader job to load data from an Amazon S3 bucket into a Neptune DB instance. See Using the Amazon Neptune Bulk Loader to Ingest Data. */
      startLoaderJob: bindOperation(startLoaderJobOperation()),
      /** Creates a new Neptune ML data processing job for processing the graph data exported from Neptune for training. See The dataprocessing command. */
      startMLDataProcessingJob: bindOperation(
        startMLDataProcessingJobOperation(),
      ),
      /** Creates a new Neptune ML model training job. See Model training using the modeltraining command. */
      startMLModelTrainingJob: bindOperation(
        startMLModelTrainingJobOperation(),
      ),
      /** Creates a new model transform job. See Use a trained model to generate new model artifacts. */
      startMLModelTransformJob: bindOperation(
        startMLModelTransformJobOperation(),
      ),
    };
  },
);
