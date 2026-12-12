import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponseContent as Schemas_CreateConnectorResponseContent,
  CreateCustomPluginRequest as Schemas_CreateCustomPluginRequest,
  CreateCustomPluginResponseContent as Schemas_CreateCustomPluginResponseContent,
  CreateWorkerConfigurationRequest as Schemas_CreateWorkerConfigurationRequest,
  CreateWorkerConfigurationResponseContent as Schemas_CreateWorkerConfigurationResponseContent,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  DeleteConnectorResponseContent as Schemas_DeleteConnectorResponseContent,
  DeleteCustomPluginRequest as Schemas_DeleteCustomPluginRequest,
  DeleteCustomPluginResponseContent as Schemas_DeleteCustomPluginResponseContent,
  DeleteWorkerConfigurationRequest as Schemas_DeleteWorkerConfigurationRequest,
  DeleteWorkerConfigurationResponseContent as Schemas_DeleteWorkerConfigurationResponseContent,
  DescribeConnectorOperationRequest as Schemas_DescribeConnectorOperationRequest,
  DescribeConnectorOperationResponseContent as Schemas_DescribeConnectorOperationResponseContent,
  DescribeConnectorRequest as Schemas_DescribeConnectorRequest,
  DescribeConnectorResponseContent as Schemas_DescribeConnectorResponseContent,
  DescribeCustomPluginRequest as Schemas_DescribeCustomPluginRequest,
  DescribeCustomPluginResponseContent as Schemas_DescribeCustomPluginResponseContent,
  DescribeWorkerConfigurationRequest as Schemas_DescribeWorkerConfigurationRequest,
  DescribeWorkerConfigurationResponseContent as Schemas_DescribeWorkerConfigurationResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListConnectorOperationsRequest as Schemas_ListConnectorOperationsRequest,
  ListConnectorOperationsResponseContent as Schemas_ListConnectorOperationsResponseContent,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListCustomPluginsRequest as Schemas_ListCustomPluginsRequest,
  ListCustomPluginsResponseContent as Schemas_ListCustomPluginsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWorkerConfigurationsRequest as Schemas_ListWorkerConfigurationsRequest,
  ListWorkerConfigurationsResponseContent as Schemas_ListWorkerConfigurationsResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PauseConnectorRequest as Schemas_PauseConnectorRequest,
  PauseConnectorResponseContent as Schemas_PauseConnectorResponseContent,
  RestartConnectorRequest as Schemas_RestartConnectorRequest,
  RestartConnectorResponseContent as Schemas_RestartConnectorResponseContent,
  ResumeConnectorRequest as Schemas_ResumeConnectorRequest,
  ResumeConnectorResponseContent as Schemas_ResumeConnectorResponseContent,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConnectorRequest as Schemas_UpdateConnectorRequest,
  UpdateConnectorResponseContent as Schemas_UpdateConnectorResponseContent,
} from "./schemas.js";

