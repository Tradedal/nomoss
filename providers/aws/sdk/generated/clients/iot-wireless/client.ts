import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody, awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateAwsAccountWithPartnerAccountRequest as Schemas_AssociateAwsAccountWithPartnerAccountRequest,
  AssociateAwsAccountWithPartnerAccountResponseContent as Schemas_AssociateAwsAccountWithPartnerAccountResponseContent,
  AssociateMulticastGroupWithFuotaTaskRequest as Schemas_AssociateMulticastGroupWithFuotaTaskRequest,
  AssociateWirelessDeviceWithFuotaTaskRequest as Schemas_AssociateWirelessDeviceWithFuotaTaskRequest,
  AssociateWirelessDeviceWithMulticastGroupRequest as Schemas_AssociateWirelessDeviceWithMulticastGroupRequest,
  AssociateWirelessDeviceWithThingRequest as Schemas_AssociateWirelessDeviceWithThingRequest,
  AssociateWirelessGatewayWithCertificateRequest as Schemas_AssociateWirelessGatewayWithCertificateRequest,
  AssociateWirelessGatewayWithCertificateResponseContent as Schemas_AssociateWirelessGatewayWithCertificateResponseContent,
  AssociateWirelessGatewayWithThingRequest as Schemas_AssociateWirelessGatewayWithThingRequest,
  CancelMulticastGroupSessionRequest as Schemas_CancelMulticastGroupSessionRequest,
  ConflictException as Schemas_ConflictException,
  CreateDestinationRequest as Schemas_CreateDestinationRequest,
  CreateDestinationResponseContent as Schemas_CreateDestinationResponseContent,
  CreateDeviceProfileRequest as Schemas_CreateDeviceProfileRequest,
  CreateDeviceProfileResponseContent as Schemas_CreateDeviceProfileResponseContent,
  CreateFuotaTaskRequest as Schemas_CreateFuotaTaskRequest,
  CreateFuotaTaskResponseContent as Schemas_CreateFuotaTaskResponseContent,
  CreateMulticastGroupRequest as Schemas_CreateMulticastGroupRequest,
  CreateMulticastGroupResponseContent as Schemas_CreateMulticastGroupResponseContent,
  CreateNetworkAnalyzerConfigurationRequest as Schemas_CreateNetworkAnalyzerConfigurationRequest,
  CreateNetworkAnalyzerConfigurationResponseContent as Schemas_CreateNetworkAnalyzerConfigurationResponseContent,
  CreateServiceProfileRequest as Schemas_CreateServiceProfileRequest,
  CreateServiceProfileResponseContent as Schemas_CreateServiceProfileResponseContent,
  CreateWirelessDeviceRequest as Schemas_CreateWirelessDeviceRequest,
  CreateWirelessDeviceResponseContent as Schemas_CreateWirelessDeviceResponseContent,
  CreateWirelessGatewayRequest as Schemas_CreateWirelessGatewayRequest,
  CreateWirelessGatewayResponseContent as Schemas_CreateWirelessGatewayResponseContent,
  CreateWirelessGatewayTaskDefinitionRequest as Schemas_CreateWirelessGatewayTaskDefinitionRequest,
  CreateWirelessGatewayTaskDefinitionResponseContent as Schemas_CreateWirelessGatewayTaskDefinitionResponseContent,
  CreateWirelessGatewayTaskRequest as Schemas_CreateWirelessGatewayTaskRequest,
  CreateWirelessGatewayTaskResponseContent as Schemas_CreateWirelessGatewayTaskResponseContent,
  DeleteDestinationRequest as Schemas_DeleteDestinationRequest,
  DeleteDeviceProfileRequest as Schemas_DeleteDeviceProfileRequest,
  DeleteFuotaTaskRequest as Schemas_DeleteFuotaTaskRequest,
  DeleteMulticastGroupRequest as Schemas_DeleteMulticastGroupRequest,
  DeleteNetworkAnalyzerConfigurationRequest as Schemas_DeleteNetworkAnalyzerConfigurationRequest,
  DeleteQueuedMessagesRequest as Schemas_DeleteQueuedMessagesRequest,
  DeleteServiceProfileRequest as Schemas_DeleteServiceProfileRequest,
  DeleteWirelessDeviceImportTaskRequest as Schemas_DeleteWirelessDeviceImportTaskRequest,
  DeleteWirelessDeviceRequest as Schemas_DeleteWirelessDeviceRequest,
  DeleteWirelessGatewayRequest as Schemas_DeleteWirelessGatewayRequest,
  DeleteWirelessGatewayTaskDefinitionRequest as Schemas_DeleteWirelessGatewayTaskDefinitionRequest,
  DeleteWirelessGatewayTaskRequest as Schemas_DeleteWirelessGatewayTaskRequest,
  DeregisterWirelessDeviceRequest as Schemas_DeregisterWirelessDeviceRequest,
  DisassociateAwsAccountFromPartnerAccountRequest as Schemas_DisassociateAwsAccountFromPartnerAccountRequest,
  DisassociateMulticastGroupFromFuotaTaskRequest as Schemas_DisassociateMulticastGroupFromFuotaTaskRequest,
  DisassociateWirelessDeviceFromFuotaTaskRequest as Schemas_DisassociateWirelessDeviceFromFuotaTaskRequest,
  DisassociateWirelessDeviceFromMulticastGroupRequest as Schemas_DisassociateWirelessDeviceFromMulticastGroupRequest,
  DisassociateWirelessDeviceFromThingRequest as Schemas_DisassociateWirelessDeviceFromThingRequest,
  DisassociateWirelessGatewayFromCertificateRequest as Schemas_DisassociateWirelessGatewayFromCertificateRequest,
  DisassociateWirelessGatewayFromThingRequest as Schemas_DisassociateWirelessGatewayFromThingRequest,
  GetDestinationRequest as Schemas_GetDestinationRequest,
  GetDestinationResponseContent as Schemas_GetDestinationResponseContent,
  GetDeviceProfileRequest as Schemas_GetDeviceProfileRequest,
  GetDeviceProfileResponseContent as Schemas_GetDeviceProfileResponseContent,
  GetEventConfigurationByResourceTypesRequest as Schemas_GetEventConfigurationByResourceTypesRequest,
  GetEventConfigurationByResourceTypesResponseContent as Schemas_GetEventConfigurationByResourceTypesResponseContent,
  GetFuotaTaskRequest as Schemas_GetFuotaTaskRequest,
  GetFuotaTaskResponseContent as Schemas_GetFuotaTaskResponseContent,
  GetLogLevelsByResourceTypesRequest as Schemas_GetLogLevelsByResourceTypesRequest,
  GetLogLevelsByResourceTypesResponseContent as Schemas_GetLogLevelsByResourceTypesResponseContent,
  GetMetricConfigurationRequest as Schemas_GetMetricConfigurationRequest,
  GetMetricConfigurationResponseContent as Schemas_GetMetricConfigurationResponseContent,
  GetMetricsRequest as Schemas_GetMetricsRequest,
  GetMetricsResponseContent as Schemas_GetMetricsResponseContent,
  GetMulticastGroupRequest as Schemas_GetMulticastGroupRequest,
  GetMulticastGroupResponseContent as Schemas_GetMulticastGroupResponseContent,
  GetMulticastGroupSessionRequest as Schemas_GetMulticastGroupSessionRequest,
  GetMulticastGroupSessionResponseContent as Schemas_GetMulticastGroupSessionResponseContent,
  GetNetworkAnalyzerConfigurationRequest as Schemas_GetNetworkAnalyzerConfigurationRequest,
  GetNetworkAnalyzerConfigurationResponseContent as Schemas_GetNetworkAnalyzerConfigurationResponseContent,
  GetPartnerAccountRequest as Schemas_GetPartnerAccountRequest,
  GetPartnerAccountResponseContent as Schemas_GetPartnerAccountResponseContent,
  GetPositionConfigurationRequest as Schemas_GetPositionConfigurationRequest,
  GetPositionConfigurationResponseContent as Schemas_GetPositionConfigurationResponseContent,
  GetPositionEstimateRequest as Schemas_GetPositionEstimateRequest,
  GetPositionEstimateResponse as Schemas_GetPositionEstimateResponse,
  GetPositionRequest as Schemas_GetPositionRequest,
  GetPositionResponseContent as Schemas_GetPositionResponseContent,
  GetResourceEventConfigurationRequest as Schemas_GetResourceEventConfigurationRequest,
  GetResourceEventConfigurationResponseContent as Schemas_GetResourceEventConfigurationResponseContent,
  GetResourceLogLevelRequest as Schemas_GetResourceLogLevelRequest,
  GetResourceLogLevelResponseContent as Schemas_GetResourceLogLevelResponseContent,
  GetResourcePositionRequest as Schemas_GetResourcePositionRequest,
  GetResourcePositionResponse as Schemas_GetResourcePositionResponse,
  GetServiceEndpointRequest as Schemas_GetServiceEndpointRequest,
  GetServiceEndpointResponseContent as Schemas_GetServiceEndpointResponseContent,
  GetServiceProfileRequest as Schemas_GetServiceProfileRequest,
  GetServiceProfileResponseContent as Schemas_GetServiceProfileResponseContent,
  GetWirelessDeviceImportTaskRequest as Schemas_GetWirelessDeviceImportTaskRequest,
  GetWirelessDeviceImportTaskResponseContent as Schemas_GetWirelessDeviceImportTaskResponseContent,
  GetWirelessDeviceRequest as Schemas_GetWirelessDeviceRequest,
  GetWirelessDeviceResponseContent as Schemas_GetWirelessDeviceResponseContent,
  GetWirelessDeviceStatisticsRequest as Schemas_GetWirelessDeviceStatisticsRequest,
  GetWirelessDeviceStatisticsResponseContent as Schemas_GetWirelessDeviceStatisticsResponseContent,
  GetWirelessGatewayCertificateRequest as Schemas_GetWirelessGatewayCertificateRequest,
  GetWirelessGatewayCertificateResponseContent as Schemas_GetWirelessGatewayCertificateResponseContent,
  GetWirelessGatewayFirmwareInformationRequest as Schemas_GetWirelessGatewayFirmwareInformationRequest,
  GetWirelessGatewayFirmwareInformationResponseContent as Schemas_GetWirelessGatewayFirmwareInformationResponseContent,
  GetWirelessGatewayRequest as Schemas_GetWirelessGatewayRequest,
  GetWirelessGatewayResponseContent as Schemas_GetWirelessGatewayResponseContent,
  GetWirelessGatewayStatisticsRequest as Schemas_GetWirelessGatewayStatisticsRequest,
  GetWirelessGatewayStatisticsResponseContent as Schemas_GetWirelessGatewayStatisticsResponseContent,
  GetWirelessGatewayTaskDefinitionRequest as Schemas_GetWirelessGatewayTaskDefinitionRequest,
  GetWirelessGatewayTaskDefinitionResponseContent as Schemas_GetWirelessGatewayTaskDefinitionResponseContent,
  GetWirelessGatewayTaskRequest as Schemas_GetWirelessGatewayTaskRequest,
  GetWirelessGatewayTaskResponseContent as Schemas_GetWirelessGatewayTaskResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDestinationsRequest as Schemas_ListDestinationsRequest,
  ListDestinationsResponseContent as Schemas_ListDestinationsResponseContent,
  ListDeviceProfilesRequest as Schemas_ListDeviceProfilesRequest,
  ListDeviceProfilesResponseContent as Schemas_ListDeviceProfilesResponseContent,
  ListDevicesForWirelessDeviceImportTaskRequest as Schemas_ListDevicesForWirelessDeviceImportTaskRequest,
  ListDevicesForWirelessDeviceImportTaskResponseContent as Schemas_ListDevicesForWirelessDeviceImportTaskResponseContent,
  ListEventConfigurationsRequest as Schemas_ListEventConfigurationsRequest,
  ListEventConfigurationsResponseContent as Schemas_ListEventConfigurationsResponseContent,
  ListFuotaTasksRequest as Schemas_ListFuotaTasksRequest,
  ListFuotaTasksResponseContent as Schemas_ListFuotaTasksResponseContent,
  ListMulticastGroupsByFuotaTaskRequest as Schemas_ListMulticastGroupsByFuotaTaskRequest,
  ListMulticastGroupsByFuotaTaskResponseContent as Schemas_ListMulticastGroupsByFuotaTaskResponseContent,
  ListMulticastGroupsRequest as Schemas_ListMulticastGroupsRequest,
  ListMulticastGroupsResponseContent as Schemas_ListMulticastGroupsResponseContent,
  ListNetworkAnalyzerConfigurationsRequest as Schemas_ListNetworkAnalyzerConfigurationsRequest,
  ListNetworkAnalyzerConfigurationsResponseContent as Schemas_ListNetworkAnalyzerConfigurationsResponseContent,
  ListPartnerAccountsRequest as Schemas_ListPartnerAccountsRequest,
  ListPartnerAccountsResponseContent as Schemas_ListPartnerAccountsResponseContent,
  ListPositionConfigurationsRequest as Schemas_ListPositionConfigurationsRequest,
  ListPositionConfigurationsResponseContent as Schemas_ListPositionConfigurationsResponseContent,
  ListQueuedMessagesRequest as Schemas_ListQueuedMessagesRequest,
  ListQueuedMessagesResponseContent as Schemas_ListQueuedMessagesResponseContent,
  ListServiceProfilesRequest as Schemas_ListServiceProfilesRequest,
  ListServiceProfilesResponseContent as Schemas_ListServiceProfilesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWirelessDeviceImportTasksRequest as Schemas_ListWirelessDeviceImportTasksRequest,
  ListWirelessDeviceImportTasksResponseContent as Schemas_ListWirelessDeviceImportTasksResponseContent,
  ListWirelessDevicesRequest as Schemas_ListWirelessDevicesRequest,
  ListWirelessDevicesResponseContent as Schemas_ListWirelessDevicesResponseContent,
  ListWirelessGatewaysRequest as Schemas_ListWirelessGatewaysRequest,
  ListWirelessGatewaysResponseContent as Schemas_ListWirelessGatewaysResponseContent,
  ListWirelessGatewayTaskDefinitionsRequest as Schemas_ListWirelessGatewayTaskDefinitionsRequest,
  ListWirelessGatewayTaskDefinitionsResponseContent as Schemas_ListWirelessGatewayTaskDefinitionsResponseContent,
  PutPositionConfigurationRequest as Schemas_PutPositionConfigurationRequest,
  PutResourceLogLevelRequest as Schemas_PutResourceLogLevelRequest,
  ResetAllResourceLogLevelsRequest as Schemas_ResetAllResourceLogLevelsRequest,
  ResetResourceLogLevelRequest as Schemas_ResetResourceLogLevelRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendDataToMulticastGroupRequest as Schemas_SendDataToMulticastGroupRequest,
  SendDataToMulticastGroupResponseContent as Schemas_SendDataToMulticastGroupResponseContent,
  SendDataToWirelessDeviceRequest as Schemas_SendDataToWirelessDeviceRequest,
  SendDataToWirelessDeviceResponseContent as Schemas_SendDataToWirelessDeviceResponseContent,
  StartBulkAssociateWirelessDeviceWithMulticastGroupRequest as Schemas_StartBulkAssociateWirelessDeviceWithMulticastGroupRequest,
  StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest as Schemas_StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest,
  StartFuotaTaskRequest as Schemas_StartFuotaTaskRequest,
  StartMulticastGroupSessionRequest as Schemas_StartMulticastGroupSessionRequest,
  StartSingleWirelessDeviceImportTaskRequest as Schemas_StartSingleWirelessDeviceImportTaskRequest,
  StartSingleWirelessDeviceImportTaskResponseContent as Schemas_StartSingleWirelessDeviceImportTaskResponseContent,
  StartWirelessDeviceImportTaskRequest as Schemas_StartWirelessDeviceImportTaskRequest,
  StartWirelessDeviceImportTaskResponseContent as Schemas_StartWirelessDeviceImportTaskResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestWirelessDeviceRequest as Schemas_TestWirelessDeviceRequest,
  TestWirelessDeviceResponseContent as Schemas_TestWirelessDeviceResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDestinationRequest as Schemas_UpdateDestinationRequest,
  UpdateEventConfigurationByResourceTypesRequest as Schemas_UpdateEventConfigurationByResourceTypesRequest,
  UpdateFuotaTaskRequest as Schemas_UpdateFuotaTaskRequest,
  UpdateLogLevelsByResourceTypesRequest as Schemas_UpdateLogLevelsByResourceTypesRequest,
  UpdateMetricConfigurationRequest as Schemas_UpdateMetricConfigurationRequest,
  UpdateMulticastGroupRequest as Schemas_UpdateMulticastGroupRequest,
  UpdateNetworkAnalyzerConfigurationRequest as Schemas_UpdateNetworkAnalyzerConfigurationRequest,
  UpdatePartnerAccountRequest as Schemas_UpdatePartnerAccountRequest,
  UpdatePositionRequest as Schemas_UpdatePositionRequest,
  UpdateResourceEventConfigurationRequest as Schemas_UpdateResourceEventConfigurationRequest,
  UpdateResourcePositionRequest as Schemas_UpdateResourcePositionRequest,
  UpdateWirelessDeviceImportTaskRequest as Schemas_UpdateWirelessDeviceImportTaskRequest,
  UpdateWirelessDeviceRequest as Schemas_UpdateWirelessDeviceRequest,
  UpdateWirelessGatewayRequest as Schemas_UpdateWirelessGatewayRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ioTWirelessService: AwsServiceDefinition = {
  service: "com.amazonaws.iotwireless#iotwireless",
  version: "2020-11-22",
  protocol: "restJson1",
  signingName: "iotwireless",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotwireless.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotwireless.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotwireless.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotwireless.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotwireless.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotwireless.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotwireless-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotwireless-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotwireless-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotwireless-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotwireless-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotwireless-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotwireless.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotwireless.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotwireless.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotwireless.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotwireless.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotwireless.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotwireless-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotwireless-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotwireless-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotwireless-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotwireless-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotwireless-fips.{region}.api.amazonwebservices.eu",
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

const ioTWirelessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ioTWirelessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ioTWirelessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ioTWirelessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTWirelessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTWirelessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTWirelessErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const associateAwsAccountWithPartnerAccountOperation = () =>
  ({
    name: "AssociateAwsAccountWithPartnerAccount",
    method: "POST",
    path: "/partner-accounts",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateAwsAccountWithPartnerAccountRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Sidewalk", "Tags"]),
      ),
    },
    input: Schemas_AssociateAwsAccountWithPartnerAccountRequest,
    output: Schemas_AssociateAwsAccountWithPartnerAccountResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const associateMulticastGroupWithFuotaTaskOperation = () =>
  ({
    name: "AssociateMulticastGroupWithFuotaTask",
    method: "PUT",
    path: "/fuota-tasks/:Id/multicast-group",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AssociateMulticastGroupWithFuotaTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_AssociateMulticastGroupWithFuotaTaskRequest.mapFields(
        FxStruct_pick(["MulticastGroupId"]),
      ),
    },
    input: Schemas_AssociateMulticastGroupWithFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const associateWirelessDeviceWithFuotaTaskOperation = () =>
  ({
    name: "AssociateWirelessDeviceWithFuotaTask",
    method: "PUT",
    path: "/fuota-tasks/:Id/wireless-device",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AssociateWirelessDeviceWithFuotaTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_AssociateWirelessDeviceWithFuotaTaskRequest.mapFields(
        FxStruct_pick(["WirelessDeviceId"]),
      ),
    },
    input: Schemas_AssociateWirelessDeviceWithFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const associateWirelessDeviceWithMulticastGroupOperation = () =>
  ({
    name: "AssociateWirelessDeviceWithMulticastGroup",
    method: "PUT",
    path: "/multicast-groups/:Id/wireless-device",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_AssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
          FxStruct_pick(["Id"]),
        ),
      payload:
        Schemas_AssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
          FxStruct_pick(["WirelessDeviceId"]),
        ),
    },
    input: Schemas_AssociateWirelessDeviceWithMulticastGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const associateWirelessDeviceWithThingOperation = () =>
  ({
    name: "AssociateWirelessDeviceWithThing",
    method: "PUT",
    path: "/wireless-devices/:Id/thing",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AssociateWirelessDeviceWithThingRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_AssociateWirelessDeviceWithThingRequest.mapFields(
        FxStruct_pick(["ThingArn"]),
      ),
    },
    input: Schemas_AssociateWirelessDeviceWithThingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const associateWirelessGatewayWithCertificateOperation = () =>
  ({
    name: "AssociateWirelessGatewayWithCertificate",
    method: "PUT",
    path: "/wireless-gateways/:Id/certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateWirelessGatewayWithCertificateRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_AssociateWirelessGatewayWithCertificateRequest.mapFields(
        FxStruct_pick(["IotCertificateId"]),
      ),
    },
    input: Schemas_AssociateWirelessGatewayWithCertificateRequest,
    output: Schemas_AssociateWirelessGatewayWithCertificateResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const associateWirelessGatewayWithThingOperation = () =>
  ({
    name: "AssociateWirelessGatewayWithThing",
    method: "PUT",
    path: "/wireless-gateways/:Id/thing",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AssociateWirelessGatewayWithThingRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_AssociateWirelessGatewayWithThingRequest.mapFields(
        FxStruct_pick(["ThingArn"]),
      ),
    },
    input: Schemas_AssociateWirelessGatewayWithThingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const cancelMulticastGroupSessionOperation = () =>
  ({
    name: "CancelMulticastGroupSession",
    method: "DELETE",
    path: "/multicast-groups/:Id/session",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_CancelMulticastGroupSessionRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_CancelMulticastGroupSessionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createDestinationOperation = () =>
  ({
    name: "CreateDestination",
    method: "POST",
    path: "/destinations",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDestinationRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "Expression",
          "ExpressionType",
          "RoleArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDestinationRequest,
    output: Schemas_CreateDestinationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createDeviceProfileOperation = () =>
  ({
    name: "CreateDeviceProfile",
    method: "POST",
    path: "/device-profiles",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDeviceProfileRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "LoRaWAN",
          "Sidewalk",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDeviceProfileRequest,
    output: Schemas_CreateDeviceProfileResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createFuotaTaskOperation = () =>
  ({
    name: "CreateFuotaTask",
    method: "POST",
    path: "/fuota-tasks",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateFuotaTaskRequest.mapFields(
        FxStruct_pick([
          "FragmentSizeBytes",
          "ClientRequestToken",
          "FirmwareUpdateImage",
          "Description",
          "LoRaWAN",
          "FirmwareUpdateRole",
          "Descriptor",
          "FragmentIntervalMS",
          "Tags",
          "RedundancyPercent",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateFuotaTaskRequest,
    output: Schemas_CreateFuotaTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createMulticastGroupOperation = () =>
  ({
    name: "CreateMulticastGroup",
    method: "POST",
    path: "/multicast-groups",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMulticastGroupRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "LoRaWAN",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateMulticastGroupRequest,
    output: Schemas_CreateMulticastGroupResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createNetworkAnalyzerConfigurationOperation = () =>
  ({
    name: "CreateNetworkAnalyzerConfiguration",
    method: "POST",
    path: "/network-analyzer-configurations",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateNetworkAnalyzerConfigurationRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "TraceContent",
          "WirelessGateways",
          "WirelessDevices",
          "MulticastGroups",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateNetworkAnalyzerConfigurationRequest,
    output: Schemas_CreateNetworkAnalyzerConfigurationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createServiceProfileOperation = () =>
  ({
    name: "CreateServiceProfile",
    method: "POST",
    path: "/service-profiles",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateServiceProfileRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "LoRaWAN", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateServiceProfileRequest,
    output: Schemas_CreateServiceProfileResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createWirelessDeviceOperation = () =>
  ({
    name: "CreateWirelessDevice",
    method: "POST",
    path: "/wireless-devices",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateWirelessDeviceRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Positioning",
          "Type",
          "Description",
          "LoRaWAN",
          "DestinationName",
          "Sidewalk",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateWirelessDeviceRequest,
    output: Schemas_CreateWirelessDeviceResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createWirelessGatewayOperation = () =>
  ({
    name: "CreateWirelessGateway",
    method: "POST",
    path: "/wireless-gateways",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateWirelessGatewayRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "LoRaWAN",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateWirelessGatewayRequest,
    output: Schemas_CreateWirelessGatewayResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createWirelessGatewayTaskOperation = () =>
  ({
    name: "CreateWirelessGatewayTask",
    method: "POST",
    path: "/wireless-gateways/:Id/tasks",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateWirelessGatewayTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_CreateWirelessGatewayTaskRequest.mapFields(
        FxStruct_pick(["WirelessGatewayTaskDefinitionId"]),
      ),
    },
    input: Schemas_CreateWirelessGatewayTaskRequest,
    output: Schemas_CreateWirelessGatewayTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const createWirelessGatewayTaskDefinitionOperation = () =>
  ({
    name: "CreateWirelessGatewayTaskDefinition",
    method: "POST",
    path: "/wireless-gateway-task-definitions",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateWirelessGatewayTaskDefinitionRequest.mapFields(
        FxStruct_pick([
          "AutoCreateTasks",
          "ClientRequestToken",
          "Update",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateWirelessGatewayTaskDefinitionRequest,
    output: Schemas_CreateWirelessGatewayTaskDefinitionResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteDestinationOperation = () =>
  ({
    name: "DeleteDestination",
    method: "DELETE",
    path: "/destinations/:Name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDestinationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeleteDestinationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteDeviceProfileOperation = () =>
  ({
    name: "DeleteDeviceProfile",
    method: "DELETE",
    path: "/device-profiles/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDeviceProfileRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteDeviceProfileRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteFuotaTaskOperation = () =>
  ({
    name: "DeleteFuotaTask",
    method: "DELETE",
    path: "/fuota-tasks/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFuotaTaskRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_DeleteFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteMulticastGroupOperation = () =>
  ({
    name: "DeleteMulticastGroup",
    method: "DELETE",
    path: "/multicast-groups/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMulticastGroupRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteMulticastGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteNetworkAnalyzerConfigurationOperation = () =>
  ({
    name: "DeleteNetworkAnalyzerConfiguration",
    method: "DELETE",
    path: "/network-analyzer-configurations/:ConfigurationName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteNetworkAnalyzerConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationName"]),
      ),
    },
    input: Schemas_DeleteNetworkAnalyzerConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteQueuedMessagesOperation = () =>
  ({
    name: "DeleteQueuedMessages",
    method: "DELETE",
    path: "/wireless-devices/:Id/data",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteQueuedMessagesRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      query: Schemas_DeleteQueuedMessagesRequest.mapFields(
        FxStruct_pick(["WirelessDeviceType", "MessageId"]),
      ).pipe(
        FxSchema_encodeKeys({
          MessageId: "messageId",
        }),
      ),
    },
    input: Schemas_DeleteQueuedMessagesRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteServiceProfileOperation = () =>
  ({
    name: "DeleteServiceProfile",
    method: "DELETE",
    path: "/service-profiles/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteServiceProfileRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteServiceProfileRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteWirelessDeviceOperation = () =>
  ({
    name: "DeleteWirelessDevice",
    method: "DELETE",
    path: "/wireless-devices/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWirelessDeviceRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteWirelessDeviceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteWirelessDeviceImportTaskOperation = () =>
  ({
    name: "DeleteWirelessDeviceImportTask",
    method: "DELETE",
    path: "/wireless_device_import_task/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteWirelessDeviceImportTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteWirelessGatewayOperation = () =>
  ({
    name: "DeleteWirelessGateway",
    method: "DELETE",
    path: "/wireless-gateways/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWirelessGatewayRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteWirelessGatewayRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteWirelessGatewayTaskOperation = () =>
  ({
    name: "DeleteWirelessGatewayTask",
    method: "DELETE",
    path: "/wireless-gateways/:Id/tasks",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWirelessGatewayTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteWirelessGatewayTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deleteWirelessGatewayTaskDefinitionOperation = () =>
  ({
    name: "DeleteWirelessGatewayTaskDefinition",
    method: "DELETE",
    path: "/wireless-gateway-task-definitions/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWirelessGatewayTaskDefinitionRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteWirelessGatewayTaskDefinitionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const deregisterWirelessDeviceOperation = () =>
  ({
    name: "DeregisterWirelessDevice",
    method: "PATCH",
    path: "/wireless-devices/:Identifier/deregister",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterWirelessDeviceRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_DeregisterWirelessDeviceRequest.mapFields(
        FxStruct_pick(["WirelessDeviceType"]),
      ),
    },
    input: Schemas_DeregisterWirelessDeviceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateAwsAccountFromPartnerAccountOperation = () =>
  ({
    name: "DisassociateAwsAccountFromPartnerAccount",
    method: "DELETE",
    path: "/partner-accounts/:PartnerAccountId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateAwsAccountFromPartnerAccountRequest.mapFields(
        FxStruct_pick(["PartnerAccountId"]),
      ),
      query: Schemas_DisassociateAwsAccountFromPartnerAccountRequest.mapFields(
        FxStruct_pick(["PartnerType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PartnerType: "partnerType",
        }),
      ),
    },
    input: Schemas_DisassociateAwsAccountFromPartnerAccountRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateMulticastGroupFromFuotaTaskOperation = () =>
  ({
    name: "DisassociateMulticastGroupFromFuotaTask",
    method: "DELETE",
    path: "/fuota-tasks/:Id/multicast-groups/:MulticastGroupId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateMulticastGroupFromFuotaTaskRequest.mapFields(
        FxStruct_pick(["MulticastGroupId", "Id"]),
      ),
    },
    input: Schemas_DisassociateMulticastGroupFromFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateWirelessDeviceFromFuotaTaskOperation = () =>
  ({
    name: "DisassociateWirelessDeviceFromFuotaTask",
    method: "DELETE",
    path: "/fuota-tasks/:Id/wireless-devices/:WirelessDeviceId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateWirelessDeviceFromFuotaTaskRequest.mapFields(
        FxStruct_pick(["WirelessDeviceId", "Id"]),
      ),
    },
    input: Schemas_DisassociateWirelessDeviceFromFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateWirelessDeviceFromMulticastGroupOperation = () =>
  ({
    name: "DisassociateWirelessDeviceFromMulticastGroup",
    method: "DELETE",
    path: "/multicast-groups/:Id/wireless-devices/:WirelessDeviceId",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DisassociateWirelessDeviceFromMulticastGroupRequest.mapFields(
          FxStruct_pick(["WirelessDeviceId", "Id"]),
        ),
    },
    input: Schemas_DisassociateWirelessDeviceFromMulticastGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateWirelessDeviceFromThingOperation = () =>
  ({
    name: "DisassociateWirelessDeviceFromThing",
    method: "DELETE",
    path: "/wireless-devices/:Id/thing",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateWirelessDeviceFromThingRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DisassociateWirelessDeviceFromThingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateWirelessGatewayFromCertificateOperation = () =>
  ({
    name: "DisassociateWirelessGatewayFromCertificate",
    method: "DELETE",
    path: "/wireless-gateways/:Id/certificate",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DisassociateWirelessGatewayFromCertificateRequest.mapFields(
          FxStruct_pick(["Id"]),
        ),
    },
    input: Schemas_DisassociateWirelessGatewayFromCertificateRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const disassociateWirelessGatewayFromThingOperation = () =>
  ({
    name: "DisassociateWirelessGatewayFromThing",
    method: "DELETE",
    path: "/wireless-gateways/:Id/thing",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateWirelessGatewayFromThingRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DisassociateWirelessGatewayFromThingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getDestinationOperation = () =>
  ({
    name: "GetDestination",
    method: "GET",
    path: "/destinations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDestinationRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_GetDestinationRequest,
    output: Schemas_GetDestinationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getDeviceProfileOperation = () =>
  ({
    name: "GetDeviceProfile",
    method: "GET",
    path: "/device-profiles/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeviceProfileRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_GetDeviceProfileRequest,
    output: Schemas_GetDeviceProfileResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getEventConfigurationByResourceTypesOperation = () =>
  ({
    name: "GetEventConfigurationByResourceTypes",
    method: "GET",
    path: "/event-configurations-resource-types",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetEventConfigurationByResourceTypesRequest,
    output: Schemas_GetEventConfigurationByResourceTypesResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
    ],
  }) as const;

const getFuotaTaskOperation = () =>
  ({
    name: "GetFuotaTask",
    method: "GET",
    path: "/fuota-tasks/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFuotaTaskRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_GetFuotaTaskRequest,
    output: Schemas_GetFuotaTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getLogLevelsByResourceTypesOperation = () =>
  ({
    name: "GetLogLevelsByResourceTypes",
    method: "GET",
    path: "/log-levels",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetLogLevelsByResourceTypesRequest,
    output: Schemas_GetLogLevelsByResourceTypesResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getMetricConfigurationOperation = () =>
  ({
    name: "GetMetricConfiguration",
    method: "GET",
    path: "/metric-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetMetricConfigurationRequest,
    output: Schemas_GetMetricConfigurationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getMetricsOperation = () =>
  ({
    name: "GetMetrics",
    method: "POST",
    path: "/metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetMetricsRequest.mapFields(
        FxStruct_pick(["SummaryMetricQueries"]),
      ),
    },
    input: Schemas_GetMetricsRequest,
    output: Schemas_GetMetricsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getMulticastGroupOperation = () =>
  ({
    name: "GetMulticastGroup",
    method: "GET",
    path: "/multicast-groups/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMulticastGroupRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_GetMulticastGroupRequest,
    output: Schemas_GetMulticastGroupResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getMulticastGroupSessionOperation = () =>
  ({
    name: "GetMulticastGroupSession",
    method: "GET",
    path: "/multicast-groups/:Id/session",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMulticastGroupSessionRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetMulticastGroupSessionRequest,
    output: Schemas_GetMulticastGroupSessionResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getNetworkAnalyzerConfigurationOperation = () =>
  ({
    name: "GetNetworkAnalyzerConfiguration",
    method: "GET",
    path: "/network-analyzer-configurations/:ConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkAnalyzerConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationName"]),
      ),
    },
    input: Schemas_GetNetworkAnalyzerConfigurationRequest,
    output: Schemas_GetNetworkAnalyzerConfigurationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getPartnerAccountOperation = () =>
  ({
    name: "GetPartnerAccount",
    method: "GET",
    path: "/partner-accounts/:PartnerAccountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPartnerAccountRequest.mapFields(
        FxStruct_pick(["PartnerAccountId"]),
      ),
      query: Schemas_GetPartnerAccountRequest.mapFields(
        FxStruct_pick(["PartnerType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PartnerType: "partnerType",
        }),
      ),
    },
    input: Schemas_GetPartnerAccountRequest,
    output: Schemas_GetPartnerAccountResponseContent,
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getPositionOperation = () =>
  ({
    name: "GetPosition",
    method: "GET",
    path: "/positions/:ResourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPositionRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_GetPositionRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetPositionRequest,
    output: Schemas_GetPositionResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getPositionConfigurationOperation = () =>
  ({
    name: "GetPositionConfiguration",
    method: "GET",
    path: "/position-configurations/:ResourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPositionConfigurationRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_GetPositionConfigurationRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetPositionConfigurationRequest,
    output: Schemas_GetPositionConfigurationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getPositionEstimateOperation = () =>
  ({
    name: "GetPositionEstimate",
    method: "POST",
    path: "/position-estimate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetPositionEstimateRequest.mapFields(
        FxStruct_pick([
          "Gnss",
          "WiFiAccessPoints",
          "Ip",
          "Timestamp",
          "GnssMultiFrame",
          "AdvancedConfiguration",
          "CellTowers",
        ]),
      ),
    },
    input: Schemas_GetPositionEstimateRequest,
    output: Schemas_GetPositionEstimateResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("GeoJsonPayload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["GeoJsonPayload"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getResourceEventConfigurationOperation = () =>
  ({
    name: "GetResourceEventConfiguration",
    method: "GET",
    path: "/event-configurations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceEventConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_GetResourceEventConfigurationRequest.mapFields(
        FxStruct_pick(["PartnerType", "IdentifierType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PartnerType: "partnerType",
          IdentifierType: "identifierType",
        }),
      ),
    },
    input: Schemas_GetResourceEventConfigurationRequest,
    output: Schemas_GetResourceEventConfigurationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getResourceLogLevelOperation = () =>
  ({
    name: "GetResourceLogLevel",
    method: "GET",
    path: "/log-levels/:ResourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceLogLevelRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_GetResourceLogLevelRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetResourceLogLevelRequest,
    output: Schemas_GetResourceLogLevelResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getResourcePositionOperation = () =>
  ({
    name: "GetResourcePosition",
    method: "GET",
    path: "/resource-positions/:ResourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePositionRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_GetResourcePositionRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetResourcePositionRequest,
    output: Schemas_GetResourcePositionResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("GeoJsonPayload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["GeoJsonPayload"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getServiceEndpointOperation = () =>
  ({
    name: "GetServiceEndpoint",
    method: "GET",
    path: "/service-endpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetServiceEndpointRequest.mapFields(
        FxStruct_pick(["ServiceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ServiceType: "serviceType",
        }),
      ),
    },
    input: Schemas_GetServiceEndpointRequest,
    output: Schemas_GetServiceEndpointResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getServiceProfileOperation = () =>
  ({
    name: "GetServiceProfile",
    method: "GET",
    path: "/service-profiles/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceProfileRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_GetServiceProfileRequest,
    output: Schemas_GetServiceProfileResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessDeviceOperation = () =>
  ({
    name: "GetWirelessDevice",
    method: "GET",
    path: "/wireless-devices/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessDeviceRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_GetWirelessDeviceRequest.mapFields(
        FxStruct_pick(["IdentifierType"]),
      ).pipe(
        FxSchema_encodeKeys({
          IdentifierType: "identifierType",
        }),
      ),
    },
    input: Schemas_GetWirelessDeviceRequest,
    output: Schemas_GetWirelessDeviceResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessDeviceImportTaskOperation = () =>
  ({
    name: "GetWirelessDeviceImportTask",
    method: "GET",
    path: "/wireless_device_import_task/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetWirelessDeviceImportTaskRequest,
    output: Schemas_GetWirelessDeviceImportTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessDeviceStatisticsOperation = () =>
  ({
    name: "GetWirelessDeviceStatistics",
    method: "GET",
    path: "/wireless-devices/:WirelessDeviceId/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessDeviceStatisticsRequest.mapFields(
        FxStruct_pick(["WirelessDeviceId"]),
      ),
    },
    input: Schemas_GetWirelessDeviceStatisticsRequest,
    output: Schemas_GetWirelessDeviceStatisticsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessGatewayOperation = () =>
  ({
    name: "GetWirelessGateway",
    method: "GET",
    path: "/wireless-gateways/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessGatewayRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_GetWirelessGatewayRequest.mapFields(
        FxStruct_pick(["IdentifierType"]),
      ).pipe(
        FxSchema_encodeKeys({
          IdentifierType: "identifierType",
        }),
      ),
    },
    input: Schemas_GetWirelessGatewayRequest,
    output: Schemas_GetWirelessGatewayResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessGatewayCertificateOperation = () =>
  ({
    name: "GetWirelessGatewayCertificate",
    method: "GET",
    path: "/wireless-gateways/:Id/certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessGatewayCertificateRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetWirelessGatewayCertificateRequest,
    output: Schemas_GetWirelessGatewayCertificateResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessGatewayFirmwareInformationOperation = () =>
  ({
    name: "GetWirelessGatewayFirmwareInformation",
    method: "GET",
    path: "/wireless-gateways/:Id/firmware-information",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessGatewayFirmwareInformationRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetWirelessGatewayFirmwareInformationRequest,
    output: Schemas_GetWirelessGatewayFirmwareInformationResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessGatewayStatisticsOperation = () =>
  ({
    name: "GetWirelessGatewayStatistics",
    method: "GET",
    path: "/wireless-gateways/:WirelessGatewayId/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessGatewayStatisticsRequest.mapFields(
        FxStruct_pick(["WirelessGatewayId"]),
      ),
    },
    input: Schemas_GetWirelessGatewayStatisticsRequest,
    output: Schemas_GetWirelessGatewayStatisticsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessGatewayTaskOperation = () =>
  ({
    name: "GetWirelessGatewayTask",
    method: "GET",
    path: "/wireless-gateways/:Id/tasks",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessGatewayTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetWirelessGatewayTaskRequest,
    output: Schemas_GetWirelessGatewayTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const getWirelessGatewayTaskDefinitionOperation = () =>
  ({
    name: "GetWirelessGatewayTaskDefinition",
    method: "GET",
    path: "/wireless-gateway-task-definitions/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWirelessGatewayTaskDefinitionRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetWirelessGatewayTaskDefinitionRequest,
    output: Schemas_GetWirelessGatewayTaskDefinitionResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listDestinationsOperation = () =>
  ({
    name: "ListDestinations",
    method: "GET",
    path: "/destinations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDestinationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDestinationsRequest,
    output: Schemas_ListDestinationsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listDeviceProfilesOperation = () =>
  ({
    name: "ListDeviceProfiles",
    method: "GET",
    path: "/device-profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeviceProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "DeviceProfileType", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          DeviceProfileType: "deviceProfileType",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDeviceProfilesRequest,
    output: Schemas_ListDeviceProfilesResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listDevicesForWirelessDeviceImportTaskOperation = () =>
  ({
    name: "ListDevicesForWirelessDeviceImportTask",
    method: "GET",
    path: "/wireless_device_import_task",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDevicesForWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults", "Id"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Id: "id",
        }),
      ),
    },
    input: Schemas_ListDevicesForWirelessDeviceImportTaskRequest,
    output: Schemas_ListDevicesForWirelessDeviceImportTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listEventConfigurationsOperation = () =>
  ({
    name: "ListEventConfigurations",
    method: "GET",
    path: "/event-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_ListEventConfigurationsRequest,
    output: Schemas_ListEventConfigurationsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listFuotaTasksOperation = () =>
  ({
    name: "ListFuotaTasks",
    method: "GET",
    path: "/fuota-tasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFuotaTasksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListFuotaTasksRequest,
    output: Schemas_ListFuotaTasksResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listMulticastGroupsOperation = () =>
  ({
    name: "ListMulticastGroups",
    method: "GET",
    path: "/multicast-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMulticastGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListMulticastGroupsRequest,
    output: Schemas_ListMulticastGroupsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listMulticastGroupsByFuotaTaskOperation = () =>
  ({
    name: "ListMulticastGroupsByFuotaTask",
    method: "GET",
    path: "/fuota-tasks/:Id/multicast-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMulticastGroupsByFuotaTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      query: Schemas_ListMulticastGroupsByFuotaTaskRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListMulticastGroupsByFuotaTaskRequest,
    output: Schemas_ListMulticastGroupsByFuotaTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listNetworkAnalyzerConfigurationsOperation = () =>
  ({
    name: "ListNetworkAnalyzerConfigurations",
    method: "GET",
    path: "/network-analyzer-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNetworkAnalyzerConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListNetworkAnalyzerConfigurationsRequest,
    output: Schemas_ListNetworkAnalyzerConfigurationsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listPartnerAccountsOperation = () =>
  ({
    name: "ListPartnerAccounts",
    method: "GET",
    path: "/partner-accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPartnerAccountsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPartnerAccountsRequest,
    output: Schemas_ListPartnerAccountsResponseContent,
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listPositionConfigurationsOperation = () =>
  ({
    name: "ListPositionConfigurations",
    method: "GET",
    path: "/position-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPositionConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_ListPositionConfigurationsRequest,
    output: Schemas_ListPositionConfigurationsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listQueuedMessagesOperation = () =>
  ({
    name: "ListQueuedMessages",
    method: "GET",
    path: "/wireless-devices/:Id/data",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListQueuedMessagesRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      query: Schemas_ListQueuedMessagesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "WirelessDeviceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListQueuedMessagesRequest,
    output: Schemas_ListQueuedMessagesResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listServiceProfilesOperation = () =>
  ({
    name: "ListServiceProfiles",
    method: "GET",
    path: "/service-profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListServiceProfilesRequest,
    output: Schemas_ListServiceProfilesResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listWirelessDeviceImportTasksOperation = () =>
  ({
    name: "ListWirelessDeviceImportTasks",
    method: "GET",
    path: "/wireless_device_import_tasks",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWirelessDeviceImportTasksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListWirelessDeviceImportTasksRequest,
    output: Schemas_ListWirelessDeviceImportTasksResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listWirelessDevicesOperation = () =>
  ({
    name: "ListWirelessDevices",
    method: "GET",
    path: "/wireless-devices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWirelessDevicesRequest.mapFields(
        FxStruct_pick([
          "FuotaTaskId",
          "NextToken",
          "DeviceProfileId",
          "MaxResults",
          "MulticastGroupId",
          "DestinationName",
          "WirelessDeviceType",
          "ServiceProfileId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          FuotaTaskId: "fuotaTaskId",
          NextToken: "nextToken",
          DeviceProfileId: "deviceProfileId",
          MaxResults: "maxResults",
          MulticastGroupId: "multicastGroupId",
          DestinationName: "destinationName",
          WirelessDeviceType: "wirelessDeviceType",
          ServiceProfileId: "serviceProfileId",
        }),
      ),
    },
    input: Schemas_ListWirelessDevicesRequest,
    output: Schemas_ListWirelessDevicesResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listWirelessGatewayTaskDefinitionsOperation = () =>
  ({
    name: "ListWirelessGatewayTaskDefinitions",
    method: "GET",
    path: "/wireless-gateway-task-definitions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWirelessGatewayTaskDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TaskDefinitionType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TaskDefinitionType: "taskDefinitionType",
        }),
      ),
    },
    input: Schemas_ListWirelessGatewayTaskDefinitionsRequest,
    output: Schemas_ListWirelessGatewayTaskDefinitionsResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const listWirelessGatewaysOperation = () =>
  ({
    name: "ListWirelessGateways",
    method: "GET",
    path: "/wireless-gateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWirelessGatewaysRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListWirelessGatewaysRequest,
    output: Schemas_ListWirelessGatewaysResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const putPositionConfigurationOperation = () =>
  ({
    name: "PutPositionConfiguration",
    method: "PUT",
    path: "/position-configurations/:ResourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutPositionConfigurationRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_PutPositionConfigurationRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: Schemas_PutPositionConfigurationRequest.mapFields(
        FxStruct_pick(["Destination", "Solvers"]),
      ),
    },
    input: Schemas_PutPositionConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const putResourceLogLevelOperation = () =>
  ({
    name: "PutResourceLogLevel",
    method: "PUT",
    path: "/log-levels/:ResourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourceLogLevelRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_PutResourceLogLevelRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: Schemas_PutResourceLogLevelRequest.mapFields(
        FxStruct_pick(["LogLevel"]),
      ),
    },
    input: Schemas_PutResourceLogLevelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const resetAllResourceLogLevelsOperation = () =>
  ({
    name: "ResetAllResourceLogLevels",
    method: "DELETE",
    path: "/log-levels",
    rest: {
      status: 204,
    },
    requestFields: {},
    input: Schemas_ResetAllResourceLogLevelsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const resetResourceLogLevelOperation = () =>
  ({
    name: "ResetResourceLogLevel",
    method: "DELETE",
    path: "/log-levels/:ResourceIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_ResetResourceLogLevelRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_ResetResourceLogLevelRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_ResetResourceLogLevelRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const sendDataToMulticastGroupOperation = () =>
  ({
    name: "SendDataToMulticastGroup",
    method: "POST",
    path: "/multicast-groups/:Id/data",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_SendDataToMulticastGroupRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_SendDataToMulticastGroupRequest.mapFields(
        FxStruct_pick(["PayloadData", "WirelessMetadata"]),
      ),
    },
    input: Schemas_SendDataToMulticastGroupRequest,
    output: Schemas_SendDataToMulticastGroupResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const sendDataToWirelessDeviceOperation = () =>
  ({
    name: "SendDataToWirelessDevice",
    method: "POST",
    path: "/wireless-devices/:Id/data",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_SendDataToWirelessDeviceRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_SendDataToWirelessDeviceRequest.mapFields(
        FxStruct_pick(["PayloadData", "WirelessMetadata", "TransmitMode"]),
      ),
    },
    input: Schemas_SendDataToWirelessDeviceRequest,
    output: Schemas_SendDataToWirelessDeviceResponseContent,
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const startBulkAssociateWirelessDeviceWithMulticastGroupOperation = () =>
  ({
    name: "StartBulkAssociateWirelessDeviceWithMulticastGroup",
    method: "PATCH",
    path: "/multicast-groups/:Id/bulk",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_StartBulkAssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
          FxStruct_pick(["Id"]),
        ),
      payload:
        Schemas_StartBulkAssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
          FxStruct_pick(["QueryString", "Tags"]),
        ),
    },
    input: Schemas_StartBulkAssociateWirelessDeviceWithMulticastGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const startBulkDisassociateWirelessDeviceFromMulticastGroupOperation = () =>
  ({
    name: "StartBulkDisassociateWirelessDeviceFromMulticastGroup",
    method: "POST",
    path: "/multicast-groups/:Id/bulk",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest.mapFields(
          FxStruct_pick(["Id"]),
        ),
      payload:
        Schemas_StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest.mapFields(
          FxStruct_pick(["QueryString", "Tags"]),
        ),
    },
    input: Schemas_StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const startFuotaTaskOperation = () =>
  ({
    name: "StartFuotaTask",
    method: "PUT",
    path: "/fuota-tasks/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_StartFuotaTaskRequest.mapFields(FxStruct_pick(["Id"])),
      payload: Schemas_StartFuotaTaskRequest.mapFields(
        FxStruct_pick(["LoRaWAN"]),
      ),
    },
    input: Schemas_StartFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const startMulticastGroupSessionOperation = () =>
  ({
    name: "StartMulticastGroupSession",
    method: "PUT",
    path: "/multicast-groups/:Id/session",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_StartMulticastGroupSessionRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_StartMulticastGroupSessionRequest.mapFields(
        FxStruct_pick(["LoRaWAN"]),
      ),
    },
    input: Schemas_StartMulticastGroupSessionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const startSingleWirelessDeviceImportTaskOperation = () =>
  ({
    name: "StartSingleWirelessDeviceImportTask",
    method: "POST",
    path: "/wireless_single_device_import_task",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartSingleWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Positioning",
          "DestinationName",
          "Sidewalk",
          "Tags",
          "DeviceName",
        ]),
      ),
    },
    input: Schemas_StartSingleWirelessDeviceImportTaskRequest,
    output: Schemas_StartSingleWirelessDeviceImportTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const startWirelessDeviceImportTaskOperation = () =>
  ({
    name: "StartWirelessDeviceImportTask",
    method: "POST",
    path: "/wireless_device_import_task",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Positioning",
          "DestinationName",
          "Sidewalk",
          "Tags",
        ]),
      ),
    },
    input: Schemas_StartWirelessDeviceImportTaskRequest,
    output: Schemas_StartWirelessDeviceImportTaskResponseContent,
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
        }),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorTooManyTagsException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const testWirelessDeviceOperation = () =>
  ({
    name: "TestWirelessDevice",
    method: "POST",
    path: "/wireless-devices/:Id/test",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TestWirelessDeviceRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_TestWirelessDeviceRequest,
    output: Schemas_TestWirelessDeviceResponseContent,
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateDestinationOperation = () =>
  ({
    name: "UpdateDestination",
    method: "PATCH",
    path: "/destinations/:Name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateDestinationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_UpdateDestinationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "Expression",
          "ExpressionType",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateDestinationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateEventConfigurationByResourceTypesOperation = () =>
  ({
    name: "UpdateEventConfigurationByResourceTypes",
    method: "PATCH",
    path: "/event-configurations-resource-types",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateEventConfigurationByResourceTypesRequest.mapFields(
        FxStruct_pick([
          "Proximity",
          "MessageDeliveryStatus",
          "Join",
          "ConnectionStatus",
          "DeviceRegistrationState",
        ]),
      ),
    },
    input: Schemas_UpdateEventConfigurationByResourceTypesRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateFuotaTaskOperation = () =>
  ({
    name: "UpdateFuotaTask",
    method: "PATCH",
    path: "/fuota-tasks/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateFuotaTaskRequest.mapFields(FxStruct_pick(["Id"])),
      payload: Schemas_UpdateFuotaTaskRequest.mapFields(
        FxStruct_pick([
          "FragmentSizeBytes",
          "FirmwareUpdateImage",
          "Description",
          "LoRaWAN",
          "FirmwareUpdateRole",
          "Descriptor",
          "FragmentIntervalMS",
          "RedundancyPercent",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateFuotaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateLogLevelsByResourceTypesOperation = () =>
  ({
    name: "UpdateLogLevelsByResourceTypes",
    method: "POST",
    path: "/log-levels",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateLogLevelsByResourceTypesRequest.mapFields(
        FxStruct_pick([
          "WirelessGatewayLogOptions",
          "FuotaTaskLogOptions",
          "WirelessDeviceLogOptions",
          "DefaultLogLevel",
        ]),
      ),
    },
    input: Schemas_UpdateLogLevelsByResourceTypesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateMetricConfigurationOperation = () =>
  ({
    name: "UpdateMetricConfiguration",
    method: "PUT",
    path: "/metric-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateMetricConfigurationRequest.mapFields(
        FxStruct_pick(["SummaryMetric"]),
      ),
    },
    input: Schemas_UpdateMetricConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateMulticastGroupOperation = () =>
  ({
    name: "UpdateMulticastGroup",
    method: "PATCH",
    path: "/multicast-groups/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateMulticastGroupRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateMulticastGroupRequest.mapFields(
        FxStruct_pick(["Description", "LoRaWAN", "Name"]),
      ),
    },
    input: Schemas_UpdateMulticastGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateNetworkAnalyzerConfigurationOperation = () =>
  ({
    name: "UpdateNetworkAnalyzerConfiguration",
    method: "PATCH",
    path: "/network-analyzer-configurations/:ConfigurationName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateNetworkAnalyzerConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationName"]),
      ),
      payload: Schemas_UpdateNetworkAnalyzerConfigurationRequest.mapFields(
        FxStruct_pick([
          "WirelessDevicesToAdd",
          "Description",
          "WirelessGatewaysToRemove",
          "TraceContent",
          "WirelessDevicesToRemove",
          "MulticastGroupsToRemove",
          "WirelessGatewaysToAdd",
          "MulticastGroupsToAdd",
        ]),
      ),
    },
    input: Schemas_UpdateNetworkAnalyzerConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updatePartnerAccountOperation = () =>
  ({
    name: "UpdatePartnerAccount",
    method: "PATCH",
    path: "/partner-accounts/:PartnerAccountId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdatePartnerAccountRequest.mapFields(
        FxStruct_pick(["PartnerAccountId"]),
      ),
      query: Schemas_UpdatePartnerAccountRequest.mapFields(
        FxStruct_pick(["PartnerType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PartnerType: "partnerType",
        }),
      ),
      payload: Schemas_UpdatePartnerAccountRequest.mapFields(
        FxStruct_pick(["Sidewalk"]),
      ),
    },
    input: Schemas_UpdatePartnerAccountRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updatePositionOperation = () =>
  ({
    name: "UpdatePosition",
    method: "PATCH",
    path: "/positions/:ResourceIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdatePositionRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_UpdatePositionRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: Schemas_UpdatePositionRequest.mapFields(
        FxStruct_pick(["Position"]),
      ),
    },
    input: Schemas_UpdatePositionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateResourceEventConfigurationOperation = () =>
  ({
    name: "UpdateResourceEventConfiguration",
    method: "PATCH",
    path: "/event-configurations/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateResourceEventConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_UpdateResourceEventConfigurationRequest.mapFields(
        FxStruct_pick(["PartnerType", "IdentifierType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PartnerType: "partnerType",
          IdentifierType: "identifierType",
        }),
      ),
      payload: Schemas_UpdateResourceEventConfigurationRequest.mapFields(
        FxStruct_pick([
          "Proximity",
          "MessageDeliveryStatus",
          "Join",
          "ConnectionStatus",
          "DeviceRegistrationState",
        ]),
      ),
    },
    input: Schemas_UpdateResourceEventConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateResourcePositionOperation = () =>
  ({
    name: "UpdateResourcePosition",
    method: "PATCH",
    path: "/resource-positions/:ResourceIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateResourcePositionRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier"]),
      ),
      query: Schemas_UpdateResourcePositionRequest.mapFields(
        FxStruct_pick(["ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_UpdateResourcePositionRequest,
        (value) => value.GeoJsonPayload,
        "application/octet-stream",
      ),
    },
    input: Schemas_UpdateResourcePositionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateWirelessDeviceOperation = () =>
  ({
    name: "UpdateWirelessDevice",
    method: "PATCH",
    path: "/wireless-devices/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateWirelessDeviceRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateWirelessDeviceRequest.mapFields(
        FxStruct_pick([
          "Positioning",
          "Description",
          "LoRaWAN",
          "DestinationName",
          "Sidewalk",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateWirelessDeviceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateWirelessDeviceImportTaskOperation = () =>
  ({
    name: "UpdateWirelessDeviceImportTask",
    method: "PATCH",
    path: "/wireless_device_import_task/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateWirelessDeviceImportTaskRequest.mapFields(
        FxStruct_pick(["Sidewalk"]),
      ),
    },
    input: Schemas_UpdateWirelessDeviceImportTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorConflictException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

const updateWirelessGatewayOperation = () =>
  ({
    name: "UpdateWirelessGateway",
    method: "PATCH",
    path: "/wireless-gateways/:Id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateWirelessGatewayRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateWirelessGatewayRequest.mapFields(
        FxStruct_pick([
          "Description",
          "NetIdFilters",
          "MaxEirp",
          "JoinEuiFilters",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateWirelessGatewayRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTWirelessErrorAccessDeniedException,
      ioTWirelessErrorInternalServerException,
      ioTWirelessErrorResourceNotFoundException,
      ioTWirelessErrorThrottlingException,
      ioTWirelessErrorValidationException,
    ],
  }) as const;

/** Associates a partner account with your AWS account. */
export const makeAssociateAwsAccountWithPartnerAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateAwsAccountWithPartnerAccountOperation(),
    ),
  );

/** Associate a multicast group with a FUOTA task. Success means AWS accepted the request. */
export const makeAssociateMulticastGroupWithFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateMulticastGroupWithFuotaTaskOperation(),
    ),
  );

/** Associate a wireless device with a FUOTA task. Success means AWS accepted the request. */
export const makeAssociateWirelessDeviceWithFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessDeviceWithFuotaTaskOperation(),
    ),
  );

/** Associates a wireless device with a multicast group. Success means AWS accepted the request. */
export const makeAssociateWirelessDeviceWithMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessDeviceWithMulticastGroupOperation(),
    ),
  );

/** Associates a wireless device with a thing. Success means AWS accepted the request. */
export const makeAssociateWirelessDeviceWithThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessDeviceWithThingOperation(),
    ),
  );

/** Associates a wireless gateway with a certificate. */
export const makeAssociateWirelessGatewayWithCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessGatewayWithCertificateOperation(),
    ),
  );

/** Associates a wireless gateway with a thing. Success means AWS accepted the request. */
export const makeAssociateWirelessGatewayWithThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessGatewayWithThingOperation(),
    ),
  );

/** Cancels an existing multicast group session. Success means AWS accepted the request. */
export const makeCancelMulticastGroupSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      cancelMulticastGroupSessionOperation(),
    ),
  );

/** Creates a new destination that maps a device message to an AWS IoT rule. */
export const makeCreateDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createDestinationOperation()),
  );

/** Creates a new device profile. */
export const makeCreateDeviceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createDeviceProfileOperation()),
  );

/** Creates a FUOTA task. */
export const makeCreateFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createFuotaTaskOperation()),
  );

/** Creates a multicast group. */
export const makeCreateMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createMulticastGroupOperation()),
  );

/** Creates a new network analyzer configuration. */
export const makeCreateNetworkAnalyzerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      createNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Creates a new service profile. */
export const makeCreateServiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createServiceProfileOperation()),
  );

/** Provisions a wireless device. */
export const makeCreateWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createWirelessDeviceOperation()),
  );

/** Provisions a wireless gateway. */
export const makeCreateWirelessGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createWirelessGatewayOperation()),
  );

/** Creates a task for a wireless gateway. */
export const makeCreateWirelessGatewayTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createWirelessGatewayTaskOperation()),
  );

/** Creates a gateway task definition. */
export const makeCreateWirelessGatewayTaskDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      createWirelessGatewayTaskDefinitionOperation(),
    ),
  );

/** Deletes a destination. Success means AWS accepted the request. */
export const makeDeleteDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteDestinationOperation()),
  );

/** Deletes a device profile. Success means AWS accepted the request. */
export const makeDeleteDeviceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteDeviceProfileOperation()),
  );

/** Deletes a FUOTA task. Success means AWS accepted the request. */
export const makeDeleteFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteFuotaTaskOperation()),
  );

/** Deletes a multicast group if it is not in use by a FUOTA task. Success means AWS accepted the request. */
export const makeDeleteMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteMulticastGroupOperation()),
  );

/** Deletes a network analyzer configuration. Success means AWS accepted the request. */
export const makeDeleteNetworkAnalyzerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      deleteNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Remove queued messages from the downlink queue. Success means AWS accepted the request. */
export const makeDeleteQueuedMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteQueuedMessagesOperation()),
  );

/** Deletes a service profile. Success means AWS accepted the request. */
export const makeDeleteServiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteServiceProfileOperation()),
  );

/** Deletes a wireless device. Success means AWS accepted the request. */
export const makeDeleteWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteWirelessDeviceOperation()),
  );

/** Delete an import task. Success means AWS accepted the request. */
export const makeDeleteWirelessDeviceImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      deleteWirelessDeviceImportTaskOperation(),
    ),
  );

/** Deletes a wireless gateway. Success means AWS accepted the request. */
export const makeDeleteWirelessGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteWirelessGatewayOperation()),
  );

/** Deletes a wireless gateway task. Success means AWS accepted the request. */
export const makeDeleteWirelessGatewayTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteWirelessGatewayTaskOperation()),
  );

/** Deletes a wireless gateway task definition. Deleting this task definition does not affect tasks that are currently in progress. Success means AWS accepted the request. */
export const makeDeleteWirelessGatewayTaskDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      deleteWirelessGatewayTaskDefinitionOperation(),
    ),
  );

/** Deregister a wireless device from AWS IoT Wireless. Success means AWS accepted the request. */
export const makeDeregisterWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deregisterWirelessDeviceOperation()),
  );

/** Disassociates your AWS account from a partner account. If PartnerAccountId and PartnerType are null, disassociates your AWS account from all partner accounts. Success means AWS accepted the request. */
export const makeDisassociateAwsAccountFromPartnerAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateAwsAccountFromPartnerAccountOperation(),
    ),
  );

/** Disassociates a multicast group from a FUOTA task. Success means AWS accepted the request. */
export const makeDisassociateMulticastGroupFromFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateMulticastGroupFromFuotaTaskOperation(),
    ),
  );

/** Disassociates a wireless device from a FUOTA task. Success means AWS accepted the request. */
export const makeDisassociateWirelessDeviceFromFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessDeviceFromFuotaTaskOperation(),
    ),
  );

/** Disassociates a wireless device from a multicast group. Success means AWS accepted the request. */
export const makeDisassociateWirelessDeviceFromMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessDeviceFromMulticastGroupOperation(),
    ),
  );

/** Disassociates a wireless device from its currently associated thing. Success means AWS accepted the request. */
export const makeDisassociateWirelessDeviceFromThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessDeviceFromThingOperation(),
    ),
  );

/** Disassociates a wireless gateway from its currently associated certificate. Success means AWS accepted the request. */
export const makeDisassociateWirelessGatewayFromCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessGatewayFromCertificateOperation(),
    ),
  );

/** Disassociates a wireless gateway from its currently associated thing. Success means AWS accepted the request. */
export const makeDisassociateWirelessGatewayFromThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessGatewayFromThingOperation(),
    ),
  );

/** Gets information about a destination. */
export const makeGetDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getDestinationOperation()),
  );

/** Gets information about a device profile. */
export const makeGetDeviceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getDeviceProfileOperation()),
  );

/** Get the event configuration based on resource types. */
export const makeGetEventConfigurationByResourceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getEventConfigurationByResourceTypesOperation(),
    ),
  );

/** Gets information about a FUOTA task. */
export const makeGetFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getFuotaTaskOperation()),
  );

/** Returns current default log levels or log levels by resource types. Based on the resource type, log levels can be returned for wireless device, wireless gateway, or FUOTA task log options. */
export const makeGetLogLevelsByResourceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getLogLevelsByResourceTypesOperation(),
    ),
  );

/** Get the metric configuration status for this AWS account. */
export const makeGetMetricConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMetricConfigurationOperation()),
  );

/** Get the summary metrics for this AWS account. */
export const makeGetMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMetricsOperation()),
  );

/** Gets information about a multicast group. */
export const makeGetMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMulticastGroupOperation()),
  );

/** Gets information about a multicast group session. */
export const makeGetMulticastGroupSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMulticastGroupSessionOperation()),
  );

/** Get network analyzer configuration. */
export const makeGetNetworkAnalyzerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Gets information about a partner account. If PartnerAccountId and PartnerType are null, returns all partner accounts. */
export const makeGetPartnerAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPartnerAccountOperation()),
  );

/** Get the position information for a given resource. */
export const makeGetPosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPositionOperation()),
  );

/** Get position configuration for a given resource. */
export const makeGetPositionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPositionConfigurationOperation()),
  );

/** Get estimated position information as a payload in GeoJSON format. The payload measurement data is resolved using solvers that are provided by third-party vendors. */
export const makeGetPositionEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPositionEstimateOperation()),
  );

/** Get the event configuration for a particular resource identifier. */
export const makeGetResourceEventConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getResourceEventConfigurationOperation(),
    ),
  );

/** Fetches the log-level override, if any, for a given resource ID and resource type.. */
export const makeGetResourceLogLevel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getResourceLogLevelOperation()),
  );

/** Get the position information for a given wireless device or a wireless gateway resource. The position information uses the World Geodetic System (WGS84). */
export const makeGetResourcePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getResourcePositionOperation()),
  );

/** Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections. */
export const makeGetServiceEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getServiceEndpointOperation()),
  );

/** Gets information about a service profile. */
export const makeGetServiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getServiceProfileOperation()),
  );

/** Gets information about a wireless device. */
export const makeGetWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getWirelessDeviceOperation()),
  );

/** Get information about an import task and count of device onboarding summary information for the import task. */
export const makeGetWirelessDeviceImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessDeviceImportTaskOperation(),
    ),
  );

/** Gets operating information about a wireless device. */
export const makeGetWirelessDeviceStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessDeviceStatisticsOperation(),
    ),
  );

/** Gets information about a wireless gateway. */
export const makeGetWirelessGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getWirelessGatewayOperation()),
  );

/** Gets the ID of the certificate that is currently associated with a wireless gateway. */
export const makeGetWirelessGatewayCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayCertificateOperation(),
    ),
  );

/** Gets the firmware version and other information about a wireless gateway. */
export const makeGetWirelessGatewayFirmwareInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayFirmwareInformationOperation(),
    ),
  );

/** Gets operating information about a wireless gateway. */
export const makeGetWirelessGatewayStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayStatisticsOperation(),
    ),
  );

/** Gets information about a wireless gateway task. */
export const makeGetWirelessGatewayTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getWirelessGatewayTaskOperation()),
  );

/** Gets information about a wireless gateway task definition. */
export const makeGetWirelessGatewayTaskDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayTaskDefinitionOperation(),
    ),
  );

/** Lists the destinations registered to your AWS account. This call returns one page. Use listDestinationsPages to read subsequent pages. */
export const makeListDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listDestinationsOperation()),
  );

