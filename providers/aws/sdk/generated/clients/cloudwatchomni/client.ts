import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import {
  AccessDeniedException,
  BatchGetOmniSloReportInput,
  BatchGetOmniSloReportOutput,
  CompleteExperimentRunInput,
  CompleteExperimentRunOutput,
  ConflictException,
  CreateAccessGrantInput,
  CreateAccessGrantOutput,
  CreateAccessProfileInput,
  CreateAccessProfileOutput,
  CreateAlertInput,
  CreateAlertOutput,
  CreateDomainAccessGrantForOrganizationInput,
  CreateDomainAccessGrantForOrganizationOutput,
  CreateDomainForOrganizationInput,
  CreateDomainForOrganizationOutput,
  CreateDomainInput,
  CreateDomainOutput,
  CreateExperimentInput,
  CreateExperimentOutput,
  CreateIntegrationInput,
  CreateIntegrationOutput,
  CreateLookupRequest,
  CreateLookupResponse,
  CreateOmniDashboardInput,
  CreateOmniDashboardOutput,
  CreateOmniSloInput,
  CreateOmniSloOutput,
  CreateOneTimeDeepLinkCodeInput,
  CreateOneTimeDeepLinkCodeOutput,
  CreateProvisioningRolesForOrganizationInput,
  CreateProvisioningRolesForOrganizationOutput,
  CreateSpaceInput,
  CreateSpaceOutput,
  CreateViewRequest,
  CreateViewResponse,
  DeleteAccessGrantInput,
  DeleteAccessGrantOutput,
  DeleteAccessProfileInput,
  DeleteAccessProfileOutput,
  DeleteAlertInput,
  DeleteAlertOutput,
  DeleteDomainAccessGrantForOrganizationInput,
  DeleteDomainAccessGrantForOrganizationOutput,
  DeleteDomainForOrganizationInput,
  DeleteDomainForOrganizationOutput,
  DeleteDomainInput,
  DeleteDomainOutput,
  DeleteExperimentInput,
  DeleteExperimentOutput,
  DeleteExperimentRunInput,
  DeleteExperimentRunOutput,
  DeleteIntegrationInput,
  DeleteIntegrationOutput,
  DeleteLookupRequest,
  DeleteLookupResponse,
  DeleteOmniDashboardInput,
  DeleteOmniDashboardOutput,
  DeleteOmniSloInput,
  DeleteOmniSloOutput,
  DeleteSpaceInput,
  DeleteSpaceOutput,
  DeleteViewRequest,
  DeleteViewResponse,
  GetAccessGrantInput,
  GetAccessGrantOutput,
  GetAccessProfileInput,
  GetAccessProfileOutput,
  GetAlertInput,
  GetAlertOutput,
  GetContextGraphInput,
  GetContextGraphOutput,
  GetDomainAccessGrantForOrganizationInput,
  GetDomainAccessGrantForOrganizationOutput,
  GetDomainForOrganizationInput,
  GetDomainForOrganizationOutput,
  GetDomainInput,
  GetDomainOutput,
  GetExperimentInput,
  GetExperimentOutput,
  GetExperimentRunInput,
  GetExperimentRunOutput,
  GetIntegrationInput,
  GetIntegrationOutput,
  GetIntelligenceConfigurationInput,
  GetIntelligenceConfigurationOutput,
  GetLookupDataRequest,
  GetLookupDataResponse,
  GetLookupRequest,
  GetLookupResponse,
  GetOmniDashboardInput,
  GetOmniDashboardOutput,
  GetOmniSloInput,
  GetOmniSloOutput,
  GetSpaceCredentialsForOrganizationInput,
  GetSpaceCredentialsForOrganizationOutput,
  GetSpaceDataAccessInput,
  GetSpaceDataAccessOutput,
  GetSpaceInput,
  GetSpaceOutput,
  GetTelemetryQueryResultsRequest,
  GetTelemetryQueryResultsResponse,
  GetViewRequest,
  GetViewResponse,
  InternalServerException,
  ListAccessGrantsInput,
  ListAccessGrantsOutput,
  ListAccessProfilesInput,
  ListAccessProfilesOutput,
  ListAlertsInput,
  ListAlertsOutput,
  ListAnomaliesInput,
  ListAnomaliesOutput,
  ListDomainAccessGrantsForOrganizationInput,
  ListDomainAccessGrantsForOrganizationOutput,
  ListDomainsInput,
  ListDomainsOutput,
  ListExperimentRunsInput,
  ListExperimentRunsOutput,
  ListExperimentsInput,
  ListExperimentsOutput,
  ListIntegrationsInput,
  ListIntegrationsOutput,
  ListLookupsRequest,
  ListLookupsResponse,
  ListObservationsInput,
  ListObservationsOutput,
  ListOmniDashboardsInput,
  ListOmniDashboardsOutput,
  ListOmniSlosInput,
  ListOmniSlosOutput,
  ListSpacesForOrganizationInput,
  ListSpacesForOrganizationOutput,
  ListSpacesInput,
  ListSpacesOutput,
  ListTelemetryFieldsRequest,
  ListTelemetryFieldsResponse,
  ListTelemetryQuerySessionsRequest,
  ListTelemetryQuerySessionsResponse,
  ListViewsRequest,
  ListViewsResponse,
  PolicyTooLargeException,
  PutExperimentRunResultsInput,
  PutExperimentRunResultsOutput,
  PutIntelligenceConfigurationInput,
  PutIntelligenceConfigurationOutput,
  ResourceNotFoundException,
  SearchPrincipalsInput,
  SearchPrincipalsOutput,
  ServiceQuotaExceededException,
  StartExperimentRunInput,
  StartExperimentRunOutput,
  StartTelemetryQueryRequest,
  StartTelemetryQueryResponse,
  StartTelemetryQuerySessionRequest,
  StartTelemetryQuerySessionResponse,
  StopExperimentRunInput,
  StopExperimentRunOutput,
  StopTelemetryQueryRequest,
  StopTelemetryQueryResponse,
  StopTelemetryQuerySessionRequest,
  StopTelemetryQuerySessionResponse,
  SubmitFeedbackInput,
  SubmitFeedbackOutput,
  ThrottlingException,
  UpdateAccessProfileInput,
  UpdateAccessProfileOutput,
  UpdateAlertInput,
  UpdateAlertOutput,
  UpdateDomainForOrganizationInput,
  UpdateDomainForOrganizationOutput,
  UpdateDomainInput,
  UpdateDomainOutput,
  UpdateExperimentInput,
  UpdateExperimentOutput,
  UpdateIntegrationInput,
  UpdateIntegrationOutput,
  UpdateLookupRequest,
  UpdateLookupResponse,
  UpdateOmniDashboardInput,
  UpdateOmniDashboardOutput,
  UpdateOmniSloInput,
  UpdateOmniSloOutput,
  UpdateSpaceInput,
  UpdateSpaceOutput,
  UpdateViewRequest,
  UpdateViewResponse,
  ValidationException,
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
  schema: ValidationException,
};

const cloudWatchOmniErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const cloudWatchOmniErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const cloudWatchOmniErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const cloudWatchOmniErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const cloudWatchOmniErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const cloudWatchOmniErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const cloudWatchOmniErrorPolicyTooLargeException = {
  name: "PolicyTooLargeException",
  retryable: null,
  schema: PolicyTooLargeException,
};

