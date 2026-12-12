import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateAccountAssociationRequest as Schemas_CreateAccountAssociationRequest,
  CreateAccountAssociationResponseContent as Schemas_CreateAccountAssociationResponseContent,
  CreateCloudConnectorRequest as Schemas_CreateCloudConnectorRequest,
  CreateCloudConnectorResponseContent as Schemas_CreateCloudConnectorResponseContent,
  CreateConnectorDestinationRequest as Schemas_CreateConnectorDestinationRequest,
  CreateConnectorDestinationResponseContent as Schemas_CreateConnectorDestinationResponseContent,
  CreateCredentialLockerRequest as Schemas_CreateCredentialLockerRequest,
  CreateCredentialLockerResponseContent as Schemas_CreateCredentialLockerResponseContent,
  CreateDestinationRequest as Schemas_CreateDestinationRequest,
  CreateDestinationResponseContent as Schemas_CreateDestinationResponseContent,
  CreateEventLogConfigurationRequest as Schemas_CreateEventLogConfigurationRequest,
  CreateEventLogConfigurationResponseContent as Schemas_CreateEventLogConfigurationResponseContent,
  CreateManagedThingRequest as Schemas_CreateManagedThingRequest,
  CreateManagedThingResponseContent as Schemas_CreateManagedThingResponseContent,
  CreateNotificationConfigurationRequest as Schemas_CreateNotificationConfigurationRequest,
  CreateNotificationConfigurationResponseContent as Schemas_CreateNotificationConfigurationResponseContent,
  CreateOtaTaskConfigurationRequest as Schemas_CreateOtaTaskConfigurationRequest,
  CreateOtaTaskConfigurationResponseContent as Schemas_CreateOtaTaskConfigurationResponseContent,
  CreateOtaTaskRequest as Schemas_CreateOtaTaskRequest,
  CreateOtaTaskResponseContent as Schemas_CreateOtaTaskResponseContent,
  CreateProvisioningProfileRequest as Schemas_CreateProvisioningProfileRequest,
  CreateProvisioningProfileResponseContent as Schemas_CreateProvisioningProfileResponseContent,
  DeleteAccountAssociationRequest as Schemas_DeleteAccountAssociationRequest,
  DeleteCloudConnectorRequest as Schemas_DeleteCloudConnectorRequest,
  DeleteConnectorDestinationRequest as Schemas_DeleteConnectorDestinationRequest,
  DeleteCredentialLockerRequest as Schemas_DeleteCredentialLockerRequest,
  DeleteDestinationRequest as Schemas_DeleteDestinationRequest,
  DeleteEventLogConfigurationRequest as Schemas_DeleteEventLogConfigurationRequest,
  DeleteManagedThingRequest as Schemas_DeleteManagedThingRequest,
  DeleteNotificationConfigurationRequest as Schemas_DeleteNotificationConfigurationRequest,
  DeleteOtaTaskConfigurationRequest as Schemas_DeleteOtaTaskConfigurationRequest,
  DeleteOtaTaskRequest as Schemas_DeleteOtaTaskRequest,
  DeleteProvisioningProfileRequest as Schemas_DeleteProvisioningProfileRequest,
  DeregisterAccountAssociationRequest as Schemas_DeregisterAccountAssociationRequest,
  GetAccountAssociationRequest as Schemas_GetAccountAssociationRequest,
  GetAccountAssociationResponseContent as Schemas_GetAccountAssociationResponseContent,
  GetCloudConnectorRequest as Schemas_GetCloudConnectorRequest,
  GetCloudConnectorResponseContent as Schemas_GetCloudConnectorResponseContent,
  GetConnectorDestinationRequest as Schemas_GetConnectorDestinationRequest,
  GetConnectorDestinationResponseContent as Schemas_GetConnectorDestinationResponseContent,
  GetCredentialLockerRequest as Schemas_GetCredentialLockerRequest,
  GetCredentialLockerResponseContent as Schemas_GetCredentialLockerResponseContent,
  GetCustomEndpointRequest as Schemas_GetCustomEndpointRequest,
  GetCustomEndpointResponseContent as Schemas_GetCustomEndpointResponseContent,
  GetDefaultEncryptionConfigurationRequest as Schemas_GetDefaultEncryptionConfigurationRequest,
  GetDefaultEncryptionConfigurationResponseContent as Schemas_GetDefaultEncryptionConfigurationResponseContent,
  GetDestinationRequest as Schemas_GetDestinationRequest,
  GetDestinationResponseContent as Schemas_GetDestinationResponseContent,
  GetDeviceDiscoveryRequest as Schemas_GetDeviceDiscoveryRequest,
  GetDeviceDiscoveryResponseContent as Schemas_GetDeviceDiscoveryResponseContent,
  GetEventLogConfigurationRequest as Schemas_GetEventLogConfigurationRequest,
  GetEventLogConfigurationResponseContent as Schemas_GetEventLogConfigurationResponseContent,
  GetHubConfigurationRequest as Schemas_GetHubConfigurationRequest,
  GetHubConfigurationResponseContent as Schemas_GetHubConfigurationResponseContent,
  GetManagedThingCapabilitiesRequest as Schemas_GetManagedThingCapabilitiesRequest,
  GetManagedThingCapabilitiesResponseContent as Schemas_GetManagedThingCapabilitiesResponseContent,
  GetManagedThingCertificateRequest as Schemas_GetManagedThingCertificateRequest,
  GetManagedThingCertificateResponseContent as Schemas_GetManagedThingCertificateResponseContent,
  GetManagedThingConnectivityDataRequest as Schemas_GetManagedThingConnectivityDataRequest,
  GetManagedThingConnectivityDataResponseContent as Schemas_GetManagedThingConnectivityDataResponseContent,
  GetManagedThingMetaDataRequest as Schemas_GetManagedThingMetaDataRequest,
  GetManagedThingMetaDataResponseContent as Schemas_GetManagedThingMetaDataResponseContent,
  GetManagedThingRequest as Schemas_GetManagedThingRequest,
  GetManagedThingResponseContent as Schemas_GetManagedThingResponseContent,
  GetManagedThingStateRequest as Schemas_GetManagedThingStateRequest,
  GetManagedThingStateResponseContent as Schemas_GetManagedThingStateResponseContent,
  GetNotificationConfigurationRequest as Schemas_GetNotificationConfigurationRequest,
  GetNotificationConfigurationResponseContent as Schemas_GetNotificationConfigurationResponseContent,
  GetOtaTaskConfigurationRequest as Schemas_GetOtaTaskConfigurationRequest,
  GetOtaTaskConfigurationResponseContent as Schemas_GetOtaTaskConfigurationResponseContent,
  GetOtaTaskRequest as Schemas_GetOtaTaskRequest,
  GetOtaTaskResponseContent as Schemas_GetOtaTaskResponseContent,
  GetProvisioningProfileRequest as Schemas_GetProvisioningProfileRequest,
  GetProvisioningProfileResponseContent as Schemas_GetProvisioningProfileResponseContent,
  GetRuntimeLogConfigurationRequest as Schemas_GetRuntimeLogConfigurationRequest,
  GetRuntimeLogConfigurationResponseContent as Schemas_GetRuntimeLogConfigurationResponseContent,
  GetSchemaVersionRequest as Schemas_GetSchemaVersionRequest,
  GetSchemaVersionResponseContent as Schemas_GetSchemaVersionResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  InternalServerException as Schemas_InternalServerException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAccountAssociationsRequest as Schemas_ListAccountAssociationsRequest,
  ListAccountAssociationsResponseContent as Schemas_ListAccountAssociationsResponseContent,
  ListCloudConnectorsRequest as Schemas_ListCloudConnectorsRequest,
  ListCloudConnectorsResponseContent as Schemas_ListCloudConnectorsResponseContent,
  ListConnectorDestinationsRequest as Schemas_ListConnectorDestinationsRequest,
  ListConnectorDestinationsResponseContent as Schemas_ListConnectorDestinationsResponseContent,
  ListCredentialLockersRequest as Schemas_ListCredentialLockersRequest,
  ListCredentialLockersResponseContent as Schemas_ListCredentialLockersResponseContent,
  ListDestinationsRequest as Schemas_ListDestinationsRequest,
  ListDestinationsResponseContent as Schemas_ListDestinationsResponseContent,
  ListDeviceDiscoveriesRequest as Schemas_ListDeviceDiscoveriesRequest,
  ListDeviceDiscoveriesResponseContent as Schemas_ListDeviceDiscoveriesResponseContent,
  ListDiscoveredDevicesRequest as Schemas_ListDiscoveredDevicesRequest,
  ListDiscoveredDevicesResponseContent as Schemas_ListDiscoveredDevicesResponseContent,
  ListEventLogConfigurationsRequest as Schemas_ListEventLogConfigurationsRequest,
  ListEventLogConfigurationsResponseContent as Schemas_ListEventLogConfigurationsResponseContent,
  ListManagedThingAccountAssociationsRequest as Schemas_ListManagedThingAccountAssociationsRequest,
  ListManagedThingAccountAssociationsResponseContent as Schemas_ListManagedThingAccountAssociationsResponseContent,
  ListManagedThingSchemasRequest as Schemas_ListManagedThingSchemasRequest,
  ListManagedThingSchemasResponseContent as Schemas_ListManagedThingSchemasResponseContent,
  ListManagedThingsRequest as Schemas_ListManagedThingsRequest,
  ListManagedThingsResponseContent as Schemas_ListManagedThingsResponseContent,
  ListNotificationConfigurationsRequest as Schemas_ListNotificationConfigurationsRequest,
  ListNotificationConfigurationsResponseContent as Schemas_ListNotificationConfigurationsResponseContent,
  ListOtaTaskConfigurationsRequest as Schemas_ListOtaTaskConfigurationsRequest,
  ListOtaTaskConfigurationsResponseContent as Schemas_ListOtaTaskConfigurationsResponseContent,
  ListOtaTaskExecutionsRequest as Schemas_ListOtaTaskExecutionsRequest,
  ListOtaTaskExecutionsResponseContent as Schemas_ListOtaTaskExecutionsResponseContent,
  ListOtaTasksRequest as Schemas_ListOtaTasksRequest,
  ListOtaTasksResponseContent as Schemas_ListOtaTasksResponseContent,
  ListProvisioningProfilesRequest as Schemas_ListProvisioningProfilesRequest,
  ListProvisioningProfilesResponseContent as Schemas_ListProvisioningProfilesResponseContent,
  ListSchemaVersionsRequest as Schemas_ListSchemaVersionsRequest,
  ListSchemaVersionsResponseContent as Schemas_ListSchemaVersionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutDefaultEncryptionConfigurationRequest as Schemas_PutDefaultEncryptionConfigurationRequest,
  PutDefaultEncryptionConfigurationResponseContent as Schemas_PutDefaultEncryptionConfigurationResponseContent,
  PutHubConfigurationRequest as Schemas_PutHubConfigurationRequest,
  PutHubConfigurationResponseContent as Schemas_PutHubConfigurationResponseContent,
  PutRuntimeLogConfigurationRequest as Schemas_PutRuntimeLogConfigurationRequest,
  RegisterAccountAssociationRequest as Schemas_RegisterAccountAssociationRequest,
  RegisterAccountAssociationResponseContent as Schemas_RegisterAccountAssociationResponseContent,
  RegisterCustomEndpointRequest as Schemas_RegisterCustomEndpointRequest,
  RegisterCustomEndpointResponseContent as Schemas_RegisterCustomEndpointResponseContent,
  ResetRuntimeLogConfigurationRequest as Schemas_ResetRuntimeLogConfigurationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendConnectorEventRequest as Schemas_SendConnectorEventRequest,
  SendConnectorEventResponseContent as Schemas_SendConnectorEventResponseContent,
  SendManagedThingCommandRequest as Schemas_SendManagedThingCommandRequest,
  SendManagedThingCommandResponseContent as Schemas_SendManagedThingCommandResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartAccountAssociationRefreshRequest as Schemas_StartAccountAssociationRefreshRequest,
  StartAccountAssociationRefreshResponseContent as Schemas_StartAccountAssociationRefreshResponseContent,
  StartDeviceDiscoveryRequest as Schemas_StartDeviceDiscoveryRequest,
  StartDeviceDiscoveryResponseContent as Schemas_StartDeviceDiscoveryResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountAssociationRequest as Schemas_UpdateAccountAssociationRequest,
  UpdateCloudConnectorRequest as Schemas_UpdateCloudConnectorRequest,
  UpdateConnectorDestinationRequest as Schemas_UpdateConnectorDestinationRequest,
  UpdateDestinationRequest as Schemas_UpdateDestinationRequest,
  UpdateEventLogConfigurationRequest as Schemas_UpdateEventLogConfigurationRequest,
  UpdateManagedThingRequest as Schemas_UpdateManagedThingRequest,
  UpdateNotificationConfigurationRequest as Schemas_UpdateNotificationConfigurationRequest,
  UpdateOtaTaskRequest as Schemas_UpdateOtaTaskRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ioTManagedIntegrationsService: AwsServiceDefinition = {
  service: "com.amazonaws.iotmanagedintegrations#IotManagedIntegrations",
  version: "2025-03-03",
  protocol: "restJson1",
  signingName: "iotmanagedintegrations",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotmanagedintegrations.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotmanagedintegrations.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotmanagedintegrations.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotmanagedintegrations.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotmanagedintegrations.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotmanagedintegrations.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotmanagedintegrations-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotmanagedintegrations-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotmanagedintegrations-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotmanagedintegrations-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotmanagedintegrations-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotmanagedintegrations-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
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
};

const ioTManagedIntegrationsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ioTManagedIntegrationsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ioTManagedIntegrationsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ioTManagedIntegrationsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTManagedIntegrationsErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const ioTManagedIntegrationsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTManagedIntegrationsErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const ioTManagedIntegrationsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTManagedIntegrationsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ioTManagedIntegrationsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const ioTManagedIntegrationsErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const ioTManagedIntegrationsErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const createAccountAssociationOperation = () =>
  ({
    name: "CreateAccountAssociation",
    method: "POST",
    path: "/account-associations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAccountAssociationRequest.mapFields(
        FxStruct_pick([
          "GeneralAuthorization",
          "Description",
          "ConnectorDestinationId",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateAccountAssociationRequest,
    output: Schemas_CreateAccountAssociationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createCloudConnectorOperation = () =>
  ({
    name: "CreateCloudConnector",
    method: "POST",
    path: "/cloud-connectors",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateCloudConnectorRequest.mapFields(
        FxStruct_pick([
          "Description",
          "EndpointType",
          "ClientToken",
          "EndpointConfig",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateCloudConnectorRequest,
    output: Schemas_CreateCloudConnectorResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createConnectorDestinationOperation = () =>
  ({
    name: "CreateConnectorDestination",
    method: "POST",
    path: "/connector-destinations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateConnectorDestinationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "SecretsManager",
          "CloudConnectorId",
          "AuthType",
          "AuthConfig",
          "ClientToken",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateConnectorDestinationRequest,
    output: Schemas_CreateConnectorDestinationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createCredentialLockerOperation = () =>
  ({
    name: "CreateCredentialLocker",
    method: "POST",
    path: "/credential-lockers",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateCredentialLockerRequest.mapFields(
        FxStruct_pick(["ClientToken", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateCredentialLockerRequest,
    output: Schemas_CreateCredentialLockerResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceQuotaExceededException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createDestinationOperation = () =>
  ({
    name: "CreateDestination",
    method: "POST",
    path: "/destinations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDestinationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "DeliveryDestinationArn",
          "ClientToken",
          "DeliveryDestinationType",
          "RoleArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDestinationRequest,
    output: Schemas_CreateDestinationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createEventLogConfigurationOperation = () =>
  ({
    name: "CreateEventLogConfiguration",
    method: "POST",
    path: "/event-log-configurations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEventLogConfigurationRequest.mapFields(
        FxStruct_pick([
          "ResourceId",
          "EventLogLevel",
          "ResourceType",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_CreateEventLogConfigurationRequest,
    output: Schemas_CreateEventLogConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceQuotaExceededException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createManagedThingOperation = () =>
  ({
    name: "CreateManagedThing",
    method: "POST",
    path: "/managed-things",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateManagedThingRequest.mapFields(
        FxStruct_pick([
          "Owner",
          "WiFiSimpleSetupConfiguration",
          "CapabilityReport",
          "CapabilitySchemas",
          "AuthenticationMaterialType",
          "AuthenticationMaterial",
          "Name",
          "Role",
          "Brand",
          "SerialNumber",
          "Capabilities",
          "MetaData",
          "Classification",
          "Model",
          "CredentialLockerId",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateManagedThingRequest,
    output: Schemas_CreateManagedThingResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createNotificationConfigurationOperation = () =>
  ({
    name: "CreateNotificationConfiguration",
    method: "POST",
    path: "/notification-configurations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["EventType", "DestinationName", "ClientToken", "Tags"]),
      ),
    },
    input: Schemas_CreateNotificationConfigurationRequest,
    output: Schemas_CreateNotificationConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createOtaTaskOperation = () =>
  ({
    name: "CreateOtaTask",
    method: "POST",
    path: "/ota-tasks",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateOtaTaskRequest.mapFields(
        FxStruct_pick([
          "OtaTaskExecutionRetryConfig",
          "Target",
          "Description",
          "OtaMechanism",
          "OtaTargetQueryString",
          "S3Url",
          "OtaSchedulingConfig",
          "OtaType",
          "Protocol",
          "ClientToken",
          "TaskConfigurationId",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateOtaTaskRequest,
    output: Schemas_CreateOtaTaskResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createOtaTaskConfigurationOperation = () =>
  ({
    name: "CreateOtaTaskConfiguration",
    method: "POST",
    path: "/ota-task-configurations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateOtaTaskConfigurationRequest.mapFields(
        FxStruct_pick(["PushConfig", "Description", "ClientToken", "Name"]),
      ),
    },
    input: Schemas_CreateOtaTaskConfigurationRequest,
    output: Schemas_CreateOtaTaskConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const createProvisioningProfileOperation = () =>
  ({
    name: "CreateProvisioningProfile",
    method: "POST",
    path: "/provisioning-profiles",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateProvisioningProfileRequest.mapFields(
        FxStruct_pick([
          "ProvisioningType",
          "CaCertificate",
          "ClaimCertificate",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateProvisioningProfileRequest,
    output: Schemas_CreateProvisioningProfileResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteAccountAssociationOperation = () =>
  ({
    name: "DeleteAccountAssociation",
    method: "DELETE",
    path: "/account-associations/:AccountAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAccountAssociationRequest.mapFields(
        FxStruct_pick(["AccountAssociationId"]),
      ),
    },
    input: Schemas_DeleteAccountAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteCloudConnectorOperation = () =>
  ({
    name: "DeleteCloudConnector",
    method: "DELETE",
    path: "/cloud-connectors/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCloudConnectorRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteCloudConnectorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteConnectorDestinationOperation = () =>
  ({
    name: "DeleteConnectorDestination",
    method: "DELETE",
    path: "/connector-destinations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectorDestinationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteConnectorDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteCredentialLockerOperation = () =>
  ({
    name: "DeleteCredentialLocker",
    method: "DELETE",
    path: "/credential-lockers/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCredentialLockerRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteCredentialLockerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteDestinationOperation = () =>
  ({
    name: "DeleteDestination",
    method: "DELETE",
    path: "/destinations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDestinationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeleteDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteEventLogConfigurationOperation = () =>
  ({
    name: "DeleteEventLogConfiguration",
    method: "DELETE",
    path: "/event-log-configurations/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventLogConfigurationRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteEventLogConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteManagedThingOperation = () =>
  ({
    name: "DeleteManagedThing",
    method: "DELETE",
    path: "/managed-things/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteManagedThingRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_DeleteManagedThingRequest.mapFields(
        FxStruct_pick(["Force"]),
      ),
    },
    input: Schemas_DeleteManagedThingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteNotificationConfigurationOperation = () =>
  ({
    name: "DeleteNotificationConfiguration",
    method: "DELETE",
    path: "/notification-configurations/:EventType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["EventType"]),
      ),
    },
    input: Schemas_DeleteNotificationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteOtaTaskOperation = () =>
  ({
    name: "DeleteOtaTask",
    method: "DELETE",
    path: "/ota-tasks/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteOtaTaskRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteOtaTaskRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorLimitExceededException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteOtaTaskConfigurationOperation = () =>
  ({
    name: "DeleteOtaTaskConfiguration",
    method: "DELETE",
    path: "/ota-task-configurations/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteOtaTaskConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteOtaTaskConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deleteProvisioningProfileOperation = () =>
  ({
    name: "DeleteProvisioningProfile",
    method: "DELETE",
    path: "/provisioning-profiles/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProvisioningProfileRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteProvisioningProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const deregisterAccountAssociationOperation = () =>
  ({
    name: "DeregisterAccountAssociation",
    method: "PUT",
    path: "/managed-thing-associations/deregister",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeregisterAccountAssociationRequest.mapFields(
        FxStruct_pick(["ManagedThingId", "AccountAssociationId"]),
      ),
    },
    input: Schemas_DeregisterAccountAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getAccountAssociationOperation = () =>
  ({
    name: "GetAccountAssociation",
    method: "GET",
    path: "/account-associations/:AccountAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccountAssociationRequest.mapFields(
        FxStruct_pick(["AccountAssociationId"]),
      ),
    },
    input: Schemas_GetAccountAssociationRequest,
    output: Schemas_GetAccountAssociationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getCloudConnectorOperation = () =>
  ({
    name: "GetCloudConnector",
    method: "GET",
    path: "/cloud-connectors/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCloudConnectorRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetCloudConnectorRequest,
    output: Schemas_GetCloudConnectorResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getConnectorDestinationOperation = () =>
  ({
    name: "GetConnectorDestination",
    method: "GET",
    path: "/connector-destinations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorDestinationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetConnectorDestinationRequest,
    output: Schemas_GetConnectorDestinationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getCredentialLockerOperation = () =>
  ({
    name: "GetCredentialLocker",
    method: "GET",
    path: "/credential-lockers/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCredentialLockerRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetCredentialLockerRequest,
    output: Schemas_GetCredentialLockerResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getCustomEndpointOperation = () =>
  ({
    name: "GetCustomEndpoint",
    method: "GET",
    path: "/custom-endpoint",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetCustomEndpointRequest,
    output: Schemas_GetCustomEndpointResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getDefaultEncryptionConfigurationOperation = () =>
  ({
    name: "GetDefaultEncryptionConfiguration",
    method: "GET",
    path: "/configuration/account/encryption",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDefaultEncryptionConfigurationRequest,
    output: Schemas_GetDefaultEncryptionConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalFailureException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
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
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getDeviceDiscoveryOperation = () =>
  ({
    name: "GetDeviceDiscovery",
    method: "GET",
    path: "/device-discoveries/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeviceDiscoveryRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetDeviceDiscoveryRequest,
    output: Schemas_GetDeviceDiscoveryResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getEventLogConfigurationOperation = () =>
  ({
    name: "GetEventLogConfiguration",
    method: "GET",
    path: "/event-log-configurations/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventLogConfigurationRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetEventLogConfigurationRequest,
    output: Schemas_GetEventLogConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getHubConfigurationOperation = () =>
  ({
    name: "GetHubConfiguration",
    method: "GET",
    path: "/hub-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetHubConfigurationRequest,
    output: Schemas_GetHubConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getManagedThingOperation = () =>
  ({
    name: "GetManagedThing",
    method: "GET",
    path: "/managed-things/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedThingRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetManagedThingRequest,
    output: Schemas_GetManagedThingResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getManagedThingCapabilitiesOperation = () =>
  ({
    name: "GetManagedThingCapabilities",
    method: "GET",
    path: "/managed-things-capabilities/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedThingCapabilitiesRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetManagedThingCapabilitiesRequest,
    output: Schemas_GetManagedThingCapabilitiesResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getManagedThingCertificateOperation = () =>
  ({
    name: "GetManagedThingCertificate",
    method: "GET",
    path: "/managed-things-certificate/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedThingCertificateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetManagedThingCertificateRequest,
    output: Schemas_GetManagedThingCertificateResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getManagedThingConnectivityDataOperation = () =>
  ({
    name: "GetManagedThingConnectivityData",
    method: "POST",
    path: "/managed-things-connectivity-data/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedThingConnectivityDataRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetManagedThingConnectivityDataRequest,
    output: Schemas_GetManagedThingConnectivityDataResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getManagedThingMetaDataOperation = () =>
  ({
    name: "GetManagedThingMetaData",
    method: "GET",
    path: "/managed-things-metadata/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedThingMetaDataRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetManagedThingMetaDataRequest,
    output: Schemas_GetManagedThingMetaDataResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getManagedThingStateOperation = () =>
  ({
    name: "GetManagedThingState",
    method: "GET",
    path: "/managed-thing-states/:ManagedThingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedThingStateRequest.mapFields(
        FxStruct_pick(["ManagedThingId"]),
      ),
    },
    input: Schemas_GetManagedThingStateRequest,
    output: Schemas_GetManagedThingStateResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalFailureException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getNotificationConfigurationOperation = () =>
  ({
    name: "GetNotificationConfiguration",
    method: "GET",
    path: "/notification-configurations/:EventType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["EventType"]),
      ),
    },
    input: Schemas_GetNotificationConfigurationRequest,
    output: Schemas_GetNotificationConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getOtaTaskOperation = () =>
  ({
    name: "GetOtaTask",
    method: "GET",
    path: "/ota-tasks/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOtaTaskRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetOtaTaskRequest,
    output: Schemas_GetOtaTaskResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getOtaTaskConfigurationOperation = () =>
  ({
    name: "GetOtaTaskConfiguration",
    method: "GET",
    path: "/ota-task-configurations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOtaTaskConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetOtaTaskConfigurationRequest,
    output: Schemas_GetOtaTaskConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getProvisioningProfileOperation = () =>
  ({
    name: "GetProvisioningProfile",
    method: "GET",
    path: "/provisioning-profiles/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProvisioningProfileRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetProvisioningProfileRequest,
    output: Schemas_GetProvisioningProfileResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getRuntimeLogConfigurationOperation = () =>
  ({
    name: "GetRuntimeLogConfiguration",
    method: "GET",
    path: "/runtime-log-configurations/:ManagedThingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRuntimeLogConfigurationRequest.mapFields(
        FxStruct_pick(["ManagedThingId"]),
      ),
    },
    input: Schemas_GetRuntimeLogConfigurationRequest,
    output: Schemas_GetRuntimeLogConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const getSchemaVersionOperation = () =>
  ({
    name: "GetSchemaVersion",
    method: "GET",
    path: "/schema-versions/:Type/:SchemaVersionedId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSchemaVersionRequest.mapFields(
        FxStruct_pick(["Type", "SchemaVersionedId"]),
      ),
      query: Schemas_GetSchemaVersionRequest.mapFields(
        FxStruct_pick(["Format"]),
      ),
    },
    input: Schemas_GetSchemaVersionRequest,
    output: Schemas_GetSchemaVersionResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listAccountAssociationsOperation = () =>
  ({
    name: "ListAccountAssociations",
    method: "GET",
    path: "/account-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccountAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ConnectorDestinationId"]),
      ),
    },
    input: Schemas_ListAccountAssociationsRequest,
    output: Schemas_ListAccountAssociationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listCloudConnectorsOperation = () =>
  ({
    name: "ListCloudConnectors",
    method: "GET",
    path: "/cloud-connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCloudConnectorsRequest.mapFields(
        FxStruct_pick(["Type", "NextToken", "LambdaArn", "MaxResults"]),
      ),
    },
    input: Schemas_ListCloudConnectorsRequest,
    output: Schemas_ListCloudConnectorsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listConnectorDestinationsOperation = () =>
  ({
    name: "ListConnectorDestinations",
    method: "GET",
    path: "/connector-destinations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorDestinationsRequest.mapFields(
        FxStruct_pick(["NextToken", "CloudConnectorId", "MaxResults"]),
      ),
    },
    input: Schemas_ListConnectorDestinationsRequest,
    output: Schemas_ListConnectorDestinationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listCredentialLockersOperation = () =>
  ({
    name: "ListCredentialLockers",
    method: "GET",
    path: "/credential-lockers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCredentialLockersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListCredentialLockersRequest,
    output: Schemas_ListCredentialLockersResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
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
      ),
    },
    input: Schemas_ListDestinationsRequest,
    output: Schemas_ListDestinationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listDeviceDiscoveriesOperation = () =>
  ({
    name: "ListDeviceDiscoveries",
    method: "GET",
    path: "/device-discoveries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeviceDiscoveriesRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "StatusFilter",
          "TypeFilter",
        ]),
      ),
    },
    input: Schemas_ListDeviceDiscoveriesRequest,
    output: Schemas_ListDeviceDiscoveriesResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listDiscoveredDevicesOperation = () =>
  ({
    name: "ListDiscoveredDevices",
    method: "GET",
    path: "/device-discoveries/:Identifier/devices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDiscoveredDevicesRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_ListDiscoveredDevicesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDiscoveredDevicesRequest,
    output: Schemas_ListDiscoveredDevicesResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listEventLogConfigurationsOperation = () =>
  ({
    name: "ListEventLogConfigurations",
    method: "GET",
    path: "/event-log-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventLogConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListEventLogConfigurationsRequest,
    output: Schemas_ListEventLogConfigurationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listManagedThingAccountAssociationsOperation = () =>
  ({
    name: "ListManagedThingAccountAssociations",
    method: "GET",
    path: "/managed-thing-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedThingAccountAssociationsRequest.mapFields(
        FxStruct_pick([
          "ManagedThingId",
          "NextToken",
          "MaxResults",
          "AccountAssociationId",
        ]),
      ),
    },
    input: Schemas_ListManagedThingAccountAssociationsRequest,
    output: Schemas_ListManagedThingAccountAssociationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listManagedThingSchemasOperation = () =>
  ({
    name: "ListManagedThingSchemas",
    method: "GET",
    path: "/managed-thing-schemas/:Identifier",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListManagedThingSchemasRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_ListManagedThingSchemasRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "EndpointIdFilter",
          "CapabilityIdFilter",
        ]),
      ),
    },
    input: Schemas_ListManagedThingSchemasRequest,
    output: Schemas_ListManagedThingSchemasResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listManagedThingsOperation = () =>
  ({
    name: "ListManagedThings",
    method: "GET",
    path: "/managed-things",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedThingsRequest.mapFields(
        FxStruct_pick([
          "ParentControllerIdentifierFilter",
          "OwnerFilter",
          "NextToken",
          "MaxResults",
          "ConnectorPolicyIdFilter",
          "ConnectorDestinationIdFilter",
          "ConnectorDeviceIdFilter",
          "SerialNumberFilter",
          "RoleFilter",
          "ProvisioningStatusFilter",
          "CredentialLockerFilter",
        ]),
      ),
    },
    input: Schemas_ListManagedThingsRequest,
    output: Schemas_ListManagedThingsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listNotificationConfigurationsOperation = () =>
  ({
    name: "ListNotificationConfigurations",
    method: "GET",
    path: "/notification-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNotificationConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListNotificationConfigurationsRequest,
    output: Schemas_ListNotificationConfigurationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listOtaTaskConfigurationsOperation = () =>
  ({
    name: "ListOtaTaskConfigurations",
    method: "GET",
    path: "/ota-task-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOtaTaskConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListOtaTaskConfigurationsRequest,
    output: Schemas_ListOtaTaskConfigurationsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listOtaTaskExecutionsOperation = () =>
  ({
    name: "ListOtaTaskExecutions",
    method: "GET",
    path: "/ota-tasks/:Identifier/devices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListOtaTaskExecutionsRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_ListOtaTaskExecutionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListOtaTaskExecutionsRequest,
    output: Schemas_ListOtaTaskExecutionsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listOtaTasksOperation = () =>
  ({
    name: "ListOtaTasks",
    method: "GET",
    path: "/ota-tasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOtaTasksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListOtaTasksRequest,
    output: Schemas_ListOtaTasksResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listProvisioningProfilesOperation = () =>
  ({
    name: "ListProvisioningProfiles",
    method: "GET",
    path: "/provisioning-profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProvisioningProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListProvisioningProfilesRequest,
    output: Schemas_ListProvisioningProfilesResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const listSchemaVersionsOperation = () =>
  ({
    name: "ListSchemaVersions",
    method: "GET",
    path: "/schema-versions/:Type",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSchemaVersionsRequest.mapFields(
        FxStruct_pick(["Type"]),
      ),
      query: Schemas_ListSchemaVersionsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "SchemaId",
          "Visibility",
          "Namespace",
          "SemanticVersion",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaId: "SchemaIdFilter",
          Visibility: "VisibilityFilter",
          Namespace: "NamespaceFilter",
          SemanticVersion: "SemanticVersionFilter",
        }),
      ),
    },
    input: Schemas_ListSchemaVersionsRequest,
    output: Schemas_ListSchemaVersionsResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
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
    errors: [
      ioTManagedIntegrationsErrorInvalidRequestException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
    ],
  }) as const;

const putDefaultEncryptionConfigurationOperation = () =>
  ({
    name: "PutDefaultEncryptionConfiguration",
    method: "POST",
    path: "/configuration/account/encryption",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_PutDefaultEncryptionConfigurationRequest.mapFields(
        FxStruct_pick(["kmsKeyArn", "encryptionType"]),
      ),
    },
    input: Schemas_PutDefaultEncryptionConfigurationRequest,
    output: Schemas_PutDefaultEncryptionConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalFailureException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const putHubConfigurationOperation = () =>
  ({
    name: "PutHubConfiguration",
    method: "PUT",
    path: "/hub-configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_PutHubConfigurationRequest.mapFields(
        FxStruct_pick(["HubTokenTimerExpirySettingInSeconds"]),
      ),
    },
    input: Schemas_PutHubConfigurationRequest,
    output: Schemas_PutHubConfigurationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const putRuntimeLogConfigurationOperation = () =>
  ({
    name: "PutRuntimeLogConfiguration",
    method: "PUT",
    path: "/runtime-log-configurations/:ManagedThingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutRuntimeLogConfigurationRequest.mapFields(
        FxStruct_pick(["ManagedThingId"]),
      ),
      payload: Schemas_PutRuntimeLogConfigurationRequest.mapFields(
        FxStruct_pick(["RuntimeLogConfigurations"]),
      ),
    },
    input: Schemas_PutRuntimeLogConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const registerAccountAssociationOperation = () =>
  ({
    name: "RegisterAccountAssociation",
    method: "PUT",
    path: "/managed-thing-associations/register",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_RegisterAccountAssociationRequest.mapFields(
        FxStruct_pick([
          "ManagedThingId",
          "DeviceDiscoveryId",
          "AccountAssociationId",
        ]),
      ),
    },
    input: Schemas_RegisterAccountAssociationRequest,
    output: Schemas_RegisterAccountAssociationResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const registerCustomEndpointOperation = () =>
  ({
    name: "RegisterCustomEndpoint",
    method: "POST",
    path: "/custom-endpoint",
    rest: {
      status: 201,
    },
    requestFields: {},
    input: Schemas_RegisterCustomEndpointRequest,
    output: Schemas_RegisterCustomEndpointResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const resetRuntimeLogConfigurationOperation = () =>
  ({
    name: "ResetRuntimeLogConfiguration",
    method: "DELETE",
    path: "/runtime-log-configurations/:ManagedThingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResetRuntimeLogConfigurationRequest.mapFields(
        FxStruct_pick(["ManagedThingId"]),
      ),
    },
    input: Schemas_ResetRuntimeLogConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const sendConnectorEventOperation = () =>
  ({
    name: "SendConnectorEvent",
    method: "POST",
    path: "/connector-event/:ConnectorId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_SendConnectorEventRequest.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
      payload: Schemas_SendConnectorEventRequest.mapFields(
        FxStruct_pick([
          "Message",
          "UserId",
          "OperationVersion",
          "DeviceDiscoveryId",
          "ConnectorDeviceId",
          "TraceId",
          "MatterEndpoint",
          "Operation",
          "Devices",
          "StatusCode",
        ]),
      ),
    },
    input: Schemas_SendConnectorEventRequest,
    output: Schemas_SendConnectorEventResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const sendManagedThingCommandOperation = () =>
  ({
    name: "SendManagedThingCommand",
    method: "POST",
    path: "/managed-things-command/:ManagedThingId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_SendManagedThingCommandRequest.mapFields(
        FxStruct_pick(["ManagedThingId"]),
      ),
      payload: Schemas_SendManagedThingCommandRequest.mapFields(
        FxStruct_pick([
          "Endpoints",
          "ConnectorAssociationId",
          "AccountAssociationId",
        ]),
      ),
    },
    input: Schemas_SendManagedThingCommandRequest,
    output: Schemas_SendManagedThingCommandResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const startAccountAssociationRefreshOperation = () =>
  ({
    name: "StartAccountAssociationRefresh",
    method: "POST",
    path: "/account-associations/:AccountAssociationId/refresh",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartAccountAssociationRefreshRequest.mapFields(
        FxStruct_pick(["AccountAssociationId"]),
      ),
    },
    input: Schemas_StartAccountAssociationRefreshRequest,
    output: Schemas_StartAccountAssociationRefreshResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const startDeviceDiscoveryOperation = () =>
  ({
    name: "StartDeviceDiscovery",
    method: "POST",
    path: "/device-discoveries",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartDeviceDiscoveryRequest.mapFields(
        FxStruct_pick([
          "ConnectorDeviceIdList",
          "ConnectorAssociationIdentifier",
          "DiscoveryType",
          "ClientToken",
          "Protocol",
          "EndDeviceIdentifier",
          "CustomProtocolDetail",
          "ControllerIdentifier",
          "AccountAssociationId",
          "AuthenticationMaterialType",
          "Tags",
          "AuthenticationMaterial",
        ]),
      ),
    },
    input: Schemas_StartDeviceDiscoveryRequest,
    output: Schemas_StartDeviceDiscoveryResponseContent,
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInvalidRequestException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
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
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInvalidRequestException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
    ],
  }) as const;

const updateAccountAssociationOperation = () =>
  ({
    name: "UpdateAccountAssociation",
    method: "PUT",
    path: "/account-associations/:AccountAssociationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateAccountAssociationRequest.mapFields(
        FxStruct_pick(["AccountAssociationId"]),
      ),
      payload: Schemas_UpdateAccountAssociationRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateAccountAssociationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateCloudConnectorOperation = () =>
  ({
    name: "UpdateCloudConnector",
    method: "PUT",
    path: "/cloud-connectors/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCloudConnectorRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateCloudConnectorRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateCloudConnectorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateConnectorDestinationOperation = () =>
  ({
    name: "UpdateConnectorDestination",
    method: "PUT",
    path: "/connector-destinations/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateConnectorDestinationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateConnectorDestinationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "SecretsManager",
          "AuthType",
          "AuthConfig",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateConnectorDestinationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateDestinationOperation = () =>
  ({
    name: "UpdateDestination",
    method: "PUT",
    path: "/destinations/:Name",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateDestinationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_UpdateDestinationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "DeliveryDestinationArn",
          "DeliveryDestinationType",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateDestinationRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateEventLogConfigurationOperation = () =>
  ({
    name: "UpdateEventLogConfiguration",
    method: "PATCH",
    path: "/event-log-configurations/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventLogConfigurationRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateEventLogConfigurationRequest.mapFields(
        FxStruct_pick(["EventLogLevel"]),
      ),
    },
    input: Schemas_UpdateEventLogConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateManagedThingOperation = () =>
  ({
    name: "UpdateManagedThing",
    method: "PUT",
    path: "/managed-things/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateManagedThingRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateManagedThingRequest.mapFields(
        FxStruct_pick([
          "Owner",
          "HubNetworkMode",
          "WiFiSimpleSetupConfiguration",
          "CapabilityReport",
          "CapabilitySchemas",
          "Name",
          "Brand",
          "SerialNumber",
          "Capabilities",
          "MetaData",
          "Classification",
          "Model",
          "CredentialLockerId",
        ]),
      ),
    },
    input: Schemas_UpdateManagedThingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorConflictException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorServiceUnavailableException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorUnauthorizedException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateNotificationConfigurationOperation = () =>
  ({
    name: "UpdateNotificationConfiguration",
    method: "PUT",
    path: "/notification-configurations/:EventType",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["EventType"]),
      ),
      payload: Schemas_UpdateNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["DestinationName"]),
      ),
    },
    input: Schemas_UpdateNotificationConfigurationRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

const updateOtaTaskOperation = () =>
  ({
    name: "UpdateOtaTask",
    method: "PUT",
    path: "/ota-tasks/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateOtaTaskRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateOtaTaskRequest.mapFields(
        FxStruct_pick(["Description", "TaskConfigurationId"]),
      ),
    },
    input: Schemas_UpdateOtaTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTManagedIntegrationsErrorAccessDeniedException,
      ioTManagedIntegrationsErrorInternalServerException,
      ioTManagedIntegrationsErrorResourceNotFoundException,
      ioTManagedIntegrationsErrorThrottlingException,
      ioTManagedIntegrationsErrorValidationException,
    ],
  }) as const;

/** Creates a new account association via the destination id. */
export const makeCreateAccountAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createAccountAssociationOperation(),
    ),
  );

/** Creates a C2C (cloud-to-cloud) connector. */
export const makeCreateCloudConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createCloudConnectorOperation(),
    ),
  );

/** Create a connector destination for connecting a cloud-to-cloud (C2C) connector to the customer's Amazon Web Services account. */
export const makeCreateConnectorDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createConnectorDestinationOperation(),
    ),
  );

/** Create a credential locker. */
export const makeCreateCredentialLocker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createCredentialLockerOperation(),
    ),
  );

/** Create a notification destination such as Kinesis Data Streams that receive events and notifications from Managed integrations. Managed integrations uses the destination to determine where to deliver notifications. */
export const makeCreateDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createDestinationOperation(),
    ),
  );

/** Set the event log configuration for the account, resource type, or specific resource. */
export const makeCreateEventLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createEventLogConfigurationOperation(),
    ),
  );

/** Creates a managed thing. A managed thing contains the device identifier, protocol supported, and capabilities of the device in a data model format defined by Managed integrations. */
export const makeCreateManagedThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createManagedThingOperation(),
    ),
  );

/** Creates a notification configuration. A configuration is a connection between an event type and a destination that you have already created. */
export const makeCreateNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createNotificationConfigurationOperation(),
    ),
  );

/** Create an over-the-air (OTA) task to target a device. */
export const makeCreateOtaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(createOtaTaskOperation()),
  );

/** Create a configuraiton for the over-the-air (OTA) task. */
export const makeCreateOtaTaskConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createOtaTaskConfigurationOperation(),
    ),
  );

/** Create a provisioning profile for executing device provisioning flows. The provisioning profile is a document that defines the set of resources and policies applied to a device during the provisioning process. */
export const makeCreateProvisioningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      createProvisioningProfileOperation(),
    ),
  );

/** Remove a third-party account association for an end user. Success means AWS accepted the request. */
export const makeDeleteAccountAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteAccountAssociationOperation(),
    ),
  );

/** Delete a cloud connector. Success means AWS accepted the request. */
export const makeDeleteCloudConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteCloudConnectorOperation(),
    ),
  );

/** Delete a connector destination linked to a cloud-to-cloud (C2C) connector. Success means AWS accepted the request. */
export const makeDeleteConnectorDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteConnectorDestinationOperation(),
    ),
  );

/** Delete a credential locker. Success means AWS accepted the request. */
export const makeDeleteCredentialLocker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteCredentialLockerOperation(),
    ),
  );

/** Deletes a notification destination specified by name. Success means AWS accepted the request. */
export const makeDeleteDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteDestinationOperation(),
    ),
  );

/** Delete an event log configuration. Success means AWS accepted the request. */
export const makeDeleteEventLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteEventLogConfigurationOperation(),
    ),
  );

/** Delete a managed thing. For direct-connected and hub-connected devices connecting with Managed integrations via a controller, all of the devices connected to it will have their status changed to PENDING. It is not possible to remove a cloud-to-cloud device. Success means AWS accepted the request. */
export const makeDeleteManagedThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteManagedThingOperation(),
    ),
  );

/** Deletes a notification configuration. Success means AWS accepted the request. */
export const makeDeleteNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteNotificationConfigurationOperation(),
    ),
  );

/** Delete the over-the-air (OTA) task. Success means AWS accepted the request. */
export const makeDeleteOtaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(deleteOtaTaskOperation()),
  );

/** Delete the over-the-air (OTA) task configuration. Success means AWS accepted the request. */
export const makeDeleteOtaTaskConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteOtaTaskConfigurationOperation(),
    ),
  );

/** Delete a provisioning profile. Success means AWS accepted the request. */
export const makeDeleteProvisioningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deleteProvisioningProfileOperation(),
    ),
  );

/** Deregister an account association from a managed thing. Success means AWS accepted the request. */
export const makeDeregisterAccountAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      deregisterAccountAssociationOperation(),
    ),
  );

/** Get an account association for an Amazon Web Services account linked to a customer-managed destination. */
export const makeGetAccountAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getAccountAssociationOperation(),
    ),
  );

/** Get configuration details for a cloud connector. */
export const makeGetCloudConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getCloudConnectorOperation(),
    ),
  );

/** Get connector destination details linked to a cloud-to-cloud (C2C) connector. */
export const makeGetConnectorDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getConnectorDestinationOperation(),
    ),
  );

/** Get information on an existing credential locker */
export const makeGetCredentialLocker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getCredentialLockerOperation(),
    ),
  );

/** Returns the IoT managed integrations custom endpoint. */
export const makeGetCustomEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getCustomEndpointOperation(),
    ),
  );

/** Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified region. For more information, see Key management in the AWS IoT SiteWise User Guide. */
export const makeGetDefaultEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getDefaultEncryptionConfigurationOperation(),
    ),
  );

/** Gets a destination by name. */
export const makeGetDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(getDestinationOperation()),
  );

/** Get the current state of a device discovery. */
export const makeGetDeviceDiscovery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getDeviceDiscoveryOperation(),
    ),
  );

/** Get an event log configuration. */
export const makeGetEventLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getEventLogConfigurationOperation(),
    ),
  );

/** Get a hub configuration. */
export const makeGetHubConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getHubConfigurationOperation(),
    ),
  );

/** Get details of a managed thing including its attributes and capabilities. */
export const makeGetManagedThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getManagedThingOperation(),
    ),
  );

/** Get the capabilities for a managed thing using the device ID. */
export const makeGetManagedThingCapabilities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getManagedThingCapabilitiesOperation(),
    ),
  );

/** Retrieves the certificate PEM for a managed IoT thing. */
export const makeGetManagedThingCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getManagedThingCertificateOperation(),
    ),
  );

/** Get the connectivity status of a managed thing. */
export const makeGetManagedThingConnectivityData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getManagedThingConnectivityDataOperation(),
    ),
  );

/** Get the metadata information for a managed thing. */
export const makeGetManagedThingMetaData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getManagedThingMetaDataOperation(),
    ),
  );

/** Returns the managed thing state for the given device Id. */
export const makeGetManagedThingState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getManagedThingStateOperation(),
    ),
  );

/** Get a notification configuration for a specified event type. */
export const makeGetNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getNotificationConfigurationOperation(),
    ),
  );

/** Get details of the over-the-air (OTA) task by its task id. */
export const makeGetOtaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(getOtaTaskOperation()),
  );

/** Get a configuraiton for the over-the-air (OTA) task. */
export const makeGetOtaTaskConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getOtaTaskConfigurationOperation(),
    ),
  );

/** Get details of a provisioning profile. */
export const makeGetProvisioningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getProvisioningProfileOperation(),
    ),
  );

/** Get the runtime log configuration for a specific managed thing. */
export const makeGetRuntimeLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getRuntimeLogConfigurationOperation(),
    ),
  );

/** Gets a schema version with the provided information. */
export const makeGetSchemaVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      getSchemaVersionOperation(),
    ),
  );

/** Lists all account associations, with optional filtering by connector destination ID. This call returns one page. Use listAccountAssociationsPages to read subsequent pages. */
export const makeListAccountAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listAccountAssociationsOperation(),
    ),
  );

/** Returns a list of connectors filtered by its Lambda Amazon Resource Name (ARN) and type. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
export const makeListCloudConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listCloudConnectorsOperation(),
    ),
  );

/** Lists all connector destinations, with optional filtering by cloud connector ID. This call returns one page. Use listConnectorDestinationsPages to read subsequent pages. */
export const makeListConnectorDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listConnectorDestinationsOperation(),
    ),
  );

/** List information on an existing credential locker. This call returns one page. Use listCredentialLockersPages to read subsequent pages. */
export const makeListCredentialLockers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listCredentialLockersOperation(),
    ),
  );

/** List all notification destinations. This call returns one page. Use listDestinationsPages to read subsequent pages. */
export const makeListDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listDestinationsOperation(),
    ),
  );

/** Lists all device discovery tasks, with optional filtering by type and status. This call returns one page. Use listDeviceDiscoveriesPages to read subsequent pages. */
export const makeListDeviceDiscoveries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listDeviceDiscoveriesOperation(),
    ),
  );

