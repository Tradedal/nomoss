import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty, encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateAwsAccountWithPartnerAccountRequest,
  AssociateAwsAccountWithPartnerAccountResponseContent,
  AssociateMulticastGroupWithFuotaTaskRequest,
  AssociateWirelessDeviceWithFuotaTaskRequest,
  AssociateWirelessDeviceWithMulticastGroupRequest,
  AssociateWirelessDeviceWithThingRequest,
  AssociateWirelessGatewayWithCertificateRequest,
  AssociateWirelessGatewayWithCertificateResponseContent,
  AssociateWirelessGatewayWithThingRequest,
  CancelMulticastGroupSessionRequest,
  ConflictException,
  CreateDestinationRequest,
  CreateDestinationResponseContent,
  CreateDeviceProfileRequest,
  CreateDeviceProfileResponseContent,
  CreateFuotaTaskRequest,
  CreateFuotaTaskResponseContent,
  CreateMulticastGroupRequest,
  CreateMulticastGroupResponseContent,
  CreateNetworkAnalyzerConfigurationRequest,
  CreateNetworkAnalyzerConfigurationResponseContent,
  CreateServiceProfileRequest,
  CreateServiceProfileResponseContent,
  CreateWirelessDeviceRequest,
  CreateWirelessDeviceResponseContent,
  CreateWirelessGatewayRequest,
  CreateWirelessGatewayResponseContent,
  CreateWirelessGatewayTaskDefinitionRequest,
  CreateWirelessGatewayTaskDefinitionResponseContent,
  CreateWirelessGatewayTaskRequest,
  CreateWirelessGatewayTaskResponseContent,
  DeleteDestinationRequest,
  DeleteDeviceProfileRequest,
  DeleteFuotaTaskRequest,
  DeleteMulticastGroupRequest,
  DeleteNetworkAnalyzerConfigurationRequest,
  DeleteQueuedMessagesRequest,
  DeleteServiceProfileRequest,
  DeleteWirelessDeviceImportTaskRequest,
  DeleteWirelessDeviceRequest,
  DeleteWirelessGatewayRequest,
  DeleteWirelessGatewayTaskDefinitionRequest,
  DeleteWirelessGatewayTaskRequest,
  DeregisterWirelessDeviceRequest,
  DisassociateAwsAccountFromPartnerAccountRequest,
  DisassociateMulticastGroupFromFuotaTaskRequest,
  DisassociateWirelessDeviceFromFuotaTaskRequest,
  DisassociateWirelessDeviceFromMulticastGroupRequest,
  DisassociateWirelessDeviceFromThingRequest,
  DisassociateWirelessGatewayFromCertificateRequest,
  DisassociateWirelessGatewayFromThingRequest,
  GetDestinationRequest,
  GetDestinationResponseContent,
  GetDeviceProfileRequest,
  GetDeviceProfileResponseContent,
  GetEventConfigurationByResourceTypesRequest,
  GetEventConfigurationByResourceTypesResponseContent,
  GetFuotaTaskRequest,
  GetFuotaTaskResponseContent,
  GetLogLevelsByResourceTypesRequest,
  GetLogLevelsByResourceTypesResponseContent,
  GetMetricConfigurationRequest,
  GetMetricConfigurationResponseContent,
  GetMetricsRequest,
  GetMetricsResponseContent,
  GetMulticastGroupRequest,
  GetMulticastGroupResponseContent,
  GetMulticastGroupSessionRequest,
  GetMulticastGroupSessionResponseContent,
  GetNetworkAnalyzerConfigurationRequest,
  GetNetworkAnalyzerConfigurationResponseContent,
  GetPartnerAccountRequest,
  GetPartnerAccountResponseContent,
  GetPositionConfigurationRequest,
  GetPositionConfigurationResponseContent,
  GetPositionEstimateRequest,
  GetPositionEstimateResponse,
  GetPositionRequest,
  GetPositionResponseContent,
  GetResourceEventConfigurationRequest,
  GetResourceEventConfigurationResponseContent,
  GetResourceLogLevelRequest,
  GetResourceLogLevelResponseContent,
  GetResourcePositionRequest,
  GetResourcePositionResponse,
  GetServiceEndpointRequest,
  GetServiceEndpointResponseContent,
  GetServiceProfileRequest,
  GetServiceProfileResponseContent,
  GetWirelessDeviceImportTaskRequest,
  GetWirelessDeviceImportTaskResponseContent,
  GetWirelessDeviceRequest,
  GetWirelessDeviceResponseContent,
  GetWirelessDeviceStatisticsRequest,
  GetWirelessDeviceStatisticsResponseContent,
  GetWirelessGatewayCertificateRequest,
  GetWirelessGatewayCertificateResponseContent,
  GetWirelessGatewayFirmwareInformationRequest,
  GetWirelessGatewayFirmwareInformationResponseContent,
  GetWirelessGatewayRequest,
  GetWirelessGatewayResponseContent,
  GetWirelessGatewayStatisticsRequest,
  GetWirelessGatewayStatisticsResponseContent,
  GetWirelessGatewayTaskDefinitionRequest,
  GetWirelessGatewayTaskDefinitionResponseContent,
  GetWirelessGatewayTaskRequest,
  GetWirelessGatewayTaskResponseContent,
  InternalServerException,
  ListDestinationsRequest,
  ListDestinationsResponseContent,
  ListDeviceProfilesRequest,
  ListDeviceProfilesResponseContent,
  ListDevicesForWirelessDeviceImportTaskRequest,
  ListDevicesForWirelessDeviceImportTaskResponseContent,
  ListEventConfigurationsRequest,
  ListEventConfigurationsResponseContent,
  ListFuotaTasksRequest,
  ListFuotaTasksResponseContent,
  ListMulticastGroupsByFuotaTaskRequest,
  ListMulticastGroupsByFuotaTaskResponseContent,
  ListMulticastGroupsRequest,
  ListMulticastGroupsResponseContent,
  ListNetworkAnalyzerConfigurationsRequest,
  ListNetworkAnalyzerConfigurationsResponseContent,
  ListPartnerAccountsRequest,
  ListPartnerAccountsResponseContent,
  ListPositionConfigurationsRequest,
  ListPositionConfigurationsResponseContent,
  ListQueuedMessagesRequest,
  ListQueuedMessagesResponseContent,
  ListServiceProfilesRequest,
  ListServiceProfilesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListWirelessDeviceImportTasksRequest,
  ListWirelessDeviceImportTasksResponseContent,
  ListWirelessDevicesRequest,
  ListWirelessDevicesResponseContent,
  ListWirelessGatewaysRequest,
  ListWirelessGatewaysResponseContent,
  ListWirelessGatewayTaskDefinitionsRequest,
  ListWirelessGatewayTaskDefinitionsResponseContent,
  PutPositionConfigurationRequest,
  PutResourceLogLevelRequest,
  ResetAllResourceLogLevelsRequest,
  ResetResourceLogLevelRequest,
  ResourceNotFoundException,
  SendDataToMulticastGroupRequest,
  SendDataToMulticastGroupResponseContent,
  SendDataToWirelessDeviceRequest,
  SendDataToWirelessDeviceResponseContent,
  StartBulkAssociateWirelessDeviceWithMulticastGroupRequest,
  StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest,
  StartFuotaTaskRequest,
  StartMulticastGroupSessionRequest,
  StartSingleWirelessDeviceImportTaskRequest,
  StartSingleWirelessDeviceImportTaskResponseContent,
  StartWirelessDeviceImportTaskRequest,
  StartWirelessDeviceImportTaskResponseContent,
  TagResourceRequest,
  TestWirelessDeviceRequest,
  TestWirelessDeviceResponseContent,
  ThrottlingException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateDestinationRequest,
  UpdateEventConfigurationByResourceTypesRequest,
  UpdateFuotaTaskRequest,
  UpdateLogLevelsByResourceTypesRequest,
  UpdateMetricConfigurationRequest,
  UpdateMulticastGroupRequest,
  UpdateNetworkAnalyzerConfigurationRequest,
  UpdatePartnerAccountRequest,
  UpdatePositionRequest,
  UpdateResourceEventConfigurationRequest,
  UpdateResourcePositionRequest,
  UpdateWirelessDeviceImportTaskRequest,
  UpdateWirelessDeviceRequest,
  UpdateWirelessGatewayRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const ioTWirelessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const ioTWirelessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const ioTWirelessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const ioTWirelessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const ioTWirelessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ioTWirelessErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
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
      payload: AssociateAwsAccountWithPartnerAccountRequest.mapFields(
        pick(["ClientRequestToken", "Sidewalk", "Tags"]),
      ),
    },
    input: AssociateAwsAccountWithPartnerAccountRequest,
    output: AssociateAwsAccountWithPartnerAccountResponseContent,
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
      params: AssociateMulticastGroupWithFuotaTaskRequest.mapFields(
        pick(["Id"]),
      ),
      payload: AssociateMulticastGroupWithFuotaTaskRequest.mapFields(
        pick(["MulticastGroupId"]),
      ),
    },
    input: AssociateMulticastGroupWithFuotaTaskRequest,
    output: Empty(204),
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
      params: AssociateWirelessDeviceWithFuotaTaskRequest.mapFields(
        pick(["Id"]),
      ),
      payload: AssociateWirelessDeviceWithFuotaTaskRequest.mapFields(
        pick(["WirelessDeviceId"]),
      ),
    },
    input: AssociateWirelessDeviceWithFuotaTaskRequest,
    output: Empty(204),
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
      params: AssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
        pick(["Id"]),
      ),
      payload: AssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
        pick(["WirelessDeviceId"]),
      ),
    },
    input: AssociateWirelessDeviceWithMulticastGroupRequest,
    output: Empty(204),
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
      params: AssociateWirelessDeviceWithThingRequest.mapFields(pick(["Id"])),
      payload: AssociateWirelessDeviceWithThingRequest.mapFields(
        pick(["ThingArn"]),
      ),
    },
    input: AssociateWirelessDeviceWithThingRequest,
    output: Empty(204),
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
      params: AssociateWirelessGatewayWithCertificateRequest.mapFields(
        pick(["Id"]),
      ),
      payload: AssociateWirelessGatewayWithCertificateRequest.mapFields(
        pick(["IotCertificateId"]),
      ),
    },
    input: AssociateWirelessGatewayWithCertificateRequest,
    output: AssociateWirelessGatewayWithCertificateResponseContent,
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
      params: AssociateWirelessGatewayWithThingRequest.mapFields(pick(["Id"])),
      payload: AssociateWirelessGatewayWithThingRequest.mapFields(
        pick(["ThingArn"]),
      ),
    },
    input: AssociateWirelessGatewayWithThingRequest,
    output: Empty(204),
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
      params: CancelMulticastGroupSessionRequest.mapFields(pick(["Id"])),
    },
    input: CancelMulticastGroupSessionRequest,
    output: Empty(204),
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
      payload: CreateDestinationRequest.mapFields(
        pick([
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
    input: CreateDestinationRequest,
    output: CreateDestinationResponseContent,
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
      payload: CreateDeviceProfileRequest.mapFields(
        pick(["ClientRequestToken", "LoRaWAN", "Sidewalk", "Tags", "Name"]),
      ),
    },
    input: CreateDeviceProfileRequest,
    output: CreateDeviceProfileResponseContent,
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
      payload: CreateFuotaTaskRequest.mapFields(
        pick([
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
    input: CreateFuotaTaskRequest,
    output: CreateFuotaTaskResponseContent,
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
      payload: CreateMulticastGroupRequest.mapFields(
        pick(["ClientRequestToken", "Description", "LoRaWAN", "Tags", "Name"]),
      ),
    },
    input: CreateMulticastGroupRequest,
    output: CreateMulticastGroupResponseContent,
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
      payload: CreateNetworkAnalyzerConfigurationRequest.mapFields(
        pick([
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
    input: CreateNetworkAnalyzerConfigurationRequest,
    output: CreateNetworkAnalyzerConfigurationResponseContent,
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
      payload: CreateServiceProfileRequest.mapFields(
        pick(["ClientRequestToken", "LoRaWAN", "Tags", "Name"]),
      ),
    },
    input: CreateServiceProfileRequest,
    output: CreateServiceProfileResponseContent,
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
      payload: CreateWirelessDeviceRequest.mapFields(
        pick([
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
    input: CreateWirelessDeviceRequest,
    output: CreateWirelessDeviceResponseContent,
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
      payload: CreateWirelessGatewayRequest.mapFields(
        pick(["ClientRequestToken", "Description", "LoRaWAN", "Tags", "Name"]),
      ),
    },
    input: CreateWirelessGatewayRequest,
    output: CreateWirelessGatewayResponseContent,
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
      params: CreateWirelessGatewayTaskRequest.mapFields(pick(["Id"])),
      payload: CreateWirelessGatewayTaskRequest.mapFields(
        pick(["WirelessGatewayTaskDefinitionId"]),
      ),
    },
    input: CreateWirelessGatewayTaskRequest,
    output: CreateWirelessGatewayTaskResponseContent,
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
      payload: CreateWirelessGatewayTaskDefinitionRequest.mapFields(
        pick([
          "AutoCreateTasks",
          "ClientRequestToken",
          "Update",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateWirelessGatewayTaskDefinitionRequest,
    output: CreateWirelessGatewayTaskDefinitionResponseContent,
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
      params: DeleteDestinationRequest.mapFields(pick(["Name"])),
    },
    input: DeleteDestinationRequest,
    output: Empty(204),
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
      params: DeleteDeviceProfileRequest.mapFields(pick(["Id"])),
    },
    input: DeleteDeviceProfileRequest,
    output: Empty(204),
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
      params: DeleteFuotaTaskRequest.mapFields(pick(["Id"])),
    },
    input: DeleteFuotaTaskRequest,
    output: Empty(204),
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
      params: DeleteMulticastGroupRequest.mapFields(pick(["Id"])),
    },
    input: DeleteMulticastGroupRequest,
    output: Empty(204),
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
      params: DeleteNetworkAnalyzerConfigurationRequest.mapFields(
        pick(["ConfigurationName"]),
      ),
    },
    input: DeleteNetworkAnalyzerConfigurationRequest,
    output: Empty(204),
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
      params: DeleteQueuedMessagesRequest.mapFields(pick(["Id"])),
      query: DeleteQueuedMessagesRequest.mapFields(
        pick(["WirelessDeviceType", "MessageId"]),
      ).pipe(
        encodeKeys({
          MessageId: "messageId",
        }),
      ),
    },
    input: DeleteQueuedMessagesRequest,
    output: Empty(204),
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
      params: DeleteServiceProfileRequest.mapFields(pick(["Id"])),
    },
    input: DeleteServiceProfileRequest,
    output: Empty(204),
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
      params: DeleteWirelessDeviceRequest.mapFields(pick(["Id"])),
    },
    input: DeleteWirelessDeviceRequest,
    output: Empty(204),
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
      params: DeleteWirelessDeviceImportTaskRequest.mapFields(pick(["Id"])),
    },
    input: DeleteWirelessDeviceImportTaskRequest,
    output: Empty(204),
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
      params: DeleteWirelessGatewayRequest.mapFields(pick(["Id"])),
    },
    input: DeleteWirelessGatewayRequest,
    output: Empty(204),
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
      params: DeleteWirelessGatewayTaskRequest.mapFields(pick(["Id"])),
    },
    input: DeleteWirelessGatewayTaskRequest,
    output: Empty(204),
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
      params: DeleteWirelessGatewayTaskDefinitionRequest.mapFields(
        pick(["Id"]),
      ),
    },
    input: DeleteWirelessGatewayTaskDefinitionRequest,
    output: Empty(204),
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
      params: DeregisterWirelessDeviceRequest.mapFields(pick(["Identifier"])),
      query: DeregisterWirelessDeviceRequest.mapFields(
        pick(["WirelessDeviceType"]),
      ),
    },
    input: DeregisterWirelessDeviceRequest,
    output: Empty(200),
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
      params: DisassociateAwsAccountFromPartnerAccountRequest.mapFields(
        pick(["PartnerAccountId"]),
      ),
      query: DisassociateAwsAccountFromPartnerAccountRequest.mapFields(
        pick(["PartnerType"]),
      ).pipe(
        encodeKeys({
          PartnerType: "partnerType",
        }),
      ),
    },
    input: DisassociateAwsAccountFromPartnerAccountRequest,
    output: Empty(204),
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
      params: DisassociateMulticastGroupFromFuotaTaskRequest.mapFields(
        pick(["MulticastGroupId", "Id"]),
      ),
    },
    input: DisassociateMulticastGroupFromFuotaTaskRequest,
    output: Empty(204),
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
      params: DisassociateWirelessDeviceFromFuotaTaskRequest.mapFields(
        pick(["WirelessDeviceId", "Id"]),
      ),
    },
    input: DisassociateWirelessDeviceFromFuotaTaskRequest,
    output: Empty(204),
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
      params: DisassociateWirelessDeviceFromMulticastGroupRequest.mapFields(
        pick(["WirelessDeviceId", "Id"]),
      ),
    },
    input: DisassociateWirelessDeviceFromMulticastGroupRequest,
    output: Empty(204),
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
      params: DisassociateWirelessDeviceFromThingRequest.mapFields(
        pick(["Id"]),
      ),
    },
    input: DisassociateWirelessDeviceFromThingRequest,
    output: Empty(204),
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
      params: DisassociateWirelessGatewayFromCertificateRequest.mapFields(
        pick(["Id"]),
      ),
    },
    input: DisassociateWirelessGatewayFromCertificateRequest,
    output: Empty(204),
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
      params: DisassociateWirelessGatewayFromThingRequest.mapFields(
        pick(["Id"]),
      ),
    },
    input: DisassociateWirelessGatewayFromThingRequest,
    output: Empty(204),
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
      params: GetDestinationRequest.mapFields(pick(["Name"])),
    },
    input: GetDestinationRequest,
    output: GetDestinationResponseContent,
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
      params: GetDeviceProfileRequest.mapFields(pick(["Id"])),
    },
    input: GetDeviceProfileRequest,
    output: GetDeviceProfileResponseContent,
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
    input: GetEventConfigurationByResourceTypesRequest,
    output: GetEventConfigurationByResourceTypesResponseContent,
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
      params: GetFuotaTaskRequest.mapFields(pick(["Id"])),
    },
    input: GetFuotaTaskRequest,
    output: GetFuotaTaskResponseContent,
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
    input: GetLogLevelsByResourceTypesRequest,
    output: GetLogLevelsByResourceTypesResponseContent,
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
    input: GetMetricConfigurationRequest,
    output: GetMetricConfigurationResponseContent,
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
      payload: GetMetricsRequest.mapFields(pick(["SummaryMetricQueries"])),
    },
    input: GetMetricsRequest,
    output: GetMetricsResponseContent,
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
      params: GetMulticastGroupRequest.mapFields(pick(["Id"])),
    },
    input: GetMulticastGroupRequest,
    output: GetMulticastGroupResponseContent,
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
      params: GetMulticastGroupSessionRequest.mapFields(pick(["Id"])),
    },
    input: GetMulticastGroupSessionRequest,
    output: GetMulticastGroupSessionResponseContent,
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
      params: GetNetworkAnalyzerConfigurationRequest.mapFields(
        pick(["ConfigurationName"]),
      ),
    },
    input: GetNetworkAnalyzerConfigurationRequest,
    output: GetNetworkAnalyzerConfigurationResponseContent,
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
      params: GetPartnerAccountRequest.mapFields(pick(["PartnerAccountId"])),
      query: GetPartnerAccountRequest.mapFields(pick(["PartnerType"])).pipe(
        encodeKeys({
          PartnerType: "partnerType",
        }),
      ),
    },
    input: GetPartnerAccountRequest,
    output: GetPartnerAccountResponseContent,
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
      params: GetPositionRequest.mapFields(pick(["ResourceIdentifier"])),
      query: GetPositionRequest.mapFields(pick(["ResourceType"])).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: GetPositionRequest,
    output: GetPositionResponseContent,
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
      params: GetPositionConfigurationRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: GetPositionConfigurationRequest.mapFields(
        pick(["ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: GetPositionConfigurationRequest,
    output: GetPositionConfigurationResponseContent,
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
      payload: GetPositionEstimateRequest.mapFields(
        pick([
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
    input: GetPositionEstimateRequest,
    output: GetPositionEstimateResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("GeoJsonPayload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            assign(response.body, renameKeys(response.headers, {})),
          encode: (value) => ({
            body: pick(value, ["GeoJsonPayload"]),
            headers: renameKeys(value, {}),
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
      params: GetResourceEventConfigurationRequest.mapFields(
        pick(["Identifier"]),
      ),
      query: GetResourceEventConfigurationRequest.mapFields(
        pick(["PartnerType", "IdentifierType"]),
      ).pipe(
        encodeKeys({
          PartnerType: "partnerType",
          IdentifierType: "identifierType",
        }),
      ),
    },
    input: GetResourceEventConfigurationRequest,
    output: GetResourceEventConfigurationResponseContent,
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
      params: GetResourceLogLevelRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: GetResourceLogLevelRequest.mapFields(pick(["ResourceType"])).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: GetResourceLogLevelRequest,
    output: GetResourceLogLevelResponseContent,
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
      params: GetResourcePositionRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: GetResourcePositionRequest.mapFields(pick(["ResourceType"])).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: GetResourcePositionRequest,
    output: GetResourcePositionResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("GeoJsonPayload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            assign(response.body, renameKeys(response.headers, {})),
          encode: (value) => ({
            body: pick(value, ["GeoJsonPayload"]),
            headers: renameKeys(value, {}),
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
      query: GetServiceEndpointRequest.mapFields(pick(["ServiceType"])).pipe(
        encodeKeys({
          ServiceType: "serviceType",
        }),
      ),
    },
    input: GetServiceEndpointRequest,
    output: GetServiceEndpointResponseContent,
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
      params: GetServiceProfileRequest.mapFields(pick(["Id"])),
    },
    input: GetServiceProfileRequest,
    output: GetServiceProfileResponseContent,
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
      params: GetWirelessDeviceRequest.mapFields(pick(["Identifier"])),
      query: GetWirelessDeviceRequest.mapFields(pick(["IdentifierType"])).pipe(
        encodeKeys({
          IdentifierType: "identifierType",
        }),
      ),
    },
    input: GetWirelessDeviceRequest,
    output: GetWirelessDeviceResponseContent,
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
      params: GetWirelessDeviceImportTaskRequest.mapFields(pick(["Id"])),
    },
    input: GetWirelessDeviceImportTaskRequest,
    output: GetWirelessDeviceImportTaskResponseContent,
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
      params: GetWirelessDeviceStatisticsRequest.mapFields(
        pick(["WirelessDeviceId"]),
      ),
    },
    input: GetWirelessDeviceStatisticsRequest,
    output: GetWirelessDeviceStatisticsResponseContent,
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
      params: GetWirelessGatewayRequest.mapFields(pick(["Identifier"])),
      query: GetWirelessGatewayRequest.mapFields(pick(["IdentifierType"])).pipe(
        encodeKeys({
          IdentifierType: "identifierType",
        }),
      ),
    },
    input: GetWirelessGatewayRequest,
    output: GetWirelessGatewayResponseContent,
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
      params: GetWirelessGatewayCertificateRequest.mapFields(pick(["Id"])),
    },
    input: GetWirelessGatewayCertificateRequest,
    output: GetWirelessGatewayCertificateResponseContent,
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
      params: GetWirelessGatewayFirmwareInformationRequest.mapFields(
        pick(["Id"]),
      ),
    },
    input: GetWirelessGatewayFirmwareInformationRequest,
    output: GetWirelessGatewayFirmwareInformationResponseContent,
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
      params: GetWirelessGatewayStatisticsRequest.mapFields(
        pick(["WirelessGatewayId"]),
      ),
    },
    input: GetWirelessGatewayStatisticsRequest,
    output: GetWirelessGatewayStatisticsResponseContent,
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
      params: GetWirelessGatewayTaskRequest.mapFields(pick(["Id"])),
    },
    input: GetWirelessGatewayTaskRequest,
    output: GetWirelessGatewayTaskResponseContent,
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
      params: GetWirelessGatewayTaskDefinitionRequest.mapFields(pick(["Id"])),
    },
    input: GetWirelessGatewayTaskDefinitionRequest,
    output: GetWirelessGatewayTaskDefinitionResponseContent,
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
      query: ListDestinationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDestinationsRequest,
    output: ListDestinationsResponseContent,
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
      query: ListDeviceProfilesRequest.mapFields(
        pick(["NextToken", "DeviceProfileType", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          DeviceProfileType: "deviceProfileType",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDeviceProfilesRequest,
    output: ListDeviceProfilesResponseContent,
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
      query: ListDevicesForWirelessDeviceImportTaskRequest.mapFields(
        pick(["Status", "NextToken", "MaxResults", "Id"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Id: "id",
        }),
      ),
    },
    input: ListDevicesForWirelessDeviceImportTaskRequest,
    output: ListDevicesForWirelessDeviceImportTaskResponseContent,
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
      query: ListEventConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: ListEventConfigurationsRequest,
    output: ListEventConfigurationsResponseContent,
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
      query: ListFuotaTasksRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListFuotaTasksRequest,
    output: ListFuotaTasksResponseContent,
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
      query: ListMulticastGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListMulticastGroupsRequest,
    output: ListMulticastGroupsResponseContent,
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
      params: ListMulticastGroupsByFuotaTaskRequest.mapFields(pick(["Id"])),
      query: ListMulticastGroupsByFuotaTaskRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListMulticastGroupsByFuotaTaskRequest,
    output: ListMulticastGroupsByFuotaTaskResponseContent,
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
      query: ListNetworkAnalyzerConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNetworkAnalyzerConfigurationsRequest,
    output: ListNetworkAnalyzerConfigurationsResponseContent,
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
      query: ListPartnerAccountsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListPartnerAccountsRequest,
    output: ListPartnerAccountsResponseContent,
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
      query: ListPositionConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: ListPositionConfigurationsRequest,
    output: ListPositionConfigurationsResponseContent,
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
      params: ListQueuedMessagesRequest.mapFields(pick(["Id"])),
      query: ListQueuedMessagesRequest.mapFields(
        pick(["NextToken", "MaxResults", "WirelessDeviceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListQueuedMessagesRequest,
    output: ListQueuedMessagesResponseContent,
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
      query: ListServiceProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListServiceProfilesRequest,
    output: ListServiceProfilesResponseContent,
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
      query: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      query: ListWirelessDeviceImportTasksRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListWirelessDeviceImportTasksRequest,
    output: ListWirelessDeviceImportTasksResponseContent,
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
      query: ListWirelessDevicesRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: ListWirelessDevicesRequest,
    output: ListWirelessDevicesResponseContent,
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
      query: ListWirelessGatewayTaskDefinitionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "TaskDefinitionType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TaskDefinitionType: "taskDefinitionType",
        }),
      ),
    },
    input: ListWirelessGatewayTaskDefinitionsRequest,
    output: ListWirelessGatewayTaskDefinitionsResponseContent,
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
      query: ListWirelessGatewaysRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListWirelessGatewaysRequest,
    output: ListWirelessGatewaysResponseContent,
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
      params: PutPositionConfigurationRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: PutPositionConfigurationRequest.mapFields(
        pick(["ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: PutPositionConfigurationRequest.mapFields(
        pick(["Destination", "Solvers"]),
      ),
    },
    input: PutPositionConfigurationRequest,
    output: Empty(200),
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
      params: PutResourceLogLevelRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: PutResourceLogLevelRequest.mapFields(pick(["ResourceType"])).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: PutResourceLogLevelRequest.mapFields(pick(["LogLevel"])),
    },
    input: PutResourceLogLevelRequest,
    output: Empty(200),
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
    input: ResetAllResourceLogLevelsRequest,
    output: Empty(204),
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
      params: ResetResourceLogLevelRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: ResetResourceLogLevelRequest.mapFields(
        pick(["ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: ResetResourceLogLevelRequest,
    output: Empty(204),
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
      params: SendDataToMulticastGroupRequest.mapFields(pick(["Id"])),
      payload: SendDataToMulticastGroupRequest.mapFields(
        pick(["PayloadData", "WirelessMetadata"]),
      ),
    },
    input: SendDataToMulticastGroupRequest,
    output: SendDataToMulticastGroupResponseContent,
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
      params: SendDataToWirelessDeviceRequest.mapFields(pick(["Id"])),
      payload: SendDataToWirelessDeviceRequest.mapFields(
        pick(["PayloadData", "WirelessMetadata", "TransmitMode"]),
      ),
    },
    input: SendDataToWirelessDeviceRequest,
    output: SendDataToWirelessDeviceResponseContent,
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
        StartBulkAssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
          pick(["Id"]),
        ),
      payload:
        StartBulkAssociateWirelessDeviceWithMulticastGroupRequest.mapFields(
          pick(["QueryString", "Tags"]),
        ),
    },
    input: StartBulkAssociateWirelessDeviceWithMulticastGroupRequest,
    output: Empty(204),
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
        StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest.mapFields(
          pick(["Id"]),
        ),
      payload:
        StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest.mapFields(
          pick(["QueryString", "Tags"]),
        ),
    },
    input: StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest,
    output: Empty(204),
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
      params: StartFuotaTaskRequest.mapFields(pick(["Id"])),
      payload: StartFuotaTaskRequest.mapFields(pick(["LoRaWAN"])),
    },
    input: StartFuotaTaskRequest,
    output: Empty(204),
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
      params: StartMulticastGroupSessionRequest.mapFields(pick(["Id"])),
      payload: StartMulticastGroupSessionRequest.mapFields(pick(["LoRaWAN"])),
    },
    input: StartMulticastGroupSessionRequest,
    output: Empty(204),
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
      payload: StartSingleWirelessDeviceImportTaskRequest.mapFields(
        pick([
          "ClientRequestToken",
          "Positioning",
          "DestinationName",
          "Sidewalk",
          "Tags",
          "DeviceName",
        ]),
      ),
    },
    input: StartSingleWirelessDeviceImportTaskRequest,
    output: StartSingleWirelessDeviceImportTaskResponseContent,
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
      payload: StartWirelessDeviceImportTaskRequest.mapFields(
        pick([
          "ClientRequestToken",
          "Positioning",
          "DestinationName",
          "Sidewalk",
          "Tags",
        ]),
      ),
    },
    input: StartWirelessDeviceImportTaskRequest,
    output: StartWirelessDeviceImportTaskResponseContent,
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
      query: TagResourceRequest.mapFields(pick(["ResourceArn"])).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
        }),
      ),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: TestWirelessDeviceRequest.mapFields(pick(["Id"])),
    },
    input: TestWirelessDeviceRequest,
    output: TestWirelessDeviceResponseContent,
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
      query: UntagResourceRequest.mapFields(
        pick(["ResourceArn", "TagKeys"]),
      ).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateDestinationRequest.mapFields(pick(["Name"])),
      payload: UpdateDestinationRequest.mapFields(
        pick(["Description", "Expression", "ExpressionType", "RoleArn"]),
      ),
    },
    input: UpdateDestinationRequest,
    output: Empty(204),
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
      payload: UpdateEventConfigurationByResourceTypesRequest.mapFields(
        pick([
          "Proximity",
          "MessageDeliveryStatus",
          "Join",
          "ConnectionStatus",
          "DeviceRegistrationState",
        ]),
      ),
    },
    input: UpdateEventConfigurationByResourceTypesRequest,
    output: Empty(204),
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
      params: UpdateFuotaTaskRequest.mapFields(pick(["Id"])),
      payload: UpdateFuotaTaskRequest.mapFields(
        pick([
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
    input: UpdateFuotaTaskRequest,
    output: Empty(204),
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
      payload: UpdateLogLevelsByResourceTypesRequest.mapFields(
        pick([
          "WirelessGatewayLogOptions",
          "FuotaTaskLogOptions",
          "WirelessDeviceLogOptions",
          "DefaultLogLevel",
        ]),
      ),
    },
    input: UpdateLogLevelsByResourceTypesRequest,
    output: Empty(200),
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
      payload: UpdateMetricConfigurationRequest.mapFields(
        pick(["SummaryMetric"]),
      ),
    },
    input: UpdateMetricConfigurationRequest,
    output: Empty(204),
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
      params: UpdateMulticastGroupRequest.mapFields(pick(["Id"])),
      payload: UpdateMulticastGroupRequest.mapFields(
        pick(["Description", "LoRaWAN", "Name"]),
      ),
    },
    input: UpdateMulticastGroupRequest,
    output: Empty(204),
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
      params: UpdateNetworkAnalyzerConfigurationRequest.mapFields(
        pick(["ConfigurationName"]),
      ),
      payload: UpdateNetworkAnalyzerConfigurationRequest.mapFields(
        pick([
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
    input: UpdateNetworkAnalyzerConfigurationRequest,
    output: Empty(204),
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
      params: UpdatePartnerAccountRequest.mapFields(pick(["PartnerAccountId"])),
      query: UpdatePartnerAccountRequest.mapFields(pick(["PartnerType"])).pipe(
        encodeKeys({
          PartnerType: "partnerType",
        }),
      ),
      payload: UpdatePartnerAccountRequest.mapFields(pick(["Sidewalk"])),
    },
    input: UpdatePartnerAccountRequest,
    output: Empty(204),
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
      params: UpdatePositionRequest.mapFields(pick(["ResourceIdentifier"])),
      query: UpdatePositionRequest.mapFields(pick(["ResourceType"])).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: UpdatePositionRequest.mapFields(pick(["Position"])),
    },
    input: UpdatePositionRequest,
    output: Empty(204),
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
      params: UpdateResourceEventConfigurationRequest.mapFields(
        pick(["Identifier"]),
      ),
      query: UpdateResourceEventConfigurationRequest.mapFields(
        pick(["PartnerType", "IdentifierType"]),
      ).pipe(
        encodeKeys({
          PartnerType: "partnerType",
          IdentifierType: "identifierType",
        }),
      ),
      payload: UpdateResourceEventConfigurationRequest.mapFields(
        pick([
          "Proximity",
          "MessageDeliveryStatus",
          "Join",
          "ConnectionStatus",
          "DeviceRegistrationState",
        ]),
      ),
    },
    input: UpdateResourceEventConfigurationRequest,
    output: Empty(204),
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
      params: UpdateResourcePositionRequest.mapFields(
        pick(["ResourceIdentifier"]),
      ),
      query: UpdateResourcePositionRequest.mapFields(
        pick(["ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: awsHttpBlobRequest(
        UpdateResourcePositionRequest,
        (value) => value.GeoJsonPayload,
        "application/octet-stream",
      ),
    },
    input: UpdateResourcePositionRequest,
    output: Empty(204),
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
      params: UpdateWirelessDeviceRequest.mapFields(pick(["Id"])),
      payload: UpdateWirelessDeviceRequest.mapFields(
        pick([
          "Positioning",
          "Description",
          "LoRaWAN",
          "DestinationName",
          "Sidewalk",
          "Name",
        ]),
      ),
    },
    input: UpdateWirelessDeviceRequest,
    output: Empty(204),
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
      params: UpdateWirelessDeviceImportTaskRequest.mapFields(pick(["Id"])),
      payload: UpdateWirelessDeviceImportTaskRequest.mapFields(
        pick(["Sidewalk"]),
      ),
    },
    input: UpdateWirelessDeviceImportTaskRequest,
    output: Empty(204),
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
      params: UpdateWirelessGatewayRequest.mapFields(pick(["Id"])),
      payload: UpdateWirelessGatewayRequest.mapFields(
        pick([
          "Description",
          "NetIdFilters",
          "MaxEirp",
          "JoinEuiFilters",
          "Name",
        ]),
      ),
    },
    input: UpdateWirelessGatewayRequest,
    output: Empty(204),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateAwsAccountWithPartnerAccountOperation(),
    ),
  );

