import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AssociateRoleToGroupRequest as Schemas_AssociateRoleToGroupRequest,
  AssociateRoleToGroupResponseContent as Schemas_AssociateRoleToGroupResponseContent,
  AssociateServiceRoleToAccountRequest as Schemas_AssociateServiceRoleToAccountRequest,
  AssociateServiceRoleToAccountResponseContent as Schemas_AssociateServiceRoleToAccountResponseContent,
  BadRequestException as Schemas_BadRequestException,
  CreateConnectorDefinitionRequest as Schemas_CreateConnectorDefinitionRequest,
  CreateConnectorDefinitionResponseContent as Schemas_CreateConnectorDefinitionResponseContent,
  CreateConnectorDefinitionVersionRequest as Schemas_CreateConnectorDefinitionVersionRequest,
  CreateConnectorDefinitionVersionResponseContent as Schemas_CreateConnectorDefinitionVersionResponseContent,
  CreateCoreDefinitionRequest as Schemas_CreateCoreDefinitionRequest,
  CreateCoreDefinitionResponseContent as Schemas_CreateCoreDefinitionResponseContent,
  CreateCoreDefinitionVersionRequest as Schemas_CreateCoreDefinitionVersionRequest,
  CreateCoreDefinitionVersionResponseContent as Schemas_CreateCoreDefinitionVersionResponseContent,
  CreateDeploymentRequest as Schemas_CreateDeploymentRequest,
  CreateDeploymentResponseContent as Schemas_CreateDeploymentResponseContent,
  CreateDeviceDefinitionRequest as Schemas_CreateDeviceDefinitionRequest,
  CreateDeviceDefinitionResponseContent as Schemas_CreateDeviceDefinitionResponseContent,
  CreateDeviceDefinitionVersionRequest as Schemas_CreateDeviceDefinitionVersionRequest,
  CreateDeviceDefinitionVersionResponseContent as Schemas_CreateDeviceDefinitionVersionResponseContent,
  CreateFunctionDefinitionRequest as Schemas_CreateFunctionDefinitionRequest,
  CreateFunctionDefinitionResponseContent as Schemas_CreateFunctionDefinitionResponseContent,
  CreateFunctionDefinitionVersionRequest as Schemas_CreateFunctionDefinitionVersionRequest,
  CreateFunctionDefinitionVersionResponseContent as Schemas_CreateFunctionDefinitionVersionResponseContent,
  CreateGroupCertificateAuthorityRequest as Schemas_CreateGroupCertificateAuthorityRequest,
  CreateGroupCertificateAuthorityResponseContent as Schemas_CreateGroupCertificateAuthorityResponseContent,
  CreateGroupRequest as Schemas_CreateGroupRequest,
  CreateGroupResponseContent as Schemas_CreateGroupResponseContent,
  CreateGroupVersionRequest as Schemas_CreateGroupVersionRequest,
  CreateGroupVersionResponseContent as Schemas_CreateGroupVersionResponseContent,
  CreateLoggerDefinitionRequest as Schemas_CreateLoggerDefinitionRequest,
  CreateLoggerDefinitionResponseContent as Schemas_CreateLoggerDefinitionResponseContent,
  CreateLoggerDefinitionVersionRequest as Schemas_CreateLoggerDefinitionVersionRequest,
  CreateLoggerDefinitionVersionResponseContent as Schemas_CreateLoggerDefinitionVersionResponseContent,
  CreateResourceDefinitionRequest as Schemas_CreateResourceDefinitionRequest,
  CreateResourceDefinitionResponseContent as Schemas_CreateResourceDefinitionResponseContent,
  CreateResourceDefinitionVersionRequest as Schemas_CreateResourceDefinitionVersionRequest,
  CreateResourceDefinitionVersionResponseContent as Schemas_CreateResourceDefinitionVersionResponseContent,
  CreateSoftwareUpdateJobRequest as Schemas_CreateSoftwareUpdateJobRequest,
  CreateSoftwareUpdateJobResponseContent as Schemas_CreateSoftwareUpdateJobResponseContent,
  CreateSubscriptionDefinitionRequest as Schemas_CreateSubscriptionDefinitionRequest,
  CreateSubscriptionDefinitionResponseContent as Schemas_CreateSubscriptionDefinitionResponseContent,
  CreateSubscriptionDefinitionVersionRequest as Schemas_CreateSubscriptionDefinitionVersionRequest,
  CreateSubscriptionDefinitionVersionResponseContent as Schemas_CreateSubscriptionDefinitionVersionResponseContent,
  DeleteConnectorDefinitionRequest as Schemas_DeleteConnectorDefinitionRequest,
  DeleteCoreDefinitionRequest as Schemas_DeleteCoreDefinitionRequest,
  DeleteDeviceDefinitionRequest as Schemas_DeleteDeviceDefinitionRequest,
  DeleteFunctionDefinitionRequest as Schemas_DeleteFunctionDefinitionRequest,
  DeleteGroupRequest as Schemas_DeleteGroupRequest,
  DeleteLoggerDefinitionRequest as Schemas_DeleteLoggerDefinitionRequest,
  DeleteResourceDefinitionRequest as Schemas_DeleteResourceDefinitionRequest,
  DeleteSubscriptionDefinitionRequest as Schemas_DeleteSubscriptionDefinitionRequest,
  DisassociateRoleFromGroupRequest as Schemas_DisassociateRoleFromGroupRequest,
  DisassociateRoleFromGroupResponseContent as Schemas_DisassociateRoleFromGroupResponseContent,
  DisassociateServiceRoleFromAccountRequest as Schemas_DisassociateServiceRoleFromAccountRequest,
  DisassociateServiceRoleFromAccountResponseContent as Schemas_DisassociateServiceRoleFromAccountResponseContent,
  GetAssociatedRoleRequest as Schemas_GetAssociatedRoleRequest,
  GetAssociatedRoleResponseContent as Schemas_GetAssociatedRoleResponseContent,
  GetBulkDeploymentStatusRequest as Schemas_GetBulkDeploymentStatusRequest,
  GetBulkDeploymentStatusResponseContent as Schemas_GetBulkDeploymentStatusResponseContent,
  GetConnectivityInfoRequest as Schemas_GetConnectivityInfoRequest,
  GetConnectivityInfoResponseContent as Schemas_GetConnectivityInfoResponseContent,
  GetConnectorDefinitionRequest as Schemas_GetConnectorDefinitionRequest,
  GetConnectorDefinitionResponseContent as Schemas_GetConnectorDefinitionResponseContent,
  GetConnectorDefinitionVersionRequest as Schemas_GetConnectorDefinitionVersionRequest,
  GetConnectorDefinitionVersionResponseContent as Schemas_GetConnectorDefinitionVersionResponseContent,
  GetCoreDefinitionRequest as Schemas_GetCoreDefinitionRequest,
  GetCoreDefinitionResponseContent as Schemas_GetCoreDefinitionResponseContent,
  GetCoreDefinitionVersionRequest as Schemas_GetCoreDefinitionVersionRequest,
  GetCoreDefinitionVersionResponseContent as Schemas_GetCoreDefinitionVersionResponseContent,
  GetDeploymentStatusRequest as Schemas_GetDeploymentStatusRequest,
  GetDeploymentStatusResponseContent as Schemas_GetDeploymentStatusResponseContent,
  GetDeviceDefinitionRequest as Schemas_GetDeviceDefinitionRequest,
  GetDeviceDefinitionResponseContent as Schemas_GetDeviceDefinitionResponseContent,
  GetDeviceDefinitionVersionRequest as Schemas_GetDeviceDefinitionVersionRequest,
  GetDeviceDefinitionVersionResponseContent as Schemas_GetDeviceDefinitionVersionResponseContent,
  GetFunctionDefinitionRequest as Schemas_GetFunctionDefinitionRequest,
  GetFunctionDefinitionResponseContent as Schemas_GetFunctionDefinitionResponseContent,
  GetFunctionDefinitionVersionRequest as Schemas_GetFunctionDefinitionVersionRequest,
  GetFunctionDefinitionVersionResponseContent as Schemas_GetFunctionDefinitionVersionResponseContent,
  GetGroupCertificateAuthorityRequest as Schemas_GetGroupCertificateAuthorityRequest,
  GetGroupCertificateAuthorityResponseContent as Schemas_GetGroupCertificateAuthorityResponseContent,
  GetGroupCertificateConfigurationRequest as Schemas_GetGroupCertificateConfigurationRequest,
  GetGroupCertificateConfigurationResponseContent as Schemas_GetGroupCertificateConfigurationResponseContent,
  GetGroupRequest as Schemas_GetGroupRequest,
  GetGroupResponseContent as Schemas_GetGroupResponseContent,
  GetGroupVersionRequest as Schemas_GetGroupVersionRequest,
  GetGroupVersionResponseContent as Schemas_GetGroupVersionResponseContent,
  GetLoggerDefinitionRequest as Schemas_GetLoggerDefinitionRequest,
  GetLoggerDefinitionResponseContent as Schemas_GetLoggerDefinitionResponseContent,
  GetLoggerDefinitionVersionRequest as Schemas_GetLoggerDefinitionVersionRequest,
  GetLoggerDefinitionVersionResponseContent as Schemas_GetLoggerDefinitionVersionResponseContent,
  GetResourceDefinitionRequest as Schemas_GetResourceDefinitionRequest,
  GetResourceDefinitionResponseContent as Schemas_GetResourceDefinitionResponseContent,
  GetResourceDefinitionVersionRequest as Schemas_GetResourceDefinitionVersionRequest,
  GetResourceDefinitionVersionResponseContent as Schemas_GetResourceDefinitionVersionResponseContent,
  GetServiceRoleForAccountRequest as Schemas_GetServiceRoleForAccountRequest,
  GetServiceRoleForAccountResponseContent as Schemas_GetServiceRoleForAccountResponseContent,
  GetSubscriptionDefinitionRequest as Schemas_GetSubscriptionDefinitionRequest,
  GetSubscriptionDefinitionResponseContent as Schemas_GetSubscriptionDefinitionResponseContent,
  GetSubscriptionDefinitionVersionRequest as Schemas_GetSubscriptionDefinitionVersionRequest,
  GetSubscriptionDefinitionVersionResponseContent as Schemas_GetSubscriptionDefinitionVersionResponseContent,
  GetThingRuntimeConfigurationRequest as Schemas_GetThingRuntimeConfigurationRequest,
  GetThingRuntimeConfigurationResponseContent as Schemas_GetThingRuntimeConfigurationResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListBulkDeploymentDetailedReportsRequest as Schemas_ListBulkDeploymentDetailedReportsRequest,
  ListBulkDeploymentDetailedReportsResponseContent as Schemas_ListBulkDeploymentDetailedReportsResponseContent,
  ListBulkDeploymentsRequest as Schemas_ListBulkDeploymentsRequest,
  ListBulkDeploymentsResponseContent as Schemas_ListBulkDeploymentsResponseContent,
  ListConnectorDefinitionsRequest as Schemas_ListConnectorDefinitionsRequest,
  ListConnectorDefinitionsResponseContent as Schemas_ListConnectorDefinitionsResponseContent,
  ListConnectorDefinitionVersionsRequest as Schemas_ListConnectorDefinitionVersionsRequest,
  ListConnectorDefinitionVersionsResponseContent as Schemas_ListConnectorDefinitionVersionsResponseContent,
  ListCoreDefinitionsRequest as Schemas_ListCoreDefinitionsRequest,
  ListCoreDefinitionsResponseContent as Schemas_ListCoreDefinitionsResponseContent,
  ListCoreDefinitionVersionsRequest as Schemas_ListCoreDefinitionVersionsRequest,
  ListCoreDefinitionVersionsResponseContent as Schemas_ListCoreDefinitionVersionsResponseContent,
  ListDeploymentsRequest as Schemas_ListDeploymentsRequest,
  ListDeploymentsResponseContent as Schemas_ListDeploymentsResponseContent,
  ListDeviceDefinitionsRequest as Schemas_ListDeviceDefinitionsRequest,
  ListDeviceDefinitionsResponseContent as Schemas_ListDeviceDefinitionsResponseContent,
  ListDeviceDefinitionVersionsRequest as Schemas_ListDeviceDefinitionVersionsRequest,
  ListDeviceDefinitionVersionsResponseContent as Schemas_ListDeviceDefinitionVersionsResponseContent,
  ListFunctionDefinitionsRequest as Schemas_ListFunctionDefinitionsRequest,
  ListFunctionDefinitionsResponseContent as Schemas_ListFunctionDefinitionsResponseContent,
  ListFunctionDefinitionVersionsRequest as Schemas_ListFunctionDefinitionVersionsRequest,
  ListFunctionDefinitionVersionsResponseContent as Schemas_ListFunctionDefinitionVersionsResponseContent,
  ListGroupCertificateAuthoritiesRequest as Schemas_ListGroupCertificateAuthoritiesRequest,
  ListGroupCertificateAuthoritiesResponseContent as Schemas_ListGroupCertificateAuthoritiesResponseContent,
  ListGroupsRequest as Schemas_ListGroupsRequest,
  ListGroupsResponseContent as Schemas_ListGroupsResponseContent,
  ListGroupVersionsRequest as Schemas_ListGroupVersionsRequest,
  ListGroupVersionsResponseContent as Schemas_ListGroupVersionsResponseContent,
  ListLoggerDefinitionsRequest as Schemas_ListLoggerDefinitionsRequest,
  ListLoggerDefinitionsResponseContent as Schemas_ListLoggerDefinitionsResponseContent,
  ListLoggerDefinitionVersionsRequest as Schemas_ListLoggerDefinitionVersionsRequest,
  ListLoggerDefinitionVersionsResponseContent as Schemas_ListLoggerDefinitionVersionsResponseContent,
  ListResourceDefinitionsRequest as Schemas_ListResourceDefinitionsRequest,
  ListResourceDefinitionsResponseContent as Schemas_ListResourceDefinitionsResponseContent,
  ListResourceDefinitionVersionsRequest as Schemas_ListResourceDefinitionVersionsRequest,
  ListResourceDefinitionVersionsResponseContent as Schemas_ListResourceDefinitionVersionsResponseContent,
  ListSubscriptionDefinitionsRequest as Schemas_ListSubscriptionDefinitionsRequest,
  ListSubscriptionDefinitionsResponseContent as Schemas_ListSubscriptionDefinitionsResponseContent,
  ListSubscriptionDefinitionVersionsRequest as Schemas_ListSubscriptionDefinitionVersionsRequest,
  ListSubscriptionDefinitionVersionsResponseContent as Schemas_ListSubscriptionDefinitionVersionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResetDeploymentsRequest as Schemas_ResetDeploymentsRequest,
  ResetDeploymentsResponseContent as Schemas_ResetDeploymentsResponseContent,
  StartBulkDeploymentRequest as Schemas_StartBulkDeploymentRequest,
  StartBulkDeploymentResponseContent as Schemas_StartBulkDeploymentResponseContent,
  StopBulkDeploymentRequest as Schemas_StopBulkDeploymentRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConnectivityInfoRequest as Schemas_UpdateConnectivityInfoRequest,
  UpdateConnectivityInfoResponseContent as Schemas_UpdateConnectivityInfoResponseContent,
  UpdateConnectorDefinitionRequest as Schemas_UpdateConnectorDefinitionRequest,
  UpdateCoreDefinitionRequest as Schemas_UpdateCoreDefinitionRequest,
  UpdateDeviceDefinitionRequest as Schemas_UpdateDeviceDefinitionRequest,
  UpdateFunctionDefinitionRequest as Schemas_UpdateFunctionDefinitionRequest,
  UpdateGroupCertificateConfigurationRequest as Schemas_UpdateGroupCertificateConfigurationRequest,
  UpdateGroupCertificateConfigurationResponseContent as Schemas_UpdateGroupCertificateConfigurationResponseContent,
  UpdateGroupRequest as Schemas_UpdateGroupRequest,
  UpdateLoggerDefinitionRequest as Schemas_UpdateLoggerDefinitionRequest,
  UpdateResourceDefinitionRequest as Schemas_UpdateResourceDefinitionRequest,
  UpdateSubscriptionDefinitionRequest as Schemas_UpdateSubscriptionDefinitionRequest,
  UpdateThingRuntimeConfigurationRequest as Schemas_UpdateThingRuntimeConfigurationRequest,
} from "./schemas.js";

