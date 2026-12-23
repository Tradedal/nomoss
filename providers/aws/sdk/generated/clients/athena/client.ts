import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  Empty,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick } from "effect/Struct";
import {
  BatchGetNamedQueryInput,
  BatchGetNamedQueryResponseContent,
  BatchGetPreparedStatementInput,
  BatchGetPreparedStatementResponseContent,
  BatchGetQueryExecutionInput,
  BatchGetQueryExecutionResponseContent,
  CancelCapacityReservationInput,
  CreateCapacityReservationInput,
  CreateDataCatalogInput,
  CreateDataCatalogResponseContent,
  CreateNamedQueryInput,
  CreateNamedQueryResponseContent,
  CreateNotebookInput,
  CreateNotebookResponseContent,
  CreatePreparedStatementInput,
  CreatePresignedNotebookUrlRequest,
  CreatePresignedNotebookUrlResponseContent,
  CreateSystemTableConfigurationInput,
  CreateSystemTableConfigurationResponseContent,
  CreateWorkGroupInput,
  DeleteCapacityReservationInput,
  DeleteDataCatalogInput,
  DeleteDataCatalogResponseContent,
  DeleteNamedQueryInput,
  DeleteNotebookInput,
  DeletePreparedStatementInput,
  DeleteSystemTableConfigurationInput,
  DeleteWorkGroupInput,
  ExportNotebookInput,
  ExportNotebookResponseContent,
  GetCalculationExecutionCodeRequest,
  GetCalculationExecutionCodeResponseContent,
  GetCalculationExecutionRequest,
  GetCalculationExecutionResponseContent,
  GetCalculationExecutionStatusRequest,
  GetCalculationExecutionStatusResponseContent,
  GetCapacityAssignmentConfigurationInput,
  GetCapacityAssignmentConfigurationResponseContent,
  GetCapacityReservationInput,
  GetCapacityReservationResponseContent,
  GetDatabaseInput,
  GetDatabaseResponseContent,
  GetDataCatalogInput,
  GetDataCatalogResponseContent,
  GetNamedQueryInput,
  GetNamedQueryResponseContent,
  GetNotebookMetadataInput,
  GetNotebookMetadataResponseContent,
  GetPreparedStatementInput,
  GetPreparedStatementResponseContent,
  GetQueryExecutionInput,
  GetQueryExecutionResponseContent,
  GetQueryResultStreamInput,
  GetQueryResultStreamOutput,
  GetQueryResultsInput,
  GetQueryResultsResponseContent,
  GetQueryRuntimeStatisticsInput,
  GetQueryRuntimeStatisticsResponseContent,
  GetResourceDashboardRequest,
  GetResourceDashboardResponseContent,
  GetSessionEndpointRequest,
  GetSessionEndpointResponseContent,
  GetSessionRequest,
  GetSessionResponseContent,
  GetSessionStatusRequest,
  GetSessionStatusResponseContent,
  GetSystemTableConfigurationInput,
  GetSystemTableConfigurationResponseContent,
  GetTableMetadataInput,
  GetTableMetadataResponseContent,
  GetWorkGroupInput,
  GetWorkGroupResponseContent,
  ImportNotebookInput,
  ImportNotebookResponseContent,
  InternalServerException,
  InvalidRequestException,
  ListApplicationDPUSizesInput,
  ListApplicationDPUSizesResponseContent,
  ListCalculationExecutionsRequest,
  ListCalculationExecutionsResponseContent,
  ListCapacityReservationsInput,
  ListCapacityReservationsResponseContent,
  ListDatabasesInput,
  ListDatabasesResponseContent,
  ListDataCatalogsInput,
  ListDataCatalogsResponseContent,
  ListEngineVersionsInput,
  ListEngineVersionsResponseContent,
  ListExecutorsRequest,
  ListExecutorsResponseContent,
  ListNamedQueriesInput,
  ListNamedQueriesResponseContent,
  ListNotebookMetadataInput,
  ListNotebookMetadataResponseContent,
  ListNotebookSessionsRequest,
  ListNotebookSessionsResponseContent,
  ListPreparedStatementsInput,
  ListPreparedStatementsResponseContent,
  ListQueryExecutionsInput,
  ListQueryExecutionsResponseContent,
  ListSessionsRequest,
  ListSessionsResponseContent,
  ListSystemTableStatusesInput,
  ListSystemTableStatusesResponseContent,
  ListTableMetadataInput,
  ListTableMetadataResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListWorkGroupsInput,
  ListWorkGroupsResponseContent,
  MetadataException,
  PutCapacityAssignmentConfigurationInput,
  RangeNotSatisfiableException,
  ResourceNotFoundException,
  SessionAlreadyExistsException,
  StartCalculationExecutionRequest,
  StartCalculationExecutionResponseContent,
  StartQueryExecutionInput,
  StartQueryExecutionResponseContent,
  StartSessionRequest,
  StartSessionResponseContent,
  StopCalculationExecutionRequest,
  StopCalculationExecutionResponseContent,
  StopQueryExecutionInput,
  TagResourceInput,
  TerminateSessionRequest,
  TerminateSessionResponseContent,
  TooManyRequestsException,
  UntagResourceInput,
  UpdateCapacityReservationInput,
  UpdateDataCatalogInput,
  UpdateNamedQueryInput,
  UpdateNotebookInput,
  UpdateNotebookMetadataInput,
  UpdatePreparedStatementInput,
  UpdateSystemTableConfigurationInput,
  UpdateSystemTableConfigurationResponseContent,
  UpdateWorkGroupInput,
} from "./schemas.js";

