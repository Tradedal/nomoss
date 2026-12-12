import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateConfigurationItemsToApplicationRequest as Schemas_AssociateConfigurationItemsToApplicationRequest,
  AuthorizationErrorException as Schemas_AuthorizationErrorException,
  BatchDeleteAgentsRequest as Schemas_BatchDeleteAgentsRequest,
  BatchDeleteAgentsResponse as Schemas_BatchDeleteAgentsResponse,
  BatchDeleteImportDataRequest as Schemas_BatchDeleteImportDataRequest,
  BatchDeleteImportDataResponse as Schemas_BatchDeleteImportDataResponse,
  ConflictErrorException as Schemas_ConflictErrorException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponse as Schemas_CreateApplicationResponse,
  CreateTagsRequest as Schemas_CreateTagsRequest,
  DeleteApplicationsRequest as Schemas_DeleteApplicationsRequest,
  DeleteTagsRequest as Schemas_DeleteTagsRequest,
  DescribeAgentsRequest as Schemas_DescribeAgentsRequest,
  DescribeAgentsResponse as Schemas_DescribeAgentsResponse,
  DescribeBatchDeleteConfigurationTaskRequest as Schemas_DescribeBatchDeleteConfigurationTaskRequest,
  DescribeBatchDeleteConfigurationTaskResponse as Schemas_DescribeBatchDeleteConfigurationTaskResponse,
  DescribeConfigurationsRequest as Schemas_DescribeConfigurationsRequest,
  DescribeConfigurationsResponse as Schemas_DescribeConfigurationsResponse,
  DescribeContinuousExportsRequest as Schemas_DescribeContinuousExportsRequest,
  DescribeContinuousExportsResponse as Schemas_DescribeContinuousExportsResponse,
  DescribeExportConfigurationsRequest as Schemas_DescribeExportConfigurationsRequest,
  DescribeExportConfigurationsResponse as Schemas_DescribeExportConfigurationsResponse,
  DescribeExportTasksRequest as Schemas_DescribeExportTasksRequest,
  DescribeExportTasksResponse as Schemas_DescribeExportTasksResponse,
  DescribeImportTasksRequest as Schemas_DescribeImportTasksRequest,
  DescribeImportTasksResponse as Schemas_DescribeImportTasksResponse,
  DescribeTagsRequest as Schemas_DescribeTagsRequest,
  DescribeTagsResponse as Schemas_DescribeTagsResponse,
  DisassociateConfigurationItemsFromApplicationRequest as Schemas_DisassociateConfigurationItemsFromApplicationRequest,
  ExportConfigurationsResponse as Schemas_ExportConfigurationsResponse,
  GetDiscoverySummaryRequest as Schemas_GetDiscoverySummaryRequest,
  GetDiscoverySummaryResponse as Schemas_GetDiscoverySummaryResponse,
  HomeRegionNotSetException as Schemas_HomeRegionNotSetException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  LimitExceededException as Schemas_LimitExceededException,
  ListConfigurationsRequest as Schemas_ListConfigurationsRequest,
  ListConfigurationsResponse as Schemas_ListConfigurationsResponse,
  ListServerNeighborsRequest as Schemas_ListServerNeighborsRequest,
  ListServerNeighborsResponse as Schemas_ListServerNeighborsResponse,
  OperationNotPermittedException as Schemas_OperationNotPermittedException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServerInternalErrorException as Schemas_ServerInternalErrorException,
  StartBatchDeleteConfigurationTaskRequest as Schemas_StartBatchDeleteConfigurationTaskRequest,
  StartBatchDeleteConfigurationTaskResponse as Schemas_StartBatchDeleteConfigurationTaskResponse,
  StartContinuousExportRequest as Schemas_StartContinuousExportRequest,
  StartContinuousExportResponse as Schemas_StartContinuousExportResponse,
  StartDataCollectionByAgentIdsRequest as Schemas_StartDataCollectionByAgentIdsRequest,
  StartDataCollectionByAgentIdsResponse as Schemas_StartDataCollectionByAgentIdsResponse,
  StartExportTaskRequest as Schemas_StartExportTaskRequest,
  StartExportTaskResponse as Schemas_StartExportTaskResponse,
  StartImportTaskRequest as Schemas_StartImportTaskRequest,
  StartImportTaskResponse as Schemas_StartImportTaskResponse,
  StopContinuousExportRequest as Schemas_StopContinuousExportRequest,
  StopContinuousExportResponse as Schemas_StopContinuousExportResponse,
  StopDataCollectionByAgentIdsRequest as Schemas_StopDataCollectionByAgentIdsRequest,
  StopDataCollectionByAgentIdsResponse as Schemas_StopDataCollectionByAgentIdsResponse,
  Unit as Schemas_Unit,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
} from "./schemas.js";

