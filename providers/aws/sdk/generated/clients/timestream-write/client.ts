import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateBatchLoadTaskRequest as Schemas_CreateBatchLoadTaskRequest,
  CreateBatchLoadTaskResponse as Schemas_CreateBatchLoadTaskResponse,
  CreateDatabaseRequest as Schemas_CreateDatabaseRequest,
  CreateDatabaseResponse as Schemas_CreateDatabaseResponse,
  CreateTableRequest as Schemas_CreateTableRequest,
  CreateTableResponse as Schemas_CreateTableResponse,
  DeleteDatabaseRequest as Schemas_DeleteDatabaseRequest,
  DeleteTableRequest as Schemas_DeleteTableRequest,
  DescribeBatchLoadTaskRequest as Schemas_DescribeBatchLoadTaskRequest,
  DescribeBatchLoadTaskResponse as Schemas_DescribeBatchLoadTaskResponse,
  DescribeDatabaseRequest as Schemas_DescribeDatabaseRequest,
  DescribeDatabaseResponse as Schemas_DescribeDatabaseResponse,
  DescribeEndpointsRequest as Schemas_DescribeEndpointsRequest,
  DescribeEndpointsResponse as Schemas_DescribeEndpointsResponse,
  DescribeTableRequest as Schemas_DescribeTableRequest,
  DescribeTableResponse as Schemas_DescribeTableResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidEndpointException as Schemas_InvalidEndpointException,
  ListBatchLoadTasksRequest as Schemas_ListBatchLoadTasksRequest,
  ListBatchLoadTasksResponse as Schemas_ListBatchLoadTasksResponse,
  ListDatabasesRequest as Schemas_ListDatabasesRequest,
  ListDatabasesResponse as Schemas_ListDatabasesResponse,
  ListTablesRequest as Schemas_ListTablesRequest,
  ListTablesResponse as Schemas_ListTablesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RejectedRecordsException as Schemas_RejectedRecordsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResumeBatchLoadTaskRequest as Schemas_ResumeBatchLoadTaskRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDatabaseRequest as Schemas_UpdateDatabaseRequest,
  UpdateDatabaseResponse as Schemas_UpdateDatabaseResponse,
  UpdateTableRequest as Schemas_UpdateTableRequest,
  UpdateTableResponse as Schemas_UpdateTableResponse,
  ValidationException as Schemas_ValidationException,
  WriteRecordsRequest as Schemas_WriteRecordsRequest,
  WriteRecordsResponse as Schemas_WriteRecordsResponse,
} from "./schemas.js";