export const greengrassService: AwsServiceDefinition = {
  service: "com.amazonaws.greengrass#Greengrass",
  version: "2017-06-07",
  protocol: "restJson1",
  signingName: "greengrass",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://greengrass.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://greengrass-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://greengrass.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://greengrass.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://greengrass-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass-fips.{region}.api.amazonwebservices.eu",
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

const greengrassErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const greengrassErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const associateRoleToGroupOperation = () =>
  ({
    name: "AssociateRoleToGroup",
    method: "PUT",
    path: "/greengrass/groups/:GroupId/role",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateRoleToGroupRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      payload: Schemas_AssociateRoleToGroupRequest.mapFields(
        FxStruct_pick(["RoleArn"]),
      ),
    },
    input: Schemas_AssociateRoleToGroupRequest,
    output: Schemas_AssociateRoleToGroupResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const associateServiceRoleToAccountOperation = () =>
  ({
    name: "AssociateServiceRoleToAccount",
    method: "PUT",
    path: "/greengrass/servicerole",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateServiceRoleToAccountRequest.mapFields(
        FxStruct_pick(["RoleArn"]),
      ),
    },
    input: Schemas_AssociateServiceRoleToAccountRequest,
    output: Schemas_AssociateServiceRoleToAccountResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const createConnectorDefinitionOperation = () =>
  ({
    name: "CreateConnectorDefinition",
    method: "POST",
    path: "/greengrass/definition/connectors",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateConnectorDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateConnectorDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateConnectorDefinitionRequest,
    output: Schemas_CreateConnectorDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createConnectorDefinitionVersionOperation = () =>
  ({
    name: "CreateConnectorDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/connectors/:ConnectorDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateConnectorDefinitionVersionRequest.mapFields(
        FxStruct_pick(["ConnectorDefinitionId"]),
      ),
      headers: Schemas_CreateConnectorDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateConnectorDefinitionVersionRequest.mapFields(
        FxStruct_pick(["Connectors"]),
      ),
    },
    input: Schemas_CreateConnectorDefinitionVersionRequest,
    output: Schemas_CreateConnectorDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createCoreDefinitionOperation = () =>
  ({
    name: "CreateCoreDefinition",
    method: "POST",
    path: "/greengrass/definition/cores",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateCoreDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateCoreDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateCoreDefinitionRequest,
    output: Schemas_CreateCoreDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createCoreDefinitionVersionOperation = () =>
  ({
    name: "CreateCoreDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/cores/:CoreDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCoreDefinitionVersionRequest.mapFields(
        FxStruct_pick(["CoreDefinitionId"]),
      ),
      headers: Schemas_CreateCoreDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateCoreDefinitionVersionRequest.mapFields(
        FxStruct_pick(["Cores"]),
      ),
    },
    input: Schemas_CreateCoreDefinitionVersionRequest,
    output: Schemas_CreateCoreDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/greengrass/groups/:GroupId/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      headers: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["DeploymentId", "GroupVersionId", "DeploymentType"]),
      ),
    },
    input: Schemas_CreateDeploymentRequest,
    output: Schemas_CreateDeploymentResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createDeviceDefinitionOperation = () =>
  ({
    name: "CreateDeviceDefinition",
    method: "POST",
    path: "/greengrass/definition/devices",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateDeviceDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateDeviceDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateDeviceDefinitionRequest,
    output: Schemas_CreateDeviceDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createDeviceDefinitionVersionOperation = () =>
  ({
    name: "CreateDeviceDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/devices/:DeviceDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDeviceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["DeviceDefinitionId"]),
      ),
      headers: Schemas_CreateDeviceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateDeviceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["Devices"]),
      ),
    },
    input: Schemas_CreateDeviceDefinitionVersionRequest,
    output: Schemas_CreateDeviceDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createFunctionDefinitionOperation = () =>
  ({
    name: "CreateFunctionDefinition",
    method: "POST",
    path: "/greengrass/definition/functions",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateFunctionDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateFunctionDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateFunctionDefinitionRequest,
    output: Schemas_CreateFunctionDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createFunctionDefinitionVersionOperation = () =>
  ({
    name: "CreateFunctionDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/functions/:FunctionDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateFunctionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["FunctionDefinitionId"]),
      ),
      headers: Schemas_CreateFunctionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateFunctionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["DefaultConfig", "Functions"]),
      ),
    },
    input: Schemas_CreateFunctionDefinitionVersionRequest,
    output: Schemas_CreateFunctionDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/greengrass/groups",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateGroupRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateGroupRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateGroupRequest,
    output: Schemas_CreateGroupResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createGroupCertificateAuthorityOperation = () =>
  ({
    name: "CreateGroupCertificateAuthority",
    method: "POST",
    path: "/greengrass/groups/:GroupId/certificateauthorities",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateGroupCertificateAuthorityRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      headers: Schemas_CreateGroupCertificateAuthorityRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
    },
    input: Schemas_CreateGroupCertificateAuthorityRequest,
    output: Schemas_CreateGroupCertificateAuthorityResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const createGroupVersionOperation = () =>
  ({
    name: "CreateGroupVersion",
    method: "POST",
    path: "/greengrass/groups/:GroupId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateGroupVersionRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      headers: Schemas_CreateGroupVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateGroupVersionRequest.mapFields(
        FxStruct_pick([
          "LoggerDefinitionVersionArn",
          "DeviceDefinitionVersionArn",
          "FunctionDefinitionVersionArn",
          "CoreDefinitionVersionArn",
          "ConnectorDefinitionVersionArn",
          "ResourceDefinitionVersionArn",
          "SubscriptionDefinitionVersionArn",
        ]),
      ),
    },
    input: Schemas_CreateGroupVersionRequest,
    output: Schemas_CreateGroupVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createLoggerDefinitionOperation = () =>
  ({
    name: "CreateLoggerDefinition",
    method: "POST",
    path: "/greengrass/definition/loggers",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateLoggerDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateLoggerDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateLoggerDefinitionRequest,
    output: Schemas_CreateLoggerDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createLoggerDefinitionVersionOperation = () =>
  ({
    name: "CreateLoggerDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/loggers/:LoggerDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLoggerDefinitionVersionRequest.mapFields(
        FxStruct_pick(["LoggerDefinitionId"]),
      ),
      headers: Schemas_CreateLoggerDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateLoggerDefinitionVersionRequest.mapFields(
        FxStruct_pick(["Loggers"]),
      ),
    },
    input: Schemas_CreateLoggerDefinitionVersionRequest,
    output: Schemas_CreateLoggerDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createResourceDefinitionOperation = () =>
  ({
    name: "CreateResourceDefinition",
    method: "POST",
    path: "/greengrass/definition/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateResourceDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateResourceDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateResourceDefinitionRequest,
    output: Schemas_CreateResourceDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createResourceDefinitionVersionOperation = () =>
  ({
    name: "CreateResourceDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/resources/:ResourceDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateResourceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["ResourceDefinitionId"]),
      ),
      headers: Schemas_CreateResourceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateResourceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["Resources"]),
      ),
    },
    input: Schemas_CreateResourceDefinitionVersionRequest,
    output: Schemas_CreateResourceDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createSoftwareUpdateJobOperation = () =>
  ({
    name: "CreateSoftwareUpdateJob",
    method: "POST",
    path: "/greengrass/updates",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateSoftwareUpdateJobRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateSoftwareUpdateJobRequest.mapFields(
        FxStruct_pick([
          "S3UrlSignerRole",
          "UpdateAgentLogLevel",
          "UpdateTargetsArchitecture",
          "SoftwareToUpdate",
          "UpdateTargets",
          "UpdateTargetsOperatingSystem",
        ]),
      ),
    },
    input: Schemas_CreateSoftwareUpdateJobRequest,
    output: Schemas_CreateSoftwareUpdateJobResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const createSubscriptionDefinitionOperation = () =>
  ({
    name: "CreateSubscriptionDefinition",
    method: "POST",
    path: "/greengrass/definition/subscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateSubscriptionDefinitionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateSubscriptionDefinitionRequest.mapFields(
        FxStruct_pick(["InitialVersion", "Name", "tags"]),
      ),
    },
    input: Schemas_CreateSubscriptionDefinitionRequest,
    output: Schemas_CreateSubscriptionDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const createSubscriptionDefinitionVersionOperation = () =>
  ({
    name: "CreateSubscriptionDefinitionVersion",
    method: "POST",
    path: "/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSubscriptionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["SubscriptionDefinitionId"]),
      ),
      headers: Schemas_CreateSubscriptionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateSubscriptionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["Subscriptions"]),
      ),
    },
    input: Schemas_CreateSubscriptionDefinitionVersionRequest,
    output: Schemas_CreateSubscriptionDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteConnectorDefinitionOperation = () =>
  ({
    name: "DeleteConnectorDefinition",
    method: "DELETE",
    path: "/greengrass/definition/connectors/:ConnectorDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectorDefinitionRequest.mapFields(
        FxStruct_pick(["ConnectorDefinitionId"]),
      ),
    },
    input: Schemas_DeleteConnectorDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteCoreDefinitionOperation = () =>
  ({
    name: "DeleteCoreDefinition",
    method: "DELETE",
    path: "/greengrass/definition/cores/:CoreDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCoreDefinitionRequest.mapFields(
        FxStruct_pick(["CoreDefinitionId"]),
      ),
    },
    input: Schemas_DeleteCoreDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteDeviceDefinitionOperation = () =>
  ({
    name: "DeleteDeviceDefinition",
    method: "DELETE",
    path: "/greengrass/definition/devices/:DeviceDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDeviceDefinitionRequest.mapFields(
        FxStruct_pick(["DeviceDefinitionId"]),
      ),
    },
    input: Schemas_DeleteDeviceDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteFunctionDefinitionOperation = () =>
  ({
    name: "DeleteFunctionDefinition",
    method: "DELETE",
    path: "/greengrass/definition/functions/:FunctionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFunctionDefinitionRequest.mapFields(
        FxStruct_pick(["FunctionDefinitionId"]),
      ),
    },
    input: Schemas_DeleteFunctionDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "DELETE",
    path: "/greengrass/groups/:GroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGroupRequest.mapFields(FxStruct_pick(["GroupId"])),
    },
    input: Schemas_DeleteGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteLoggerDefinitionOperation = () =>
  ({
    name: "DeleteLoggerDefinition",
    method: "DELETE",
    path: "/greengrass/definition/loggers/:LoggerDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLoggerDefinitionRequest.mapFields(
        FxStruct_pick(["LoggerDefinitionId"]),
      ),
    },
    input: Schemas_DeleteLoggerDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteResourceDefinitionOperation = () =>
  ({
    name: "DeleteResourceDefinition",
    method: "DELETE",
    path: "/greengrass/definition/resources/:ResourceDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourceDefinitionRequest.mapFields(
        FxStruct_pick(["ResourceDefinitionId"]),
      ),
    },
    input: Schemas_DeleteResourceDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const deleteSubscriptionDefinitionOperation = () =>
  ({
    name: "DeleteSubscriptionDefinition",
    method: "DELETE",
    path: "/greengrass/definition/subscriptions/:SubscriptionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSubscriptionDefinitionRequest.mapFields(
        FxStruct_pick(["SubscriptionDefinitionId"]),
      ),
    },
    input: Schemas_DeleteSubscriptionDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const disassociateRoleFromGroupOperation = () =>
  ({
    name: "DisassociateRoleFromGroup",
    method: "DELETE",
    path: "/greengrass/groups/:GroupId/role",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateRoleFromGroupRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
    },
    input: Schemas_DisassociateRoleFromGroupRequest,
    output: Schemas_DisassociateRoleFromGroupResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const disassociateServiceRoleFromAccountOperation = () =>
  ({
    name: "DisassociateServiceRoleFromAccount",
    method: "DELETE",
    path: "/greengrass/servicerole",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisassociateServiceRoleFromAccountRequest,
    output: Schemas_DisassociateServiceRoleFromAccountResponseContent,
    errors: [greengrassErrorInternalServerErrorException],
  }) as const;

const getAssociatedRoleOperation = () =>
  ({
    name: "GetAssociatedRole",
    method: "GET",
    path: "/greengrass/groups/:GroupId/role",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssociatedRoleRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
    },
    input: Schemas_GetAssociatedRoleRequest,
    output: Schemas_GetAssociatedRoleResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const getBulkDeploymentStatusOperation = () =>
  ({
    name: "GetBulkDeploymentStatus",
    method: "GET",
    path: "/greengrass/bulk/deployments/:BulkDeploymentId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBulkDeploymentStatusRequest.mapFields(
        FxStruct_pick(["BulkDeploymentId"]),
      ),
    },
    input: Schemas_GetBulkDeploymentStatusRequest,
    output: Schemas_GetBulkDeploymentStatusResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getConnectivityInfoOperation = () =>
  ({
    name: "GetConnectivityInfo",
    method: "GET",
    path: "/greengrass/things/:ThingName/connectivityInfo",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectivityInfoRequest.mapFields(
        FxStruct_pick(["ThingName"]),
      ),
    },
    input: Schemas_GetConnectivityInfoRequest,
    output: Schemas_GetConnectivityInfoResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const getConnectorDefinitionOperation = () =>
  ({
    name: "GetConnectorDefinition",
    method: "GET",
    path: "/greengrass/definition/connectors/:ConnectorDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorDefinitionRequest.mapFields(
        FxStruct_pick(["ConnectorDefinitionId"]),
      ),
    },
    input: Schemas_GetConnectorDefinitionRequest,
    output: Schemas_GetConnectorDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getConnectorDefinitionVersionOperation = () =>
  ({
    name: "GetConnectorDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/connectors/:ConnectorDefinitionId/versions/:ConnectorDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorDefinitionVersionRequest.mapFields(
        FxStruct_pick([
          "ConnectorDefinitionId",
          "ConnectorDefinitionVersionId",
        ]),
      ),
      query: Schemas_GetConnectorDefinitionVersionRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetConnectorDefinitionVersionRequest,
    output: Schemas_GetConnectorDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getCoreDefinitionOperation = () =>
  ({
    name: "GetCoreDefinition",
    method: "GET",
    path: "/greengrass/definition/cores/:CoreDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreDefinitionRequest.mapFields(
        FxStruct_pick(["CoreDefinitionId"]),
      ),
    },
    input: Schemas_GetCoreDefinitionRequest,
    output: Schemas_GetCoreDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getCoreDefinitionVersionOperation = () =>
  ({
    name: "GetCoreDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/cores/:CoreDefinitionId/versions/:CoreDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreDefinitionVersionRequest.mapFields(
        FxStruct_pick(["CoreDefinitionVersionId", "CoreDefinitionId"]),
      ),
    },
    input: Schemas_GetCoreDefinitionVersionRequest,
    output: Schemas_GetCoreDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getDeploymentStatusOperation = () =>
  ({
    name: "GetDeploymentStatus",
    method: "GET",
    path: "/greengrass/groups/:GroupId/deployments/:DeploymentId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeploymentStatusRequest.mapFields(
        FxStruct_pick(["DeploymentId", "GroupId"]),
      ),
    },
    input: Schemas_GetDeploymentStatusRequest,
    output: Schemas_GetDeploymentStatusResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getDeviceDefinitionOperation = () =>
  ({
    name: "GetDeviceDefinition",
    method: "GET",
    path: "/greengrass/definition/devices/:DeviceDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeviceDefinitionRequest.mapFields(
        FxStruct_pick(["DeviceDefinitionId"]),
      ),
    },
    input: Schemas_GetDeviceDefinitionRequest,
    output: Schemas_GetDeviceDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getDeviceDefinitionVersionOperation = () =>
  ({
    name: "GetDeviceDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/devices/:DeviceDefinitionId/versions/:DeviceDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeviceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["DeviceDefinitionId", "DeviceDefinitionVersionId"]),
      ),
      query: Schemas_GetDeviceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetDeviceDefinitionVersionRequest,
    output: Schemas_GetDeviceDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getFunctionDefinitionOperation = () =>
  ({
    name: "GetFunctionDefinition",
    method: "GET",
    path: "/greengrass/definition/functions/:FunctionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFunctionDefinitionRequest.mapFields(
        FxStruct_pick(["FunctionDefinitionId"]),
      ),
    },
    input: Schemas_GetFunctionDefinitionRequest,
    output: Schemas_GetFunctionDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getFunctionDefinitionVersionOperation = () =>
  ({
    name: "GetFunctionDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/functions/:FunctionDefinitionId/versions/:FunctionDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFunctionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["FunctionDefinitionVersionId", "FunctionDefinitionId"]),
      ),
      query: Schemas_GetFunctionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetFunctionDefinitionVersionRequest,
    output: Schemas_GetFunctionDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getGroupOperation = () =>
  ({
    name: "GetGroup",
    method: "GET",
    path: "/greengrass/groups/:GroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupRequest.mapFields(FxStruct_pick(["GroupId"])),
    },
    input: Schemas_GetGroupRequest,
    output: Schemas_GetGroupResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getGroupCertificateAuthorityOperation = () =>
  ({
    name: "GetGroupCertificateAuthority",
    method: "GET",
    path: "/greengrass/groups/:GroupId/certificateauthorities/:CertificateAuthorityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupCertificateAuthorityRequest.mapFields(
        FxStruct_pick(["CertificateAuthorityId", "GroupId"]),
      ),
    },
    input: Schemas_GetGroupCertificateAuthorityRequest,
    output: Schemas_GetGroupCertificateAuthorityResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const getGroupCertificateConfigurationOperation = () =>
  ({
    name: "GetGroupCertificateConfiguration",
    method: "GET",
    path: "/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupCertificateConfigurationRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
    },
    input: Schemas_GetGroupCertificateConfigurationRequest,
    output: Schemas_GetGroupCertificateConfigurationResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const getGroupVersionOperation = () =>
  ({
    name: "GetGroupVersion",
    method: "GET",
    path: "/greengrass/groups/:GroupId/versions/:GroupVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupVersionRequest.mapFields(
        FxStruct_pick(["GroupVersionId", "GroupId"]),
      ),
    },
    input: Schemas_GetGroupVersionRequest,
    output: Schemas_GetGroupVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getLoggerDefinitionOperation = () =>
  ({
    name: "GetLoggerDefinition",
    method: "GET",
    path: "/greengrass/definition/loggers/:LoggerDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLoggerDefinitionRequest.mapFields(
        FxStruct_pick(["LoggerDefinitionId"]),
      ),
    },
    input: Schemas_GetLoggerDefinitionRequest,
    output: Schemas_GetLoggerDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getLoggerDefinitionVersionOperation = () =>
  ({
    name: "GetLoggerDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/loggers/:LoggerDefinitionId/versions/:LoggerDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLoggerDefinitionVersionRequest.mapFields(
        FxStruct_pick(["LoggerDefinitionId", "LoggerDefinitionVersionId"]),
      ),
      query: Schemas_GetLoggerDefinitionVersionRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetLoggerDefinitionVersionRequest,
    output: Schemas_GetLoggerDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getResourceDefinitionOperation = () =>
  ({
    name: "GetResourceDefinition",
    method: "GET",
    path: "/greengrass/definition/resources/:ResourceDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceDefinitionRequest.mapFields(
        FxStruct_pick(["ResourceDefinitionId"]),
      ),
    },
    input: Schemas_GetResourceDefinitionRequest,
    output: Schemas_GetResourceDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getResourceDefinitionVersionOperation = () =>
  ({
    name: "GetResourceDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/resources/:ResourceDefinitionId/versions/:ResourceDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceDefinitionVersionRequest.mapFields(
        FxStruct_pick(["ResourceDefinitionVersionId", "ResourceDefinitionId"]),
      ),
    },
    input: Schemas_GetResourceDefinitionVersionRequest,
    output: Schemas_GetResourceDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getServiceRoleForAccountOperation = () =>
  ({
    name: "GetServiceRoleForAccount",
    method: "GET",
    path: "/greengrass/servicerole",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetServiceRoleForAccountRequest,
    output: Schemas_GetServiceRoleForAccountResponseContent,
    errors: [greengrassErrorInternalServerErrorException],
  }) as const;

const getSubscriptionDefinitionOperation = () =>
  ({
    name: "GetSubscriptionDefinition",
    method: "GET",
    path: "/greengrass/definition/subscriptions/:SubscriptionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionDefinitionRequest.mapFields(
        FxStruct_pick(["SubscriptionDefinitionId"]),
      ),
    },
    input: Schemas_GetSubscriptionDefinitionRequest,
    output: Schemas_GetSubscriptionDefinitionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getSubscriptionDefinitionVersionOperation = () =>
  ({
    name: "GetSubscriptionDefinitionVersion",
    method: "GET",
    path: "/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions/:SubscriptionDefinitionVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionDefinitionVersionRequest.mapFields(
        FxStruct_pick([
          "SubscriptionDefinitionId",
          "SubscriptionDefinitionVersionId",
        ]),
      ),
      query: Schemas_GetSubscriptionDefinitionVersionRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetSubscriptionDefinitionVersionRequest,
    output: Schemas_GetSubscriptionDefinitionVersionResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const getThingRuntimeConfigurationOperation = () =>
  ({
    name: "GetThingRuntimeConfiguration",
    method: "GET",
    path: "/greengrass/things/:ThingName/runtimeconfig",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetThingRuntimeConfigurationRequest.mapFields(
        FxStruct_pick(["ThingName"]),
      ),
    },
    input: Schemas_GetThingRuntimeConfigurationRequest,
    output: Schemas_GetThingRuntimeConfigurationResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const listBulkDeploymentDetailedReportsOperation = () =>
  ({
    name: "ListBulkDeploymentDetailedReports",
    method: "GET",
    path: "/greengrass/bulk/deployments/:BulkDeploymentId/detailed-reports",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBulkDeploymentDetailedReportsRequest.mapFields(
        FxStruct_pick(["BulkDeploymentId"]),
      ),
      query: Schemas_ListBulkDeploymentDetailedReportsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListBulkDeploymentDetailedReportsRequest,
    output: Schemas_ListBulkDeploymentDetailedReportsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listBulkDeploymentsOperation = () =>
  ({
    name: "ListBulkDeployments",
    method: "GET",
    path: "/greengrass/bulk/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBulkDeploymentsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListBulkDeploymentsRequest,
    output: Schemas_ListBulkDeploymentsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listConnectorDefinitionVersionsOperation = () =>
  ({
    name: "ListConnectorDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/connectors/:ConnectorDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConnectorDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["ConnectorDefinitionId"]),
      ),
      query: Schemas_ListConnectorDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConnectorDefinitionVersionsRequest,
    output: Schemas_ListConnectorDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listConnectorDefinitionsOperation = () =>
  ({
    name: "ListConnectorDefinitions",
    method: "GET",
    path: "/greengrass/definition/connectors",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConnectorDefinitionsRequest,
    output: Schemas_ListConnectorDefinitionsResponseContent,
    errors: [],
  }) as const;

const listCoreDefinitionVersionsOperation = () =>
  ({
    name: "ListCoreDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/cores/:CoreDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCoreDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["CoreDefinitionId"]),
      ),
      query: Schemas_ListCoreDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListCoreDefinitionVersionsRequest,
    output: Schemas_ListCoreDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listCoreDefinitionsOperation = () =>
  ({
    name: "ListCoreDefinitions",
    method: "GET",
    path: "/greengrass/definition/cores",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCoreDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListCoreDefinitionsRequest,
    output: Schemas_ListCoreDefinitionsResponseContent,
    errors: [],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "GET",
    path: "/greengrass/groups/:GroupId/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      query: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDeploymentsRequest,
    output: Schemas_ListDeploymentsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listDeviceDefinitionVersionsOperation = () =>
  ({
    name: "ListDeviceDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/devices/:DeviceDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDeviceDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["DeviceDefinitionId"]),
      ),
      query: Schemas_ListDeviceDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDeviceDefinitionVersionsRequest,
    output: Schemas_ListDeviceDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listDeviceDefinitionsOperation = () =>
  ({
    name: "ListDeviceDefinitions",
    method: "GET",
    path: "/greengrass/definition/devices",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeviceDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDeviceDefinitionsRequest,
    output: Schemas_ListDeviceDefinitionsResponseContent,
    errors: [],
  }) as const;

const listFunctionDefinitionVersionsOperation = () =>
  ({
    name: "ListFunctionDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/functions/:FunctionDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFunctionDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["FunctionDefinitionId"]),
      ),
      query: Schemas_ListFunctionDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListFunctionDefinitionVersionsRequest,
    output: Schemas_ListFunctionDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listFunctionDefinitionsOperation = () =>
  ({
    name: "ListFunctionDefinitions",
    method: "GET",
    path: "/greengrass/definition/functions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFunctionDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListFunctionDefinitionsRequest,
    output: Schemas_ListFunctionDefinitionsResponseContent,
    errors: [],
  }) as const;

const listGroupCertificateAuthoritiesOperation = () =>
  ({
    name: "ListGroupCertificateAuthorities",
    method: "GET",
    path: "/greengrass/groups/:GroupId/certificateauthorities",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGroupCertificateAuthoritiesRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
    },
    input: Schemas_ListGroupCertificateAuthoritiesRequest,
    output: Schemas_ListGroupCertificateAuthoritiesResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const listGroupVersionsOperation = () =>
  ({
    name: "ListGroupVersions",
    method: "GET",
    path: "/greengrass/groups/:GroupId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGroupVersionsRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      query: Schemas_ListGroupVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGroupVersionsRequest,
    output: Schemas_ListGroupVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "GET",
    path: "/greengrass/groups",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGroupsRequest,
    output: Schemas_ListGroupsResponseContent,
    errors: [],
  }) as const;

const listLoggerDefinitionVersionsOperation = () =>
  ({
    name: "ListLoggerDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/loggers/:LoggerDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLoggerDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["LoggerDefinitionId"]),
      ),
      query: Schemas_ListLoggerDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListLoggerDefinitionVersionsRequest,
    output: Schemas_ListLoggerDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listLoggerDefinitionsOperation = () =>
  ({
    name: "ListLoggerDefinitions",
    method: "GET",
    path: "/greengrass/definition/loggers",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListLoggerDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListLoggerDefinitionsRequest,
    output: Schemas_ListLoggerDefinitionsResponseContent,
    errors: [],
  }) as const;

const listResourceDefinitionVersionsOperation = () =>
  ({
    name: "ListResourceDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/resources/:ResourceDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListResourceDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["ResourceDefinitionId"]),
      ),
      query: Schemas_ListResourceDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListResourceDefinitionVersionsRequest,
    output: Schemas_ListResourceDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listResourceDefinitionsOperation = () =>
  ({
    name: "ListResourceDefinitions",
    method: "GET",
    path: "/greengrass/definition/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListResourceDefinitionsRequest,
    output: Schemas_ListResourceDefinitionsResponseContent,
    errors: [],
  }) as const;

const listSubscriptionDefinitionVersionsOperation = () =>
  ({
    name: "ListSubscriptionDefinitionVersions",
    method: "GET",
    path: "/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["SubscriptionDefinitionId"]),
      ),
      query: Schemas_ListSubscriptionDefinitionVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSubscriptionDefinitionVersionsRequest,
    output: Schemas_ListSubscriptionDefinitionVersionsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const listSubscriptionDefinitionsOperation = () =>
  ({
    name: "ListSubscriptionDefinitions",
    method: "GET",
    path: "/greengrass/definition/subscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSubscriptionDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSubscriptionDefinitionsRequest,
    output: Schemas_ListSubscriptionDefinitionsResponseContent,
    errors: [],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const resetDeploymentsOperation = () =>
  ({
    name: "ResetDeployments",
    method: "POST",
    path: "/greengrass/groups/:GroupId/deployments/$reset",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResetDeploymentsRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      headers: Schemas_ResetDeploymentsRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_ResetDeploymentsRequest.mapFields(
        FxStruct_pick(["Force"]),
      ),
    },
    input: Schemas_ResetDeploymentsRequest,
    output: Schemas_ResetDeploymentsResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const startBulkDeploymentOperation = () =>
  ({
    name: "StartBulkDeployment",
    method: "POST",
    path: "/greengrass/bulk/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartBulkDeploymentRequest.mapFields(
        FxStruct_pick(["AmznClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AmznClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_StartBulkDeploymentRequest.mapFields(
        FxStruct_pick(["ExecutionRoleArn", "InputFileUri", "tags"]),
      ),
    },
    input: Schemas_StartBulkDeploymentRequest,
    output: Schemas_StartBulkDeploymentResponseContent,
    errors: [greengrassErrorBadRequestException],
  }) as const;

const stopBulkDeploymentOperation = () =>
  ({
    name: "StopBulkDeployment",
    method: "PUT",
    path: "/greengrass/bulk/deployments/:BulkDeploymentId/$stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopBulkDeploymentRequest.mapFields(
        FxStruct_pick(["BulkDeploymentId"]),
      ),
    },
    input: Schemas_StopBulkDeploymentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateConnectivityInfoOperation = () =>
  ({
    name: "UpdateConnectivityInfo",
    method: "PUT",
    path: "/greengrass/things/:ThingName/connectivityInfo",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectivityInfoRequest.mapFields(
        FxStruct_pick(["ThingName"]),
      ),
      payload: Schemas_UpdateConnectivityInfoRequest.mapFields(
        FxStruct_pick(["ConnectivityInfo"]),
      ),
    },
    input: Schemas_UpdateConnectivityInfoRequest,
    output: Schemas_UpdateConnectivityInfoResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const updateConnectorDefinitionOperation = () =>
  ({
    name: "UpdateConnectorDefinition",
    method: "PUT",
    path: "/greengrass/definition/connectors/:ConnectorDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectorDefinitionRequest.mapFields(
        FxStruct_pick(["ConnectorDefinitionId"]),
      ),
      payload: Schemas_UpdateConnectorDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateConnectorDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateCoreDefinitionOperation = () =>
  ({
    name: "UpdateCoreDefinition",
    method: "PUT",
    path: "/greengrass/definition/cores/:CoreDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCoreDefinitionRequest.mapFields(
        FxStruct_pick(["CoreDefinitionId"]),
      ),
      payload: Schemas_UpdateCoreDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateCoreDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateDeviceDefinitionOperation = () =>
  ({
    name: "UpdateDeviceDefinition",
    method: "PUT",
    path: "/greengrass/definition/devices/:DeviceDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDeviceDefinitionRequest.mapFields(
        FxStruct_pick(["DeviceDefinitionId"]),
      ),
      payload: Schemas_UpdateDeviceDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateDeviceDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateFunctionDefinitionOperation = () =>
  ({
    name: "UpdateFunctionDefinition",
    method: "PUT",
    path: "/greengrass/definition/functions/:FunctionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFunctionDefinitionRequest.mapFields(
        FxStruct_pick(["FunctionDefinitionId"]),
      ),
      payload: Schemas_UpdateFunctionDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateFunctionDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "PUT",
    path: "/greengrass/groups/:GroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGroupRequest.mapFields(FxStruct_pick(["GroupId"])),
      payload: Schemas_UpdateGroupRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_UpdateGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateGroupCertificateConfigurationOperation = () =>
  ({
    name: "UpdateGroupCertificateConfiguration",
    method: "PUT",
    path: "/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGroupCertificateConfigurationRequest.mapFields(
        FxStruct_pick(["GroupId"]),
      ),
      payload: Schemas_UpdateGroupCertificateConfigurationRequest.mapFields(
        FxStruct_pick(["CertificateExpiryInMilliseconds"]),
      ),
    },
    input: Schemas_UpdateGroupCertificateConfigurationRequest,
    output: Schemas_UpdateGroupCertificateConfigurationResponseContent,
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

const updateLoggerDefinitionOperation = () =>
  ({
    name: "UpdateLoggerDefinition",
    method: "PUT",
    path: "/greengrass/definition/loggers/:LoggerDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLoggerDefinitionRequest.mapFields(
        FxStruct_pick(["LoggerDefinitionId"]),
      ),
      payload: Schemas_UpdateLoggerDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateLoggerDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateResourceDefinitionOperation = () =>
  ({
    name: "UpdateResourceDefinition",
    method: "PUT",
    path: "/greengrass/definition/resources/:ResourceDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResourceDefinitionRequest.mapFields(
        FxStruct_pick(["ResourceDefinitionId"]),
      ),
      payload: Schemas_UpdateResourceDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateResourceDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateSubscriptionDefinitionOperation = () =>
  ({
    name: "UpdateSubscriptionDefinition",
    method: "PUT",
    path: "/greengrass/definition/subscriptions/:SubscriptionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriptionDefinitionRequest.mapFields(
        FxStruct_pick(["SubscriptionDefinitionId"]),
      ),
      payload: Schemas_UpdateSubscriptionDefinitionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_UpdateSubscriptionDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [greengrassErrorBadRequestException],
  }) as const;

const updateThingRuntimeConfigurationOperation = () =>
  ({
    name: "UpdateThingRuntimeConfiguration",
    method: "PUT",
    path: "/greengrass/things/:ThingName/runtimeconfig",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThingRuntimeConfigurationRequest.mapFields(
        FxStruct_pick(["ThingName"]),
      ),
      payload: Schemas_UpdateThingRuntimeConfigurationRequest.mapFields(
        FxStruct_pick(["TelemetryConfiguration"]),
      ),
    },
    input: Schemas_UpdateThingRuntimeConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      greengrassErrorBadRequestException,
      greengrassErrorInternalServerErrorException,
    ],
  }) as const;

/** Associates a role with a group. Your Greengrass core will use the role to access AWS cloud services. The role's permissions should allow Greengrass core Lambda functions to perform actions against the cloud. */
export const makeAssociateRoleToGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(associateRoleToGroupOperation()),
  );

/** Associates a role with your account. AWS IoT Greengrass will use the role to access your Lambda functions and AWS IoT resources. This is necessary for deployments to succeed. The role must have at least minimum permissions in the policy ''AWSGreengrassResourceAccessRolePolicy''. */
export const makeAssociateServiceRoleToAccount = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      associateServiceRoleToAccountOperation(),
    ),
  );

/** Creates a connector definition. You may provide the initial version of the connector definition now or use ''CreateConnectorDefinitionVersion'' at a later time. */
export const makeCreateConnectorDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createConnectorDefinitionOperation()),
  );

/** Creates a version of a connector definition which has already been defined. */
export const makeCreateConnectorDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createConnectorDefinitionVersionOperation(),
    ),
  );

/** Creates a core definition. You may provide the initial version of the core definition now or use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain exactly one Greengrass core. */
export const makeCreateCoreDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createCoreDefinitionOperation()),
  );

/** Creates a version of a core definition that has already been defined. Greengrass groups must each contain exactly one Greengrass core. */
export const makeCreateCoreDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createCoreDefinitionVersionOperation(),
    ),
  );

/** Creates a deployment. ''CreateDeployment'' requests are idempotent with respect to the ''X-Amzn-Client-Token'' token and the request parameters. */
export const makeCreateDeployment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createDeploymentOperation()),
  );

/** Creates a device definition. You may provide the initial version of the device definition now or use ''CreateDeviceDefinitionVersion'' at a later time. */
export const makeCreateDeviceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createDeviceDefinitionOperation()),
  );

/** Creates a version of a device definition that has already been defined. */
export const makeCreateDeviceDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createDeviceDefinitionVersionOperation(),
    ),
  );

/** Creates a Lambda function definition which contains a list of Lambda functions and their configurations to be used in a group. You can create an initial version of the definition by providing a list of Lambda functions and their configurations now, or use ''CreateFunctionDefinitionVersion'' later. */
export const makeCreateFunctionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createFunctionDefinitionOperation()),
  );

/** Creates a version of a Lambda function definition that has already been defined. */
export const makeCreateFunctionDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createFunctionDefinitionVersionOperation(),
    ),
  );

/** Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion'' at a later time. Tip: You can use the ''gg_group_setup'' package (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line application to create and deploy Greengrass groups. */
export const makeCreateGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createGroupOperation()),
  );

/** Creates a CA for the group. If a CA already exists, it will rotate the existing CA. */
export const makeCreateGroupCertificateAuthority = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createGroupCertificateAuthorityOperation(),
    ),
  );

/** Creates a version of a group which has already been defined. */
export const makeCreateGroupVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createGroupVersionOperation()),
  );

/** Creates a logger definition. You may provide the initial version of the logger definition now or use ''CreateLoggerDefinitionVersion'' at a later time. */
export const makeCreateLoggerDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createLoggerDefinitionOperation()),
  );

/** Creates a version of a logger definition that has already been defined. */
export const makeCreateLoggerDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createLoggerDefinitionVersionOperation(),
    ),
  );

/** Creates a resource definition which contains a list of resources to be used in a group. You can create an initial version of the definition by providing a list of resources now, or use ''CreateResourceDefinitionVersion'' later. */
export const makeCreateResourceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createResourceDefinitionOperation()),
  );

/** Creates a version of a resource definition that has already been defined. */
export const makeCreateResourceDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createResourceDefinitionVersionOperation(),
    ),
  );

/** Creates a software update for a core or group of cores (specified as an IoT thing group.) Use this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT Jobs feature which provides additional commands to manage a Greengrass core software update job. */
export const makeCreateSoftwareUpdateJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(createSoftwareUpdateJobOperation()),
  );

/** Creates a subscription definition. You may provide the initial version of the subscription definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time. */
export const makeCreateSubscriptionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createSubscriptionDefinitionOperation(),
    ),
  );

