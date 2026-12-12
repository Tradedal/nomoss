import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateCustomDomainRequest as Schemas_AssociateCustomDomainRequest,
  AssociateCustomDomainResponse as Schemas_AssociateCustomDomainResponse,
  CreateAutoScalingConfigurationRequest as Schemas_CreateAutoScalingConfigurationRequest,
  CreateAutoScalingConfigurationResponse as Schemas_CreateAutoScalingConfigurationResponse,
  CreateConnectionRequest as Schemas_CreateConnectionRequest,
  CreateConnectionResponse as Schemas_CreateConnectionResponse,
  CreateObservabilityConfigurationRequest as Schemas_CreateObservabilityConfigurationRequest,
  CreateObservabilityConfigurationResponse as Schemas_CreateObservabilityConfigurationResponse,
  CreateServiceRequest as Schemas_CreateServiceRequest,
  CreateServiceResponse as Schemas_CreateServiceResponse,
  CreateVpcConnectorRequest as Schemas_CreateVpcConnectorRequest,
  CreateVpcConnectorResponse as Schemas_CreateVpcConnectorResponse,
  CreateVpcIngressConnectionRequest as Schemas_CreateVpcIngressConnectionRequest,
  CreateVpcIngressConnectionResponse as Schemas_CreateVpcIngressConnectionResponse,
  DeleteAutoScalingConfigurationRequest as Schemas_DeleteAutoScalingConfigurationRequest,
  DeleteAutoScalingConfigurationResponse as Schemas_DeleteAutoScalingConfigurationResponse,
  DeleteConnectionRequest as Schemas_DeleteConnectionRequest,
  DeleteConnectionResponse as Schemas_DeleteConnectionResponse,
  DeleteObservabilityConfigurationRequest as Schemas_DeleteObservabilityConfigurationRequest,
  DeleteObservabilityConfigurationResponse as Schemas_DeleteObservabilityConfigurationResponse,
  DeleteServiceRequest as Schemas_DeleteServiceRequest,
  DeleteServiceResponse as Schemas_DeleteServiceResponse,
  DeleteVpcConnectorRequest as Schemas_DeleteVpcConnectorRequest,
  DeleteVpcConnectorResponse as Schemas_DeleteVpcConnectorResponse,
  DeleteVpcIngressConnectionRequest as Schemas_DeleteVpcIngressConnectionRequest,
  DeleteVpcIngressConnectionResponse as Schemas_DeleteVpcIngressConnectionResponse,
  DescribeAutoScalingConfigurationRequest as Schemas_DescribeAutoScalingConfigurationRequest,
  DescribeAutoScalingConfigurationResponse as Schemas_DescribeAutoScalingConfigurationResponse,
  DescribeCustomDomainsRequest as Schemas_DescribeCustomDomainsRequest,
  DescribeCustomDomainsResponse as Schemas_DescribeCustomDomainsResponse,
  DescribeObservabilityConfigurationRequest as Schemas_DescribeObservabilityConfigurationRequest,
  DescribeObservabilityConfigurationResponse as Schemas_DescribeObservabilityConfigurationResponse,
  DescribeServiceRequest as Schemas_DescribeServiceRequest,
  DescribeServiceResponse as Schemas_DescribeServiceResponse,
  DescribeVpcConnectorRequest as Schemas_DescribeVpcConnectorRequest,
  DescribeVpcConnectorResponse as Schemas_DescribeVpcConnectorResponse,
  DescribeVpcIngressConnectionRequest as Schemas_DescribeVpcIngressConnectionRequest,
  DescribeVpcIngressConnectionResponse as Schemas_DescribeVpcIngressConnectionResponse,
  DisassociateCustomDomainRequest as Schemas_DisassociateCustomDomainRequest,
  DisassociateCustomDomainResponse as Schemas_DisassociateCustomDomainResponse,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvalidStateException as Schemas_InvalidStateException,
  ListAutoScalingConfigurationsRequest as Schemas_ListAutoScalingConfigurationsRequest,
  ListAutoScalingConfigurationsResponse as Schemas_ListAutoScalingConfigurationsResponse,
  ListConnectionsRequest as Schemas_ListConnectionsRequest,
  ListConnectionsResponse as Schemas_ListConnectionsResponse,
  ListObservabilityConfigurationsRequest as Schemas_ListObservabilityConfigurationsRequest,
  ListObservabilityConfigurationsResponse as Schemas_ListObservabilityConfigurationsResponse,
  ListOperationsRequest as Schemas_ListOperationsRequest,
  ListOperationsResponse as Schemas_ListOperationsResponse,
  ListServicesForAutoScalingConfigurationRequest as Schemas_ListServicesForAutoScalingConfigurationRequest,
  ListServicesForAutoScalingConfigurationResponse as Schemas_ListServicesForAutoScalingConfigurationResponse,
  ListServicesRequest as Schemas_ListServicesRequest,
  ListServicesResponse as Schemas_ListServicesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListVpcConnectorsRequest as Schemas_ListVpcConnectorsRequest,
  ListVpcConnectorsResponse as Schemas_ListVpcConnectorsResponse,
  ListVpcIngressConnectionsRequest as Schemas_ListVpcIngressConnectionsRequest,
  ListVpcIngressConnectionsResponse as Schemas_ListVpcIngressConnectionsResponse,
  PauseServiceRequest as Schemas_PauseServiceRequest,
  PauseServiceResponse as Schemas_PauseServiceResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResumeServiceRequest as Schemas_ResumeServiceRequest,
  ResumeServiceResponse as Schemas_ResumeServiceResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDeploymentRequest as Schemas_StartDeploymentRequest,
  StartDeploymentResponse as Schemas_StartDeploymentResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDefaultAutoScalingConfigurationRequest as Schemas_UpdateDefaultAutoScalingConfigurationRequest,
  UpdateDefaultAutoScalingConfigurationResponse as Schemas_UpdateDefaultAutoScalingConfigurationResponse,
  UpdateServiceRequest as Schemas_UpdateServiceRequest,
  UpdateServiceResponse as Schemas_UpdateServiceResponse,
  UpdateVpcIngressConnectionRequest as Schemas_UpdateVpcIngressConnectionRequest,
  UpdateVpcIngressConnectionResponse as Schemas_UpdateVpcIngressConnectionResponse,
} from "./schemas.js";