export const athenaService: AwsServiceDefinition = {
  service: "com.amazonaws.athena#AmazonAthena",
  version: "2017-05-18",
  protocol: "restJson1",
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

const athenaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const athenaErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const athenaErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const athenaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const athenaErrorMetadataException = {
  name: "MetadataException",
  retryable: null,
  schema: MetadataException,
};

const athenaErrorRangeNotSatisfiableException = {
  name: "RangeNotSatisfiableException",
  retryable: null,
  schema: RangeNotSatisfiableException,
};

const athenaErrorSessionAlreadyExistsException = {
  name: "SessionAlreadyExistsException",
  retryable: null,
  schema: SessionAlreadyExistsException,
};

const batchGetNamedQueryOperation = () =>
  ({
    name: "BatchGetNamedQuery",
    method: "POST",
    path: "/batch-get-named-queries",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetNamedQueryInput.mapFields(pick(["NamedQueryIds"])),
    },
    input: BatchGetNamedQueryInput,
    output: BatchGetNamedQueryResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const batchGetPreparedStatementOperation = () =>
  ({
    name: "BatchGetPreparedStatement",
    method: "POST",
    path: "/workgroups/:WorkGroup/batch-get-prepared-statements",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetPreparedStatementInput.mapFields(pick(["WorkGroup"])),
      payload: BatchGetPreparedStatementInput.mapFields(
        pick(["PreparedStatementNames"]),
      ),
    },
    input: BatchGetPreparedStatementInput,
    output: BatchGetPreparedStatementResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const batchGetQueryExecutionOperation = () =>
  ({
    name: "BatchGetQueryExecution",
    method: "POST",
    path: "/batch-get-query-executions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetQueryExecutionInput.mapFields(
        pick(["QueryExecutionIds"]),
      ),
    },
    input: BatchGetQueryExecutionInput,
    output: BatchGetQueryExecutionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const cancelCapacityReservationOperation = () =>
  ({
    name: "CancelCapacityReservation",
    method: "POST",
    path: "/capacity-reservations/:Name/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelCapacityReservationInput.mapFields(pick(["Name"])),
    },
    input: CancelCapacityReservationInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const createCapacityReservationOperation = () =>
  ({
    name: "CreateCapacityReservation",
    method: "POST",
    path: "/capacity-reservations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateCapacityReservationInput.mapFields(
        pick(["TargetDpus", "Tags", "Name"]),
      ),
    },
    input: CreateCapacityReservationInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const createDataCatalogOperation = () =>
  ({
    name: "CreateDataCatalog",
    method: "POST",
    path: "/data-catalogs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDataCatalogInput.mapFields(
        pick(["Type", "Description", "Parameters", "Tags", "Name"]),
      ),
    },
    input: CreateDataCatalogInput,
    output: CreateDataCatalogResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const createNamedQueryOperation = () =>
  ({
    name: "CreateNamedQuery",
    method: "POST",
    path: "/named-queries",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateNamedQueryInput.mapFields(
        pick([
          "ClientRequestToken",
          "WorkGroup",
          "Description",
          "QueryString",
          "Database",
          "Name",
        ]),
      ),
    },
    input: CreateNamedQueryInput,
    output: CreateNamedQueryResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const createNotebookOperation = () =>
  ({
    name: "CreateNotebook",
    method: "POST",
    path: "/workgroups/:WorkGroup/notebooks",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateNotebookInput.mapFields(pick(["WorkGroup"])),
      payload: CreateNotebookInput.mapFields(
        pick(["ClientRequestToken", "Name"]),
      ),
    },
    input: CreateNotebookInput,
    output: CreateNotebookResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const createPreparedStatementOperation = () =>
  ({
    name: "CreatePreparedStatement",
    method: "POST",
    path: "/workgroups/:WorkGroup/prepared-statements",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePreparedStatementInput.mapFields(pick(["WorkGroup"])),
      payload: CreatePreparedStatementInput.mapFields(
        pick(["StatementName", "Description", "QueryStatement"]),
      ),
    },
    input: CreatePreparedStatementInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const createPresignedNotebookUrlOperation = () =>
  ({
    name: "CreatePresignedNotebookUrl",
    method: "POST",
    path: "/sessions/:SessionId/presigned-notebook-url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePresignedNotebookUrlRequest.mapFields(pick(["SessionId"])),
    },
    input: CreatePresignedNotebookUrlRequest,
    output: CreatePresignedNotebookUrlResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const createSystemTableConfigurationOperation = () =>
  ({
    name: "CreateSystemTableConfiguration",
    method: "POST",
    path: "/system-tables/configurations",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSystemTableConfigurationInput.mapFields(
        pick(["ClientRequestToken", "TableName", "KmsKeyArn", "Tags"]),
      ),
    },
    input: CreateSystemTableConfigurationInput,
    output: CreateSystemTableConfigurationResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const createWorkGroupOperation = () =>
  ({
    name: "CreateWorkGroup",
    method: "POST",
    path: "/workgroups",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWorkGroupInput.mapFields(
        pick(["Description", "Configuration", "Tags", "Name"]),
      ),
    },
    input: CreateWorkGroupInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const deleteCapacityReservationOperation = () =>
  ({
    name: "DeleteCapacityReservation",
    method: "DELETE",
    path: "/capacity-reservations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteCapacityReservationInput.mapFields(pick(["Name"])),
    },
    input: DeleteCapacityReservationInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const deleteDataCatalogOperation = () =>
  ({
    name: "DeleteDataCatalog",
    method: "DELETE",
    path: "/data-catalogs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDataCatalogInput.mapFields(pick(["Name"])),
      query: DeleteDataCatalogInput.mapFields(pick(["DeleteCatalogOnly"])),
    },
    input: DeleteDataCatalogInput,
    output: DeleteDataCatalogResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const deleteNamedQueryOperation = () =>
  ({
    name: "DeleteNamedQuery",
    method: "DELETE",
    path: "/named-queries/:NamedQueryId",
    idempotencyTokens: ["NamedQueryId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNamedQueryInput.mapFields(pick(["NamedQueryId"])),
    },
    input: DeleteNamedQueryInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const deleteNotebookOperation = () =>
  ({
    name: "DeleteNotebook",
    method: "DELETE",
    path: "/notebooks/:NotebookId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNotebookInput.mapFields(pick(["NotebookId"])),
    },
    input: DeleteNotebookInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const deletePreparedStatementOperation = () =>
  ({
    name: "DeletePreparedStatement",
    method: "DELETE",
    path: "/workgroups/:WorkGroup/prepared-statements/:StatementName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePreparedStatementInput.mapFields(
        pick(["StatementName", "WorkGroup"]),
      ),
    },
    input: DeletePreparedStatementInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const deleteSystemTableConfigurationOperation = () =>
  ({
    name: "DeleteSystemTableConfiguration",
    method: "DELETE",
    path: "/system-tables/configurations/:TableName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSystemTableConfigurationInput.mapFields(
        pick(["TableName"]),
      ),
    },
    input: DeleteSystemTableConfigurationInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteWorkGroupOperation = () =>
  ({
    name: "DeleteWorkGroup",
    method: "DELETE",
    path: "/workgroups/:WorkGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkGroupInput.mapFields(pick(["WorkGroup"])),
      query: DeleteWorkGroupInput.mapFields(pick(["RecursiveDeleteOption"])),
    },
    input: DeleteWorkGroupInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const exportNotebookOperation = () =>
  ({
    name: "ExportNotebook",
    method: "GET",
    path: "/notebooks/:NotebookId/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ExportNotebookInput.mapFields(pick(["NotebookId"])),
    },
    input: ExportNotebookInput,
    output: ExportNotebookResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const getCalculationExecutionOperation = () =>
  ({
    name: "GetCalculationExecution",
    method: "GET",
    path: "/calculations/:CalculationExecutionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCalculationExecutionRequest.mapFields(
        pick(["CalculationExecutionId"]),
      ),
    },
    input: GetCalculationExecutionRequest,
    output: GetCalculationExecutionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getCalculationExecutionCodeOperation = () =>
  ({
    name: "GetCalculationExecutionCode",
    method: "GET",
    path: "/calculations/:CalculationExecutionId/code",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCalculationExecutionCodeRequest.mapFields(
        pick(["CalculationExecutionId"]),
      ),
    },
    input: GetCalculationExecutionCodeRequest,
    output: GetCalculationExecutionCodeResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getCalculationExecutionStatusOperation = () =>
  ({
    name: "GetCalculationExecutionStatus",
    method: "GET",
    path: "/calculations/:CalculationExecutionId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCalculationExecutionStatusRequest.mapFields(
        pick(["CalculationExecutionId"]),
      ),
    },
    input: GetCalculationExecutionStatusRequest,
    output: GetCalculationExecutionStatusResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getCapacityAssignmentConfigurationOperation = () =>
  ({
    name: "GetCapacityAssignmentConfiguration",
    method: "GET",
    path: "/capacity-reservations/:CapacityReservationName/assignment-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCapacityAssignmentConfigurationInput.mapFields(
        pick(["CapacityReservationName"]),
      ),
    },
    input: GetCapacityAssignmentConfigurationInput,
    output: GetCapacityAssignmentConfigurationResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const getCapacityReservationOperation = () =>
  ({
    name: "GetCapacityReservation",
    method: "GET",
    path: "/capacity-reservations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCapacityReservationInput.mapFields(pick(["Name"])),
    },
    input: GetCapacityReservationInput,
    output: GetCapacityReservationResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const getDataCatalogOperation = () =>
  ({
    name: "GetDataCatalog",
    method: "GET",
    path: "/data-catalogs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDataCatalogInput.mapFields(pick(["Name"])),
      query: GetDataCatalogInput.mapFields(pick(["WorkGroup"])),
    },
    input: GetDataCatalogInput,
    output: GetDataCatalogResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const getDatabaseOperation = () =>
  ({
    name: "GetDatabase",
    method: "GET",
    path: "/data-catalogs/:CatalogName/databases/:DatabaseName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDatabaseInput.mapFields(pick(["DatabaseName", "CatalogName"])),
      query: GetDatabaseInput.mapFields(pick(["WorkGroup"])),
    },
    input: GetDatabaseInput,
    output: GetDatabaseResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
    ],
  }) as const;

const getNamedQueryOperation = () =>
  ({
    name: "GetNamedQuery",
    method: "GET",
    path: "/named-queries/:NamedQueryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetNamedQueryInput.mapFields(pick(["NamedQueryId"])),
    },
    input: GetNamedQueryInput,
    output: GetNamedQueryResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const getNotebookMetadataOperation = () =>
  ({
    name: "GetNotebookMetadata",
    method: "GET",
    path: "/notebooks/:NotebookId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetNotebookMetadataInput.mapFields(pick(["NotebookId"])),
    },
    input: GetNotebookMetadataInput,
    output: GetNotebookMetadataResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const getPreparedStatementOperation = () =>
  ({
    name: "GetPreparedStatement",
    method: "GET",
    path: "/workgroups/:WorkGroup/prepared-statements/:StatementName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPreparedStatementInput.mapFields(
        pick(["StatementName", "WorkGroup"]),
      ),
    },
    input: GetPreparedStatementInput,
    output: GetPreparedStatementResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getQueryExecutionOperation = () =>
  ({
    name: "GetQueryExecution",
    method: "GET",
    path: "/query-executions/:QueryExecutionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryExecutionInput.mapFields(pick(["QueryExecutionId"])),
    },
    input: GetQueryExecutionInput,
    output: GetQueryExecutionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const getQueryResultStreamOperation = () =>
  ({
    name: "GetQueryResultStream",
    method: "GET",
    path: "/query-executions/:QueryExecutionId/result-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryResultStreamInput.mapFields(pick(["QueryExecutionId"])),
      headers: GetQueryResultStreamInput.mapFields(pick(["Range"])),
    },
    input: GetQueryResultStreamInput,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      toCodecStringTree(
        GetQueryResultStreamOutput.mapFields(
          pick(["ContentType", "ContentRange", "AcceptRanges"]),
        ).pipe(
          encodeKeys({
            ContentType: "content-type",
            ContentRange: "content-range",
            AcceptRanges: "accept-ranges",
          }),
        ),
      ),
    ),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorRangeNotSatisfiableException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const getQueryResultsOperation = () =>
  ({
    name: "GetQueryResults",
    method: "GET",
    path: "/query-executions/:QueryExecutionId/results",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryResultsInput.mapFields(pick(["QueryExecutionId"])),
      query: GetQueryResultsInput.mapFields(
        pick(["NextToken", "QueryResultType", "MaxResults"]),
      ),
    },
    input: GetQueryResultsInput,
    output: GetQueryResultsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const getQueryRuntimeStatisticsOperation = () =>
  ({
    name: "GetQueryRuntimeStatistics",
    method: "GET",
    path: "/query-executions/:QueryExecutionId/runtime-statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryRuntimeStatisticsInput.mapFields(
        pick(["QueryExecutionId"]),
      ),
    },
    input: GetQueryRuntimeStatisticsInput,
    output: GetQueryRuntimeStatisticsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const getResourceDashboardOperation = () =>
  ({
    name: "GetResourceDashboard",
    method: "GET",
    path: "/resource-dashboard/:ResourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetResourceDashboardRequest.mapFields(pick(["ResourceARN"])),
    },
    input: GetResourceDashboardRequest,
    output: GetResourceDashboardResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/sessions/:SessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSessionRequest.mapFields(pick(["SessionId"])),
    },
    input: GetSessionRequest,
    output: GetSessionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getSessionEndpointOperation = () =>
  ({
    name: "GetSessionEndpoint",
    method: "GET",
    path: "/sessions/:SessionId/endpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSessionEndpointRequest.mapFields(pick(["SessionId"])),
    },
    input: GetSessionEndpointRequest,
    output: GetSessionEndpointResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getSessionStatusOperation = () =>
  ({
    name: "GetSessionStatus",
    method: "GET",
    path: "/sessions/:SessionId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSessionStatusRequest.mapFields(pick(["SessionId"])),
    },
    input: GetSessionStatusRequest,
    output: GetSessionStatusResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const getSystemTableConfigurationOperation = () =>
  ({
    name: "GetSystemTableConfiguration",
    method: "GET",
    path: "/system-tables/configurations/:TableName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSystemTableConfigurationInput.mapFields(pick(["TableName"])),
    },
    input: GetSystemTableConfigurationInput,
    output: GetSystemTableConfigurationResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const getTableMetadataOperation = () =>
  ({
    name: "GetTableMetadata",
    method: "GET",
    path: "/data-catalogs/:CatalogName/databases/:DatabaseName/tables/:TableName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTableMetadataInput.mapFields(
        pick(["TableName", "DatabaseName", "CatalogName"]),
      ),
      query: GetTableMetadataInput.mapFields(pick(["WorkGroup"])),
    },
    input: GetTableMetadataInput,
    output: GetTableMetadataResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
    ],
  }) as const;

const getWorkGroupOperation = () =>
  ({
    name: "GetWorkGroup",
    method: "GET",
    path: "/workgroups/:WorkGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetWorkGroupInput.mapFields(pick(["WorkGroup"])),
    },
    input: GetWorkGroupInput,
    output: GetWorkGroupResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const importNotebookOperation = () =>
  ({
    name: "ImportNotebook",
    method: "POST",
    path: "/workgroups/:WorkGroup/notebooks/import",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ImportNotebookInput.mapFields(pick(["WorkGroup"])),
      payload: ImportNotebookInput.mapFields(
        pick([
          "ClientRequestToken",
          "Type",
          "NotebookS3LocationUri",
          "Payload",
          "Name",
        ]),
      ),
    },
    input: ImportNotebookInput,
    output: ImportNotebookResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const listApplicationDPUSizesOperation = () =>
  ({
    name: "ListApplicationDPUSizes",
    method: "GET",
    path: "/application-dpu-sizes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListApplicationDPUSizesInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListApplicationDPUSizesInput,
    output: ListApplicationDPUSizesResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const listCalculationExecutionsOperation = () =>
  ({
    name: "ListCalculationExecutions",
    method: "GET",
    path: "/sessions/:SessionId/calculations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCalculationExecutionsRequest.mapFields(pick(["SessionId"])),
      query: ListCalculationExecutionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StateFilter"]),
      ),
    },
    input: ListCalculationExecutionsRequest,
    output: ListCalculationExecutionsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const listCapacityReservationsOperation = () =>
  ({
    name: "ListCapacityReservations",
    method: "GET",
    path: "/capacity-reservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListCapacityReservationsInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListCapacityReservationsInput,
    output: ListCapacityReservationsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const listDataCatalogsOperation = () =>
  ({
    name: "ListDataCatalogs",
    method: "GET",
    path: "/data-catalogs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListDataCatalogsInput.mapFields(
        pick(["WorkGroup", "NextToken", "MaxResults"]),
      ),
    },
    input: ListDataCatalogsInput,
    output: ListDataCatalogsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const listDatabasesOperation = () =>
  ({
    name: "ListDatabases",
    method: "GET",
    path: "/data-catalogs/:CatalogName/databases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDatabasesInput.mapFields(pick(["CatalogName"])),
      query: ListDatabasesInput.mapFields(
        pick(["WorkGroup", "NextToken", "MaxResults", "AttributesToGet"]),
      ),
    },
    input: ListDatabasesInput,
    output: ListDatabasesResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
    ],
  }) as const;

const listEngineVersionsOperation = () =>
  ({
    name: "ListEngineVersions",
    method: "GET",
    path: "/engine-versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListEngineVersionsInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListEngineVersionsInput,
    output: ListEngineVersionsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const listExecutorsOperation = () =>
  ({
    name: "ListExecutors",
    method: "GET",
    path: "/sessions/:SessionId/executors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListExecutorsRequest.mapFields(pick(["SessionId"])),
      query: ListExecutorsRequest.mapFields(
        pick(["ExecutorStateFilter", "NextToken", "MaxResults"]),
      ),
    },
    input: ListExecutorsRequest,
    output: ListExecutorsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const listNamedQueriesOperation = () =>
  ({
    name: "ListNamedQueries",
    method: "GET",
    path: "/named-queries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListNamedQueriesInput.mapFields(
        pick(["WorkGroup", "NextToken", "MaxResults"]),
      ),
    },
    input: ListNamedQueriesInput,
    output: ListNamedQueriesResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const listNotebookMetadataOperation = () =>
  ({
    name: "ListNotebookMetadata",
    method: "POST",
    path: "/workgroups/:WorkGroup/notebooks/list",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNotebookMetadataInput.mapFields(pick(["WorkGroup"])),
      payload: ListNotebookMetadataInput.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: ListNotebookMetadataInput,
    output: ListNotebookMetadataResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const listNotebookSessionsOperation = () =>
  ({
    name: "ListNotebookSessions",
    method: "GET",
    path: "/notebooks/:NotebookId/sessions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNotebookSessionsRequest.mapFields(pick(["NotebookId"])),
      query: ListNotebookSessionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListNotebookSessionsRequest,
    output: ListNotebookSessionsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const listPreparedStatementsOperation = () =>
  ({
    name: "ListPreparedStatements",
    method: "GET",
    path: "/workgroups/:WorkGroup/prepared-statements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPreparedStatementsInput.mapFields(pick(["WorkGroup"])),
      query: ListPreparedStatementsInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListPreparedStatementsInput,
    output: ListPreparedStatementsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const listQueryExecutionsOperation = () =>
  ({
    name: "ListQueryExecutions",
    method: "GET",
    path: "/query-executions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListQueryExecutionsInput.mapFields(
        pick(["WorkGroup", "NextToken", "MaxResults"]),
      ),
    },
    input: ListQueryExecutionsInput,
    output: ListQueryExecutionsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "GET",
    path: "/workgroups/:WorkGroup/sessions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSessionsRequest.mapFields(pick(["WorkGroup"])),
      query: ListSessionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StateFilter"]),
      ),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const listSystemTableStatusesOperation = () =>
  ({
    name: "ListSystemTableStatuses",
    method: "GET",
    path: "/system-tables/statuses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSystemTableStatusesInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListSystemTableStatusesInput,
    output: ListSystemTableStatusesResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const listTableMetadataOperation = () =>
  ({
    name: "ListTableMetadata",
    method: "GET",
    path: "/data-catalogs/:CatalogName/databases/:DatabaseName/tables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTableMetadataInput.mapFields(
        pick(["DatabaseName", "CatalogName"]),
      ),
      query: ListTableMetadataInput.mapFields(
        pick([
          "WorkGroup",
          "NextToken",
          "Expression",
          "MaxResults",
          "AttributesToGet",
        ]),
      ),
    },
    input: ListTableMetadataInput,
    output: ListTableMetadataResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorMetadataException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceARN",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["ResourceARN"])),
      query: ListTagsForResourceInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const listWorkGroupsOperation = () =>
  ({
    name: "ListWorkGroups",
    method: "GET",
    path: "/workgroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListWorkGroupsInput.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListWorkGroupsInput,
    output: ListWorkGroupsResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const putCapacityAssignmentConfigurationOperation = () =>
  ({
    name: "PutCapacityAssignmentConfiguration",
    method: "PUT",
    path: "/capacity-reservations/:CapacityReservationName/assignment-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutCapacityAssignmentConfigurationInput.mapFields(
        pick(["CapacityReservationName"]),
      ),
      payload: PutCapacityAssignmentConfigurationInput.mapFields(
        pick(["CapacityAssignments"]),
      ),
    },
    input: PutCapacityAssignmentConfigurationInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const startCalculationExecutionOperation = () =>
  ({
    name: "StartCalculationExecution",
    method: "POST",
    path: "/sessions/:SessionId/calculations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartCalculationExecutionRequest.mapFields(pick(["SessionId"])),
      payload: StartCalculationExecutionRequest.mapFields(
        pick([
          "ClientRequestToken",
          "Description",
          "CodeBlock",
          "CalculationConfiguration",
        ]),
      ),
    },
    input: StartCalculationExecutionRequest,
    output: StartCalculationExecutionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const startQueryExecutionOperation = () =>
  ({
    name: "StartQueryExecution",
    method: "POST",
    path: "/query-executions",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartQueryExecutionInput.mapFields(
        pick([
          "ClientRequestToken",
          "WorkGroup",
          "EngineVersion",
          "ResultConfiguration",
          "QueryExecutionContext",
          "QueryString",
          "EngineConfiguration",
          "ExecutionParameters",
          "ResultReuseConfiguration",
        ]),
      ),
    },
    input: StartQueryExecutionInput,
    output: StartQueryExecutionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/workgroups/:WorkGroup/sessions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartSessionRequest.mapFields(pick(["WorkGroup"])),
      payload: StartSessionRequest.mapFields(
        pick([
          "SessionIdleTimeoutInMinutes",
          "ClientRequestToken",
          "Description",
          "EngineConfiguration",
          "MonitoringConfiguration",
          "NotebookVersion",
          "ExecutionRole",
          "Tags",
          "CopyWorkGroupTags",
        ]),
      ),
    },
    input: StartSessionRequest,
    output: StartSessionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorSessionAlreadyExistsException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const stopCalculationExecutionOperation = () =>
  ({
    name: "StopCalculationExecution",
    method: "POST",
    path: "/calculations/:CalculationExecutionId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopCalculationExecutionRequest.mapFields(
        pick(["CalculationExecutionId"]),
      ),
    },
    input: StopCalculationExecutionRequest,
    output: StopCalculationExecutionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const stopQueryExecutionOperation = () =>
  ({
    name: "StopQueryExecution",
    method: "POST",
    path: "/query-executions/:QueryExecutionId/stop",
    idempotencyTokens: ["QueryExecutionId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopQueryExecutionInput.mapFields(pick(["QueryExecutionId"])),
    },
    input: StopQueryExecutionInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["ResourceARN"])),
      payload: TagResourceInput.mapFields(pick(["Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const terminateSessionOperation = () =>
  ({
    name: "TerminateSession",
    method: "POST",
    path: "/sessions/:SessionId/terminate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TerminateSessionRequest.mapFields(pick(["SessionId"])),
    },
    input: TerminateSessionRequest,
    output: TerminateSessionResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["ResourceARN"])),
      query: UntagResourceInput.mapFields(pick(["TagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const updateCapacityReservationOperation = () =>
  ({
    name: "UpdateCapacityReservation",
    method: "PATCH",
    path: "/capacity-reservations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCapacityReservationInput.mapFields(pick(["Name"])),
      payload: UpdateCapacityReservationInput.mapFields(pick(["TargetDpus"])),
    },
    input: UpdateCapacityReservationInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const updateDataCatalogOperation = () =>
  ({
    name: "UpdateDataCatalog",
    method: "PATCH",
    path: "/data-catalogs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDataCatalogInput.mapFields(pick(["Name"])),
      payload: UpdateDataCatalogInput.mapFields(
        pick(["Type", "Description", "Parameters"]),
      ),
    },
    input: UpdateDataCatalogInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const updateNamedQueryOperation = () =>
  ({
    name: "UpdateNamedQuery",
    method: "PATCH",
    path: "/named-queries/:NamedQueryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNamedQueryInput.mapFields(pick(["NamedQueryId"])),
      payload: UpdateNamedQueryInput.mapFields(
        pick(["Description", "QueryString", "Name"]),
      ),
    },
    input: UpdateNamedQueryInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

const updateNotebookOperation = () =>
  ({
    name: "UpdateNotebook",
    method: "PATCH",
    path: "/notebooks/:NotebookId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNotebookInput.mapFields(pick(["NotebookId"])),
      payload: UpdateNotebookInput.mapFields(
        pick(["ClientRequestToken", "Type", "Payload", "SessionId"]),
      ),
    },
    input: UpdateNotebookInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const updateNotebookMetadataOperation = () =>
  ({
    name: "UpdateNotebookMetadata",
    method: "PATCH",
    path: "/notebooks/:NotebookId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNotebookMetadataInput.mapFields(pick(["NotebookId"])),
      payload: UpdateNotebookMetadataInput.mapFields(
        pick(["ClientRequestToken", "Name"]),
      ),
    },
    input: UpdateNotebookMetadataInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const updatePreparedStatementOperation = () =>
  ({
    name: "UpdatePreparedStatement",
    method: "PATCH",
    path: "/workgroups/:WorkGroup/prepared-statements/:StatementName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePreparedStatementInput.mapFields(
        pick(["StatementName", "WorkGroup"]),
      ),
      payload: UpdatePreparedStatementInput.mapFields(
        pick(["Description", "QueryStatement"]),
      ),
    },
    input: UpdatePreparedStatementInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
    ],
  }) as const;

const updateSystemTableConfigurationOperation = () =>
  ({
    name: "UpdateSystemTableConfiguration",
    method: "PATCH",
    path: "/system-tables/configurations/:TableName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSystemTableConfigurationInput.mapFields(
        pick(["TableName"]),
      ),
      payload: UpdateSystemTableConfigurationInput.mapFields(
        pick(["KmsKeyArn"]),
      ),
    },
    input: UpdateSystemTableConfigurationInput,
    output: UpdateSystemTableConfigurationResponseContent,
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
      athenaErrorResourceNotFoundException,
      athenaErrorTooManyRequestsException,
    ],
  }) as const;

const updateWorkGroupOperation = () =>
  ({
    name: "UpdateWorkGroup",
    method: "PATCH",
    path: "/workgroups/:WorkGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkGroupInput.mapFields(pick(["WorkGroup"])),
      payload: UpdateWorkGroupInput.mapFields(
        pick(["Description", "ConfigurationUpdates", "State"]),
      ),
    },
    input: UpdateWorkGroupInput,
    output: Empty(200),
    errors: [
      athenaErrorInternalServerException,
      athenaErrorInvalidRequestException,
    ],
  }) as const;

/** Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use ListNamedQueriesInput to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under UnprocessedNamedQueryId. Named queries differ from executed queries. Use BatchGetQueryExecutionInput to get details about each unique query execution, and ListQueryExecutionsInput to get a list of query execution IDs. */
export const makeBatchGetNamedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(batchGetNamedQueryOperation()),
  );

/** Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in UnprocessedPreparedStatementNames. */
export const makeBatchGetPreparedStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(batchGetPreparedStatementOperation()),
  );

/** Returns the details of a single query execution or a list of up to 50 query executions, which you provide as an array of query execution ID strings. Requires you to have access to the workgroup in which the queries ran. To get a list of query execution IDs, use ListQueryExecutionsInput$WorkGroup. Query executions differ from named (saved) queries. Use BatchGetNamedQueryInput to get details about named queries. */
export const makeBatchGetQueryExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(batchGetQueryExecutionOperation()),
  );

/** Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. Success means AWS accepted the request. */
export const makeCancelCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(cancelCapacityReservationOperation()),
  );

/** Creates a capacity reservation with the specified name and number of requested data processing units. Success means AWS accepted the request. */
export const makeCreateCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createCapacityReservationOperation()),
  );

/** Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account. */
export const makeCreateDataCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createDataCatalogOperation()),
  );

/** Creates a named query in the specified workgroup. Requires that you have access to the workgroup. */
export const makeCreateNamedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createNamedQueryOperation()),
  );

/** Creates an empty ipynb file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists. */
export const makeCreateNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createNotebookOperation()),
  );

/** Creates a prepared statement for use with SQL queries in Athena. Success means AWS accepted the request. */
export const makeCreatePreparedStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createPreparedStatementOperation()),
  );

/** Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, CreatePresignedNotebookUrl must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see Grant programmatic access. */
export const makeCreatePresignedNotebookUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createPresignedNotebookUrlOperation()),
  );

/** Enables system tables for the current account. System tables are enabled or disabled for the entire account: creating this configuration enables them. If a configuration already exists, use UpdateSystemTableConfiguration to update it. */
export const makeCreateSystemTableConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createSystemTableConfigurationOperation()),
  );

/** Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup. Success means AWS accepted the request. */
export const makeCreateWorkGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(createWorkGroupOperation()),
  );

/** Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by GetCapacityReservation, and deleted reservations do not appear in the output of ListCapacityReservations. Success means AWS accepted the request. */
export const makeDeleteCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteCapacityReservationOperation()),
  );

/** Deletes a data catalog. */
export const makeDeleteDataCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteDataCatalogOperation()),
  );

/** Deletes the named query if you have access to the workgroup in which the query was saved. Success means AWS accepted the request. */
export const makeDeleteNamedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteNamedQueryOperation()),
  );

/** Deletes the specified notebook. Success means AWS accepted the request. */
export const makeDeleteNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteNotebookOperation()),
  );

/** Deletes the prepared statement with the specified name from the specified workgroup. Success means AWS accepted the request. */
export const makeDeletePreparedStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deletePreparedStatementOperation()),
  );

/** Disables system tables for the current account by deleting the account-level configuration. If the configuration doesn't exist, the operation succeeds without making any changes. The system table and previously published data are left intact. Success means AWS accepted the request. */
export const makeDeleteSystemTableConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteSystemTableConfigurationOperation()),
  );

/** Deletes the workgroup with the specified name. The primary workgroup cannot be deleted. Success means AWS accepted the request. */
export const makeDeleteWorkGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(deleteWorkGroupOperation()),
  );

/** Exports the specified notebook and its metadata. */
export const makeExportNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(exportNotebookOperation()),
  );

/** Describes a previously submitted calculation execution. */
export const makeGetCalculationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCalculationExecutionOperation()),
  );

/** Retrieves the unencrypted code that was executed for the calculation. */
export const makeGetCalculationExecutionCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCalculationExecutionCodeOperation()),
  );

/** Gets the status of a current calculation. */
export const makeGetCalculationExecutionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCalculationExecutionStatusOperation()),
  );

/** Gets the capacity assignment configuration for a capacity reservation, if one exists. */
export const makeGetCapacityAssignmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(
      getCapacityAssignmentConfigurationOperation(),
    ),
  );

/** Returns information about the capacity reservation with the specified name. */
export const makeGetCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getCapacityReservationOperation()),
  );