export const applicationDiscoveryServiceService: AwsServiceDefinition = {
  service:
    "com.amazonaws.applicationdiscoveryservice#AWSPoseidonService_V2015_11_01",
  version: "2015-11-01",
  protocol: "awsJson1_1",
  signingName: "discovery",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://discovery.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://discovery.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://discovery.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://discovery.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://discovery.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://discovery.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://discovery-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://discovery-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://discovery-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://discovery-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://discovery-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://discovery-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://discovery.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://discovery.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://discovery.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://discovery.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://discovery.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://discovery.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://discovery-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://discovery-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://discovery-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://discovery-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://discovery-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://discovery-fips.{region}.api.amazonwebservices.eu",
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

const applicationDiscoveryServiceErrorHomeRegionNotSetException = {
  name: "HomeRegionNotSetException",
  retryable: null,
  schema: Schemas_HomeRegionNotSetException,
};

const applicationDiscoveryServiceErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const applicationDiscoveryServiceErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const applicationDiscoveryServiceErrorAuthorizationErrorException = {
  name: "AuthorizationErrorException",
  retryable: null,
  schema: Schemas_AuthorizationErrorException,
};

const applicationDiscoveryServiceErrorServerInternalErrorException = {
  name: "ServerInternalErrorException",
  retryable: null,
  schema: Schemas_ServerInternalErrorException,
};

const applicationDiscoveryServiceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const applicationDiscoveryServiceErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  retryable: null,
  schema: Schemas_OperationNotPermittedException,
};

const applicationDiscoveryServiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const applicationDiscoveryServiceErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const applicationDiscoveryServiceErrorConflictErrorException = {
  name: "ConflictErrorException",
  retryable: null,
  schema: Schemas_ConflictErrorException,
};