/** Lists all devices discovered during a specific device discovery task. This call returns one page. Use listDiscoveredDevicesPages to read subsequent pages. */
export const makeListDiscoveredDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listDiscoveredDevicesOperation(),
    ),
  );

/** List all event log configurations for an account. This call returns one page. Use listEventLogConfigurationsPages to read subsequent pages. */
export const makeListEventLogConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listEventLogConfigurationsOperation(),
    ),
  );

/** Lists all account associations for a specific managed thing. This call returns one page. Use listManagedThingAccountAssociationsPages to read subsequent pages. */
export const makeListManagedThingAccountAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listManagedThingAccountAssociationsOperation(),
    ),
  );

/** List schemas associated with a managed thing. This call returns one page. Use listManagedThingSchemasPages to read subsequent pages. */
export const makeListManagedThingSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listManagedThingSchemasOperation(),
    ),
  );

/** Listing all managed things with provision for filters. This call returns one page. Use listManagedThingsPages to read subsequent pages. */
export const makeListManagedThings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listManagedThingsOperation(),
    ),
  );

/** List all notification configurations. This call returns one page. Use listNotificationConfigurationsPages to read subsequent pages. */
export const makeListNotificationConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listNotificationConfigurationsOperation(),
    ),
  );

/** List all of the over-the-air (OTA) task configurations. This call returns one page. Use listOtaTaskConfigurationsPages to read subsequent pages. */
export const makeListOtaTaskConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listOtaTaskConfigurationsOperation(),
    ),
  );