/** Creates a version of a subscription definition which has already been defined. */
export const makeCreateSubscriptionDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      createSubscriptionDefinitionVersionOperation(),
    ),
  );

/** Deletes a connector definition. Success means AWS accepted the request. */
export const makeDeleteConnectorDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteConnectorDefinitionOperation()),
  );

/** Deletes a core definition. Success means AWS accepted the request. */
export const makeDeleteCoreDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteCoreDefinitionOperation()),
  );

/** Deletes a device definition. Success means AWS accepted the request. */
export const makeDeleteDeviceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteDeviceDefinitionOperation()),
  );

/** Deletes a Lambda function definition. Success means AWS accepted the request. */
export const makeDeleteFunctionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteFunctionDefinitionOperation()),
  );

/** Deletes a group. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteGroupOperation()),
  );

/** Deletes a logger definition. Success means AWS accepted the request. */
export const makeDeleteLoggerDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteLoggerDefinitionOperation()),
  );

/** Deletes a resource definition. Success means AWS accepted the request. */
export const makeDeleteResourceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(deleteResourceDefinitionOperation()),
  );

/** Deletes a subscription definition. Success means AWS accepted the request. */
export const makeDeleteSubscriptionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      deleteSubscriptionDefinitionOperation(),
    ),
  );

/** Disassociates the role from a group. */
export const makeDisassociateRoleFromGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(disassociateRoleFromGroupOperation()),
  );