/** Lists the device profiles registered to your AWS account. This call returns one page. Use listDeviceProfilesPages to read subsequent pages. */
export const makeListDeviceProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listDeviceProfilesOperation()),
  );

/** List the Sidewalk devices in an import task and their onboarding status. */
export const makeListDevicesForWirelessDeviceImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listDevicesForWirelessDeviceImportTaskOperation(),
    ),
  );

/** List event configurations where at least one event topic has been enabled. */
export const makeListEventConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listEventConfigurationsOperation()),
  );

/** Lists the FUOTA tasks registered to your AWS account. This call returns one page. Use listFuotaTasksPages to read subsequent pages. */
export const makeListFuotaTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listFuotaTasksOperation()),
  );

/** Lists the multicast groups registered to your AWS account. This call returns one page. Use listMulticastGroupsPages to read subsequent pages. */
export const makeListMulticastGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listMulticastGroupsOperation()),
  );

/** List all multicast groups associated with a FUOTA task. This call returns one page. Use listMulticastGroupsByFuotaTaskPages to read subsequent pages. */
export const makeListMulticastGroupsByFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listMulticastGroupsByFuotaTaskOperation(),
    ),
  );

/** Lists the network analyzer configurations. This call returns one page. Use listNetworkAnalyzerConfigurationsPages to read subsequent pages. */
export const makeListNetworkAnalyzerConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listNetworkAnalyzerConfigurationsOperation(),
    ),
  );