const associateConfigurationItemsToApplicationOperation = () =>
  ({
    name: "AssociateConfigurationItemsToApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateConfigurationItemsToApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateConfigurationItemsToApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const batchDeleteAgentsOperation = () =>
  ({
    name: "BatchDeleteAgents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.BatchDeleteAgents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDeleteAgentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDeleteAgentsRequest,
    output: Schemas_BatchDeleteAgentsResponse,
    errors: [
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const batchDeleteImportDataOperation = () =>
  ({
    name: "BatchDeleteImportData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.BatchDeleteImportData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDeleteImportDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDeleteImportDataRequest,
    output: Schemas_BatchDeleteImportDataResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.CreateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const createTagsOperation = () =>
  ({
    name: "CreateTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.CreateTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTagsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const deleteApplicationsOperation = () =>
  ({
    name: "DeleteApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DeleteApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DeleteTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTagsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeAgentsOperation = () =>
  ({
    name: "DescribeAgents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DescribeAgents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAgentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAgentsRequest,
    output: Schemas_DescribeAgentsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeBatchDeleteConfigurationTaskOperation = () =>
  ({
    name: "DescribeBatchDeleteConfigurationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.DescribeBatchDeleteConfigurationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeBatchDeleteConfigurationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBatchDeleteConfigurationTaskRequest,
    output: Schemas_DescribeBatchDeleteConfigurationTaskResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeConfigurationsOperation = () =>
  ({
    name: "DescribeConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DescribeConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConfigurationsRequest,
    output: Schemas_DescribeConfigurationsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeContinuousExportsOperation = () =>
  ({
    name: "DescribeContinuousExports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.DescribeContinuousExports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeContinuousExportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeContinuousExportsRequest,
    output: Schemas_DescribeContinuousExportsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorOperationNotPermittedException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeExportConfigurationsOperation = () =>
  ({
    name: "DescribeExportConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.DescribeExportConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeExportConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExportConfigurationsRequest,
    output: Schemas_DescribeExportConfigurationsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeExportTasksOperation = () =>
  ({
    name: "DescribeExportTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DescribeExportTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeExportTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExportTasksRequest,
    output: Schemas_DescribeExportTasksResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeImportTasksOperation = () =>
  ({
    name: "DescribeImportTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DescribeImportTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeImportTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImportTasksRequest,
    output: Schemas_DescribeImportTasksResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const describeTagsOperation = () =>
  ({
    name: "DescribeTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.DescribeTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTagsRequest,
    output: Schemas_DescribeTagsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const disassociateConfigurationItemsFromApplicationOperation = () =>
  ({
    name: "DisassociateConfigurationItemsFromApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_DisassociateConfigurationItemsFromApplicationRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_DisassociateConfigurationItemsFromApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const exportConfigurationsOperation = () =>
  ({
    name: "ExportConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.ExportConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: Schemas_ExportConfigurationsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorOperationNotPermittedException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const getDiscoverySummaryOperation = () =>
  ({
    name: "GetDiscoverySummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.GetDiscoverySummary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDiscoverySummaryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDiscoverySummaryRequest,
    output: Schemas_GetDiscoverySummaryResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const listConfigurationsOperation = () =>
  ({
    name: "ListConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.ListConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListConfigurationsRequest,
    output: Schemas_ListConfigurationsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const listServerNeighborsOperation = () =>
  ({
    name: "ListServerNeighbors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.ListServerNeighbors",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListServerNeighborsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServerNeighborsRequest,
    output: Schemas_ListServerNeighborsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const startBatchDeleteConfigurationTaskOperation = () =>
  ({
    name: "StartBatchDeleteConfigurationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.StartBatchDeleteConfigurationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartBatchDeleteConfigurationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartBatchDeleteConfigurationTaskRequest,
    output: Schemas_StartBatchDeleteConfigurationTaskResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorLimitExceededException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorOperationNotPermittedException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const startContinuousExportOperation = () =>
  ({
    name: "StartContinuousExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.StartContinuousExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartContinuousExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartContinuousExportRequest,
    output: Schemas_StartContinuousExportResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceInUseException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorConflictErrorException,
      applicationDiscoveryServiceErrorOperationNotPermittedException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const startDataCollectionByAgentIdsOperation = () =>
  ({
    name: "StartDataCollectionByAgentIds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDataCollectionByAgentIdsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDataCollectionByAgentIdsRequest,
    output: Schemas_StartDataCollectionByAgentIdsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const startExportTaskOperation = () =>
  ({
    name: "StartExportTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.StartExportTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartExportTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartExportTaskRequest,
    output: Schemas_StartExportTaskResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorOperationNotPermittedException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const startImportTaskOperation = () =>
  ({
    name: "StartImportTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.StartImportTask",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientRequestToken"],
    requestFields: {
      payload: Schemas_StartImportTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartImportTaskRequest,
    output: Schemas_StartImportTaskResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceInUseException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const stopContinuousExportOperation = () =>
  ({
    name: "StopContinuousExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.StopContinuousExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopContinuousExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopContinuousExportRequest,
    output: Schemas_StopContinuousExportResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorResourceInUseException,
      applicationDiscoveryServiceErrorResourceNotFoundException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorOperationNotPermittedException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const stopDataCollectionByAgentIdsOperation = () =>
  ({
    name: "StopDataCollectionByAgentIds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopDataCollectionByAgentIdsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopDataCollectionByAgentIdsRequest,
    output: Schemas_StopDataCollectionByAgentIdsResponse,
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPoseidonService_V2015_11_01.UpdateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationDiscoveryServiceErrorHomeRegionNotSetException,
      applicationDiscoveryServiceErrorInvalidParameterException,
      applicationDiscoveryServiceErrorInvalidParameterValueException,
      applicationDiscoveryServiceErrorAuthorizationErrorException,
      applicationDiscoveryServiceErrorServerInternalErrorException,
    ],
  }) as const;

/** Associates one or more configuration items with an application. Success means AWS accepted the request. */
export const makeAssociateConfigurationItemsToApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      associateConfigurationItemsToApplicationOperation(),
    ),
  );

/** Deletes one or more agents or collectors as specified by ID. Deleting an agent or collector does not delete the previously discovered data. To delete the data collected, use StartBatchDeleteConfigurationTask. */
export const makeBatchDeleteAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      batchDeleteAgentsOperation(),
    ),
  );

/** Deletes one or more import tasks, each identified by their import ID. Each import task has a number of records that can identify servers or applications. */
export const makeBatchDeleteImportData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      batchDeleteImportDataOperation(),
    ),
  );

/** Creates an application with the given name and description. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      createApplicationOperation(),
    ),
  );

/** Creates one or more tags for configuration items. Tags are metadata that help you categorize IT assets. This API accepts a list of multiple configuration items. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      createTagsOperation(),
    ),
  );

/** Deletes a list of applications and their associations with configuration items. Success means AWS accepted the request. */
export const makeDeleteApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      deleteApplicationsOperation(),
    ),
  );

/** Deletes the association between configuration items and one or more tags. This API accepts a list of multiple configuration items. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      deleteTagsOperation(),
    ),
  );

/** Lists agents or collectors as specified by ID or other filters. All agents/collectors associated with your user can be listed if you call DescribeAgents as is without passing any parameters. This call returns one page. Use describeAgentsPages to read subsequent pages. */
export const makeDescribeAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeAgentsOperation(),
    ),
  );

/** Takes a unique deletion task identifier as input and returns metadata about a configuration deletion task. */
export const makeDescribeBatchDeleteConfigurationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeBatchDeleteConfigurationTaskOperation(),
    ),
  );

/** Retrieves attributes for a list of configuration item IDs. */
export const makeDescribeConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeConfigurationsOperation(),
    ),
  );

/** Lists exports as specified by ID. All continuous exports associated with your user can be listed if you call DescribeContinuousExports as is without passing any parameters. This call returns one page. Use describeContinuousExportsPages to read subsequent pages. */
export const makeDescribeContinuousExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeContinuousExportsOperation(),
    ),
  );

/** DescribeExportConfigurations is deprecated. Use DescribeExportTasks, instead. This call returns one page. Use describeExportConfigurationsPages to read subsequent pages. */
export const makeDescribeExportConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeExportConfigurationsOperation(),
    ),
  );

/** Retrieve status of one or more export tasks. You can retrieve the status of up to 100 export tasks. This call returns one page. Use describeExportTasksPages to read subsequent pages. */
export const makeDescribeExportTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeExportTasksOperation(),
    ),
  );

/** Returns an array of import tasks for your account, including status information, times, IDs, the Amazon S3 Object URL for the import file, and more. This call returns one page. Use describeImportTasksPages to read subsequent pages. */
export const makeDescribeImportTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeImportTasksOperation(),
    ),
  );

/** Retrieves a list of configuration items that have tags as specified by the key-value pairs, name and value, passed to the optional parameter filters. This call returns one page. Use describeTagsPages to read subsequent pages. */
export const makeDescribeTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      describeTagsOperation(),
    ),
  );

/** Disassociates one or more configuration items from an application. Success means AWS accepted the request. */
export const makeDisassociateConfigurationItemsFromApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      disassociateConfigurationItemsFromApplicationOperation(),
    ),
  );

/** Deprecated. Use StartExportTask instead. */
export const makeExportConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      exportConfigurationsOperation(),
    ),
  );

/** Retrieves a short summary of discovered assets. */
export const makeGetDiscoverySummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      getDiscoverySummaryOperation(),
    ),
  );

/** Retrieves a list of configuration items as specified by the value passed to the required parameter configurationType. Optional filtering may be applied to refine search results. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
export const makeListConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      listConfigurationsOperation(),
    ),
  );

/** Retrieves a list of servers that are one network hop away from a specified server. */
export const makeListServerNeighbors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      listServerNeighborsOperation(),
    ),
  );

/** Takes a list of configurationId as input and starts an asynchronous deletion task to remove the configurationItems. Returns a unique deletion task identifier. */
export const makeStartBatchDeleteConfigurationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      startBatchDeleteConfigurationTaskOperation(),
    ),
  );

/** Start the continuous flow of agent's discovered data into Amazon Athena. */
export const makeStartContinuousExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      startContinuousExportOperation(),
    ),
  );

/** Instructs the specified agents to start collecting data. */
export const makeStartDataCollectionByAgentIds = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      startDataCollectionByAgentIdsOperation(),
    ),
  );

/** Begins the export of a discovered data report to an Amazon S3 bucket managed by Amazon Web Services. */
export const makeStartExportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      startExportTaskOperation(),
    ),
  );

/** Starts an import task, which allows you to import details of your on-premises environment directly into Amazon Web Services Migration Hub without having to use the Amazon Web Services Application Discovery Service (Application Discovery Service) tools such as the Amazon Web Services Application Discovery Service Agentless Collector or Application Discovery Agent. This gives you the option to perform migration assessment and planning directly from your imported data, including the ability to group your devices as applications and track their migration status. */
export const makeStartImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      startImportTaskOperation(),
    ),
  );

/** Stop the continuous flow of agent's discovered data into Amazon Athena. */
export const makeStopContinuousExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      stopContinuousExportOperation(),
    ),
  );

/** Instructs the specified agents to stop collecting data. */
export const makeStopDataCollectionByAgentIds = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      stopDataCollectionByAgentIdsOperation(),
    ),
  );

/** Updates metadata about an application. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationDiscoveryServiceService)(
      updateApplicationOperation(),
    ),
  );

/** The makeApplicationDiscoveryServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApplicationDiscoveryServiceClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(applicationDiscoveryServiceService);
    const bindOperationPages = aws.bindOperationPages(
      applicationDiscoveryServiceService,
    );
    const describeAgentsOperationDefinition = describeAgentsOperation();
    const describeContinuousExportsOperationDefinition =
      describeContinuousExportsOperation();
    const describeExportConfigurationsOperationDefinition =
      describeExportConfigurationsOperation();
    const describeExportTasksOperationDefinition =
      describeExportTasksOperation();
    const describeImportTasksOperationDefinition =
      describeImportTasksOperation();
    const describeTagsOperationDefinition = describeTagsOperation();
    const listConfigurationsOperationDefinition = listConfigurationsOperation();
    return {
      /** Associates one or more configuration items with an application. Success means AWS accepted the request. */
      associateConfigurationItemsToApplication: bindOperation(
        associateConfigurationItemsToApplicationOperation(),
      ),
      /** Deletes one or more agents or collectors as specified by ID. Deleting an agent or collector does not delete the previously discovered data. To delete the data collected, use StartBatchDeleteConfigurationTask. */
      batchDeleteAgents: bindOperation(batchDeleteAgentsOperation()),
      /** Deletes one or more import tasks, each identified by their import ID. Each import task has a number of records that can identify servers or applications. */
      batchDeleteImportData: bindOperation(batchDeleteImportDataOperation()),
      /** Creates an application with the given name and description. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates one or more tags for configuration items. Tags are metadata that help you categorize IT assets. This API accepts a list of multiple configuration items. Success means AWS accepted the request. */
      createTags: bindOperation(createTagsOperation()),
      /** Deletes a list of applications and their associations with configuration items. Success means AWS accepted the request. */
      deleteApplications: bindOperation(deleteApplicationsOperation()),
      /** Deletes the association between configuration items and one or more tags. This API accepts a list of multiple configuration items. Success means AWS accepted the request. */
      deleteTags: bindOperation(deleteTagsOperation()),
      /** Lists agents or collectors as specified by ID or other filters. All agents/collectors associated with your user can be listed if you call DescribeAgents as is without passing any parameters. This call returns one page. Use describeAgentsPages to read subsequent pages. */
      describeAgents: bindOperation(describeAgentsOperationDefinition),
      /** Takes a unique deletion task identifier as input and returns metadata about a configuration deletion task. */
      describeBatchDeleteConfigurationTask: bindOperation(
        describeBatchDeleteConfigurationTaskOperation(),
      ),
      /** Retrieves attributes for a list of configuration item IDs. */
      describeConfigurations: bindOperation(describeConfigurationsOperation()),
      /** Lists exports as specified by ID. All continuous exports associated with your user can be listed if you call DescribeContinuousExports as is without passing any parameters. This call returns one page. Use describeContinuousExportsPages to read subsequent pages. */
      describeContinuousExports: bindOperation(
        describeContinuousExportsOperationDefinition,
      ),
      /** DescribeExportConfigurations is deprecated. Use DescribeExportTasks, instead. This call returns one page. Use describeExportConfigurationsPages to read subsequent pages. */
      describeExportConfigurations: bindOperation(
        describeExportConfigurationsOperationDefinition,
      ),
      /** Retrieve status of one or more export tasks. You can retrieve the status of up to 100 export tasks. This call returns one page. Use describeExportTasksPages to read subsequent pages. */
      describeExportTasks: bindOperation(
        describeExportTasksOperationDefinition,
      ),
      /** Returns an array of import tasks for your account, including status information, times, IDs, the Amazon S3 Object URL for the import file, and more. This call returns one page. Use describeImportTasksPages to read subsequent pages. */
      describeImportTasks: bindOperation(
        describeImportTasksOperationDefinition,
      ),
      /** Retrieves a list of configuration items that have tags as specified by the key-value pairs, name and value, passed to the optional parameter filters. This call returns one page. Use describeTagsPages to read subsequent pages. */
      describeTags: bindOperation(describeTagsOperationDefinition),
      /** Disassociates one or more configuration items from an application. Success means AWS accepted the request. */
      disassociateConfigurationItemsFromApplication: bindOperation(
        disassociateConfigurationItemsFromApplicationOperation(),
      ),
      /** Deprecated. Use StartExportTask instead. */
      exportConfigurations: bindOperation(exportConfigurationsOperation()),
      /** Retrieves a short summary of discovered assets. */
      getDiscoverySummary: bindOperation(getDiscoverySummaryOperation()),
      /** Retrieves a list of configuration items as specified by the value passed to the required parameter configurationType. Optional filtering may be applied to refine search results. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
      listConfigurations: bindOperation(listConfigurationsOperationDefinition),
      /** Retrieves a list of servers that are one network hop away from a specified server. */
      listServerNeighbors: bindOperation(listServerNeighborsOperation()),
      /** Takes a list of configurationId as input and starts an asynchronous deletion task to remove the configurationItems. Returns a unique deletion task identifier. */
      startBatchDeleteConfigurationTask: bindOperation(
        startBatchDeleteConfigurationTaskOperation(),
      ),
      /** Start the continuous flow of agent's discovered data into Amazon Athena. */
      startContinuousExport: bindOperation(startContinuousExportOperation()),
      /** Instructs the specified agents to start collecting data. */
      startDataCollectionByAgentIds: bindOperation(
        startDataCollectionByAgentIdsOperation(),
      ),
      /** Begins the export of a discovered data report to an Amazon S3 bucket managed by Amazon Web Services. */
      startExportTask: bindOperation(startExportTaskOperation()),
      /** Starts an import task, which allows you to import details of your on-premises environment directly into Amazon Web Services Migration Hub without having to use the Amazon Web Services Application Discovery Service (Application Discovery Service) tools such as the Amazon Web Services Application Discovery Service Agentless Collector or Application Discovery Agent. This gives you the option to perform migration assessment and planning directly from your imported data, including the ability to group your devices as applications and track their migration status. */
      startImportTask: bindOperation(startImportTaskOperation()),
      /** Stop the continuous flow of agent's discovered data into Amazon Athena. */
      stopContinuousExport: bindOperation(stopContinuousExportOperation()),
      /** Instructs the specified agents to stop collecting data. */
      stopDataCollectionByAgentIds: bindOperation(
        stopDataCollectionByAgentIdsOperation(),
      ),
      /** Updates metadata about an application. Success means AWS accepted the request. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAgentsPages: bindOperationPages(
        describeAgentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeContinuousExportsPages: bindOperationPages(
        describeContinuousExportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeExportConfigurationsPages: bindOperationPages(
        describeExportConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeExportTasksPages: bindOperationPages(
        describeExportTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeImportTasksPages: bindOperationPages(
        describeImportTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTagsPages: bindOperationPages(describeTagsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationsPages: bindOperationPages(
        listConfigurationsOperationDefinition,
      ),
    };
  });
