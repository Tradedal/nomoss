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
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelExportTaskInput as Schemas_CancelExportTaskInput,
  CancelExportTaskResponseContent as Schemas_CancelExportTaskResponseContent,
  CancelImportTaskInput as Schemas_CancelImportTaskInput,
  CancelImportTaskResponseContent as Schemas_CancelImportTaskResponseContent,
  CancelQueryInput as Schemas_CancelQueryInput,
  ConflictException as Schemas_ConflictException,
  CreateGraphInput as Schemas_CreateGraphInput,
  CreateGraphResponseContent as Schemas_CreateGraphResponseContent,
  CreateGraphSnapshotInput as Schemas_CreateGraphSnapshotInput,
  CreateGraphSnapshotResponseContent as Schemas_CreateGraphSnapshotResponseContent,
  CreateGraphUsingImportTaskInput as Schemas_CreateGraphUsingImportTaskInput,
  CreateGraphUsingImportTaskResponseContent as Schemas_CreateGraphUsingImportTaskResponseContent,
  CreatePrivateGraphEndpointInput as Schemas_CreatePrivateGraphEndpointInput,
  CreatePrivateGraphEndpointResponseContent as Schemas_CreatePrivateGraphEndpointResponseContent,
  DeleteGraphInput as Schemas_DeleteGraphInput,
  DeleteGraphResponseContent as Schemas_DeleteGraphResponseContent,
  DeleteGraphSnapshotInput as Schemas_DeleteGraphSnapshotInput,
  DeleteGraphSnapshotResponseContent as Schemas_DeleteGraphSnapshotResponseContent,
  DeletePrivateGraphEndpointInput as Schemas_DeletePrivateGraphEndpointInput,
  DeletePrivateGraphEndpointResponseContent as Schemas_DeletePrivateGraphEndpointResponseContent,
  ExecuteQueryInput as Schemas_ExecuteQueryInput,
  GetExportTaskInput as Schemas_GetExportTaskInput,
  GetExportTaskResponseContent as Schemas_GetExportTaskResponseContent,
  GetGraphInput as Schemas_GetGraphInput,
  GetGraphResponseContent as Schemas_GetGraphResponseContent,
  GetGraphSnapshotInput as Schemas_GetGraphSnapshotInput,
  GetGraphSnapshotResponseContent as Schemas_GetGraphSnapshotResponseContent,
  GetGraphSummaryInput as Schemas_GetGraphSummaryInput,
  GetGraphSummaryResponseContent as Schemas_GetGraphSummaryResponseContent,
  GetImportTaskInput as Schemas_GetImportTaskInput,
  GetImportTaskResponseContent as Schemas_GetImportTaskResponseContent,
  GetPrivateGraphEndpointInput as Schemas_GetPrivateGraphEndpointInput,
  GetPrivateGraphEndpointResponseContent as Schemas_GetPrivateGraphEndpointResponseContent,
  GetQueryInput as Schemas_GetQueryInput,
  GetQueryResponseContent as Schemas_GetQueryResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListExportTasksInput as Schemas_ListExportTasksInput,
  ListExportTasksResponseContent as Schemas_ListExportTasksResponseContent,
  ListGraphSnapshotsInput as Schemas_ListGraphSnapshotsInput,
  ListGraphSnapshotsResponseContent as Schemas_ListGraphSnapshotsResponseContent,
  ListGraphsInput as Schemas_ListGraphsInput,
  ListGraphsResponseContent as Schemas_ListGraphsResponseContent,
  ListImportTasksInput as Schemas_ListImportTasksInput,
  ListImportTasksResponseContent as Schemas_ListImportTasksResponseContent,
  ListPrivateGraphEndpointsInput as Schemas_ListPrivateGraphEndpointsInput,
  ListPrivateGraphEndpointsResponseContent as Schemas_ListPrivateGraphEndpointsResponseContent,
  ListQueriesInput as Schemas_ListQueriesInput,
  ListQueriesResponseContent as Schemas_ListQueriesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResetGraphInput as Schemas_ResetGraphInput,
  ResetGraphResponseContent as Schemas_ResetGraphResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreGraphFromSnapshotInput as Schemas_RestoreGraphFromSnapshotInput,
  RestoreGraphFromSnapshotResponseContent as Schemas_RestoreGraphFromSnapshotResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartExportTaskInput as Schemas_StartExportTaskInput,
  StartExportTaskResponseContent as Schemas_StartExportTaskResponseContent,
  StartGraphInput as Schemas_StartGraphInput,
  StartGraphResponseContent as Schemas_StartGraphResponseContent,
  StartImportTaskInput as Schemas_StartImportTaskInput,
  StartImportTaskResponseContent as Schemas_StartImportTaskResponseContent,
  StopGraphInput as Schemas_StopGraphInput,
  StopGraphResponseContent as Schemas_StopGraphResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UnprocessableException as Schemas_UnprocessableException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateGraphInput as Schemas_UpdateGraphInput,
  UpdateGraphResponseContent as Schemas_UpdateGraphResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_ConflictException,
};

const neptuneGraphErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const neptuneGraphErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const neptuneGraphErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const neptuneGraphErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const neptuneGraphErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const neptuneGraphErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const neptuneGraphErrorUnprocessableException = {
  name: "UnprocessableException",
  retryable: null,
  schema: Schemas_UnprocessableException,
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
      params: Schemas_CancelExportTaskInput.mapFields(
        FxStruct_pick(["taskIdentifier"]),
      ),
    },
    input: Schemas_CancelExportTaskInput,
    output: Schemas_CancelExportTaskResponseContent,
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
      params: Schemas_CancelImportTaskInput.mapFields(
        FxStruct_pick(["taskIdentifier"]),
      ),
    },
    input: Schemas_CancelImportTaskInput,
    output: Schemas_CancelImportTaskResponseContent,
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
      params: Schemas_CancelQueryInput.mapFields(FxStruct_pick(["queryId"])),
      headers: Schemas_CancelQueryInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_CancelQueryInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateGraphInput.mapFields(
        FxStruct_pick([
          "graphName",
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
    input: Schemas_CreateGraphInput,
    output: Schemas_CreateGraphResponseContent,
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
      payload: Schemas_CreateGraphSnapshotInput.mapFields(
        FxStruct_pick(["snapshotName", "graphIdentifier", "tags"]),
      ),
    },
    input: Schemas_CreateGraphSnapshotInput,
    output: Schemas_CreateGraphSnapshotResponseContent,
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
      payload: Schemas_CreateGraphUsingImportTaskInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateGraphUsingImportTaskInput,
    output: Schemas_CreateGraphUsingImportTaskResponseContent,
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
      params: Schemas_CreatePrivateGraphEndpointInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      payload: Schemas_CreatePrivateGraphEndpointInput.mapFields(
        FxStruct_pick(["vpcSecurityGroupIds", "vpcId", "subnetIds"]),
      ),
    },
    input: Schemas_CreatePrivateGraphEndpointInput,
    output: Schemas_CreatePrivateGraphEndpointResponseContent,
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
      params: Schemas_DeleteGraphInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      query: Schemas_DeleteGraphInput.mapFields(
        FxStruct_pick(["skipSnapshot"]),
      ),
    },
    input: Schemas_DeleteGraphInput,
    output: Schemas_DeleteGraphResponseContent,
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
      params: Schemas_DeleteGraphSnapshotInput.mapFields(
        FxStruct_pick(["snapshotIdentifier"]),
      ),
    },
    input: Schemas_DeleteGraphSnapshotInput,
    output: Schemas_DeleteGraphSnapshotResponseContent,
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
      params: Schemas_DeletePrivateGraphEndpointInput.mapFields(
        FxStruct_pick(["vpcId", "graphIdentifier"]),
      ),
    },
    input: Schemas_DeletePrivateGraphEndpointInput,
    output: Schemas_DeletePrivateGraphEndpointResponseContent,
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
      headers: Schemas_ExecuteQueryInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      payload: Schemas_ExecuteQueryInput.mapFields(
        FxStruct_pick([
          "planCache",
          "explain",
          "language",
          "query",
          "parameters",
          "queryTimeoutMilliseconds",
        ]),
      ),
    },
    input: Schemas_ExecuteQueryInput,
    output: HttpApiSchema_StreamUint8Array({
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
      params: Schemas_GetExportTaskInput.mapFields(
        FxStruct_pick(["taskIdentifier"]),
      ),
    },
    input: Schemas_GetExportTaskInput,
    output: Schemas_GetExportTaskResponseContent,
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
      params: Schemas_GetGraphInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_GetGraphInput,
    output: Schemas_GetGraphResponseContent,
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
      params: Schemas_GetGraphSnapshotInput.mapFields(
        FxStruct_pick(["snapshotIdentifier"]),
      ),
    },
    input: Schemas_GetGraphSnapshotInput,
    output: Schemas_GetGraphSnapshotResponseContent,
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
      query: Schemas_GetGraphSummaryInput.mapFields(FxStruct_pick(["mode"])),
      headers: Schemas_GetGraphSummaryInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_GetGraphSummaryInput,
    output: Schemas_GetGraphSummaryResponseContent,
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
      params: Schemas_GetImportTaskInput.mapFields(
        FxStruct_pick(["taskIdentifier"]),
      ),
    },
    input: Schemas_GetImportTaskInput,
    output: Schemas_GetImportTaskResponseContent,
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
      params: Schemas_GetPrivateGraphEndpointInput.mapFields(
        FxStruct_pick(["vpcId", "graphIdentifier"]),
      ),
    },
    input: Schemas_GetPrivateGraphEndpointInput,
    output: Schemas_GetPrivateGraphEndpointResponseContent,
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
      params: Schemas_GetQueryInput.mapFields(FxStruct_pick(["queryId"])),
      headers: Schemas_GetQueryInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_GetQueryInput,
    output: Schemas_GetQueryResponseContent,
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
      query: Schemas_ListExportTasksInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "graphIdentifier"]),
      ),
    },
    input: Schemas_ListExportTasksInput,
    output: Schemas_ListExportTasksResponseContent,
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
      query: Schemas_ListGraphSnapshotsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "graphIdentifier"]),
      ),
    },
    input: Schemas_ListGraphSnapshotsInput,
    output: Schemas_ListGraphSnapshotsResponseContent,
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
      query: Schemas_ListGraphsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListGraphsInput,
    output: Schemas_ListGraphsResponseContent,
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
      query: Schemas_ListImportTasksInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "graphIdentifier"]),
      ),
    },
    input: Schemas_ListImportTasksInput,
    output: Schemas_ListImportTasksResponseContent,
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
      params: Schemas_ListPrivateGraphEndpointsInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      query: Schemas_ListPrivateGraphEndpointsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPrivateGraphEndpointsInput,
    output: Schemas_ListPrivateGraphEndpointsResponseContent,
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
      query: Schemas_ListQueriesInput.mapFields(
        FxStruct_pick(["maxResults", "state"]),
      ),
      headers: Schemas_ListQueriesInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_ListQueriesInput,
    output: Schemas_ListQueriesResponseContent,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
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
      params: Schemas_ResetGraphInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      payload: Schemas_ResetGraphInput.mapFields(
        FxStruct_pick(["skipSnapshot"]),
      ),
    },
    input: Schemas_ResetGraphInput,
    output: Schemas_ResetGraphResponseContent,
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
      params: Schemas_RestoreGraphFromSnapshotInput.mapFields(
        FxStruct_pick(["snapshotIdentifier"]),
      ),
      payload: Schemas_RestoreGraphFromSnapshotInput.mapFields(
        FxStruct_pick([
          "graphName",
          "replicaCount",
          "provisionedMemory",
          "deletionProtection",
          "tags",
          "publicConnectivity",
        ]),
      ),
    },
    input: Schemas_RestoreGraphFromSnapshotInput,
    output: Schemas_RestoreGraphFromSnapshotResponseContent,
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
      payload: Schemas_StartExportTaskInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_StartExportTaskInput,
    output: Schemas_StartExportTaskResponseContent,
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
      params: Schemas_StartGraphInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_StartGraphInput,
    output: Schemas_StartGraphResponseContent,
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
      params: Schemas_StartImportTaskInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      payload: Schemas_StartImportTaskInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_StartImportTaskInput,
    output: Schemas_StartImportTaskResponseContent,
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
      params: Schemas_StopGraphInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
    },
    input: Schemas_StopGraphInput,
    output: Schemas_StopGraphResponseContent,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateGraphInput.mapFields(
        FxStruct_pick(["graphIdentifier"]),
      ),
      payload: Schemas_UpdateGraphInput.mapFields(
        FxStruct_pick([
          "provisionedMemory",
          "publicConnectivity",
          "deletionProtection",
        ]),
      ),
    },
    input: Schemas_UpdateGraphInput,
    output: Schemas_UpdateGraphResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(cancelExportTaskOperation()),
  );