/** Associate a multicast group with a FUOTA task. Success means AWS accepted the request. */
export const makeAssociateMulticastGroupWithFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateMulticastGroupWithFuotaTaskOperation(),
    ),
  );

/** Associate a wireless device with a FUOTA task. Success means AWS accepted the request. */
export const makeAssociateWirelessDeviceWithFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessDeviceWithFuotaTaskOperation(),
    ),
  );

/** Associates a wireless device with a multicast group. Success means AWS accepted the request. */
export const makeAssociateWirelessDeviceWithMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessDeviceWithMulticastGroupOperation(),
    ),
  );

/** Associates a wireless device with a thing. Success means AWS accepted the request. */
export const makeAssociateWirelessDeviceWithThing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessDeviceWithThingOperation(),
    ),
  );

/** Associates a wireless gateway with a certificate. */
export const makeAssociateWirelessGatewayWithCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessGatewayWithCertificateOperation(),
    ),
  );

/** Associates a wireless gateway with a thing. Success means AWS accepted the request. */
export const makeAssociateWirelessGatewayWithThing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      associateWirelessGatewayWithThingOperation(),
    ),
  );

/** Cancels an existing multicast group session. Success means AWS accepted the request. */
export const makeCancelMulticastGroupSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      cancelMulticastGroupSessionOperation(),
    ),
  );