const batchGetOmniSloReportOperation = () =>
  ({
    name: "BatchGetOmniSloReport",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/BatchGetOmniSloReport",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(BatchGetOmniSloReportInput) },
    input: BatchGetOmniSloReportInput,
    output: awsCborPayload(BatchGetOmniSloReportOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const completeExperimentRunOperation = () =>
  ({
    name: "CompleteExperimentRun",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CompleteExperimentRun",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(CompleteExperimentRunInput) },
    input: CompleteExperimentRunInput,
    output: awsCborPayload(CompleteExperimentRunOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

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
    requestFields: { payload: awsCborPayload(CreateAccessGrantInput) },
    input: CreateAccessGrantInput,
    output: awsCborPayload(CreateAccessGrantOutput),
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
    requestFields: { payload: awsCborPayload(CreateAccessProfileInput) },
    input: CreateAccessProfileInput,
    output: awsCborPayload(CreateAccessProfileOutput),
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
    requestFields: { payload: awsCborPayload(CreateAlertInput) },
    input: CreateAlertInput,
    output: awsCborPayload(CreateAlertOutput),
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
    requestFields: { payload: awsCborPayload(CreateDomainInput) },
    input: CreateDomainInput,
    output: awsCborPayload(CreateDomainOutput),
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
      payload: awsCborPayload(CreateDomainAccessGrantForOrganizationInput),
    },
    input: CreateDomainAccessGrantForOrganizationInput,
    output: awsCborPayload(CreateDomainAccessGrantForOrganizationOutput),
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
      payload: awsCborPayload(CreateDomainForOrganizationInput),
    },
    input: CreateDomainForOrganizationInput,
    output: awsCborPayload(CreateDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createExperimentOperation = () =>
  ({
    name: "CreateExperiment",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateExperiment",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(CreateExperimentInput) },
    input: CreateExperimentInput,
    output: awsCborPayload(CreateExperimentOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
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
    requestFields: { payload: awsCborPayload(CreateIntegrationInput) },
    input: CreateIntegrationInput,
    output: awsCborPayload(CreateIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createLookupOperation = () =>
  ({
    name: "CreateLookup",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateLookup",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(CreateLookupRequest) },
    input: CreateLookupRequest,
    output: awsCborPayload(CreateLookupResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorAccessDeniedException,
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
    requestFields: { payload: awsCborPayload(CreateOmniDashboardInput) },
    input: CreateOmniDashboardInput,
    output: awsCborPayload(CreateOmniDashboardOutput),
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

const createOmniSloOperation = () =>
  ({
    name: "CreateOmniSlo",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateOmniSlo",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(CreateOmniSloInput) },
    input: CreateOmniSloInput,
    output: awsCborPayload(CreateOmniSloOutput),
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
    requestFields: { payload: awsCborPayload(CreateOneTimeDeepLinkCodeInput) },
    input: CreateOneTimeDeepLinkCodeInput,
    output: awsCborPayload(CreateOneTimeDeepLinkCodeOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const createProvisioningRolesForOrganizationOperation = () =>
  ({
    name: "CreateProvisioningRolesForOrganization",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/CreateProvisioningRolesForOrganization",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: awsCborPayload(CreateProvisioningRolesForOrganizationInput),
    },
    input: CreateProvisioningRolesForOrganizationInput,
    output: awsCborPayload(CreateProvisioningRolesForOrganizationOutput),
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
    requestFields: { payload: awsCborPayload(CreateSpaceInput) },
    input: CreateSpaceInput,
    output: awsCborPayload(CreateSpaceOutput),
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
    requestFields: { payload: awsCborPayload(CreateViewRequest) },
    input: CreateViewRequest,
    output: awsCborPayload(CreateViewResponse),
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
    requestFields: { payload: awsCborPayload(DeleteAccessGrantInput) },
    input: DeleteAccessGrantInput,
    output: awsCborPayload(DeleteAccessGrantOutput),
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
    requestFields: { payload: awsCborPayload(DeleteAccessProfileInput) },
    input: DeleteAccessProfileInput,
    output: awsCborPayload(DeleteAccessProfileOutput),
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
    requestFields: { payload: awsCborPayload(DeleteAlertInput) },
    input: DeleteAlertInput,
    output: awsCborPayload(DeleteAlertOutput),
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
    requestFields: { payload: awsCborPayload(DeleteDomainInput) },
    input: DeleteDomainInput,
    output: awsCborPayload(DeleteDomainOutput),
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
      payload: awsCborPayload(DeleteDomainAccessGrantForOrganizationInput),
    },
    input: DeleteDomainAccessGrantForOrganizationInput,
    output: awsCborPayload(DeleteDomainAccessGrantForOrganizationOutput),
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
      payload: awsCborPayload(DeleteDomainForOrganizationInput),
    },
    input: DeleteDomainForOrganizationInput,
    output: awsCborPayload(DeleteDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteExperimentOperation = () =>
  ({
    name: "DeleteExperiment",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteExperiment",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteExperimentInput) },
    input: DeleteExperimentInput,
    output: awsCborPayload(DeleteExperimentOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteExperimentRunOperation = () =>
  ({
    name: "DeleteExperimentRun",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteExperimentRun",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteExperimentRunInput) },
    input: DeleteExperimentRunInput,
    output: awsCborPayload(DeleteExperimentRunOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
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
    requestFields: { payload: awsCborPayload(DeleteIntegrationInput) },
    input: DeleteIntegrationInput,
    output: awsCborPayload(DeleteIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteLookupOperation = () =>
  ({
    name: "DeleteLookup",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteLookup",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteLookupRequest) },
    input: DeleteLookupRequest,
    output: awsCborPayload(DeleteLookupResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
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
    requestFields: { payload: awsCborPayload(DeleteOmniDashboardInput) },
    input: DeleteOmniDashboardInput,
    output: awsCborPayload(DeleteOmniDashboardOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const deleteOmniSloOperation = () =>
  ({
    name: "DeleteOmniSlo",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/DeleteOmniSlo",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteOmniSloInput) },
    input: DeleteOmniSloInput,
    output: awsCborPayload(DeleteOmniSloOutput),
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
    requestFields: { payload: awsCborPayload(DeleteSpaceInput) },
    input: DeleteSpaceInput,
    output: awsCborPayload(DeleteSpaceOutput),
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
    requestFields: { payload: awsCborPayload(DeleteViewRequest) },
    input: DeleteViewRequest,
    output: awsCborPayload(DeleteViewResponse),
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
    requestFields: { payload: awsCborPayload(GetAccessGrantInput) },
    input: GetAccessGrantInput,
    output: awsCborPayload(GetAccessGrantOutput),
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
    requestFields: { payload: awsCborPayload(GetAccessProfileInput) },
    input: GetAccessProfileInput,
    output: awsCborPayload(GetAccessProfileOutput),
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
    requestFields: { payload: awsCborPayload(GetAlertInput) },
    input: GetAlertInput,
    output: awsCborPayload(GetAlertOutput),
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
    requestFields: { payload: awsCborPayload(GetContextGraphInput) },
    input: GetContextGraphInput,
    output: awsCborPayload(GetContextGraphOutput),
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
    requestFields: { payload: awsCborPayload(GetDomainInput) },
    input: GetDomainInput,
    output: awsCborPayload(GetDomainOutput),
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
      payload: awsCborPayload(GetDomainAccessGrantForOrganizationInput),
    },
    input: GetDomainAccessGrantForOrganizationInput,
    output: awsCborPayload(GetDomainAccessGrantForOrganizationOutput),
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
    requestFields: { payload: awsCborPayload(GetDomainForOrganizationInput) },
    input: GetDomainForOrganizationInput,
    output: awsCborPayload(GetDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getExperimentOperation = () =>
  ({
    name: "GetExperiment",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetExperiment",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetExperimentInput) },
    input: GetExperimentInput,
    output: awsCborPayload(GetExperimentOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getExperimentRunOperation = () =>
  ({
    name: "GetExperimentRun",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetExperimentRun",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetExperimentRunInput) },
    input: GetExperimentRunInput,
    output: awsCborPayload(GetExperimentRunOutput),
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
    requestFields: { payload: awsCborPayload(GetIntegrationInput) },
    input: GetIntegrationInput,
    output: awsCborPayload(GetIntegrationOutput),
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
      payload: awsCborPayload(GetIntelligenceConfigurationInput),
    },
    input: GetIntelligenceConfigurationInput,
    output: awsCborPayload(GetIntelligenceConfigurationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getLookupOperation = () =>
  ({
    name: "GetLookup",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetLookup",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetLookupRequest) },
    input: GetLookupRequest,
    output: awsCborPayload(GetLookupResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getLookupDataOperation = () =>
  ({
    name: "GetLookupData",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetLookupData",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetLookupDataRequest) },
    input: GetLookupDataRequest,
    output: awsCborPayload(GetLookupDataResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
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
    requestFields: { payload: awsCborPayload(GetOmniDashboardInput) },
    input: GetOmniDashboardInput,
    output: awsCborPayload(GetOmniDashboardOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getOmniSloOperation = () =>
  ({
    name: "GetOmniSlo",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetOmniSlo",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetOmniSloInput) },
    input: GetOmniSloInput,
    output: awsCborPayload(GetOmniSloOutput),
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
    requestFields: { payload: awsCborPayload(GetSpaceInput) },
    input: GetSpaceInput,
    output: awsCborPayload(GetSpaceOutput),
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
      payload: awsCborPayload(GetSpaceCredentialsForOrganizationInput),
    },
    input: GetSpaceCredentialsForOrganizationInput,
    output: awsCborPayload(GetSpaceCredentialsForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const getSpaceDataAccessOperation = () =>
  ({
    name: "GetSpaceDataAccess",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/GetSpaceDataAccess",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetSpaceDataAccessInput) },
    input: GetSpaceDataAccessInput,
    output: awsCborPayload(GetSpaceDataAccessOutput),
    errors: [
      cloudWatchOmniErrorPolicyTooLargeException,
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
    requestFields: { payload: awsCborPayload(GetTelemetryQueryResultsRequest) },
    input: GetTelemetryQueryResultsRequest,
    output: awsCborPayload(GetTelemetryQueryResultsResponse),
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
    requestFields: { payload: awsCborPayload(GetViewRequest) },
    input: GetViewRequest,
    output: awsCborPayload(GetViewResponse),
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
    requestFields: { payload: awsCborPayload(ListAccessGrantsInput) },
    input: ListAccessGrantsInput,
    output: awsCborPayload(ListAccessGrantsOutput),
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
    requestFields: { payload: awsCborPayload(ListAccessProfilesInput) },
    input: ListAccessProfilesInput,
    output: awsCborPayload(ListAccessProfilesOutput),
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
    requestFields: { payload: awsCborPayload(ListAlertsInput) },
    input: ListAlertsInput,
    output: awsCborPayload(ListAlertsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listAnomaliesOperation = () =>
  ({
    name: "ListAnomalies",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListAnomalies",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListAnomaliesInput) },
    input: ListAnomaliesInput,
    output: awsCborPayload(ListAnomaliesOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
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
      payload: awsCborPayload(ListDomainAccessGrantsForOrganizationInput),
    },
    input: ListDomainAccessGrantsForOrganizationInput,
    output: awsCborPayload(ListDomainAccessGrantsForOrganizationOutput),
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
    requestFields: { payload: awsCborPayload(ListDomainsInput) },
    input: ListDomainsInput,
    output: awsCborPayload(ListDomainsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listExperimentRunsOperation = () =>
  ({
    name: "ListExperimentRuns",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListExperimentRuns",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListExperimentRunsInput) },
    input: ListExperimentRunsInput,
    output: awsCborPayload(ListExperimentRunsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listExperimentsOperation = () =>
  ({
    name: "ListExperiments",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListExperiments",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListExperimentsInput) },
    input: ListExperimentsInput,
    output: awsCborPayload(ListExperimentsOutput),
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
    requestFields: { payload: awsCborPayload(ListIntegrationsInput) },
    input: ListIntegrationsInput,
    output: awsCborPayload(ListIntegrationsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listLookupsOperation = () =>
  ({
    name: "ListLookups",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListLookups",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListLookupsRequest) },
    input: ListLookupsRequest,
    output: awsCborPayload(ListLookupsResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listObservationsOperation = () =>
  ({
    name: "ListObservations",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListObservations",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListObservationsInput) },
    input: ListObservationsInput,
    output: awsCborPayload(ListObservationsOutput),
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
    requestFields: { payload: awsCborPayload(ListOmniDashboardsInput) },
    input: ListOmniDashboardsInput,
    output: awsCborPayload(ListOmniDashboardsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const listOmniSlosOperation = () =>
  ({
    name: "ListOmniSlos",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/ListOmniSlos",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListOmniSlosInput) },
    input: ListOmniSlosInput,
    output: awsCborPayload(ListOmniSlosOutput),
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
    requestFields: { payload: awsCborPayload(ListSpacesInput) },
    input: ListSpacesInput,
    output: awsCborPayload(ListSpacesOutput),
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
    requestFields: { payload: awsCborPayload(ListSpacesForOrganizationInput) },
    input: ListSpacesForOrganizationInput,
    output: awsCborPayload(ListSpacesForOrganizationOutput),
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
    requestFields: { payload: awsCborPayload(ListTelemetryFieldsRequest) },
    input: ListTelemetryFieldsRequest,
    output: awsCborPayload(ListTelemetryFieldsResponse),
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
      payload: awsCborPayload(ListTelemetryQuerySessionsRequest),
    },
    input: ListTelemetryQuerySessionsRequest,
    output: awsCborPayload(ListTelemetryQuerySessionsResponse),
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
    requestFields: { payload: awsCborPayload(ListViewsRequest) },
    input: ListViewsRequest,
    output: awsCborPayload(ListViewsResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const putExperimentRunResultsOperation = () =>
  ({
    name: "PutExperimentRunResults",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/PutExperimentRunResults",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(PutExperimentRunResultsInput) },
    input: PutExperimentRunResultsInput,
    output: awsCborPayload(PutExperimentRunResultsOutput),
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
      payload: awsCborPayload(PutIntelligenceConfigurationInput),
    },
    input: PutIntelligenceConfigurationInput,
    output: awsCborPayload(PutIntelligenceConfigurationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorConflictException,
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
    requestFields: { payload: awsCborPayload(SearchPrincipalsInput) },
    input: SearchPrincipalsInput,
    output: awsCborPayload(SearchPrincipalsOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const startExperimentRunOperation = () =>
  ({
    name: "StartExperimentRun",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/StartExperimentRun",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(StartExperimentRunInput) },
    input: StartExperimentRunInput,
    output: awsCborPayload(StartExperimentRunOutput),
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
    requestFields: { payload: awsCborPayload(StartTelemetryQueryRequest) },
    input: StartTelemetryQueryRequest,
    output: awsCborPayload(StartTelemetryQueryResponse),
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
      payload: awsCborPayload(StartTelemetryQuerySessionRequest),
    },
    input: StartTelemetryQuerySessionRequest,
    output: awsCborPayload(StartTelemetryQuerySessionResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorServiceQuotaExceededException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const stopExperimentRunOperation = () =>
  ({
    name: "StopExperimentRun",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/StopExperimentRun",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(StopExperimentRunInput) },
    input: StopExperimentRunInput,
    output: awsCborPayload(StopExperimentRunOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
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
    requestFields: { payload: awsCborPayload(StopTelemetryQueryRequest) },
    input: StopTelemetryQueryRequest,
    output: awsCborPayload(StopTelemetryQueryResponse),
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
      payload: awsCborPayload(StopTelemetryQuerySessionRequest),
    },
    input: StopTelemetryQuerySessionRequest,
    output: awsCborPayload(StopTelemetryQuerySessionResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const submitFeedbackOperation = () =>
  ({
    name: "SubmitFeedback",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/SubmitFeedback",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(SubmitFeedbackInput) },
    input: SubmitFeedbackInput,
    output: awsCborPayload(SubmitFeedbackOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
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
    requestFields: { payload: awsCborPayload(UpdateAccessProfileInput) },
    input: UpdateAccessProfileInput,
    output: awsCborPayload(UpdateAccessProfileOutput),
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
    requestFields: { payload: awsCborPayload(UpdateAlertInput) },
    input: UpdateAlertInput,
    output: awsCborPayload(UpdateAlertOutput),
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
    requestFields: { payload: awsCborPayload(UpdateDomainInput) },
    input: UpdateDomainInput,
    output: awsCborPayload(UpdateDomainOutput),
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
      payload: awsCborPayload(UpdateDomainForOrganizationInput),
    },
    input: UpdateDomainForOrganizationInput,
    output: awsCborPayload(UpdateDomainForOrganizationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateExperimentOperation = () =>
  ({
    name: "UpdateExperiment",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateExperiment",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateExperimentInput) },
    input: UpdateExperimentInput,
    output: awsCborPayload(UpdateExperimentOutput),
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
    requestFields: { payload: awsCborPayload(UpdateIntegrationInput) },
    input: UpdateIntegrationInput,
    output: awsCborPayload(UpdateIntegrationOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

const updateLookupOperation = () =>
  ({
    name: "UpdateLookup",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateLookup",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateLookupRequest) },
    input: UpdateLookupRequest,
    output: awsCborPayload(UpdateLookupResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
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
    requestFields: { payload: awsCborPayload(UpdateOmniDashboardInput) },
    input: UpdateOmniDashboardInput,
    output: awsCborPayload(UpdateOmniDashboardOutput),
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

const updateOmniSloOperation = () =>
  ({
    name: "UpdateOmniSlo",
    method: "POST",
    path: "/service/CloudWatchOmniFrontend/operation/UpdateOmniSlo",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateOmniSloInput) },
    input: UpdateOmniSloInput,
    output: awsCborPayload(UpdateOmniSloOutput),
    errors: [
      cloudWatchOmniErrorValidationException,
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
    requestFields: { payload: awsCborPayload(UpdateSpaceInput) },
    input: UpdateSpaceInput,
    output: awsCborPayload(UpdateSpaceOutput),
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
    requestFields: { payload: awsCborPayload(UpdateViewRequest) },
    input: UpdateViewRequest,
    output: awsCborPayload(UpdateViewResponse),
    errors: [
      cloudWatchOmniErrorValidationException,
      cloudWatchOmniErrorAccessDeniedException,
      cloudWatchOmniErrorResourceNotFoundException,
      cloudWatchOmniErrorConflictException,
      cloudWatchOmniErrorThrottlingException,
      cloudWatchOmniErrorInternalServerException,
    ],
  }) as const;

/** Returns the current measurements of up to 50 SLOs in one space: state, attainment, error budget consumed, burn rate over one recent window, and the estimated time the budget runs out. GetOmniSlo and ListOmniSlos report the measurement taken when the state last changed; this operation reports it as of now. Each requested SLO appears exactly once, in reports or in errors. An SLO that does not exist in the space is a NOT_FOUND entry in errors, not a failure of the call. */
export const makeBatchGetOmniSloReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(batchGetOmniSloReportOperation()),
  );

/** Completes a run that is reported from the caller's code. Call this after reporting the run's cases with PutExperimentRunResults. The run's status becomes COMPLETED, and the service computes its summary and, when it has a rule, its verdict. Cases that were never reported count as not run. The run record is written to the run's log stream in the experiment's results log group. After the run ends, PutExperimentRunResults calls for it fail with a ConflictException (RUN_TERMINAL). */
export const makeCompleteExperimentRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(completeExperimentRunOperation()),
  );

/** Creates an AccessGrant that authorizes a principal to perform a set of actions on resources in a space. Optionally narrow the grant with scoped actions that limit it to specific resources and fields. Use ListAccessGrants and GetAccessGrant to retrieve grants, and DeleteAccessGrant to remove them. */
export const makeCreateAccessGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createAccessGrantOperation()),
  );

/** Creates an access profile in a space. Use GetAccessProfile and ListAccessProfiles to retrieve profiles, and UpdateAccessProfile to modify one. */
export const makeCreateAccessProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createAccessProfileOperation()),
  );

/** Creates a new alert within a space. Use GetAlert and ListAlerts to retrieve alerts, UpdateAlert to modify one, and DeleteAlert to remove it. */
export const makeCreateAlert = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createAlertOperation()),
  );

/** Creates a domain with identity provider configuration. Use GetDomain to retrieve the domain, UpdateDomain to change its configuration, and CreateSpace to add spaces within it. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createDomainOperation()),
  );

/** Creates an AccessGrant that authorizes a principal to administer an organization domain. */
export const makeCreateDomainAccessGrantForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createDomainAccessGrantForOrganizationOperation(),
    ),
  );

/** Creates an organization-scoped domain for the caller's AWS Organization. Only the organization's management account can call this operation. */
export const makeCreateDomainForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createDomainForOrganizationOperation(),
    ),
  );

/** Creates an experiment. An experiment defines the target its runs are tested against and the configuration for its type; each run specifies the dataset it tests and the evaluators it is scored with. The name, description, and configuration can be changed later, but the target and type cannot. Use GetExperiment to retrieve the experiment, ListExperiments to enumerate experiments, UpdateExperiment to modify it, and DeleteExperiment to remove it. */
export const makeCreateExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createExperimentOperation()),
  );

/** Creates an integration with a third-party provider. Returns the integration identifier and its initial status; when the provider requires interactive consent, an authorization URL is returned for the user to complete setup. */
export const makeCreateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createIntegrationOperation()),
  );

/** Creates a lookup table from CSV content. A lookup table is a named set of rows that telemetry queries can join against. Every column is stored as a string. Lookup table names must be unique within the account and Region. */
export const makeCreateLookup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createLookupOperation()),
  );

/** Creates a new dashboard within a space. Use GetOmniDashboard and ListOmniDashboards to retrieve dashboards, UpdateOmniDashboard to modify one, and DeleteOmniDashboard to remove it. */
export const makeCreateOmniDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createOmniDashboardOperation()),
  );

/** Creates a service level objective (SLO) within a space. The SLO measures a service against a reliability target over a time window. */
export const makeCreateOmniSlo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createOmniSloOperation()),
  );

/** Generates a one-time code for deep-link authentication. Direct the user's browser to the returned deepLinkUrl before it expires. The code is exchanged for an authenticated, domain-scoped session and can be used only once. */
export const makeCreateOneTimeDeepLinkCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createOneTimeDeepLinkCodeOperation(),
    ),
  );

/** Creates the IAM roles that an organization member account needs before a space can be set up in it: the provisioning role, the space data access role, and the dataset integration role. It also creates an AgentCore evaluation role when `agentCoreEvaluationRoleConfiguration` is set. The provisioning role is reused when it already exists in the target account. The other roles are created once per `clientToken`: retrying with the same token and input returns the same roles. The caller must be the organization's management account or a delegated administrator with an access grant on the organization domain. The target account must be an active member of the same organization as the domain, and must not be the management account. Fails with ServiceQuotaExceededException when the target member account already has the maximum number of roles of a type the call creates, or has reached an IAM quota. */
export const makeCreateProvisioningRolesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      createProvisioningRolesForOrganizationOperation(),
    ),
  );

/** Creates a space in a domain. Use GetSpace to retrieve the space, ListSpaces to enumerate spaces, UpdateSpace to modify it, and DeleteSpace to remove it. */
export const makeCreateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createSpaceOperation()),
  );

/** Creates a new SQL view. A view is a named, reusable SQL query that can be referenced from telemetry queries. View names must be unique within the account and region. Only USER views can be created — MANAGED views are provisioned by AWS. */
export const makeCreateView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(createViewOperation()),
  );

/** Removes an existing AccessGrant, revoking the access it granted. A service-managed grant cannot be deleted. */
export const makeDeleteAccessGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteAccessGrantOperation()),
  );

/** Removes an access profile. An access profile cannot be deleted while access grants reference it. */
export const makeDeleteAccessProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteAccessProfileOperation()),
  );

/** Deletes an alert by its identifier. Idempotent: deleting an alert that has already been removed succeeds without error. */
export const makeDeleteAlert = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteAlertOperation()),
  );

/** Removes a domain and all of its resources. Call this operation in the Region where the domain was created. A domain cannot be deleted while it contains spaces. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteDomainOperation()),
  );

/** Removes an existing organization access grant, revoking the access it granted. A service-managed grant cannot be deleted. */
export const makeDeleteDomainAccessGrantForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      deleteDomainAccessGrantForOrganizationOperation(),
    ),
  );

/** Removes an organization domain and all of its resources. Call this operation in the Region where the domain was created. A domain cannot be deleted while it contains spaces. */
export const makeDeleteDomainForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      deleteDomainForOrganizationOperation(),
    ),
  );

/** Deletes an experiment and its runs. The runs' stored results and cases are also deleted; records in the caller's log group are kept. Fails with a ConflictException while a run is RUNNING or STOPPING; stop the runs first. Deleting an experiment that does not exist or was already deleted succeeds. A large experiment can take more than one call: while the delete is still in progress, the call fails with a ConflictException (DELETE_IN_PROGRESS), and repeating the call continues it. */
export const makeDeleteExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteExperimentOperation()),
  );

/** Deletes a run that has ended. Also deletes the run's stored results and cases, and the live control run of a target run. Records in the experiment's results log group, in the log stream {experimentId}/{runId}, are kept, so a deleted run's ID cannot be reused: PutExperimentRunResults fails with a ConflictException (RUN_ID_DELETED). Deleting a run that does not exist or was already deleted succeeds, but the experiment must exist. Fails with a ConflictException (RUN_ACTIVE) while the run is RUNNING or STOPPING; stop or complete it first. Also fails with RUN_REFERENCED for a live control run while its target run exists, and for the control of a RUNNING or STOPPING run. A run with many cases can need more than one call: DELETE_IN_PROGRESS means the delete is still in progress, and repeating the call continues it. */
export const makeDeleteExperimentRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteExperimentRunOperation()),
  );

/** Deletes an integration. Returns the resulting status. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteIntegrationOperation()),
  );

/** Deletes the specified lookup table. Queries that join against the lookup table fail after it is deleted. */
export const makeDeleteLookup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteLookupOperation()),
  );

/** Removes a dashboard from a space. */
export const makeDeleteOmniDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteOmniDashboardOperation()),
  );

/** Deletes an SLO by its identifier and stops its evaluation. Idempotent: deleting an SLO that has already been removed succeeds without error. An SLO that alerts reference is refused with a ConflictException (conflictType RESOURCE_IN_USE) unless force is true. The error does not name the alerts; ListAlerts with filterCriteria.sloIds lists them. With force, the alerts are not changed: the SLO's metrics stop being published, so they report their noData state (NODATA by default) until they are deleted or pointed at another SLO. */
export const makeDeleteOmniSlo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteOmniSloOperation()),
  );

/** Removes a space and all of its resources. */
export const makeDeleteSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteSpaceOperation()),
  );

/** Deletes the specified view. Queries that reference the view fail after it is deleted. Managed views cannot be deleted. */
export const makeDeleteView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(deleteViewOperation()),
  );

/** Retrieves the full detail of a single AccessGrant by ID. */
export const makeGetAccessGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getAccessGrantOperation()),
  );

/** Retrieves an access profile by ID. The response indicates whether the calling principal is currently allowed to assume the profile. */
export const makeGetAccessProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getAccessProfileOperation()),
  );

/** Retrieves a single alert by its identifier. Use ListAlerts to enumerate alerts in the space. */
export const makeGetAlert = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getAlertOperation()),
  );

/** Queries the context graph with filtering, traversal, and pagination support. Pagination note: nodes and edges are returned together as a coherent subgraph. Pagination cursors advance over nodes (the primary collection); each page includes all edges connecting nodes within that page. Callers should treat nodes as the paginated collection and edges as supplementary relationship data attached to those nodes. This call returns one page. Use getContextGraphPages to read subsequent pages. */
export const makeGetContextGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getContextGraphOperation()),
  );

/** Retrieves the details of a domain by ID. */
export const makeGetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getDomainOperation()),
  );

/** Retrieves the full detail of a single organization access grant by ID. */
export const makeGetDomainAccessGrantForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getDomainAccessGrantForOrganizationOperation(),
    ),
  );

/** Retrieves the details of an organization domain by ID. */
export const makeGetDomainForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getDomainForOrganizationOperation(),
    ),
  );

/** Retrieves the details of an experiment by ID. The response includes the experiment's target, type, configuration, run count, latest run, and baseline run. To read the experiment's tags, call ListTagsForResource with its ARN. Use ListExperiments to enumerate experiments. */
export const makeGetExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getExperimentOperation()),
  );

/** Retrieves the details of a run. The response includes the run's status, progress, case summary, evaluator metrics and, when it has a rule, its verdict and the checks behind it. For a hosted run, it also includes the batch evaluation's progress. */
export const makeGetExperimentRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getExperimentRunOperation()),
  );

/** Returns the details of a single integration, identified by its identifier, Amazon Resource Name, or name. */
export const makeGetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getIntegrationOperation()),
  );

/** Retrieves the intelligence configuration for the calling account in the current Region. The account is the account of the caller's credentials; the request does not name it. If the account has no configuration yet, the response is the default configuration, with intelligenceEnabled set to false. */
export const makeGetIntelligenceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getIntelligenceConfigurationOperation(),
    ),
  );

/** Returns the metadata of the specified lookup table. */
export const makeGetLookup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getLookupOperation()),
  );

/** Returns the content of the specified lookup table as CSV. */
export const makeGetLookupData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getLookupDataOperation()),
  );

/** Retrieves a dashboard by ID within a space. */
export const makeGetOmniDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getOmniDashboardOperation()),
  );