export const kafkaConnectService: AwsServiceDefinition = {
  service: "com.amazonaws.kafkaconnect#KafkaConnect",
  version: "2021-09-14",
  protocol: "restJson1",
  signingName: "kafkaconnect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kafkaconnect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafkaconnect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafkaconnect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafkaconnect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafkaconnect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafkaconnect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://kafkaconnect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://kafkaconnect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafkaconnect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafkaconnect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafkaconnect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafkaconnect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafkaconnect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kafkaconnect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafkaconnect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafkaconnect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafkaconnect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafkaconnect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafkaconnect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://kafkaconnect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://kafkaconnect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafkaconnect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafkaconnect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafkaconnect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafkaconnect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafkaconnect-fips.{region}.api.amazonwebservices.eu",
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

const kafkaConnectErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const kafkaConnectErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const kafkaConnectErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const kafkaConnectErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const kafkaConnectErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const kafkaConnectErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const kafkaConnectErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const kafkaConnectErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/v1/connectors",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectorRequest.mapFields(
        FxStruct_pick([
          "workerConfiguration",
          "plugins",
          "kafkaClusterEncryptionInTransit",
          "capacity",
          "tags",
          "connectorConfiguration",
          "logDelivery",
          "serviceExecutionRoleArn",
          "kafkaConnectVersion",
          "connectorName",
          "connectorDescription",
          "networkType",
          "kafkaCluster",
          "kafkaClusterClientAuthentication",
        ]),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorConflictException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const createCustomPluginOperation = () =>
  ({
    name: "CreateCustomPlugin",
    method: "POST",
    path: "/v1/custom-plugins",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCustomPluginRequest.mapFields(
        FxStruct_pick([
          "name",
          "description",
          "location",
          "contentType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCustomPluginRequest,
    output: Schemas_CreateCustomPluginResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorConflictException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const createWorkerConfigurationOperation = () =>
  ({
    name: "CreateWorkerConfiguration",
    method: "POST",
    path: "/v1/worker-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateWorkerConfigurationRequest.mapFields(
        FxStruct_pick(["propertiesFileContent", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateWorkerConfigurationRequest,
    output: Schemas_CreateWorkerConfigurationResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorConflictException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "DELETE",
    path: "/v1/connectors/:connectorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
      query: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["currentVersion"]),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: Schemas_DeleteConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const deleteCustomPluginOperation = () =>
  ({
    name: "DeleteCustomPlugin",
    method: "DELETE",
    path: "/v1/custom-plugins/:customPluginArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomPluginRequest.mapFields(
        FxStruct_pick(["customPluginArn"]),
      ),
    },
    input: Schemas_DeleteCustomPluginRequest,
    output: Schemas_DeleteCustomPluginResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const deleteWorkerConfigurationOperation = () =>
  ({
    name: "DeleteWorkerConfiguration",
    method: "DELETE",
    path: "/v1/worker-configurations/:workerConfigurationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkerConfigurationRequest.mapFields(
        FxStruct_pick(["workerConfigurationArn"]),
      ),
    },
    input: Schemas_DeleteWorkerConfigurationRequest,
    output: Schemas_DeleteWorkerConfigurationResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const describeConnectorOperation = () =>
  ({
    name: "DescribeConnector",
    method: "GET",
    path: "/v1/connectors/:connectorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
    },
    input: Schemas_DescribeConnectorRequest,
    output: Schemas_DescribeConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const describeConnectorOperationOperation = () =>
  ({
    name: "DescribeConnectorOperation",
    method: "GET",
    path: "/v1/connectorOperations/:connectorOperationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeConnectorOperationRequest.mapFields(
        FxStruct_pick(["connectorOperationArn"]),
      ),
    },
    input: Schemas_DescribeConnectorOperationRequest,
    output: Schemas_DescribeConnectorOperationResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const describeCustomPluginOperation = () =>
  ({
    name: "DescribeCustomPlugin",
    method: "GET",
    path: "/v1/custom-plugins/:customPluginArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCustomPluginRequest.mapFields(
        FxStruct_pick(["customPluginArn"]),
      ),
    },
    input: Schemas_DescribeCustomPluginRequest,
    output: Schemas_DescribeCustomPluginResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const describeWorkerConfigurationOperation = () =>
  ({
    name: "DescribeWorkerConfiguration",
    method: "GET",
    path: "/v1/worker-configurations/:workerConfigurationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkerConfigurationRequest.mapFields(
        FxStruct_pick(["workerConfigurationArn"]),
      ),
    },
    input: Schemas_DescribeWorkerConfigurationRequest,
    output: Schemas_DescribeWorkerConfigurationResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const listConnectorOperationsOperation = () =>
  ({
    name: "ListConnectorOperations",
    method: "GET",
    path: "/v1/connectors/:connectorArn/operations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConnectorOperationsRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
      query: Schemas_ListConnectorOperationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListConnectorOperationsRequest,
    output: Schemas_ListConnectorOperationsResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "GET",
    path: "/v1/connectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "connectorNamePrefix"]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const listCustomPluginsOperation = () =>
  ({
    name: "ListCustomPlugins",
    method: "GET",
    path: "/v1/custom-plugins",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomPluginsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "namePrefix"]),
      ),
    },
    input: Schemas_ListCustomPluginsRequest,
    output: Schemas_ListCustomPluginsResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceArn",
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
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const listWorkerConfigurationsOperation = () =>
  ({
    name: "ListWorkerConfigurations",
    method: "GET",
    path: "/v1/worker-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkerConfigurationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "namePrefix"]),
      ),
    },
    input: Schemas_ListWorkerConfigurationsRequest,
    output: Schemas_ListWorkerConfigurationsResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const pauseConnectorOperation = () =>
  ({
    name: "PauseConnector",
    method: "PUT",
    path: "/v1/connectors/:connectorArn/pause",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PauseConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
    },
    input: Schemas_PauseConnectorRequest,
    output: Schemas_PauseConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorConflictException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const restartConnectorOperation = () =>
  ({
    name: "RestartConnector",
    method: "POST",
    path: "/v1/connectors/:connectorArn/restart",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RestartConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
      query: Schemas_RestartConnectorRequest.mapFields(
        FxStruct_pick(["onlyFailedTasks"]),
      ),
    },
    input: Schemas_RestartConnectorRequest,
    output: Schemas_RestartConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const resumeConnectorOperation = () =>
  ({
    name: "ResumeConnector",
    method: "PUT",
    path: "/v1/connectors/:connectorArn/resume",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResumeConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
    },
    input: Schemas_ResumeConnectorRequest,
    output: Schemas_ResumeConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorConflictException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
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
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorConflictException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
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
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

const updateConnectorOperation = () =>
  ({
    name: "UpdateConnector",
    method: "PUT",
    path: "/v1/connectors/:connectorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
      query: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick(["currentVersion"]),
      ),
      payload: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick([
          "workerConfiguration",
          "useDefaultWorkerConfiguration",
          "connectorConfiguration",
          "plugins",
          "skipHealthValidation",
          "capacity",
        ]),
      ),
    },
    input: Schemas_UpdateConnectorRequest,
    output: Schemas_UpdateConnectorResponseContent,
    errors: [
      kafkaConnectErrorBadRequestException,
      kafkaConnectErrorForbiddenException,
      kafkaConnectErrorInternalServerErrorException,
      kafkaConnectErrorNotFoundException,
      kafkaConnectErrorServiceUnavailableException,
      kafkaConnectErrorTooManyRequestsException,
      kafkaConnectErrorUnauthorizedException,
    ],
  }) as const;

/** Creates a connector using the specified properties. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(createConnectorOperation()),
  );

/** Creates a custom plugin using the specified properties. */
export const makeCreateCustomPlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(createCustomPluginOperation()),
  );

/** Creates a worker configuration using the specified properties. */
export const makeCreateWorkerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(
      createWorkerConfigurationOperation(),
    ),
  );

/** Deletes the specified connector. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(deleteConnectorOperation()),
  );

/** Deletes a custom plugin. */
export const makeDeleteCustomPlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(deleteCustomPluginOperation()),
  );

/** Deletes the specified worker configuration. */
export const makeDeleteWorkerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(
      deleteWorkerConfigurationOperation(),
    ),
  );

/** Returns summary information about the connector. */
export const makeDescribeConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(describeConnectorOperation()),
  );

/** Returns information about the specified connector's operations. */
export const makeDescribeConnectorOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(
      describeConnectorOperationOperation(),
    ),
  );

/** A summary description of the custom plugin. */
export const makeDescribeCustomPlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(describeCustomPluginOperation()),
  );

/** Returns information about a worker configuration. */
export const makeDescribeWorkerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(
      describeWorkerConfigurationOperation(),
    ),
  );

/** Lists information about a connector's operation(s). This call returns one page. Use listConnectorOperationsPages to read subsequent pages. */
export const makeListConnectorOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(listConnectorOperationsOperation()),
  );

/** Returns a list of all the connectors in this account and Region. The list is limited to connectors whose name starts with the specified prefix. The response also includes a description of each of the listed connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(listConnectorsOperation()),
  );

/** Returns a list of all of the custom plugins in this account and Region. This call returns one page. Use listCustomPluginsPages to read subsequent pages. */
export const makeListCustomPlugins = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(listCustomPluginsOperation()),
  );