/** Disassociates the service role from your account. Without a service role, deployments will not work. */
export const makeDisassociateServiceRoleFromAccount = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      disassociateServiceRoleFromAccountOperation(),
    ),
  );

/** Retrieves the role associated with a particular group. */
export const makeGetAssociatedRole = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getAssociatedRoleOperation()),
  );

/** Returns the status of a bulk deployment. */
export const makeGetBulkDeploymentStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getBulkDeploymentStatusOperation()),
  );

/** Retrieves the connectivity information for a core. */
export const makeGetConnectivityInfo = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getConnectivityInfoOperation()),
  );

/** Retrieves information about a connector definition. */
export const makeGetConnectorDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getConnectorDefinitionOperation()),
  );

/** Retrieves information about a connector definition version, including the connectors that the version contains. Connectors are prebuilt modules that interact with local infrastructure, device protocols, AWS, and other cloud services. */
export const makeGetConnectorDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getConnectorDefinitionVersionOperation(),
    ),
  );

/** Retrieves information about a core definition version. */
export const makeGetCoreDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getCoreDefinitionOperation()),
  );

/** Retrieves information about a core definition version. */
export const makeGetCoreDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getCoreDefinitionVersionOperation()),
  );

/** Returns the status of a deployment. */
export const makeGetDeploymentStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getDeploymentStatusOperation()),
  );