/** Lists the partner accounts associated with your AWS account. */
export const makeListPartnerAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listPartnerAccountsOperation()),
  );

/** List position configurations for a given resource, such as positioning solvers. This call returns one page. Use listPositionConfigurationsPages to read subsequent pages. */
export const makeListPositionConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listPositionConfigurationsOperation(),
    ),
  );

/** List queued messages in the downlink queue. This call returns one page. Use listQueuedMessagesPages to read subsequent pages. */
export const makeListQueuedMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listQueuedMessagesOperation()),
  );

/** Lists the service profiles registered to your AWS account. This call returns one page. Use listServiceProfilesPages to read subsequent pages. */
export const makeListServiceProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listServiceProfilesOperation()),
  );

/** Lists the tags (metadata) you have assigned to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listTagsForResourceOperation()),
  );

/** List of import tasks and summary information of onboarding status of devices in each import task. */
export const makeListWirelessDeviceImportTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listWirelessDeviceImportTasksOperation(),
    ),
  );

/** Lists the wireless devices registered to your AWS account. This call returns one page. Use listWirelessDevicesPages to read subsequent pages. */
export const makeListWirelessDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listWirelessDevicesOperation()),
  );

/** List the wireless gateway tasks definitions registered to your AWS account. */
export const makeListWirelessGatewayTaskDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listWirelessGatewayTaskDefinitionsOperation(),
    ),
  );

