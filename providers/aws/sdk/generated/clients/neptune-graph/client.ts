import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import { Empty, StreamUint8Array } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  CancelExportTaskInput,
  CancelExportTaskResponseContent,
  CancelImportTaskInput,
  CancelImportTaskResponseContent,
  CancelQueryInput,
  ConflictException,
  CreateGraphInput,
  CreateGraphResponseContent,
  CreateGraphSnapshotInput,
  CreateGraphSnapshotResponseContent,
  CreateGraphUsingImportTaskInput,
  CreateGraphUsingImportTaskResponseContent,
  CreatePrivateGraphEndpointInput,
  CreatePrivateGraphEndpointResponseContent,
  DeleteGraphInput,
  DeleteGraphResponseContent,
  DeleteGraphSnapshotInput,
  DeleteGraphSnapshotResponseContent,
  DeletePrivateGraphEndpointInput,
  DeletePrivateGraphEndpointResponseContent,
  ExecuteQueryInput,
  GetExportTaskInput,
  GetExportTaskResponseContent,
  GetGraphInput,
  GetGraphResponseContent,
  GetGraphSnapshotInput,
  GetGraphSnapshotResponseContent,
  GetGraphSummaryInput,
  GetGraphSummaryResponseContent,
  GetImportTaskInput,
  GetImportTaskResponseContent,
  GetPrivateGraphEndpointInput,
  GetPrivateGraphEndpointResponseContent,
  GetQueryInput,
  GetQueryResponseContent,
  InternalServerException,
  ListExportTasksInput,
  ListExportTasksResponseContent,
  ListGraphSnapshotsInput,
  ListGraphSnapshotsResponseContent,
  ListGraphsInput,
  ListGraphsResponseContent,
  ListImportTasksInput,
  ListImportTasksResponseContent,
  ListPrivateGraphEndpointsInput,
  ListPrivateGraphEndpointsResponseContent,
  ListQueriesInput,
  ListQueriesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResetGraphInput,
  ResetGraphResponseContent,
  ResourceNotFoundException,
  RestoreGraphFromSnapshotInput,
  RestoreGraphFromSnapshotResponseContent,
  ServiceQuotaExceededException,
  StartExportTaskInput,
  StartExportTaskResponseContent,
  StartGraphInput,
  StartGraphResponseContent,
  StartImportTaskInput,
  StartImportTaskResponseContent,
  StopGraphInput,
  StopGraphResponseContent,
  TagResourceInput,
  ThrottlingException,
  UnprocessableException,
  UntagResourceInput,
  UpdateGraphInput,
  UpdateGraphResponseContent,
  ValidationException,
} from "./schemas.js";

