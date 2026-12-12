import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchGetNamedQueryInput as Schemas_BatchGetNamedQueryInput,
  BatchGetNamedQueryOutput as Schemas_BatchGetNamedQueryOutput,
  BatchGetPreparedStatementInput as Schemas_BatchGetPreparedStatementInput,
  BatchGetPreparedStatementOutput as Schemas_BatchGetPreparedStatementOutput,
  BatchGetQueryExecutionInput as Schemas_BatchGetQueryExecutionInput,
  BatchGetQueryExecutionOutput as Schemas_BatchGetQueryExecutionOutput,
  CancelCapacityReservationInput as Schemas_CancelCapacityReservationInput,
  CreateCapacityReservationInput as Schemas_CreateCapacityReservationInput,
  CreateDataCatalogInput as Schemas_CreateDataCatalogInput,
  CreateDataCatalogOutput as Schemas_CreateDataCatalogOutput,
  CreateNamedQueryInput as Schemas_CreateNamedQueryInput,
  CreateNamedQueryOutput as Schemas_CreateNamedQueryOutput,
  CreateNotebookInput as Schemas_CreateNotebookInput,
  CreateNotebookOutput as Schemas_CreateNotebookOutput,
  CreatePreparedStatementInput as Schemas_CreatePreparedStatementInput,
  CreatePresignedNotebookUrlRequest as Schemas_CreatePresignedNotebookUrlRequest,
  CreatePresignedNotebookUrlResponse as Schemas_CreatePresignedNotebookUrlResponse,
  CreateWorkGroupInput as Schemas_CreateWorkGroupInput,
  DeleteCapacityReservationInput as Schemas_DeleteCapacityReservationInput,
  DeleteDataCatalogInput as Schemas_DeleteDataCatalogInput,
  DeleteDataCatalogOutput as Schemas_DeleteDataCatalogOutput,
  DeleteNamedQueryInput as Schemas_DeleteNamedQueryInput,
  DeleteNotebookInput as Schemas_DeleteNotebookInput,
  DeletePreparedStatementInput as Schemas_DeletePreparedStatementInput,
  DeleteWorkGroupInput as Schemas_DeleteWorkGroupInput,
  ExportNotebookInput as Schemas_ExportNotebookInput,
  ExportNotebookOutput as Schemas_ExportNotebookOutput,
  GetCalculationExecutionCodeRequest as Schemas_GetCalculationExecutionCodeRequest,
  GetCalculationExecutionCodeResponse as Schemas_GetCalculationExecutionCodeResponse,
  GetCalculationExecutionRequest as Schemas_GetCalculationExecutionRequest,
  GetCalculationExecutionResponse as Schemas_GetCalculationExecutionResponse,
  GetCalculationExecutionStatusRequest as Schemas_GetCalculationExecutionStatusRequest,
  GetCalculationExecutionStatusResponse as Schemas_GetCalculationExecutionStatusResponse,
  GetCapacityAssignmentConfigurationInput as Schemas_GetCapacityAssignmentConfigurationInput,
  GetCapacityAssignmentConfigurationOutput as Schemas_GetCapacityAssignmentConfigurationOutput,
  GetCapacityReservationInput as Schemas_GetCapacityReservationInput,
  GetCapacityReservationOutput as Schemas_GetCapacityReservationOutput,
  GetDatabaseInput as Schemas_GetDatabaseInput,
  GetDatabaseOutput as Schemas_GetDatabaseOutput,
  GetDataCatalogInput as Schemas_GetDataCatalogInput,
  GetDataCatalogOutput as Schemas_GetDataCatalogOutput,
  GetNamedQueryInput as Schemas_GetNamedQueryInput,
  GetNamedQueryOutput as Schemas_GetNamedQueryOutput,
  GetNotebookMetadataInput as Schemas_GetNotebookMetadataInput,
  GetNotebookMetadataOutput as Schemas_GetNotebookMetadataOutput,
  GetPreparedStatementInput as Schemas_GetPreparedStatementInput,
  GetPreparedStatementOutput as Schemas_GetPreparedStatementOutput,
  GetQueryExecutionInput as Schemas_GetQueryExecutionInput,
  GetQueryExecutionOutput as Schemas_GetQueryExecutionOutput,
  GetQueryResultsInput as Schemas_GetQueryResultsInput,
  GetQueryResultsOutput as Schemas_GetQueryResultsOutput,
  GetQueryRuntimeStatisticsInput as Schemas_GetQueryRuntimeStatisticsInput,
  GetQueryRuntimeStatisticsOutput as Schemas_GetQueryRuntimeStatisticsOutput,
  GetResourceDashboardRequest as Schemas_GetResourceDashboardRequest,
  GetResourceDashboardResponse as Schemas_GetResourceDashboardResponse,
  GetSessionEndpointRequest as Schemas_GetSessionEndpointRequest,
  GetSessionEndpointResponse as Schemas_GetSessionEndpointResponse,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponse as Schemas_GetSessionResponse,
  GetSessionStatusRequest as Schemas_GetSessionStatusRequest,
  GetSessionStatusResponse as Schemas_GetSessionStatusResponse,
  GetTableMetadataInput as Schemas_GetTableMetadataInput,
  GetTableMetadataOutput as Schemas_GetTableMetadataOutput,
  GetWorkGroupInput as Schemas_GetWorkGroupInput,
  GetWorkGroupOutput as Schemas_GetWorkGroupOutput,
  ImportNotebookInput as Schemas_ImportNotebookInput,
  ImportNotebookOutput as Schemas_ImportNotebookOutput,
  InternalServerException as Schemas_InternalServerException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListApplicationDPUSizesInput as Schemas_ListApplicationDPUSizesInput,
  ListApplicationDPUSizesOutput as Schemas_ListApplicationDPUSizesOutput,
  ListCalculationExecutionsRequest as Schemas_ListCalculationExecutionsRequest,
  ListCalculationExecutionsResponse as Schemas_ListCalculationExecutionsResponse,
  ListCapacityReservationsInput as Schemas_ListCapacityReservationsInput,
  ListCapacityReservationsOutput as Schemas_ListCapacityReservationsOutput,
  ListDatabasesInput as Schemas_ListDatabasesInput,
  ListDatabasesOutput as Schemas_ListDatabasesOutput,
  ListDataCatalogsInput as Schemas_ListDataCatalogsInput,
  ListDataCatalogsOutput as Schemas_ListDataCatalogsOutput,
  ListEngineVersionsInput as Schemas_ListEngineVersionsInput,
  ListEngineVersionsOutput as Schemas_ListEngineVersionsOutput,
  ListExecutorsRequest as Schemas_ListExecutorsRequest,
  ListExecutorsResponse as Schemas_ListExecutorsResponse,
  ListNamedQueriesInput as Schemas_ListNamedQueriesInput,
  ListNamedQueriesOutput as Schemas_ListNamedQueriesOutput,
  ListNotebookMetadataInput as Schemas_ListNotebookMetadataInput,
  ListNotebookMetadataOutput as Schemas_ListNotebookMetadataOutput,
  ListNotebookSessionsRequest as Schemas_ListNotebookSessionsRequest,
  ListNotebookSessionsResponse as Schemas_ListNotebookSessionsResponse,
  ListPreparedStatementsInput as Schemas_ListPreparedStatementsInput,
  ListPreparedStatementsOutput as Schemas_ListPreparedStatementsOutput,
  ListQueryExecutionsInput as Schemas_ListQueryExecutionsInput,
  ListQueryExecutionsOutput as Schemas_ListQueryExecutionsOutput,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponse as Schemas_ListSessionsResponse,
  ListTableMetadataInput as Schemas_ListTableMetadataInput,
  ListTableMetadataOutput as Schemas_ListTableMetadataOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  ListWorkGroupsInput as Schemas_ListWorkGroupsInput,
  ListWorkGroupsOutput as Schemas_ListWorkGroupsOutput,
  MetadataException as Schemas_MetadataException,
  PutCapacityAssignmentConfigurationInput as Schemas_PutCapacityAssignmentConfigurationInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SessionAlreadyExistsException as Schemas_SessionAlreadyExistsException,
  StartCalculationExecutionRequest as Schemas_StartCalculationExecutionRequest,
  StartCalculationExecutionResponse as Schemas_StartCalculationExecutionResponse,
  StartQueryExecutionInput as Schemas_StartQueryExecutionInput,
  StartQueryExecutionOutput as Schemas_StartQueryExecutionOutput,
  StartSessionRequest as Schemas_StartSessionRequest,
  StartSessionResponse as Schemas_StartSessionResponse,
  StopCalculationExecutionRequest as Schemas_StopCalculationExecutionRequest,
  StopCalculationExecutionResponse as Schemas_StopCalculationExecutionResponse,
  StopQueryExecutionInput as Schemas_StopQueryExecutionInput,
  TagResourceInput as Schemas_TagResourceInput,
  TerminateSessionRequest as Schemas_TerminateSessionRequest,
  TerminateSessionResponse as Schemas_TerminateSessionResponse,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateCapacityReservationInput as Schemas_UpdateCapacityReservationInput,
  UpdateDataCatalogInput as Schemas_UpdateDataCatalogInput,
  UpdateNamedQueryInput as Schemas_UpdateNamedQueryInput,
  UpdateNotebookInput as Schemas_UpdateNotebookInput,
  UpdateNotebookMetadataInput as Schemas_UpdateNotebookMetadataInput,
  UpdatePreparedStatementInput as Schemas_UpdatePreparedStatementInput,
  UpdateWorkGroupInput as Schemas_UpdateWorkGroupInput,
} from "./schemas.js";

