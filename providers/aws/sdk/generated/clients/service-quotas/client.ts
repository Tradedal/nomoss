import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateServiceQuotaTemplateRequest as Schemas_AssociateServiceQuotaTemplateRequest,
  AWSServiceAccessNotEnabledException as Schemas_AWSServiceAccessNotEnabledException,
  CreateSupportCaseRequest as Schemas_CreateSupportCaseRequest,
  DeleteServiceQuotaIncreaseRequestFromTemplateRequest as Schemas_DeleteServiceQuotaIncreaseRequestFromTemplateRequest,
  DependencyAccessDeniedException as Schemas_DependencyAccessDeniedException,
  DisassociateServiceQuotaTemplateRequest as Schemas_DisassociateServiceQuotaTemplateRequest,
  GetAssociationForServiceQuotaTemplateRequest as Schemas_GetAssociationForServiceQuotaTemplateRequest,
  GetAssociationForServiceQuotaTemplateResponse as Schemas_GetAssociationForServiceQuotaTemplateResponse,
  GetAutoManagementConfigurationRequest as Schemas_GetAutoManagementConfigurationRequest,
  GetAutoManagementConfigurationResponse as Schemas_GetAutoManagementConfigurationResponse,
  GetAWSDefaultServiceQuotaRequest as Schemas_GetAWSDefaultServiceQuotaRequest,
  GetAWSDefaultServiceQuotaResponse as Schemas_GetAWSDefaultServiceQuotaResponse,
  GetQuotaUtilizationReportRequest as Schemas_GetQuotaUtilizationReportRequest,
  GetQuotaUtilizationReportResponse as Schemas_GetQuotaUtilizationReportResponse,
  GetRequestedServiceQuotaChangeRequest as Schemas_GetRequestedServiceQuotaChangeRequest,
  GetRequestedServiceQuotaChangeResponse as Schemas_GetRequestedServiceQuotaChangeResponse,
  GetServiceQuotaIncreaseRequestFromTemplateRequest as Schemas_GetServiceQuotaIncreaseRequestFromTemplateRequest,
  GetServiceQuotaIncreaseRequestFromTemplateResponse as Schemas_GetServiceQuotaIncreaseRequestFromTemplateResponse,
  GetServiceQuotaRequest as Schemas_GetServiceQuotaRequest,
  GetServiceQuotaResponse as Schemas_GetServiceQuotaResponse,
  IllegalArgumentException as Schemas_IllegalArgumentException,
  InvalidPaginationTokenException as Schemas_InvalidPaginationTokenException,
  InvalidResourceStateException as Schemas_InvalidResourceStateException,
  ListAWSDefaultServiceQuotasRequest as Schemas_ListAWSDefaultServiceQuotasRequest,
  ListAWSDefaultServiceQuotasResponse as Schemas_ListAWSDefaultServiceQuotasResponse,
  ListRequestedServiceQuotaChangeHistoryByQuotaRequest as Schemas_ListRequestedServiceQuotaChangeHistoryByQuotaRequest,
  ListRequestedServiceQuotaChangeHistoryByQuotaResponse as Schemas_ListRequestedServiceQuotaChangeHistoryByQuotaResponse,
  ListRequestedServiceQuotaChangeHistoryRequest as Schemas_ListRequestedServiceQuotaChangeHistoryRequest,
  ListRequestedServiceQuotaChangeHistoryResponse as Schemas_ListRequestedServiceQuotaChangeHistoryResponse,
  ListServiceQuotaIncreaseRequestsInTemplateRequest as Schemas_ListServiceQuotaIncreaseRequestsInTemplateRequest,
  ListServiceQuotaIncreaseRequestsInTemplateResponse as Schemas_ListServiceQuotaIncreaseRequestsInTemplateResponse,
  ListServiceQuotasRequest as Schemas_ListServiceQuotasRequest,
  ListServiceQuotasResponse as Schemas_ListServiceQuotasResponse,
  ListServicesRequest as Schemas_ListServicesRequest,
  ListServicesResponse as Schemas_ListServicesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NoAvailableOrganizationException as Schemas_NoAvailableOrganizationException,
  NoSuchResourceException as Schemas_NoSuchResourceException,
  OrganizationNotInAllFeaturesModeException as Schemas_OrganizationNotInAllFeaturesModeException,
  PutServiceQuotaIncreaseRequestIntoTemplateRequest as Schemas_PutServiceQuotaIncreaseRequestIntoTemplateRequest,
  PutServiceQuotaIncreaseRequestIntoTemplateResponse as Schemas_PutServiceQuotaIncreaseRequestIntoTemplateResponse,
  QuotaExceededException as Schemas_QuotaExceededException,
  RequestServiceQuotaIncreaseRequest as Schemas_RequestServiceQuotaIncreaseRequest,
  RequestServiceQuotaIncreaseResponse as Schemas_RequestServiceQuotaIncreaseResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ServiceException as Schemas_ServiceException,
  ServiceQuotaTemplateNotInUseException as Schemas_ServiceQuotaTemplateNotInUseException,
  StartAutoManagementRequest as Schemas_StartAutoManagementRequest,
  StartQuotaUtilizationReportRequest as Schemas_StartQuotaUtilizationReportRequest,
  StartQuotaUtilizationReportResponse as Schemas_StartQuotaUtilizationReportResponse,
  StopAutoManagementRequest as Schemas_StopAutoManagementRequest,
  TagPolicyViolationException as Schemas_TagPolicyViolationException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TemplatesNotAvailableInRegionException as Schemas_TemplatesNotAvailableInRegionException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAutoManagementRequest as Schemas_UpdateAutoManagementRequest,
} from "./schemas.js";