/** Returns the specified data catalog. */
export const makeGetDataCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getDataCatalogOperation()),
  );

/** Returns a database object for the specified database and data catalog. */
export const makeGetDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getDatabaseOperation()),
  );

/** Returns information about a single query. Requires that you have access to the workgroup in which the query was saved. */
export const makeGetNamedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getNamedQueryOperation()),
  );

/** Retrieves notebook metadata for the specified notebook ID. */
export const makeGetNotebookMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getNotebookMetadataOperation()),
  );

/** Retrieves the prepared statement with the specified name from the specified workgroup. */
export const makeGetPreparedStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getPreparedStatementOperation()),
  );

/** Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID. */
export const makeGetQueryExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getQueryExecutionOperation()),
  );

/** Returns query results as a raw binary stream for a single query execution specified by QueryExecutionId. Streams the raw result data in Apache Arrow Inter-Process Communication (IPC) Stream format without transformation. Use StartQueryExecution to run a query. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetQueryResultStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindStreamingOperation(athenaService)(
        getQueryResultStreamOperation(),
      ),
      map((response) => assign(response.headers, { Body: response.body })),
    ),
  );

/** Streams the results of a single query execution specified by QueryExecutionId from the Athena query results location in Amazon S3. For more information, see Working with query results, recent queries, and output files in the Amazon Athena User Guide. This request does not execute the query but returns results. Use StartQueryExecution to run a query. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
export const makeGetQueryResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getQueryResultsOperation()),
  );

/** Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Statistics from the Timeline section of the response object are available as soon as QueryExecutionStatus$State is in a SUCCEEDED or FAILED state. The remaining non-timeline statistics in the response (like stage-level input and output row count and data size) are updated asynchronously and may not be available immediately after a query completes or, in some cases, may not be returned. The non-timeline statistics are also not included when a query has row-level filters defined in Lake Formation. */
export const makeGetQueryRuntimeStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getQueryRuntimeStatisticsOperation()),
  );