export const appRunnerService: AwsServiceDefinition = {
  service: "com.amazonaws.apprunner#AppRunner",
  version: "2020-05-15",
  protocol: "awsJson1_0",
  signingName: "apprunner",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apprunner.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://apprunner.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apprunner.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apprunner.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apprunner.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apprunner.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apprunner-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://apprunner-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apprunner-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apprunner-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apprunner-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apprunner-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apprunner.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apprunner.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apprunner.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apprunner.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apprunner.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apprunner.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apprunner-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apprunner-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apprunner-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apprunner-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apprunner-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apprunner-fips.{region}.api.amazonwebservices.eu",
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

const appRunnerErrorInvalidRequestException = {
  name: "InvalidRequestException",
  code: "InvalidRequest",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const appRunnerErrorInvalidStateException = {
  name: "InvalidStateException",
  code: "InvalidState",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const appRunnerErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  code: "InternalServiceError",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const appRunnerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaExceeded",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const appRunnerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotfound",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const associateCustomDomainOperation = () =>
  ({
    name: "AssociateCustomDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.AssociateCustomDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateCustomDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateCustomDomainRequest,
    output: Schemas_AssociateCustomDomainResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const createAutoScalingConfigurationOperation = () =>
  ({
    name: "CreateAutoScalingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.CreateAutoScalingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateAutoScalingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAutoScalingConfigurationRequest,
    output: Schemas_CreateAutoScalingConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorServiceQuotaExceededException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.CreateConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateConnectionRequest,
    output: Schemas_CreateConnectionResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorServiceQuotaExceededException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const createObservabilityConfigurationOperation = () =>
  ({
    name: "CreateObservabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.CreateObservabilityConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateObservabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateObservabilityConfigurationRequest,
    output: Schemas_CreateObservabilityConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorServiceQuotaExceededException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.CreateService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateServiceRequest,
    output: Schemas_CreateServiceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorServiceQuotaExceededException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const createVpcConnectorOperation = () =>
  ({
    name: "CreateVpcConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.CreateVpcConnector",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateVpcConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVpcConnectorRequest,
    output: Schemas_CreateVpcConnectorResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorServiceQuotaExceededException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const createVpcIngressConnectionOperation = () =>
  ({
    name: "CreateVpcIngressConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.CreateVpcIngressConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateVpcIngressConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVpcIngressConnectionRequest,
    output: Schemas_CreateVpcIngressConnectionResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorServiceQuotaExceededException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteAutoScalingConfigurationOperation = () =>
  ({
    name: "DeleteAutoScalingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DeleteAutoScalingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAutoScalingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAutoScalingConfigurationRequest,
    output: Schemas_DeleteAutoScalingConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DeleteConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteConnectionRequest,
    output: Schemas_DeleteConnectionResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteObservabilityConfigurationOperation = () =>
  ({
    name: "DeleteObservabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DeleteObservabilityConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteObservabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteObservabilityConfigurationRequest,
    output: Schemas_DeleteObservabilityConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DeleteService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteServiceRequest,
    output: Schemas_DeleteServiceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteVpcConnectorOperation = () =>
  ({
    name: "DeleteVpcConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DeleteVpcConnector",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVpcConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVpcConnectorRequest,
    output: Schemas_DeleteVpcConnectorResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteVpcIngressConnectionOperation = () =>
  ({
    name: "DeleteVpcIngressConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DeleteVpcIngressConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVpcIngressConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVpcIngressConnectionRequest,
    output: Schemas_DeleteVpcIngressConnectionResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const describeAutoScalingConfigurationOperation = () =>
  ({
    name: "DescribeAutoScalingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DescribeAutoScalingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeAutoScalingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeAutoScalingConfigurationRequest,
    output: Schemas_DescribeAutoScalingConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const describeCustomDomainsOperation = () =>
  ({
    name: "DescribeCustomDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DescribeCustomDomains",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeCustomDomainsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeCustomDomainsRequest,
    output: Schemas_DescribeCustomDomainsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const describeObservabilityConfigurationOperation = () =>
  ({
    name: "DescribeObservabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DescribeObservabilityConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeObservabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeObservabilityConfigurationRequest,
    output: Schemas_DescribeObservabilityConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const describeServiceOperation = () =>
  ({
    name: "DescribeService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DescribeService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeServiceRequest,
    output: Schemas_DescribeServiceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const describeVpcConnectorOperation = () =>
  ({
    name: "DescribeVpcConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DescribeVpcConnector",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeVpcConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeVpcConnectorRequest,
    output: Schemas_DescribeVpcConnectorResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const describeVpcIngressConnectionOperation = () =>
  ({
    name: "DescribeVpcIngressConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DescribeVpcIngressConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeVpcIngressConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeVpcIngressConnectionRequest,
    output: Schemas_DescribeVpcIngressConnectionResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const disassociateCustomDomainOperation = () =>
  ({
    name: "DisassociateCustomDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.DisassociateCustomDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateCustomDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateCustomDomainRequest,
    output: Schemas_DisassociateCustomDomainResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listAutoScalingConfigurationsOperation = () =>
  ({
    name: "ListAutoScalingConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListAutoScalingConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAutoScalingConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutoScalingConfigurationsRequest,
    output: Schemas_ListAutoScalingConfigurationsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListConnectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListConnectionsRequest,
    output: Schemas_ListConnectionsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listObservabilityConfigurationsOperation = () =>
  ({
    name: "ListObservabilityConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListObservabilityConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListObservabilityConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListObservabilityConfigurationsRequest,
    output: Schemas_ListObservabilityConfigurationsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listOperationsOperation = () =>
  ({
    name: "ListOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListOperations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListOperationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListOperationsRequest,
    output: Schemas_ListOperationsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListServices",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServicesRequest,
    output: Schemas_ListServicesResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listServicesForAutoScalingConfigurationOperation = () =>
  ({
    name: "ListServicesForAutoScalingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListServicesForAutoScalingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServicesForAutoScalingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServicesForAutoScalingConfigurationRequest,
    output: Schemas_ListServicesForAutoScalingConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listVpcConnectorsOperation = () =>
  ({
    name: "ListVpcConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListVpcConnectors",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListVpcConnectorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVpcConnectorsRequest,
    output: Schemas_ListVpcConnectorsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const listVpcIngressConnectionsOperation = () =>
  ({
    name: "ListVpcIngressConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ListVpcIngressConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListVpcIngressConnectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVpcIngressConnectionsRequest,
    output: Schemas_ListVpcIngressConnectionsResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const pauseServiceOperation = () =>
  ({
    name: "PauseService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.PauseService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PauseServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PauseServiceRequest,
    output: Schemas_PauseServiceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const resumeServiceOperation = () =>
  ({
    name: "ResumeService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.ResumeService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ResumeServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ResumeServiceRequest,
    output: Schemas_ResumeServiceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const startDeploymentOperation = () =>
  ({
    name: "StartDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.StartDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartDeploymentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartDeploymentRequest,
    output: Schemas_StartDeploymentResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const updateDefaultAutoScalingConfigurationOperation = () =>
  ({
    name: "UpdateDefaultAutoScalingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.UpdateDefaultAutoScalingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDefaultAutoScalingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDefaultAutoScalingConfigurationRequest,
    output: Schemas_UpdateDefaultAutoScalingConfigurationResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const updateServiceOperation = () =>
  ({
    name: "UpdateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.UpdateService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceRequest,
    output: Schemas_UpdateServiceResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

const updateVpcIngressConnectionOperation = () =>
  ({
    name: "UpdateVpcIngressConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppRunner.UpdateVpcIngressConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateVpcIngressConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateVpcIngressConnectionRequest,
    output: Schemas_UpdateVpcIngressConnectionResponse,
    errors: [
      appRunnerErrorInvalidRequestException,
      appRunnerErrorInvalidStateException,
      appRunnerErrorResourceNotFoundException,
      appRunnerErrorInternalServiceErrorException,
    ],
  }) as const;

/** Associate your own domain name with the App Runner subdomain URL of your App Runner service. */
export const makeAssociateCustomDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(associateCustomDomainOperation()),
  );

/** Create an App Runner automatic scaling configuration resource. App Runner requires this resource when you create or update App Runner services and you require non-default auto scaling settings. You can share an auto scaling configuration across multiple services. */
export const makeCreateAutoScalingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      createAutoScalingConfigurationOperation(),
    ),
  );

/** Create an App Runner connection resource. App Runner requires a connection resource when you create App Runner services that access private repositories from certain third-party providers. You can share a connection across multiple services. */
export const makeCreateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(createConnectionOperation()),
  );

/** Create an App Runner observability configuration resource. App Runner requires this resource when you create or update App Runner services and you want to enable non-default observability features. You can share an observability configuration across multiple services. */
export const makeCreateObservabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      createObservabilityConfigurationOperation(),
    ),
  );

/** Create an App Runner service. After the service is created, the action also automatically starts a deployment. */
export const makeCreateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(createServiceOperation()),
  );

/** Create an App Runner VPC connector resource. App Runner requires this resource when you want to associate your App Runner service to a custom Amazon Virtual Private Cloud (Amazon VPC). */
export const makeCreateVpcConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(createVpcConnectorOperation()),
  );

/** Create an App Runner VPC Ingress Connection resource. App Runner requires this resource when you want to associate your App Runner service with an Amazon VPC endpoint. */
export const makeCreateVpcIngressConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(createVpcIngressConnectionOperation()),
  );

/** Delete an App Runner automatic scaling configuration resource. You can delete a top level auto scaling configuration, a specific revision of one, or all revisions associated with the top level configuration. You can't delete the default auto scaling configuration or a configuration that's used by one or more App Runner services. */
export const makeDeleteAutoScalingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      deleteAutoScalingConfigurationOperation(),
    ),
  );

/** Delete an App Runner connection. You must first ensure that there are no running App Runner services that use this connection. If there are any, the DeleteConnection action fails. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(deleteConnectionOperation()),
  );

/** Delete an App Runner observability configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services. */
export const makeDeleteObservabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      deleteObservabilityConfigurationOperation(),
    ),
  );

/** Delete an App Runner service. */
export const makeDeleteService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(deleteServiceOperation()),
  );

/** Delete an App Runner VPC connector resource. You can't delete a connector that's used by one or more App Runner services. */
export const makeDeleteVpcConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(deleteVpcConnectorOperation()),
  );

/** Delete an App Runner VPC Ingress Connection resource that's associated with an App Runner service. The VPC Ingress Connection must be in one of the following states to be deleted: */
export const makeDeleteVpcIngressConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(deleteVpcIngressConnectionOperation()),
  );

/** Return a full description of an App Runner automatic scaling configuration resource. */
export const makeDescribeAutoScalingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      describeAutoScalingConfigurationOperation(),
    ),
  );

/** Return a description of custom domain names that are associated with an App Runner service. This call returns one page. Use describeCustomDomainsPages to read subsequent pages. */
export const makeDescribeCustomDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(describeCustomDomainsOperation()),
  );

/** Return a full description of an App Runner observability configuration resource. */
export const makeDescribeObservabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      describeObservabilityConfigurationOperation(),
    ),
  );

/** Return a full description of an App Runner service. */
export const makeDescribeService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(describeServiceOperation()),
  );

/** Return a description of an App Runner VPC connector resource. */
export const makeDescribeVpcConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(describeVpcConnectorOperation()),
  );

/** Return a full description of an App Runner VPC Ingress Connection resource. */
export const makeDescribeVpcIngressConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      describeVpcIngressConnectionOperation(),
    ),
  );

/** Disassociate a custom domain name from an App Runner service. */
export const makeDisassociateCustomDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(disassociateCustomDomainOperation()),
  );

/** Returns a list of active App Runner automatic scaling configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name. This call returns one page. Use listAutoScalingConfigurationsPages to read subsequent pages. */
export const makeListAutoScalingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      listAutoScalingConfigurationsOperation(),
    ),
  );

/** Returns a list of App Runner connections that are associated with your Amazon Web Services account. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(listConnectionsOperation()),
  );

/** Returns a list of active App Runner observability configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name. This call returns one page. Use listObservabilityConfigurationsPages to read subsequent pages. */
export const makeListObservabilityConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      listObservabilityConfigurationsOperation(),
    ),
  );

/** Return a list of operations that occurred on an App Runner service. This call returns one page. Use listOperationsPages to read subsequent pages. */
export const makeListOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(listOperationsOperation()),
  );

/** Returns a list of running App Runner services in your Amazon Web Services account. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(listServicesOperation()),
  );

/** Returns a list of the associated App Runner services using an auto scaling configuration. This call returns one page. Use listServicesForAutoScalingConfigurationPages to read subsequent pages. */
export const makeListServicesForAutoScalingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      listServicesForAutoScalingConfigurationOperation(),
    ),
  );

/** List tags that are associated with for an App Runner resource. The response contains a list of tag key-value pairs. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(listTagsForResourceOperation()),
  );

/** Returns a list of App Runner VPC connectors in your Amazon Web Services account. This call returns one page. Use listVpcConnectorsPages to read subsequent pages. */
export const makeListVpcConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(listVpcConnectorsOperation()),
  );

/** Return a list of App Runner VPC Ingress Connections in your Amazon Web Services account. This call returns one page. Use listVpcIngressConnectionsPages to read subsequent pages. */
export const makeListVpcIngressConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(listVpcIngressConnectionsOperation()),
  );

/** Pause an active App Runner service. App Runner reduces compute capacity for the service to zero and loses state (for example, ephemeral storage is removed). */
export const makePauseService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(pauseServiceOperation()),
  );

/** Resume an active App Runner service. App Runner provisions compute capacity for the service. */
export const makeResumeService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(resumeServiceOperation()),
  );

/** Initiate a manual deployment of the latest commit in a source code repository or the latest image in a source image repository to an App Runner service. */
export const makeStartDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(startDeploymentOperation()),
  );

/** Add tags to, or update the tag values of, an App Runner resource. A tag is a key-value pair. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(tagResourceOperation()),
  );

/** Remove tags from an App Runner resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(untagResourceOperation()),
  );

/** Update an auto scaling configuration to be the default. The existing default auto scaling configuration will be set to non-default automatically. */
export const makeUpdateDefaultAutoScalingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(
      updateDefaultAutoScalingConfigurationOperation(),
    ),
  );

/** Update an App Runner service. You can update the source configuration and instance configuration of the service. You can also update the ARN of the auto scaling configuration resource that's associated with the service. However, you can't change the name or the encryption configuration of the service. These can be set only when you create the service. */
export const makeUpdateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(updateServiceOperation()),
  );

/** Update an existing App Runner VPC Ingress Connection resource. The VPC Ingress Connection must be in one of the following states to be updated: */
export const makeUpdateVpcIngressConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appRunnerService)(updateVpcIngressConnectionOperation()),
  );

/** The makeAppRunnerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppRunnerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appRunnerService);
    const bindOperationPages = aws.bindOperationPages(appRunnerService);
    const describeCustomDomainsOperationDefinition =
      describeCustomDomainsOperation();
    const listAutoScalingConfigurationsOperationDefinition =
      listAutoScalingConfigurationsOperation();
    const listConnectionsOperationDefinition = listConnectionsOperation();
    const listObservabilityConfigurationsOperationDefinition =
      listObservabilityConfigurationsOperation();
    const listOperationsOperationDefinition = listOperationsOperation();
    const listServicesOperationDefinition = listServicesOperation();
    const listServicesForAutoScalingConfigurationOperationDefinition =
      listServicesForAutoScalingConfigurationOperation();
    const listVpcConnectorsOperationDefinition = listVpcConnectorsOperation();
    const listVpcIngressConnectionsOperationDefinition =
      listVpcIngressConnectionsOperation();
    return {
      /** Associate your own domain name with the App Runner subdomain URL of your App Runner service. */
      associateCustomDomain: bindOperation(associateCustomDomainOperation()),
      /** Create an App Runner automatic scaling configuration resource. App Runner requires this resource when you create or update App Runner services and you require non-default auto scaling settings. You can share an auto scaling configuration across multiple services. */
      createAutoScalingConfiguration: bindOperation(
        createAutoScalingConfigurationOperation(),
      ),
      /** Create an App Runner connection resource. App Runner requires a connection resource when you create App Runner services that access private repositories from certain third-party providers. You can share a connection across multiple services. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Create an App Runner observability configuration resource. App Runner requires this resource when you create or update App Runner services and you want to enable non-default observability features. You can share an observability configuration across multiple services. */
      createObservabilityConfiguration: bindOperation(
        createObservabilityConfigurationOperation(),
      ),
      /** Create an App Runner service. After the service is created, the action also automatically starts a deployment. */
      createService: bindOperation(createServiceOperation()),
      /** Create an App Runner VPC connector resource. App Runner requires this resource when you want to associate your App Runner service to a custom Amazon Virtual Private Cloud (Amazon VPC). */
      createVpcConnector: bindOperation(createVpcConnectorOperation()),
      /** Create an App Runner VPC Ingress Connection resource. App Runner requires this resource when you want to associate your App Runner service with an Amazon VPC endpoint. */
      createVpcIngressConnection: bindOperation(
        createVpcIngressConnectionOperation(),
      ),
      /** Delete an App Runner automatic scaling configuration resource. You can delete a top level auto scaling configuration, a specific revision of one, or all revisions associated with the top level configuration. You can't delete the default auto scaling configuration or a configuration that's used by one or more App Runner services. */
      deleteAutoScalingConfiguration: bindOperation(
        deleteAutoScalingConfigurationOperation(),
      ),
      /** Delete an App Runner connection. You must first ensure that there are no running App Runner services that use this connection. If there are any, the DeleteConnection action fails. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Delete an App Runner observability configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services. */
      deleteObservabilityConfiguration: bindOperation(
        deleteObservabilityConfigurationOperation(),
      ),
      /** Delete an App Runner service. */
      deleteService: bindOperation(deleteServiceOperation()),
      /** Delete an App Runner VPC connector resource. You can't delete a connector that's used by one or more App Runner services. */
      deleteVpcConnector: bindOperation(deleteVpcConnectorOperation()),
      /** Delete an App Runner VPC Ingress Connection resource that's associated with an App Runner service. The VPC Ingress Connection must be in one of the following states to be deleted: */
      deleteVpcIngressConnection: bindOperation(
        deleteVpcIngressConnectionOperation(),
      ),
      /** Return a full description of an App Runner automatic scaling configuration resource. */
      describeAutoScalingConfiguration: bindOperation(
        describeAutoScalingConfigurationOperation(),
      ),
      /** Return a description of custom domain names that are associated with an App Runner service. This call returns one page. Use describeCustomDomainsPages to read subsequent pages. */
      describeCustomDomains: bindOperation(
        describeCustomDomainsOperationDefinition,
      ),
      /** Return a full description of an App Runner observability configuration resource. */
      describeObservabilityConfiguration: bindOperation(
        describeObservabilityConfigurationOperation(),
      ),
      /** Return a full description of an App Runner service. */
      describeService: bindOperation(describeServiceOperation()),
      /** Return a description of an App Runner VPC connector resource. */
      describeVpcConnector: bindOperation(describeVpcConnectorOperation()),
      /** Return a full description of an App Runner VPC Ingress Connection resource. */
      describeVpcIngressConnection: bindOperation(
        describeVpcIngressConnectionOperation(),
      ),
      /** Disassociate a custom domain name from an App Runner service. */
      disassociateCustomDomain: bindOperation(
        disassociateCustomDomainOperation(),
      ),
      /** Returns a list of active App Runner automatic scaling configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name. This call returns one page. Use listAutoScalingConfigurationsPages to read subsequent pages. */
      listAutoScalingConfigurations: bindOperation(
        listAutoScalingConfigurationsOperationDefinition,
      ),
      /** Returns a list of App Runner connections that are associated with your Amazon Web Services account. This call returns one page. Use listConnectionsPages to read subsequent pages. */
      listConnections: bindOperation(listConnectionsOperationDefinition),
      /** Returns a list of active App Runner observability configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name. This call returns one page. Use listObservabilityConfigurationsPages to read subsequent pages. */
      listObservabilityConfigurations: bindOperation(
        listObservabilityConfigurationsOperationDefinition,
      ),
      /** Return a list of operations that occurred on an App Runner service. This call returns one page. Use listOperationsPages to read subsequent pages. */
      listOperations: bindOperation(listOperationsOperationDefinition),
      /** Returns a list of running App Runner services in your Amazon Web Services account. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Returns a list of the associated App Runner services using an auto scaling configuration. This call returns one page. Use listServicesForAutoScalingConfigurationPages to read subsequent pages. */
      listServicesForAutoScalingConfiguration: bindOperation(
        listServicesForAutoScalingConfigurationOperationDefinition,
      ),
      /** List tags that are associated with for an App Runner resource. The response contains a list of tag key-value pairs. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of App Runner VPC connectors in your Amazon Web Services account. This call returns one page. Use listVpcConnectorsPages to read subsequent pages. */
      listVpcConnectors: bindOperation(listVpcConnectorsOperationDefinition),
      /** Return a list of App Runner VPC Ingress Connections in your Amazon Web Services account. This call returns one page. Use listVpcIngressConnectionsPages to read subsequent pages. */
      listVpcIngressConnections: bindOperation(
        listVpcIngressConnectionsOperationDefinition,
      ),
      /** Pause an active App Runner service. App Runner reduces compute capacity for the service to zero and loses state (for example, ephemeral storage is removed). */
      pauseService: bindOperation(pauseServiceOperation()),
      /** Resume an active App Runner service. App Runner provisions compute capacity for the service. */
      resumeService: bindOperation(resumeServiceOperation()),
      /** Initiate a manual deployment of the latest commit in a source code repository or the latest image in a source image repository to an App Runner service. */
      startDeployment: bindOperation(startDeploymentOperation()),
      /** Add tags to, or update the tag values of, an App Runner resource. A tag is a key-value pair. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove tags from an App Runner resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update an auto scaling configuration to be the default. The existing default auto scaling configuration will be set to non-default automatically. */
      updateDefaultAutoScalingConfiguration: bindOperation(
        updateDefaultAutoScalingConfigurationOperation(),
      ),
      /** Update an App Runner service. You can update the source configuration and instance configuration of the service. You can also update the ARN of the auto scaling configuration resource that's associated with the service. However, you can't change the name or the encryption configuration of the service. These can be set only when you create the service. */
      updateService: bindOperation(updateServiceOperation()),
      /** Update an existing App Runner VPC Ingress Connection resource. The VPC Ingress Connection must be in one of the following states to be updated: */
      updateVpcIngressConnection: bindOperation(
        updateVpcIngressConnectionOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCustomDomainsPages: bindOperationPages(
        describeCustomDomainsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutoScalingConfigurationsPages: bindOperationPages(
        listAutoScalingConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionsPages: bindOperationPages(
        listConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObservabilityConfigurationsPages: bindOperationPages(
        listObservabilityConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOperationsPages: bindOperationPages(
        listOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesForAutoScalingConfigurationPages: bindOperationPages(
        listServicesForAutoScalingConfigurationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVpcConnectorsPages: bindOperationPages(
        listVpcConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVpcIngressConnectionsPages: bindOperationPages(
        listVpcIngressConnectionsOperationDefinition,
      ),
    };
  },
);