/** Lists the wireless gateways registered to your AWS account. This call returns one page. Use listWirelessGatewaysPages to read subsequent pages. */
export const makeListWirelessGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listWirelessGatewaysOperation()),
  );

/** Put position configuration for a given resource. Success means AWS accepted the request. */
export const makePutPositionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(putPositionConfigurationOperation()),
  );

/** Sets the log-level override for a resource ID and resource type. A limit of 200 log level override can be set per account. Success means AWS accepted the request. */
export const makePutResourceLogLevel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(putResourceLogLevelOperation()),
  );

/** Removes the log-level overrides for all resources; wireless devices, wireless gateways, and FUOTA tasks. Success means AWS accepted the request. */
export const makeResetAllResourceLogLevels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(resetAllResourceLogLevelsOperation()),
  );

/** Removes the log-level override, if any, for a specific resource ID and resource type. It can be used for a wireless device, a wireless gateway, or a FUOTA task. Success means AWS accepted the request. */
export const makeResetResourceLogLevel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(resetResourceLogLevelOperation()),
  );

/** Sends the specified data to a multicast group. */
export const makeSendDataToMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(sendDataToMulticastGroupOperation()),
  );

/** Sends a decrypted application data frame to a device. */
export const makeSendDataToWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(sendDataToWirelessDeviceOperation()),
  );