/** Retrieves a single service level objective (SLO) by its identifier, including its definition and its current state. The state reports the measurement taken when the state last changed, not a live figure. Use ListOmniSlos to enumerate the SLOs in a space. */
export const makeGetOmniSlo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getOmniSloOperation()),
  );

/** Retrieves the details of a space by ID. */
export const makeGetSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getSpaceOperation()),
  );

/** Returns temporary credentials for a space in an organization member account. The credentials are valid for one hour. The caller must be the organization's management account or a delegated administrator with access to the target space. The target account must be an active member of the same organization as the domain, and the space must already exist. */
export const makeGetSpaceCredentialsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getSpaceCredentialsForOrganizationOperation(),
    ),
  );

/** Returns temporary credentials for working with data in a space, limited to the actions you request. The credentials allow only the requested actions that can be granted in the space and that your access grants allow. Requested actions that cannot be conferred are ignored rather than rejected. */
export const makeGetSpaceDataAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getSpaceDataAccessOperation()),
  );

/** Returns the results for the specified query. This call returns one page. Use getTelemetryQueryResultsPages to read subsequent pages. */
export const makeGetTelemetryQueryResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      getTelemetryQueryResultsOperation(),
    ),
  );

/** Returns the definition and metadata of the specified view. */
export const makeGetView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(getViewOperation()),
  );

