import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateAccessGrantInput as Schemas_CreateAccessGrantInput,
  CreateAccessGrantOutput as Schemas_CreateAccessGrantOutput,
  CreateAccessProfileInput as Schemas_CreateAccessProfileInput,
  CreateAccessProfileOutput as Schemas_CreateAccessProfileOutput,
  CreateAlertInput as Schemas_CreateAlertInput,
  CreateAlertOutput as Schemas_CreateAlertOutput,
  CreateDomainAccessGrantForOrganizationInput as Schemas_CreateDomainAccessGrantForOrganizationInput,
  CreateDomainAccessGrantForOrganizationOutput as Schemas_CreateDomainAccessGrantForOrganizationOutput,
  CreateDomainForOrganizationInput as Schemas_CreateDomainForOrganizationInput,
  CreateDomainForOrganizationOutput as Schemas_CreateDomainForOrganizationOutput,
  CreateDomainInput as Schemas_CreateDomainInput,
  CreateDomainOutput as Schemas_CreateDomainOutput,
  CreateIntegrationInput as Schemas_CreateIntegrationInput,
  CreateIntegrationOutput as Schemas_CreateIntegrationOutput,
  CreateOmniDashboardInput as Schemas_CreateOmniDashboardInput,
  CreateOmniDashboardOutput as Schemas_CreateOmniDashboardOutput,
  CreateOneTimeDeepLinkCodeInput as Schemas_CreateOneTimeDeepLinkCodeInput,
  CreateOneTimeDeepLinkCodeOutput as Schemas_CreateOneTimeDeepLinkCodeOutput,
  CreateSpaceInput as Schemas_CreateSpaceInput,
  CreateSpaceOutput as Schemas_CreateSpaceOutput,
  CreateViewRequest as Schemas_CreateViewRequest,
  CreateViewResponse as Schemas_CreateViewResponse,
  DeleteAccessGrantInput as Schemas_DeleteAccessGrantInput,
  DeleteAccessGrantOutput as Schemas_DeleteAccessGrantOutput,
  DeleteAccessProfileInput as Schemas_DeleteAccessProfileInput,
  DeleteAccessProfileOutput as Schemas_DeleteAccessProfileOutput,
  DeleteAlertInput as Schemas_DeleteAlertInput,
  DeleteAlertOutput as Schemas_DeleteAlertOutput,
  DeleteDomainAccessGrantForOrganizationInput as Schemas_DeleteDomainAccessGrantForOrganizationInput,
  DeleteDomainAccessGrantForOrganizationOutput as Schemas_DeleteDomainAccessGrantForOrganizationOutput,
  DeleteDomainForOrganizationInput as Schemas_DeleteDomainForOrganizationInput,
  DeleteDomainForOrganizationOutput as Schemas_DeleteDomainForOrganizationOutput,
  DeleteDomainInput as Schemas_DeleteDomainInput,
  DeleteDomainOutput as Schemas_DeleteDomainOutput,
  DeleteIntegrationInput as Schemas_DeleteIntegrationInput,
  DeleteIntegrationOutput as Schemas_DeleteIntegrationOutput,
  DeleteOmniDashboardInput as Schemas_DeleteOmniDashboardInput,
  DeleteOmniDashboardOutput as Schemas_DeleteOmniDashboardOutput,
  DeleteSpaceInput as Schemas_DeleteSpaceInput,
  DeleteSpaceOutput as Schemas_DeleteSpaceOutput,
  DeleteViewRequest as Schemas_DeleteViewRequest,
  DeleteViewResponse as Schemas_DeleteViewResponse,
  GetAccessGrantInput as Schemas_GetAccessGrantInput,
  GetAccessGrantOutput as Schemas_GetAccessGrantOutput,
  GetAccessProfileInput as Schemas_GetAccessProfileInput,
  GetAccessProfileOutput as Schemas_GetAccessProfileOutput,
  GetAlertInput as Schemas_GetAlertInput,
  GetAlertOutput as Schemas_GetAlertOutput,
  GetContextGraphInput as Schemas_GetContextGraphInput,
  GetContextGraphOutput as Schemas_GetContextGraphOutput,
  GetDomainAccessGrantForOrganizationInput as Schemas_GetDomainAccessGrantForOrganizationInput,
  GetDomainAccessGrantForOrganizationOutput as Schemas_GetDomainAccessGrantForOrganizationOutput,
  GetDomainForOrganizationInput as Schemas_GetDomainForOrganizationInput,
  GetDomainForOrganizationOutput as Schemas_GetDomainForOrganizationOutput,
  GetDomainInput as Schemas_GetDomainInput,
  GetDomainOutput as Schemas_GetDomainOutput,
  GetIntegrationInput as Schemas_GetIntegrationInput,
  GetIntegrationOutput as Schemas_GetIntegrationOutput,
  GetIntelligenceConfigurationInput as Schemas_GetIntelligenceConfigurationInput,
  GetIntelligenceConfigurationOutput as Schemas_GetIntelligenceConfigurationOutput,
  GetOmniDashboardInput as Schemas_GetOmniDashboardInput,
  GetOmniDashboardOutput as Schemas_GetOmniDashboardOutput,
  GetSpaceCredentialsForOrganizationInput as Schemas_GetSpaceCredentialsForOrganizationInput,
  GetSpaceCredentialsForOrganizationOutput as Schemas_GetSpaceCredentialsForOrganizationOutput,
  GetSpaceInput as Schemas_GetSpaceInput,
  GetSpaceOutput as Schemas_GetSpaceOutput,
  GetTelemetryQueryResultsRequest as Schemas_GetTelemetryQueryResultsRequest,
  GetTelemetryQueryResultsResponse as Schemas_GetTelemetryQueryResultsResponse,
  GetViewRequest as Schemas_GetViewRequest,
  GetViewResponse as Schemas_GetViewResponse,
  InternalServerException as Schemas_InternalServerException,
  ListAccessGrantsInput as Schemas_ListAccessGrantsInput,
  ListAccessGrantsOutput as Schemas_ListAccessGrantsOutput,
  ListAccessProfilesInput as Schemas_ListAccessProfilesInput,
  ListAccessProfilesOutput as Schemas_ListAccessProfilesOutput,
  ListAlertsInput as Schemas_ListAlertsInput,
  ListAlertsOutput as Schemas_ListAlertsOutput,
  ListDomainAccessGrantsForOrganizationInput as Schemas_ListDomainAccessGrantsForOrganizationInput,
  ListDomainAccessGrantsForOrganizationOutput as Schemas_ListDomainAccessGrantsForOrganizationOutput,
  ListDomainsInput as Schemas_ListDomainsInput,
  ListDomainsOutput as Schemas_ListDomainsOutput,
  ListIntegrationsInput as Schemas_ListIntegrationsInput,
  ListIntegrationsOutput as Schemas_ListIntegrationsOutput,
  ListOmniDashboardsInput as Schemas_ListOmniDashboardsInput,
  ListOmniDashboardsOutput as Schemas_ListOmniDashboardsOutput,
  ListSpacesForOrganizationInput as Schemas_ListSpacesForOrganizationInput,
  ListSpacesForOrganizationOutput as Schemas_ListSpacesForOrganizationOutput,
  ListSpacesInput as Schemas_ListSpacesInput,
  ListSpacesOutput as Schemas_ListSpacesOutput,
  ListTelemetryFieldsRequest as Schemas_ListTelemetryFieldsRequest,
  ListTelemetryFieldsResponse as Schemas_ListTelemetryFieldsResponse,
  ListTelemetryQuerySessionsRequest as Schemas_ListTelemetryQuerySessionsRequest,
  ListTelemetryQuerySessionsResponse as Schemas_ListTelemetryQuerySessionsResponse,
  ListViewsRequest as Schemas_ListViewsRequest,
  ListViewsResponse as Schemas_ListViewsResponse,
  PutIntelligenceConfigurationInput as Schemas_PutIntelligenceConfigurationInput,
  PutIntelligenceConfigurationOutput as Schemas_PutIntelligenceConfigurationOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchPrincipalsInput as Schemas_SearchPrincipalsInput,
  SearchPrincipalsOutput as Schemas_SearchPrincipalsOutput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartTelemetryQueryRequest as Schemas_StartTelemetryQueryRequest,
  StartTelemetryQueryResponse as Schemas_StartTelemetryQueryResponse,
  StartTelemetryQuerySessionRequest as Schemas_StartTelemetryQuerySessionRequest,
  StartTelemetryQuerySessionResponse as Schemas_StartTelemetryQuerySessionResponse,
  StopTelemetryQueryRequest as Schemas_StopTelemetryQueryRequest,
  StopTelemetryQueryResponse as Schemas_StopTelemetryQueryResponse,
  StopTelemetryQuerySessionRequest as Schemas_StopTelemetryQuerySessionRequest,
  StopTelemetryQuerySessionResponse as Schemas_StopTelemetryQuerySessionResponse,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateAccessProfileInput as Schemas_UpdateAccessProfileInput,
  UpdateAccessProfileOutput as Schemas_UpdateAccessProfileOutput,
  UpdateAlertInput as Schemas_UpdateAlertInput,
  UpdateAlertOutput as Schemas_UpdateAlertOutput,
  UpdateDomainForOrganizationInput as Schemas_UpdateDomainForOrganizationInput,
  UpdateDomainForOrganizationOutput as Schemas_UpdateDomainForOrganizationOutput,
  UpdateDomainInput as Schemas_UpdateDomainInput,
  UpdateDomainOutput as Schemas_UpdateDomainOutput,
  UpdateIntegrationInput as Schemas_UpdateIntegrationInput,
  UpdateIntegrationOutput as Schemas_UpdateIntegrationOutput,
  UpdateOmniDashboardInput as Schemas_UpdateOmniDashboardInput,
  UpdateOmniDashboardOutput as Schemas_UpdateOmniDashboardOutput,
  UpdateSpaceInput as Schemas_UpdateSpaceInput,
  UpdateSpaceOutput as Schemas_UpdateSpaceOutput,
  UpdateViewRequest as Schemas_UpdateViewRequest,
  UpdateViewResponse as Schemas_UpdateViewResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const cloudWatchOmniService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudwatchomni#CloudWatchOmniFrontend",
  version: "2025-01-01",
  protocol: "rpcv2Cbor",
  signingName: "cloudwatch",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudwatch-omni.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudwatch-omni.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudwatch-omni.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudwatch-omni.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudwatch-omni.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudwatch-omni.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudwatch-omni-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudwatch-omni-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudwatch-omni-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudwatch-omni-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudwatch-omni-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudwatch-omni-fips.{region}.api.amazonwebservices.eu",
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

const cloudWatchOmniErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const cloudWatchOmniErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const cloudWatchOmniErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const cloudWatchOmniErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cloudWatchOmniErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const cloudWatchOmniErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const cloudWatchOmniErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const createAccessGrantOperation = () =>
  ({
    name: "CreateAccessGrant",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateAccessGrant",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(Schemas_CreateAccessGrantInput) },
    input: Schemas_CreateAccessGrantInput,
    output: awsCborPayload(Schemas_CreateAccessGrantOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createAccessProfileOperation = () =>
  ({
    name: "CreateAccessProfile",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateAccessProfile",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_CreateAccessProfileInput),
    },
    input: Schemas_CreateAccessProfileInput,
    output: awsCborPayload(Schemas_CreateAccessProfileOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createAlertOperation = () =>
  ({
    name: "CreateAlert",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateAlert",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(Schemas_CreateAlertInput) },
    input: Schemas_CreateAlertInput,
    output: awsCborPayload(Schemas_CreateAlertOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateDomain",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(Schemas_CreateDomainInput) },
    input: Schemas_CreateDomainInput,
    output: awsCborPayload(Schemas_CreateDomainOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createDomainAccessGrantForOrganizationOperation = () =>
  ({
    name: "CreateDomainAccessGrantForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateDomainAccessGrantForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: awsCborPayload(
        Schemas_CreateDomainAccessGrantForOrganizationInput,
      ),
    },
    input: Schemas_CreateDomainAccessGrantForOrganizationInput,
    output: awsCborPayload(
      Schemas_CreateDomainAccessGrantForOrganizationOutput,
    ),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createDomainForOrganizationOperation = () =>
  ({
    name: "CreateDomainForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateDomainForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_CreateDomainForOrganizationInput),
    },
    input: Schemas_CreateDomainForOrganizationInput,
    output: awsCborPayload(Schemas_CreateDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createIntegrationOperation = () =>
  ({
    name: "CreateIntegration",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateIntegration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(Schemas_CreateIntegrationInput) },
    input: Schemas_CreateIntegrationInput,
    output: awsCborPayload(Schemas_CreateIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createOmniDashboardOperation = () =>
  ({
    name: "CreateOmniDashboard",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateOmniDashboard",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_CreateOmniDashboardInput),
    },
    input: Schemas_CreateOmniDashboardInput,
    output: awsCborPayload(Schemas_CreateOmniDashboardOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createOneTimeDeepLinkCodeOperation = () =>
  ({
    name: "CreateOneTimeDeepLinkCode",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateOneTimeDeepLinkCode",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_CreateOneTimeDeepLinkCodeInput),
    },
    input: Schemas_CreateOneTimeDeepLinkCodeInput,
    output: awsCborPayload(Schemas_CreateOneTimeDeepLinkCodeOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createSpaceOperation = () =>
  ({
    name: "CreateSpace",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateSpace",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(Schemas_CreateSpaceInput) },
    input: Schemas_CreateSpaceInput,
    output: awsCborPayload(Schemas_CreateSpaceOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createViewOperation = () =>
  ({
    name: "CreateView",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateView",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(Schemas_CreateViewRequest) },
    input: Schemas_CreateViewRequest,
    output: awsCborPayload(Schemas_CreateViewResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteAccessGrantOperation = () =>
  ({
    name: "DeleteAccessGrant",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteAccessGrant",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_DeleteAccessGrantInput) },
    input: Schemas_DeleteAccessGrantInput,
    output: awsCborPayload(Schemas_DeleteAccessGrantOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteAccessProfileOperation = () =>
  ({
    name: "DeleteAccessProfile",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteAccessProfile",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_DeleteAccessProfileInput),
    },
    input: Schemas_DeleteAccessProfileInput,
    output: awsCborPayload(Schemas_DeleteAccessProfileOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteAlertOperation = () =>
  ({
    name: "DeleteAlert",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteAlert",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_DeleteAlertInput) },
    input: Schemas_DeleteAlertInput,
    output: awsCborPayload(Schemas_DeleteAlertOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteDomain",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_DeleteDomainInput) },
    input: Schemas_DeleteDomainInput,
    output: awsCborPayload(Schemas_DeleteDomainOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteDomainAccessGrantForOrganizationOperation = () =>
  ({
    name: "DeleteDomainAccessGrantForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteDomainAccessGrantForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(
        Schemas_DeleteDomainAccessGrantForOrganizationInput,
      ),
    },
    input: Schemas_DeleteDomainAccessGrantForOrganizationInput,
    output: awsCborPayload(
      Schemas_DeleteDomainAccessGrantForOrganizationOutput,
    ),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteDomainForOrganizationOperation = () =>
  ({
    name: "DeleteDomainForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteDomainForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_DeleteDomainForOrganizationInput),
    },
    input: Schemas_DeleteDomainForOrganizationInput,
    output: awsCborPayload(Schemas_DeleteDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteIntegration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_DeleteIntegrationInput) },
    input: Schemas_DeleteIntegrationInput,
    output: awsCborPayload(Schemas_DeleteIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteOmniDashboardOperation = () =>
  ({
    name: "DeleteOmniDashboard",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteOmniDashboard",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_DeleteOmniDashboardInput),
    },
    input: Schemas_DeleteOmniDashboardInput,
    output: awsCborPayload(Schemas_DeleteOmniDashboardOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteSpaceOperation = () =>
  ({
    name: "DeleteSpace",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteSpace",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_DeleteSpaceInput) },
    input: Schemas_DeleteSpaceInput,
    output: awsCborPayload(Schemas_DeleteSpaceOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteViewOperation = () =>
  ({
    name: "DeleteView",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteView",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_DeleteViewRequest) },
    input: Schemas_DeleteViewRequest,
    output: awsCborPayload(Schemas_DeleteViewResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getAccessGrantOperation = () =>
  ({
    name: "GetAccessGrant",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetAccessGrant",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetAccessGrantInput) },
    input: Schemas_GetAccessGrantInput,
    output: awsCborPayload(Schemas_GetAccessGrantOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getAccessProfileOperation = () =>
  ({
    name: "GetAccessProfile",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetAccessProfile",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetAccessProfileInput) },
    input: Schemas_GetAccessProfileInput,
    output: awsCborPayload(Schemas_GetAccessProfileOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getAlertOperation = () =>
  ({
    name: "GetAlert",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetAlert",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetAlertInput) },
    input: Schemas_GetAlertInput,
    output: awsCborPayload(Schemas_GetAlertOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getContextGraphOperation = () =>
  ({
    name: "GetContextGraph",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetContextGraph",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetContextGraphInput) },
    input: Schemas_GetContextGraphInput,
    output: awsCborPayload(Schemas_GetContextGraphOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getDomainOperation = () =>
  ({
    name: "GetDomain",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetDomain",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetDomainInput) },
    input: Schemas_GetDomainInput,
    output: awsCborPayload(Schemas_GetDomainOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getDomainAccessGrantForOrganizationOperation = () =>
  ({
    name: "GetDomainAccessGrantForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetDomainAccessGrantForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetDomainAccessGrantForOrganizationInput),
    },
    input: Schemas_GetDomainAccessGrantForOrganizationInput,
    output: awsCborPayload(Schemas_GetDomainAccessGrantForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getDomainForOrganizationOperation = () =>
  ({
    name: "GetDomainForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetDomainForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetDomainForOrganizationInput),
    },
    input: Schemas_GetDomainForOrganizationInput,
    output: awsCborPayload(Schemas_GetDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getIntegrationOperation = () =>
  ({
    name: "GetIntegration",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetIntegration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetIntegrationInput) },
    input: Schemas_GetIntegrationInput,
    output: awsCborPayload(Schemas_GetIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getIntelligenceConfigurationOperation = () =>
  ({
    name: "GetIntelligenceConfiguration",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetIntelligenceConfiguration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetIntelligenceConfigurationInput),
    },
    input: Schemas_GetIntelligenceConfigurationInput,
    output: awsCborPayload(Schemas_GetIntelligenceConfigurationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getOmniDashboardOperation = () =>
  ({
    name: "GetOmniDashboard",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetOmniDashboard",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetOmniDashboardInput) },
    input: Schemas_GetOmniDashboardInput,
    output: awsCborPayload(Schemas_GetOmniDashboardOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getSpaceOperation = () =>
  ({
    name: "GetSpace",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetSpace",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetSpaceInput) },
    input: Schemas_GetSpaceInput,
    output: awsCborPayload(Schemas_GetSpaceOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getSpaceCredentialsForOrganizationOperation = () =>
  ({
    name: "GetSpaceCredentialsForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetSpaceCredentialsForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetSpaceCredentialsForOrganizationInput),
    },
    input: Schemas_GetSpaceCredentialsForOrganizationInput,
    output: awsCborPayload(Schemas_GetSpaceCredentialsForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getTelemetryQueryResultsOperation = () =>
  ({
    name: "GetTelemetryQueryResults",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetTelemetryQueryResults",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetTelemetryQueryResultsRequest),
    },
    input: Schemas_GetTelemetryQueryResultsRequest,
    output: awsCborPayload(Schemas_GetTelemetryQueryResultsResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getViewOperation = () =>
  ({
    name: "GetView",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetView",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_GetViewRequest) },
    input: Schemas_GetViewRequest,
    output: awsCborPayload(Schemas_GetViewResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listAccessGrantsOperation = () =>
  ({
    name: "ListAccessGrants",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListAccessGrants",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListAccessGrantsInput) },
    input: Schemas_ListAccessGrantsInput,
    output: awsCborPayload(Schemas_ListAccessGrantsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listAccessProfilesOperation = () =>
  ({
    name: "ListAccessProfiles",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListAccessProfiles",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListAccessProfilesInput) },
    input: Schemas_ListAccessProfilesInput,
    output: awsCborPayload(Schemas_ListAccessProfilesOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listAlertsOperation = () =>
  ({
    name: "ListAlerts",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListAlerts",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListAlertsInput) },
    input: Schemas_ListAlertsInput,
    output: awsCborPayload(Schemas_ListAlertsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listDomainAccessGrantsForOrganizationOperation = () =>
  ({
    name: "ListDomainAccessGrantsForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListDomainAccessGrantsForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: awsCborPayload(
        Schemas_ListDomainAccessGrantsForOrganizationInput,
      ),
    },
    input: Schemas_ListDomainAccessGrantsForOrganizationInput,
    output: awsCborPayload(Schemas_ListDomainAccessGrantsForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListDomains",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListDomainsInput) },
    input: Schemas_ListDomainsInput,
    output: awsCborPayload(Schemas_ListDomainsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listIntegrationsOperation = () =>
  ({
    name: "ListIntegrations",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListIntegrations",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListIntegrationsInput) },
    input: Schemas_ListIntegrationsInput,
    output: awsCborPayload(Schemas_ListIntegrationsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listOmniDashboardsOperation = () =>
  ({
    name: "ListOmniDashboards",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListOmniDashboards",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListOmniDashboardsInput) },
    input: Schemas_ListOmniDashboardsInput,
    output: awsCborPayload(Schemas_ListOmniDashboardsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listSpacesOperation = () =>
  ({
    name: "ListSpaces",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListSpaces",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListSpacesInput) },
    input: Schemas_ListSpacesInput,
    output: awsCborPayload(Schemas_ListSpacesOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listSpacesForOrganizationOperation = () =>
  ({
    name: "ListSpacesForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListSpacesForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListSpacesForOrganizationInput),
    },
    input: Schemas_ListSpacesForOrganizationInput,
    output: awsCborPayload(Schemas_ListSpacesForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listTelemetryFieldsOperation = () =>
  ({
    name: "ListTelemetryFields",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListTelemetryFields",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListTelemetryFieldsRequest),
    },
    input: Schemas_ListTelemetryFieldsRequest,
    output: awsCborPayload(Schemas_ListTelemetryFieldsResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listTelemetryQuerySessionsOperation = () =>
  ({
    name: "ListTelemetryQuerySessions",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListTelemetryQuerySessions",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListTelemetryQuerySessionsRequest),
    },
    input: Schemas_ListTelemetryQuerySessionsRequest,
    output: awsCborPayload(Schemas_ListTelemetryQuerySessionsResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listViewsOperation = () =>
  ({
    name: "ListViews",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListViews",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_ListViewsRequest) },
    input: Schemas_ListViewsRequest,
    output: awsCborPayload(Schemas_ListViewsResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const putIntelligenceConfigurationOperation = () =>
  ({
    name: "PutIntelligenceConfiguration",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/PutIntelligenceConfiguration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_PutIntelligenceConfigurationInput),
    },
    input: Schemas_PutIntelligenceConfigurationInput,
    output: awsCborPayload(Schemas_PutIntelligenceConfigurationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const searchPrincipalsOperation = () =>
  ({
    name: "SearchPrincipals",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/SearchPrincipals",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(Schemas_SearchPrincipalsInput) },
    input: Schemas_SearchPrincipalsInput,
    output: awsCborPayload(Schemas_SearchPrincipalsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const startTelemetryQueryOperation = () =>
  ({
    name: "StartTelemetryQuery",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/StartTelemetryQuery",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_StartTelemetryQueryRequest),
    },
    input: Schemas_StartTelemetryQueryRequest,
    output: awsCborPayload(Schemas_StartTelemetryQueryResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const startTelemetryQuerySessionOperation = () =>
  ({
    name: "StartTelemetryQuerySession",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/StartTelemetryQuerySession",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_StartTelemetryQuerySessionRequest),
    },
    input: Schemas_StartTelemetryQuerySessionRequest,
    output: awsCborPayload(Schemas_StartTelemetryQuerySessionResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const stopTelemetryQueryOperation = () =>
  ({
    name: "StopTelemetryQuery",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/StopTelemetryQuery",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_StopTelemetryQueryRequest),
    },
    input: Schemas_StopTelemetryQueryRequest,
    output: awsCborPayload(Schemas_StopTelemetryQueryResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const stopTelemetryQuerySessionOperation = () =>
  ({
    name: "StopTelemetryQuerySession",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/StopTelemetryQuerySession",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_StopTelemetryQuerySessionRequest),
    },
    input: Schemas_StopTelemetryQuerySessionRequest,
    output: awsCborPayload(Schemas_StopTelemetryQuerySessionResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateAccessProfileOperation = () =>
  ({
    name: "UpdateAccessProfile",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateAccessProfile",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_UpdateAccessProfileInput),
    },
    input: Schemas_UpdateAccessProfileInput,
    output: awsCborPayload(Schemas_UpdateAccessProfileOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateAlertOperation = () =>
  ({
    name: "UpdateAlert",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateAlert",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_UpdateAlertInput) },
    input: Schemas_UpdateAlertInput,
    output: awsCborPayload(Schemas_UpdateAlertOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateDomainOperation = () =>
  ({
    name: "UpdateDomain",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateDomain",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_UpdateDomainInput) },
    input: Schemas_UpdateDomainInput,
    output: awsCborPayload(Schemas_UpdateDomainOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateDomainForOrganizationOperation = () =>
  ({
    name: "UpdateDomainForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateDomainForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_UpdateDomainForOrganizationInput),
    },
    input: Schemas_UpdateDomainForOrganizationInput,
    output: awsCborPayload(Schemas_UpdateDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateIntegrationOperation = () =>
  ({
    name: "UpdateIntegration",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateIntegration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_UpdateIntegrationInput) },
    input: Schemas_UpdateIntegrationInput,
    output: awsCborPayload(Schemas_UpdateIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateOmniDashboardOperation = () =>
  ({
    name: "UpdateOmniDashboard",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateOmniDashboard",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_UpdateOmniDashboardInput),
    },
    input: Schemas_UpdateOmniDashboardInput,
    output: awsCborPayload(Schemas_UpdateOmniDashboardOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateSpaceOperation = () =>
  ({
    name: "UpdateSpace",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateSpace",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_UpdateSpaceInput) },
    input: Schemas_UpdateSpaceInput,
    output: awsCborPayload(Schemas_UpdateSpaceOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateViewOperation = () =>
  ({
    name: "UpdateView",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateView",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_UpdateViewRequest) },
    input: Schemas_UpdateViewRequest,
    output: awsCborPayload(Schemas_UpdateViewResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

/** Creates an AccessGrant that authorizes a principal to perform a set of actions on resources in a space. Optionally narrow the grant with scoped actions that limit it to specific resources and fields. Use ListAccessGrants and GetAccessGrant to retrieve grants, and DeleteAccessGrant to remove them. */
export const makeCreateAccessGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createAccessGrantOperation()),
  );

/** Creates an access profile in a space. Use GetAccessProfile and ListAccessProfiles to retrieve profiles, and UpdateAccessProfile to modify one. */
export const makeCreateAccessProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createAccessProfileOperation()),
  );

/** Creates a new alert within a space. Use GetAlert and ListAlerts to retrieve alerts, UpdateAlert to modify one, and DeleteAlert to remove it. */
export const makeCreateAlert = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createAlertOperation()),
  );

/** Creates a domain with identity provider configuration. Use GetDomain to retrieve the domain, UpdateDomain to change its configuration, and CreateSpace to add spaces within it. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createDomainOperation()),
  );

/** Creates an AccessGrant that authorizes a principal to administer an organization domain. */
export const makeCreateDomainAccessGrantForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createDomainAccessGrantForOrganizationOperation(),
    ),
  );

/** Creates an organization-scoped domain for the caller's AWS Organization. Only the organization's management account can call this operation. */
export const makeCreateDomainForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createDomainForOrganizationOperation(),
    ),
  );

/** Creates an integration with a third-party provider. Returns the integration identifier and its initial status; when the provider requires interactive consent, an authorization URL is returned for the user to complete setup. */
export const makeCreateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createIntegrationOperation()),
  );

/** Creates a new dashboard within a space. Use GetOmniDashboard and ListOmniDashboards to retrieve dashboards, UpdateOmniDashboard to modify one, and DeleteOmniDashboard to remove it. */
export const makeCreateOmniDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createOmniDashboardOperation()),
  );

/** Generates a one-time code for deep-link authentication. Direct the user's browser to the returned deepLinkUrl before it expires. The code is exchanged for an authenticated, domain-scoped session and can be used only once. */
export const makeCreateOneTimeDeepLinkCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createOneTimeDeepLinkCodeOperation(),
    ),
  );

/** Creates a space in a domain. Use GetSpace to retrieve the space, ListSpaces to enumerate spaces, UpdateSpace to modify it, and DeleteSpace to remove it. */
export const makeCreateSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createSpaceOperation()),
  );

/** Creates a new SQL view. A view is a named, reusable SQL query that can be referenced from telemetry queries. View names must be unique within the account and region. Only USER views can be created — MANAGED views are provisioned by AWS. */
export const makeCreateView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createViewOperation()),
  );

/** Removes an existing AccessGrant, revoking the access it granted. A service-managed grant cannot be deleted. */
export const makeDeleteAccessGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteAccessGrantOperation()),
  );

/** Removes an access profile. An access profile cannot be deleted while access grants reference it. */
export const makeDeleteAccessProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteAccessProfileOperation()),
  );

/** Deletes an alert by its identifier. Idempotent: deleting an alert that has already been removed succeeds without error. */
export const makeDeleteAlert = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteAlertOperation()),
  );

/** Removes a domain and all of its resources. Call this operation in the Region where the domain was created. A domain cannot be deleted while it contains spaces. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteDomainOperation()),
  );

/** Removes an existing organization access grant, revoking the access it granted. A service-managed grant cannot be deleted. */
export const makeDeleteDomainAccessGrantForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      deleteDomainAccessGrantForOrganizationOperation(),
    ),
  );

/** Removes an organization domain and all of its resources. Call this operation in the Region where the domain was created. A domain cannot be deleted while it contains spaces. */
export const makeDeleteDomainForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      deleteDomainForOrganizationOperation(),
    ),
  );

/** Deletes an integration. Returns the resulting status. */
export const makeDeleteIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteIntegrationOperation()),
  );

/** Removes a dashboard from a space. */
export const makeDeleteOmniDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteOmniDashboardOperation()),
  );

/** Removes a space and all of its resources. */
export const makeDeleteSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteSpaceOperation()),
  );

/** Deletes the specified view. Queries that reference the view fail after it is deleted. Managed views cannot be deleted. */
export const makeDeleteView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteViewOperation()),
  );

/** Retrieves the full detail of a single AccessGrant by ID. */
export const makeGetAccessGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getAccessGrantOperation()),
  );

/** Retrieves an access profile by ID. The response indicates whether the calling principal is currently allowed to assume the profile. */
export const makeGetAccessProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getAccessProfileOperation()),
  );

/** Retrieves a single alert by its identifier. Use ListAlerts to enumerate alerts in the space. */
export const makeGetAlert = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getAlertOperation()),
  );

/** Queries the context graph with filtering, traversal, and pagination support. Pagination note: nodes and edges are returned together as a coherent subgraph. Pagination cursors advance over nodes (the primary collection); each page includes all edges connecting nodes within that page. Callers should treat nodes as the paginated collection and edges as supplementary relationship data attached to those nodes. This call returns one page. Use getContextGraphPages to read subsequent pages. */
export const makeGetContextGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getContextGraphOperation()),
  );

/** Retrieves the details of a domain by ID. */
export const makeGetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getDomainOperation()),
  );

/** Retrieves the full detail of a single organization access grant by ID. */
export const makeGetDomainAccessGrantForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getDomainAccessGrantForOrganizationOperation(),
    ),
  );

/** Retrieves the details of an organization domain by ID. */
export const makeGetDomainForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getDomainForOrganizationOperation(),
    ),
  );

/** Returns the details of a single integration, identified by its identifier, Amazon Resource Name, or name. */
export const makeGetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getIntegrationOperation()),
  );

/** Retrieves the intelligence configuration for the calling account. Account is identified via FAS (caller identity). Returns the default configuration if none exists yet. */
export const makeGetIntelligenceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getIntelligenceConfigurationOperation(),
    ),
  );

/** Retrieves a dashboard by ID within a space. */
export const makeGetOmniDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getOmniDashboardOperation()),
  );

/** Retrieves the details of a space by ID. */
export const makeGetSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getSpaceOperation()),
  );

/** Returns temporary credentials for a space in an organization member account. The credentials are valid for one hour. The caller must be the organization's management account or a delegated administrator with access to the target space. The target account must be an active member of the same organization as the domain, and the space must already exist. */
export const makeGetSpaceCredentialsForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getSpaceCredentialsForOrganizationOperation(),
    ),
  );

/** Returns the results for the specified query. This call returns one page. Use getTelemetryQueryResultsPages to read subsequent pages. */
export const makeGetTelemetryQueryResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getTelemetryQueryResultsOperation(),
    ),
  );

/** Returns the definition and metadata of the specified view. */
export const makeGetView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getViewOperation()),
  );

/** Returns AccessGrants, with optional filtering by domain, space, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the current account and Region. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
export const makeListAccessGrants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAccessGrantsOperation()),
  );

/** Returns the access profiles in a space. This call returns one page. Use listAccessProfilesPages to read subsequent pages. */
export const makeListAccessProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAccessProfilesOperation()),
  );

/** Lists alerts within a space, optionally filtered by exact name(s), a single name prefix, or exact alertId(s), with pagination. Use GetAlert to retrieve a single alert's full detail. This call returns one page. Use listAlertsPages to read subsequent pages. */
export const makeListAlerts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAlertsOperation()),
  );

/** Returns organization-level domain access grants, with optional filtering by domain, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the caller's organization. This call returns one page. Use listDomainAccessGrantsForOrganizationPages to read subsequent pages. */
export const makeListDomainAccessGrantsForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      listDomainAccessGrantsForOrganizationOperation(),
    ),
  );

/** Returns the caller's domains: the account-scoped domain and the organization-scoped domain, if either exists. At most two domains are returned. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listDomainsOperation()),
  );

/** Lists the integrations in the account, optionally filtered by type, status, or name. Results are paginated. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
export const makeListIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listIntegrationsOperation()),
  );

/** Returns the dashboards in a space, optionally filtered by name prefix. This call returns one page. Use listOmniDashboardsPages to read subsequent pages. */
export const makeListOmniDashboards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listOmniDashboardsOperation()),
  );

/** Returns the spaces in the account, optionally filtered by domain. This call returns one page. Use listSpacesPages to read subsequent pages. */
export const makeListSpaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listSpacesOperation()),
  );

/** Returns the spaces across all member accounts in the organization. This call returns one page. Use listSpacesForOrganizationPages to read subsequent pages. */
export const makeListSpacesForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      listSpacesForOrganizationOperation(),
    ),
  );

/** Lists fields available for telemetry queries. Returns a list of fields included in the specified dataset, granular to telemetry type. Returned field names reflect the exact stored casing and are case-sensitive when referenced in query expressions; the query engine does not normalize identifier case. This call returns one page. Use listTelemetryFieldsPages to read subsequent pages. */
export const makeListTelemetryFields = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listTelemetryFieldsOperation()),
  );

/** Lists telemetry query sessions. Returns a list of telemetry query sessions owned by the caller. This call returns one page. Use listTelemetryQuerySessionsPages to read subsequent pages. */
export const makeListTelemetryQuerySessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      listTelemetryQuerySessionsOperation(),
    ),
  );

/** Lists the views in the caller's account and region. Returns a summary for each view, optionally filtered by view type. View definitions are not included — use GetView to retrieve them. This call returns one page. Use listViewsPages to read subsequent pages. */
export const makeListViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listViewsOperation()),
  );

/** Creates or updates the intelligence configuration for the calling account. Account is identified via FAS (caller identity). */
export const makePutIntelligenceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      putIntelligenceConfigurationOperation(),
    ),
  );

/** Searches Identity Center for users and groups in a domain. The domain must be configured with Identity Center. To grant access to a result, pass its principalId to CreateAccessGrant with a principalType of IDC_USER for a user or IDC_GROUP for a group. This call returns one page. Use searchPrincipalsPages to read subsequent pages. */
export const makeSearchPrincipals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(searchPrincipalsOperation()),
  );

/** Starts a telemetry query within a session. Submits the provided query string for execution in the specified session. Use GetTelemetryQueryResults to poll for results and check query status. */
export const makeStartTelemetryQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(startTelemetryQueryOperation()),
  );

/** Starts a new telemetry query session. A session provides a logical grouping for one or more telemetry queries. The returned session ID is required when starting queries via StartTelemetryQuery. */
export const makeStartTelemetryQuerySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      startTelemetryQuerySessionOperation(),
    ),
  );

/** Stops a running telemetry query. */
export const makeStopTelemetryQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(stopTelemetryQueryOperation()),
  );

/** Stops a telemetry query session. Terminates the specified session. After a session is stopped it cannot be reused. */
export const makeStopTelemetryQuerySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      stopTelemetryQuerySessionOperation(),
    ),
  );

/** Updates the name or description of an access profile. Only the provided fields are changed; omitted fields are left unchanged. */
export const makeUpdateAccessProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateAccessProfileOperation()),
  );

/** Updates an existing alert. Only non-null fields overwrite existing values. */
export const makeUpdateAlert = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateAlertOperation()),
  );

/** Updates a domain's name or identity provider configuration. Only the provided fields are changed; omitted fields are left unchanged. Renaming a domain also changes the endpoint URLs derived from its name. */
export const makeUpdateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateDomainOperation()),
  );

/** Updates an organization domain's name or identity provider configuration. Call this operation in the Region where the domain was created. Only the provided fields are changed; omitted fields are left unchanged. Renaming a domain also changes the endpoint URLs derived from its name. */
export const makeUpdateDomainForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      updateDomainForOrganizationOperation(),
    ),
  );

/** Updates an existing integration, identified by its id, ARN, or name. Only the fields you provide are changed. */
export const makeUpdateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateIntegrationOperation()),
  );

/** Updates an existing dashboard within a space. Only the provided fields are changed; omitted fields are left unchanged. */
export const makeUpdateOmniDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateOmniDashboardOperation()),
  );

/** Updates a space. Only the provided fields are changed; omitted fields are left unchanged. */
export const makeUpdateSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateSpaceOperation()),
  );

/** Updates an existing view's definition and/or description. Only the fields you provide are changed. Managed views cannot be updated. */
export const makeUpdateView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateViewOperation()),
  );

/** The makeCloudWatchOmniClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudWatchOmniClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudWatchOmniService);
    const bindOperationPages = aws.bindOperationPages(cloudWatchOmniService);
    const getContextGraphOperationDefinition = getContextGraphOperation();
    const getTelemetryQueryResultsOperationDefinition =
      getTelemetryQueryResultsOperation();
    const listAccessGrantsOperationDefinition = listAccessGrantsOperation();
    const listAccessProfilesOperationDefinition = listAccessProfilesOperation();
    const listAlertsOperationDefinition = listAlertsOperation();
    const listDomainAccessGrantsForOrganizationOperationDefinition =
      listDomainAccessGrantsForOrganizationOperation();
    const listDomainsOperationDefinition = listDomainsOperation();
    const listIntegrationsOperationDefinition = listIntegrationsOperation();
    const listOmniDashboardsOperationDefinition = listOmniDashboardsOperation();
    const listSpacesOperationDefinition = listSpacesOperation();
    const listSpacesForOrganizationOperationDefinition =
      listSpacesForOrganizationOperation();
    const listTelemetryFieldsOperationDefinition =
      listTelemetryFieldsOperation();
    const listTelemetryQuerySessionsOperationDefinition =
      listTelemetryQuerySessionsOperation();
    const listViewsOperationDefinition = listViewsOperation();
    const searchPrincipalsOperationDefinition = searchPrincipalsOperation();
    return {
      /** Creates an AccessGrant that authorizes a principal to perform a set of actions on resources in a space. Optionally narrow the grant with scoped actions that limit it to specific resources and fields. Use ListAccessGrants and GetAccessGrant to retrieve grants, and DeleteAccessGrant to remove them. */
      createAccessGrant: bindOperation(createAccessGrantOperation()),
      /** Creates an access profile in a space. Use GetAccessProfile and ListAccessProfiles to retrieve profiles, and UpdateAccessProfile to modify one. */
      createAccessProfile: bindOperation(createAccessProfileOperation()),
      /** Creates a new alert within a space. Use GetAlert and ListAlerts to retrieve alerts, UpdateAlert to modify one, and DeleteAlert to remove it. */
      createAlert: bindOperation(createAlertOperation()),
      /** Creates a domain with identity provider configuration. Use GetDomain to retrieve the domain, UpdateDomain to change its configuration, and CreateSpace to add spaces within it. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates an AccessGrant that authorizes a principal to administer an organization domain. */
      createDomainAccessGrantForOrganization: bindOperation(
        createDomainAccessGrantForOrganizationOperation(),
      ),
      /** Creates an organization-scoped domain for the caller's AWS Organization. Only the organization's management account can call this operation. */
      createDomainForOrganization: bindOperation(
        createDomainForOrganizationOperation(),
      ),
      /** Creates an integration with a third-party provider. Returns the integration identifier and its initial status; when the provider requires interactive consent, an authorization URL is returned for the user to complete setup. */
      createIntegration: bindOperation(createIntegrationOperation()),
      /** Creates a new dashboard within a space. Use GetOmniDashboard and ListOmniDashboards to retrieve dashboards, UpdateOmniDashboard to modify one, and DeleteOmniDashboard to remove it. */
      createOmniDashboard: bindOperation(createOmniDashboardOperation()),
      /** Generates a one-time code for deep-link authentication. Direct the user's browser to the returned deepLinkUrl before it expires. The code is exchanged for an authenticated, domain-scoped session and can be used only once. */
      createOneTimeDeepLinkCode: bindOperation(
        createOneTimeDeepLinkCodeOperation(),
      ),
      /** Creates a space in a domain. Use GetSpace to retrieve the space, ListSpaces to enumerate spaces, UpdateSpace to modify it, and DeleteSpace to remove it. */
      createSpace: bindOperation(createSpaceOperation()),
      /** Creates a new SQL view. A view is a named, reusable SQL query that can be referenced from telemetry queries. View names must be unique within the account and region. Only USER views can be created — MANAGED views are provisioned by AWS. */
      createView: bindOperation(createViewOperation()),
      /** Removes an existing AccessGrant, revoking the access it granted. A service-managed grant cannot be deleted. */
      deleteAccessGrant: bindOperation(deleteAccessGrantOperation()),
      /** Removes an access profile. An access profile cannot be deleted while access grants reference it. */
      deleteAccessProfile: bindOperation(deleteAccessProfileOperation()),
      /** Deletes an alert by its identifier. Idempotent: deleting an alert that has already been removed succeeds without error. */
      deleteAlert: bindOperation(deleteAlertOperation()),
      /** Removes a domain and all of its resources. Call this operation in the Region where the domain was created. A domain cannot be deleted while it contains spaces. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Removes an existing organization access grant, revoking the access it granted. A service-managed grant cannot be deleted. */
      deleteDomainAccessGrantForOrganization: bindOperation(
        deleteDomainAccessGrantForOrganizationOperation(),
      ),
      /** Removes an organization domain and all of its resources. Call this operation in the Region where the domain was created. A domain cannot be deleted while it contains spaces. */
      deleteDomainForOrganization: bindOperation(
        deleteDomainForOrganizationOperation(),
      ),
      /** Deletes an integration. Returns the resulting status. */
      deleteIntegration: bindOperation(deleteIntegrationOperation()),
      /** Removes a dashboard from a space. */
      deleteOmniDashboard: bindOperation(deleteOmniDashboardOperation()),
      /** Removes a space and all of its resources. */
      deleteSpace: bindOperation(deleteSpaceOperation()),
      /** Deletes the specified view. Queries that reference the view fail after it is deleted. Managed views cannot be deleted. */
      deleteView: bindOperation(deleteViewOperation()),
      /** Retrieves the full detail of a single AccessGrant by ID. */
      getAccessGrant: bindOperation(getAccessGrantOperation()),
      /** Retrieves an access profile by ID. The response indicates whether the calling principal is currently allowed to assume the profile. */
      getAccessProfile: bindOperation(getAccessProfileOperation()),
      /** Retrieves a single alert by its identifier. Use ListAlerts to enumerate alerts in the space. */
      getAlert: bindOperation(getAlertOperation()),
      /** Queries the context graph with filtering, traversal, and pagination support. Pagination note: nodes and edges are returned together as a coherent subgraph. Pagination cursors advance over nodes (the primary collection); each page includes all edges connecting nodes within that page. Callers should treat nodes as the paginated collection and edges as supplementary relationship data attached to those nodes. This call returns one page. Use getContextGraphPages to read subsequent pages. */
      getContextGraph: bindOperation(getContextGraphOperationDefinition),
      /** Retrieves the details of a domain by ID. */
      getDomain: bindOperation(getDomainOperation()),
      /** Retrieves the full detail of a single organization access grant by ID. */
      getDomainAccessGrantForOrganization: bindOperation(
        getDomainAccessGrantForOrganizationOperation(),
      ),
      /** Retrieves the details of an organization domain by ID. */
      getDomainForOrganization: bindOperation(
        getDomainForOrganizationOperation(),
      ),
      /** Returns the details of a single integration, identified by its identifier, Amazon Resource Name, or name. */
      getIntegration: bindOperation(getIntegrationOperation()),
      /** Retrieves the intelligence configuration for the calling account. Account is identified via FAS (caller identity). Returns the default configuration if none exists yet. */
      getIntelligenceConfiguration: bindOperation(
        getIntelligenceConfigurationOperation(),
      ),
      /** Retrieves a dashboard by ID within a space. */
      getOmniDashboard: bindOperation(getOmniDashboardOperation()),
      /** Retrieves the details of a space by ID. */
      getSpace: bindOperation(getSpaceOperation()),
      /** Returns temporary credentials for a space in an organization member account. The credentials are valid for one hour. The caller must be the organization's management account or a delegated administrator with access to the target space. The target account must be an active member of the same organization as the domain, and the space must already exist. */
      getSpaceCredentialsForOrganization: bindOperation(
        getSpaceCredentialsForOrganizationOperation(),
      ),
      /** Returns the results for the specified query. This call returns one page. Use getTelemetryQueryResultsPages to read subsequent pages. */
      getTelemetryQueryResults: bindOperation(
        getTelemetryQueryResultsOperationDefinition,
      ),
      /** Returns the definition and metadata of the specified view. */
      getView: bindOperation(getViewOperation()),
      /** Returns AccessGrants, with optional filtering by domain, space, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the current account and Region. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
      listAccessGrants: bindOperation(listAccessGrantsOperationDefinition),
      /** Returns the access profiles in a space. This call returns one page. Use listAccessProfilesPages to read subsequent pages. */
      listAccessProfiles: bindOperation(listAccessProfilesOperationDefinition),
      /** Lists alerts within a space, optionally filtered by exact name(s), a single name prefix, or exact alertId(s), with pagination. Use GetAlert to retrieve a single alert's full detail. This call returns one page. Use listAlertsPages to read subsequent pages. */
      listAlerts: bindOperation(listAlertsOperationDefinition),
      /** Returns organization-level domain access grants, with optional filtering by domain, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the caller's organization. This call returns one page. Use listDomainAccessGrantsForOrganizationPages to read subsequent pages. */
      listDomainAccessGrantsForOrganization: bindOperation(
        listDomainAccessGrantsForOrganizationOperationDefinition,
      ),
      /** Returns the caller's domains: the account-scoped domain and the organization-scoped domain, if either exists. At most two domains are returned. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Lists the integrations in the account, optionally filtered by type, status, or name. Results are paginated. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
      listIntegrations: bindOperation(listIntegrationsOperationDefinition),
      /** Returns the dashboards in a space, optionally filtered by name prefix. This call returns one page. Use listOmniDashboardsPages to read subsequent pages. */
      listOmniDashboards: bindOperation(listOmniDashboardsOperationDefinition),
      /** Returns the spaces in the account, optionally filtered by domain. This call returns one page. Use listSpacesPages to read subsequent pages. */
      listSpaces: bindOperation(listSpacesOperationDefinition),
      /** Returns the spaces across all member accounts in the organization. This call returns one page. Use listSpacesForOrganizationPages to read subsequent pages. */
      listSpacesForOrganization: bindOperation(
        listSpacesForOrganizationOperationDefinition,
      ),
      /** Lists fields available for telemetry queries. Returns a list of fields included in the specified dataset, granular to telemetry type. Returned field names reflect the exact stored casing and are case-sensitive when referenced in query expressions; the query engine does not normalize identifier case. This call returns one page. Use listTelemetryFieldsPages to read subsequent pages. */
      listTelemetryFields: bindOperation(
        listTelemetryFieldsOperationDefinition,
      ),
      /** Lists telemetry query sessions. Returns a list of telemetry query sessions owned by the caller. This call returns one page. Use listTelemetryQuerySessionsPages to read subsequent pages. */
      listTelemetryQuerySessions: bindOperation(
        listTelemetryQuerySessionsOperationDefinition,
      ),
      /** Lists the views in the caller's account and region. Returns a summary for each view, optionally filtered by view type. View definitions are not included — use GetView to retrieve them. This call returns one page. Use listViewsPages to read subsequent pages. */
      listViews: bindOperation(listViewsOperationDefinition),
      /** Creates or updates the intelligence configuration for the calling account. Account is identified via FAS (caller identity). */
      putIntelligenceConfiguration: bindOperation(
        putIntelligenceConfigurationOperation(),
      ),
      /** Searches Identity Center for users and groups in a domain. The domain must be configured with Identity Center. To grant access to a result, pass its principalId to CreateAccessGrant with a principalType of IDC_USER for a user or IDC_GROUP for a group. This call returns one page. Use searchPrincipalsPages to read subsequent pages. */
      searchPrincipals: bindOperation(searchPrincipalsOperationDefinition),
      /** Starts a telemetry query within a session. Submits the provided query string for execution in the specified session. Use GetTelemetryQueryResults to poll for results and check query status. */
      startTelemetryQuery: bindOperation(startTelemetryQueryOperation()),
      /** Starts a new telemetry query session. A session provides a logical grouping for one or more telemetry queries. The returned session ID is required when starting queries via StartTelemetryQuery. */
      startTelemetryQuerySession: bindOperation(
        startTelemetryQuerySessionOperation(),
      ),
      /** Stops a running telemetry query. */
      stopTelemetryQuery: bindOperation(stopTelemetryQueryOperation()),
      /** Stops a telemetry query session. Terminates the specified session. After a session is stopped it cannot be reused. */
      stopTelemetryQuerySession: bindOperation(
        stopTelemetryQuerySessionOperation(),
      ),
      /** Updates the name or description of an access profile. Only the provided fields are changed; omitted fields are left unchanged. */
      updateAccessProfile: bindOperation(updateAccessProfileOperation()),
      /** Updates an existing alert. Only non-null fields overwrite existing values. */
      updateAlert: bindOperation(updateAlertOperation()),
      /** Updates a domain's name or identity provider configuration. Only the provided fields are changed; omitted fields are left unchanged. Renaming a domain also changes the endpoint URLs derived from its name. */
      updateDomain: bindOperation(updateDomainOperation()),
      /** Updates an organization domain's name or identity provider configuration. Call this operation in the Region where the domain was created. Only the provided fields are changed; omitted fields are left unchanged. Renaming a domain also changes the endpoint URLs derived from its name. */
      updateDomainForOrganization: bindOperation(
        updateDomainForOrganizationOperation(),
      ),
      /** Updates an existing integration, identified by its id, ARN, or name. Only the fields you provide are changed. */
      updateIntegration: bindOperation(updateIntegrationOperation()),
      /** Updates an existing dashboard within a space. Only the provided fields are changed; omitted fields are left unchanged. */
      updateOmniDashboard: bindOperation(updateOmniDashboardOperation()),
      /** Updates a space. Only the provided fields are changed; omitted fields are left unchanged. */
      updateSpace: bindOperation(updateSpaceOperation()),
      /** Updates an existing view's definition and/or description. Only the fields you provide are changed. Managed views cannot be updated. */
      updateView: bindOperation(updateViewOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getContextGraphPages: bindOperationPages(
        getContextGraphOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTelemetryQueryResultsPages: bindOperationPages(
        getTelemetryQueryResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessGrantsPages: bindOperationPages(
        listAccessGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessProfilesPages: bindOperationPages(
        listAccessProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAlertsPages: bindOperationPages(listAlertsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainAccessGrantsForOrganizationPages: bindOperationPages(
        listDomainAccessGrantsForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIntegrationsPages: bindOperationPages(
        listIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOmniDashboardsPages: bindOperationPages(
        listOmniDashboardsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpacesPages: bindOperationPages(listSpacesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpacesForOrganizationPages: bindOperationPages(
        listSpacesForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTelemetryFieldsPages: bindOperationPages(
        listTelemetryFieldsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTelemetryQuerySessionsPages: bindOperationPages(
        listTelemetryQuerySessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listViewsPages: bindOperationPages(listViewsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchPrincipalsPages: bindOperationPages(
        searchPrincipalsOperationDefinition,
      ),
    };
  },
);