/** Creates a new destination that maps a device message to an AWS IoT rule. */
export const makeCreateDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createDestinationOperation()),
  );

/** Creates a new device profile. */
export const makeCreateDeviceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createDeviceProfileOperation()),
  );

/** Creates a FUOTA task. */
export const makeCreateFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createFuotaTaskOperation()),
  );

/** Creates a multicast group. */
export const makeCreateMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createMulticastGroupOperation()),
  );

/** Creates a new network analyzer configuration. */
export const makeCreateNetworkAnalyzerConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      createNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Creates a new service profile. */
export const makeCreateServiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createServiceProfileOperation()),
  );

/** Provisions a wireless device. */
export const makeCreateWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createWirelessDeviceOperation()),
  );

/** Provisions a wireless gateway. */
export const makeCreateWirelessGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createWirelessGatewayOperation()),
  );

/** Creates a task for a wireless gateway. */
export const makeCreateWirelessGatewayTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(createWirelessGatewayTaskOperation()),
  );

/** Creates a gateway task definition. */
export const makeCreateWirelessGatewayTaskDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      createWirelessGatewayTaskDefinitionOperation(),
    ),
  );

/** Deletes a destination. Success means AWS accepted the request. */
export const makeDeleteDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteDestinationOperation()),
  );

/** Deletes a device profile. Success means AWS accepted the request. */
export const makeDeleteDeviceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteDeviceProfileOperation()),
  );

