import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateBillOfMaterialsImportJobRequest as Schemas_CreateBillOfMaterialsImportJobRequest,
  CreateBillOfMaterialsImportJobResponseContent as Schemas_CreateBillOfMaterialsImportJobResponseContent,
  CreateDataIntegrationFlowRequest as Schemas_CreateDataIntegrationFlowRequest,
  CreateDataIntegrationFlowResponseContent as Schemas_CreateDataIntegrationFlowResponseContent,
  CreateDataLakeDatasetRequest as Schemas_CreateDataLakeDatasetRequest,
  CreateDataLakeDatasetResponseContent as Schemas_CreateDataLakeDatasetResponseContent,
  CreateDataLakeNamespaceRequest as Schemas_CreateDataLakeNamespaceRequest,
  CreateDataLakeNamespaceResponseContent as Schemas_CreateDataLakeNamespaceResponseContent,
  CreateInstanceRequest as Schemas_CreateInstanceRequest,
  CreateInstanceResponseContent as Schemas_CreateInstanceResponseContent,
  DeleteDataIntegrationFlowRequest as Schemas_DeleteDataIntegrationFlowRequest,
  DeleteDataIntegrationFlowResponseContent as Schemas_DeleteDataIntegrationFlowResponseContent,
  DeleteDataLakeDatasetRequest as Schemas_DeleteDataLakeDatasetRequest,
  DeleteDataLakeDatasetResponseContent as Schemas_DeleteDataLakeDatasetResponseContent,
  DeleteDataLakeNamespaceRequest as Schemas_DeleteDataLakeNamespaceRequest,
  DeleteDataLakeNamespaceResponseContent as Schemas_DeleteDataLakeNamespaceResponseContent,
  DeleteInstanceRequest as Schemas_DeleteInstanceRequest,
  DeleteInstanceResponseContent as Schemas_DeleteInstanceResponseContent,
  GetBillOfMaterialsImportJobRequest as Schemas_GetBillOfMaterialsImportJobRequest,
  GetBillOfMaterialsImportJobResponseContent as Schemas_GetBillOfMaterialsImportJobResponseContent,
  GetDataIntegrationEventRequest as Schemas_GetDataIntegrationEventRequest,
  GetDataIntegrationEventResponseContent as Schemas_GetDataIntegrationEventResponseContent,
  GetDataIntegrationFlowExecutionRequest as Schemas_GetDataIntegrationFlowExecutionRequest,
  GetDataIntegrationFlowExecutionResponseContent as Schemas_GetDataIntegrationFlowExecutionResponseContent,
  GetDataIntegrationFlowRequest as Schemas_GetDataIntegrationFlowRequest,
  GetDataIntegrationFlowResponseContent as Schemas_GetDataIntegrationFlowResponseContent,
  GetDataLakeDatasetRequest as Schemas_GetDataLakeDatasetRequest,
  GetDataLakeDatasetResponseContent as Schemas_GetDataLakeDatasetResponseContent,
  GetDataLakeNamespaceRequest as Schemas_GetDataLakeNamespaceRequest,
  GetDataLakeNamespaceResponseContent as Schemas_GetDataLakeNamespaceResponseContent,
  GetInstanceRequest as Schemas_GetInstanceRequest,
  GetInstanceResponseContent as Schemas_GetInstanceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDataIntegrationEventsRequest as Schemas_ListDataIntegrationEventsRequest,
  ListDataIntegrationEventsResponseContent as Schemas_ListDataIntegrationEventsResponseContent,
  ListDataIntegrationFlowExecutionsRequest as Schemas_ListDataIntegrationFlowExecutionsRequest,
  ListDataIntegrationFlowExecutionsResponseContent as Schemas_ListDataIntegrationFlowExecutionsResponseContent,
  ListDataIntegrationFlowsRequest as Schemas_ListDataIntegrationFlowsRequest,
  ListDataIntegrationFlowsResponseContent as Schemas_ListDataIntegrationFlowsResponseContent,
  ListDataLakeDatasetsRequest as Schemas_ListDataLakeDatasetsRequest,
  ListDataLakeDatasetsResponseContent as Schemas_ListDataLakeDatasetsResponseContent,
  ListDataLakeNamespacesRequest as Schemas_ListDataLakeNamespacesRequest,
  ListDataLakeNamespacesResponseContent as Schemas_ListDataLakeNamespacesResponseContent,
  ListInstancesRequest as Schemas_ListInstancesRequest,
  ListInstancesResponseContent as Schemas_ListInstancesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendDataIntegrationEventRequest as Schemas_SendDataIntegrationEventRequest,
  SendDataIntegrationEventResponseContent as Schemas_SendDataIntegrationEventResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDataIntegrationFlowRequest as Schemas_UpdateDataIntegrationFlowRequest,
  UpdateDataIntegrationFlowResponseContent as Schemas_UpdateDataIntegrationFlowResponseContent,
  UpdateDataLakeDatasetRequest as Schemas_UpdateDataLakeDatasetRequest,
  UpdateDataLakeDatasetResponseContent as Schemas_UpdateDataLakeDatasetResponseContent,
  UpdateDataLakeNamespaceRequest as Schemas_UpdateDataLakeNamespaceRequest,
  UpdateDataLakeNamespaceResponseContent as Schemas_UpdateDataLakeNamespaceResponseContent,
  UpdateInstanceRequest as Schemas_UpdateInstanceRequest,
  UpdateInstanceResponseContent as Schemas_UpdateInstanceResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const supplyChainService: AwsServiceDefinition = {
  service: "com.amazonaws.supplychain#GalaxyPublicAPIGateway",
  version: "2024-01-01",
  protocol: "restJson1",
  signingName: "scn",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scn.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://scn.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scn.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scn.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scn.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scn.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scn-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://scn-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scn-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scn-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scn-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scn-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scn.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://scn.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scn.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scn.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scn.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scn.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scn-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://scn-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scn-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scn-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scn-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scn-fips.{region}.api.amazonwebservices.eu",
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

const supplyChainErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const supplyChainErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const supplyChainErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const supplyChainErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const supplyChainErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const supplyChainErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const supplyChainErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createBillOfMaterialsImportJobOperation = () =>
  ({
    name: "CreateBillOfMaterialsImportJob",
    method: "POST",
    path: "/api/configuration/instances/:instanceId/bill-of-materials-import-jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBillOfMaterialsImportJobRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
      payload: Schemas_CreateBillOfMaterialsImportJobRequest.mapFields(
        FxStruct_pick(["s3uri", "clientToken"]),
      ),
    },
    input: Schemas_CreateBillOfMaterialsImportJobRequest,
    output: Schemas_CreateBillOfMaterialsImportJobResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorConflictException,
      supplyChainErrorInternalServerException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorResourceNotFoundException,
    ],
  }) as const;