export const serviceQuotasService: AwsServiceDefinition = {
  service: "com.amazonaws.servicequotas#ServiceQuotasV20190624",
  version: "2019-06-24",
  protocol: "awsJson1_1",
  signingName: "servicequotas",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicequotas.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicequotas.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicequotas.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicequotas.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicequotas.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicequotas.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://servicequotas-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://servicequotas.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicequotas-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicequotas-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicequotas-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicequotas-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicequotas-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicequotas.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicequotas.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicequotas.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicequotas.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicequotas.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicequotas.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicequotas-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicequotas-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicequotas-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicequotas-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicequotas-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicequotas-fips.{region}.api.amazonwebservices.eu",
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

const serviceQuotasErrorOrganizationNotInAllFeaturesModeException = {
  name: "OrganizationNotInAllFeaturesModeException",
  retryable: null,
  schema: Schemas_OrganizationNotInAllFeaturesModeException,
};

const serviceQuotasErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const serviceQuotasErrorAWSServiceAccessNotEnabledException = {
  name: "AWSServiceAccessNotEnabledException",
  retryable: null,
  schema: Schemas_AWSServiceAccessNotEnabledException,
};

const serviceQuotasErrorDependencyAccessDeniedException = {
  name: "DependencyAccessDeniedException",
  retryable: null,
  schema: Schemas_DependencyAccessDeniedException,
};

const serviceQuotasErrorNoAvailableOrganizationException = {
  name: "NoAvailableOrganizationException",
  retryable: null,
  schema: Schemas_NoAvailableOrganizationException,
};

const serviceQuotasErrorTemplatesNotAvailableInRegionException = {
  name: "TemplatesNotAvailableInRegionException",
  retryable: null,
  schema: Schemas_TemplatesNotAvailableInRegionException,
};

const serviceQuotasErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const serviceQuotasErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas_ServiceException,
};

const serviceQuotasErrorIllegalArgumentException = {
  name: "IllegalArgumentException",
  retryable: null,
  schema: Schemas_IllegalArgumentException,
};

const serviceQuotasErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const serviceQuotasErrorNoSuchResourceException = {
  name: "NoSuchResourceException",
  retryable: null,
  schema: Schemas_NoSuchResourceException,
};

const serviceQuotasErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  retryable: null,
  schema: Schemas_InvalidResourceStateException,
};

const serviceQuotasErrorServiceQuotaTemplateNotInUseException = {
  name: "ServiceQuotaTemplateNotInUseException",
  retryable: null,
  schema: Schemas_ServiceQuotaTemplateNotInUseException,
};

const serviceQuotasErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: Schemas_InvalidPaginationTokenException,
};

const serviceQuotasErrorQuotaExceededException = {
  name: "QuotaExceededException",
  retryable: null,
  schema: Schemas_QuotaExceededException,
};

const serviceQuotasErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const serviceQuotasErrorTagPolicyViolationException = {
  name: "TagPolicyViolationException",
  retryable: null,
  schema: Schemas_TagPolicyViolationException,
};

const associateServiceQuotaTemplateOperation = () =>
  ({
    name: "AssociateServiceQuotaTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.AssociateServiceQuotaTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateServiceQuotaTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateServiceQuotaTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorOrganizationNotInAllFeaturesModeException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const createSupportCaseOperation = () =>
  ({
    name: "CreateSupportCase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.CreateSupportCase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSupportCaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSupportCaseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorResourceAlreadyExistsException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorInvalidResourceStateException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const deleteServiceQuotaIncreaseRequestFromTemplateOperation = () =>
  ({
    name: "DeleteServiceQuotaIncreaseRequestFromTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_DeleteServiceQuotaIncreaseRequestFromTemplateRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_DeleteServiceQuotaIncreaseRequestFromTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const disassociateServiceQuotaTemplateOperation = () =>
  ({
    name: "DisassociateServiceQuotaTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.DisassociateServiceQuotaTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateServiceQuotaTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateServiceQuotaTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorServiceQuotaTemplateNotInUseException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getAWSDefaultServiceQuotaOperation = () =>
  ({
    name: "GetAWSDefaultServiceQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.GetAWSDefaultServiceQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAWSDefaultServiceQuotaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAWSDefaultServiceQuotaRequest,
    output: Schemas_GetAWSDefaultServiceQuotaResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getAssociationForServiceQuotaTemplateOperation = () =>
  ({
    name: "GetAssociationForServiceQuotaTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAssociationForServiceQuotaTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAssociationForServiceQuotaTemplateRequest,
    output: Schemas_GetAssociationForServiceQuotaTemplateResponse,
    errors: [
      serviceQuotasErrorServiceQuotaTemplateNotInUseException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getAutoManagementConfigurationOperation = () =>
  ({
    name: "GetAutoManagementConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.GetAutoManagementConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAutoManagementConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAutoManagementConfigurationRequest,
    output: Schemas_GetAutoManagementConfigurationResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getQuotaUtilizationReportOperation = () =>
  ({
    name: "GetQuotaUtilizationReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.GetQuotaUtilizationReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetQuotaUtilizationReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQuotaUtilizationReportRequest,
    output: Schemas_GetQuotaUtilizationReportResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getRequestedServiceQuotaChangeOperation = () =>
  ({
    name: "GetRequestedServiceQuotaChange",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.GetRequestedServiceQuotaChange",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRequestedServiceQuotaChangeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRequestedServiceQuotaChangeRequest,
    output: Schemas_GetRequestedServiceQuotaChangeResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getServiceQuotaOperation = () =>
  ({
    name: "GetServiceQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.GetServiceQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetServiceQuotaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetServiceQuotaRequest,
    output: Schemas_GetServiceQuotaResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const getServiceQuotaIncreaseRequestFromTemplateOperation = () =>
  ({
    name: "GetServiceQuotaIncreaseRequestFromTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetServiceQuotaIncreaseRequestFromTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetServiceQuotaIncreaseRequestFromTemplateRequest,
    output: Schemas_GetServiceQuotaIncreaseRequestFromTemplateResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listAWSDefaultServiceQuotasOperation = () =>
  ({
    name: "ListAWSDefaultServiceQuotas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.ListAWSDefaultServiceQuotas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAWSDefaultServiceQuotasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAWSDefaultServiceQuotasRequest,
    output: Schemas_ListAWSDefaultServiceQuotasResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listRequestedServiceQuotaChangeHistoryOperation = () =>
  ({
    name: "ListRequestedServiceQuotaChangeHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRequestedServiceQuotaChangeHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRequestedServiceQuotaChangeHistoryRequest,
    output: Schemas_ListRequestedServiceQuotaChangeHistoryResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listRequestedServiceQuotaChangeHistoryByQuotaOperation = () =>
  ({
    name: "ListRequestedServiceQuotaChangeHistoryByQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload:
        Schemas_ListRequestedServiceQuotaChangeHistoryByQuotaRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_ListRequestedServiceQuotaChangeHistoryByQuotaRequest,
    output: Schemas_ListRequestedServiceQuotaChangeHistoryByQuotaResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listServiceQuotaIncreaseRequestsInTemplateOperation = () =>
  ({
    name: "ListServiceQuotaIncreaseRequestsInTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceQuotaIncreaseRequestsInTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServiceQuotaIncreaseRequestsInTemplateRequest,
    output: Schemas_ListServiceQuotaIncreaseRequestsInTemplateResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listServiceQuotasOperation = () =>
  ({
    name: "ListServiceQuotas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.ListServiceQuotas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceQuotasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServiceQuotasRequest,
    output: Schemas_ListServiceQuotasResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.ListServices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServicesRequest,
    output: Schemas_ListServicesResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const putServiceQuotaIncreaseRequestIntoTemplateOperation = () =>
  ({
    name: "PutServiceQuotaIncreaseRequestIntoTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutServiceQuotaIncreaseRequestIntoTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutServiceQuotaIncreaseRequestIntoTemplateRequest,
    output: Schemas_PutServiceQuotaIncreaseRequestIntoTemplateResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorAWSServiceAccessNotEnabledException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoAvailableOrganizationException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTemplatesNotAvailableInRegionException,
      serviceQuotasErrorQuotaExceededException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const requestServiceQuotaIncreaseOperation = () =>
  ({
    name: "RequestServiceQuotaIncrease",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.RequestServiceQuotaIncrease",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RequestServiceQuotaIncreaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RequestServiceQuotaIncreaseRequest,
    output: Schemas_RequestServiceQuotaIncreaseResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorResourceAlreadyExistsException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorDependencyAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorInvalidResourceStateException,
      serviceQuotasErrorQuotaExceededException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const startAutoManagementOperation = () =>
  ({
    name: "StartAutoManagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.StartAutoManagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartAutoManagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartAutoManagementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const startQuotaUtilizationReportOperation = () =>
  ({
    name: "StartQuotaUtilizationReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.StartQuotaUtilizationReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartQuotaUtilizationReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartQuotaUtilizationReportRequest,
    output: Schemas_StartQuotaUtilizationReportResponse,
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorInvalidPaginationTokenException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const stopAutoManagementOperation = () =>
  ({
    name: "StopAutoManagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.StopAutoManagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopAutoManagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopAutoManagementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorTooManyTagsException,
      serviceQuotasErrorTagPolicyViolationException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

const updateAutoManagementOperation = () =>
  ({
    name: "UpdateAutoManagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ServiceQuotasV20190624.UpdateAutoManagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAutoManagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAutoManagementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceQuotasErrorIllegalArgumentException,
      serviceQuotasErrorAccessDeniedException,
      serviceQuotasErrorNoSuchResourceException,
      serviceQuotasErrorTooManyRequestsException,
      serviceQuotasErrorServiceException,
    ],
  }) as const;

/** Associates your quota request template with your organization. When a new Amazon Web Services account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template. Success means AWS accepted the request. */
export const makeAssociateServiceQuotaTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      associateServiceQuotaTemplateOperation(),
    ),
  );

/** Creates a Support case for an existing quota increase request. This call only creates a Support case if the request has a Pending status. Success means AWS accepted the request. */
export const makeCreateSupportCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(createSupportCaseOperation()),
  );

/** Deletes the quota increase request for the specified quota from your quota request template. Success means AWS accepted the request. */
export const makeDeleteServiceQuotaIncreaseRequestFromTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      deleteServiceQuotaIncreaseRequestFromTemplateOperation(),
    ),
  );

/** Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new Amazon Web Services accounts in your organization. Disabling a quota request template does not apply its quota increase requests. Success means AWS accepted the request. */
export const makeDisassociateServiceQuotaTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      disassociateServiceQuotaTemplateOperation(),
    ),
  );

/** Retrieves the default value for the specified quota. The default value does not reflect any quota increases. */
export const makeGetAWSDefaultServiceQuota = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      getAWSDefaultServiceQuotaOperation(),
    ),
  );

/** Retrieves the status of the association for the quota request template. */
export const makeGetAssociationForServiceQuotaTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      getAssociationForServiceQuotaTemplateOperation(),
    ),
  );

/** Retrieves information about your Service Quotas Automatic Management configuration. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. */
export const makeGetAutoManagementConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      getAutoManagementConfigurationOperation(),
    ),
  );

/** Retrieves the quota utilization report for your Amazon Web Services account. This operation returns paginated results showing your quota usage across all Amazon Web Services services, sorted by utilization percentage in descending order (highest utilization first). */
export const makeGetQuotaUtilizationReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      getQuotaUtilizationReportOperation(),
    ),
  );

/** Retrieves information about the specified quota increase request. */
export const makeGetRequestedServiceQuotaChange = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      getRequestedServiceQuotaChangeOperation(),
    ),
  );

/** Retrieves the applied quota value for the specified account-level or resource-level quota. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved. */
export const makeGetServiceQuota = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(getServiceQuotaOperation()),
  );

/** Retrieves information about the specified quota increase request in your quota request template. */
export const makeGetServiceQuotaIncreaseRequestFromTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      getServiceQuotaIncreaseRequestFromTemplateOperation(),
    ),
  );

/** Lists the default values for the quotas for the specified Amazon Web Services service. A default value does not reflect any quota increases. This call returns one page. Use listAWSDefaultServiceQuotasPages to read subsequent pages. */
export const makeListAWSDefaultServiceQuotas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      listAWSDefaultServiceQuotasOperation(),
    ),
  );

/** Retrieves the quota increase requests for the specified Amazon Web Services service. Filter responses to return quota requests at either the account level, resource level, or all levels. Responses include any open or closed requests within 90 days. This call returns one page. Use listRequestedServiceQuotaChangeHistoryPages to read subsequent pages. */
export const makeListRequestedServiceQuotaChangeHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      listRequestedServiceQuotaChangeHistoryOperation(),
    ),
  );

/** Retrieves the quota increase requests for the specified quota. Filter responses to return quota requests at either the account level, resource level, or all levels. This call returns one page. Use listRequestedServiceQuotaChangeHistoryByQuotaPages to read subsequent pages. */
export const makeListRequestedServiceQuotaChangeHistoryByQuota = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      listRequestedServiceQuotaChangeHistoryByQuotaOperation(),
    ),
  );

/** Lists the quota increase requests in the specified quota request template. This call returns one page. Use listServiceQuotaIncreaseRequestsInTemplatePages to read subsequent pages. */
export const makeListServiceQuotaIncreaseRequestsInTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      listServiceQuotaIncreaseRequestsInTemplateOperation(),
    ),
  );

/** Lists the applied quota values for the specified Amazon Web Services service. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved. Filter responses to return applied quota values at either the account level, resource level, or all levels. This call returns one page. Use listServiceQuotasPages to read subsequent pages. */
export const makeListServiceQuotas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(listServiceQuotasOperation()),
  );

/** Lists the names and codes for the Amazon Web Services services integrated with Service Quotas. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(listServicesOperation()),
  );

/** Returns a list of the tags assigned to the specified applied quota. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(listTagsForResourceOperation()),
  );

/** Adds a quota increase request to your quota request template. */
export const makePutServiceQuotaIncreaseRequestIntoTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      putServiceQuotaIncreaseRequestIntoTemplateOperation(),
    ),
  );

/** Submits a quota increase request for the specified quota at the account or resource level. */
export const makeRequestServiceQuotaIncrease = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      requestServiceQuotaIncreaseOperation(),
    ),
  );

/** Starts Service Quotas Automatic Management for an Amazon Web Services account, including notification preferences and excluded quotas configurations. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. Success means AWS accepted the request. */
export const makeStartAutoManagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(startAutoManagementOperation()),
  );

/** Initiates the generation of a quota utilization report for your Amazon Web Services account. This asynchronous operation analyzes your quota usage across all Amazon Web Services services and returns a unique report identifier that you can use to retrieve the results. */
export const makeStartQuotaUtilizationReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(
      startQuotaUtilizationReportOperation(),
    ),
  );

/** Stops Service Quotas Automatic Management for an Amazon Web Services account and removes all associated configurations. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. Success means AWS accepted the request. */
export const makeStopAutoManagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(stopAutoManagementOperation()),
  );

/** Adds tags to the specified applied quota. You can include one or more tags to add to the quota. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(tagResourceOperation()),
  );

/** Removes tags from the specified applied quota. You can specify one or more tags to remove. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(untagResourceOperation()),
  );

/** Updates your Service Quotas Automatic Management configuration, including notification preferences and excluded quotas. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. Success means AWS accepted the request. */
export const makeUpdateAutoManagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceQuotasService)(updateAutoManagementOperation()),
  );

/** The makeServiceQuotasClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeServiceQuotasClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(serviceQuotasService);
    const bindOperationPages = aws.bindOperationPages(serviceQuotasService);
    const listAWSDefaultServiceQuotasOperationDefinition =
      listAWSDefaultServiceQuotasOperation();
    const listRequestedServiceQuotaChangeHistoryOperationDefinition =
      listRequestedServiceQuotaChangeHistoryOperation();
    const listRequestedServiceQuotaChangeHistoryByQuotaOperationDefinition =
      listRequestedServiceQuotaChangeHistoryByQuotaOperation();
    const listServiceQuotaIncreaseRequestsInTemplateOperationDefinition =
      listServiceQuotaIncreaseRequestsInTemplateOperation();
    const listServiceQuotasOperationDefinition = listServiceQuotasOperation();
    const listServicesOperationDefinition = listServicesOperation();
    return {
      /** Associates your quota request template with your organization. When a new Amazon Web Services account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template. Success means AWS accepted the request. */
      associateServiceQuotaTemplate: bindOperation(
        associateServiceQuotaTemplateOperation(),
      ),
      /** Creates a Support case for an existing quota increase request. This call only creates a Support case if the request has a Pending status. Success means AWS accepted the request. */
      createSupportCase: bindOperation(createSupportCaseOperation()),
      /** Deletes the quota increase request for the specified quota from your quota request template. Success means AWS accepted the request. */
      deleteServiceQuotaIncreaseRequestFromTemplate: bindOperation(
        deleteServiceQuotaIncreaseRequestFromTemplateOperation(),
      ),
      /** Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new Amazon Web Services accounts in your organization. Disabling a quota request template does not apply its quota increase requests. Success means AWS accepted the request. */
      disassociateServiceQuotaTemplate: bindOperation(
        disassociateServiceQuotaTemplateOperation(),
      ),
      /** Retrieves the default value for the specified quota. The default value does not reflect any quota increases. */
      getAWSDefaultServiceQuota: bindOperation(
        getAWSDefaultServiceQuotaOperation(),
      ),
      /** Retrieves the status of the association for the quota request template. */
      getAssociationForServiceQuotaTemplate: bindOperation(
        getAssociationForServiceQuotaTemplateOperation(),
      ),
      /** Retrieves information about your Service Quotas Automatic Management configuration. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. */
      getAutoManagementConfiguration: bindOperation(
        getAutoManagementConfigurationOperation(),
      ),
      /** Retrieves the quota utilization report for your Amazon Web Services account. This operation returns paginated results showing your quota usage across all Amazon Web Services services, sorted by utilization percentage in descending order (highest utilization first). */
      getQuotaUtilizationReport: bindOperation(
        getQuotaUtilizationReportOperation(),
      ),
      /** Retrieves information about the specified quota increase request. */
      getRequestedServiceQuotaChange: bindOperation(
        getRequestedServiceQuotaChangeOperation(),
      ),
      /** Retrieves the applied quota value for the specified account-level or resource-level quota. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved. */
      getServiceQuota: bindOperation(getServiceQuotaOperation()),
      /** Retrieves information about the specified quota increase request in your quota request template. */
      getServiceQuotaIncreaseRequestFromTemplate: bindOperation(
        getServiceQuotaIncreaseRequestFromTemplateOperation(),
      ),
      /** Lists the default values for the quotas for the specified Amazon Web Services service. A default value does not reflect any quota increases. This call returns one page. Use listAWSDefaultServiceQuotasPages to read subsequent pages. */
      listAWSDefaultServiceQuotas: bindOperation(
        listAWSDefaultServiceQuotasOperationDefinition,
      ),
      /** Retrieves the quota increase requests for the specified Amazon Web Services service. Filter responses to return quota requests at either the account level, resource level, or all levels. Responses include any open or closed requests within 90 days. This call returns one page. Use listRequestedServiceQuotaChangeHistoryPages to read subsequent pages. */
      listRequestedServiceQuotaChangeHistory: bindOperation(
        listRequestedServiceQuotaChangeHistoryOperationDefinition,
      ),
      /** Retrieves the quota increase requests for the specified quota. Filter responses to return quota requests at either the account level, resource level, or all levels. This call returns one page. Use listRequestedServiceQuotaChangeHistoryByQuotaPages to read subsequent pages. */
      listRequestedServiceQuotaChangeHistoryByQuota: bindOperation(
        listRequestedServiceQuotaChangeHistoryByQuotaOperationDefinition,
      ),
      /** Lists the quota increase requests in the specified quota request template. This call returns one page. Use listServiceQuotaIncreaseRequestsInTemplatePages to read subsequent pages. */
      listServiceQuotaIncreaseRequestsInTemplate: bindOperation(
        listServiceQuotaIncreaseRequestsInTemplateOperationDefinition,
      ),
      /** Lists the applied quota values for the specified Amazon Web Services service. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved. Filter responses to return applied quota values at either the account level, resource level, or all levels. This call returns one page. Use listServiceQuotasPages to read subsequent pages. */
      listServiceQuotas: bindOperation(listServiceQuotasOperationDefinition),
      /** Lists the names and codes for the Amazon Web Services services integrated with Service Quotas. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Returns a list of the tags assigned to the specified applied quota. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds a quota increase request to your quota request template. */
      putServiceQuotaIncreaseRequestIntoTemplate: bindOperation(
        putServiceQuotaIncreaseRequestIntoTemplateOperation(),
      ),
      /** Submits a quota increase request for the specified quota at the account or resource level. */
      requestServiceQuotaIncrease: bindOperation(
        requestServiceQuotaIncreaseOperation(),
      ),
      /** Starts Service Quotas Automatic Management for an Amazon Web Services account, including notification preferences and excluded quotas configurations. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. Success means AWS accepted the request. */
      startAutoManagement: bindOperation(startAutoManagementOperation()),
      /** Initiates the generation of a quota utilization report for your Amazon Web Services account. This asynchronous operation analyzes your quota usage across all Amazon Web Services services and returns a unique report identifier that you can use to retrieve the results. */
      startQuotaUtilizationReport: bindOperation(
        startQuotaUtilizationReportOperation(),
      ),
      /** Stops Service Quotas Automatic Management for an Amazon Web Services account and removes all associated configurations. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. Success means AWS accepted the request. */
      stopAutoManagement: bindOperation(stopAutoManagementOperation()),
      /** Adds tags to the specified applied quota. You can include one or more tags to add to the quota. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified applied quota. You can specify one or more tags to remove. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates your Service Quotas Automatic Management configuration, including notification preferences and excluded quotas. Automatic Management monitors your Service Quotas utilization and notifies you before you run out of your allocated quotas. Success means AWS accepted the request. */
      updateAutoManagement: bindOperation(updateAutoManagementOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAWSDefaultServiceQuotasPages: bindOperationPages(
        listAWSDefaultServiceQuotasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRequestedServiceQuotaChangeHistoryPages: bindOperationPages(
        listRequestedServiceQuotaChangeHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRequestedServiceQuotaChangeHistoryByQuotaPages: bindOperationPages(
        listRequestedServiceQuotaChangeHistoryByQuotaOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceQuotaIncreaseRequestsInTemplatePages: bindOperationPages(
        listServiceQuotaIncreaseRequestsInTemplateOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceQuotasPages: bindOperationPages(
        listServiceQuotasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
    };
  },
);