/** Starts a bulk association of all qualifying wireless devices with a multicast group. Success means AWS accepted the request. */
export const makeStartBulkAssociateWirelessDeviceWithMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startBulkAssociateWirelessDeviceWithMulticastGroupOperation(),
    ),
  );

/** Starts a bulk disassociatin of all qualifying wireless devices from a multicast group. Success means AWS accepted the request. */
export const makeStartBulkDisassociateWirelessDeviceFromMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startBulkDisassociateWirelessDeviceFromMulticastGroupOperation(),
    ),
  );

/** Starts a FUOTA task. Success means AWS accepted the request. */
export const makeStartFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(startFuotaTaskOperation()),
  );

/** Starts a multicast group session. Success means AWS accepted the request. */
export const makeStartMulticastGroupSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startMulticastGroupSessionOperation(),
    ),
  );

/** Start import task for a single wireless device. */
export const makeStartSingleWirelessDeviceImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startSingleWirelessDeviceImportTaskOperation(),
    ),
  );

/** Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file. */
export const makeStartWirelessDeviceImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startWirelessDeviceImportTaskOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(tagResourceOperation()),
  );

/** Simulates a provisioned device by sending an uplink data payload of Hello. */
export const makeTestWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(testWirelessDeviceOperation()),
  );

/** Removes one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(untagResourceOperation()),
  );

/** Updates properties of a destination. Success means AWS accepted the request. */
export const makeUpdateDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateDestinationOperation()),
  );