const createDataIntegrationFlowOperation = () =>
  ({
    name: "CreateDataIntegrationFlow",
    method: "PUT",
    path: "/api/data-integration/instance/:instanceId/data-integration-flows/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataIntegrationFlowRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
      payload: Schemas_CreateDataIntegrationFlowRequest.mapFields(
        FxStruct_pick(["sources", "transformation", "target", "tags"]),
      ),
    },
    input: Schemas_CreateDataIntegrationFlowRequest,
    output: Schemas_CreateDataIntegrationFlowResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorConflictException,
      supplyChainErrorInternalServerException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorResourceNotFoundException,
    ],
  }) as const;

const createDataLakeDatasetOperation = () =>
  ({
    name: "CreateDataLakeDataset",
    method: "PUT",
    path: "/api/datalake/instance/:instanceId/namespaces/:namespace/datasets/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataLakeDatasetRequest.mapFields(
        FxStruct_pick(["instanceId", "namespace", "name"]),
      ),
      payload: Schemas_CreateDataLakeDatasetRequest.mapFields(
        FxStruct_pick(["schema", "description", "partitionSpec", "tags"]),
      ),
    },
    input: Schemas_CreateDataLakeDatasetRequest,
    output: Schemas_CreateDataLakeDatasetResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorConflictException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
    ],
  }) as const;

const createDataLakeNamespaceOperation = () =>
  ({
    name: "CreateDataLakeNamespace",
    method: "PUT",
    path: "/api/datalake/instance/:instanceId/namespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataLakeNamespaceRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
      payload: Schemas_CreateDataLakeNamespaceRequest.mapFields(
        FxStruct_pick(["description", "tags"]),
      ),
    },
    input: Schemas_CreateDataLakeNamespaceRequest,
    output: Schemas_CreateDataLakeNamespaceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorConflictException,
      supplyChainErrorInternalServerException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorResourceNotFoundException,
    ],
  }) as const;