/** Deletes a FUOTA task. Success means AWS accepted the request. */
export const makeDeleteFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteFuotaTaskOperation()),
  );

/** Deletes a multicast group if it is not in use by a FUOTA task. Success means AWS accepted the request. */
export const makeDeleteMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteMulticastGroupOperation()),
  );

/** Deletes a network analyzer configuration. Success means AWS accepted the request. */
export const makeDeleteNetworkAnalyzerConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      deleteNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Remove queued messages from the downlink queue. Success means AWS accepted the request. */
export const makeDeleteQueuedMessages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteQueuedMessagesOperation()),
  );

/** Deletes a service profile. Success means AWS accepted the request. */
export const makeDeleteServiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteServiceProfileOperation()),
  );

/** Deletes a wireless device. Success means AWS accepted the request. */
export const makeDeleteWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteWirelessDeviceOperation()),
  );

/** Delete an import task. Success means AWS accepted the request. */
export const makeDeleteWirelessDeviceImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      deleteWirelessDeviceImportTaskOperation(),
    ),
  );

/** Deletes a wireless gateway. Success means AWS accepted the request. */
export const makeDeleteWirelessGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteWirelessGatewayOperation()),
  );

/** Deletes a wireless gateway task. Success means AWS accepted the request. */
export const makeDeleteWirelessGatewayTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deleteWirelessGatewayTaskOperation()),
  );