/** Returns AccessGrants, with optional filtering by domain, space, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the current account and Region. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
export const makeListAccessGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAccessGrantsOperation()),
  );

/** Returns the access profiles in a space. This call returns one page. Use listAccessProfilesPages to read subsequent pages. */
export const makeListAccessProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAccessProfilesOperation()),
  );

/** Lists alerts within a space, optionally filtered by exact name(s), a single name prefix, or exact alertId(s), with pagination. Use GetAlert to retrieve a single alert's full detail. This call returns one page. Use listAlertsPages to read subsequent pages. */
export const makeListAlerts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAlertsOperation()),
  );

/** This operation is part of Observations, which is in preview release for Amazon CloudWatch Omni and is subject to change. Retrieves the anomalies matching the given filters. This call returns one page. Use listAnomaliesPages to read subsequent pages. */
export const makeListAnomalies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listAnomaliesOperation()),
  );

/** Returns organization-level domain access grants, with optional filtering by domain, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the caller's organization. This call returns one page. Use listDomainAccessGrantsForOrganizationPages to read subsequent pages. */
export const makeListDomainAccessGrantsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      listDomainAccessGrantsForOrganizationOperation(),
    ),
  );

/** Returns the caller's domains: the account-scoped domain and the organization-scoped domain, if either exists. At most two domains are returned. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listDomainsOperation()),
  );

/** Lists the runs of an experiment. Returns a summary for each run, newest first. Use GetExperimentRun to retrieve a single run's full details. This call returns one page. Use listExperimentRunsPages to read subsequent pages. */
export const makeListExperimentRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listExperimentRunsOperation()),
  );