const createInstanceOperation = () =>
  ({
    name: "CreateInstance",
    method: "POST",
    path: "/api/instance",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateInstanceRequest.mapFields(
        FxStruct_pick([
          "instanceName",
          "kmsKeyArn",
          "webAppDnsDomain",
          "clientToken",
          "instanceDescription",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateInstanceRequest,
    output: Schemas_CreateInstanceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorConflictException,
      supplyChainErrorInternalServerException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDataIntegrationFlowOperation = () =>
  ({
    name: "DeleteDataIntegrationFlow",
    method: "DELETE",
    path: "/api/data-integration/instance/:instanceId/data-integration-flows/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataIntegrationFlowRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
    },
    input: Schemas_DeleteDataIntegrationFlowRequest,
    output: Schemas_DeleteDataIntegrationFlowResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorValidationException,
    ],
  }) as const;

const deleteDataLakeDatasetOperation = () =>
  ({
    name: "DeleteDataLakeDataset",
    method: "DELETE",
    path: "/api/datalake/instance/:instanceId/namespaces/:namespace/datasets/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataLakeDatasetRequest.mapFields(
        FxStruct_pick(["instanceId", "namespace", "name"]),
      ),
    },
    input: Schemas_DeleteDataLakeDatasetRequest,
    output: Schemas_DeleteDataLakeDatasetResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteDataLakeNamespaceOperation = () =>
  ({
    name: "DeleteDataLakeNamespace",
    method: "DELETE",
    path: "/api/datalake/instance/:instanceId/namespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataLakeNamespaceRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
    },
    input: Schemas_DeleteDataLakeNamespaceRequest,
    output: Schemas_DeleteDataLakeNamespaceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteInstanceOperation = () =>
  ({
    name: "DeleteInstance",
    method: "DELETE",
    path: "/api/instance/:instanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInstanceRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
    },
    input: Schemas_DeleteInstanceRequest,
    output: Schemas_DeleteInstanceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getBillOfMaterialsImportJobOperation = () =>
  ({
    name: "GetBillOfMaterialsImportJob",
    method: "GET",
    path: "/api/configuration/instances/:instanceId/bill-of-materials-import-jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBillOfMaterialsImportJobRequest.mapFields(
        FxStruct_pick(["jobId", "instanceId"]),
      ),
    },
    input: Schemas_GetBillOfMaterialsImportJobRequest,
    output: Schemas_GetBillOfMaterialsImportJobResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getDataIntegrationEventOperation = () =>
  ({
    name: "GetDataIntegrationEvent",
    method: "GET",
    path: "/api-data/data-integration/instance/:instanceId/data-integration-events/:eventId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataIntegrationEventRequest.mapFields(
        FxStruct_pick(["eventId", "instanceId"]),
      ),
    },
    input: Schemas_GetDataIntegrationEventRequest,
    output: Schemas_GetDataIntegrationEventResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getDataIntegrationFlowOperation = () =>
  ({
    name: "GetDataIntegrationFlow",
    method: "GET",
    path: "/api/data-integration/instance/:instanceId/data-integration-flows/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataIntegrationFlowRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
    },
    input: Schemas_GetDataIntegrationFlowRequest,
    output: Schemas_GetDataIntegrationFlowResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getDataIntegrationFlowExecutionOperation = () =>
  ({
    name: "GetDataIntegrationFlowExecution",
    method: "GET",
    path: "/api-data/data-integration/instance/:instanceId/data-integration-flows/:flowName/executions/:executionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataIntegrationFlowExecutionRequest.mapFields(
        FxStruct_pick(["executionId", "instanceId", "flowName"]),
      ),
    },
    input: Schemas_GetDataIntegrationFlowExecutionRequest,
    output: Schemas_GetDataIntegrationFlowExecutionResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getDataLakeDatasetOperation = () =>
  ({
    name: "GetDataLakeDataset",
    method: "GET",
    path: "/api/datalake/instance/:instanceId/namespaces/:namespace/datasets/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataLakeDatasetRequest.mapFields(
        FxStruct_pick(["instanceId", "namespace", "name"]),
      ),
    },
    input: Schemas_GetDataLakeDatasetRequest,
    output: Schemas_GetDataLakeDatasetResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getDataLakeNamespaceOperation = () =>
  ({
    name: "GetDataLakeNamespace",
    method: "GET",
    path: "/api/datalake/instance/:instanceId/namespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataLakeNamespaceRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
    },
    input: Schemas_GetDataLakeNamespaceRequest,
    output: Schemas_GetDataLakeNamespaceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const getInstanceOperation = () =>
  ({
    name: "GetInstance",
    method: "GET",
    path: "/api/instance/:instanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInstanceRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
    },
    input: Schemas_GetInstanceRequest,
    output: Schemas_GetInstanceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listDataIntegrationEventsOperation = () =>
  ({
    name: "ListDataIntegrationEvents",
    method: "GET",
    path: "/api-data/data-integration/instance/:instanceId/data-integration-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataIntegrationEventsRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
      query: Schemas_ListDataIntegrationEventsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "eventType"]),
      ),
    },
    input: Schemas_ListDataIntegrationEventsRequest,
    output: Schemas_ListDataIntegrationEventsResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listDataIntegrationFlowExecutionsOperation = () =>
  ({
    name: "ListDataIntegrationFlowExecutions",
    method: "GET",
    path: "/api-data/data-integration/instance/:instanceId/data-integration-flows/:flowName/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataIntegrationFlowExecutionsRequest.mapFields(
        FxStruct_pick(["instanceId", "flowName"]),
      ),
      query: Schemas_ListDataIntegrationFlowExecutionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataIntegrationFlowExecutionsRequest,
    output: Schemas_ListDataIntegrationFlowExecutionsResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listDataIntegrationFlowsOperation = () =>
  ({
    name: "ListDataIntegrationFlows",
    method: "GET",
    path: "/api/data-integration/instance/:instanceId/data-integration-flows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataIntegrationFlowsRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
      query: Schemas_ListDataIntegrationFlowsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataIntegrationFlowsRequest,
    output: Schemas_ListDataIntegrationFlowsResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listDataLakeDatasetsOperation = () =>
  ({
    name: "ListDataLakeDatasets",
    method: "GET",
    path: "/api/datalake/instance/:instanceId/namespaces/:namespace/datasets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataLakeDatasetsRequest.mapFields(
        FxStruct_pick(["instanceId", "namespace"]),
      ),
      query: Schemas_ListDataLakeDatasetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataLakeDatasetsRequest,
    output: Schemas_ListDataLakeDatasetsResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listDataLakeNamespacesOperation = () =>
  ({
    name: "ListDataLakeNamespaces",
    method: "GET",
    path: "/api/datalake/instance/:instanceId/namespaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataLakeNamespacesRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
      query: Schemas_ListDataLakeNamespacesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataLakeNamespacesRequest,
    output: Schemas_ListDataLakeNamespacesResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listInstancesOperation = () =>
  ({
    name: "ListInstances",
    method: "GET",
    path: "/api/instance",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInstancesRequest.mapFields(
        FxStruct_pick([
          "instanceNameFilter",
          "instanceStateFilter",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListInstancesRequest,
    output: Schemas_ListInstancesResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/api/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const sendDataIntegrationEventOperation = () =>
  ({
    name: "SendDataIntegrationEvent",
    method: "POST",
    path: "/api-data/data-integration/instance/:instanceId/data-integration-events",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendDataIntegrationEventRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
      payload: Schemas_SendDataIntegrationEventRequest.mapFields(
        FxStruct_pick([
          "eventGroupId",
          "data",
          "datasetTarget",
          "clientToken",
          "eventType",
          "eventTimestamp",
        ]),
      ),
    },
    input: Schemas_SendDataIntegrationEventRequest,
    output: Schemas_SendDataIntegrationEventResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorConflictException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorServiceQuotaExceededException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/api/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/api/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateDataIntegrationFlowOperation = () =>
  ({
    name: "UpdateDataIntegrationFlow",
    method: "PATCH",
    path: "/api/data-integration/instance/:instanceId/data-integration-flows/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataIntegrationFlowRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
      payload: Schemas_UpdateDataIntegrationFlowRequest.mapFields(
        FxStruct_pick(["sources", "transformation", "target"]),
      ),
    },
    input: Schemas_UpdateDataIntegrationFlowRequest,
    output: Schemas_UpdateDataIntegrationFlowResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateDataLakeDatasetOperation = () =>
  ({
    name: "UpdateDataLakeDataset",
    method: "PATCH",
    path: "/api/datalake/instance/:instanceId/namespaces/:namespace/datasets/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataLakeDatasetRequest.mapFields(
        FxStruct_pick(["instanceId", "namespace", "name"]),
      ),
      payload: Schemas_UpdateDataLakeDatasetRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateDataLakeDatasetRequest,
    output: Schemas_UpdateDataLakeDatasetResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateDataLakeNamespaceOperation = () =>
  ({
    name: "UpdateDataLakeNamespace",
    method: "PATCH",
    path: "/api/datalake/instance/:instanceId/namespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataLakeNamespaceRequest.mapFields(
        FxStruct_pick(["instanceId", "name"]),
      ),
      payload: Schemas_UpdateDataLakeNamespaceRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateDataLakeNamespaceRequest,
    output: Schemas_UpdateDataLakeNamespaceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateInstanceOperation = () =>
  ({
    name: "UpdateInstance",
    method: "PATCH",
    path: "/api/instance/:instanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateInstanceRequest.mapFields(
        FxStruct_pick(["instanceId"]),
      ),
      payload: Schemas_UpdateInstanceRequest.mapFields(
        FxStruct_pick(["instanceName", "instanceDescription"]),
      ),
    },
    input: Schemas_UpdateInstanceRequest,
    output: Schemas_UpdateInstanceResponseContent,
    errors: [
      supplyChainErrorAccessDeniedException,
      supplyChainErrorInternalServerException,
      supplyChainErrorResourceNotFoundException,
      supplyChainErrorThrottlingException,
      supplyChainErrorValidationException,
      supplyChainErrorConflictException,
      supplyChainErrorServiceQuotaExceededException,
    ],
  }) as const;

/** CreateBillOfMaterialsImportJob creates an import job for the Product Bill Of Materials (BOM) entity. For information on the product_bom entity, see the AWS Supply Chain User Guide. */
export const makeCreateBillOfMaterialsImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(
      createBillOfMaterialsImportJobOperation(),
    ),
  );

/** Enables you to programmatically create a data pipeline to ingest data from source systems such as Amazon S3 buckets, to a predefined Amazon Web Services Supply Chain dataset (product, inbound_order) or a temporary dataset along with the data transformation query provided with the API. */
export const makeCreateDataIntegrationFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(createDataIntegrationFlowOperation()),
  );

/** Enables you to programmatically create an Amazon Web Services Supply Chain data lake dataset. Developers can create the datasets using their pre-defined or custom schema for a given instance ID, namespace, and dataset name. */
export const makeCreateDataLakeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(createDataLakeDatasetOperation()),
  );

/** Enables you to programmatically create an Amazon Web Services Supply Chain data lake namespace. Developers can create the namespaces for a given instance ID. */
export const makeCreateDataLakeNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(createDataLakeNamespaceOperation()),
  );

/** Enables you to programmatically create an Amazon Web Services Supply Chain instance by applying KMS keys and relevant information associated with the API without using the Amazon Web Services console. */
export const makeCreateInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(createInstanceOperation()),
  );

/** Enable you to programmatically delete an existing data pipeline for the provided Amazon Web Services Supply Chain instance and DataIntegrationFlow name. */
export const makeDeleteDataIntegrationFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(deleteDataIntegrationFlowOperation()),
  );

/** Enables you to programmatically delete an Amazon Web Services Supply Chain data lake dataset. Developers can delete the existing datasets for a given instance ID, namespace, and instance name. */
export const makeDeleteDataLakeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(deleteDataLakeDatasetOperation()),
  );

/** Enables you to programmatically delete an Amazon Web Services Supply Chain data lake namespace and its underling datasets. Developers can delete the existing namespaces for a given instance ID and namespace name. */
export const makeDeleteDataLakeNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(deleteDataLakeNamespaceOperation()),
  );

/** Enables you to programmatically delete an Amazon Web Services Supply Chain instance by deleting the KMS keys and relevant information associated with the API without using the Amazon Web Services console. */
export const makeDeleteInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(deleteInstanceOperation()),
  );

/** Get status and details of a BillOfMaterialsImportJob. */
export const makeGetBillOfMaterialsImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(
      getBillOfMaterialsImportJobOperation(),
    ),
  );

/** Enables you to programmatically view an Amazon Web Services Supply Chain Data Integration Event. Developers can view the eventType, eventGroupId, eventTimestamp, datasetTarget, datasetLoadExecution. */
export const makeGetDataIntegrationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(getDataIntegrationEventOperation()),
  );

/** Enables you to programmatically view a specific data pipeline for the provided Amazon Web Services Supply Chain instance and DataIntegrationFlow name. */
export const makeGetDataIntegrationFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(getDataIntegrationFlowOperation()),
  );

/** Get the flow execution. */
export const makeGetDataIntegrationFlowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(
      getDataIntegrationFlowExecutionOperation(),
    ),
  );

/** Enables you to programmatically view an Amazon Web Services Supply Chain data lake dataset. Developers can view the data lake dataset information such as namespace, schema, and so on for a given instance ID, namespace, and dataset name. */
export const makeGetDataLakeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(getDataLakeDatasetOperation()),
  );

/** Enables you to programmatically view an Amazon Web Services Supply Chain data lake namespace. Developers can view the data lake namespace information such as description for a given instance ID and namespace name. */
export const makeGetDataLakeNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(getDataLakeNamespaceOperation()),
  );

/** Enables you to programmatically retrieve the information related to an Amazon Web Services Supply Chain instance ID. */
export const makeGetInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(getInstanceOperation()),
  );

/** Enables you to programmatically list all data integration events for the provided Amazon Web Services Supply Chain instance. This call returns one page. Use listDataIntegrationEventsPages to read subsequent pages. */
export const makeListDataIntegrationEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(listDataIntegrationEventsOperation()),
  );

/** List flow executions. This call returns one page. Use listDataIntegrationFlowExecutionsPages to read subsequent pages. */
export const makeListDataIntegrationFlowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(
      listDataIntegrationFlowExecutionsOperation(),
    ),
  );

/** Enables you to programmatically list all data pipelines for the provided Amazon Web Services Supply Chain instance. This call returns one page. Use listDataIntegrationFlowsPages to read subsequent pages. */
export const makeListDataIntegrationFlows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(listDataIntegrationFlowsOperation()),
  );