/** Gets the Live UI/Persistence UI for a session. */
export const makeGetResourceDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getResourceDashboardOperation()),
  );

/** Gets the full details of a previously created session, including the session status and configuration. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSessionOperation()),
  );

/** Gets a connection endpoint and authentication token for a given session Id. */
export const makeGetSessionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSessionEndpointOperation()),
  );

/** Gets the current status of a session. */
export const makeGetSessionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSessionStatusOperation()),
  );

/** Returns the account-level system tables configuration. Fails with a ResourceNotFoundException if system tables are not enabled for the account. */
export const makeGetSystemTableConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getSystemTableConfigurationOperation()),
  );

/** Returns table metadata for the specified catalog, database, and table. */
export const makeGetTableMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getTableMetadataOperation()),
  );

/** Returns information about the workgroup with the specified name. */
export const makeGetWorkGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(getWorkGroupOperation()),
  );

/** Imports a single ipynb file to a Spark enabled workgroup. To import the notebook, the request must specify a value for either Payload or NoteBookS3LocationUri. If neither is specified or both are specified, an InvalidRequestException occurs. The maximum file size that can be imported is 10 megabytes. If an ipynb file with the same name already exists in the workgroup, throws an error. */
export const makeImportNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(importNotebookOperation()),
  );

/** Returns the supported DPU sizes for the supported application runtimes (for example, Athena notebook version 1). This call returns one page. Use listApplicationDPUSizesPages to read subsequent pages. */
export const makeListApplicationDPUSizes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listApplicationDPUSizesOperation()),
  );

/** Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later. This call returns one page. Use listCalculationExecutionsPages to read subsequent pages. */
export const makeListCalculationExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listCalculationExecutionsOperation()),
  );

/** Lists the capacity reservations for the current account. This call returns one page. Use listCapacityReservationsPages to read subsequent pages. */
export const makeListCapacityReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listCapacityReservationsOperation()),
  );

/** Lists the data catalogs in the current Amazon Web Services account. This call returns one page. Use listDataCatalogsPages to read subsequent pages. */
export const makeListDataCatalogs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listDataCatalogsOperation()),
  );

/** Lists the databases in the specified data catalog. This call returns one page. Use listDatabasesPages to read subsequent pages. */
export const makeListDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listDatabasesOperation()),
  );

/** Returns a list of engine versions that are available to choose from, including the Auto option. This call returns one page. Use listEngineVersionsPages to read subsequent pages. */
export const makeListEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listEngineVersionsOperation()),
  );

/** Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state. This call returns one page. Use listExecutorsPages to read subsequent pages. */
export const makeListExecutors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listExecutorsOperation()),
  );

/** Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup. This call returns one page. Use listNamedQueriesPages to read subsequent pages. */
export const makeListNamedQueries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listNamedQueriesOperation()),
  );

/** Displays the notebook files for the specified workgroup in paginated format. */
export const makeListNotebookMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listNotebookMetadataOperation()),
  );