/** List all of the over-the-air (OTA) task executions. This call returns one page. Use listOtaTaskExecutionsPages to read subsequent pages. */
export const makeListOtaTaskExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listOtaTaskExecutionsOperation(),
    ),
  );

/** List all of the over-the-air (OTA) tasks. This call returns one page. Use listOtaTasksPages to read subsequent pages. */
export const makeListOtaTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(listOtaTasksOperation()),
  );

/** List the provisioning profiles within the Amazon Web Services account. This call returns one page. Use listProvisioningProfilesPages to read subsequent pages. */
export const makeListProvisioningProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listProvisioningProfilesOperation(),
    ),
  );

/** Lists schema versions with the provided information. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
export const makeListSchemaVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listSchemaVersionsOperation(),
    ),
  );

/** Lists the tags for a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Sets the default encryption configuration for the Amazon Web Services account. For more information, see Key management in the AWS IoT SiteWise User Guide. */
export const makePutDefaultEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      putDefaultEncryptionConfigurationOperation(),
    ),
  );

/** Update a hub configuration. */
export const makePutHubConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      putHubConfigurationOperation(),
    ),
  );

/** Set the runtime log configuration for a specific managed thing. Success means AWS accepted the request. */
export const makePutRuntimeLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      putRuntimeLogConfigurationOperation(),
    ),
  );