/** Deletes a wireless gateway task definition. Deleting this task definition does not affect tasks that are currently in progress. Success means AWS accepted the request. */
export const makeDeleteWirelessGatewayTaskDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      deleteWirelessGatewayTaskDefinitionOperation(),
    ),
  );

/** Deregister a wireless device from AWS IoT Wireless. Success means AWS accepted the request. */
export const makeDeregisterWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(deregisterWirelessDeviceOperation()),
  );

/** Disassociates your AWS account from a partner account. If PartnerAccountId and PartnerType are null, disassociates your AWS account from all partner accounts. Success means AWS accepted the request. */
export const makeDisassociateAwsAccountFromPartnerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateAwsAccountFromPartnerAccountOperation(),
    ),
  );

/** Disassociates a multicast group from a FUOTA task. Success means AWS accepted the request. */
export const makeDisassociateMulticastGroupFromFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateMulticastGroupFromFuotaTaskOperation(),
    ),
  );

/** Disassociates a wireless device from a FUOTA task. Success means AWS accepted the request. */
export const makeDisassociateWirelessDeviceFromFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessDeviceFromFuotaTaskOperation(),
    ),
  );

/** Disassociates a wireless device from a multicast group. Success means AWS accepted the request. */
export const makeDisassociateWirelessDeviceFromMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessDeviceFromMulticastGroupOperation(),
    ),
  );