export const neptuneGraphService: AwsServiceDefinition = {
  service: "com.amazonaws.neptunegraph#AmazonNeptuneGraph",
  version: "2023-11-29",
  protocol: "restJson1",
  signingName: "neptune-graph",
  routes: [
    {
      operations: [
        "CancelExportTask",
        "CancelImportTask",
        "CreateGraph",
        "CreateGraphSnapshot",
        "CreateGraphUsingImportTask",
        "CreatePrivateGraphEndpoint",
        "DeleteGraph",
        "DeleteGraphSnapshot",
        "DeletePrivateGraphEndpoint",
        "GetExportTask",
        "GetGraph",
        "GetGraphSnapshot",
        "GetImportTask",
        "GetPrivateGraphEndpoint",
        "ListExportTasks",
        "ListGraphs",
        "ListGraphSnapshots",
        "ListImportTasks",
        "ListPrivateGraphEndpoints",
        "ListTagsForResource",
        "ResetGraph",
        "RestoreGraphFromSnapshot",
        "StartExportTask",
        "StartGraph",
        "StartImportTask",
        "StopGraph",
        "TagResource",
        "UntagResource",
        "UpdateGraph",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://neptune-graph.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://neptune-graph.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://neptune-graph.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://neptune-graph.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://neptune-graph.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://neptune-graph.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://neptune-graph-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://neptune-graph-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://neptune-graph-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://neptune-graph-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://neptune-graph-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://neptune-graph-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://neptune-graph.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://neptune-graph.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://neptune-graph.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://neptune-graph.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://neptune-graph.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://neptune-graph.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://neptune-graph-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://neptune-graph-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://neptune-graph-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://neptune-graph-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://neptune-graph-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://neptune-graph-fips.{region}.api.amazonwebservices.eu",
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
    },
    {
      operations: [
        "CancelQuery",
        "ExecuteQuery",
        "GetGraphSummary",
        "GetQuery",
        "ListQueries",
      ],
      routes: {
        standard: [
          {
            locations: ["aws"],
            url: "https://af-south-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-east-1"],
            url: "https://ap-east-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-east-2"],
            url: "https://ap-east-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-northeast-1"],
            url: "https://ap-northeast-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-northeast-2"],
            url: "https://ap-northeast-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-northeast-3"],
            url: "https://ap-northeast-3.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-south-1"],
            url: "https://ap-south-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-south-2"],
            url: "https://ap-south-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-1"],
            url: "https://ap-southeast-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-2"],
            url: "https://ap-southeast-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-3"],
            url: "https://ap-southeast-3.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-4"],
            url: "https://ap-southeast-4.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-5"],
            url: "https://ap-southeast-5.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-6"],
            url: "https://ap-southeast-6.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ap-southeast-7"],
            url: "https://ap-southeast-7.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ca-central-1"],
            url: "https://ca-central-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["ca-west-1"],
            url: "https://ca-west-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-central-1"],
            url: "https://eu-central-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-central-2"],
            url: "https://eu-central-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-north-1"],
            url: "https://eu-north-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-south-1"],
            url: "https://eu-south-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-south-2"],
            url: "https://eu-south-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-west-1"],
            url: "https://eu-west-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-west-2"],
            url: "https://eu-west-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["eu-west-3"],
            url: "https://eu-west-3.neptune-graph.amazonaws.com",
          },
          {
            locations: ["il-central-1"],
            url: "https://il-central-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["me-central-1"],
            url: "https://me-central-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["me-south-1"],
            url: "https://me-south-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["mx-central-1"],
            url: "https://mx-central-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["sa-east-1"],
            url: "https://sa-east-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["us-east-1"],
            url: "https://us-east-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["us-east-2"],
            url: "https://us-east-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["us-west-1"],
            url: "https://us-west-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["us-west-2"],
            url: "https://us-west-2.neptune-graph.amazonaws.com",
          },
          {
            locations: ["aws-global"],
            url: "https://aws-global.neptune-graph.amazonaws.com",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://us-gov-west-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["us-gov-east-1"],
            url: "https://us-gov-east-1.neptune-graph.amazonaws.com",
          },
          {
            locations: ["aws-us-gov-global"],
            url: "https://aws-us-gov-global.neptune-graph.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://cn-north-1.neptune-graph.amazonaws.com.cn",
          },
          {
            locations: ["cn-northwest-1"],
            url: "https://cn-northwest-1.neptune-graph.amazonaws.com.cn",
          },
          {
            locations: ["aws-cn-global"],
            url: "https://aws-cn-global.neptune-graph.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://us-iso-east-1.neptune-graph.c2s.ic.gov",
          },
          {
            locations: ["us-iso-west-1"],
            url: "https://us-iso-west-1.neptune-graph.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-global"],
            url: "https://aws-iso-global.neptune-graph.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://us-isob-east-1.neptune-graph.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-b-global"],
            url: "https://aws-iso-b-global.neptune-graph.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://aws-iso-f-global.neptune-graph.csp.hci.ic.gov",
          },
          {
            locations: ["us-isof-east-1"],
            url: "https://us-isof-east-1.neptune-graph.csp.hci.ic.gov",
          },
          {
            locations: ["us-isof-south-1"],
            url: "https://us-isof-south-1.neptune-graph.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://eusc-de-east-1.neptune-graph.amazonaws.eu",
          },
        ],
        fips: [],
        dualStack: [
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
            url: "https://neptune-graph.{region}.on.aws",
          },
        ],
        fipsDualStack: [],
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
    },
  ],
};

const neptuneGraphErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const neptuneGraphErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const neptuneGraphErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const neptuneGraphErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const neptuneGraphErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const neptuneGraphErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const neptuneGraphErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const neptuneGraphErrorUnprocessableException = {
  name: "UnprocessableException",
  retryable: null,
  schema: UnprocessableException,
};

const cancelExportTaskOperation = () =>
  ({
    name: "CancelExportTask",
    method: "DELETE",
    path: "/exporttasks/:taskIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelExportTaskInput.mapFields(pick(["taskIdentifier"])),
    },
    input: CancelExportTaskInput,
    output: CancelExportTaskResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const cancelImportTaskOperation = () =>
  ({
    name: "CancelImportTask",
    method: "DELETE",
    path: "/importtasks/:taskIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelImportTaskInput.mapFields(pick(["taskIdentifier"])),
    },
    input: CancelImportTaskInput,
    output: CancelImportTaskResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const cancelQueryOperation = () =>
  ({
    hostPrefix: "{graphIdentifier}.",
    name: "CancelQuery",
    method: "DELETE",
    path: "/queries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelQueryInput.mapFields(pick(["queryId"])),
      headers: CancelQueryInput.mapFields(pick(["graphIdentifier"])),
    },
    input: CancelQueryInput,
    output: Empty(200),
    errors: [
      neptuneGraphErrorAccessDeniedException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const createGraphOperation = () =>
  ({
    name: "CreateGraph",
    method: "POST",
    path: "/graphs",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateGraphInput.mapFields(
        pick([
          "graphName",
          "computeConfiguration",
          "replicaCount",
          "kmsKeyIdentifier",
          "vectorSearchConfiguration",
          "provisionedMemory",
          "tags",
          "publicConnectivity",
          "deletionProtection",
        ]),
      ),
    },
    input: CreateGraphInput,
    output: CreateGraphResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorServiceQuotaExceededException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const createGraphSnapshotOperation = () =>
  ({
    name: "CreateGraphSnapshot",
    method: "POST",
    path: "/snapshots",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateGraphSnapshotInput.mapFields(
        pick(["snapshotName", "graphIdentifier", "tags"]),
      ),
    },
    input: CreateGraphSnapshotInput,
    output: CreateGraphSnapshotResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorServiceQuotaExceededException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const createGraphUsingImportTaskOperation = () =>
  ({
    name: "CreateGraphUsingImportTask",
    method: "POST",
    path: "/importtasks",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateGraphUsingImportTaskInput.mapFields(
        pick([
          "blankNodeHandling",
          "minProvisionedMemory",
          "kmsKeyIdentifier",
          "format",
          "source",
          "failOnError",
          "tags",
          "publicConnectivity",
          "deletionProtection",
          "graphName",
          "importOptions",
          "replicaCount",
          "parquetType",
          "maxProvisionedMemory",
          "roleArn",
          "vectorSearchConfiguration",
        ]),
      ),
    },
    input: CreateGraphUsingImportTaskInput,
    output: CreateGraphUsingImportTaskResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorServiceQuotaExceededException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const createPrivateGraphEndpointOperation = () =>
  ({
    name: "CreatePrivateGraphEndpoint",
    method: "POST",
    path: "/graphs/:graphIdentifier/endpoints/",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreatePrivateGraphEndpointInput.mapFields(
        pick(["graphIdentifier"]),
      ),
      payload: CreatePrivateGraphEndpointInput.mapFields(
        pick(["vpcSecurityGroupIds", "vpcId", "subnetIds"]),
      ),
    },
    input: CreatePrivateGraphEndpointInput,
    output: CreatePrivateGraphEndpointResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorServiceQuotaExceededException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const deleteGraphOperation = () =>
  ({
    name: "DeleteGraph",
    method: "DELETE",
    path: "/graphs/:graphIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteGraphInput.mapFields(pick(["graphIdentifier"])),
      query: DeleteGraphInput.mapFields(pick(["skipSnapshot"])),
    },
    input: DeleteGraphInput,
    output: DeleteGraphResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const deleteGraphSnapshotOperation = () =>
  ({
    name: "DeleteGraphSnapshot",
    method: "DELETE",
    path: "/snapshots/:snapshotIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteGraphSnapshotInput.mapFields(pick(["snapshotIdentifier"])),
    },
    input: DeleteGraphSnapshotInput,
    output: DeleteGraphSnapshotResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const deletePrivateGraphEndpointOperation = () =>
  ({
    name: "DeletePrivateGraphEndpoint",
    method: "DELETE",
    path: "/graphs/:graphIdentifier/endpoints/:vpcId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePrivateGraphEndpointInput.mapFields(
        pick(["vpcId", "graphIdentifier"]),
      ),
    },
    input: DeletePrivateGraphEndpointInput,
    output: DeletePrivateGraphEndpointResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const executeQueryOperation = () =>
  ({
    hostPrefix: "{graphIdentifier}.",
    name: "ExecuteQuery",
    method: "POST",
    path: "/queries",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: ExecuteQueryInput.mapFields(pick(["graphIdentifier"])),
      payload: ExecuteQueryInput.mapFields(
        pick([
          "planCache",
          "explain",
          "language",
          "query",
          "parameters",
          "queryTimeoutMilliseconds",
        ]),
      ),
    },
    input: ExecuteQueryInput,
    output: StreamUint8Array({
      contentType: "application/octet-stream",
    }),
    errors: [
      neptuneGraphErrorAccessDeniedException,
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorUnprocessableException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getExportTaskOperation = () =>
  ({
    name: "GetExportTask",
    method: "GET",
    path: "/exporttasks/:taskIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetExportTaskInput.mapFields(pick(["taskIdentifier"])),
    },
    input: GetExportTaskInput,
    output: GetExportTaskResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getGraphOperation = () =>
  ({
    name: "GetGraph",
    method: "GET",
    path: "/graphs/:graphIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGraphInput.mapFields(pick(["graphIdentifier"])),
    },
    input: GetGraphInput,
    output: GetGraphResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getGraphSnapshotOperation = () =>
  ({
    name: "GetGraphSnapshot",
    method: "GET",
    path: "/snapshots/:snapshotIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGraphSnapshotInput.mapFields(pick(["snapshotIdentifier"])),
    },
    input: GetGraphSnapshotInput,
    output: GetGraphSnapshotResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getGraphSummaryOperation = () =>
  ({
    hostPrefix: "{graphIdentifier}.",
    name: "GetGraphSummary",
    method: "GET",
    path: "/summary",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetGraphSummaryInput.mapFields(pick(["mode"])),
      headers: GetGraphSummaryInput.mapFields(pick(["graphIdentifier"])),
    },
    input: GetGraphSummaryInput,
    output: GetGraphSummaryResponseContent,
    errors: [
      neptuneGraphErrorAccessDeniedException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getImportTaskOperation = () =>
  ({
    name: "GetImportTask",
    method: "GET",
    path: "/importtasks/:taskIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetImportTaskInput.mapFields(pick(["taskIdentifier"])),
    },
    input: GetImportTaskInput,
    output: GetImportTaskResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getPrivateGraphEndpointOperation = () =>
  ({
    name: "GetPrivateGraphEndpoint",
    method: "GET",
    path: "/graphs/:graphIdentifier/endpoints/:vpcId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPrivateGraphEndpointInput.mapFields(
        pick(["vpcId", "graphIdentifier"]),
      ),
    },
    input: GetPrivateGraphEndpointInput,
    output: GetPrivateGraphEndpointResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const getQueryOperation = () =>
  ({
    hostPrefix: "{graphIdentifier}.",
    name: "GetQuery",
    method: "GET",
    path: "/queries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryInput.mapFields(pick(["queryId"])),
      headers: GetQueryInput.mapFields(pick(["graphIdentifier"])),
    },
    input: GetQueryInput,
    output: GetQueryResponseContent,
    errors: [
      neptuneGraphErrorAccessDeniedException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const listExportTasksOperation = () =>
  ({
    name: "ListExportTasks",
    method: "GET",
    path: "/exporttasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListExportTasksInput.mapFields(
        pick(["nextToken", "maxResults", "graphIdentifier"]),
      ),
    },
    input: ListExportTasksInput,
    output: ListExportTasksResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const listGraphSnapshotsOperation = () =>
  ({
    name: "ListGraphSnapshots",
    method: "GET",
    path: "/snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListGraphSnapshotsInput.mapFields(
        pick(["nextToken", "maxResults", "graphIdentifier"]),
      ),
    },
    input: ListGraphSnapshotsInput,
    output: ListGraphSnapshotsResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const listGraphsOperation = () =>
  ({
    name: "ListGraphs",
    method: "GET",
    path: "/graphs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListGraphsInput.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListGraphsInput,
    output: ListGraphsResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
    ],
  }) as const;

const listImportTasksOperation = () =>
  ({
    name: "ListImportTasks",
    method: "GET",
    path: "/importtasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListImportTasksInput.mapFields(
        pick(["nextToken", "maxResults", "graphIdentifier"]),
      ),
    },
    input: ListImportTasksInput,
    output: ListImportTasksResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const listPrivateGraphEndpointsOperation = () =>
  ({
    name: "ListPrivateGraphEndpoints",
    method: "GET",
    path: "/graphs/:graphIdentifier/endpoints/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPrivateGraphEndpointsInput.mapFields(
        pick(["graphIdentifier"]),
      ),
      query: ListPrivateGraphEndpointsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPrivateGraphEndpointsInput,
    output: ListPrivateGraphEndpointsResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const listQueriesOperation = () =>
  ({
    hostPrefix: "{graphIdentifier}.",
    name: "ListQueries",
    method: "GET",
    path: "/queries",
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListQueriesInput.mapFields(pick(["maxResults", "state"])),
      headers: ListQueriesInput.mapFields(pick(["graphIdentifier"])),
    },
    input: ListQueriesInput,
    output: ListQueriesResponseContent,
    errors: [
      neptuneGraphErrorAccessDeniedException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const resetGraphOperation = () =>
  ({
    name: "ResetGraph",
    method: "PUT",
    path: "/graphs/:graphIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ResetGraphInput.mapFields(pick(["graphIdentifier"])),
      payload: ResetGraphInput.mapFields(pick(["skipSnapshot"])),
    },
    input: ResetGraphInput,
    output: ResetGraphResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const restoreGraphFromSnapshotOperation = () =>
  ({
    name: "RestoreGraphFromSnapshot",
    method: "POST",
    path: "/snapshots/:snapshotIdentifier/restore",
    rest: {
      status: 201,
    },
    requestFields: {
      params: RestoreGraphFromSnapshotInput.mapFields(
        pick(["snapshotIdentifier"]),
      ),
      payload: RestoreGraphFromSnapshotInput.mapFields(
        pick([
          "graphName",
          "computeConfiguration",
          "replicaCount",
          "provisionedMemory",
          "deletionProtection",
          "tags",
          "publicConnectivity",
        ]),
      ),
    },
    input: RestoreGraphFromSnapshotInput,
    output: RestoreGraphFromSnapshotResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorServiceQuotaExceededException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const startExportTaskOperation = () =>
  ({
    name: "StartExportTask",
    method: "POST",
    path: "/exporttasks",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: StartExportTaskInput.mapFields(
        pick([
          "exportFilter",
          "parquetType",
          "roleArn",
          "kmsKeyIdentifier",
          "format",
          "destination",
          "graphIdentifier",
          "tags",
        ]),
      ),
    },
    input: StartExportTaskInput,
    output: StartExportTaskResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const startGraphOperation = () =>
  ({
    name: "StartGraph",
    method: "POST",
    path: "/graphs/:graphIdentifier/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartGraphInput.mapFields(pick(["graphIdentifier"])),
    },
    input: StartGraphInput,
    output: StartGraphResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const startImportTaskOperation = () =>
  ({
    name: "StartImportTask",
    method: "POST",
    path: "/graphs/:graphIdentifier/importtasks",
    rest: {
      status: 201,
    },
    requestFields: {
      params: StartImportTaskInput.mapFields(pick(["graphIdentifier"])),
      payload: StartImportTaskInput.mapFields(
        pick([
          "importOptions",
          "parquetType",
          "blankNodeHandling",
          "roleArn",
          "format",
          "source",
          "failOnError",
        ]),
      ),
    },
    input: StartImportTaskInput,
    output: StartImportTaskResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const stopGraphOperation = () =>
  ({
    name: "StopGraph",
    method: "POST",
    path: "/graphs/:graphIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopGraphInput.mapFields(pick(["graphIdentifier"])),
    },
    input: StopGraphInput,
    output: StopGraphResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

const updateGraphOperation = () =>
  ({
    name: "UpdateGraph",
    method: "PATCH",
    path: "/graphs/:graphIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateGraphInput.mapFields(pick(["graphIdentifier"])),
      payload: UpdateGraphInput.mapFields(
        pick([
          "computeConfiguration",
          "provisionedMemory",
          "publicConnectivity",
          "deletionProtection",
        ]),
      ),
    },
    input: UpdateGraphInput,
    output: UpdateGraphResponseContent,
    errors: [
      neptuneGraphErrorConflictException,
      neptuneGraphErrorInternalServerException,
      neptuneGraphErrorResourceNotFoundException,
      neptuneGraphErrorThrottlingException,
      neptuneGraphErrorValidationException,
    ],
  }) as const;

/** Cancel the specified export task. */
export const makeCancelExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(cancelExportTaskOperation()),
  );

/** Deletes the specified import task. */
export const makeCancelImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(cancelImportTaskOperation()),
  );

/** Cancels a specified query. Success means AWS accepted the request. */
export const makeCancelQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(cancelQueryOperation()),
  );

/** Creates a new Neptune Analytics graph. */
export const makeCreateGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(createGraphOperation()),
  );

/** Creates a snapshot of the specific graph. */
export const makeCreateGraphSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(createGraphSnapshotOperation()),
  );

/** Creates a new Neptune Analytics graph and imports data into it, either from Amazon Simple Storage Service (S3) or from a Neptune database or a Neptune database snapshot. */
export const makeCreateGraphUsingImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      createGraphUsingImportTaskOperation(),
    ),
  );

/** Create a private graph endpoint to allow private access to the graph from within a VPC. You can attach security groups to the private graph endpoint. */
export const makeCreatePrivateGraphEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      createPrivateGraphEndpointOperation(),
    ),
  );

/** Deletes the specified graph. Graphs cannot be deleted if delete-protection is enabled. */
export const makeDeleteGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(deleteGraphOperation()),
  );

/** Deletes the specified graph snapshot. */
export const makeDeleteGraphSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(deleteGraphSnapshotOperation()),
  );

/** Deletes a private graph endpoint. */
export const makeDeletePrivateGraphEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      deletePrivateGraphEndpointOperation(),
    ),
  );

/** Execute an openCypher query. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeExecuteQuery = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindStreamingOperation(neptuneGraphService)(executeQueryOperation()),
      map((response) => ({ payload: response })),
    ),
  );

/** Retrieves a specified export task. */
export const makeGetExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getExportTaskOperation()),
  );

/** Gets information about a specified graph. */
export const makeGetGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getGraphOperation()),
  );

/** Retrieves a specified graph snapshot. */
export const makeGetGraphSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getGraphSnapshotOperation()),
  );

/** Gets a graph summary for a property graph. */
export const makeGetGraphSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getGraphSummaryOperation()),
  );

/** Retrieves a specified import task. */
export const makeGetImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getImportTaskOperation()),
  );

/** Retrieves information about a specified private endpoint. */
export const makeGetPrivateGraphEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getPrivateGraphEndpointOperation()),
  );

/** Retrieves the status of a specified query. */
export const makeGetQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getQueryOperation()),
  );

/** Retrieves a list of export tasks. This call returns one page. Use listExportTasksPages to read subsequent pages. */
export const makeListExportTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listExportTasksOperation()),
  );