/** Registers an account association with a managed thing, establishing a connection between a device and a third-party account. */
export const makeRegisterAccountAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      registerAccountAssociationOperation(),
    ),
  );

/** Customers can request IoT managed integrations to manage the server trust for them or bring their own external server trusts for the custom domain. Returns an IoT managed integrations endpoint. */
export const makeRegisterCustomEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      registerCustomEndpointOperation(),
    ),
  );

/** Reset a runtime log configuration for a specific managed thing. Success means AWS accepted the request. */
export const makeResetRuntimeLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      resetRuntimeLogConfigurationOperation(),
    ),
  );

/** Relays third-party device events for a connector such as a new device or a device state change event. */
export const makeSendConnectorEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      sendConnectorEventOperation(),
    ),
  );

/** Send the command to the device represented by the managed thing. */
export const makeSendManagedThingCommand = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      sendManagedThingCommandOperation(),
    ),
  );

/** Initiates a refresh of an existing account association to update its authorization and connection status. */
export const makeStartAccountAssociationRefresh = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      startAccountAssociationRefreshOperation(),
    ),
  );

/** This API is used to start device discovery for hub-connected and third-party-connected devices. The authentication material (install code) is delivered as a message to the controller instructing it to start the discovery. */
export const makeStartDeviceDiscovery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      startDeviceDiscoveryOperation(),
    ),
  );

