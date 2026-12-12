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
  CancelFlowExecutionsRequest as Schemas_CancelFlowExecutionsRequest,
  CancelFlowExecutionsResponseContent as Schemas_CancelFlowExecutionsResponseContent,
  ConflictException as Schemas_ConflictException,
  ConnectorAuthenticationException as Schemas_ConnectorAuthenticationException,
  ConnectorServerException as Schemas_ConnectorServerException,
  CreateConnectorProfileRequest as Schemas_CreateConnectorProfileRequest,
  CreateConnectorProfileResponseContent as Schemas_CreateConnectorProfileResponseContent,
  CreateFlowRequest as Schemas_CreateFlowRequest,
  CreateFlowResponseContent as Schemas_CreateFlowResponseContent,
  DeleteConnectorProfileRequest as Schemas_DeleteConnectorProfileRequest,
  DeleteFlowRequest as Schemas_DeleteFlowRequest,
  DescribeConnectorEntityRequest as Schemas_DescribeConnectorEntityRequest,
  DescribeConnectorEntityResponseContent as Schemas_DescribeConnectorEntityResponseContent,
  DescribeConnectorProfilesRequest as Schemas_DescribeConnectorProfilesRequest,
  DescribeConnectorProfilesResponseContent as Schemas_DescribeConnectorProfilesResponseContent,
  DescribeConnectorRequest as Schemas_DescribeConnectorRequest,
  DescribeConnectorResponseContent as Schemas_DescribeConnectorResponseContent,
  DescribeConnectorsRequest as Schemas_DescribeConnectorsRequest,
  DescribeConnectorsResponseContent as Schemas_DescribeConnectorsResponseContent,
  DescribeFlowExecutionRecordsRequest as Schemas_DescribeFlowExecutionRecordsRequest,
  DescribeFlowExecutionRecordsResponseContent as Schemas_DescribeFlowExecutionRecordsResponseContent,
  DescribeFlowRequest as Schemas_DescribeFlowRequest,
  DescribeFlowResponseContent as Schemas_DescribeFlowResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListConnectorEntitiesRequest as Schemas_ListConnectorEntitiesRequest,
  ListConnectorEntitiesResponseContent as Schemas_ListConnectorEntitiesResponseContent,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListFlowsRequest as Schemas_ListFlowsRequest,
  ListFlowsResponseContent as Schemas_ListFlowsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterConnectorRequest as Schemas_RegisterConnectorRequest,
  RegisterConnectorResponseContent as Schemas_RegisterConnectorResponseContent,
  ResetConnectorMetadataCacheRequest as Schemas_ResetConnectorMetadataCacheRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartFlowRequest as Schemas_StartFlowRequest,
  StartFlowResponseContent as Schemas_StartFlowResponseContent,
  StopFlowRequest as Schemas_StopFlowRequest,
  StopFlowResponseContent as Schemas_StopFlowResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnregisterConnectorRequest as Schemas_UnregisterConnectorRequest,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConnectorProfileRequest as Schemas_UpdateConnectorProfileRequest,
  UpdateConnectorProfileResponseContent as Schemas_UpdateConnectorProfileResponseContent,
  UpdateConnectorRegistrationRequest as Schemas_UpdateConnectorRegistrationRequest,
  UpdateConnectorRegistrationResponseContent as Schemas_UpdateConnectorRegistrationResponseContent,
  UpdateFlowRequest as Schemas_UpdateFlowRequest,
  UpdateFlowResponseContent as Schemas_UpdateFlowResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const appflowService: AwsServiceDefinition = {
  service: "com.amazonaws.appflow#SandstoneConfigurationServiceLambda",
  version: "2020-08-23",
  protocol: "restJson1",
  signingName: "appflow",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appflow.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appflow.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appflow.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appflow.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appflow.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appflow.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appflow-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appflow-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appflow-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appflow-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appflow-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appflow-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appflow.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appflow.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appflow.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appflow.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appflow.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appflow.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appflow-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appflow-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appflow-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appflow-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appflow-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appflow-fips.{region}.api.amazonwebservices.eu",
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

const appflowErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const appflowErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const appflowErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const appflowErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const appflowErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const appflowErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const appflowErrorConnectorAuthenticationException = {
  name: "ConnectorAuthenticationException",
  retryable: null,
  schema: Schemas_ConnectorAuthenticationException,
};

const appflowErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const appflowErrorConnectorServerException = {
  name: "ConnectorServerException",
  retryable: null,
  schema: Schemas_ConnectorServerException,
};

const appflowErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const cancelFlowExecutionsOperation = () =>
  ({
    name: "CancelFlowExecutions",
    method: "POST",
    path: "/cancel-flow-executions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelFlowExecutionsRequest.mapFields(
        FxStruct_pick(["executionIds", "flowName"]),
      ),
    },
    input: Schemas_CancelFlowExecutionsRequest,
    output: Schemas_CancelFlowExecutionsResponseContent,
    errors: [
      appflowErrorAccessDeniedException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorThrottlingException,
      appflowErrorValidationException,
    ],
  }) as const;