/** Lists available snapshots of a specified Neptune Analytics graph. This call returns one page. Use listGraphSnapshotsPages to read subsequent pages. */
export const makeListGraphSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listGraphSnapshotsOperation()),
  );

/** Lists available Neptune Analytics graphs. This call returns one page. Use listGraphsPages to read subsequent pages. */
export const makeListGraphs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listGraphsOperation()),
  );

/** Lists import tasks. This call returns one page. Use listImportTasksPages to read subsequent pages. */
export const makeListImportTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listImportTasksOperation()),
  );

/** Lists private endpoints for a specified Neptune Analytics graph. This call returns one page. Use listPrivateGraphEndpointsPages to read subsequent pages. */
export const makeListPrivateGraphEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      listPrivateGraphEndpointsOperation(),
    ),
  );

/** Lists active openCypher queries. */
export const makeListQueries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listQueriesOperation()),
  );

/** Lists tags associated with a specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listTagsForResourceOperation()),
  );

/** Empties the data from a specified Neptune Analytics graph. */
export const makeResetGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(resetGraphOperation()),
  );

/** Restores a graph from a snapshot. */
export const makeRestoreGraphFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(restoreGraphFromSnapshotOperation()),
  );

/** Export data from an existing Neptune Analytics graph to Amazon S3. The graph state should be AVAILABLE. */
export const makeStartExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(startExportTaskOperation()),
  );

