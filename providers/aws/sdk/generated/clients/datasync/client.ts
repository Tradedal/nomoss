import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const dataSyncService: AwsServiceDefinition = {
  service: "com.amazonaws.datasync#FmrsService",
  version: "2018-11-09",
  protocol: "awsJson1_1",
  signingName: "datasync",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datasync.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://datasync.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datasync.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datasync.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datasync.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datasync.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datasync-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://datasync-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datasync-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datasync-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datasync-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datasync-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datasync.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://datasync.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datasync.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datasync.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datasync.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datasync.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datasync-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://datasync-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datasync-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datasync-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datasync-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datasync-fips.{region}.api.amazonwebservices.eu",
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

const dataSyncErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const dataSyncErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas.InternalException,
};

const cancelTaskExecutionOperation = () =>
  ({
    name: "CancelTaskExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CancelTaskExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelTaskExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelTaskExecutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createAgentOperation = () =>
  ({
    name: "CreateAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateAgent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateAgentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAgentRequest,
    output: Schemas.CreateAgentResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationAzureBlobOperation = () =>
  ({
    name: "CreateLocationAzureBlob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationAzureBlob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationAzureBlobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationAzureBlobRequest,
    output: Schemas.CreateLocationAzureBlobResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationEfsOperation = () =>
  ({
    name: "CreateLocationEfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationEfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationEfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationEfsRequest,
    output: Schemas.CreateLocationEfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationFsxLustreOperation = () =>
  ({
    name: "CreateLocationFsxLustre",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationFsxLustre",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationFsxLustreRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationFsxLustreRequest,
    output: Schemas.CreateLocationFsxLustreResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationFsxOntapOperation = () =>
  ({
    name: "CreateLocationFsxOntap",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationFsxOntap",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationFsxOntapRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationFsxOntapRequest,
    output: Schemas.CreateLocationFsxOntapResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationFsxOpenZfsOperation = () =>
  ({
    name: "CreateLocationFsxOpenZfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationFsxOpenZfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationFsxOpenZfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationFsxOpenZfsRequest,
    output: Schemas.CreateLocationFsxOpenZfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationFsxWindowsOperation = () =>
  ({
    name: "CreateLocationFsxWindows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationFsxWindows",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationFsxWindowsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationFsxWindowsRequest,
    output: Schemas.CreateLocationFsxWindowsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationHdfsOperation = () =>
  ({
    name: "CreateLocationHdfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationHdfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationHdfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationHdfsRequest,
    output: Schemas.CreateLocationHdfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationNfsOperation = () =>
  ({
    name: "CreateLocationNfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationNfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationNfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationNfsRequest,
    output: Schemas.CreateLocationNfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationObjectStorageOperation = () =>
  ({
    name: "CreateLocationObjectStorage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationObjectStorage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationObjectStorageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationObjectStorageRequest,
    output: Schemas.CreateLocationObjectStorageResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationS3Operation = () =>
  ({
    name: "CreateLocationS3",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationS3",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationS3Request.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationS3Request,
    output: Schemas.CreateLocationS3Response,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createLocationSmbOperation = () =>
  ({
    name: "CreateLocationSmb",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateLocationSmb",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLocationSmbRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLocationSmbRequest,
    output: Schemas.CreateLocationSmbResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const createTaskOperation = () =>
  ({
    name: "CreateTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.CreateTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTaskRequest,
    output: Schemas.CreateTaskResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const deleteAgentOperation = () =>
  ({
    name: "DeleteAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DeleteAgent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAgentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAgentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const deleteLocationOperation = () =>
  ({
    name: "DeleteLocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DeleteLocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteLocationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteLocationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const deleteTaskOperation = () =>
  ({
    name: "DeleteTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DeleteTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTaskRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeAgentOperation = () =>
  ({
    name: "DescribeAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeAgent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAgentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAgentRequest,
    output: Schemas.DescribeAgentResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationAzureBlobOperation = () =>
  ({
    name: "DescribeLocationAzureBlob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationAzureBlob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationAzureBlobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationAzureBlobRequest,
    output: Schemas.DescribeLocationAzureBlobResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationEfsOperation = () =>
  ({
    name: "DescribeLocationEfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationEfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationEfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationEfsRequest,
    output: Schemas.DescribeLocationEfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationFsxLustreOperation = () =>
  ({
    name: "DescribeLocationFsxLustre",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationFsxLustre",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationFsxLustreRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationFsxLustreRequest,
    output: Schemas.DescribeLocationFsxLustreResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationFsxOntapOperation = () =>
  ({
    name: "DescribeLocationFsxOntap",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationFsxOntap",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationFsxOntapRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationFsxOntapRequest,
    output: Schemas.DescribeLocationFsxOntapResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationFsxOpenZfsOperation = () =>
  ({
    name: "DescribeLocationFsxOpenZfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationFsxOpenZfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationFsxOpenZfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationFsxOpenZfsRequest,
    output: Schemas.DescribeLocationFsxOpenZfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationFsxWindowsOperation = () =>
  ({
    name: "DescribeLocationFsxWindows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationFsxWindows",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationFsxWindowsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationFsxWindowsRequest,
    output: Schemas.DescribeLocationFsxWindowsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationHdfsOperation = () =>
  ({
    name: "DescribeLocationHdfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationHdfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationHdfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationHdfsRequest,
    output: Schemas.DescribeLocationHdfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationNfsOperation = () =>
  ({
    name: "DescribeLocationNfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationNfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationNfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationNfsRequest,
    output: Schemas.DescribeLocationNfsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationObjectStorageOperation = () =>
  ({
    name: "DescribeLocationObjectStorage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationObjectStorage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationObjectStorageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationObjectStorageRequest,
    output: Schemas.DescribeLocationObjectStorageResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationS3Operation = () =>
  ({
    name: "DescribeLocationS3",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationS3",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationS3Request.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationS3Request,
    output: Schemas.DescribeLocationS3Response,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeLocationSmbOperation = () =>
  ({
    name: "DescribeLocationSmb",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeLocationSmb",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLocationSmbRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLocationSmbRequest,
    output: Schemas.DescribeLocationSmbResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeTaskOperation = () =>
  ({
    name: "DescribeTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTaskRequest,
    output: Schemas.DescribeTaskResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const describeTaskExecutionOperation = () =>
  ({
    name: "DescribeTaskExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.DescribeTaskExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTaskExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTaskExecutionRequest,
    output: Schemas.DescribeTaskExecutionResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const listAgentsOperation = () =>
  ({
    name: "ListAgents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.ListAgents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAgentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAgentsRequest,
    output: Schemas.ListAgentsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const listLocationsOperation = () =>
  ({
    name: "ListLocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.ListLocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListLocationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListLocationsRequest,
    output: Schemas.ListLocationsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const listTaskExecutionsOperation = () =>
  ({
    name: "ListTaskExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.ListTaskExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListTaskExecutionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTaskExecutionsRequest,
    output: Schemas.ListTaskExecutionsResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const listTasksOperation = () =>
  ({
    name: "ListTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.ListTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTasksRequest,
    output: Schemas.ListTasksResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const startTaskExecutionOperation = () =>
  ({
    name: "StartTaskExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.StartTaskExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartTaskExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartTaskExecutionRequest,
    output: Schemas.StartTaskExecutionResponse,
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateAgentOperation = () =>
  ({
    name: "UpdateAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateAgent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAgentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAgentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationAzureBlobOperation = () =>
  ({
    name: "UpdateLocationAzureBlob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationAzureBlob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationAzureBlobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationAzureBlobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationEfsOperation = () =>
  ({
    name: "UpdateLocationEfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationEfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationEfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationEfsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationFsxLustreOperation = () =>
  ({
    name: "UpdateLocationFsxLustre",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationFsxLustre",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationFsxLustreRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationFsxLustreRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationFsxOntapOperation = () =>
  ({
    name: "UpdateLocationFsxOntap",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationFsxOntap",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationFsxOntapRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationFsxOntapRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationFsxOpenZfsOperation = () =>
  ({
    name: "UpdateLocationFsxOpenZfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationFsxOpenZfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationFsxOpenZfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationFsxOpenZfsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationFsxWindowsOperation = () =>
  ({
    name: "UpdateLocationFsxWindows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationFsxWindows",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationFsxWindowsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationFsxWindowsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationHdfsOperation = () =>
  ({
    name: "UpdateLocationHdfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationHdfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationHdfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationHdfsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationNfsOperation = () =>
  ({
    name: "UpdateLocationNfs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationNfs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationNfsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationNfsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationObjectStorageOperation = () =>
  ({
    name: "UpdateLocationObjectStorage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationObjectStorage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationObjectStorageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationObjectStorageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationS3Operation = () =>
  ({
    name: "UpdateLocationS3",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationS3",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationS3Request.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationS3Request,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateLocationSmbOperation = () =>
  ({
    name: "UpdateLocationSmb",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateLocationSmb",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLocationSmbRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLocationSmbRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateTaskOperation = () =>
  ({
    name: "UpdateTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateTaskRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

const updateTaskExecutionOperation = () =>
  ({
    name: "UpdateTaskExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "FmrsService.UpdateTaskExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateTaskExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateTaskExecutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataSyncErrorInvalidRequestException,
      dataSyncErrorInternalException,
    ],
  }) as const;

/** Stops an DataSync task execution that's in progress. The transfer of some files are abruptly interrupted. File contents that're transferred to the destination might be incomplete or inconsistent with the source files. Success means AWS accepted the request. */
export const makeCancelTaskExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(cancelTaskExecutionOperation()),
  );

/** Activates an DataSync agent that you deploy in your storage environment. The activation process associates the agent with your Amazon Web Services account. */
export const makeCreateAgent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createAgentOperation()),
  );

/** Creates a transfer location for a Microsoft Azure Blob Storage container. DataSync can use this location as a transfer source or destination. You can make transfers with or without a DataSync agent that connects to your container. */
export const makeCreateLocationAzureBlob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationAzureBlobOperation()),
  );

/** Creates a transfer location for an Amazon EFS file system. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationEfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationEfsOperation()),
  );

/** Creates a transfer location for an Amazon FSx for Lustre file system. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationFsxLustre = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationFsxLustreOperation()),
  );

/** Creates a transfer location for an Amazon FSx for NetApp ONTAP file system. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationFsxOntap = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationFsxOntapOperation()),
  );

/** Creates a transfer location for an Amazon FSx for OpenZFS file system. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationFsxOpenZfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationFsxOpenZfsOperation()),
  );

/** Creates a transfer location for an Amazon FSx for Windows File Server file system. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationFsxWindows = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationFsxWindowsOperation()),
  );

/** Creates a transfer location for a Hadoop Distributed File System (HDFS). DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationHdfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationHdfsOperation()),
  );

/** Creates a transfer location for a Network File System (NFS) file server. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationNfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationNfsOperation()),
  );

/** Creates a transfer location for an object storage system. DataSync can use this location as a source or destination for transferring data. You can make transfers with or without a DataSync agent. */
export const makeCreateLocationObjectStorage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationObjectStorageOperation()),
  );

/** Creates a transfer location for an Amazon S3 bucket. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationS3 = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationS3Operation()),
  );

/** Creates a transfer location for a Server Message Block (SMB) file server. DataSync can use this location as a source or destination for transferring data. */
export const makeCreateLocationSmb = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createLocationSmbOperation()),
  );

/** Configures a task, which defines where and how DataSync transfers your data. */
export const makeCreateTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(createTaskOperation()),
  );

/** Removes an DataSync agent resource from your Amazon Web Services account. Success means AWS accepted the request. */
export const makeDeleteAgent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(deleteAgentOperation()),
  );

/** Deletes a transfer location resource from DataSync. Success means AWS accepted the request. */
export const makeDeleteLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(deleteLocationOperation()),
  );

/** Deletes a transfer task resource from DataSync. Success means AWS accepted the request. */
export const makeDeleteTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(deleteTaskOperation()),
  );

/** Returns information about an DataSync agent, such as its name, service endpoint type, and status. */
export const makeDescribeAgent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeAgentOperation()),
  );

/** Provides details about how an DataSync transfer location for Microsoft Azure Blob Storage is configured. */
export const makeDescribeLocationAzureBlob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationAzureBlobOperation()),
  );

/** Provides details about how an DataSync transfer location for an Amazon EFS file system is configured. */
export const makeDescribeLocationEfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationEfsOperation()),
  );

/** Provides details about how an DataSync transfer location for an Amazon FSx for Lustre file system is configured. */
export const makeDescribeLocationFsxLustre = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationFsxLustreOperation()),
  );

/** Provides details about how an DataSync transfer location for an Amazon FSx for NetApp ONTAP file system is configured. */
export const makeDescribeLocationFsxOntap = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationFsxOntapOperation()),
  );

/** Provides details about how an DataSync transfer location for an Amazon FSx for OpenZFS file system is configured. */
export const makeDescribeLocationFsxOpenZfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationFsxOpenZfsOperation()),
  );

/** Provides details about how an DataSync transfer location for an Amazon FSx for Windows File Server file system is configured. */
export const makeDescribeLocationFsxWindows = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationFsxWindowsOperation()),
  );

/** Provides details about how an DataSync transfer location for a Hadoop Distributed File System (HDFS) is configured. */
export const makeDescribeLocationHdfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationHdfsOperation()),
  );

/** Provides details about how an DataSync transfer location for a Network File System (NFS) file server is configured. */
export const makeDescribeLocationNfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationNfsOperation()),
  );

/** Provides details about how an DataSync transfer location for an object storage system is configured. */
export const makeDescribeLocationObjectStorage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(
      describeLocationObjectStorageOperation(),
    ),
  );

/** Provides details about how an DataSync transfer location for an S3 bucket is configured. */
export const makeDescribeLocationS3 = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationS3Operation()),
  );

/** Provides details about how an DataSync transfer location for a Server Message Block (SMB) file server is configured. */
export const makeDescribeLocationSmb = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeLocationSmbOperation()),
  );

/** Provides information about a task, which defines where and how DataSync transfers your data. */
export const makeDescribeTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeTaskOperation()),
  );

/** Provides information about an execution of your DataSync task. You can use this operation to help monitor the progress of an ongoing data transfer or check the results of the transfer. */
export const makeDescribeTaskExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(describeTaskExecutionOperation()),
  );

/** Returns a list of DataSync agents that belong to an Amazon Web Services account in the Amazon Web Services Region specified in the request. This call returns one page. Use listAgentsPages to read subsequent pages. */
export const makeListAgents = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(listAgentsOperation()),
  );

/** Returns a list of source and destination locations. This call returns one page. Use listLocationsPages to read subsequent pages. */
export const makeListLocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(listLocationsOperation()),
  );

/** Returns all the tags associated with an Amazon Web Services resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(listTagsForResourceOperation()),
  );

/** Returns a list of executions for an DataSync transfer task. This call returns one page. Use listTaskExecutionsPages to read subsequent pages. */
export const makeListTaskExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(listTaskExecutionsOperation()),
  );

/** Returns a list of the DataSync tasks you created. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(listTasksOperation()),
  );

/** Starts an DataSync transfer task. For each task, you can only run one task execution at a time. */
export const makeStartTaskExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(startTaskExecutionOperation()),
  );

/** Applies a tag to an Amazon Web Services resource. Tags are key-value pairs that can help you manage, filter, and search for your resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(untagResourceOperation()),
  );

/** Updates the name of an DataSync agent. Success means AWS accepted the request. */
export const makeUpdateAgent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateAgentOperation()),
  );

/** Modifies the following configurations of the Microsoft Azure Blob Storage transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationAzureBlob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationAzureBlobOperation()),
  );

/** Modifies the following configuration parameters of the Amazon EFS transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationEfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationEfsOperation()),
  );

/** Modifies the following configuration parameters of the Amazon FSx for Lustre transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationFsxLustre = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationFsxLustreOperation()),
  );

/** Modifies the following configuration parameters of the Amazon FSx for NetApp ONTAP transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationFsxOntap = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationFsxOntapOperation()),
  );

/** Modifies the following configuration parameters of the Amazon FSx for OpenZFS transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationFsxOpenZfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationFsxOpenZfsOperation()),
  );

/** Modifies the following configuration parameters of the Amazon FSx for Windows File Server transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationFsxWindows = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationFsxWindowsOperation()),
  );

/** Modifies the following configuration parameters of the Hadoop Distributed File System (HDFS) transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationHdfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationHdfsOperation()),
  );

/** Modifies the following configuration parameters of the Network File System (NFS) transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationNfs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationNfsOperation()),
  );

/** Modifies the following configuration parameters of the object storage transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationObjectStorage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationObjectStorageOperation()),
  );

/** Modifies the following configuration parameters of the Amazon S3 transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationS3 = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationS3Operation()),
  );

/** Modifies the following configuration parameters of the Server Message Block (SMB) transfer location that you're using with DataSync. Success means AWS accepted the request. */
export const makeUpdateLocationSmb = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateLocationSmbOperation()),
  );

/** Updates the configuration of a task, which defines where and how DataSync transfers your data. Success means AWS accepted the request. */
export const makeUpdateTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateTaskOperation()),
  );

/** Updates the configuration of a running DataSync task execution. Success means AWS accepted the request. */
export const makeUpdateTaskExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dataSyncService)(updateTaskExecutionOperation()),
  );

/** The makeDataSyncClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDataSyncClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dataSyncService);
    const bindOperationPages = aws.bindOperationPages(dataSyncService);
    const listAgentsOperationDefinition = listAgentsOperation();
    const listLocationsOperationDefinition = listLocationsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listTaskExecutionsOperationDefinition = listTaskExecutionsOperation();
    const listTasksOperationDefinition = listTasksOperation();
    return {
      /** Stops an DataSync task execution that's in progress. The transfer of some files are abruptly interrupted. File contents that're transferred to the destination might be incomplete or inconsistent with the source files. Success means AWS accepted the request. */
      cancelTaskExecution: bindOperation(cancelTaskExecutionOperation()),
      /** Activates an DataSync agent that you deploy in your storage environment. The activation process associates the agent with your Amazon Web Services account. */
      createAgent: bindOperation(createAgentOperation()),
      /** Creates a transfer location for a Microsoft Azure Blob Storage container. DataSync can use this location as a transfer source or destination. You can make transfers with or without a DataSync agent that connects to your container. */
      createLocationAzureBlob: bindOperation(
        createLocationAzureBlobOperation(),
      ),
      /** Creates a transfer location for an Amazon EFS file system. DataSync can use this location as a source or destination for transferring data. */
      createLocationEfs: bindOperation(createLocationEfsOperation()),
      /** Creates a transfer location for an Amazon FSx for Lustre file system. DataSync can use this location as a source or destination for transferring data. */
      createLocationFsxLustre: bindOperation(
        createLocationFsxLustreOperation(),
      ),
      /** Creates a transfer location for an Amazon FSx for NetApp ONTAP file system. DataSync can use this location as a source or destination for transferring data. */
      createLocationFsxOntap: bindOperation(createLocationFsxOntapOperation()),
      /** Creates a transfer location for an Amazon FSx for OpenZFS file system. DataSync can use this location as a source or destination for transferring data. */
      createLocationFsxOpenZfs: bindOperation(
        createLocationFsxOpenZfsOperation(),
      ),
      /** Creates a transfer location for an Amazon FSx for Windows File Server file system. DataSync can use this location as a source or destination for transferring data. */
      createLocationFsxWindows: bindOperation(
        createLocationFsxWindowsOperation(),
      ),
      /** Creates a transfer location for a Hadoop Distributed File System (HDFS). DataSync can use this location as a source or destination for transferring data. */
      createLocationHdfs: bindOperation(createLocationHdfsOperation()),
      /** Creates a transfer location for a Network File System (NFS) file server. DataSync can use this location as a source or destination for transferring data. */
      createLocationNfs: bindOperation(createLocationNfsOperation()),
      /** Creates a transfer location for an object storage system. DataSync can use this location as a source or destination for transferring data. You can make transfers with or without a DataSync agent. */
      createLocationObjectStorage: bindOperation(
        createLocationObjectStorageOperation(),
      ),
      /** Creates a transfer location for an Amazon S3 bucket. DataSync can use this location as a source or destination for transferring data. */
      createLocationS3: bindOperation(createLocationS3Operation()),
      /** Creates a transfer location for a Server Message Block (SMB) file server. DataSync can use this location as a source or destination for transferring data. */
      createLocationSmb: bindOperation(createLocationSmbOperation()),
      /** Configures a task, which defines where and how DataSync transfers your data. */
      createTask: bindOperation(createTaskOperation()),
      /** Removes an DataSync agent resource from your Amazon Web Services account. Success means AWS accepted the request. */
      deleteAgent: bindOperation(deleteAgentOperation()),
      /** Deletes a transfer location resource from DataSync. Success means AWS accepted the request. */
      deleteLocation: bindOperation(deleteLocationOperation()),
      /** Deletes a transfer task resource from DataSync. Success means AWS accepted the request. */
      deleteTask: bindOperation(deleteTaskOperation()),
      /** Returns information about an DataSync agent, such as its name, service endpoint type, and status. */
      describeAgent: bindOperation(describeAgentOperation()),
      /** Provides details about how an DataSync transfer location for Microsoft Azure Blob Storage is configured. */
      describeLocationAzureBlob: bindOperation(
        describeLocationAzureBlobOperation(),
      ),
      /** Provides details about how an DataSync transfer location for an Amazon EFS file system is configured. */
      describeLocationEfs: bindOperation(describeLocationEfsOperation()),
      /** Provides details about how an DataSync transfer location for an Amazon FSx for Lustre file system is configured. */
      describeLocationFsxLustre: bindOperation(
        describeLocationFsxLustreOperation(),
      ),
      /** Provides details about how an DataSync transfer location for an Amazon FSx for NetApp ONTAP file system is configured. */
      describeLocationFsxOntap: bindOperation(
        describeLocationFsxOntapOperation(),
      ),
      /** Provides details about how an DataSync transfer location for an Amazon FSx for OpenZFS file system is configured. */
      describeLocationFsxOpenZfs: bindOperation(
        describeLocationFsxOpenZfsOperation(),
      ),
      /** Provides details about how an DataSync transfer location for an Amazon FSx for Windows File Server file system is configured. */
      describeLocationFsxWindows: bindOperation(
        describeLocationFsxWindowsOperation(),
      ),
      /** Provides details about how an DataSync transfer location for a Hadoop Distributed File System (HDFS) is configured. */
      describeLocationHdfs: bindOperation(describeLocationHdfsOperation()),
      /** Provides details about how an DataSync transfer location for a Network File System (NFS) file server is configured. */
      describeLocationNfs: bindOperation(describeLocationNfsOperation()),
      /** Provides details about how an DataSync transfer location for an object storage system is configured. */
      describeLocationObjectStorage: bindOperation(
        describeLocationObjectStorageOperation(),
      ),
      /** Provides details about how an DataSync transfer location for an S3 bucket is configured. */
      describeLocationS3: bindOperation(describeLocationS3Operation()),
      /** Provides details about how an DataSync transfer location for a Server Message Block (SMB) file server is configured. */
      describeLocationSmb: bindOperation(describeLocationSmbOperation()),
      /** Provides information about a task, which defines where and how DataSync transfers your data. */
      describeTask: bindOperation(describeTaskOperation()),
      /** Provides information about an execution of your DataSync task. You can use this operation to help monitor the progress of an ongoing data transfer or check the results of the transfer. */
      describeTaskExecution: bindOperation(describeTaskExecutionOperation()),
      /** Returns a list of DataSync agents that belong to an Amazon Web Services account in the Amazon Web Services Region specified in the request. This call returns one page. Use listAgentsPages to read subsequent pages. */
      listAgents: bindOperation(listAgentsOperationDefinition),
      /** Returns a list of source and destination locations. This call returns one page. Use listLocationsPages to read subsequent pages. */
      listLocations: bindOperation(listLocationsOperationDefinition),
      /** Returns all the tags associated with an Amazon Web Services resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Returns a list of executions for an DataSync transfer task. This call returns one page. Use listTaskExecutionsPages to read subsequent pages. */
      listTaskExecutions: bindOperation(listTaskExecutionsOperationDefinition),
      /** Returns a list of the DataSync tasks you created. This call returns one page. Use listTasksPages to read subsequent pages. */
      listTasks: bindOperation(listTasksOperationDefinition),
      /** Starts an DataSync transfer task. For each task, you can only run one task execution at a time. */
      startTaskExecution: bindOperation(startTaskExecutionOperation()),
      /** Applies a tag to an Amazon Web Services resource. Tags are key-value pairs that can help you manage, filter, and search for your resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the name of an DataSync agent. Success means AWS accepted the request. */
      updateAgent: bindOperation(updateAgentOperation()),
      /** Modifies the following configurations of the Microsoft Azure Blob Storage transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationAzureBlob: bindOperation(
        updateLocationAzureBlobOperation(),
      ),
      /** Modifies the following configuration parameters of the Amazon EFS transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationEfs: bindOperation(updateLocationEfsOperation()),
      /** Modifies the following configuration parameters of the Amazon FSx for Lustre transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationFsxLustre: bindOperation(
        updateLocationFsxLustreOperation(),
      ),
      /** Modifies the following configuration parameters of the Amazon FSx for NetApp ONTAP transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationFsxOntap: bindOperation(updateLocationFsxOntapOperation()),
      /** Modifies the following configuration parameters of the Amazon FSx for OpenZFS transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationFsxOpenZfs: bindOperation(
        updateLocationFsxOpenZfsOperation(),
      ),
      /** Modifies the following configuration parameters of the Amazon FSx for Windows File Server transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationFsxWindows: bindOperation(
        updateLocationFsxWindowsOperation(),
      ),
      /** Modifies the following configuration parameters of the Hadoop Distributed File System (HDFS) transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationHdfs: bindOperation(updateLocationHdfsOperation()),
      /** Modifies the following configuration parameters of the Network File System (NFS) transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationNfs: bindOperation(updateLocationNfsOperation()),
      /** Modifies the following configuration parameters of the object storage transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationObjectStorage: bindOperation(
        updateLocationObjectStorageOperation(),
      ),
      /** Modifies the following configuration parameters of the Amazon S3 transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationS3: bindOperation(updateLocationS3Operation()),
      /** Modifies the following configuration parameters of the Server Message Block (SMB) transfer location that you're using with DataSync. Success means AWS accepted the request. */
      updateLocationSmb: bindOperation(updateLocationSmbOperation()),
      /** Updates the configuration of a task, which defines where and how DataSync transfers your data. Success means AWS accepted the request. */
      updateTask: bindOperation(updateTaskOperation()),
      /** Updates the configuration of a running DataSync task execution. Success means AWS accepted the request. */
      updateTaskExecution: bindOperation(updateTaskExecutionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentsPages: bindOperationPages(listAgentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLocationsPages: bindOperationPages(listLocationsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTaskExecutionsPages: bindOperationPages(
        listTaskExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTasksPages: bindOperationPages(listTasksOperationDefinition),
    };
  },
);