/** Disassociates a wireless device from its currently associated thing. Success means AWS accepted the request. */
export const makeDisassociateWirelessDeviceFromThing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessDeviceFromThingOperation(),
    ),
  );

/** Disassociates a wireless gateway from its currently associated certificate. Success means AWS accepted the request. */
export const makeDisassociateWirelessGatewayFromCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessGatewayFromCertificateOperation(),
    ),
  );

/** Disassociates a wireless gateway from its currently associated thing. Success means AWS accepted the request. */
export const makeDisassociateWirelessGatewayFromThing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      disassociateWirelessGatewayFromThingOperation(),
    ),
  );

/** Gets information about a destination. */
export const makeGetDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getDestinationOperation()),
  );

/** Gets information about a device profile. */
export const makeGetDeviceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getDeviceProfileOperation()),
  );

/** Get the event configuration based on resource types. */
export const makeGetEventConfigurationByResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getEventConfigurationByResourceTypesOperation(),
    ),
  );

/** Gets information about a FUOTA task. */
export const makeGetFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getFuotaTaskOperation()),
  );

/** Returns current default log levels or log levels by resource types. Based on the resource type, log levels can be returned for wireless device, wireless gateway, or FUOTA task log options. */
export const makeGetLogLevelsByResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getLogLevelsByResourceTypesOperation(),
    ),
  );