/** Update the event configuration based on resource types. Success means AWS accepted the request. */
export const makeUpdateEventConfigurationByResourceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateEventConfigurationByResourceTypesOperation(),
    ),
  );

/** Updates properties of a FUOTA task. Success means AWS accepted the request. */
export const makeUpdateFuotaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateFuotaTaskOperation()),
  );

/** Set default log level, or log levels by resource types. This can be for wireless device, wireless gateway, or FUOTA task log options, and is used to control the log messages that'll be displayed in CloudWatch. Success means AWS accepted the request. */
export const makeUpdateLogLevelsByResourceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateLogLevelsByResourceTypesOperation(),
    ),
  );

/** Update the summary metric configuration. Success means AWS accepted the request. */
export const makeUpdateMetricConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateMetricConfigurationOperation()),
  );

/** Updates properties of a multicast group session. Success means AWS accepted the request. */
export const makeUpdateMulticastGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateMulticastGroupOperation()),
  );

/** Update network analyzer configuration. Success means AWS accepted the request. */
export const makeUpdateNetworkAnalyzerConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Updates properties of a partner account. Success means AWS accepted the request. */
export const makeUpdatePartnerAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updatePartnerAccountOperation()),
  );

/** Update the position information of a resource. Success means AWS accepted the request. */
export const makeUpdatePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updatePositionOperation()),
  );