const createConnectorProfileOperation = () =>
  ({
    name: "CreateConnectorProfile",
    method: "POST",
    path: "/create-connector-profile",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectorProfileRequest.mapFields(
        FxStruct_pick([
          "connectorType",
          "connectorProfileConfig",
          "connectionMode",
          "connectorProfileName",
          "clientToken",
          "kmsArn",
          "connectorLabel",
        ]),
      ),
    },
    input: Schemas_CreateConnectorProfileRequest,
    output: Schemas_CreateConnectorProfileResponseContent,
    errors: [
      appflowErrorConflictException,
      appflowErrorConnectorAuthenticationException,
      appflowErrorInternalServerException,
      appflowErrorServiceQuotaExceededException,
      appflowErrorValidationException,
    ],
  }) as const;

const createFlowOperation = () =>
  ({
    name: "CreateFlow",
    method: "POST",
    path: "/create-flow",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateFlowRequest.mapFields(
        FxStruct_pick([
          "destinationFlowConfigList",
          "triggerConfig",
          "sourceFlowConfig",
          "clientToken",
          "kmsArn",
          "description",
          "flowName",
          "metadataCatalogConfig",
          "tasks",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFlowRequest,
    output: Schemas_CreateFlowResponseContent,
    errors: [
      appflowErrorAccessDeniedException,
      appflowErrorConflictException,
      appflowErrorConnectorAuthenticationException,
      appflowErrorConnectorServerException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorServiceQuotaExceededException,
      appflowErrorValidationException,
    ],
  }) as const;

const deleteConnectorProfileOperation = () =>
  ({
    name: "DeleteConnectorProfile",
    method: "POST",
    path: "/delete-connector-profile",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteConnectorProfileRequest.mapFields(
        FxStruct_pick(["forceDelete", "connectorProfileName"]),
      ),
    },
    input: Schemas_DeleteConnectorProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appflowErrorConflictException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
    ],
  }) as const;

const deleteFlowOperation = () =>
  ({
    name: "DeleteFlow",
    method: "POST",
    path: "/delete-flow",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteFlowRequest.mapFields(
        FxStruct_pick(["forceDelete", "flowName"]),
      ),
    },
    input: Schemas_DeleteFlowRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appflowErrorConflictException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
    ],
  }) as const;