export const timestreamWriteService: AwsServiceDefinition = {
  service: "com.amazonaws.timestreamwrite#Timestream_20181101",
  version: "2018-11-01",
  protocol: "awsJson1_0",
  signingName: "timestream",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ingest.timestream.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ingest.timestream.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ingest.timestream.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ingest.timestream.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ingest.timestream.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ingest.timestream.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ingest.timestream-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ingest.timestream.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ingest.timestream-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ingest.timestream-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ingest.timestream-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ingest.timestream-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ingest.timestream-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://timestream-ingest.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ingest.timestream.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ingest.timestream.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ingest.timestream.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ingest.timestream.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ingest.timestream.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://timestream-ingest-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://timestream-ingest.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ingest.timestream-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ingest.timestream-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ingest.timestream-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ingest.timestream-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ingest.timestream-fips.{region}.api.amazonwebservices.eu",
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

const timestreamWriteErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const timestreamWriteErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const timestreamWriteErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const timestreamWriteErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const timestreamWriteErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const timestreamWriteErrorInvalidEndpointException = {
  name: "InvalidEndpointException",
  retryable: null,
  schema: Schemas_InvalidEndpointException,
};

const timestreamWriteErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const timestreamWriteErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const timestreamWriteErrorRejectedRecordsException = {
  name: "RejectedRecordsException",
  retryable: null,
  schema: Schemas_RejectedRecordsException,
};

const createBatchLoadTaskOperation = () =>
  ({
    name: "CreateBatchLoadTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.CreateBatchLoadTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateBatchLoadTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateBatchLoadTaskRequest,
    output: Schemas_CreateBatchLoadTaskResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorServiceQuotaExceededException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorConflictException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const createDatabaseOperation = () =>
  ({
    name: "CreateDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.CreateDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDatabaseRequest,
    output: Schemas_CreateDatabaseResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorServiceQuotaExceededException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorConflictException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const createTableOperation = () =>
  ({
    name: "CreateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.CreateTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTableRequest,
    output: Schemas_CreateTableResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorServiceQuotaExceededException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorConflictException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const deleteDatabaseOperation = () =>
  ({
    name: "DeleteDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DeleteDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDatabaseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const deleteTableOperation = () =>
  ({
    name: "DeleteTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DeleteTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const describeBatchLoadTaskOperation = () =>
  ({
    name: "DescribeBatchLoadTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeBatchLoadTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeBatchLoadTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeBatchLoadTaskRequest,
    output: Schemas_DescribeBatchLoadTaskResponse,
    errors: [
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const describeDatabaseOperation = () =>
  ({
    name: "DescribeDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeDatabaseRequest,
    output: Schemas_DescribeDatabaseResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const describeEndpointsOperation = () =>
  ({
    name: "DescribeEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeEndpoints",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeEndpointsRequest,
    output: Schemas_DescribeEndpointsResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const describeTableOperation = () =>
  ({
    name: "DescribeTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeTableRequest,
    output: Schemas_DescribeTableResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const listBatchLoadTasksOperation = () =>
  ({
    name: "ListBatchLoadTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ListBatchLoadTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListBatchLoadTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBatchLoadTasksRequest,
    output: Schemas_ListBatchLoadTasksResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const listDatabasesOperation = () =>
  ({
    name: "ListDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ListDatabases",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDatabasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDatabasesRequest,
    output: Schemas_ListDatabasesResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const listTablesOperation = () =>
  ({
    name: "ListTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ListTables",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTablesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTablesRequest,
    output: Schemas_ListTablesResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
    ],
  }) as const;

const resumeBatchLoadTaskOperation = () =>
  ({
    name: "ResumeBatchLoadTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ResumeBatchLoadTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ResumeBatchLoadTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ResumeBatchLoadTaskRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorServiceQuotaExceededException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorServiceQuotaExceededException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
    ],
  }) as const;

const updateDatabaseOperation = () =>
  ({
    name: "UpdateDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.UpdateDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDatabaseRequest,
    output: Schemas_UpdateDatabaseResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorServiceQuotaExceededException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const updateTableOperation = () =>
  ({
    name: "UpdateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.UpdateTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateTableRequest,
    output: Schemas_UpdateTableResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

const writeRecordsOperation = () =>
  ({
    name: "WriteRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.WriteRecords",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_WriteRecordsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_WriteRecordsRequest,
    output: Schemas_WriteRecordsResponse,
    errors: [
      timestreamWriteErrorValidationException,
      timestreamWriteErrorAccessDeniedException,
      timestreamWriteErrorResourceNotFoundException,
      timestreamWriteErrorRejectedRecordsException,
      timestreamWriteErrorInvalidEndpointException,
      timestreamWriteErrorThrottlingException,
      timestreamWriteErrorInternalServerException,
    ],
  }) as const;

/** Creates a new Timestream batch load task. A batch load task processes data from a CSV source in an S3 location and writes to a Timestream table. A mapping from source to target is defined in a batch load task. Errors and events are written to a report at an S3 location. For the report, if the KMS key is not specified, the report will be encrypted with an S3 managed key when SSE_S3 is the option. Otherwise an error is thrown. For more information, see Amazon Web Services managed keys. Service quotas apply. For details, see code sample. */
export const makeCreateBatchLoadTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(createBatchLoadTaskOperation()),
  );

/** Creates a new Timestream database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see Amazon Web Services managed keys. Service quotas apply. For details, see code sample. */
export const makeCreateDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(createDatabaseOperation()),
  );

/** Adds a new table to an existing database in your account. In an Amazon Web Services account, table names must be at least unique within each Region if they are in the same database. You might have identical table names in the same Region if the tables are in separate databases. While creating the table, you must specify the table name, database name, and the retention properties. Service quotas apply. See code sample for details. */
export const makeCreateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(createTableOperation()),
  );

/** Deletes a given Timestream database. This is an irreversible operation. After a database is deleted, the time-series data from its tables cannot be recovered. Success means AWS accepted the request. */
export const makeDeleteDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(deleteDatabaseOperation()),
  );

/** Deletes a given Timestream table. This is an irreversible operation. After a Timestream database table is deleted, the time-series data stored in the table cannot be recovered. Success means AWS accepted the request. */
export const makeDeleteTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(deleteTableOperation()),
  );

/** Returns information about the batch load task, including configurations, mappings, progress, and other details. Service quotas apply. See code sample for details. */
export const makeDescribeBatchLoadTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(describeBatchLoadTaskOperation()),
  );

/** Returns information about the database, including the database name, time that the database was created, and the total number of tables found within the database. Service quotas apply. See code sample for details. */
export const makeDescribeDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(describeDatabaseOperation()),
  );

/** Returns a list of available endpoints to make Timestream API calls against. This API operation is available through both the Write and Query APIs. */
export const makeDescribeEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(describeEndpointsOperation()),
  );

/** Returns information about the table, including the table name, database name, retention duration of the memory store and the magnetic store. Service quotas apply. See code sample for details. */
export const makeDescribeTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(describeTableOperation()),
  );

/** Provides a list of batch load tasks, along with the name, status, when the task is resumable until, and other details. See code sample for details. This call returns one page. Use listBatchLoadTasksPages to read subsequent pages. */
export const makeListBatchLoadTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(listBatchLoadTasksOperation()),
  );

/** Returns a list of your Timestream databases. Service quotas apply. See code sample for details. This call returns one page. Use listDatabasesPages to read subsequent pages. */
export const makeListDatabases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(listDatabasesOperation()),
  );

/** Provides a list of tables, along with the name, status, and retention properties of each table. See code sample for details. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(listTablesOperation()),
  );

/** Lists all tags on a Timestream resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(listTagsForResourceOperation()),
  );

/** The resumeBatchLoadTask function calls AWS ResumeBatchLoadTask. Success means AWS accepted the request. */
export const makeResumeBatchLoadTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(resumeBatchLoadTaskOperation()),
  );

/** Associates a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(tagResourceOperation()),
  );

/** Removes the association of tags from a Timestream resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(untagResourceOperation()),
  );

/** Modifies the KMS key for an existing database. While updating the database, you must specify the database name and the identifier of the new KMS key to be used (KmsKeyId). If there are any concurrent UpdateDatabase requests, first writer wins. */
export const makeUpdateDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(updateDatabaseOperation()),
  );

/** Modifies the retention duration of the memory store and magnetic store for your Timestream table. Note that the change in retention duration takes effect immediately. For example, if the retention period of the memory store was initially set to 2 hours and then changed to 24 hours, the memory store will be capable of holding 24 hours of data, but will be populated with 24 hours of data 22 hours after this change was made. Timestream does not retrieve data from the magnetic store to populate the memory store. */
export const makeUpdateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(updateTableOperation()),
  );

/** Enables you to write your time-series data into Timestream. You can specify a single data point or a batch of data points to be inserted into the system. Timestream offers you a flexible schema that auto detects the column names and data types for your Timestream tables based on the dimension names and data types of the data points you specify when invoking writes into the database. */
export const makeWriteRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamWriteService)(writeRecordsOperation()),
  );

/** The makeTimestreamWriteClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTimestreamWriteClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(timestreamWriteService);
    const bindOperationPages = aws.bindOperationPages(timestreamWriteService);
    const listBatchLoadTasksOperationDefinition = listBatchLoadTasksOperation();
    const listDatabasesOperationDefinition = listDatabasesOperation();
    const listTablesOperationDefinition = listTablesOperation();
    return {
      /** Creates a new Timestream batch load task. A batch load task processes data from a CSV source in an S3 location and writes to a Timestream table. A mapping from source to target is defined in a batch load task. Errors and events are written to a report at an S3 location. For the report, if the KMS key is not specified, the report will be encrypted with an S3 managed key when SSE_S3 is the option. Otherwise an error is thrown. For more information, see Amazon Web Services managed keys. Service quotas apply. For details, see code sample. */
      createBatchLoadTask: bindOperation(createBatchLoadTaskOperation()),
      /** Creates a new Timestream database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see Amazon Web Services managed keys. Service quotas apply. For details, see code sample. */
      createDatabase: bindOperation(createDatabaseOperation()),
      /** Adds a new table to an existing database in your account. In an Amazon Web Services account, table names must be at least unique within each Region if they are in the same database. You might have identical table names in the same Region if the tables are in separate databases. While creating the table, you must specify the table name, database name, and the retention properties. Service quotas apply. See code sample for details. */
      createTable: bindOperation(createTableOperation()),
      /** Deletes a given Timestream database. This is an irreversible operation. After a database is deleted, the time-series data from its tables cannot be recovered. Success means AWS accepted the request. */
      deleteDatabase: bindOperation(deleteDatabaseOperation()),
      /** Deletes a given Timestream table. This is an irreversible operation. After a Timestream database table is deleted, the time-series data stored in the table cannot be recovered. Success means AWS accepted the request. */
      deleteTable: bindOperation(deleteTableOperation()),
      /** Returns information about the batch load task, including configurations, mappings, progress, and other details. Service quotas apply. See code sample for details. */
      describeBatchLoadTask: bindOperation(describeBatchLoadTaskOperation()),
      /** Returns information about the database, including the database name, time that the database was created, and the total number of tables found within the database. Service quotas apply. See code sample for details. */
      describeDatabase: bindOperation(describeDatabaseOperation()),
      /** Returns a list of available endpoints to make Timestream API calls against. This API operation is available through both the Write and Query APIs. */
      describeEndpoints: bindOperation(describeEndpointsOperation()),
      /** Returns information about the table, including the table name, database name, retention duration of the memory store and the magnetic store. Service quotas apply. See code sample for details. */
      describeTable: bindOperation(describeTableOperation()),
      /** Provides a list of batch load tasks, along with the name, status, when the task is resumable until, and other details. See code sample for details. This call returns one page. Use listBatchLoadTasksPages to read subsequent pages. */
      listBatchLoadTasks: bindOperation(listBatchLoadTasksOperationDefinition),
      /** Returns a list of your Timestream databases. Service quotas apply. See code sample for details. This call returns one page. Use listDatabasesPages to read subsequent pages. */
      listDatabases: bindOperation(listDatabasesOperationDefinition),
      /** Provides a list of tables, along with the name, status, and retention properties of each table. See code sample for details. This call returns one page. Use listTablesPages to read subsequent pages. */
      listTables: bindOperation(listTablesOperationDefinition),
      /** Lists all tags on a Timestream resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** The resumeBatchLoadTask function calls AWS ResumeBatchLoadTask. Success means AWS accepted the request. */
      resumeBatchLoadTask: bindOperation(resumeBatchLoadTaskOperation()),
      /** Associates a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the association of tags from a Timestream resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies the KMS key for an existing database. While updating the database, you must specify the database name and the identifier of the new KMS key to be used (KmsKeyId). If there are any concurrent UpdateDatabase requests, first writer wins. */
      updateDatabase: bindOperation(updateDatabaseOperation()),
      /** Modifies the retention duration of the memory store and magnetic store for your Timestream table. Note that the change in retention duration takes effect immediately. For example, if the retention period of the memory store was initially set to 2 hours and then changed to 24 hours, the memory store will be capable of holding 24 hours of data, but will be populated with 24 hours of data 22 hours after this change was made. Timestream does not retrieve data from the magnetic store to populate the memory store. */
      updateTable: bindOperation(updateTableOperation()),
      /** Enables you to write your time-series data into Timestream. You can specify a single data point or a batch of data points to be inserted into the system. Timestream offers you a flexible schema that auto detects the column names and data types for your Timestream tables based on the dimension names and data types of the data points you specify when invoking writes into the database. */
      writeRecords: bindOperation(writeRecordsOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBatchLoadTasksPages: bindOperationPages(
        listBatchLoadTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatabasesPages: bindOperationPages(listDatabasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTablesPages: bindOperationPages(listTablesOperationDefinition),
    };
  },
);