/** Update the event configuration for a particular resource identifier. Success means AWS accepted the request. */
export const makeUpdateResourceEventConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateResourceEventConfigurationOperation(),
    ),
  );

/** Update the position information of a given wireless device or a wireless gateway resource. The position coordinates are based on the World Geodetic System (WGS84). Success means AWS accepted the request. */
export const makeUpdateResourcePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateResourcePositionOperation()),
  );

/** Updates properties of a wireless device. Success means AWS accepted the request. */
export const makeUpdateWirelessDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateWirelessDeviceOperation()),
  );

/** Update an import task to add more devices to the task. Success means AWS accepted the request. */
export const makeUpdateWirelessDeviceImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateWirelessDeviceImportTaskOperation(),
    ),
  );

/** Updates properties of a wireless gateway. Success means AWS accepted the request. */
export const makeUpdateWirelessGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateWirelessGatewayOperation()),
  );

/** The makeIoTWirelessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTWirelessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTWirelessService);
    const bindOperationPages = aws.bindOperationPages(ioTWirelessService);
    const listDestinationsOperationDefinition = listDestinationsOperation();
    const listDeviceProfilesOperationDefinition = listDeviceProfilesOperation();
    const listFuotaTasksOperationDefinition = listFuotaTasksOperation();
    const listMulticastGroupsOperationDefinition =
      listMulticastGroupsOperation();
    const listMulticastGroupsByFuotaTaskOperationDefinition =
      listMulticastGroupsByFuotaTaskOperation();
    const listNetworkAnalyzerConfigurationsOperationDefinition =
      listNetworkAnalyzerConfigurationsOperation();
    const listPositionConfigurationsOperationDefinition =
      listPositionConfigurationsOperation();
    const listQueuedMessagesOperationDefinition = listQueuedMessagesOperation();
    const listServiceProfilesOperationDefinition =
      listServiceProfilesOperation();
    const listWirelessDevicesOperationDefinition =
      listWirelessDevicesOperation();
    const listWirelessGatewaysOperationDefinition =
      listWirelessGatewaysOperation();
    return {
      /** Associates a partner account with your AWS account. */
      associateAwsAccountWithPartnerAccount: bindOperation(
        associateAwsAccountWithPartnerAccountOperation(),
      ),
      /** Associate a multicast group with a FUOTA task. Success means AWS accepted the request. */
      associateMulticastGroupWithFuotaTask: bindOperation(
        associateMulticastGroupWithFuotaTaskOperation(),
      ),
      /** Associate a wireless device with a FUOTA task. Success means AWS accepted the request. */
      associateWirelessDeviceWithFuotaTask: bindOperation(
        associateWirelessDeviceWithFuotaTaskOperation(),
      ),
      /** Associates a wireless device with a multicast group. Success means AWS accepted the request. */
      associateWirelessDeviceWithMulticastGroup: bindOperation(
        associateWirelessDeviceWithMulticastGroupOperation(),
      ),
      /** Associates a wireless device with a thing. Success means AWS accepted the request. */
      associateWirelessDeviceWithThing: bindOperation(
        associateWirelessDeviceWithThingOperation(),
      ),
      /** Associates a wireless gateway with a certificate. */
      associateWirelessGatewayWithCertificate: bindOperation(
        associateWirelessGatewayWithCertificateOperation(),
      ),
      /** Associates a wireless gateway with a thing. Success means AWS accepted the request. */
      associateWirelessGatewayWithThing: bindOperation(
        associateWirelessGatewayWithThingOperation(),
      ),
      /** Cancels an existing multicast group session. Success means AWS accepted the request. */
      cancelMulticastGroupSession: bindOperation(
        cancelMulticastGroupSessionOperation(),
      ),
      /** Creates a new destination that maps a device message to an AWS IoT rule. */
      createDestination: bindOperation(createDestinationOperation()),
      /** Creates a new device profile. */
      createDeviceProfile: bindOperation(createDeviceProfileOperation()),
      /** Creates a FUOTA task. */
      createFuotaTask: bindOperation(createFuotaTaskOperation()),
      /** Creates a multicast group. */
      createMulticastGroup: bindOperation(createMulticastGroupOperation()),
      /** Creates a new network analyzer configuration. */
      createNetworkAnalyzerConfiguration: bindOperation(
        createNetworkAnalyzerConfigurationOperation(),
      ),
      /** Creates a new service profile. */
      createServiceProfile: bindOperation(createServiceProfileOperation()),
      /** Provisions a wireless device. */
      createWirelessDevice: bindOperation(createWirelessDeviceOperation()),
      /** Provisions a wireless gateway. */
      createWirelessGateway: bindOperation(createWirelessGatewayOperation()),
      /** Creates a task for a wireless gateway. */
      createWirelessGatewayTask: bindOperation(
        createWirelessGatewayTaskOperation(),
      ),
      /** Creates a gateway task definition. */
      createWirelessGatewayTaskDefinition: bindOperation(
        createWirelessGatewayTaskDefinitionOperation(),
      ),
      /** Deletes a destination. Success means AWS accepted the request. */
      deleteDestination: bindOperation(deleteDestinationOperation()),
      /** Deletes a device profile. Success means AWS accepted the request. */
      deleteDeviceProfile: bindOperation(deleteDeviceProfileOperation()),
      /** Deletes a FUOTA task. Success means AWS accepted the request. */
      deleteFuotaTask: bindOperation(deleteFuotaTaskOperation()),
      /** Deletes a multicast group if it is not in use by a FUOTA task. Success means AWS accepted the request. */
      deleteMulticastGroup: bindOperation(deleteMulticastGroupOperation()),
      /** Deletes a network analyzer configuration. Success means AWS accepted the request. */
      deleteNetworkAnalyzerConfiguration: bindOperation(
        deleteNetworkAnalyzerConfigurationOperation(),
      ),
      /** Remove queued messages from the downlink queue. Success means AWS accepted the request. */
      deleteQueuedMessages: bindOperation(deleteQueuedMessagesOperation()),
      /** Deletes a service profile. Success means AWS accepted the request. */
      deleteServiceProfile: bindOperation(deleteServiceProfileOperation()),
      /** Deletes a wireless device. Success means AWS accepted the request. */
      deleteWirelessDevice: bindOperation(deleteWirelessDeviceOperation()),
      /** Delete an import task. Success means AWS accepted the request. */
      deleteWirelessDeviceImportTask: bindOperation(
        deleteWirelessDeviceImportTaskOperation(),
      ),
      /** Deletes a wireless gateway. Success means AWS accepted the request. */
      deleteWirelessGateway: bindOperation(deleteWirelessGatewayOperation()),
      /** Deletes a wireless gateway task. Success means AWS accepted the request. */
      deleteWirelessGatewayTask: bindOperation(
        deleteWirelessGatewayTaskOperation(),
      ),
      /** Deletes a wireless gateway task definition. Deleting this task definition does not affect tasks that are currently in progress. Success means AWS accepted the request. */
      deleteWirelessGatewayTaskDefinition: bindOperation(
        deleteWirelessGatewayTaskDefinitionOperation(),
      ),
      /** Deregister a wireless device from AWS IoT Wireless. Success means AWS accepted the request. */
      deregisterWirelessDevice: bindOperation(
        deregisterWirelessDeviceOperation(),
      ),
      /** Disassociates your AWS account from a partner account. If PartnerAccountId and PartnerType are null, disassociates your AWS account from all partner accounts. Success means AWS accepted the request. */
      disassociateAwsAccountFromPartnerAccount: bindOperation(
        disassociateAwsAccountFromPartnerAccountOperation(),
      ),
      /** Disassociates a multicast group from a FUOTA task. Success means AWS accepted the request. */
      disassociateMulticastGroupFromFuotaTask: bindOperation(
        disassociateMulticastGroupFromFuotaTaskOperation(),
      ),
      /** Disassociates a wireless device from a FUOTA task. Success means AWS accepted the request. */
      disassociateWirelessDeviceFromFuotaTask: bindOperation(
        disassociateWirelessDeviceFromFuotaTaskOperation(),
      ),
      /** Disassociates a wireless device from a multicast group. Success means AWS accepted the request. */
      disassociateWirelessDeviceFromMulticastGroup: bindOperation(
        disassociateWirelessDeviceFromMulticastGroupOperation(),
      ),
      /** Disassociates a wireless device from its currently associated thing. Success means AWS accepted the request. */
      disassociateWirelessDeviceFromThing: bindOperation(
        disassociateWirelessDeviceFromThingOperation(),
      ),
      /** Disassociates a wireless gateway from its currently associated certificate. Success means AWS accepted the request. */
      disassociateWirelessGatewayFromCertificate: bindOperation(
        disassociateWirelessGatewayFromCertificateOperation(),
      ),
      /** Disassociates a wireless gateway from its currently associated thing. Success means AWS accepted the request. */
      disassociateWirelessGatewayFromThing: bindOperation(
        disassociateWirelessGatewayFromThingOperation(),
      ),
      /** Gets information about a destination. */
      getDestination: bindOperation(getDestinationOperation()),
      /** Gets information about a device profile. */
      getDeviceProfile: bindOperation(getDeviceProfileOperation()),
      /** Get the event configuration based on resource types. */
      getEventConfigurationByResourceTypes: bindOperation(
        getEventConfigurationByResourceTypesOperation(),
      ),
      /** Gets information about a FUOTA task. */
      getFuotaTask: bindOperation(getFuotaTaskOperation()),
      /** Returns current default log levels or log levels by resource types. Based on the resource type, log levels can be returned for wireless device, wireless gateway, or FUOTA task log options. */
      getLogLevelsByResourceTypes: bindOperation(
        getLogLevelsByResourceTypesOperation(),
      ),
      /** Get the metric configuration status for this AWS account. */
      getMetricConfiguration: bindOperation(getMetricConfigurationOperation()),
      /** Get the summary metrics for this AWS account. */
      getMetrics: bindOperation(getMetricsOperation()),
      /** Gets information about a multicast group. */
      getMulticastGroup: bindOperation(getMulticastGroupOperation()),
      /** Gets information about a multicast group session. */
      getMulticastGroupSession: bindOperation(
        getMulticastGroupSessionOperation(),
      ),
      /** Get network analyzer configuration. */
      getNetworkAnalyzerConfiguration: bindOperation(
        getNetworkAnalyzerConfigurationOperation(),
      ),
      /** Gets information about a partner account. If PartnerAccountId and PartnerType are null, returns all partner accounts. */
      getPartnerAccount: bindOperation(getPartnerAccountOperation()),
      /** Get the position information for a given resource. */
      getPosition: bindOperation(getPositionOperation()),
      /** Get position configuration for a given resource. */
      getPositionConfiguration: bindOperation(
        getPositionConfigurationOperation(),
      ),
      /** Get estimated position information as a payload in GeoJSON format. The payload measurement data is resolved using solvers that are provided by third-party vendors. */
      getPositionEstimate: bindOperation(getPositionEstimateOperation()),
      /** Get the event configuration for a particular resource identifier. */
      getResourceEventConfiguration: bindOperation(
        getResourceEventConfigurationOperation(),
      ),
      /** Fetches the log-level override, if any, for a given resource ID and resource type.. */
      getResourceLogLevel: bindOperation(getResourceLogLevelOperation()),
      /** Get the position information for a given wireless device or a wireless gateway resource. The position information uses the World Geodetic System (WGS84). */
      getResourcePosition: bindOperation(getResourcePositionOperation()),
      /** Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections. */
      getServiceEndpoint: bindOperation(getServiceEndpointOperation()),
      /** Gets information about a service profile. */
      getServiceProfile: bindOperation(getServiceProfileOperation()),
      /** Gets information about a wireless device. */
      getWirelessDevice: bindOperation(getWirelessDeviceOperation()),
      /** Get information about an import task and count of device onboarding summary information for the import task. */
      getWirelessDeviceImportTask: bindOperation(
        getWirelessDeviceImportTaskOperation(),
      ),
      /** Gets operating information about a wireless device. */
      getWirelessDeviceStatistics: bindOperation(
        getWirelessDeviceStatisticsOperation(),
      ),
      /** Gets information about a wireless gateway. */
      getWirelessGateway: bindOperation(getWirelessGatewayOperation()),
      /** Gets the ID of the certificate that is currently associated with a wireless gateway. */
      getWirelessGatewayCertificate: bindOperation(
        getWirelessGatewayCertificateOperation(),
      ),
      /** Gets the firmware version and other information about a wireless gateway. */
      getWirelessGatewayFirmwareInformation: bindOperation(
        getWirelessGatewayFirmwareInformationOperation(),
      ),
      /** Gets operating information about a wireless gateway. */
      getWirelessGatewayStatistics: bindOperation(
        getWirelessGatewayStatisticsOperation(),
      ),
      /** Gets information about a wireless gateway task. */
      getWirelessGatewayTask: bindOperation(getWirelessGatewayTaskOperation()),
      /** Gets information about a wireless gateway task definition. */
      getWirelessGatewayTaskDefinition: bindOperation(
        getWirelessGatewayTaskDefinitionOperation(),
      ),
      /** Lists the destinations registered to your AWS account. This call returns one page. Use listDestinationsPages to read subsequent pages. */
      listDestinations: bindOperation(listDestinationsOperationDefinition),
      /** Lists the device profiles registered to your AWS account. This call returns one page. Use listDeviceProfilesPages to read subsequent pages. */
      listDeviceProfiles: bindOperation(listDeviceProfilesOperationDefinition),
      /** List the Sidewalk devices in an import task and their onboarding status. */
      listDevicesForWirelessDeviceImportTask: bindOperation(
        listDevicesForWirelessDeviceImportTaskOperation(),
      ),
      /** List event configurations where at least one event topic has been enabled. */
      listEventConfigurations: bindOperation(
        listEventConfigurationsOperation(),
      ),
      /** Lists the FUOTA tasks registered to your AWS account. This call returns one page. Use listFuotaTasksPages to read subsequent pages. */
      listFuotaTasks: bindOperation(listFuotaTasksOperationDefinition),
      /** Lists the multicast groups registered to your AWS account. This call returns one page. Use listMulticastGroupsPages to read subsequent pages. */
      listMulticastGroups: bindOperation(
        listMulticastGroupsOperationDefinition,
      ),
      /** List all multicast groups associated with a FUOTA task. This call returns one page. Use listMulticastGroupsByFuotaTaskPages to read subsequent pages. */
      listMulticastGroupsByFuotaTask: bindOperation(
        listMulticastGroupsByFuotaTaskOperationDefinition,
      ),
      /** Lists the network analyzer configurations. This call returns one page. Use listNetworkAnalyzerConfigurationsPages to read subsequent pages. */
      listNetworkAnalyzerConfigurations: bindOperation(
        listNetworkAnalyzerConfigurationsOperationDefinition,
      ),
      /** Lists the partner accounts associated with your AWS account. */
      listPartnerAccounts: bindOperation(listPartnerAccountsOperation()),
      /** List position configurations for a given resource, such as positioning solvers. This call returns one page. Use listPositionConfigurationsPages to read subsequent pages. */
      listPositionConfigurations: bindOperation(
        listPositionConfigurationsOperationDefinition,
      ),
      /** List queued messages in the downlink queue. This call returns one page. Use listQueuedMessagesPages to read subsequent pages. */
      listQueuedMessages: bindOperation(listQueuedMessagesOperationDefinition),
      /** Lists the service profiles registered to your AWS account. This call returns one page. Use listServiceProfilesPages to read subsequent pages. */
      listServiceProfiles: bindOperation(
        listServiceProfilesOperationDefinition,
      ),
      /** Lists the tags (metadata) you have assigned to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List of import tasks and summary information of onboarding status of devices in each import task. */
      listWirelessDeviceImportTasks: bindOperation(
        listWirelessDeviceImportTasksOperation(),
      ),
      /** Lists the wireless devices registered to your AWS account. This call returns one page. Use listWirelessDevicesPages to read subsequent pages. */
      listWirelessDevices: bindOperation(
        listWirelessDevicesOperationDefinition,
      ),
      /** List the wireless gateway tasks definitions registered to your AWS account. */
      listWirelessGatewayTaskDefinitions: bindOperation(
        listWirelessGatewayTaskDefinitionsOperation(),
      ),
      /** Lists the wireless gateways registered to your AWS account. This call returns one page. Use listWirelessGatewaysPages to read subsequent pages. */
      listWirelessGateways: bindOperation(
        listWirelessGatewaysOperationDefinition,
      ),
      /** Put position configuration for a given resource. Success means AWS accepted the request. */
      putPositionConfiguration: bindOperation(
        putPositionConfigurationOperation(),
      ),
      /** Sets the log-level override for a resource ID and resource type. A limit of 200 log level override can be set per account. Success means AWS accepted the request. */
      putResourceLogLevel: bindOperation(putResourceLogLevelOperation()),
      /** Removes the log-level overrides for all resources; wireless devices, wireless gateways, and FUOTA tasks. Success means AWS accepted the request. */
      resetAllResourceLogLevels: bindOperation(
        resetAllResourceLogLevelsOperation(),
      ),
      /** Removes the log-level override, if any, for a specific resource ID and resource type. It can be used for a wireless device, a wireless gateway, or a FUOTA task. Success means AWS accepted the request. */
      resetResourceLogLevel: bindOperation(resetResourceLogLevelOperation()),
      /** Sends the specified data to a multicast group. */
      sendDataToMulticastGroup: bindOperation(
        sendDataToMulticastGroupOperation(),
      ),
      /** Sends a decrypted application data frame to a device. */
      sendDataToWirelessDevice: bindOperation(
        sendDataToWirelessDeviceOperation(),
      ),
      /** Starts a bulk association of all qualifying wireless devices with a multicast group. Success means AWS accepted the request. */
      startBulkAssociateWirelessDeviceWithMulticastGroup: bindOperation(
        startBulkAssociateWirelessDeviceWithMulticastGroupOperation(),
      ),
      /** Starts a bulk disassociatin of all qualifying wireless devices from a multicast group. Success means AWS accepted the request. */
      startBulkDisassociateWirelessDeviceFromMulticastGroup: bindOperation(
        startBulkDisassociateWirelessDeviceFromMulticastGroupOperation(),
      ),
      /** Starts a FUOTA task. Success means AWS accepted the request. */
      startFuotaTask: bindOperation(startFuotaTaskOperation()),
      /** Starts a multicast group session. Success means AWS accepted the request. */
      startMulticastGroupSession: bindOperation(
        startMulticastGroupSessionOperation(),
      ),
      /** Start import task for a single wireless device. */
      startSingleWirelessDeviceImportTask: bindOperation(
        startSingleWirelessDeviceImportTaskOperation(),
      ),
      /** Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file. */
      startWirelessDeviceImportTask: bindOperation(
        startWirelessDeviceImportTaskOperation(),
      ),
      /** Adds a tag to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Simulates a provisioned device by sending an uplink data payload of Hello. */
      testWirelessDevice: bindOperation(testWirelessDeviceOperation()),
      /** Removes one or more tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates properties of a destination. Success means AWS accepted the request. */
      updateDestination: bindOperation(updateDestinationOperation()),
      /** Update the event configuration based on resource types. Success means AWS accepted the request. */
      updateEventConfigurationByResourceTypes: bindOperation(
        updateEventConfigurationByResourceTypesOperation(),
      ),
      /** Updates properties of a FUOTA task. Success means AWS accepted the request. */
      updateFuotaTask: bindOperation(updateFuotaTaskOperation()),
      /** Set default log level, or log levels by resource types. This can be for wireless device, wireless gateway, or FUOTA task log options, and is used to control the log messages that'll be displayed in CloudWatch. Success means AWS accepted the request. */
      updateLogLevelsByResourceTypes: bindOperation(
        updateLogLevelsByResourceTypesOperation(),
      ),
      /** Update the summary metric configuration. Success means AWS accepted the request. */
      updateMetricConfiguration: bindOperation(
        updateMetricConfigurationOperation(),
      ),
      /** Updates properties of a multicast group session. Success means AWS accepted the request. */
      updateMulticastGroup: bindOperation(updateMulticastGroupOperation()),
      /** Update network analyzer configuration. Success means AWS accepted the request. */
      updateNetworkAnalyzerConfiguration: bindOperation(
        updateNetworkAnalyzerConfigurationOperation(),
      ),
      /** Updates properties of a partner account. Success means AWS accepted the request. */
      updatePartnerAccount: bindOperation(updatePartnerAccountOperation()),
      /** Update the position information of a resource. Success means AWS accepted the request. */
      updatePosition: bindOperation(updatePositionOperation()),
      /** Update the event configuration for a particular resource identifier. Success means AWS accepted the request. */
      updateResourceEventConfiguration: bindOperation(
        updateResourceEventConfigurationOperation(),
      ),
      /** Update the position information of a given wireless device or a wireless gateway resource. The position coordinates are based on the World Geodetic System (WGS84). Success means AWS accepted the request. */
      updateResourcePosition: bindOperation(updateResourcePositionOperation()),
      /** Updates properties of a wireless device. Success means AWS accepted the request. */
      updateWirelessDevice: bindOperation(updateWirelessDeviceOperation()),
      /** Update an import task to add more devices to the task. Success means AWS accepted the request. */
      updateWirelessDeviceImportTask: bindOperation(
        updateWirelessDeviceImportTaskOperation(),
      ),
      /** Updates properties of a wireless gateway. Success means AWS accepted the request. */
      updateWirelessGateway: bindOperation(updateWirelessGatewayOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDestinationsPages: bindOperationPages(
        listDestinationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeviceProfilesPages: bindOperationPages(
        listDeviceProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFuotaTasksPages: bindOperationPages(
        listFuotaTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMulticastGroupsPages: bindOperationPages(
        listMulticastGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMulticastGroupsByFuotaTaskPages: bindOperationPages(
        listMulticastGroupsByFuotaTaskOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworkAnalyzerConfigurationsPages: bindOperationPages(
        listNetworkAnalyzerConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPositionConfigurationsPages: bindOperationPages(
        listPositionConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQueuedMessagesPages: bindOperationPages(
        listQueuedMessagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceProfilesPages: bindOperationPages(
        listServiceProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWirelessDevicesPages: bindOperationPages(
        listWirelessDevicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWirelessGatewaysPages: bindOperationPages(
        listWirelessGatewaysOperationDefinition,
      ),
    };
  },
);