/** Lists the experiments in the caller's account. Returns a summary for each experiment, newest first. Results can be filtered by experiment type, target service name, and creation time. An experiment is returned only when it matches every specified filter. Use GetExperiment to retrieve a single experiment's full detail. To find experiments by tag, use the Resource Groups Tagging API. This call returns one page. Use listExperimentsPages to read subsequent pages. */
export const makeListExperiments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listExperimentsOperation()),
  );

/** Lists the integrations in the account, optionally filtered by type, status, or name. Results are paginated. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
export const makeListIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listIntegrationsOperation()),
  );

/** Lists the lookup tables in the caller's account and Region. Returns a summary for each table. Content is not included. This call returns one page. Use listLookupsPages to read subsequent pages. */
export const makeListLookups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listLookupsOperation()),
  );

/** This operation is part of Observations, which is in preview release for Amazon CloudWatch Omni and is subject to change. Lists observations matching the given filters. This call returns one page. Use listObservationsPages to read subsequent pages. */
export const makeListObservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listObservationsOperation()),
  );

/** Returns the dashboards in a space, optionally filtered by name prefix. This call returns one page. Use listOmniDashboardsPages to read subsequent pages. */
export const makeListOmniDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listOmniDashboardsOperation()),
  );

/** Lists the SLOs in a space, with their current state, optionally filtered and sorted, with pagination. Each item reports the measurement taken when its state last changed. This call returns one page. Use listOmniSlosPages to read subsequent pages. */
export const makeListOmniSlos = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listOmniSlosOperation()),
  );

/** Returns the spaces in the account, optionally filtered by domain. This call returns one page. Use listSpacesPages to read subsequent pages. */
export const makeListSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listSpacesOperation()),
  );

/** Returns the spaces across all member accounts in the organization. This call returns one page. Use listSpacesForOrganizationPages to read subsequent pages. */
export const makeListSpacesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      listSpacesForOrganizationOperation(),
    ),
  );

/** Lists fields available for telemetry queries. Returns a list of fields included in the specified dataset, granular to telemetry type. Returned field names reflect the exact stored casing and are case-sensitive when referenced in query expressions; the query engine does not normalize identifier case. This call returns one page. Use listTelemetryFieldsPages to read subsequent pages. */
export const makeListTelemetryFields = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listTelemetryFieldsOperation()),
  );