/** Starts the specific graph. */
export const makeStartGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(startGraphOperation()),
  );

/** Import data into existing Neptune Analytics graph from Amazon Simple Storage Service (S3). The graph needs to be empty and in the AVAILABLE state. */
export const makeStartImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(startImportTaskOperation()),
  );

/** Stops the specific graph. */
export const makeStopGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(stopGraphOperation()),
  );

/** Adds tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(untagResourceOperation()),
  );

/** Updates the configuration of a specified Neptune Analytics graph */
export const makeUpdateGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(updateGraphOperation()),
  );

/** The makeNeptuneGraphClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNeptuneGraphClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(neptuneGraphService);
  const bindStreamingOperation =
    aws.bindStreamingOperation(neptuneGraphService);
  const bindOperationPages = aws.bindOperationPages(neptuneGraphService);
  const listExportTasksOperationDefinition = listExportTasksOperation();
  const listGraphSnapshotsOperationDefinition = listGraphSnapshotsOperation();
  const listGraphsOperationDefinition = listGraphsOperation();
  const listImportTasksOperationDefinition = listImportTasksOperation();
  const listPrivateGraphEndpointsOperationDefinition =
    listPrivateGraphEndpointsOperation();
  return {
    /** Cancel the specified export task. */
    cancelExportTask: bindOperation(cancelExportTaskOperation()),
    /** Deletes the specified import task. */
    cancelImportTask: bindOperation(cancelImportTaskOperation()),
    /** Cancels a specified query. Success means AWS accepted the request. */
    cancelQuery: bindOperation(cancelQueryOperation()),
    /** Creates a new Neptune Analytics graph. */
    createGraph: bindOperation(createGraphOperation()),
    /** Creates a snapshot of the specific graph. */
    createGraphSnapshot: bindOperation(createGraphSnapshotOperation()),
    /** Creates a new Neptune Analytics graph and imports data into it, either from Amazon Simple Storage Service (S3) or from a Neptune database or a Neptune database snapshot. */
    createGraphUsingImportTask: bindOperation(
      createGraphUsingImportTaskOperation(),
    ),
    /** Create a private graph endpoint to allow private access to the graph from within a VPC. You can attach security groups to the private graph endpoint. */
    createPrivateGraphEndpoint: bindOperation(
      createPrivateGraphEndpointOperation(),
    ),
    /** Deletes the specified graph. Graphs cannot be deleted if delete-protection is enabled. */
    deleteGraph: bindOperation(deleteGraphOperation()),
    /** Deletes the specified graph snapshot. */
    deleteGraphSnapshot: bindOperation(deleteGraphSnapshotOperation()),
    /** Deletes a private graph endpoint. */
    deletePrivateGraphEndpoint: bindOperation(
      deletePrivateGraphEndpointOperation(),
    ),
    /** Execute an openCypher query. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    executeQuery: flow(
      bindStreamingOperation(executeQueryOperation()),
      map((response) => ({ payload: response })),
    ),
    /** Retrieves a specified export task. */
    getExportTask: bindOperation(getExportTaskOperation()),
    /** Gets information about a specified graph. */
    getGraph: bindOperation(getGraphOperation()),
    /** Retrieves a specified graph snapshot. */
    getGraphSnapshot: bindOperation(getGraphSnapshotOperation()),
    /** Gets a graph summary for a property graph. */
    getGraphSummary: bindOperation(getGraphSummaryOperation()),
    /** Retrieves a specified import task. */
    getImportTask: bindOperation(getImportTaskOperation()),
    /** Retrieves information about a specified private endpoint. */
    getPrivateGraphEndpoint: bindOperation(getPrivateGraphEndpointOperation()),
    /** Retrieves the status of a specified query. */
    getQuery: bindOperation(getQueryOperation()),
    /** Retrieves a list of export tasks. This call returns one page. Use listExportTasksPages to read subsequent pages. */
    listExportTasks: bindOperation(listExportTasksOperationDefinition),
    /** Lists available snapshots of a specified Neptune Analytics graph. This call returns one page. Use listGraphSnapshotsPages to read subsequent pages. */
    listGraphSnapshots: bindOperation(listGraphSnapshotsOperationDefinition),
    /** Lists available Neptune Analytics graphs. This call returns one page. Use listGraphsPages to read subsequent pages. */
    listGraphs: bindOperation(listGraphsOperationDefinition),
    /** Lists import tasks. This call returns one page. Use listImportTasksPages to read subsequent pages. */
    listImportTasks: bindOperation(listImportTasksOperationDefinition),
    /** Lists private endpoints for a specified Neptune Analytics graph. This call returns one page. Use listPrivateGraphEndpointsPages to read subsequent pages. */
    listPrivateGraphEndpoints: bindOperation(
      listPrivateGraphEndpointsOperationDefinition,
    ),
    /** Lists active openCypher queries. */
    listQueries: bindOperation(listQueriesOperation()),
    /** Lists tags associated with a specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Empties the data from a specified Neptune Analytics graph. */
    resetGraph: bindOperation(resetGraphOperation()),
    /** Restores a graph from a snapshot. */
    restoreGraphFromSnapshot: bindOperation(
      restoreGraphFromSnapshotOperation(),
    ),
    /** Export data from an existing Neptune Analytics graph to Amazon S3. The graph state should be AVAILABLE. */
    startExportTask: bindOperation(startExportTaskOperation()),
    /** Starts the specific graph. */
    startGraph: bindOperation(startGraphOperation()),
    /** Import data into existing Neptune Analytics graph from Amazon Simple Storage Service (S3). The graph needs to be empty and in the AVAILABLE state. */
    startImportTask: bindOperation(startImportTaskOperation()),
    /** Stops the specific graph. */
    stopGraph: bindOperation(stopGraphOperation()),
    /** Adds tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the configuration of a specified Neptune Analytics graph */
    updateGraph: bindOperation(updateGraphOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportTasksPages: bindOperationPages(
      listExportTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGraphSnapshotsPages: bindOperationPages(
      listGraphSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGraphsPages: bindOperationPages(listGraphsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportTasksPages: bindOperationPages(
      listImportTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrivateGraphEndpointsPages: bindOperationPages(
      listPrivateGraphEndpointsOperationDefinition,
    ),
  };
});