export const athenaService: AwsServiceDefinition = {
  service: "com.amazonaws.athena#AmazonAthena",
  version: "2017-05-18",
  protocol: "awsJson1_1",
  signingName: "athena",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://athena.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://athena.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://athena.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://athena.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://athena.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://athena.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://athena-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://athena-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://athena-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://athena-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://athena-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://athena-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://athena.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://athena.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://athena.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://athena.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://athena.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://athena.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://athena-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://athena-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://athena-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://athena-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://athena-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://athena-fips.{region}.api.amazonwebservices.eu",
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

const athenaErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const athenaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const athenaErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const athenaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const athenaErrorMetadataException = {
  name: "MetadataException",
  retryable: null,
  schema: Schemas_MetadataException,
};

const athenaErrorSessionAlreadyExistsException = {
  name: "SessionAlreadyExistsException",
  retryable: null,
  schema: Schemas_SessionAlreadyExistsException,
};

const batchGetNamedQueryOperation = () =>
  ({
    name: "BatchGetNamedQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.BatchGetNamedQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetNamedQueryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetNamedQueryInput,
    output: Schemas_BatchGetNamedQueryOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const batchGetPreparedStatementOperation = () =>
  ({
    name: "BatchGetPreparedStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.BatchGetPreparedStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetPreparedStatementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetPreparedStatementInput,
    output: Schemas_BatchGetPreparedStatementOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const batchGetQueryExecutionOperation = () =>
  ({
    name: "BatchGetQueryExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.BatchGetQueryExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetQueryExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetQueryExecutionInput,
    output: Schemas_BatchGetQueryExecutionOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const cancelCapacityReservationOperation = () =>
  ({
    name: "CancelCapacityReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CancelCapacityReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelCapacityReservationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelCapacityReservationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createCapacityReservationOperation = () =>
  ({
    name: "CreateCapacityReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreateCapacityReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCapacityReservationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCapacityReservationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createDataCatalogOperation = () =>
  ({
    name: "CreateDataCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreateDataCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataCatalogInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataCatalogInput,
    output: Schemas_CreateDataCatalogOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createNamedQueryOperation = () =>
  ({
    name: "CreateNamedQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreateNamedQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateNamedQueryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateNamedQueryInput,
    output: Schemas_CreateNamedQueryOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createNotebookOperation = () =>
  ({
    name: "CreateNotebook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreateNotebook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateNotebookInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateNotebookInput,
    output: Schemas_CreateNotebookOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createPreparedStatementOperation = () =>
  ({
    name: "CreatePreparedStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreatePreparedStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePreparedStatementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePreparedStatementInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createPresignedNotebookUrlOperation = () =>
  ({
    name: "CreatePresignedNotebookUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreatePresignedNotebookUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePresignedNotebookUrlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePresignedNotebookUrlRequest,
    output: Schemas_CreatePresignedNotebookUrlResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const createWorkGroupOperation = () =>
  ({
    name: "CreateWorkGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.CreateWorkGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkGroupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const deleteCapacityReservationOperation = () =>
  ({
    name: "DeleteCapacityReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.DeleteCapacityReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCapacityReservationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCapacityReservationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const deleteDataCatalogOperation = () =>
  ({
    name: "DeleteDataCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.DeleteDataCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDataCatalogInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDataCatalogInput,
    output: Schemas_DeleteDataCatalogOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const deleteNamedQueryOperation = () =>
  ({
    name: "DeleteNamedQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.DeleteNamedQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["NamedQueryId"],
    requestFields: {
      payload: Schemas_DeleteNamedQueryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNamedQueryInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const deleteNotebookOperation = () =>
  ({
    name: "DeleteNotebook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.DeleteNotebook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteNotebookInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNotebookInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const deletePreparedStatementOperation = () =>
  ({
    name: "DeletePreparedStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.DeletePreparedStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePreparedStatementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePreparedStatementInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const deleteWorkGroupOperation = () =>
  ({
    name: "DeleteWorkGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.DeleteWorkGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWorkGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWorkGroupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const exportNotebookOperation = () =>
  ({
    name: "ExportNotebook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ExportNotebook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ExportNotebookInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExportNotebookInput,
    output: Schemas_ExportNotebookOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getCalculationExecutionOperation = () =>
  ({
    name: "GetCalculationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetCalculationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCalculationExecutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCalculationExecutionRequest,
    output: Schemas_GetCalculationExecutionResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getCalculationExecutionCodeOperation = () =>
  ({
    name: "GetCalculationExecutionCode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetCalculationExecutionCode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCalculationExecutionCodeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCalculationExecutionCodeRequest,
    output: Schemas_GetCalculationExecutionCodeResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getCalculationExecutionStatusOperation = () =>
  ({
    name: "GetCalculationExecutionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetCalculationExecutionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCalculationExecutionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCalculationExecutionStatusRequest,
    output: Schemas_GetCalculationExecutionStatusResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getCapacityAssignmentConfigurationOperation = () =>
  ({
    name: "GetCapacityAssignmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetCapacityAssignmentConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCapacityAssignmentConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCapacityAssignmentConfigurationInput,
    output: Schemas_GetCapacityAssignmentConfigurationOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getCapacityReservationOperation = () =>
  ({
    name: "GetCapacityReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetCapacityReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCapacityReservationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCapacityReservationInput,
    output: Schemas_GetCapacityReservationOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getDataCatalogOperation = () =>
  ({
    name: "GetDataCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetDataCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDataCatalogInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDataCatalogInput,
    output: Schemas_GetDataCatalogOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getDatabaseOperation = () =>
  ({
    name: "GetDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDatabaseInput,
    output: Schemas_GetDatabaseOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getNamedQueryOperation = () =>
  ({
    name: "GetNamedQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetNamedQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNamedQueryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNamedQueryInput,
    output: Schemas_GetNamedQueryOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getNotebookMetadataOperation = () =>
  ({
    name: "GetNotebookMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetNotebookMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNotebookMetadataInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNotebookMetadataInput,
    output: Schemas_GetNotebookMetadataOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getPreparedStatementOperation = () =>
  ({
    name: "GetPreparedStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetPreparedStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPreparedStatementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPreparedStatementInput,
    output: Schemas_GetPreparedStatementOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getQueryExecutionOperation = () =>
  ({
    name: "GetQueryExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetQueryExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetQueryExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQueryExecutionInput,
    output: Schemas_GetQueryExecutionOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getQueryResultsOperation = () =>
  ({
    name: "GetQueryResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetQueryResults",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetQueryResultsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQueryResultsInput,
    output: Schemas_GetQueryResultsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getQueryRuntimeStatisticsOperation = () =>
  ({
    name: "GetQueryRuntimeStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetQueryRuntimeStatistics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetQueryRuntimeStatisticsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQueryRuntimeStatisticsInput,
    output: Schemas_GetQueryRuntimeStatisticsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getResourceDashboardOperation = () =>
  ({
    name: "GetResourceDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetResourceDashboard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetResourceDashboardRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetResourceDashboardRequest,
    output: Schemas_GetResourceDashboardResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getSessionEndpointOperation = () =>
  ({
    name: "GetSessionEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetSessionEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSessionEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSessionEndpointRequest,
    output: Schemas_GetSessionEndpointResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getSessionStatusOperation = () =>
  ({
    name: "GetSessionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetSessionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSessionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSessionStatusRequest,
    output: Schemas_GetSessionStatusResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getTableMetadataOperation = () =>
  ({
    name: "GetTableMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetTableMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTableMetadataInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTableMetadataInput,
    output: Schemas_GetTableMetadataOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const getWorkGroupOperation = () =>
  ({
    name: "GetWorkGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.GetWorkGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetWorkGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetWorkGroupInput,
    output: Schemas_GetWorkGroupOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const importNotebookOperation = () =>
  ({
    name: "ImportNotebook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ImportNotebook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportNotebookInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportNotebookInput,
    output: Schemas_ImportNotebookOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listApplicationDPUSizesOperation = () =>
  ({
    name: "ListApplicationDPUSizes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListApplicationDPUSizes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListApplicationDPUSizesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationDPUSizesInput,
    output: Schemas_ListApplicationDPUSizesOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listCalculationExecutionsOperation = () =>
  ({
    name: "ListCalculationExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListCalculationExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCalculationExecutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCalculationExecutionsRequest,
    output: Schemas_ListCalculationExecutionsResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listCapacityReservationsOperation = () =>
  ({
    name: "ListCapacityReservations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListCapacityReservations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCapacityReservationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCapacityReservationsInput,
    output: Schemas_ListCapacityReservationsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listDataCatalogsOperation = () =>
  ({
    name: "ListDataCatalogs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListDataCatalogs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataCatalogsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDataCatalogsInput,
    output: Schemas_ListDataCatalogsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listDatabasesOperation = () =>
  ({
    name: "ListDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListDatabases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDatabasesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatabasesInput,
    output: Schemas_ListDatabasesOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listEngineVersionsOperation = () =>
  ({
    name: "ListEngineVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListEngineVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEngineVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEngineVersionsInput,
    output: Schemas_ListEngineVersionsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listExecutorsOperation = () =>
  ({
    name: "ListExecutors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListExecutors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExecutorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExecutorsRequest,
    output: Schemas_ListExecutorsResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listNamedQueriesOperation = () =>
  ({
    name: "ListNamedQueries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListNamedQueries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListNamedQueriesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListNamedQueriesInput,
    output: Schemas_ListNamedQueriesOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listNotebookMetadataOperation = () =>
  ({
    name: "ListNotebookMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListNotebookMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListNotebookMetadataInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListNotebookMetadataInput,
    output: Schemas_ListNotebookMetadataOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listNotebookSessionsOperation = () =>
  ({
    name: "ListNotebookSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListNotebookSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListNotebookSessionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListNotebookSessionsRequest,
    output: Schemas_ListNotebookSessionsResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listPreparedStatementsOperation = () =>
  ({
    name: "ListPreparedStatements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListPreparedStatements",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPreparedStatementsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPreparedStatementsInput,
    output: Schemas_ListPreparedStatementsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listQueryExecutionsOperation = () =>
  ({
    name: "ListQueryExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListQueryExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListQueryExecutionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListQueryExecutionsInput,
    output: Schemas_ListQueryExecutionsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSessionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listTableMetadataOperation = () =>
  ({
    name: "ListTableMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListTableMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTableMetadataInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTableMetadataInput,
    output: Schemas_ListTableMetadataOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const listWorkGroupsOperation = () =>
  ({
    name: "ListWorkGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.ListWorkGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkGroupsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWorkGroupsInput,
    output: Schemas_ListWorkGroupsOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const putCapacityAssignmentConfigurationOperation = () =>
  ({
    name: "PutCapacityAssignmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.PutCapacityAssignmentConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutCapacityAssignmentConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutCapacityAssignmentConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const startCalculationExecutionOperation = () =>
  ({
    name: "StartCalculationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.StartCalculationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartCalculationExecutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartCalculationExecutionRequest,
    output: Schemas_StartCalculationExecutionResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const startQueryExecutionOperation = () =>
  ({
    name: "StartQueryExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.StartQueryExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartQueryExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartQueryExecutionInput,
    output: Schemas_StartQueryExecutionOutput,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.StartSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSessionRequest,
    output: Schemas_StartSessionResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorSessionAlreadyExistsException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const stopCalculationExecutionOperation = () =>
  ({
    name: "StopCalculationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.StopCalculationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopCalculationExecutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopCalculationExecutionRequest,
    output: Schemas_StopCalculationExecutionResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const stopQueryExecutionOperation = () =>
  ({
    name: "StopQueryExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.StopQueryExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["QueryExecutionId"],
    requestFields: {
      payload: Schemas_StopQueryExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopQueryExecutionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const terminateSessionOperation = () =>
  ({
    name: "TerminateSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.TerminateSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TerminateSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TerminateSessionRequest,
    output: Schemas_TerminateSessionResponse,
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updateCapacityReservationOperation = () =>
  ({
    name: "UpdateCapacityReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdateCapacityReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCapacityReservationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCapacityReservationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updateDataCatalogOperation = () =>
  ({
    name: "UpdateDataCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdateDataCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDataCatalogInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDataCatalogInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updateNamedQueryOperation = () =>
  ({
    name: "UpdateNamedQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdateNamedQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNamedQueryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNamedQueryInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updateNotebookOperation = () =>
  ({
    name: "UpdateNotebook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdateNotebook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNotebookInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNotebookInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updateNotebookMetadataOperation = () =>
  ({
    name: "UpdateNotebookMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdateNotebookMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNotebookMetadataInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNotebookMetadataInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updatePreparedStatementOperation = () =>
  ({
    name: "UpdatePreparedStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdatePreparedStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePreparedStatementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePreparedStatementInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorInternalServerException,
    ],
  }) as const;

const updateWorkGroupOperation = () =>
  ({
    name: "UpdateWorkGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonAthena.UpdateWorkGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWorkGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWorkGroupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      athenaErrorInvalidRequestException,
      athenaErrorInternalServerException,
    ],
  }) as const;

/** Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use ListNamedQueriesInput to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under UnprocessedNamedQueryId. Named queries differ from executed queries. Use BatchGetQueryExecutionInput to get details about each unique query execution, and ListQueryExecutionsInput to get a list of query execution IDs. */
export const makeBatchGetNamedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(batchGetNamedQueryOperation()),
  );

/** Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in UnprocessedPreparedStatementNames. */
export const makeBatchGetPreparedStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(batchGetPreparedStatementOperation()),
  );

/** Returns the details of a single query execution or a list of up to 50 query executions, which you provide as an array of query execution ID strings. Requires you to have access to the workgroup in which the queries ran. To get a list of query execution IDs, use ListQueryExecutionsInput$WorkGroup. Query executions differ from named (saved) queries. Use BatchGetNamedQueryInput to get details about named queries. */
export const makeBatchGetQueryExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(batchGetQueryExecutionOperation()),
  );

/** Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. Success means AWS accepted the request. */
export const makeCancelCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(cancelCapacityReservationOperation()),
  );

/** Creates a capacity reservation with the specified name and number of requested data processing units. Success means AWS accepted the request. */
export const makeCreateCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createCapacityReservationOperation()),
  );

/** Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account. */
export const makeCreateDataCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createDataCatalogOperation()),
  );

/** Creates a named query in the specified workgroup. Requires that you have access to the workgroup. */
export const makeCreateNamedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createNamedQueryOperation()),
  );

/** Creates an empty ipynb file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists. */
export const makeCreateNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createNotebookOperation()),
  );

/** Creates a prepared statement for use with SQL queries in Athena. Success means AWS accepted the request. */
export const makeCreatePreparedStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createPreparedStatementOperation()),
  );

/** Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, CreatePresignedNotebookUrl must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see Grant programmatic access. */
export const makeCreatePresignedNotebookUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createPresignedNotebookUrlOperation()),
  );

/** Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup. Success means AWS accepted the request. */
export const makeCreateWorkGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createWorkGroupOperation()),
  );

/** Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by GetCapacityReservation, and deleted reservations do not appear in the output of ListCapacityReservations. Success means AWS accepted the request. */
export const makeDeleteCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteCapacityReservationOperation()),
  );

/** Deletes a data catalog. */
export const makeDeleteDataCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteDataCatalogOperation()),
  );

/** Deletes the named query if you have access to the workgroup in which the query was saved. Success means AWS accepted the request. */
export const makeDeleteNamedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteNamedQueryOperation()),
  );

/** Deletes the specified notebook. Success means AWS accepted the request. */
export const makeDeleteNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteNotebookOperation()),
  );

/** Deletes the prepared statement with the specified name from the specified workgroup. Success means AWS accepted the request. */
export const makeDeletePreparedStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deletePreparedStatementOperation()),
  );

/** Deletes the workgroup with the specified name. The primary workgroup cannot be deleted. Success means AWS accepted the request. */
export const makeDeleteWorkGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteWorkGroupOperation()),
  );

/** Exports the specified notebook and its metadata. */
export const makeExportNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(exportNotebookOperation()),
  );

/** Describes a previously submitted calculation execution. */
export const makeGetCalculationExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCalculationExecutionOperation()),
  );

/** Retrieves the unencrypted code that was executed for the calculation. */
export const makeGetCalculationExecutionCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCalculationExecutionCodeOperation()),
  );

/** Gets the status of a current calculation. */
export const makeGetCalculationExecutionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCalculationExecutionStatusOperation()),
  );

/** Gets the capacity assignment configuration for a capacity reservation, if one exists. */
export const makeGetCapacityAssignmentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(
      getCapacityAssignmentConfigurationOperation(),
    ),
  );

/** Returns information about the capacity reservation with the specified name. */
export const makeGetCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCapacityReservationOperation()),
  );

/** Returns the specified data catalog. */
export const makeGetDataCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getDataCatalogOperation()),
  );

/** Returns a database object for the specified database and data catalog. */
export const makeGetDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getDatabaseOperation()),
  );

/** Returns information about a single query. Requires that you have access to the workgroup in which the query was saved. */
export const makeGetNamedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getNamedQueryOperation()),
  );

/** Retrieves notebook metadata for the specified notebook ID. */
export const makeGetNotebookMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getNotebookMetadataOperation()),
  );

/** Retrieves the prepared statement with the specified name from the specified workgroup. */
export const makeGetPreparedStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getPreparedStatementOperation()),
  );

/** Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID. */
export const makeGetQueryExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getQueryExecutionOperation()),
  );

/** Streams the results of a single query execution specified by QueryExecutionId from the Athena query results location in Amazon S3. For more information, see Working with query results, recent queries, and output files in the Amazon Athena User Guide. This request does not execute the query but returns results. Use StartQueryExecution to run a query. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
export const makeGetQueryResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getQueryResultsOperation()),
  );

/** Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Statistics from the Timeline section of the response object are available as soon as QueryExecutionStatus$State is in a SUCCEEDED or FAILED state. The remaining non-timeline statistics in the response (like stage-level input and output row count and data size) are updated asynchronously and may not be available immediately after a query completes or, in some cases, may not be returned. The non-timeline statistics are also not included when a query has row-level filters defined in Lake Formation. */
export const makeGetQueryRuntimeStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getQueryRuntimeStatisticsOperation()),
  );

/** Gets the Live UI/Persistence UI for a session. */
export const makeGetResourceDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getResourceDashboardOperation()),
  );

/** Gets the full details of a previously created session, including the session status and configuration. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSessionOperation()),
  );

/** Gets a connection endpoint and authentication token for a given session Id. */
export const makeGetSessionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSessionEndpointOperation()),
  );

/** Gets the current status of a session. */
export const makeGetSessionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSessionStatusOperation()),
  );

/** Returns table metadata for the specified catalog, database, and table. */
export const makeGetTableMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getTableMetadataOperation()),
  );

/** Returns information about the workgroup with the specified name. */
export const makeGetWorkGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getWorkGroupOperation()),
  );

/** Imports a single ipynb file to a Spark enabled workgroup. To import the notebook, the request must specify a value for either Payload or NoteBookS3LocationUri. If neither is specified or both are specified, an InvalidRequestException occurs. The maximum file size that can be imported is 10 megabytes. If an ipynb file with the same name already exists in the workgroup, throws an error. */
export const makeImportNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(importNotebookOperation()),
  );

/** Returns the supported DPU sizes for the supported application runtimes (for example, Athena notebook version 1). This call returns one page. Use listApplicationDPUSizesPages to read subsequent pages. */
export const makeListApplicationDPUSizes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listApplicationDPUSizesOperation()),
  );

/** Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later. This call returns one page. Use listCalculationExecutionsPages to read subsequent pages. */
export const makeListCalculationExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listCalculationExecutionsOperation()),
  );

/** Lists the capacity reservations for the current account. This call returns one page. Use listCapacityReservationsPages to read subsequent pages. */
export const makeListCapacityReservations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listCapacityReservationsOperation()),
  );

/** Lists the data catalogs in the current Amazon Web Services account. This call returns one page. Use listDataCatalogsPages to read subsequent pages. */
export const makeListDataCatalogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listDataCatalogsOperation()),
  );

/** Lists the databases in the specified data catalog. This call returns one page. Use listDatabasesPages to read subsequent pages. */
export const makeListDatabases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listDatabasesOperation()),
  );

/** Returns a list of engine versions that are available to choose from, including the Auto option. This call returns one page. Use listEngineVersionsPages to read subsequent pages. */
export const makeListEngineVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listEngineVersionsOperation()),
  );

/** Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state. This call returns one page. Use listExecutorsPages to read subsequent pages. */
export const makeListExecutors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listExecutorsOperation()),
  );

/** Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup. This call returns one page. Use listNamedQueriesPages to read subsequent pages. */
export const makeListNamedQueries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listNamedQueriesOperation()),
  );

/** Displays the notebook files for the specified workgroup in paginated format. */
export const makeListNotebookMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listNotebookMetadataOperation()),
  );

/** Lists, in descending order, the sessions that have been created in a notebook that are in an active state like CREATING, CREATED, IDLE or BUSY. Newer sessions are listed first; older sessions are listed later. */
export const makeListNotebookSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listNotebookSessionsOperation()),
  );

/** Lists the prepared statements in the specified workgroup. This call returns one page. Use listPreparedStatementsPages to read subsequent pages. */
export const makeListPreparedStatements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listPreparedStatementsOperation()),
  );

/** Provides a list of available query execution IDs for the queries in the specified workgroup. Athena keeps a query history for 45 days. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran. This call returns one page. Use listQueryExecutionsPages to read subsequent pages. */
export const makeListQueryExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listQueryExecutionsOperation()),
  );

/** Lists the sessions in a workgroup that are in an active state like CREATING, CREATED, IDLE, or BUSY. Newer sessions are listed first; older sessions are listed later. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listSessionsOperation()),
  );

/** Lists the metadata for the tables in the specified data catalog database. This call returns one page. Use listTableMetadataPages to read subsequent pages. */
export const makeListTableMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listTableMetadataOperation()),
  );

/** Lists the tags associated with an Athena resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listTagsForResourceOperation()),
  );

/** Lists available workgroups for the account. This call returns one page. Use listWorkGroupsPages to read subsequent pages. */
export const makeListWorkGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listWorkGroupsOperation()),
  );

/** Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration. Success means AWS accepted the request. */
export const makePutCapacityAssignmentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(
      putCapacityAssignmentConfigurationOperation(),
    ),
  );

/** Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request. */
export const makeStartCalculationExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(startCalculationExecutionOperation()),
  );

/** Runs the SQL query statements contained in the Query. Requires you to have access to the workgroup in which the query ran. Running queries against an external catalog requires GetDataCatalog permission to the catalog. For code samples using the Amazon Web Services SDK for Java, see Examples and Code Samples in the Amazon Athena User Guide. */
export const makeStartQueryExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(startQueryExecutionOperation()),
  );

/** Creates a session for running calculations within a workgroup. The session is ready when it reaches an IDLE state. */
export const makeStartSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(startSessionOperation()),
  );

/** Requests the cancellation of a calculation. A StopCalculationExecution call on a calculation that is already in a terminal state (for example, STOPPED, FAILED, or COMPLETED) succeeds but has no effect. */
export const makeStopCalculationExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(stopCalculationExecutionOperation()),
  );

/** Stops a query execution. Requires you to have access to the workgroup in which the query ran. Success means AWS accepted the request. */
export const makeStopQueryExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(stopQueryExecutionOperation()),
  );

/** Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see Tagging Best Practices. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(tagResourceOperation()),
  );

/** Terminates an active session. A TerminateSession call on a session that is already inactive (for example, in a FAILED, TERMINATED or TERMINATING state) succeeds but has no effect. Calculations running in the session when TerminateSession is called are forcefully stopped, but may display as FAILED instead of STOPPED. */
export const makeTerminateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(terminateSessionOperation()),
  );

/** Removes one or more tags from an Athena resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(untagResourceOperation()),
  );

/** Updates the number of requested data processing units for the capacity reservation with the specified name. Success means AWS accepted the request. */
export const makeUpdateCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateCapacityReservationOperation()),
  );

/** Updates the data catalog that has the specified name. Success means AWS accepted the request. */
export const makeUpdateDataCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateDataCatalogOperation()),
  );

/** Updates a NamedQuery object. The database or workgroup cannot be updated. Success means AWS accepted the request. */
export const makeUpdateNamedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateNamedQueryOperation()),
  );

/** Updates the contents of a Spark notebook. Success means AWS accepted the request. */
export const makeUpdateNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateNotebookOperation()),
  );

/** Updates the metadata for a notebook. Success means AWS accepted the request. */
export const makeUpdateNotebookMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateNotebookMetadataOperation()),
  );

/** Updates a prepared statement. Success means AWS accepted the request. */
export const makeUpdatePreparedStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updatePreparedStatementOperation()),
  );

/** Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only ConfigurationUpdates can be specified. Success means AWS accepted the request. */
export const makeUpdateWorkGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateWorkGroupOperation()),
  );

/** The makeAthenaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAthenaClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(athenaService);
    const bindOperationPages = aws.bindOperationPages(athenaService);
    const getQueryResultsOperationDefinition = getQueryResultsOperation();
    const listApplicationDPUSizesOperationDefinition =
      listApplicationDPUSizesOperation();
    const listCalculationExecutionsOperationDefinition =
      listCalculationExecutionsOperation();
    const listCapacityReservationsOperationDefinition =
      listCapacityReservationsOperation();
    const listDataCatalogsOperationDefinition = listDataCatalogsOperation();
    const listDatabasesOperationDefinition = listDatabasesOperation();
    const listEngineVersionsOperationDefinition = listEngineVersionsOperation();
    const listExecutorsOperationDefinition = listExecutorsOperation();
    const listNamedQueriesOperationDefinition = listNamedQueriesOperation();
    const listPreparedStatementsOperationDefinition =
      listPreparedStatementsOperation();
    const listQueryExecutionsOperationDefinition =
      listQueryExecutionsOperation();
    const listSessionsOperationDefinition = listSessionsOperation();
    const listTableMetadataOperationDefinition = listTableMetadataOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listWorkGroupsOperationDefinition = listWorkGroupsOperation();
    return {
      /** Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use ListNamedQueriesInput to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under UnprocessedNamedQueryId. Named queries differ from executed queries. Use BatchGetQueryExecutionInput to get details about each unique query execution, and ListQueryExecutionsInput to get a list of query execution IDs. */
      batchGetNamedQuery: bindOperation(batchGetNamedQueryOperation()),
      /** Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in UnprocessedPreparedStatementNames. */
      batchGetPreparedStatement: bindOperation(
        batchGetPreparedStatementOperation(),
      ),
      /** Returns the details of a single query execution or a list of up to 50 query executions, which you provide as an array of query execution ID strings. Requires you to have access to the workgroup in which the queries ran. To get a list of query execution IDs, use ListQueryExecutionsInput$WorkGroup. Query executions differ from named (saved) queries. Use BatchGetNamedQueryInput to get details about named queries. */
      batchGetQueryExecution: bindOperation(batchGetQueryExecutionOperation()),
      /** Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. Success means AWS accepted the request. */
      cancelCapacityReservation: bindOperation(
        cancelCapacityReservationOperation(),
      ),
      /** Creates a capacity reservation with the specified name and number of requested data processing units. Success means AWS accepted the request. */
      createCapacityReservation: bindOperation(
        createCapacityReservationOperation(),
      ),
      /** Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account. */
      createDataCatalog: bindOperation(createDataCatalogOperation()),
      /** Creates a named query in the specified workgroup. Requires that you have access to the workgroup. */
      createNamedQuery: bindOperation(createNamedQueryOperation()),
      /** Creates an empty ipynb file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists. */
      createNotebook: bindOperation(createNotebookOperation()),
      /** Creates a prepared statement for use with SQL queries in Athena. Success means AWS accepted the request. */
      createPreparedStatement: bindOperation(
        createPreparedStatementOperation(),
      ),
      /** Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, CreatePresignedNotebookUrl must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see Grant programmatic access. */
      createPresignedNotebookUrl: bindOperation(
        createPresignedNotebookUrlOperation(),
      ),
      /** Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup. Success means AWS accepted the request. */
      createWorkGroup: bindOperation(createWorkGroupOperation()),
      /** Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by GetCapacityReservation, and deleted reservations do not appear in the output of ListCapacityReservations. Success means AWS accepted the request. */
      deleteCapacityReservation: bindOperation(
        deleteCapacityReservationOperation(),
      ),
      /** Deletes a data catalog. */
      deleteDataCatalog: bindOperation(deleteDataCatalogOperation()),
      /** Deletes the named query if you have access to the workgroup in which the query was saved. Success means AWS accepted the request. */
      deleteNamedQuery: bindOperation(deleteNamedQueryOperation()),
      /** Deletes the specified notebook. Success means AWS accepted the request. */
      deleteNotebook: bindOperation(deleteNotebookOperation()),
      /** Deletes the prepared statement with the specified name from the specified workgroup. Success means AWS accepted the request. */
      deletePreparedStatement: bindOperation(
        deletePreparedStatementOperation(),
      ),
      /** Deletes the workgroup with the specified name. The primary workgroup cannot be deleted. Success means AWS accepted the request. */
      deleteWorkGroup: bindOperation(deleteWorkGroupOperation()),
      /** Exports the specified notebook and its metadata. */
      exportNotebook: bindOperation(exportNotebookOperation()),
      /** Describes a previously submitted calculation execution. */
      getCalculationExecution: bindOperation(
        getCalculationExecutionOperation(),
      ),
      /** Retrieves the unencrypted code that was executed for the calculation. */
      getCalculationExecutionCode: bindOperation(
        getCalculationExecutionCodeOperation(),
      ),
      /** Gets the status of a current calculation. */
      getCalculationExecutionStatus: bindOperation(
        getCalculationExecutionStatusOperation(),
      ),
      /** Gets the capacity assignment configuration for a capacity reservation, if one exists. */
      getCapacityAssignmentConfiguration: bindOperation(
        getCapacityAssignmentConfigurationOperation(),
      ),
      /** Returns information about the capacity reservation with the specified name. */
      getCapacityReservation: bindOperation(getCapacityReservationOperation()),
      /** Returns the specified data catalog. */
      getDataCatalog: bindOperation(getDataCatalogOperation()),
      /** Returns a database object for the specified database and data catalog. */
      getDatabase: bindOperation(getDatabaseOperation()),
      /** Returns information about a single query. Requires that you have access to the workgroup in which the query was saved. */
      getNamedQuery: bindOperation(getNamedQueryOperation()),
      /** Retrieves notebook metadata for the specified notebook ID. */
      getNotebookMetadata: bindOperation(getNotebookMetadataOperation()),
      /** Retrieves the prepared statement with the specified name from the specified workgroup. */
      getPreparedStatement: bindOperation(getPreparedStatementOperation()),
      /** Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID. */
      getQueryExecution: bindOperation(getQueryExecutionOperation()),
      /** Streams the results of a single query execution specified by QueryExecutionId from the Athena query results location in Amazon S3. For more information, see Working with query results, recent queries, and output files in the Amazon Athena User Guide. This request does not execute the query but returns results. Use StartQueryExecution to run a query. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
      getQueryResults: bindOperation(getQueryResultsOperationDefinition),
      /** Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Statistics from the Timeline section of the response object are available as soon as QueryExecutionStatus$State is in a SUCCEEDED or FAILED state. The remaining non-timeline statistics in the response (like stage-level input and output row count and data size) are updated asynchronously and may not be available immediately after a query completes or, in some cases, may not be returned. The non-timeline statistics are also not included when a query has row-level filters defined in Lake Formation. */
      getQueryRuntimeStatistics: bindOperation(
        getQueryRuntimeStatisticsOperation(),
      ),
      /** Gets the Live UI/Persistence UI for a session. */
      getResourceDashboard: bindOperation(getResourceDashboardOperation()),
      /** Gets the full details of a previously created session, including the session status and configuration. */
      getSession: bindOperation(getSessionOperation()),
      /** Gets a connection endpoint and authentication token for a given session Id. */
      getSessionEndpoint: bindOperation(getSessionEndpointOperation()),
      /** Gets the current status of a session. */
      getSessionStatus: bindOperation(getSessionStatusOperation()),
      /** Returns table metadata for the specified catalog, database, and table. */
      getTableMetadata: bindOperation(getTableMetadataOperation()),
      /** Returns information about the workgroup with the specified name. */
      getWorkGroup: bindOperation(getWorkGroupOperation()),
      /** Imports a single ipynb file to a Spark enabled workgroup. To import the notebook, the request must specify a value for either Payload or NoteBookS3LocationUri. If neither is specified or both are specified, an InvalidRequestException occurs. The maximum file size that can be imported is 10 megabytes. If an ipynb file with the same name already exists in the workgroup, throws an error. */
      importNotebook: bindOperation(importNotebookOperation()),
      /** Returns the supported DPU sizes for the supported application runtimes (for example, Athena notebook version 1). This call returns one page. Use listApplicationDPUSizesPages to read subsequent pages. */
      listApplicationDPUSizes: bindOperation(
        listApplicationDPUSizesOperationDefinition,
      ),
      /** Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later. This call returns one page. Use listCalculationExecutionsPages to read subsequent pages. */
      listCalculationExecutions: bindOperation(
        listCalculationExecutionsOperationDefinition,
      ),
      /** Lists the capacity reservations for the current account. This call returns one page. Use listCapacityReservationsPages to read subsequent pages. */
      listCapacityReservations: bindOperation(
        listCapacityReservationsOperationDefinition,
      ),
      /** Lists the data catalogs in the current Amazon Web Services account. This call returns one page. Use listDataCatalogsPages to read subsequent pages. */
      listDataCatalogs: bindOperation(listDataCatalogsOperationDefinition),
      /** Lists the databases in the specified data catalog. This call returns one page. Use listDatabasesPages to read subsequent pages. */
      listDatabases: bindOperation(listDatabasesOperationDefinition),
      /** Returns a list of engine versions that are available to choose from, including the Auto option. This call returns one page. Use listEngineVersionsPages to read subsequent pages. */
      listEngineVersions: bindOperation(listEngineVersionsOperationDefinition),
      /** Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state. This call returns one page. Use listExecutorsPages to read subsequent pages. */
      listExecutors: bindOperation(listExecutorsOperationDefinition),
      /** Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup. This call returns one page. Use listNamedQueriesPages to read subsequent pages. */
      listNamedQueries: bindOperation(listNamedQueriesOperationDefinition),
      /** Displays the notebook files for the specified workgroup in paginated format. */
      listNotebookMetadata: bindOperation(listNotebookMetadataOperation()),
      /** Lists, in descending order, the sessions that have been created in a notebook that are in an active state like CREATING, CREATED, IDLE or BUSY. Newer sessions are listed first; older sessions are listed later. */
      listNotebookSessions: bindOperation(listNotebookSessionsOperation()),
      /** Lists the prepared statements in the specified workgroup. This call returns one page. Use listPreparedStatementsPages to read subsequent pages. */
      listPreparedStatements: bindOperation(
        listPreparedStatementsOperationDefinition,
      ),
      /** Provides a list of available query execution IDs for the queries in the specified workgroup. Athena keeps a query history for 45 days. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran. This call returns one page. Use listQueryExecutionsPages to read subsequent pages. */
      listQueryExecutions: bindOperation(
        listQueryExecutionsOperationDefinition,
      ),
      /** Lists the sessions in a workgroup that are in an active state like CREATING, CREATED, IDLE, or BUSY. Newer sessions are listed first; older sessions are listed later. This call returns one page. Use listSessionsPages to read subsequent pages. */
      listSessions: bindOperation(listSessionsOperationDefinition),
      /** Lists the metadata for the tables in the specified data catalog database. This call returns one page. Use listTableMetadataPages to read subsequent pages. */
      listTableMetadata: bindOperation(listTableMetadataOperationDefinition),
      /** Lists the tags associated with an Athena resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Lists available workgroups for the account. This call returns one page. Use listWorkGroupsPages to read subsequent pages. */
      listWorkGroups: bindOperation(listWorkGroupsOperationDefinition),
      /** Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration. Success means AWS accepted the request. */
      putCapacityAssignmentConfiguration: bindOperation(
        putCapacityAssignmentConfigurationOperation(),
      ),
      /** Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request. */
      startCalculationExecution: bindOperation(
        startCalculationExecutionOperation(),
      ),
      /** Runs the SQL query statements contained in the Query. Requires you to have access to the workgroup in which the query ran. Running queries against an external catalog requires GetDataCatalog permission to the catalog. For code samples using the Amazon Web Services SDK for Java, see Examples and Code Samples in the Amazon Athena User Guide. */
      startQueryExecution: bindOperation(startQueryExecutionOperation()),
      /** Creates a session for running calculations within a workgroup. The session is ready when it reaches an IDLE state. */
      startSession: bindOperation(startSessionOperation()),
      /** Requests the cancellation of a calculation. A StopCalculationExecution call on a calculation that is already in a terminal state (for example, STOPPED, FAILED, or COMPLETED) succeeds but has no effect. */
      stopCalculationExecution: bindOperation(
        stopCalculationExecutionOperation(),
      ),
      /** Stops a query execution. Requires you to have access to the workgroup in which the query ran. Success means AWS accepted the request. */
      stopQueryExecution: bindOperation(stopQueryExecutionOperation()),
      /** Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see Tagging Best Practices. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Terminates an active session. A TerminateSession call on a session that is already inactive (for example, in a FAILED, TERMINATED or TERMINATING state) succeeds but has no effect. Calculations running in the session when TerminateSession is called are forcefully stopped, but may display as FAILED instead of STOPPED. */
      terminateSession: bindOperation(terminateSessionOperation()),
      /** Removes one or more tags from an Athena resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the number of requested data processing units for the capacity reservation with the specified name. Success means AWS accepted the request. */
      updateCapacityReservation: bindOperation(
        updateCapacityReservationOperation(),
      ),
      /** Updates the data catalog that has the specified name. Success means AWS accepted the request. */
      updateDataCatalog: bindOperation(updateDataCatalogOperation()),
      /** Updates a NamedQuery object. The database or workgroup cannot be updated. Success means AWS accepted the request. */
      updateNamedQuery: bindOperation(updateNamedQueryOperation()),
      /** Updates the contents of a Spark notebook. Success means AWS accepted the request. */
      updateNotebook: bindOperation(updateNotebookOperation()),
      /** Updates the metadata for a notebook. Success means AWS accepted the request. */
      updateNotebookMetadata: bindOperation(updateNotebookMetadataOperation()),
      /** Updates a prepared statement. Success means AWS accepted the request. */
      updatePreparedStatement: bindOperation(
        updatePreparedStatementOperation(),
      ),
      /** Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only ConfigurationUpdates can be specified. Success means AWS accepted the request. */
      updateWorkGroup: bindOperation(updateWorkGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsPages: bindOperationPages(
        getQueryResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationDPUSizesPages: bindOperationPages(
        listApplicationDPUSizesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCalculationExecutionsPages: bindOperationPages(
        listCalculationExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCapacityReservationsPages: bindOperationPages(
        listCapacityReservationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataCatalogsPages: bindOperationPages(
        listDataCatalogsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatabasesPages: bindOperationPages(listDatabasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngineVersionsPages: bindOperationPages(
        listEngineVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutorsPages: bindOperationPages(listExecutorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNamedQueriesPages: bindOperationPages(
        listNamedQueriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPreparedStatementsPages: bindOperationPages(
        listPreparedStatementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQueryExecutionsPages: bindOperationPages(
        listQueryExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTableMetadataPages: bindOperationPages(
        listTableMetadataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkGroupsPages: bindOperationPages(
        listWorkGroupsOperationDefinition,
      ),
    };
  },
);