/** Lists, in descending order, the sessions that have been created in a notebook that are in an active state like CREATING, CREATED, IDLE or BUSY. Newer sessions are listed first; older sessions are listed later. */
export const makeListNotebookSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listNotebookSessionsOperation()),
  );

/** Lists the prepared statements in the specified workgroup. This call returns one page. Use listPreparedStatementsPages to read subsequent pages. */
export const makeListPreparedStatements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listPreparedStatementsOperation()),
  );

/** Provides a list of available query execution IDs for the queries in the specified workgroup. Athena keeps a query history for 45 days. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran. This call returns one page. Use listQueryExecutionsPages to read subsequent pages. */
export const makeListQueryExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listQueryExecutionsOperation()),
  );

/** Lists the sessions in a workgroup that are in an active state like CREATING, CREATED, IDLE, or BUSY. Newer sessions are listed first; older sessions are listed later. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listSessionsOperation()),
  );

/** Lists the system tables that the account-level configuration activates, along with whether each is currently enabled. Because system tables are enabled at the account level, every entry reflects the same account-wide state. This call returns one page. Use listSystemTableStatusesPages to read subsequent pages. */
export const makeListSystemTableStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listSystemTableStatusesOperation()),
  );

/** Lists the metadata for the tables in the specified data catalog database. This call returns one page. Use listTableMetadataPages to read subsequent pages. */
export const makeListTableMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listTableMetadataOperation()),
  );