/** Enables you to programmatically view the list of Amazon Web Services Supply Chain data lake datasets. Developers can view the datasets and the corresponding information such as namespace, schema, and so on for a given instance ID and namespace. This call returns one page. Use listDataLakeDatasetsPages to read subsequent pages. */
export const makeListDataLakeDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(listDataLakeDatasetsOperation()),
  );

/** Enables you to programmatically view the list of Amazon Web Services Supply Chain data lake namespaces. Developers can view the namespaces and the corresponding information such as description for a given instance ID. Note that this API only return custom namespaces, instance pre-defined namespaces are not included. This call returns one page. Use listDataLakeNamespacesPages to read subsequent pages. */
export const makeListDataLakeNamespaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(listDataLakeNamespacesOperation()),
  );

/** List all Amazon Web Services Supply Chain instances for a specific account. Enables you to programmatically list all Amazon Web Services Supply Chain instances based on their account ID, instance name, and state of the instance (active or delete). This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(listInstancesOperation()),
  );

/** List all the tags for an Amazon Web ServicesSupply Chain resource. You can list all the tags added to a resource. By listing the tags, developers can view the tag level information on a resource and perform actions such as, deleting a resource associated with a particular tag. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(listTagsForResourceOperation()),
  );

/** Send the data payload for the event with real-time data for analysis or monitoring. The real-time data events are stored in an Amazon Web Services service before being processed and stored in data lake. */
export const makeSendDataIntegrationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(sendDataIntegrationEventOperation()),
  );