/** Lists all the tags attached to the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(listTagsForResourceOperation()),
  );

/** Returns a list of all of the worker configurations in this account and Region. This call returns one page. Use listWorkerConfigurationsPages to read subsequent pages. */
export const makeListWorkerConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(listWorkerConfigurationsOperation()),
  );

/** Pauses the specified connector. The operation runs asynchronously. To track the pause, pass the connector operation ARN from the response to DescribeConnectorOperation. */
export const makePauseConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(pauseConnectorOperation()),
  );

/** Restarts the specified connector. By default, this operation restarts the connector and all of its tasks. This operation is asynchronous and returns a connector operation ARN that you can pass to DescribeConnectorOperation to track the state of the restart. */
export const makeRestartConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(restartConnectorOperation()),
  );

/** Resumes the specified paused connector. The operation runs asynchronously. To track the resume, pass the connector operation ARN from the response to DescribeConnectorOperation. */
export const makeResumeConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(resumeConnectorOperation()),
  );

/** Attaches tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(untagResourceOperation()),
  );

/** Updates the specified connector. In the request body, you can update either the connector's worker setting or its connector configuration, but not both in the same request. To update the worker setting, specify one or more of capacity, plugins, workerConfiguration, or useDefaultWorkerConfiguration. To update the connector configuration, specify only connectorConfiguration. */
export const makeUpdateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaConnectService)(updateConnectorOperation()),
  );