/** Deletes the specified import task. */
export const makeCancelImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(cancelImportTaskOperation()),
  );

/** Cancels a specified query. Success means AWS accepted the request. */
export const makeCancelQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(cancelQueryOperation()),
  );

/** Creates a new Neptune Analytics graph. */
export const makeCreateGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(createGraphOperation()),
  );

/** Creates a snapshot of the specific graph. */
export const makeCreateGraphSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(createGraphSnapshotOperation()),
  );

/** Creates a new Neptune Analytics graph and imports data into it, either from Amazon Simple Storage Service (S3) or from a Neptune database or a Neptune database snapshot. */
export const makeCreateGraphUsingImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      createGraphUsingImportTaskOperation(),
    ),
  );

/** Create a private graph endpoint to allow private access to the graph from within a VPC. You can attach security groups to the private graph endpoint. */
export const makeCreatePrivateGraphEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      createPrivateGraphEndpointOperation(),
    ),
  );

/** Deletes the specified graph. Graphs cannot be deleted if delete-protection is enabled. */
export const makeDeleteGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(deleteGraphOperation()),
  );

/** Deletes the specified graph snapshot. */
export const makeDeleteGraphSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(deleteGraphSnapshotOperation()),
  );

/** Deletes a private graph endpoint. */
export const makeDeletePrivateGraphEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      deletePrivateGraphEndpointOperation(),
    ),
  );