/** You can create tags during or after creating a resource such as instance, data flow, or dataset in AWS Supply chain. During the data ingestion process, you can add tags such as dev, test, or prod to data flows created during the data ingestion process in the AWS Supply Chain datasets. You can use these tags to identify a group of resources or a single resource used by the developer. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(tagResourceOperation()),
  );

/** You can delete tags for an Amazon Web Services Supply chain resource such as instance, data flow, or dataset in AWS Supply Chain. During the data ingestion process, you can delete tags such as dev, test, or prod to data flows created during the data ingestion process in the AWS Supply Chain datasets. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(untagResourceOperation()),
  );

/** Enables you to programmatically update an existing data pipeline to ingest data from the source systems such as, Amazon S3 buckets, to a predefined Amazon Web Services Supply Chain dataset (product, inbound_order) or a temporary dataset along with the data transformation query provided with the API. */
export const makeUpdateDataIntegrationFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(updateDataIntegrationFlowOperation()),
  );

/** Enables you to programmatically update an Amazon Web Services Supply Chain data lake dataset. Developers can update the description of a data lake dataset for a given instance ID, namespace, and dataset name. */
export const makeUpdateDataLakeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(updateDataLakeDatasetOperation()),
  );

/** Enables you to programmatically update an Amazon Web Services Supply Chain data lake namespace. Developers can update the description of a data lake namespace for a given instance ID and namespace name. */
export const makeUpdateDataLakeNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(updateDataLakeNamespaceOperation()),
  );