/** Retrieves information about a device definition. */
export const makeGetDeviceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getDeviceDefinitionOperation()),
  );

/** Retrieves information about a device definition version. */
export const makeGetDeviceDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getDeviceDefinitionVersionOperation()),
  );

/** Retrieves information about a Lambda function definition, including its creation time and latest version. */
export const makeGetFunctionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getFunctionDefinitionOperation()),
  );

/** Retrieves information about a Lambda function definition version, including which Lambda functions are included in the version and their configurations. */
export const makeGetFunctionDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getFunctionDefinitionVersionOperation(),
    ),
  );

/** Retrieves information about a group. */
export const makeGetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getGroupOperation()),
  );

/** Retreives the CA associated with a group. Returns the public key of the CA. */
export const makeGetGroupCertificateAuthority = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getGroupCertificateAuthorityOperation(),
    ),
  );

/** Retrieves the current configuration for the CA used by the group. */
export const makeGetGroupCertificateConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getGroupCertificateConfigurationOperation(),
    ),
  );

/** Retrieves information about a group version. */
export const makeGetGroupVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getGroupVersionOperation()),
  );

/** Retrieves information about a logger definition. */
export const makeGetLoggerDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getLoggerDefinitionOperation()),
  );

/** Retrieves information about a logger definition version. */
export const makeGetLoggerDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getLoggerDefinitionVersionOperation()),
  );