/** Execute an openCypher query. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeExecuteQuery = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(neptuneGraphService)(executeQueryOperation()),
      FxEffect_map((response) => ({ payload: response })),
    ),
  );

/** Retrieves a specified export task. */
export const makeGetExportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getExportTaskOperation()),
  );

/** Gets information about a specified graph. */
export const makeGetGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getGraphOperation()),
  );

/** Retrieves a specified graph snapshot. */
export const makeGetGraphSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getGraphSnapshotOperation()),
  );

/** Gets a graph summary for a property graph. */
export const makeGetGraphSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getGraphSummaryOperation()),
  );

/** Retrieves a specified import task. */
export const makeGetImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getImportTaskOperation()),
  );

/** Retrieves information about a specified private endpoint. */
export const makeGetPrivateGraphEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getPrivateGraphEndpointOperation()),
  );

/** Retrieves the status of a specified query. */
export const makeGetQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(getQueryOperation()),
  );

/** Retrieves a list of export tasks. This call returns one page. Use listExportTasksPages to read subsequent pages. */
export const makeListExportTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listExportTasksOperation()),
  );

/** Lists available snapshots of a specified Neptune Analytics graph. This call returns one page. Use listGraphSnapshotsPages to read subsequent pages. */
export const makeListGraphSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listGraphSnapshotsOperation()),
  );

/** Lists available Neptune Analytics graphs. This call returns one page. Use listGraphsPages to read subsequent pages. */
export const makeListGraphs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listGraphsOperation()),
  );

/** Lists import tasks. This call returns one page. Use listImportTasksPages to read subsequent pages. */
export const makeListImportTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listImportTasksOperation()),
  );

/** Lists private endpoints for a specified Neptune Analytics graph. This call returns one page. Use listPrivateGraphEndpointsPages to read subsequent pages. */
export const makeListPrivateGraphEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(
      listPrivateGraphEndpointsOperation(),
    ),
  );

/** Lists active openCypher queries. */
export const makeListQueries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listQueriesOperation()),
  );

/** Lists tags associated with a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(listTagsForResourceOperation()),
  );

/** Empties the data from a specified Neptune Analytics graph. */
export const makeResetGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(resetGraphOperation()),
  );

/** Restores a graph from a snapshot. */
export const makeRestoreGraphFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(restoreGraphFromSnapshotOperation()),
  );

/** Export data from an existing Neptune Analytics graph to Amazon S3. The graph state should be AVAILABLE. */
export const makeStartExportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(startExportTaskOperation()),
  );

/** Starts the specific graph. */
export const makeStartGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(startGraphOperation()),
  );

/** Import data into existing Neptune Analytics graph from Amazon Simple Storage Service (S3). The graph needs to be empty and in the AVAILABLE state. */
export const makeStartImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(startImportTaskOperation()),
  );

/** Stops the specific graph. */
export const makeStopGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(stopGraphOperation()),
  );

/** Adds tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(untagResourceOperation()),
  );

/** Updates the configuration of a specified Neptune Analytics graph */
export const makeUpdateGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneGraphService)(updateGraphOperation()),
  );

/** The makeNeptuneGraphClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNeptuneGraphClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
      executeQuery: FxFunction_flow(
        bindStreamingOperation(executeQueryOperation()),
        FxEffect_map((response) => ({ payload: response })),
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
      getPrivateGraphEndpoint: bindOperation(
        getPrivateGraphEndpointOperation(),
      ),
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
  },
);