/** Lists the tags associated with an Athena resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listTagsForResourceOperation()),
  );

/** Lists available workgroups for the account. This call returns one page. Use listWorkGroupsPages to read subsequent pages. */
export const makeListWorkGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(listWorkGroupsOperation()),
  );

/** Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration. Success means AWS accepted the request. */
export const makePutCapacityAssignmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(
      putCapacityAssignmentConfigurationOperation(),
    ),
  );

/** Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request. */
export const makeStartCalculationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(startCalculationExecutionOperation()),
  );

/** Runs the SQL query statements contained in the Query. Requires you to have access to the workgroup in which the query ran. Running queries against an external catalog requires GetDataCatalog permission to the catalog. For code samples using the Amazon Web Services SDK for Java, see Examples and Code Samples in the Amazon Athena User Guide. */
export const makeStartQueryExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(startQueryExecutionOperation()),
  );

/** Creates a session for running calculations within a workgroup. The session is ready when it reaches an IDLE state. */
export const makeStartSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(startSessionOperation()),
  );

/** Requests the cancellation of a calculation. A StopCalculationExecution call on a calculation that is already in a terminal state (for example, STOPPED, FAILED, or COMPLETED) succeeds but has no effect. */
export const makeStopCalculationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(stopCalculationExecutionOperation()),
  );