/** Adds tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(tagResourceOperation()),
  );

/** Removes tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(untagResourceOperation()),
  );

/** Updates the properties of an existing account association. Success means AWS accepted the request. */
export const makeUpdateAccountAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateAccountAssociationOperation(),
    ),
  );

/** Update an existing cloud connector. Success means AWS accepted the request. */
export const makeUpdateCloudConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateCloudConnectorOperation(),
    ),
  );

/** Updates the properties of an existing connector destination. Success means AWS accepted the request. */
export const makeUpdateConnectorDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateConnectorDestinationOperation(),
    ),
  );

/** Update a destination specified by name. Success means AWS accepted the request. */
export const makeUpdateDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateDestinationOperation(),
    ),
  );

/** Update an event log configuration by log configuration ID. Success means AWS accepted the request. */
export const makeUpdateEventLogConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateEventLogConfigurationOperation(),
    ),
  );

/** Update the attributes and capabilities associated with a managed thing. Success means AWS accepted the request. */
export const makeUpdateManagedThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateManagedThingOperation(),
    ),
  );

/** Update a notification configuration. Success means AWS accepted the request. */
export const makeUpdateNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(
      updateNotificationConfigurationOperation(),
    ),
  );

/** Update an over-the-air (OTA) task. Success means AWS accepted the request. */
export const makeUpdateOtaTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTManagedIntegrationsService)(updateOtaTaskOperation()),
  );

/** The makeIoTManagedIntegrationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTManagedIntegrationsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTManagedIntegrationsService);
    const bindOperationPages = aws.bindOperationPages(
      ioTManagedIntegrationsService,
    );
    const listAccountAssociationsOperationDefinition =
      listAccountAssociationsOperation();
    const listCloudConnectorsOperationDefinition =
      listCloudConnectorsOperation();
    const listConnectorDestinationsOperationDefinition =
      listConnectorDestinationsOperation();
    const listCredentialLockersOperationDefinition =
      listCredentialLockersOperation();
    const listDestinationsOperationDefinition = listDestinationsOperation();
    const listDeviceDiscoveriesOperationDefinition =
      listDeviceDiscoveriesOperation();
    const listDiscoveredDevicesOperationDefinition =
      listDiscoveredDevicesOperation();
    const listEventLogConfigurationsOperationDefinition =
      listEventLogConfigurationsOperation();
    const listManagedThingAccountAssociationsOperationDefinition =
      listManagedThingAccountAssociationsOperation();
    const listManagedThingSchemasOperationDefinition =
      listManagedThingSchemasOperation();
    const listManagedThingsOperationDefinition = listManagedThingsOperation();
    const listNotificationConfigurationsOperationDefinition =
      listNotificationConfigurationsOperation();
    const listOtaTaskConfigurationsOperationDefinition =
      listOtaTaskConfigurationsOperation();
    const listOtaTaskExecutionsOperationDefinition =
      listOtaTaskExecutionsOperation();
    const listOtaTasksOperationDefinition = listOtaTasksOperation();
    const listProvisioningProfilesOperationDefinition =
      listProvisioningProfilesOperation();
    const listSchemaVersionsOperationDefinition = listSchemaVersionsOperation();
    return {
      /** Creates a new account association via the destination id. */
      createAccountAssociation: bindOperation(
        createAccountAssociationOperation(),
      ),
      /** Creates a C2C (cloud-to-cloud) connector. */
      createCloudConnector: bindOperation(createCloudConnectorOperation()),
      /** Create a connector destination for connecting a cloud-to-cloud (C2C) connector to the customer's Amazon Web Services account. */
      createConnectorDestination: bindOperation(
        createConnectorDestinationOperation(),
      ),
      /** Create a credential locker. */
      createCredentialLocker: bindOperation(createCredentialLockerOperation()),
      /** Create a notification destination such as Kinesis Data Streams that receive events and notifications from Managed integrations. Managed integrations uses the destination to determine where to deliver notifications. */
      createDestination: bindOperation(createDestinationOperation()),
      /** Set the event log configuration for the account, resource type, or specific resource. */
      createEventLogConfiguration: bindOperation(
        createEventLogConfigurationOperation(),
      ),
      /** Creates a managed thing. A managed thing contains the device identifier, protocol supported, and capabilities of the device in a data model format defined by Managed integrations. */
      createManagedThing: bindOperation(createManagedThingOperation()),
      /** Creates a notification configuration. A configuration is a connection between an event type and a destination that you have already created. */
      createNotificationConfiguration: bindOperation(
        createNotificationConfigurationOperation(),
      ),
      /** Create an over-the-air (OTA) task to target a device. */
      createOtaTask: bindOperation(createOtaTaskOperation()),
      /** Create a configuraiton for the over-the-air (OTA) task. */
      createOtaTaskConfiguration: bindOperation(
        createOtaTaskConfigurationOperation(),
      ),
      /** Create a provisioning profile for executing device provisioning flows. The provisioning profile is a document that defines the set of resources and policies applied to a device during the provisioning process. */
      createProvisioningProfile: bindOperation(
        createProvisioningProfileOperation(),
      ),
      /** Remove a third-party account association for an end user. Success means AWS accepted the request. */
      deleteAccountAssociation: bindOperation(
        deleteAccountAssociationOperation(),
      ),
      /** Delete a cloud connector. Success means AWS accepted the request. */
      deleteCloudConnector: bindOperation(deleteCloudConnectorOperation()),
      /** Delete a connector destination linked to a cloud-to-cloud (C2C) connector. Success means AWS accepted the request. */
      deleteConnectorDestination: bindOperation(
        deleteConnectorDestinationOperation(),
      ),
      /** Delete a credential locker. Success means AWS accepted the request. */
      deleteCredentialLocker: bindOperation(deleteCredentialLockerOperation()),
      /** Deletes a notification destination specified by name. Success means AWS accepted the request. */
      deleteDestination: bindOperation(deleteDestinationOperation()),
      /** Delete an event log configuration. Success means AWS accepted the request. */
      deleteEventLogConfiguration: bindOperation(
        deleteEventLogConfigurationOperation(),
      ),
      /** Delete a managed thing. For direct-connected and hub-connected devices connecting with Managed integrations via a controller, all of the devices connected to it will have their status changed to PENDING. It is not possible to remove a cloud-to-cloud device. Success means AWS accepted the request. */
      deleteManagedThing: bindOperation(deleteManagedThingOperation()),
      /** Deletes a notification configuration. Success means AWS accepted the request. */
      deleteNotificationConfiguration: bindOperation(
        deleteNotificationConfigurationOperation(),
      ),
      /** Delete the over-the-air (OTA) task. Success means AWS accepted the request. */
      deleteOtaTask: bindOperation(deleteOtaTaskOperation()),
      /** Delete the over-the-air (OTA) task configuration. Success means AWS accepted the request. */
      deleteOtaTaskConfiguration: bindOperation(
        deleteOtaTaskConfigurationOperation(),
      ),
      /** Delete a provisioning profile. Success means AWS accepted the request. */
      deleteProvisioningProfile: bindOperation(
        deleteProvisioningProfileOperation(),
      ),
      /** Deregister an account association from a managed thing. Success means AWS accepted the request. */
      deregisterAccountAssociation: bindOperation(
        deregisterAccountAssociationOperation(),
      ),
      /** Get an account association for an Amazon Web Services account linked to a customer-managed destination. */
      getAccountAssociation: bindOperation(getAccountAssociationOperation()),
      /** Get configuration details for a cloud connector. */
      getCloudConnector: bindOperation(getCloudConnectorOperation()),
      /** Get connector destination details linked to a cloud-to-cloud (C2C) connector. */
      getConnectorDestination: bindOperation(
        getConnectorDestinationOperation(),
      ),
      /** Get information on an existing credential locker */
      getCredentialLocker: bindOperation(getCredentialLockerOperation()),
      /** Returns the IoT managed integrations custom endpoint. */
      getCustomEndpoint: bindOperation(getCustomEndpointOperation()),
      /** Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified region. For more information, see Key management in the AWS IoT SiteWise User Guide. */
      getDefaultEncryptionConfiguration: bindOperation(
        getDefaultEncryptionConfigurationOperation(),
      ),
      /** Gets a destination by name. */
      getDestination: bindOperation(getDestinationOperation()),
      /** Get the current state of a device discovery. */
      getDeviceDiscovery: bindOperation(getDeviceDiscoveryOperation()),
      /** Get an event log configuration. */
      getEventLogConfiguration: bindOperation(
        getEventLogConfigurationOperation(),
      ),
      /** Get a hub configuration. */
      getHubConfiguration: bindOperation(getHubConfigurationOperation()),
      /** Get details of a managed thing including its attributes and capabilities. */
      getManagedThing: bindOperation(getManagedThingOperation()),
      /** Get the capabilities for a managed thing using the device ID. */
      getManagedThingCapabilities: bindOperation(
        getManagedThingCapabilitiesOperation(),
      ),
      /** Retrieves the certificate PEM for a managed IoT thing. */
      getManagedThingCertificate: bindOperation(
        getManagedThingCertificateOperation(),
      ),
      /** Get the connectivity status of a managed thing. */
      getManagedThingConnectivityData: bindOperation(
        getManagedThingConnectivityDataOperation(),
      ),
      /** Get the metadata information for a managed thing. */
      getManagedThingMetaData: bindOperation(
        getManagedThingMetaDataOperation(),
      ),
      /** Returns the managed thing state for the given device Id. */
      getManagedThingState: bindOperation(getManagedThingStateOperation()),
      /** Get a notification configuration for a specified event type. */
      getNotificationConfiguration: bindOperation(
        getNotificationConfigurationOperation(),
      ),
      /** Get details of the over-the-air (OTA) task by its task id. */
      getOtaTask: bindOperation(getOtaTaskOperation()),
      /** Get a configuraiton for the over-the-air (OTA) task. */
      getOtaTaskConfiguration: bindOperation(
        getOtaTaskConfigurationOperation(),
      ),
      /** Get details of a provisioning profile. */
      getProvisioningProfile: bindOperation(getProvisioningProfileOperation()),
      /** Get the runtime log configuration for a specific managed thing. */
      getRuntimeLogConfiguration: bindOperation(
        getRuntimeLogConfigurationOperation(),
      ),
      /** Gets a schema version with the provided information. */
      getSchemaVersion: bindOperation(getSchemaVersionOperation()),
      /** Lists all account associations, with optional filtering by connector destination ID. This call returns one page. Use listAccountAssociationsPages to read subsequent pages. */
      listAccountAssociations: bindOperation(
        listAccountAssociationsOperationDefinition,
      ),
      /** Returns a list of connectors filtered by its Lambda Amazon Resource Name (ARN) and type. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
      listCloudConnectors: bindOperation(
        listCloudConnectorsOperationDefinition,
      ),
      /** Lists all connector destinations, with optional filtering by cloud connector ID. This call returns one page. Use listConnectorDestinationsPages to read subsequent pages. */
      listConnectorDestinations: bindOperation(
        listConnectorDestinationsOperationDefinition,
      ),
      /** List information on an existing credential locker. This call returns one page. Use listCredentialLockersPages to read subsequent pages. */
      listCredentialLockers: bindOperation(
        listCredentialLockersOperationDefinition,
      ),
      /** List all notification destinations. This call returns one page. Use listDestinationsPages to read subsequent pages. */
      listDestinations: bindOperation(listDestinationsOperationDefinition),
      /** Lists all device discovery tasks, with optional filtering by type and status. This call returns one page. Use listDeviceDiscoveriesPages to read subsequent pages. */
      listDeviceDiscoveries: bindOperation(
        listDeviceDiscoveriesOperationDefinition,
      ),
      /** Lists all devices discovered during a specific device discovery task. This call returns one page. Use listDiscoveredDevicesPages to read subsequent pages. */
      listDiscoveredDevices: bindOperation(
        listDiscoveredDevicesOperationDefinition,
      ),
      /** List all event log configurations for an account. This call returns one page. Use listEventLogConfigurationsPages to read subsequent pages. */
      listEventLogConfigurations: bindOperation(
        listEventLogConfigurationsOperationDefinition,
      ),
      /** Lists all account associations for a specific managed thing. This call returns one page. Use listManagedThingAccountAssociationsPages to read subsequent pages. */
      listManagedThingAccountAssociations: bindOperation(
        listManagedThingAccountAssociationsOperationDefinition,
      ),
      /** List schemas associated with a managed thing. This call returns one page. Use listManagedThingSchemasPages to read subsequent pages. */
      listManagedThingSchemas: bindOperation(
        listManagedThingSchemasOperationDefinition,
      ),
      /** Listing all managed things with provision for filters. This call returns one page. Use listManagedThingsPages to read subsequent pages. */
      listManagedThings: bindOperation(listManagedThingsOperationDefinition),
      /** List all notification configurations. This call returns one page. Use listNotificationConfigurationsPages to read subsequent pages. */
      listNotificationConfigurations: bindOperation(
        listNotificationConfigurationsOperationDefinition,
      ),
      /** List all of the over-the-air (OTA) task configurations. This call returns one page. Use listOtaTaskConfigurationsPages to read subsequent pages. */
      listOtaTaskConfigurations: bindOperation(
        listOtaTaskConfigurationsOperationDefinition,
      ),
      /** List all of the over-the-air (OTA) task executions. This call returns one page. Use listOtaTaskExecutionsPages to read subsequent pages. */
      listOtaTaskExecutions: bindOperation(
        listOtaTaskExecutionsOperationDefinition,
      ),
      /** List all of the over-the-air (OTA) tasks. This call returns one page. Use listOtaTasksPages to read subsequent pages. */
      listOtaTasks: bindOperation(listOtaTasksOperationDefinition),
      /** List the provisioning profiles within the Amazon Web Services account. This call returns one page. Use listProvisioningProfilesPages to read subsequent pages. */
      listProvisioningProfiles: bindOperation(
        listProvisioningProfilesOperationDefinition,
      ),
      /** Lists schema versions with the provided information. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
      listSchemaVersions: bindOperation(listSchemaVersionsOperationDefinition),
      /** Lists the tags for a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Sets the default encryption configuration for the Amazon Web Services account. For more information, see Key management in the AWS IoT SiteWise User Guide. */
      putDefaultEncryptionConfiguration: bindOperation(
        putDefaultEncryptionConfigurationOperation(),
      ),
      /** Update a hub configuration. */
      putHubConfiguration: bindOperation(putHubConfigurationOperation()),
      /** Set the runtime log configuration for a specific managed thing. Success means AWS accepted the request. */
      putRuntimeLogConfiguration: bindOperation(
        putRuntimeLogConfigurationOperation(),
      ),
      /** Registers an account association with a managed thing, establishing a connection between a device and a third-party account. */
      registerAccountAssociation: bindOperation(
        registerAccountAssociationOperation(),
      ),
      /** Customers can request IoT managed integrations to manage the server trust for them or bring their own external server trusts for the custom domain. Returns an IoT managed integrations endpoint. */
      registerCustomEndpoint: bindOperation(registerCustomEndpointOperation()),
      /** Reset a runtime log configuration for a specific managed thing. Success means AWS accepted the request. */
      resetRuntimeLogConfiguration: bindOperation(
        resetRuntimeLogConfigurationOperation(),
      ),
      /** Relays third-party device events for a connector such as a new device or a device state change event. */
      sendConnectorEvent: bindOperation(sendConnectorEventOperation()),
      /** Send the command to the device represented by the managed thing. */
      sendManagedThingCommand: bindOperation(
        sendManagedThingCommandOperation(),
      ),
      /** Initiates a refresh of an existing account association to update its authorization and connection status. */
      startAccountAssociationRefresh: bindOperation(
        startAccountAssociationRefreshOperation(),
      ),
      /** This API is used to start device discovery for hub-connected and third-party-connected devices. The authentication material (install code) is delivered as a message to the controller instructing it to start the discovery. */
      startDeviceDiscovery: bindOperation(startDeviceDiscoveryOperation()),
      /** Adds tags to a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the properties of an existing account association. Success means AWS accepted the request. */
      updateAccountAssociation: bindOperation(
        updateAccountAssociationOperation(),
      ),
      /** Update an existing cloud connector. Success means AWS accepted the request. */
      updateCloudConnector: bindOperation(updateCloudConnectorOperation()),
      /** Updates the properties of an existing connector destination. Success means AWS accepted the request. */
      updateConnectorDestination: bindOperation(
        updateConnectorDestinationOperation(),
      ),
      /** Update a destination specified by name. Success means AWS accepted the request. */
      updateDestination: bindOperation(updateDestinationOperation()),
      /** Update an event log configuration by log configuration ID. Success means AWS accepted the request. */
      updateEventLogConfiguration: bindOperation(
        updateEventLogConfigurationOperation(),
      ),
      /** Update the attributes and capabilities associated with a managed thing. Success means AWS accepted the request. */
      updateManagedThing: bindOperation(updateManagedThingOperation()),
      /** Update a notification configuration. Success means AWS accepted the request. */
      updateNotificationConfiguration: bindOperation(
        updateNotificationConfigurationOperation(),
      ),
      /** Update an over-the-air (OTA) task. Success means AWS accepted the request. */
      updateOtaTask: bindOperation(updateOtaTaskOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountAssociationsPages: bindOperationPages(
        listAccountAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCloudConnectorsPages: bindOperationPages(
        listCloudConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorDestinationsPages: bindOperationPages(
        listConnectorDestinationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCredentialLockersPages: bindOperationPages(
        listCredentialLockersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDestinationsPages: bindOperationPages(
        listDestinationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeviceDiscoveriesPages: bindOperationPages(
        listDeviceDiscoveriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDiscoveredDevicesPages: bindOperationPages(
        listDiscoveredDevicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventLogConfigurationsPages: bindOperationPages(
        listEventLogConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedThingAccountAssociationsPages: bindOperationPages(
        listManagedThingAccountAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedThingSchemasPages: bindOperationPages(
        listManagedThingSchemasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedThingsPages: bindOperationPages(
        listManagedThingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationConfigurationsPages: bindOperationPages(
        listNotificationConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOtaTaskConfigurationsPages: bindOperationPages(
        listOtaTaskConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOtaTaskExecutionsPages: bindOperationPages(
        listOtaTaskExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOtaTasksPages: bindOperationPages(listOtaTasksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProvisioningProfilesPages: bindOperationPages(
        listProvisioningProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchemaVersionsPages: bindOperationPages(
        listSchemaVersionsOperationDefinition,
      ),
    };
  },
);