/** Retrieves information about a resource definition, including its creation time and latest version. */
export const makeGetResourceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getResourceDefinitionOperation()),
  );

/** Retrieves information about a resource definition version, including which resources are included in the version. */
export const makeGetResourceDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getResourceDefinitionVersionOperation(),
    ),
  );

/** Retrieves the service role that is attached to your account. */
export const makeGetServiceRoleForAccount = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getServiceRoleForAccountOperation()),
  );

/** Retrieves information about a subscription definition. */
export const makeGetSubscriptionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(getSubscriptionDefinitionOperation()),
  );

/** Retrieves information about a subscription definition version. */
export const makeGetSubscriptionDefinitionVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getSubscriptionDefinitionVersionOperation(),
    ),
  );

/** Get the runtime configuration of a thing. */
export const makeGetThingRuntimeConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      getThingRuntimeConfigurationOperation(),
    ),
  );

/** Gets a paginated list of the deployments that have been started in a bulk deployment operation, and their current deployment status. */
export const makeListBulkDeploymentDetailedReports = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listBulkDeploymentDetailedReportsOperation(),
    ),
  );

/** Returns a list of bulk deployments. */
export const makeListBulkDeployments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listBulkDeploymentsOperation()),
  );

/** Lists the versions of a connector definition, which are containers for connectors. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services. */
export const makeListConnectorDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listConnectorDefinitionVersionsOperation(),
    ),
  );

/** Retrieves a list of connector definitions. */
export const makeListConnectorDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listConnectorDefinitionsOperation()),
  );