/** The makeKafkaConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKafkaConnectClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kafkaConnectService);
    const bindOperationPages = aws.bindOperationPages(kafkaConnectService);
    const listConnectorOperationsOperationDefinition =
      listConnectorOperationsOperation();
    const listConnectorsOperationDefinition = listConnectorsOperation();
    const listCustomPluginsOperationDefinition = listCustomPluginsOperation();
    const listWorkerConfigurationsOperationDefinition =
      listWorkerConfigurationsOperation();
    return {
      /** Creates a connector using the specified properties. */
      createConnector: bindOperation(createConnectorOperation()),
      /** Creates a custom plugin using the specified properties. */
      createCustomPlugin: bindOperation(createCustomPluginOperation()),
      /** Creates a worker configuration using the specified properties. */
      createWorkerConfiguration: bindOperation(
        createWorkerConfigurationOperation(),
      ),
      /** Deletes the specified connector. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
      /** Deletes a custom plugin. */
      deleteCustomPlugin: bindOperation(deleteCustomPluginOperation()),
      /** Deletes the specified worker configuration. */
      deleteWorkerConfiguration: bindOperation(
        deleteWorkerConfigurationOperation(),
      ),
      /** Returns summary information about the connector. */
      describeConnector: bindOperation(describeConnectorOperation()),
      /** Returns information about the specified connector's operations. */
      describeConnectorOperation: bindOperation(
        describeConnectorOperationOperation(),
      ),
      /** A summary description of the custom plugin. */
      describeCustomPlugin: bindOperation(describeCustomPluginOperation()),
      /** Returns information about a worker configuration. */
      describeWorkerConfiguration: bindOperation(
        describeWorkerConfigurationOperation(),
      ),
      /** Lists information about a connector's operation(s). This call returns one page. Use listConnectorOperationsPages to read subsequent pages. */
      listConnectorOperations: bindOperation(
        listConnectorOperationsOperationDefinition,
      ),
      /** Returns a list of all the connectors in this account and Region. The list is limited to connectors whose name starts with the specified prefix. The response also includes a description of each of the listed connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
      /** Returns a list of all of the custom plugins in this account and Region. This call returns one page. Use listCustomPluginsPages to read subsequent pages. */
      listCustomPlugins: bindOperation(listCustomPluginsOperationDefinition),
      /** Lists all the tags attached to the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of all of the worker configurations in this account and Region. This call returns one page. Use listWorkerConfigurationsPages to read subsequent pages. */
      listWorkerConfigurations: bindOperation(
        listWorkerConfigurationsOperationDefinition,
      ),
      /** Pauses the specified connector. The operation runs asynchronously. To track the pause, pass the connector operation ARN from the response to DescribeConnectorOperation. */
      pauseConnector: bindOperation(pauseConnectorOperation()),
      /** Restarts the specified connector. By default, this operation restarts the connector and all of its tasks. This operation is asynchronous and returns a connector operation ARN that you can pass to DescribeConnectorOperation to track the state of the restart. */
      restartConnector: bindOperation(restartConnectorOperation()),
      /** Resumes the specified paused connector. The operation runs asynchronously. To track the resume, pass the connector operation ARN from the response to DescribeConnectorOperation. */
      resumeConnector: bindOperation(resumeConnectorOperation()),
      /** Attaches tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified connector. In the request body, you can update either the connector's worker setting or its connector configuration, but not both in the same request. To update the worker setting, specify one or more of capacity, plugins, workerConfiguration, or useDefaultWorkerConfiguration. To update the connector configuration, specify only connectorConfiguration. */
      updateConnector: bindOperation(updateConnectorOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorOperationsPages: bindOperationPages(
        listConnectorOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomPluginsPages: bindOperationPages(
        listCustomPluginsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkerConfigurationsPages: bindOperationPages(
        listWorkerConfigurationsOperationDefinition,
      ),
    };
  },
);