const describeConnectorOperation = () =>
  ({
    name: "DescribeConnector",
    method: "POST",
    path: "/describe-connector",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeConnectorRequest.mapFields(
        FxStruct_pick(["connectorType", "connectorLabel"]),
      ),
    },
    input: Schemas_DescribeConnectorRequest,
    output: Schemas_DescribeConnectorResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const describeConnectorEntityOperation = () =>
  ({
    name: "DescribeConnectorEntity",
    method: "POST",
    path: "/describe-connector-entity",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeConnectorEntityRequest.mapFields(
        FxStruct_pick([
          "connectorType",
          "apiVersion",
          "connectorProfileName",
          "connectorEntityName",
        ]),
      ),
    },
    input: Schemas_DescribeConnectorEntityRequest,
    output: Schemas_DescribeConnectorEntityResponseContent,
    errors: [
      appflowErrorConnectorAuthenticationException,
      appflowErrorConnectorServerException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const describeConnectorProfilesOperation = () =>
  ({
    name: "DescribeConnectorProfiles",
    method: "POST",
    path: "/describe-connector-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeConnectorProfilesRequest.mapFields(
        FxStruct_pick([
          "connectorType",
          "maxResults",
          "nextToken",
          "connectorProfileNames",
          "connectorLabel",
        ]),
      ),
    },
    input: Schemas_DescribeConnectorProfilesRequest,
    output: Schemas_DescribeConnectorProfilesResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorValidationException,
    ],
  }) as const;

const describeConnectorsOperation = () =>
  ({
    name: "DescribeConnectors",
    method: "POST",
    path: "/describe-connectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeConnectorsRequest.mapFields(
        FxStruct_pick(["connectorTypes", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_DescribeConnectorsRequest,
    output: Schemas_DescribeConnectorsResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorValidationException,
    ],
  }) as const;

const describeFlowOperation = () =>
  ({
    name: "DescribeFlow",
    method: "POST",
    path: "/describe-flow",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeFlowRequest.mapFields(
        FxStruct_pick(["flowName"]),
      ),
    },
    input: Schemas_DescribeFlowRequest,
    output: Schemas_DescribeFlowResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
    ],
  }) as const;

const describeFlowExecutionRecordsOperation = () =>
  ({
    name: "DescribeFlowExecutionRecords",
    method: "POST",
    path: "/describe-flow-execution-records",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeFlowExecutionRecordsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "flowName"]),
      ),
    },
    input: Schemas_DescribeFlowExecutionRecordsRequest,
    output: Schemas_DescribeFlowExecutionRecordsResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const listConnectorEntitiesOperation = () =>
  ({
    name: "ListConnectorEntities",
    method: "POST",
    path: "/list-connector-entities",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConnectorEntitiesRequest.mapFields(
        FxStruct_pick([
          "connectorType",
          "apiVersion",
          "connectorProfileName",
          "maxResults",
          "nextToken",
          "entitiesPath",
        ]),
      ),
    },
    input: Schemas_ListConnectorEntitiesRequest,
    output: Schemas_ListConnectorEntitiesResponseContent,
    errors: [
      appflowErrorConnectorAuthenticationException,
      appflowErrorConnectorServerException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "POST",
    path: "/list-connectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorValidationException,
    ],
  }) as const;