/** Get the metric configuration status for this AWS account. */
export const makeGetMetricConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMetricConfigurationOperation()),
  );

/** Get the summary metrics for this AWS account. */
export const makeGetMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMetricsOperation()),
  );

/** Gets information about a multicast group. */
export const makeGetMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMulticastGroupOperation()),
  );

/** Gets information about a multicast group session. */
export const makeGetMulticastGroupSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getMulticastGroupSessionOperation()),
  );

/** Get network analyzer configuration. */
export const makeGetNetworkAnalyzerConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Gets information about a partner account. If PartnerAccountId and PartnerType are null, returns all partner accounts. */
export const makeGetPartnerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPartnerAccountOperation()),
  );

/** Get the position information for a given resource. */
export const makeGetPosition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPositionOperation()),
  );

/** Get position configuration for a given resource. */
export const makeGetPositionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPositionConfigurationOperation()),
  );

/** Get estimated position information as a payload in GeoJSON format. The payload measurement data is resolved using solvers that are provided by third-party vendors. */
export const makeGetPositionEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getPositionEstimateOperation()),
  );

/** Get the event configuration for a particular resource identifier. */
export const makeGetResourceEventConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getResourceEventConfigurationOperation(),
    ),
  );

/** Fetches the log-level override, if any, for a given resource ID and resource type.. */
export const makeGetResourceLogLevel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getResourceLogLevelOperation()),
  );

/** Get the position information for a given wireless device or a wireless gateway resource. The position information uses the World Geodetic System (WGS84). */
export const makeGetResourcePosition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getResourcePositionOperation()),
  );

/** Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections. */
export const makeGetServiceEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getServiceEndpointOperation()),
  );

/** Gets information about a service profile. */
export const makeGetServiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getServiceProfileOperation()),
  );

/** Gets information about a wireless device. */
export const makeGetWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getWirelessDeviceOperation()),
  );

/** Get information about an import task and count of device onboarding summary information for the import task. */
export const makeGetWirelessDeviceImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessDeviceImportTaskOperation(),
    ),
  );

/** Gets operating information about a wireless device. */
export const makeGetWirelessDeviceStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessDeviceStatisticsOperation(),
    ),
  );

/** Gets information about a wireless gateway. */
export const makeGetWirelessGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getWirelessGatewayOperation()),
  );

/** Gets the ID of the certificate that is currently associated with a wireless gateway. */
export const makeGetWirelessGatewayCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayCertificateOperation(),
    ),
  );

/** Gets the firmware version and other information about a wireless gateway. */
export const makeGetWirelessGatewayFirmwareInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayFirmwareInformationOperation(),
    ),
  );

/** Gets operating information about a wireless gateway. */
export const makeGetWirelessGatewayStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayStatisticsOperation(),
    ),
  );

/** Gets information about a wireless gateway task. */
export const makeGetWirelessGatewayTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(getWirelessGatewayTaskOperation()),
  );

/** Gets information about a wireless gateway task definition. */
export const makeGetWirelessGatewayTaskDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      getWirelessGatewayTaskDefinitionOperation(),
    ),
  );

/** Lists the destinations registered to your AWS account. This call returns one page. Use listDestinationsPages to read subsequent pages. */
export const makeListDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listDestinationsOperation()),
  );

/** Lists the device profiles registered to your AWS account. This call returns one page. Use listDeviceProfilesPages to read subsequent pages. */
export const makeListDeviceProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listDeviceProfilesOperation()),
  );

/** List the Sidewalk devices in an import task and their onboarding status. */
export const makeListDevicesForWirelessDeviceImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listDevicesForWirelessDeviceImportTaskOperation(),
    ),
  );

/** List event configurations where at least one event topic has been enabled. */
export const makeListEventConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listEventConfigurationsOperation()),
  );

/** Lists the FUOTA tasks registered to your AWS account. This call returns one page. Use listFuotaTasksPages to read subsequent pages. */
export const makeListFuotaTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listFuotaTasksOperation()),
  );

/** Lists the multicast groups registered to your AWS account. This call returns one page. Use listMulticastGroupsPages to read subsequent pages. */
export const makeListMulticastGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listMulticastGroupsOperation()),
  );

/** List all multicast groups associated with a FUOTA task. This call returns one page. Use listMulticastGroupsByFuotaTaskPages to read subsequent pages. */
export const makeListMulticastGroupsByFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listMulticastGroupsByFuotaTaskOperation(),
    ),
  );

/** Lists the network analyzer configurations. This call returns one page. Use listNetworkAnalyzerConfigurationsPages to read subsequent pages. */
export const makeListNetworkAnalyzerConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listNetworkAnalyzerConfigurationsOperation(),
    ),
  );

/** Lists the partner accounts associated with your AWS account. */
export const makeListPartnerAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listPartnerAccountsOperation()),
  );

/** List position configurations for a given resource, such as positioning solvers. This call returns one page. Use listPositionConfigurationsPages to read subsequent pages. */
export const makeListPositionConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listPositionConfigurationsOperation(),
    ),
  );

/** List queued messages in the downlink queue. This call returns one page. Use listQueuedMessagesPages to read subsequent pages. */
export const makeListQueuedMessages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listQueuedMessagesOperation()),
  );

/** Lists the service profiles registered to your AWS account. This call returns one page. Use listServiceProfilesPages to read subsequent pages. */
export const makeListServiceProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listServiceProfilesOperation()),
  );

/** Lists the tags (metadata) you have assigned to the resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listTagsForResourceOperation()),
  );

/** List of import tasks and summary information of onboarding status of devices in each import task. */
export const makeListWirelessDeviceImportTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listWirelessDeviceImportTasksOperation(),
    ),
  );

/** Lists the wireless devices registered to your AWS account. This call returns one page. Use listWirelessDevicesPages to read subsequent pages. */
export const makeListWirelessDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listWirelessDevicesOperation()),
  );

/** List the wireless gateway tasks definitions registered to your AWS account. */
export const makeListWirelessGatewayTaskDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      listWirelessGatewayTaskDefinitionsOperation(),
    ),
  );

/** Lists the wireless gateways registered to your AWS account. This call returns one page. Use listWirelessGatewaysPages to read subsequent pages. */
export const makeListWirelessGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(listWirelessGatewaysOperation()),
  );