/** Lists telemetry query sessions. Returns a list of telemetry query sessions owned by the caller. This call returns one page. Use listTelemetryQuerySessionsPages to read subsequent pages. */
export const makeListTelemetryQuerySessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      listTelemetryQuerySessionsOperation(),
    ),
  );

/** Lists the views in the caller's account and region. Returns a summary for each view, optionally filtered by view type. View definitions are not included — use GetView to retrieve them. This call returns one page. Use listViewsPages to read subsequent pages. */
export const makeListViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(listViewsOperation()),
  );

/** Reports a batch of scored cases for a run. Applies to runs reported from the caller's code (REPORTED runs). Each call reports up to 25 cases. The first call with a new runId creates the run and must include the run block. Repeat the call to report more cases, then call CompleteExperimentRun to end the run. Fails with a ConflictException (RUN_TERMINAL) for a run that has ended, and (RUN_ID_DELETED) for the runId of a deleted run. The batch is atomic: an invalid item fails the whole request with a ValidationException that names the item and field (for example, results[3].caseId), and nothing is written. A request is at most 1 MB, and each results item at most 256 KB as canonical JSON. A larger item fails with a ValidationException, and a larger request is rejected before it reaches the API. */
export const makePutExperimentRunResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      putExperimentRunResultsOperation(),
    ),
  );

/** Creates or updates the intelligence configuration for the calling account in the current Region. The account is the account of the caller's credentials; the request does not name it. Set intelligenceEnabled to true to enable Observations, or to false to disable it. A request that sets no setting fails with ValidationException. Each setting that the request sends replaces the stored value, and each setting that it omits stays unchanged. An automatic-investigation entry for the stored integration sent without minimumSeverity keeps the stored minimumSeverity. The service does not check whether the configuration changed after the caller last read it. The request carries no version, so a request based on an earlier GetIntelligenceConfiguration response replaces any change saved after that read, and no error is returned. One exception is a notification target sent with a targetId that is no longer stored, for example because another save removed it, which fails with ValidationException. ConflictException means only that another update was saved while this request was being processed, after the service read the configuration for this request and before it saved the result. The service checks for such a change to the notification targets when the request carries notificationTargets, to the automatic-investigation entries when it carries autoInvestigations, and to the KMS key when it sets a new key or removes the key. A request that adds a notification target or changes its filter also fails with ConflictException if Observations is turned off while the request is being processed. Other updates saved while the request is being processed can also cause ConflictException. When the request fails with ConflictException, nothing is saved. To lower the chance of replacing another caller's change, call GetIntelligenceConfiguration right before saving, and omit each setting that you do not mean to change. The service does not use clientToken to recognize a retry, so a retried request is processed again like a new one (see clientToken). */
export const makePutIntelligenceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      putIntelligenceConfigurationOperation(),
    ),
  );

/** Searches Identity Center for users and groups in a domain. The domain must be configured with Identity Center. To grant access to a result, pass its principalId to CreateAccessGrant with a principalType of IDC_USER for a user or IDC_GROUP for a group. This call returns one page. Use searchPrincipalsPages to read subsequent pages. */
export const makeSearchPrincipals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(searchPrincipalsOperation()),
  );

/** Starts a hosted run of an experiment. The service runs the dataset's cases against the given version of the experiment's target with an Amazon Bedrock AgentCore batch evaluation and scores them with the given evaluators. The run starts as RUNNING and ends as COMPLETED, or as DID_NOT_FINISH when it is stopped or fails. Use GetExperimentRun to check the run's progress. When the run has a rule, it gets a verdict when it ends. A target control starts a second, live control run alongside this one. */
export const makeStartExperimentRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(startExperimentRunOperation()),
  );

/** Starts a telemetry query within a session. Submits the provided query string for execution in the specified session. Use GetTelemetryQueryResults to poll for results and check query status. */
export const makeStartTelemetryQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(startTelemetryQueryOperation()),
  );

/** Starts a new telemetry query session. A session provides a logical grouping for one or more telemetry queries. The returned session ID is required when starting queries via StartTelemetryQuery. */
export const makeStartTelemetryQuerySession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      startTelemetryQuerySessionOperation(),
    ),
  );

/** Stops a run. Applies to runs reported from the caller's code and to hosted runs. The run ends as DID_NOT_FINISH with statusReason STOPPED; a hosted run is STOPPING until its batch evaluation has stopped. Stopping a run that is STOPPING or has ended returns its current state. Fails with a ConflictException (RUN_TERMINAL) while a CompleteExperimentRun call is finishing the run; retry CompleteExperimentRun instead. */
export const makeStopExperimentRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(stopExperimentRunOperation()),
  );

/** Stops a running telemetry query. */
export const makeStopTelemetryQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(stopTelemetryQueryOperation()),
  );

/** Stops a telemetry query session. Terminates the specified session. After a session is stopped it cannot be reused. */
export const makeStopTelemetryQuerySession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      stopTelemetryQuerySessionOperation(),
    ),
  );

/** This operation is in preview release for Amazon CloudWatch Omni and is subject to change. Sends feedback about the CloudWatch Omni observability experience. Describe what was helpful, wrong, or missing in the `text` member. The feedback is recorded against the calling account, which is taken from the caller's identity rather than from the request. */
export const makeSubmitFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(submitFeedbackOperation()),
  );

/** Updates the name or description of an access profile. Only the provided fields are changed; omitted fields are left unchanged. */
export const makeUpdateAccessProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateAccessProfileOperation()),
  );

/** Updates an existing alert. Only non-null fields overwrite existing values. */
export const makeUpdateAlert = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateAlertOperation()),
  );

/** Updates a domain's name or identity provider configuration. Only the provided fields are changed; omitted fields are left unchanged. Renaming a domain also changes the endpoint URLs derived from its name. */
export const makeUpdateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateDomainOperation()),
  );

/** Updates an organization domain's name or identity provider configuration. Call this operation in the Region where the domain was created. Only the provided fields are changed; omitted fields are left unchanged. Renaming a domain also changes the endpoint URLs derived from its name. */
export const makeUpdateDomainForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(
      updateDomainForOrganizationOperation(),
    ),
  );

/** Updates an experiment. Only the provided fields are changed; omitted fields are left unchanged. A request must set at least one of name, description, experimentConfig, or baselineRunId, and the target and type cannot be changed. Fails with a ConflictException if experimentConfig is changed while a run is RUNNING or STOPPING. Changes to the name, description, or baseline run are always allowed. */
export const makeUpdateExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateExperimentOperation()),
  );

/** Updates an existing integration, identified by its id, ARN, or name. Only the fields you provide are changed. */
export const makeUpdateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateIntegrationOperation()),
  );

/** Replaces a lookup table's content, its description, or both. Only the fields you provide are changed. Replacing the content replaces every row: there is no partial row update. */
export const makeUpdateLookup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateLookupOperation()),
  );

/** Updates an existing dashboard within a space. Only the provided fields are changed; omitted fields are left unchanged. */
export const makeUpdateOmniDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateOmniDashboardOperation()),
  );

/** Updates an existing SLO. Omitted members are left unchanged, and a member that is present replaces that block whole, so read the SLO, change it, and write it back. Changing the SLI starts a new revision, which restarts the window totals. */
export const makeUpdateOmniSlo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateOmniSloOperation()),
  );

/** Updates a space. Only the provided fields are changed; omitted fields are left unchanged. */
export const makeUpdateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateSpaceOperation()),
  );

/** Updates an existing view's definition and/or description. Only the fields you provide are changed. Managed views cannot be updated. */
export const makeUpdateView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchOmniService)(updateViewOperation()),
  );