const listFlowsOperation = () =>
  ({
    name: "ListFlows",
    method: "POST",
    path: "/list-flows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFlowsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFlowsRequest,
    output: Schemas_ListFlowsResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const registerConnectorOperation = () =>
  ({
    name: "RegisterConnector",
    method: "POST",
    path: "/register-connector",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterConnectorRequest.mapFields(
        FxStruct_pick([
          "connectorProvisioningType",
          "clientToken",
          "connectorLabel",
          "description",
          "connectorProvisioningConfig",
        ]),
      ),
    },
    input: Schemas_RegisterConnectorRequest,
    output: Schemas_RegisterConnectorResponseContent,
    errors: [
      appflowErrorAccessDeniedException,
      appflowErrorConflictException,
      appflowErrorConnectorAuthenticationException,
      appflowErrorConnectorServerException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorServiceQuotaExceededException,
      appflowErrorThrottlingException,
      appflowErrorValidationException,
    ],
  }) as const;

const resetConnectorMetadataCacheOperation = () =>
  ({
    name: "ResetConnectorMetadataCache",
    method: "POST",
    path: "/reset-connector-metadata-cache",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResetConnectorMetadataCacheRequest.mapFields(
        FxStruct_pick([
          "connectorType",
          "apiVersion",
          "connectorProfileName",
          "connectorEntityName",
          "entitiesPath",
        ]),
      ),
    },
    input: Schemas_ResetConnectorMetadataCacheRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appflowErrorConflictException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const startFlowOperation = () =>
  ({
    name: "StartFlow",
    method: "POST",
    path: "/start-flow",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartFlowRequest.mapFields(
        FxStruct_pick(["clientToken", "flowName"]),
      ),
    },
    input: Schemas_StartFlowRequest,
    output: Schemas_StartFlowResponseContent,
    errors: [
      appflowErrorConflictException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorServiceQuotaExceededException,
    ],
  }) as const;

const stopFlowOperation = () =>
  ({
    name: "StopFlow",
    method: "POST",
    path: "/stop-flow",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopFlowRequest.mapFields(FxStruct_pick(["flowName"])),
    },
    input: Schemas_StopFlowRequest,
    output: Schemas_StopFlowResponseContent,
    errors: [
      appflowErrorConflictException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorUnsupportedOperationException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const unregisterConnectorOperation = () =>
  ({
    name: "UnregisterConnector",
    method: "POST",
    path: "/unregister-connector",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UnregisterConnectorRequest.mapFields(
        FxStruct_pick(["forceDelete", "connectorLabel"]),
      ),
    },
    input: Schemas_UnregisterConnectorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appflowErrorConflictException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const updateConnectorProfileOperation = () =>
  ({
    name: "UpdateConnectorProfile",
    method: "POST",
    path: "/update-connector-profile",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateConnectorProfileRequest.mapFields(
        FxStruct_pick([
          "connectorProfileConfig",
          "connectionMode",
          "connectorProfileName",
          "clientToken",
        ]),
      ),
    },
    input: Schemas_UpdateConnectorProfileRequest,
    output: Schemas_UpdateConnectorProfileResponseContent,
    errors: [
      appflowErrorConflictException,
      appflowErrorConnectorAuthenticationException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorValidationException,
    ],
  }) as const;

const updateConnectorRegistrationOperation = () =>
  ({
    name: "UpdateConnectorRegistration",
    method: "POST",
    path: "/update-connector-registration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateConnectorRegistrationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "connectorLabel",
          "description",
          "connectorProvisioningConfig",
        ]),
      ),
    },
    input: Schemas_UpdateConnectorRegistrationRequest,
    output: Schemas_UpdateConnectorRegistrationResponseContent,
    errors: [
      appflowErrorAccessDeniedException,
      appflowErrorConflictException,
      appflowErrorConnectorAuthenticationException,
      appflowErrorConnectorServerException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorServiceQuotaExceededException,
      appflowErrorThrottlingException,
      appflowErrorValidationException,
    ],
  }) as const;

const updateFlowOperation = () =>
  ({
    name: "UpdateFlow",
    method: "POST",
    path: "/update-flow",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFlowRequest.mapFields(
        FxStruct_pick([
          "destinationFlowConfigList",
          "triggerConfig",
          "sourceFlowConfig",
          "clientToken",
          "description",
          "flowName",
          "metadataCatalogConfig",
          "tasks",
        ]),
      ),
    },
    input: Schemas_UpdateFlowRequest,
    output: Schemas_UpdateFlowResponseContent,
    errors: [
      appflowErrorAccessDeniedException,
      appflowErrorConflictException,
      appflowErrorConnectorAuthenticationException,
      appflowErrorConnectorServerException,
      appflowErrorInternalServerException,
      appflowErrorResourceNotFoundException,
      appflowErrorServiceQuotaExceededException,
      appflowErrorValidationException,
    ],
  }) as const;

/** Cancels active runs for a flow. */
export const makeCancelFlowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(cancelFlowExecutionsOperation()),
  );

/** Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector. */
export const makeCreateConnectorProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(createConnectorProfileOperation()),
  );

/** Enables your application to create a new flow using Amazon AppFlow. You must create a connector profile before calling this API. Please note that the Request Syntax below shows syntax for multiple destinations, however, you can only transfer data to one item in this list at a time. Amazon AppFlow does not currently support flows to multiple destinations at once. */
export const makeCreateFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(createFlowOperation()),
  );