/** Lists the versions of a core definition. */
export const makeListCoreDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listCoreDefinitionVersionsOperation()),
  );

/** Retrieves a list of core definitions. */
export const makeListCoreDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listCoreDefinitionsOperation()),
  );

/** Returns a history of deployments for the group. */
export const makeListDeployments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listDeploymentsOperation()),
  );

/** Lists the versions of a device definition. */
export const makeListDeviceDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listDeviceDefinitionVersionsOperation(),
    ),
  );

/** Retrieves a list of device definitions. */
export const makeListDeviceDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listDeviceDefinitionsOperation()),
  );

/** Lists the versions of a Lambda function definition. */
export const makeListFunctionDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listFunctionDefinitionVersionsOperation(),
    ),
  );

/** Retrieves a list of Lambda function definitions. */
export const makeListFunctionDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listFunctionDefinitionsOperation()),
  );

/** Retrieves the current CAs for a group. */
export const makeListGroupCertificateAuthorities = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listGroupCertificateAuthoritiesOperation(),
    ),
  );

/** Lists the versions of a group. */
export const makeListGroupVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listGroupVersionsOperation()),
  );

/** Retrieves a list of groups. */
export const makeListGroups = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listGroupsOperation()),
  );

/** Lists the versions of a logger definition. */
export const makeListLoggerDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listLoggerDefinitionVersionsOperation(),
    ),
  );

/** Retrieves a list of logger definitions. */
export const makeListLoggerDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listLoggerDefinitionsOperation()),
  );

/** Lists the versions of a resource definition. */
export const makeListResourceDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listResourceDefinitionVersionsOperation(),
    ),
  );

/** Retrieves a list of resource definitions. */
export const makeListResourceDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listResourceDefinitionsOperation()),
  );

/** Lists the versions of a subscription definition. */
export const makeListSubscriptionDefinitionVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listSubscriptionDefinitionVersionsOperation(),
    ),
  );

/** Retrieves a list of subscription definitions. */
export const makeListSubscriptionDefinitions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      listSubscriptionDefinitionsOperation(),
    ),
  );

/** Retrieves a list of resource tags for a resource arn. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(listTagsForResourceOperation()),
  );

/** Resets a group's deployments. */
export const makeResetDeployments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(resetDeploymentsOperation()),
  );

/** Deploys multiple groups in one operation. This action starts the bulk deployment of a specified set of group versions. Each group version deployment will be triggered with an adaptive rate that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token and the request parameters. */
export const makeStartBulkDeployment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(startBulkDeploymentOperation()),
  );

/** Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until the deployment is stopped. You cannot start a new bulk deployment while a previous deployment is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel pending deployments. Success means AWS accepted the request. */
export const makeStopBulkDeployment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(stopBulkDeploymentOperation()),
  );

/** Adds tags to a Greengrass resource. Valid resources are 'Group', 'ConnectorDefinition', 'CoreDefinition', 'DeviceDefinition', 'FunctionDefinition', 'LoggerDefinition', 'SubscriptionDefinition', 'ResourceDefinition', and 'BulkDeployment'. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(tagResourceOperation()),
  );

/** Remove resource tags from a Greengrass Resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(untagResourceOperation()),
  );

/** Updates the connectivity information for the core. Any devices that belong to the group which has this core will receive this information in order to find the location of the core and connect to it. */
export const makeUpdateConnectivityInfo = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateConnectivityInfoOperation()),
  );

/** Updates a connector definition. Success means AWS accepted the request. */
export const makeUpdateConnectorDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateConnectorDefinitionOperation()),
  );

/** Updates a core definition. Success means AWS accepted the request. */
export const makeUpdateCoreDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateCoreDefinitionOperation()),
  );

/** Updates a device definition. Success means AWS accepted the request. */
export const makeUpdateDeviceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateDeviceDefinitionOperation()),
  );

/** Updates a Lambda function definition. Success means AWS accepted the request. */
export const makeUpdateFunctionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateFunctionDefinitionOperation()),
  );

/** Updates a group. Success means AWS accepted the request. */
export const makeUpdateGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateGroupOperation()),
  );

/** Updates the Certificate expiry time for a group. */
export const makeUpdateGroupCertificateConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      updateGroupCertificateConfigurationOperation(),
    ),
  );

/** Updates a logger definition. Success means AWS accepted the request. */
export const makeUpdateLoggerDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateLoggerDefinitionOperation()),
  );

/** Updates a resource definition. Success means AWS accepted the request. */
export const makeUpdateResourceDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(updateResourceDefinitionOperation()),
  );

/** Updates a subscription definition. Success means AWS accepted the request. */
export const makeUpdateSubscriptionDefinition = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      updateSubscriptionDefinitionOperation(),
    ),
  );

/** Updates the runtime configuration of a thing. Success means AWS accepted the request. */
export const makeUpdateThingRuntimeConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(greengrassService)(
      updateThingRuntimeConfigurationOperation(),
    ),
  );