/** Put position configuration for a given resource. Success means AWS accepted the request. */
export const makePutPositionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(putPositionConfigurationOperation()),
  );

/** Sets the log-level override for a resource ID and resource type. A limit of 200 log level override can be set per account. Success means AWS accepted the request. */
export const makePutResourceLogLevel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(putResourceLogLevelOperation()),
  );

/** Removes the log-level overrides for all resources; wireless devices, wireless gateways, and FUOTA tasks. Success means AWS accepted the request. */
export const makeResetAllResourceLogLevels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(resetAllResourceLogLevelsOperation()),
  );

/** Removes the log-level override, if any, for a specific resource ID and resource type. It can be used for a wireless device, a wireless gateway, or a FUOTA task. Success means AWS accepted the request. */
export const makeResetResourceLogLevel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(resetResourceLogLevelOperation()),
  );

/** Sends the specified data to a multicast group. */
export const makeSendDataToMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(sendDataToMulticastGroupOperation()),
  );

/** Sends a decrypted application data frame to a device. */
export const makeSendDataToWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(sendDataToWirelessDeviceOperation()),
  );

/** Starts a bulk association of all qualifying wireless devices with a multicast group. Success means AWS accepted the request. */
export const makeStartBulkAssociateWirelessDeviceWithMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startBulkAssociateWirelessDeviceWithMulticastGroupOperation(),
    ),
  );

/** Starts a bulk disassociatin of all qualifying wireless devices from a multicast group. Success means AWS accepted the request. */
export const makeStartBulkDisassociateWirelessDeviceFromMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startBulkDisassociateWirelessDeviceFromMulticastGroupOperation(),
    ),
  );

/** Starts a FUOTA task. Success means AWS accepted the request. */
export const makeStartFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(startFuotaTaskOperation()),
  );

/** Starts a multicast group session. Success means AWS accepted the request. */
export const makeStartMulticastGroupSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startMulticastGroupSessionOperation(),
    ),
  );

/** Start import task for a single wireless device. */
export const makeStartSingleWirelessDeviceImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startSingleWirelessDeviceImportTaskOperation(),
    ),
  );

/** Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file. */
export const makeStartWirelessDeviceImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      startWirelessDeviceImportTaskOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(tagResourceOperation()),
  );

/** Simulates a provisioned device by sending an uplink data payload of Hello. */
export const makeTestWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(testWirelessDeviceOperation()),
  );

/** Removes one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(untagResourceOperation()),
  );

/** Updates properties of a destination. Success means AWS accepted the request. */
export const makeUpdateDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateDestinationOperation()),
  );

/** Update the event configuration based on resource types. Success means AWS accepted the request. */
export const makeUpdateEventConfigurationByResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateEventConfigurationByResourceTypesOperation(),
    ),
  );

/** Updates properties of a FUOTA task. Success means AWS accepted the request. */
export const makeUpdateFuotaTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateFuotaTaskOperation()),
  );

/** Set default log level, or log levels by resource types. This can be for wireless device, wireless gateway, or FUOTA task log options, and is used to control the log messages that'll be displayed in CloudWatch. Success means AWS accepted the request. */
export const makeUpdateLogLevelsByResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateLogLevelsByResourceTypesOperation(),
    ),
  );

/** Update the summary metric configuration. Success means AWS accepted the request. */
export const makeUpdateMetricConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateMetricConfigurationOperation()),
  );

/** Updates properties of a multicast group session. Success means AWS accepted the request. */
export const makeUpdateMulticastGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateMulticastGroupOperation()),
  );

/** Update network analyzer configuration. Success means AWS accepted the request. */
export const makeUpdateNetworkAnalyzerConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateNetworkAnalyzerConfigurationOperation(),
    ),
  );

/** Updates properties of a partner account. Success means AWS accepted the request. */
export const makeUpdatePartnerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updatePartnerAccountOperation()),
  );

/** Update the position information of a resource. Success means AWS accepted the request. */
export const makeUpdatePosition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updatePositionOperation()),
  );

/** Update the event configuration for a particular resource identifier. Success means AWS accepted the request. */
export const makeUpdateResourceEventConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateResourceEventConfigurationOperation(),
    ),
  );

/** Update the position information of a given wireless device or a wireless gateway resource. The position coordinates are based on the World Geodetic System (WGS84). Success means AWS accepted the request. */
export const makeUpdateResourcePosition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateResourcePositionOperation()),
  );

/** Updates properties of a wireless device. Success means AWS accepted the request. */
export const makeUpdateWirelessDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateWirelessDeviceOperation()),
  );

/** Update an import task to add more devices to the task. Success means AWS accepted the request. */
export const makeUpdateWirelessDeviceImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(
      updateWirelessDeviceImportTaskOperation(),
    ),
  );

/** Updates properties of a wireless gateway. Success means AWS accepted the request. */
export const makeUpdateWirelessGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTWirelessService)(updateWirelessGatewayOperation()),
  );

/** The makeIoTWirelessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTWirelessClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ioTWirelessService);
  const bindOperationPages = aws.bindOperationPages(ioTWirelessService);
  const listDestinationsOperationDefinition = listDestinationsOperation();
  const listDeviceProfilesOperationDefinition = listDeviceProfilesOperation();
  const listFuotaTasksOperationDefinition = listFuotaTasksOperation();
  const listMulticastGroupsOperationDefinition = listMulticastGroupsOperation();
  const listMulticastGroupsByFuotaTaskOperationDefinition =
    listMulticastGroupsByFuotaTaskOperation();
  const listNetworkAnalyzerConfigurationsOperationDefinition =
    listNetworkAnalyzerConfigurationsOperation();
  const listPositionConfigurationsOperationDefinition =
    listPositionConfigurationsOperation();
  const listQueuedMessagesOperationDefinition = listQueuedMessagesOperation();
  const listServiceProfilesOperationDefinition = listServiceProfilesOperation();
  const listWirelessDevicesOperationDefinition = listWirelessDevicesOperation();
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
    listEventConfigurations: bindOperation(listEventConfigurationsOperation()),
    /** Lists the FUOTA tasks registered to your AWS account. This call returns one page. Use listFuotaTasksPages to read subsequent pages. */
    listFuotaTasks: bindOperation(listFuotaTasksOperationDefinition),
    /** Lists the multicast groups registered to your AWS account. This call returns one page. Use listMulticastGroupsPages to read subsequent pages. */
    listMulticastGroups: bindOperation(listMulticastGroupsOperationDefinition),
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
    listServiceProfiles: bindOperation(listServiceProfilesOperationDefinition),
    /** Lists the tags (metadata) you have assigned to the resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** List of import tasks and summary information of onboarding status of devices in each import task. */
    listWirelessDeviceImportTasks: bindOperation(
      listWirelessDeviceImportTasksOperation(),
    ),
    /** Lists the wireless devices registered to your AWS account. This call returns one page. Use listWirelessDevicesPages to read subsequent pages. */
    listWirelessDevices: bindOperation(listWirelessDevicesOperationDefinition),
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
    listFuotaTasksPages: bindOperationPages(listFuotaTasksOperationDefinition),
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
});