/** The makeCloudWatchOmniClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudWatchOmniClient = /* @__PURE__ */ map(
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
    const listAnomaliesOperationDefinition = listAnomaliesOperation();
    const listDomainAccessGrantsForOrganizationOperationDefinition =
      listDomainAccessGrantsForOrganizationOperation();
    const listDomainsOperationDefinition = listDomainsOperation();
    const listExperimentRunsOperationDefinition = listExperimentRunsOperation();
    const listExperimentsOperationDefinition = listExperimentsOperation();
    const listIntegrationsOperationDefinition = listIntegrationsOperation();
    const listLookupsOperationDefinition = listLookupsOperation();
    const listObservationsOperationDefinition = listObservationsOperation();
    const listOmniDashboardsOperationDefinition = listOmniDashboardsOperation();
    const listOmniSlosOperationDefinition = listOmniSlosOperation();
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
      /** Returns the current measurements of up to 50 SLOs in one space: state, attainment, error budget consumed, burn rate over one recent window, and the estimated time the budget runs out. GetOmniSlo and ListOmniSlos report the measurement taken when the state last changed; this operation reports it as of now. Each requested SLO appears exactly once, in reports or in errors. An SLO that does not exist in the space is a NOT_FOUND entry in errors, not a failure of the call. */
      batchGetOmniSloReport: bindOperation(batchGetOmniSloReportOperation()),
      /** Completes a run that is reported from the caller's code. Call this after reporting the run's cases with PutExperimentRunResults. The run's status becomes COMPLETED, and the service computes its summary and, when it has a rule, its verdict. Cases that were never reported count as not run. The run record is written to the run's log stream in the experiment's results log group. After the run ends, PutExperimentRunResults calls for it fail with a ConflictException (RUN_TERMINAL). */
      completeExperimentRun: bindOperation(completeExperimentRunOperation()),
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
      /** Creates an experiment. An experiment defines the target its runs are tested against and the configuration for its type; each run specifies the dataset it tests and the evaluators it is scored with. The name, description, and configuration can be changed later, but the target and type cannot. Use GetExperiment to retrieve the experiment, ListExperiments to enumerate experiments, UpdateExperiment to modify it, and DeleteExperiment to remove it. */
      createExperiment: bindOperation(createExperimentOperation()),
      /** Creates an integration with a third-party provider. Returns the integration identifier and its initial status; when the provider requires interactive consent, an authorization URL is returned for the user to complete setup. */
      createIntegration: bindOperation(createIntegrationOperation()),
      /** Creates a lookup table from CSV content. A lookup table is a named set of rows that telemetry queries can join against. Every column is stored as a string. Lookup table names must be unique within the account and Region. */
      createLookup: bindOperation(createLookupOperation()),
      /** Creates a new dashboard within a space. Use GetOmniDashboard and ListOmniDashboards to retrieve dashboards, UpdateOmniDashboard to modify one, and DeleteOmniDashboard to remove it. */
      createOmniDashboard: bindOperation(createOmniDashboardOperation()),
      /** Creates a service level objective (SLO) within a space. The SLO measures a service against a reliability target over a time window. */
      createOmniSlo: bindOperation(createOmniSloOperation()),
      /** Generates a one-time code for deep-link authentication. Direct the user's browser to the returned deepLinkUrl before it expires. The code is exchanged for an authenticated, domain-scoped session and can be used only once. */
      createOneTimeDeepLinkCode: bindOperation(
        createOneTimeDeepLinkCodeOperation(),
      ),
      /** Creates the IAM roles that an organization member account needs before a space can be set up in it: the provisioning role, the space data access role, and the dataset integration role. It also creates an AgentCore evaluation role when `agentCoreEvaluationRoleConfiguration` is set. The provisioning role is reused when it already exists in the target account. The other roles are created once per `clientToken`: retrying with the same token and input returns the same roles. The caller must be the organization's management account or a delegated administrator with an access grant on the organization domain. The target account must be an active member of the same organization as the domain, and must not be the management account. Fails with ServiceQuotaExceededException when the target member account already has the maximum number of roles of a type the call creates, or has reached an IAM quota. */
      createProvisioningRolesForOrganization: bindOperation(
        createProvisioningRolesForOrganizationOperation(),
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
      /** Deletes an experiment and its runs. The runs' stored results and cases are also deleted; records in the caller's log group are kept. Fails with a ConflictException while a run is RUNNING or STOPPING; stop the runs first. Deleting an experiment that does not exist or was already deleted succeeds. A large experiment can take more than one call: while the delete is still in progress, the call fails with a ConflictException (DELETE_IN_PROGRESS), and repeating the call continues it. */
      deleteExperiment: bindOperation(deleteExperimentOperation()),
      /** Deletes a run that has ended. Also deletes the run's stored results and cases, and the live control run of a target run. Records in the experiment's results log group, in the log stream {experimentId}/{runId}, are kept, so a deleted run's ID cannot be reused: PutExperimentRunResults fails with a ConflictException (RUN_ID_DELETED). Deleting a run that does not exist or was already deleted succeeds, but the experiment must exist. Fails with a ConflictException (RUN_ACTIVE) while the run is RUNNING or STOPPING; stop or complete it first. Also fails with RUN_REFERENCED for a live control run while its target run exists, and for the control of a RUNNING or STOPPING run. A run with many cases can need more than one call: DELETE_IN_PROGRESS means the delete is still in progress, and repeating the call continues it. */
      deleteExperimentRun: bindOperation(deleteExperimentRunOperation()),
      /** Deletes an integration. Returns the resulting status. */
      deleteIntegration: bindOperation(deleteIntegrationOperation()),
      /** Deletes the specified lookup table. Queries that join against the lookup table fail after it is deleted. */
      deleteLookup: bindOperation(deleteLookupOperation()),
      /** Removes a dashboard from a space. */
      deleteOmniDashboard: bindOperation(deleteOmniDashboardOperation()),
      /** Deletes an SLO by its identifier and stops its evaluation. Idempotent: deleting an SLO that has already been removed succeeds without error. An SLO that alerts reference is refused with a ConflictException (conflictType RESOURCE_IN_USE) unless force is true. The error does not name the alerts; ListAlerts with filterCriteria.sloIds lists them. With force, the alerts are not changed: the SLO's metrics stop being published, so they report their noData state (NODATA by default) until they are deleted or pointed at another SLO. */
      deleteOmniSlo: bindOperation(deleteOmniSloOperation()),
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
      /** Retrieves the details of an experiment by ID. The response includes the experiment's target, type, configuration, run count, latest run, and baseline run. To read the experiment's tags, call ListTagsForResource with its ARN. Use ListExperiments to enumerate experiments. */
      getExperiment: bindOperation(getExperimentOperation()),
      /** Retrieves the details of a run. The response includes the run's status, progress, case summary, evaluator metrics and, when it has a rule, its verdict and the checks behind it. For a hosted run, it also includes the batch evaluation's progress. */
      getExperimentRun: bindOperation(getExperimentRunOperation()),
      /** Returns the details of a single integration, identified by its identifier, Amazon Resource Name, or name. */
      getIntegration: bindOperation(getIntegrationOperation()),
      /** Retrieves the intelligence configuration for the calling account in the current Region. The account is the account of the caller's credentials; the request does not name it. If the account has no configuration yet, the response is the default configuration, with intelligenceEnabled set to false. */
      getIntelligenceConfiguration: bindOperation(
        getIntelligenceConfigurationOperation(),
      ),
      /** Returns the metadata of the specified lookup table. */
      getLookup: bindOperation(getLookupOperation()),
      /** Returns the content of the specified lookup table as CSV. */
      getLookupData: bindOperation(getLookupDataOperation()),
      /** Retrieves a dashboard by ID within a space. */
      getOmniDashboard: bindOperation(getOmniDashboardOperation()),
      /** Retrieves a single service level objective (SLO) by its identifier, including its definition and its current state. The state reports the measurement taken when the state last changed, not a live figure. Use ListOmniSlos to enumerate the SLOs in a space. */
      getOmniSlo: bindOperation(getOmniSloOperation()),
      /** Retrieves the details of a space by ID. */
      getSpace: bindOperation(getSpaceOperation()),
      /** Returns temporary credentials for a space in an organization member account. The credentials are valid for one hour. The caller must be the organization's management account or a delegated administrator with access to the target space. The target account must be an active member of the same organization as the domain, and the space must already exist. */
      getSpaceCredentialsForOrganization: bindOperation(
        getSpaceCredentialsForOrganizationOperation(),
      ),
      /** Returns temporary credentials for working with data in a space, limited to the actions you request. The credentials allow only the requested actions that can be granted in the space and that your access grants allow. Requested actions that cannot be conferred are ignored rather than rejected. */
      getSpaceDataAccess: bindOperation(getSpaceDataAccessOperation()),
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
      /** This operation is part of Observations, which is in preview release for Amazon CloudWatch Omni and is subject to change. Retrieves the anomalies matching the given filters. This call returns one page. Use listAnomaliesPages to read subsequent pages. */
      listAnomalies: bindOperation(listAnomaliesOperationDefinition),
      /** Returns organization-level domain access grants, with optional filtering by domain, principal, or permission. A grant is returned only when it matches every filter supplied. With no filters, returns the grants for the caller's organization. This call returns one page. Use listDomainAccessGrantsForOrganizationPages to read subsequent pages. */
      listDomainAccessGrantsForOrganization: bindOperation(
        listDomainAccessGrantsForOrganizationOperationDefinition,
      ),
      /** Returns the caller's domains: the account-scoped domain and the organization-scoped domain, if either exists. At most two domains are returned. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Lists the runs of an experiment. Returns a summary for each run, newest first. Use GetExperimentRun to retrieve a single run's full details. This call returns one page. Use listExperimentRunsPages to read subsequent pages. */
      listExperimentRuns: bindOperation(listExperimentRunsOperationDefinition),
      /** Lists the experiments in the caller's account. Returns a summary for each experiment, newest first. Results can be filtered by experiment type, target service name, and creation time. An experiment is returned only when it matches every specified filter. Use GetExperiment to retrieve a single experiment's full detail. To find experiments by tag, use the Resource Groups Tagging API. This call returns one page. Use listExperimentsPages to read subsequent pages. */
      listExperiments: bindOperation(listExperimentsOperationDefinition),
      /** Lists the integrations in the account, optionally filtered by type, status, or name. Results are paginated. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
      listIntegrations: bindOperation(listIntegrationsOperationDefinition),
      /** Lists the lookup tables in the caller's account and Region. Returns a summary for each table. Content is not included. This call returns one page. Use listLookupsPages to read subsequent pages. */
      listLookups: bindOperation(listLookupsOperationDefinition),
      /** This operation is part of Observations, which is in preview release for Amazon CloudWatch Omni and is subject to change. Lists observations matching the given filters. This call returns one page. Use listObservationsPages to read subsequent pages. */
      listObservations: bindOperation(listObservationsOperationDefinition),
      /** Returns the dashboards in a space, optionally filtered by name prefix. This call returns one page. Use listOmniDashboardsPages to read subsequent pages. */
      listOmniDashboards: bindOperation(listOmniDashboardsOperationDefinition),
      /** Lists the SLOs in a space, with their current state, optionally filtered and sorted, with pagination. Each item reports the measurement taken when its state last changed. This call returns one page. Use listOmniSlosPages to read subsequent pages. */
      listOmniSlos: bindOperation(listOmniSlosOperationDefinition),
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
      /** Reports a batch of scored cases for a run. Applies to runs reported from the caller's code (REPORTED runs). Each call reports up to 25 cases. The first call with a new runId creates the run and must include the run block. Repeat the call to report more cases, then call CompleteExperimentRun to end the run. Fails with a ConflictException (RUN_TERMINAL) for a run that has ended, and (RUN_ID_DELETED) for the runId of a deleted run. The batch is atomic: an invalid item fails the whole request with a ValidationException that names the item and field (for example, results[3].caseId), and nothing is written. A request is at most 1 MB, and each results item at most 256 KB as canonical JSON. A larger item fails with a ValidationException, and a larger request is rejected before it reaches the API. */
      putExperimentRunResults: bindOperation(
        putExperimentRunResultsOperation(),
      ),
      /** Creates or updates the intelligence configuration for the calling account in the current Region. The account is the account of the caller's credentials; the request does not name it. Set intelligenceEnabled to true to enable Observations, or to false to disable it. A request that sets no setting fails with ValidationException. Each setting that the request sends replaces the stored value, and each setting that it omits stays unchanged. An automatic-investigation entry for the stored integration sent without minimumSeverity keeps the stored minimumSeverity. The service does not check whether the configuration changed after the caller last read it. The request carries no version, so a request based on an earlier GetIntelligenceConfiguration response replaces any change saved after that read, and no error is returned. One exception is a notification target sent with a targetId that is no longer stored, for example because another save removed it, which fails with ValidationException. ConflictException means only that another update was saved while this request was being processed, after the service read the configuration for this request and before it saved the result. The service checks for such a change to the notification targets when the request carries notificationTargets, to the automatic-investigation entries when it carries autoInvestigations, and to the KMS key when it sets a new key or removes the key. A request that adds a notification target or changes its filter also fails with ConflictException if Observations is turned off while the request is being processed. Other updates saved while the request is being processed can also cause ConflictException. When the request fails with ConflictException, nothing is saved. To lower the chance of replacing another caller's change, call GetIntelligenceConfiguration right before saving, and omit each setting that you do not mean to change. The service does not use clientToken to recognize a retry, so a retried request is processed again like a new one (see clientToken). */
      putIntelligenceConfiguration: bindOperation(
        putIntelligenceConfigurationOperation(),
      ),
      /** Searches Identity Center for users and groups in a domain. The domain must be configured with Identity Center. To grant access to a result, pass its principalId to CreateAccessGrant with a principalType of IDC_USER for a user or IDC_GROUP for a group. This call returns one page. Use searchPrincipalsPages to read subsequent pages. */
      searchPrincipals: bindOperation(searchPrincipalsOperationDefinition),
      /** Starts a hosted run of an experiment. The service runs the dataset's cases against the given version of the experiment's target with an Amazon Bedrock AgentCore batch evaluation and scores them with the given evaluators. The run starts as RUNNING and ends as COMPLETED, or as DID_NOT_FINISH when it is stopped or fails. Use GetExperimentRun to check the run's progress. When the run has a rule, it gets a verdict when it ends. A target control starts a second, live control run alongside this one. */
      startExperimentRun: bindOperation(startExperimentRunOperation()),
      /** Starts a telemetry query within a session. Submits the provided query string for execution in the specified session. Use GetTelemetryQueryResults to poll for results and check query status. */
      startTelemetryQuery: bindOperation(startTelemetryQueryOperation()),
      /** Starts a new telemetry query session. A session provides a logical grouping for one or more telemetry queries. The returned session ID is required when starting queries via StartTelemetryQuery. */
      startTelemetryQuerySession: bindOperation(
        startTelemetryQuerySessionOperation(),
      ),
      /** Stops a run. Applies to runs reported from the caller's code and to hosted runs. The run ends as DID_NOT_FINISH with statusReason STOPPED; a hosted run is STOPPING until its batch evaluation has stopped. Stopping a run that is STOPPING or has ended returns its current state. Fails with a ConflictException (RUN_TERMINAL) while a CompleteExperimentRun call is finishing the run; retry CompleteExperimentRun instead. */
      stopExperimentRun: bindOperation(stopExperimentRunOperation()),
      /** Stops a running telemetry query. */
      stopTelemetryQuery: bindOperation(stopTelemetryQueryOperation()),
      /** Stops a telemetry query session. Terminates the specified session. After a session is stopped it cannot be reused. */
      stopTelemetryQuerySession: bindOperation(
        stopTelemetryQuerySessionOperation(),
      ),
      /** This operation is in preview release for Amazon CloudWatch Omni and is subject to change. Sends feedback about the CloudWatch Omni observability experience. Describe what was helpful, wrong, or missing in the `text` member. The feedback is recorded against the calling account, which is taken from the caller's identity rather than from the request. */
      submitFeedback: bindOperation(submitFeedbackOperation()),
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
      /** Updates an experiment. Only the provided fields are changed; omitted fields are left unchanged. A request must set at least one of name, description, experimentConfig, or baselineRunId, and the target and type cannot be changed. Fails with a ConflictException if experimentConfig is changed while a run is RUNNING or STOPPING. Changes to the name, description, or baseline run are always allowed. */
      updateExperiment: bindOperation(updateExperimentOperation()),
      /** Updates an existing integration, identified by its id, ARN, or name. Only the fields you provide are changed. */
      updateIntegration: bindOperation(updateIntegrationOperation()),
      /** Replaces a lookup table's content, its description, or both. Only the fields you provide are changed. Replacing the content replaces every row: there is no partial row update. */
      updateLookup: bindOperation(updateLookupOperation()),
      /** Updates an existing dashboard within a space. Only the provided fields are changed; omitted fields are left unchanged. */
      updateOmniDashboard: bindOperation(updateOmniDashboardOperation()),
      /** Updates an existing SLO. Omitted members are left unchanged, and a member that is present replaces that block whole, so read the SLO, change it, and write it back. Changing the SLI starts a new revision, which restarts the window totals. */
      updateOmniSlo: bindOperation(updateOmniSloOperation()),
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
      listAnomaliesPages: bindOperationPages(listAnomaliesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainAccessGrantsForOrganizationPages: bindOperationPages(
        listDomainAccessGrantsForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperimentRunsPages: bindOperationPages(
        listExperimentRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperimentsPages: bindOperationPages(
        listExperimentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIntegrationsPages: bindOperationPages(
        listIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLookupsPages: bindOperationPages(listLookupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObservationsPages: bindOperationPages(
        listObservationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOmniDashboardsPages: bindOperationPages(
        listOmniDashboardsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOmniSlosPages: bindOperationPages(listOmniSlosOperationDefinition),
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