/** Enables you to delete an existing connector profile. Success means AWS accepted the request. */
export const makeDeleteConnectorProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(deleteConnectorProfileOperation()),
  );

/** Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time. Success means AWS accepted the request. */
export const makeDeleteFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(deleteFlowOperation()),
  );

/** Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors. */
export const makeDescribeConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(describeConnectorOperation()),
  );

/** Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. */
export const makeDescribeConnectorEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(describeConnectorEntityOperation()),
  );

/** Returns a list of connector-profile details matching the provided connector-profile names and connector-types. Both input lists are optional, and you can use them to filter the result. This call returns one page. Use describeConnectorProfilesPages to read subsequent pages. */
export const makeDescribeConnectorProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(describeConnectorProfilesOperation()),
  );

/** Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a nextToken object, which can be be passed in to the next call to the DescribeConnectors API operation to retrieve the next page. This call returns one page. Use describeConnectorsPages to read subsequent pages. */
export const makeDescribeConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(describeConnectorsOperation()),
  );

/** Provides a description of the specified flow. */
export const makeDescribeFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(describeFlowOperation()),
  );

/** Fetches the execution history of the flow. This call returns one page. Use describeFlowExecutionRecordsPages to read subsequent pages. */
export const makeDescribeFlowExecutionRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(describeFlowExecutionRecordsOperation()),
  );

/** Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for Account and Opportunity entities, or query ServiceNow for the Incident entity. */
export const makeListConnectorEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(listConnectorEntitiesOperation()),
  );

/** Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(listConnectorsOperation()),
  );

/** Lists all of the flows associated with your account. This call returns one page. Use listFlowsPages to read subsequent pages. */
export const makeListFlows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(listFlowsOperation()),
  );

/** Retrieves the tags that are associated with a specified flow. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(listTagsForResourceOperation()),
  );

/** Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account. */
export const makeRegisterConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(registerConnectorOperation()),
  );

/** Resets metadata about your connector entities that Amazon AppFlow stored in its cache. Use this action when you want Amazon AppFlow to return the latest information about the data that you have in a source application. Success means AWS accepted the request. */
export const makeResetConnectorMetadataCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(resetConnectorMetadataCacheOperation()),
  );

/** Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For schedule and event-triggered flows, this operation activates the flow. */
export const makeStartFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(startFlowOperation()),
  );

/** Deactivates the existing flow. For on-demand flows, this operation returns an unsupportedOperationException error message. For schedule and event-triggered flows, this operation deactivates the flow. */
export const makeStopFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(stopFlowOperation()),
  );

/** Applies a tag to the specified flow. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(tagResourceOperation()),
  );

/** Unregisters the custom connector registered in your account that matches the connector label provided in the request. Success means AWS accepted the request. */
export const makeUnregisterConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(unregisterConnectorOperation()),
  );

/** Removes a tag from the specified flow. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(untagResourceOperation()),
  );

/** Updates a given connector profile associated with your account. */
export const makeUpdateConnectorProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(updateConnectorProfileOperation()),
  );

/** Updates a custom connector that you've previously registered. This operation updates the connector with one of the following: */
export const makeUpdateConnectorRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(updateConnectorRegistrationOperation()),
  );

/** Updates an existing flow. */
export const makeUpdateFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appflowService)(updateFlowOperation()),
  );