/** Enables you to programmatically update an Amazon Web Services Supply Chain instance description by providing all the relevant information such as account ID, instance ID and so on without using the AWS console. */
export const makeUpdateInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supplyChainService)(updateInstanceOperation()),
  );

/** The makeSupplyChainClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSupplyChainClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(supplyChainService);
    const bindOperationPages = aws.bindOperationPages(supplyChainService);
    const listDataIntegrationEventsOperationDefinition =
      listDataIntegrationEventsOperation();
    const listDataIntegrationFlowExecutionsOperationDefinition =
      listDataIntegrationFlowExecutionsOperation();
    const listDataIntegrationFlowsOperationDefinition =
      listDataIntegrationFlowsOperation();
    const listDataLakeDatasetsOperationDefinition =
      listDataLakeDatasetsOperation();
    const listDataLakeNamespacesOperationDefinition =
      listDataLakeNamespacesOperation();
    const listInstancesOperationDefinition = listInstancesOperation();
    return {
      /** CreateBillOfMaterialsImportJob creates an import job for the Product Bill Of Materials (BOM) entity. For information on the product_bom entity, see the AWS Supply Chain User Guide. */
      createBillOfMaterialsImportJob: bindOperation(
        createBillOfMaterialsImportJobOperation(),
      ),
      /** Enables you to programmatically create a data pipeline to ingest data from source systems such as Amazon S3 buckets, to a predefined Amazon Web Services Supply Chain dataset (product, inbound_order) or a temporary dataset along with the data transformation query provided with the API. */
      createDataIntegrationFlow: bindOperation(
        createDataIntegrationFlowOperation(),
      ),
      /** Enables you to programmatically create an Amazon Web Services Supply Chain data lake dataset. Developers can create the datasets using their pre-defined or custom schema for a given instance ID, namespace, and dataset name. */
      createDataLakeDataset: bindOperation(createDataLakeDatasetOperation()),
      /** Enables you to programmatically create an Amazon Web Services Supply Chain data lake namespace. Developers can create the namespaces for a given instance ID. */
      createDataLakeNamespace: bindOperation(
        createDataLakeNamespaceOperation(),
      ),
      /** Enables you to programmatically create an Amazon Web Services Supply Chain instance by applying KMS keys and relevant information associated with the API without using the Amazon Web Services console. */
      createInstance: bindOperation(createInstanceOperation()),
      /** Enable you to programmatically delete an existing data pipeline for the provided Amazon Web Services Supply Chain instance and DataIntegrationFlow name. */
      deleteDataIntegrationFlow: bindOperation(
        deleteDataIntegrationFlowOperation(),
      ),
      /** Enables you to programmatically delete an Amazon Web Services Supply Chain data lake dataset. Developers can delete the existing datasets for a given instance ID, namespace, and instance name. */
      deleteDataLakeDataset: bindOperation(deleteDataLakeDatasetOperation()),
      /** Enables you to programmatically delete an Amazon Web Services Supply Chain data lake namespace and its underling datasets. Developers can delete the existing namespaces for a given instance ID and namespace name. */
      deleteDataLakeNamespace: bindOperation(
        deleteDataLakeNamespaceOperation(),
      ),
      /** Enables you to programmatically delete an Amazon Web Services Supply Chain instance by deleting the KMS keys and relevant information associated with the API without using the Amazon Web Services console. */
      deleteInstance: bindOperation(deleteInstanceOperation()),
      /** Get status and details of a BillOfMaterialsImportJob. */
      getBillOfMaterialsImportJob: bindOperation(
        getBillOfMaterialsImportJobOperation(),
      ),
      /** Enables you to programmatically view an Amazon Web Services Supply Chain Data Integration Event. Developers can view the eventType, eventGroupId, eventTimestamp, datasetTarget, datasetLoadExecution. */
      getDataIntegrationEvent: bindOperation(
        getDataIntegrationEventOperation(),
      ),
      /** Enables you to programmatically view a specific data pipeline for the provided Amazon Web Services Supply Chain instance and DataIntegrationFlow name. */
      getDataIntegrationFlow: bindOperation(getDataIntegrationFlowOperation()),
      /** Get the flow execution. */
      getDataIntegrationFlowExecution: bindOperation(
        getDataIntegrationFlowExecutionOperation(),
      ),
      /** Enables you to programmatically view an Amazon Web Services Supply Chain data lake dataset. Developers can view the data lake dataset information such as namespace, schema, and so on for a given instance ID, namespace, and dataset name. */
      getDataLakeDataset: bindOperation(getDataLakeDatasetOperation()),
      /** Enables you to programmatically view an Amazon Web Services Supply Chain data lake namespace. Developers can view the data lake namespace information such as description for a given instance ID and namespace name. */
      getDataLakeNamespace: bindOperation(getDataLakeNamespaceOperation()),
      /** Enables you to programmatically retrieve the information related to an Amazon Web Services Supply Chain instance ID. */
      getInstance: bindOperation(getInstanceOperation()),
      /** Enables you to programmatically list all data integration events for the provided Amazon Web Services Supply Chain instance. This call returns one page. Use listDataIntegrationEventsPages to read subsequent pages. */
      listDataIntegrationEvents: bindOperation(
        listDataIntegrationEventsOperationDefinition,
      ),
      /** List flow executions. This call returns one page. Use listDataIntegrationFlowExecutionsPages to read subsequent pages. */
      listDataIntegrationFlowExecutions: bindOperation(
        listDataIntegrationFlowExecutionsOperationDefinition,
      ),
      /** Enables you to programmatically list all data pipelines for the provided Amazon Web Services Supply Chain instance. This call returns one page. Use listDataIntegrationFlowsPages to read subsequent pages. */
      listDataIntegrationFlows: bindOperation(
        listDataIntegrationFlowsOperationDefinition,
      ),
      /** Enables you to programmatically view the list of Amazon Web Services Supply Chain data lake datasets. Developers can view the datasets and the corresponding information such as namespace, schema, and so on for a given instance ID and namespace. This call returns one page. Use listDataLakeDatasetsPages to read subsequent pages. */
      listDataLakeDatasets: bindOperation(
        listDataLakeDatasetsOperationDefinition,
      ),
      /** Enables you to programmatically view the list of Amazon Web Services Supply Chain data lake namespaces. Developers can view the namespaces and the corresponding information such as description for a given instance ID. Note that this API only return custom namespaces, instance pre-defined namespaces are not included. This call returns one page. Use listDataLakeNamespacesPages to read subsequent pages. */
      listDataLakeNamespaces: bindOperation(
        listDataLakeNamespacesOperationDefinition,
      ),
      /** List all Amazon Web Services Supply Chain instances for a specific account. Enables you to programmatically list all Amazon Web Services Supply Chain instances based on their account ID, instance name, and state of the instance (active or delete). This call returns one page. Use listInstancesPages to read subsequent pages. */
      listInstances: bindOperation(listInstancesOperationDefinition),
      /** List all the tags for an Amazon Web ServicesSupply Chain resource. You can list all the tags added to a resource. By listing the tags, developers can view the tag level information on a resource and perform actions such as, deleting a resource associated with a particular tag. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Send the data payload for the event with real-time data for analysis or monitoring. The real-time data events are stored in an Amazon Web Services service before being processed and stored in data lake. */
      sendDataIntegrationEvent: bindOperation(
        sendDataIntegrationEventOperation(),
      ),
      /** You can create tags during or after creating a resource such as instance, data flow, or dataset in AWS Supply chain. During the data ingestion process, you can add tags such as dev, test, or prod to data flows created during the data ingestion process in the AWS Supply Chain datasets. You can use these tags to identify a group of resources or a single resource used by the developer. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** You can delete tags for an Amazon Web Services Supply chain resource such as instance, data flow, or dataset in AWS Supply Chain. During the data ingestion process, you can delete tags such as dev, test, or prod to data flows created during the data ingestion process in the AWS Supply Chain datasets. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Enables you to programmatically update an existing data pipeline to ingest data from the source systems such as, Amazon S3 buckets, to a predefined Amazon Web Services Supply Chain dataset (product, inbound_order) or a temporary dataset along with the data transformation query provided with the API. */
      updateDataIntegrationFlow: bindOperation(
        updateDataIntegrationFlowOperation(),
      ),
      /** Enables you to programmatically update an Amazon Web Services Supply Chain data lake dataset. Developers can update the description of a data lake dataset for a given instance ID, namespace, and dataset name. */
      updateDataLakeDataset: bindOperation(updateDataLakeDatasetOperation()),
      /** Enables you to programmatically update an Amazon Web Services Supply Chain data lake namespace. Developers can update the description of a data lake namespace for a given instance ID and namespace name. */
      updateDataLakeNamespace: bindOperation(
        updateDataLakeNamespaceOperation(),
      ),
      /** Enables you to programmatically update an Amazon Web Services Supply Chain instance description by providing all the relevant information such as account ID, instance ID and so on without using the AWS console. */
      updateInstance: bindOperation(updateInstanceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataIntegrationEventsPages: bindOperationPages(
        listDataIntegrationEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataIntegrationFlowExecutionsPages: bindOperationPages(
        listDataIntegrationFlowExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataIntegrationFlowsPages: bindOperationPages(
        listDataIntegrationFlowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataLakeDatasetsPages: bindOperationPages(
        listDataLakeDatasetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataLakeNamespacesPages: bindOperationPages(
        listDataLakeNamespacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstancesPages: bindOperationPages(listInstancesOperationDefinition),
    };
  },
);