/** The makeGreengrassClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGreengrassClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(greengrassService);
    return {
      /** Associates a role with a group. Your Greengrass core will use the role to access AWS cloud services. The role's permissions should allow Greengrass core Lambda functions to perform actions against the cloud. */
      associateRoleToGroup: bindOperation(associateRoleToGroupOperation()),
      /** Associates a role with your account. AWS IoT Greengrass will use the role to access your Lambda functions and AWS IoT resources. This is necessary for deployments to succeed. The role must have at least minimum permissions in the policy ''AWSGreengrassResourceAccessRolePolicy''. */
      associateServiceRoleToAccount: bindOperation(
        associateServiceRoleToAccountOperation(),
      ),
      /** Creates a connector definition. You may provide the initial version of the connector definition now or use ''CreateConnectorDefinitionVersion'' at a later time. */
      createConnectorDefinition: bindOperation(
        createConnectorDefinitionOperation(),
      ),
      /** Creates a version of a connector definition which has already been defined. */
      createConnectorDefinitionVersion: bindOperation(
        createConnectorDefinitionVersionOperation(),
      ),
      /** Creates a core definition. You may provide the initial version of the core definition now or use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain exactly one Greengrass core. */
      createCoreDefinition: bindOperation(createCoreDefinitionOperation()),
      /** Creates a version of a core definition that has already been defined. Greengrass groups must each contain exactly one Greengrass core. */
      createCoreDefinitionVersion: bindOperation(
        createCoreDefinitionVersionOperation(),
      ),
      /** Creates a deployment. ''CreateDeployment'' requests are idempotent with respect to the ''X-Amzn-Client-Token'' token and the request parameters. */
      createDeployment: bindOperation(createDeploymentOperation()),
      /** Creates a device definition. You may provide the initial version of the device definition now or use ''CreateDeviceDefinitionVersion'' at a later time. */
      createDeviceDefinition: bindOperation(createDeviceDefinitionOperation()),
      /** Creates a version of a device definition that has already been defined. */
      createDeviceDefinitionVersion: bindOperation(
        createDeviceDefinitionVersionOperation(),
      ),
      /** Creates a Lambda function definition which contains a list of Lambda functions and their configurations to be used in a group. You can create an initial version of the definition by providing a list of Lambda functions and their configurations now, or use ''CreateFunctionDefinitionVersion'' later. */
      createFunctionDefinition: bindOperation(
        createFunctionDefinitionOperation(),
      ),
      /** Creates a version of a Lambda function definition that has already been defined. */
      createFunctionDefinitionVersion: bindOperation(
        createFunctionDefinitionVersionOperation(),
      ),
      /** Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion'' at a later time. Tip: You can use the ''gg_group_setup'' package (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line application to create and deploy Greengrass groups. */
      createGroup: bindOperation(createGroupOperation()),
      /** Creates a CA for the group. If a CA already exists, it will rotate the existing CA. */
      createGroupCertificateAuthority: bindOperation(
        createGroupCertificateAuthorityOperation(),
      ),
      /** Creates a version of a group which has already been defined. */
      createGroupVersion: bindOperation(createGroupVersionOperation()),
      /** Creates a logger definition. You may provide the initial version of the logger definition now or use ''CreateLoggerDefinitionVersion'' at a later time. */
      createLoggerDefinition: bindOperation(createLoggerDefinitionOperation()),
      /** Creates a version of a logger definition that has already been defined. */
      createLoggerDefinitionVersion: bindOperation(
        createLoggerDefinitionVersionOperation(),
      ),
      /** Creates a resource definition which contains a list of resources to be used in a group. You can create an initial version of the definition by providing a list of resources now, or use ''CreateResourceDefinitionVersion'' later. */
      createResourceDefinition: bindOperation(
        createResourceDefinitionOperation(),
      ),
      /** Creates a version of a resource definition that has already been defined. */
      createResourceDefinitionVersion: bindOperation(
        createResourceDefinitionVersionOperation(),
      ),
      /** Creates a software update for a core or group of cores (specified as an IoT thing group.) Use this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT Jobs feature which provides additional commands to manage a Greengrass core software update job. */
      createSoftwareUpdateJob: bindOperation(
        createSoftwareUpdateJobOperation(),
      ),
      /** Creates a subscription definition. You may provide the initial version of the subscription definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time. */
      createSubscriptionDefinition: bindOperation(
        createSubscriptionDefinitionOperation(),
      ),
      /** Creates a version of a subscription definition which has already been defined. */
      createSubscriptionDefinitionVersion: bindOperation(
        createSubscriptionDefinitionVersionOperation(),
      ),
      /** Deletes a connector definition. Success means AWS accepted the request. */
      deleteConnectorDefinition: bindOperation(
        deleteConnectorDefinitionOperation(),
      ),
      /** Deletes a core definition. Success means AWS accepted the request. */
      deleteCoreDefinition: bindOperation(deleteCoreDefinitionOperation()),
      /** Deletes a device definition. Success means AWS accepted the request. */
      deleteDeviceDefinition: bindOperation(deleteDeviceDefinitionOperation()),
      /** Deletes a Lambda function definition. Success means AWS accepted the request. */
      deleteFunctionDefinition: bindOperation(
        deleteFunctionDefinitionOperation(),
      ),
      /** Deletes a group. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** Deletes a logger definition. Success means AWS accepted the request. */
      deleteLoggerDefinition: bindOperation(deleteLoggerDefinitionOperation()),
      /** Deletes a resource definition. Success means AWS accepted the request. */
      deleteResourceDefinition: bindOperation(
        deleteResourceDefinitionOperation(),
      ),
      /** Deletes a subscription definition. Success means AWS accepted the request. */
      deleteSubscriptionDefinition: bindOperation(
        deleteSubscriptionDefinitionOperation(),
      ),
      /** Disassociates the role from a group. */
      disassociateRoleFromGroup: bindOperation(
        disassociateRoleFromGroupOperation(),
      ),
      /** Disassociates the service role from your account. Without a service role, deployments will not work. */
      disassociateServiceRoleFromAccount: bindOperation(
        disassociateServiceRoleFromAccountOperation(),
      ),
      /** Retrieves the role associated with a particular group. */
      getAssociatedRole: bindOperation(getAssociatedRoleOperation()),
      /** Returns the status of a bulk deployment. */
      getBulkDeploymentStatus: bindOperation(
        getBulkDeploymentStatusOperation(),
      ),
      /** Retrieves the connectivity information for a core. */
      getConnectivityInfo: bindOperation(getConnectivityInfoOperation()),
      /** Retrieves information about a connector definition. */
      getConnectorDefinition: bindOperation(getConnectorDefinitionOperation()),
      /** Retrieves information about a connector definition version, including the connectors that the version contains. Connectors are prebuilt modules that interact with local infrastructure, device protocols, AWS, and other cloud services. */
      getConnectorDefinitionVersion: bindOperation(
        getConnectorDefinitionVersionOperation(),
      ),
      /** Retrieves information about a core definition version. */
      getCoreDefinition: bindOperation(getCoreDefinitionOperation()),
      /** Retrieves information about a core definition version. */
      getCoreDefinitionVersion: bindOperation(
        getCoreDefinitionVersionOperation(),
      ),
      /** Returns the status of a deployment. */
      getDeploymentStatus: bindOperation(getDeploymentStatusOperation()),
      /** Retrieves information about a device definition. */
      getDeviceDefinition: bindOperation(getDeviceDefinitionOperation()),
      /** Retrieves information about a device definition version. */
      getDeviceDefinitionVersion: bindOperation(
        getDeviceDefinitionVersionOperation(),
      ),
      /** Retrieves information about a Lambda function definition, including its creation time and latest version. */
      getFunctionDefinition: bindOperation(getFunctionDefinitionOperation()),
      /** Retrieves information about a Lambda function definition version, including which Lambda functions are included in the version and their configurations. */
      getFunctionDefinitionVersion: bindOperation(
        getFunctionDefinitionVersionOperation(),
      ),
      /** Retrieves information about a group. */
      getGroup: bindOperation(getGroupOperation()),
      /** Retreives the CA associated with a group. Returns the public key of the CA. */
      getGroupCertificateAuthority: bindOperation(
        getGroupCertificateAuthorityOperation(),
      ),
      /** Retrieves the current configuration for the CA used by the group. */
      getGroupCertificateConfiguration: bindOperation(
        getGroupCertificateConfigurationOperation(),
      ),
      /** Retrieves information about a group version. */
      getGroupVersion: bindOperation(getGroupVersionOperation()),
      /** Retrieves information about a logger definition. */
      getLoggerDefinition: bindOperation(getLoggerDefinitionOperation()),
      /** Retrieves information about a logger definition version. */
      getLoggerDefinitionVersion: bindOperation(
        getLoggerDefinitionVersionOperation(),
      ),
      /** Retrieves information about a resource definition, including its creation time and latest version. */
      getResourceDefinition: bindOperation(getResourceDefinitionOperation()),
      /** Retrieves information about a resource definition version, including which resources are included in the version. */
      getResourceDefinitionVersion: bindOperation(
        getResourceDefinitionVersionOperation(),
      ),
      /** Retrieves the service role that is attached to your account. */
      getServiceRoleForAccount: bindOperation(
        getServiceRoleForAccountOperation(),
      ),
      /** Retrieves information about a subscription definition. */
      getSubscriptionDefinition: bindOperation(
        getSubscriptionDefinitionOperation(),
      ),
      /** Retrieves information about a subscription definition version. */
      getSubscriptionDefinitionVersion: bindOperation(
        getSubscriptionDefinitionVersionOperation(),
      ),
      /** Get the runtime configuration of a thing. */
      getThingRuntimeConfiguration: bindOperation(
        getThingRuntimeConfigurationOperation(),
      ),
      /** Gets a paginated list of the deployments that have been started in a bulk deployment operation, and their current deployment status. */
      listBulkDeploymentDetailedReports: bindOperation(
        listBulkDeploymentDetailedReportsOperation(),
      ),
      /** Returns a list of bulk deployments. */
      listBulkDeployments: bindOperation(listBulkDeploymentsOperation()),
      /** Lists the versions of a connector definition, which are containers for connectors. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services. */
      listConnectorDefinitionVersions: bindOperation(
        listConnectorDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of connector definitions. */
      listConnectorDefinitions: bindOperation(
        listConnectorDefinitionsOperation(),
      ),
      /** Lists the versions of a core definition. */
      listCoreDefinitionVersions: bindOperation(
        listCoreDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of core definitions. */
      listCoreDefinitions: bindOperation(listCoreDefinitionsOperation()),
      /** Returns a history of deployments for the group. */
      listDeployments: bindOperation(listDeploymentsOperation()),
      /** Lists the versions of a device definition. */
      listDeviceDefinitionVersions: bindOperation(
        listDeviceDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of device definitions. */
      listDeviceDefinitions: bindOperation(listDeviceDefinitionsOperation()),
      /** Lists the versions of a Lambda function definition. */
      listFunctionDefinitionVersions: bindOperation(
        listFunctionDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of Lambda function definitions. */
      listFunctionDefinitions: bindOperation(
        listFunctionDefinitionsOperation(),
      ),
      /** Retrieves the current CAs for a group. */
      listGroupCertificateAuthorities: bindOperation(
        listGroupCertificateAuthoritiesOperation(),
      ),
      /** Lists the versions of a group. */
      listGroupVersions: bindOperation(listGroupVersionsOperation()),
      /** Retrieves a list of groups. */
      listGroups: bindOperation(listGroupsOperation()),
      /** Lists the versions of a logger definition. */
      listLoggerDefinitionVersions: bindOperation(
        listLoggerDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of logger definitions. */
      listLoggerDefinitions: bindOperation(listLoggerDefinitionsOperation()),
      /** Lists the versions of a resource definition. */
      listResourceDefinitionVersions: bindOperation(
        listResourceDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of resource definitions. */
      listResourceDefinitions: bindOperation(
        listResourceDefinitionsOperation(),
      ),
      /** Lists the versions of a subscription definition. */
      listSubscriptionDefinitionVersions: bindOperation(
        listSubscriptionDefinitionVersionsOperation(),
      ),
      /** Retrieves a list of subscription definitions. */
      listSubscriptionDefinitions: bindOperation(
        listSubscriptionDefinitionsOperation(),
      ),
      /** Retrieves a list of resource tags for a resource arn. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Resets a group's deployments. */
      resetDeployments: bindOperation(resetDeploymentsOperation()),
      /** Deploys multiple groups in one operation. This action starts the bulk deployment of a specified set of group versions. Each group version deployment will be triggered with an adaptive rate that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token and the request parameters. */
      startBulkDeployment: bindOperation(startBulkDeploymentOperation()),
      /** Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until the deployment is stopped. You cannot start a new bulk deployment while a previous deployment is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel pending deployments. Success means AWS accepted the request. */
      stopBulkDeployment: bindOperation(stopBulkDeploymentOperation()),
      /** Adds tags to a Greengrass resource. Valid resources are 'Group', 'ConnectorDefinition', 'CoreDefinition', 'DeviceDefinition', 'FunctionDefinition', 'LoggerDefinition', 'SubscriptionDefinition', 'ResourceDefinition', and 'BulkDeployment'. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove resource tags from a Greengrass Resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the connectivity information for the core. Any devices that belong to the group which has this core will receive this information in order to find the location of the core and connect to it. */
      updateConnectivityInfo: bindOperation(updateConnectivityInfoOperation()),
      /** Updates a connector definition. Success means AWS accepted the request. */
      updateConnectorDefinition: bindOperation(
        updateConnectorDefinitionOperation(),
      ),
      /** Updates a core definition. Success means AWS accepted the request. */
      updateCoreDefinition: bindOperation(updateCoreDefinitionOperation()),
      /** Updates a device definition. Success means AWS accepted the request. */
      updateDeviceDefinition: bindOperation(updateDeviceDefinitionOperation()),
      /** Updates a Lambda function definition. Success means AWS accepted the request. */
      updateFunctionDefinition: bindOperation(
        updateFunctionDefinitionOperation(),
      ),
      /** Updates a group. Success means AWS accepted the request. */
      updateGroup: bindOperation(updateGroupOperation()),
      /** Updates the Certificate expiry time for a group. */
      updateGroupCertificateConfiguration: bindOperation(
        updateGroupCertificateConfigurationOperation(),
      ),
      /** Updates a logger definition. Success means AWS accepted the request. */
      updateLoggerDefinition: bindOperation(updateLoggerDefinitionOperation()),
      /** Updates a resource definition. Success means AWS accepted the request. */
      updateResourceDefinition: bindOperation(
        updateResourceDefinitionOperation(),
      ),
      /** Updates a subscription definition. Success means AWS accepted the request. */
      updateSubscriptionDefinition: bindOperation(
        updateSubscriptionDefinitionOperation(),
      ),
      /** Updates the runtime configuration of a thing. Success means AWS accepted the request. */
      updateThingRuntimeConfiguration: bindOperation(
        updateThingRuntimeConfigurationOperation(),
      ),
    };
  },
);