/** The makeAppflowClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppflowClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appflowService);
    const bindOperationPages = aws.bindOperationPages(appflowService);
    const describeConnectorProfilesOperationDefinition =
      describeConnectorProfilesOperation();
    const describeConnectorsOperationDefinition = describeConnectorsOperation();
    const describeFlowExecutionRecordsOperationDefinition =
      describeFlowExecutionRecordsOperation();
    const listConnectorsOperationDefinition = listConnectorsOperation();
    const listFlowsOperationDefinition = listFlowsOperation();
    return {
      /** Cancels active runs for a flow. */
      cancelFlowExecutions: bindOperation(cancelFlowExecutionsOperation()),
      /** Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector. */
      createConnectorProfile: bindOperation(createConnectorProfileOperation()),
      /** Enables your application to create a new flow using Amazon AppFlow. You must create a connector profile before calling this API. Please note that the Request Syntax below shows syntax for multiple destinations, however, you can only transfer data to one item in this list at a time. Amazon AppFlow does not currently support flows to multiple destinations at once. */
      createFlow: bindOperation(createFlowOperation()),
      /** Enables you to delete an existing connector profile. Success means AWS accepted the request. */
      deleteConnectorProfile: bindOperation(deleteConnectorProfileOperation()),
      /** Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time. Success means AWS accepted the request. */
      deleteFlow: bindOperation(deleteFlowOperation()),
      /** Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors. */
      describeConnector: bindOperation(describeConnectorOperation()),
      /** Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. */
      describeConnectorEntity: bindOperation(
        describeConnectorEntityOperation(),
      ),
      /** Returns a list of connector-profile details matching the provided connector-profile names and connector-types. Both input lists are optional, and you can use them to filter the result. This call returns one page. Use describeConnectorProfilesPages to read subsequent pages. */
      describeConnectorProfiles: bindOperation(
        describeConnectorProfilesOperationDefinition,
      ),
      /** Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a nextToken object, which can be be passed in to the next call to the DescribeConnectors API operation to retrieve the next page. This call returns one page. Use describeConnectorsPages to read subsequent pages. */
      describeConnectors: bindOperation(describeConnectorsOperationDefinition),
      /** Provides a description of the specified flow. */
      describeFlow: bindOperation(describeFlowOperation()),
      /** Fetches the execution history of the flow. This call returns one page. Use describeFlowExecutionRecordsPages to read subsequent pages. */
      describeFlowExecutionRecords: bindOperation(
        describeFlowExecutionRecordsOperationDefinition,
      ),
      /** Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for Account and Opportunity entities, or query ServiceNow for the Incident entity. */
      listConnectorEntities: bindOperation(listConnectorEntitiesOperation()),
      /** Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
      /** Lists all of the flows associated with your account. This call returns one page. Use listFlowsPages to read subsequent pages. */
      listFlows: bindOperation(listFlowsOperationDefinition),
      /** Retrieves the tags that are associated with a specified flow. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account. */
      registerConnector: bindOperation(registerConnectorOperation()),
      /** Resets metadata about your connector entities that Amazon AppFlow stored in its cache. Use this action when you want Amazon AppFlow to return the latest information about the data that you have in a source application. Success means AWS accepted the request. */
      resetConnectorMetadataCache: bindOperation(
        resetConnectorMetadataCacheOperation(),
      ),
      /** Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For schedule and event-triggered flows, this operation activates the flow. */
      startFlow: bindOperation(startFlowOperation()),
      /** Deactivates the existing flow. For on-demand flows, this operation returns an unsupportedOperationException error message. For schedule and event-triggered flows, this operation deactivates the flow. */
      stopFlow: bindOperation(stopFlowOperation()),
      /** Applies a tag to the specified flow. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Unregisters the custom connector registered in your account that matches the connector label provided in the request. Success means AWS accepted the request. */
      unregisterConnector: bindOperation(unregisterConnectorOperation()),
      /** Removes a tag from the specified flow. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a given connector profile associated with your account. */
      updateConnectorProfile: bindOperation(updateConnectorProfileOperation()),
      /** Updates a custom connector that you've previously registered. This operation updates the connector with one of the following: */
      updateConnectorRegistration: bindOperation(
        updateConnectorRegistrationOperation(),
      ),
      /** Updates an existing flow. */
      updateFlow: bindOperation(updateFlowOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeConnectorProfilesPages: bindOperationPages(
        describeConnectorProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeConnectorsPages: bindOperationPages(
        describeConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFlowExecutionRecordsPages: bindOperationPages(
        describeFlowExecutionRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowsPages: bindOperationPages(listFlowsOperationDefinition),
    };
  },
);