/** Stops a query execution. Requires you to have access to the workgroup in which the query ran. Success means AWS accepted the request. */
export const makeStopQueryExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(stopQueryExecutionOperation()),
  );

/** Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see Tagging Best Practices. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(tagResourceOperation()),
  );

/** Terminates an active session. A TerminateSession call on a session that is already inactive (for example, in a FAILED, TERMINATED or TERMINATING state) succeeds but has no effect. Calculations running in the session when TerminateSession is called are forcefully stopped, but may display as FAILED instead of STOPPED. */
export const makeTerminateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(terminateSessionOperation()),
  );

/** Removes one or more tags from an Athena resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(untagResourceOperation()),
  );

/** Updates the number of requested data processing units for the capacity reservation with the specified name. Success means AWS accepted the request. */
export const makeUpdateCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateCapacityReservationOperation()),
  );

/** Updates the data catalog that has the specified name. Success means AWS accepted the request. */
export const makeUpdateDataCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateDataCatalogOperation()),
  );

/** Updates a NamedQuery object. The database or workgroup cannot be updated. Success means AWS accepted the request. */
export const makeUpdateNamedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateNamedQueryOperation()),
  );

/** Updates the contents of a Spark notebook. Success means AWS accepted the request. */
export const makeUpdateNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateNotebookOperation()),
  );

/** Updates the metadata for a notebook. Success means AWS accepted the request. */
export const makeUpdateNotebookMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateNotebookMetadataOperation()),
  );

/** Updates a prepared statement. Success means AWS accepted the request. */
export const makeUpdatePreparedStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updatePreparedStatementOperation()),
  );

/** Updates the account-level system tables configuration. If no configuration exists, use CreateSystemTableConfiguration to create one. Fields that you omit retain their current values. */
export const makeUpdateSystemTableConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateSystemTableConfigurationOperation()),
  );

/** Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only ConfigurationUpdates can be specified. Success means AWS accepted the request. */
export const makeUpdateWorkGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(athenaService)(updateWorkGroupOperation()),
  );

/** The makeAthenaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAthenaClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(athenaService);
  const bindStreamingOperation = aws.bindStreamingOperation(athenaService);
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
  const listQueryExecutionsOperationDefinition = listQueryExecutionsOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  const listSystemTableStatusesOperationDefinition =
    listSystemTableStatusesOperation();
  const listTableMetadataOperationDefinition = listTableMetadataOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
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
    createPreparedStatement: bindOperation(createPreparedStatementOperation()),
    /** Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, CreatePresignedNotebookUrl must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see Grant programmatic access. */
    createPresignedNotebookUrl: bindOperation(
      createPresignedNotebookUrlOperation(),
    ),
    /** Enables system tables for the current account. System tables are enabled or disabled for the entire account: creating this configuration enables them. If a configuration already exists, use UpdateSystemTableConfiguration to update it. */
    createSystemTableConfiguration: bindOperation(
      createSystemTableConfigurationOperation(),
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
    deletePreparedStatement: bindOperation(deletePreparedStatementOperation()),
    /** Disables system tables for the current account by deleting the account-level configuration. If the configuration doesn't exist, the operation succeeds without making any changes. The system table and previously published data are left intact. Success means AWS accepted the request. */
    deleteSystemTableConfiguration: bindOperation(
      deleteSystemTableConfigurationOperation(),
    ),
    /** Deletes the workgroup with the specified name. The primary workgroup cannot be deleted. Success means AWS accepted the request. */
    deleteWorkGroup: bindOperation(deleteWorkGroupOperation()),
    /** Exports the specified notebook and its metadata. */
    exportNotebook: bindOperation(exportNotebookOperation()),
    /** Describes a previously submitted calculation execution. */
    getCalculationExecution: bindOperation(getCalculationExecutionOperation()),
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
    /** Returns query results as a raw binary stream for a single query execution specified by QueryExecutionId. Streams the raw result data in Apache Arrow Inter-Process Communication (IPC) Stream format without transformation. Use StartQueryExecution to run a query. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    getQueryResultStream: flow(
      bindStreamingOperation(getQueryResultStreamOperation()),
      map((response) => assign(response.headers, { Body: response.body })),
    ),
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
    /** Returns the account-level system tables configuration. Fails with a ResourceNotFoundException if system tables are not enabled for the account. */
    getSystemTableConfiguration: bindOperation(
      getSystemTableConfigurationOperation(),
    ),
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
    listQueryExecutions: bindOperation(listQueryExecutionsOperationDefinition),
    /** Lists the sessions in a workgroup that are in an active state like CREATING, CREATED, IDLE, or BUSY. Newer sessions are listed first; older sessions are listed later. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
    /** Lists the system tables that the account-level configuration activates, along with whether each is currently enabled. Because system tables are enabled at the account level, every entry reflects the same account-wide state. This call returns one page. Use listSystemTableStatusesPages to read subsequent pages. */
    listSystemTableStatuses: bindOperation(
      listSystemTableStatusesOperationDefinition,
    ),
    /** Lists the metadata for the tables in the specified data catalog database. This call returns one page. Use listTableMetadataPages to read subsequent pages. */
    listTableMetadata: bindOperation(listTableMetadataOperationDefinition),
    /** Lists the tags associated with an Athena resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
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
    updatePreparedStatement: bindOperation(updatePreparedStatementOperation()),
    /** Updates the account-level system tables configuration. If no configuration exists, use CreateSystemTableConfiguration to create one. Fields that you omit retain their current values. */
    updateSystemTableConfiguration: bindOperation(
      updateSystemTableConfigurationOperation(),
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
    listSystemTableStatusesPages: bindOperationPages(
      listSystemTableStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTableMetadataPages: bindOperationPages(
      listTableMetadataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkGroupsPages: bindOperationPages(listWorkGroupsOperationDefinition),
  };
});
