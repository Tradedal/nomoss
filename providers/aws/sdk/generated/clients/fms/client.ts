import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateAdminAccountRequest as Schemas_AssociateAdminAccountRequest,
  AssociateThirdPartyFirewallRequest as Schemas_AssociateThirdPartyFirewallRequest,
  AssociateThirdPartyFirewallResponse as Schemas_AssociateThirdPartyFirewallResponse,
  BatchAssociateResourceRequest as Schemas_BatchAssociateResourceRequest,
  BatchAssociateResourceResponse as Schemas_BatchAssociateResourceResponse,
  BatchDisassociateResourceRequest as Schemas_BatchDisassociateResourceRequest,
  BatchDisassociateResourceResponse as Schemas_BatchDisassociateResourceResponse,
  DeleteAppsListRequest as Schemas_DeleteAppsListRequest,
  DeleteNotificationChannelRequest as Schemas_DeleteNotificationChannelRequest,
  DeletePolicyRequest as Schemas_DeletePolicyRequest,
  DeleteProtocolsListRequest as Schemas_DeleteProtocolsListRequest,
  DeleteResourceSetRequest as Schemas_DeleteResourceSetRequest,
  DisassociateAdminAccountRequest as Schemas_DisassociateAdminAccountRequest,
  DisassociateThirdPartyFirewallRequest as Schemas_DisassociateThirdPartyFirewallRequest,
  DisassociateThirdPartyFirewallResponse as Schemas_DisassociateThirdPartyFirewallResponse,
  GetAdminAccountRequest as Schemas_GetAdminAccountRequest,
  GetAdminAccountResponse as Schemas_GetAdminAccountResponse,
  GetAdminScopeRequest as Schemas_GetAdminScopeRequest,
  GetAdminScopeResponse as Schemas_GetAdminScopeResponse,
  GetAppsListRequest as Schemas_GetAppsListRequest,
  GetAppsListResponse as Schemas_GetAppsListResponse,
  GetComplianceDetailRequest as Schemas_GetComplianceDetailRequest,
  GetComplianceDetailResponse as Schemas_GetComplianceDetailResponse,
  GetNotificationChannelRequest as Schemas_GetNotificationChannelRequest,
  GetNotificationChannelResponse as Schemas_GetNotificationChannelResponse,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponse as Schemas_GetPolicyResponse,
  GetProtectionStatusRequest as Schemas_GetProtectionStatusRequest,
  GetProtectionStatusResponse as Schemas_GetProtectionStatusResponse,
  GetProtocolsListRequest as Schemas_GetProtocolsListRequest,
  GetProtocolsListResponse as Schemas_GetProtocolsListResponse,
  GetResourceSetRequest as Schemas_GetResourceSetRequest,
  GetResourceSetResponse as Schemas_GetResourceSetResponse,
  GetThirdPartyFirewallAssociationStatusRequest as Schemas_GetThirdPartyFirewallAssociationStatusRequest,
  GetThirdPartyFirewallAssociationStatusResponse as Schemas_GetThirdPartyFirewallAssociationStatusResponse,
  GetViolationDetailsRequest as Schemas_GetViolationDetailsRequest,
  GetViolationDetailsResponse as Schemas_GetViolationDetailsResponse,
  InternalErrorException as Schemas_InternalErrorException,
  InvalidInputException as Schemas_InvalidInputException,
  InvalidOperationException as Schemas_InvalidOperationException,
  InvalidTypeException as Schemas_InvalidTypeException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAdminAccountsForOrganizationRequest as Schemas_ListAdminAccountsForOrganizationRequest,
  ListAdminAccountsForOrganizationResponse as Schemas_ListAdminAccountsForOrganizationResponse,
  ListAdminsManagingAccountRequest as Schemas_ListAdminsManagingAccountRequest,
  ListAdminsManagingAccountResponse as Schemas_ListAdminsManagingAccountResponse,
  ListAppsListsRequest as Schemas_ListAppsListsRequest,
  ListAppsListsResponse as Schemas_ListAppsListsResponse,
  ListComplianceStatusRequest as Schemas_ListComplianceStatusRequest,
  ListComplianceStatusResponse as Schemas_ListComplianceStatusResponse,
  ListDiscoveredResourcesRequest as Schemas_ListDiscoveredResourcesRequest,
  ListDiscoveredResourcesResponse as Schemas_ListDiscoveredResourcesResponse,
  ListMemberAccountsRequest as Schemas_ListMemberAccountsRequest,
  ListMemberAccountsResponse as Schemas_ListMemberAccountsResponse,
  ListPoliciesRequest as Schemas_ListPoliciesRequest,
  ListPoliciesResponse as Schemas_ListPoliciesResponse,
  ListProtocolsListsRequest as Schemas_ListProtocolsListsRequest,
  ListProtocolsListsResponse as Schemas_ListProtocolsListsResponse,
  ListResourceSetResourcesRequest as Schemas_ListResourceSetResourcesRequest,
  ListResourceSetResourcesResponse as Schemas_ListResourceSetResourcesResponse,
  ListResourceSetsRequest as Schemas_ListResourceSetsRequest,
  ListResourceSetsResponse as Schemas_ListResourceSetsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListThirdPartyFirewallFirewallPoliciesRequest as Schemas_ListThirdPartyFirewallFirewallPoliciesRequest,
  ListThirdPartyFirewallFirewallPoliciesResponse as Schemas_ListThirdPartyFirewallFirewallPoliciesResponse,
  PutAdminAccountRequest as Schemas_PutAdminAccountRequest,
  PutAppsListRequest as Schemas_PutAppsListRequest,
  PutAppsListResponse as Schemas_PutAppsListResponse,
  PutNotificationChannelRequest as Schemas_PutNotificationChannelRequest,
  PutPolicyRequest as Schemas_PutPolicyRequest,
  PutPolicyResponse as Schemas_PutPolicyResponse,
  PutProtocolsListRequest as Schemas_PutProtocolsListRequest,
  PutProtocolsListResponse as Schemas_PutProtocolsListResponse,
  PutResourceSetRequest as Schemas_PutResourceSetRequest,
  PutResourceSetResponse as Schemas_PutResourceSetResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
} from "./schemas.js";

export const fmsService: AwsServiceDefinition = {
  service: "com.amazonaws.fms#AWSFMS_20180101",
  version: "2018-01-01",
  protocol: "awsJson1_1",
  signingName: "fms",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fms.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://fms.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fms.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fms.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fms.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fms.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fms-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://fms-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fms-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fms-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fms-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fms-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fms.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://fms.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fms.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fms.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fms.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fms.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fms-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://fms-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fms-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fms-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fms-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fms-fips.{region}.api.amazonwebservices.eu",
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

const fmsErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: Schemas_InternalErrorException,
};

const fmsErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const fmsErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: Schemas_InvalidOperationException,
};

const fmsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const fmsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const fmsErrorInvalidTypeException = {
  name: "InvalidTypeException",
  retryable: null,
  schema: Schemas_InvalidTypeException,
};

const associateAdminAccountOperation = () =>
  ({
    name: "AssociateAdminAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.AssociateAdminAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateAdminAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateAdminAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const associateThirdPartyFirewallOperation = () =>
  ({
    name: "AssociateThirdPartyFirewall",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.AssociateThirdPartyFirewall",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateThirdPartyFirewallRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateThirdPartyFirewallRequest,
    output: Schemas_AssociateThirdPartyFirewallResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const batchAssociateResourceOperation = () =>
  ({
    name: "BatchAssociateResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.BatchAssociateResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchAssociateResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchAssociateResourceRequest,
    output: Schemas_BatchAssociateResourceResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const batchDisassociateResourceOperation = () =>
  ({
    name: "BatchDisassociateResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.BatchDisassociateResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDisassociateResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDisassociateResourceRequest,
    output: Schemas_BatchDisassociateResourceResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const deleteAppsListOperation = () =>
  ({
    name: "DeleteAppsList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DeleteAppsList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAppsListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAppsListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const deleteNotificationChannelOperation = () =>
  ({
    name: "DeleteNotificationChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DeleteNotificationChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteNotificationChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNotificationChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DeletePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProtocolsListOperation = () =>
  ({
    name: "DeleteProtocolsList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DeleteProtocolsList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProtocolsListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProtocolsListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const deleteResourceSetOperation = () =>
  ({
    name: "DeleteResourceSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DeleteResourceSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteResourceSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteResourceSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateAdminAccountOperation = () =>
  ({
    name: "DisassociateAdminAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DisassociateAdminAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateAdminAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateAdminAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateThirdPartyFirewallOperation = () =>
  ({
    name: "DisassociateThirdPartyFirewall",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.DisassociateThirdPartyFirewall",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateThirdPartyFirewallRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateThirdPartyFirewallRequest,
    output: Schemas_DisassociateThirdPartyFirewallResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getAdminAccountOperation = () =>
  ({
    name: "GetAdminAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetAdminAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAdminAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAdminAccountRequest,
    output: Schemas_GetAdminAccountResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getAdminScopeOperation = () =>
  ({
    name: "GetAdminScope",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetAdminScope",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAdminScopeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAdminScopeRequest,
    output: Schemas_GetAdminScopeResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getAppsListOperation = () =>
  ({
    name: "GetAppsList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetAppsList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAppsListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAppsListRequest,
    output: Schemas_GetAppsListResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getComplianceDetailOperation = () =>
  ({
    name: "GetComplianceDetail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetComplianceDetail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetComplianceDetailRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetComplianceDetailRequest,
    output: Schemas_GetComplianceDetailResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getNotificationChannelOperation = () =>
  ({
    name: "GetNotificationChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetNotificationChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNotificationChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNotificationChannelRequest,
    output: Schemas_GetNotificationChannelResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorInvalidTypeException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getProtectionStatusOperation = () =>
  ({
    name: "GetProtectionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetProtectionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetProtectionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetProtectionStatusRequest,
    output: Schemas_GetProtectionStatusResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getProtocolsListOperation = () =>
  ({
    name: "GetProtocolsList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetProtocolsList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetProtocolsListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetProtocolsListRequest,
    output: Schemas_GetProtocolsListResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getResourceSetOperation = () =>
  ({
    name: "GetResourceSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetResourceSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetResourceSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetResourceSetRequest,
    output: Schemas_GetResourceSetResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getThirdPartyFirewallAssociationStatusOperation = () =>
  ({
    name: "GetThirdPartyFirewallAssociationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetThirdPartyFirewallAssociationStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetThirdPartyFirewallAssociationStatusRequest,
    output: Schemas_GetThirdPartyFirewallAssociationStatusResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const getViolationDetailsOperation = () =>
  ({
    name: "GetViolationDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.GetViolationDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetViolationDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetViolationDetailsRequest,
    output: Schemas_GetViolationDetailsResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listAdminAccountsForOrganizationOperation = () =>
  ({
    name: "ListAdminAccountsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListAdminAccountsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAdminAccountsForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAdminAccountsForOrganizationRequest,
    output: Schemas_ListAdminAccountsForOrganizationResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listAdminsManagingAccountOperation = () =>
  ({
    name: "ListAdminsManagingAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListAdminsManagingAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAdminsManagingAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAdminsManagingAccountRequest,
    output: Schemas_ListAdminsManagingAccountResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listAppsListsOperation = () =>
  ({
    name: "ListAppsLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListAppsLists",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAppsListsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAppsListsRequest,
    output: Schemas_ListAppsListsResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listComplianceStatusOperation = () =>
  ({
    name: "ListComplianceStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListComplianceStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListComplianceStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListComplianceStatusRequest,
    output: Schemas_ListComplianceStatusResponse,
    errors: [fmsErrorInternalErrorException, fmsErrorResourceNotFoundException],
  }) as const;

const listDiscoveredResourcesOperation = () =>
  ({
    name: "ListDiscoveredResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListDiscoveredResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListDiscoveredResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDiscoveredResourcesRequest,
    output: Schemas_ListDiscoveredResourcesResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
    ],
  }) as const;

const listMemberAccountsOperation = () =>
  ({
    name: "ListMemberAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListMemberAccounts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMemberAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMemberAccountsRequest,
    output: Schemas_ListMemberAccountsResponse,
    errors: [fmsErrorInternalErrorException, fmsErrorResourceNotFoundException],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPoliciesRequest,
    output: Schemas_ListPoliciesResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listProtocolsListsOperation = () =>
  ({
    name: "ListProtocolsLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListProtocolsLists",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProtocolsListsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProtocolsListsRequest,
    output: Schemas_ListProtocolsListsResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listResourceSetResourcesOperation = () =>
  ({
    name: "ListResourceSetResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListResourceSetResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListResourceSetResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListResourceSetResourcesRequest,
    output: Schemas_ListResourceSetResourcesResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listResourceSetsOperation = () =>
  ({
    name: "ListResourceSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListResourceSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListResourceSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListResourceSetsRequest,
    output: Schemas_ListResourceSetsResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListTagsForResource",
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
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const listThirdPartyFirewallFirewallPoliciesOperation = () =>
  ({
    name: "ListThirdPartyFirewallFirewallPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListThirdPartyFirewallFirewallPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListThirdPartyFirewallFirewallPoliciesRequest,
    output: Schemas_ListThirdPartyFirewallFirewallPoliciesResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const putAdminAccountOperation = () =>
  ({
    name: "PutAdminAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.PutAdminAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutAdminAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutAdminAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
    ],
  }) as const;

const putAppsListOperation = () =>
  ({
    name: "PutAppsList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.PutAppsList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutAppsListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutAppsListRequest,
    output: Schemas_PutAppsListResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const putNotificationChannelOperation = () =>
  ({
    name: "PutNotificationChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.PutNotificationChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutNotificationChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutNotificationChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const putPolicyOperation = () =>
  ({
    name: "PutPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.PutPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPolicyRequest,
    output: Schemas_PutPolicyResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorInvalidTypeException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const putProtocolsListOperation = () =>
  ({
    name: "PutProtocolsList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.PutProtocolsList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutProtocolsListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutProtocolsListRequest,
    output: Schemas_PutProtocolsListResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const putResourceSetOperation = () =>
  ({
    name: "PutResourceSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.PutResourceSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutResourceSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutResourceSetRequest,
    output: Schemas_PutResourceSetResponse,
    errors: [
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.TagResource",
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
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorLimitExceededException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFMS_20180101.UntagResource",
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
      fmsErrorInternalErrorException,
      fmsErrorInvalidInputException,
      fmsErrorInvalidOperationException,
      fmsErrorResourceNotFoundException,
    ],
  }) as const;

/** Sets a Firewall Manager default administrator account. The Firewall Manager default administrator account can manage third-party firewalls and has full administrative scope that allows administration of all policy types, accounts, organizational units, and Regions. This account must be a member account of the organization in Organizations whose resources you want to protect. Success means AWS accepted the request. */
export const makeAssociateAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(associateAdminAccountOperation()),
  );

/** Sets the Firewall Manager policy administrator as a tenant administrator of a third-party firewall service. A tenant is an instance of the third-party firewall service that's associated with your Amazon Web Services customer account. */
export const makeAssociateThirdPartyFirewall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(associateThirdPartyFirewallOperation()),
  );

/** Associate resources to a Firewall Manager resource set. */
export const makeBatchAssociateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(batchAssociateResourceOperation()),
  );

/** Disassociates resources from a Firewall Manager resource set. */
export const makeBatchDisassociateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(batchDisassociateResourceOperation()),
  );

/** Permanently deletes an Firewall Manager applications list. Success means AWS accepted the request. */
export const makeDeleteAppsList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(deleteAppsListOperation()),
  );

/** Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs. Success means AWS accepted the request. */
export const makeDeleteNotificationChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(deleteNotificationChannelOperation()),
  );

/** Permanently deletes an Firewall Manager policy. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(deletePolicyOperation()),
  );

/** Permanently deletes an Firewall Manager protocols list. Success means AWS accepted the request. */
export const makeDeleteProtocolsList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(deleteProtocolsListOperation()),
  );

/** Deletes the specified ResourceSet. Success means AWS accepted the request. */
export const makeDeleteResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(deleteResourceSetOperation()),
  );

/** Disassociates an Firewall Manager administrator account. To set a different account as an Firewall Manager administrator, submit a PutAdminAccount request. To set an account as a default administrator account, you must submit an AssociateAdminAccount request. Success means AWS accepted the request. */
export const makeDisassociateAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(disassociateAdminAccountOperation()),
  );

/** Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When you call DisassociateThirdPartyFirewall, the third-party firewall vendor deletes all of the firewalls that are associated with the account. */
export const makeDisassociateThirdPartyFirewall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(disassociateThirdPartyFirewallOperation()),
  );

/** Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator. */
export const makeGetAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getAdminAccountOperation()),
  );

/** Returns information about the specified account's administrative scope. The administrative scope defines the resources that an Firewall Manager administrator can manage. */
export const makeGetAdminScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getAdminScopeOperation()),
  );

/** Returns information about the specified Firewall Manager applications list. */
export const makeGetAppsList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getAppsListOperation()),
  );

/** Returns detailed compliance information about the specified member account. Details include resources that are in and out of compliance with the specified policy. */
export const makeGetComplianceDetail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getComplianceDetailOperation()),
  );

/** Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs. */
export const makeGetNotificationChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getNotificationChannelOperation()),
  );

/** Returns information about the specified Firewall Manager policy. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getPolicyOperation()),
  );

/** If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported. */
export const makeGetProtectionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getProtectionStatusOperation()),
  );

/** Returns information about the specified Firewall Manager protocols list. */
export const makeGetProtocolsList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getProtocolsListOperation()),
  );

/** Gets information about a specific resource set. */
export const makeGetResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getResourceSetOperation()),
  );

/** The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant. */
export const makeGetThirdPartyFirewallAssociationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(
      getThirdPartyFirewallAssociationStatusOperation(),
    ),
  );

/** Retrieves violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account. */
export const makeGetViolationDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(getViolationDetailsOperation()),
  );

/** Returns a AdminAccounts object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by AssociateAdminAccount. This call returns one page. Use listAdminAccountsForOrganizationPages to read subsequent pages. */
export const makeListAdminAccountsForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listAdminAccountsForOrganizationOperation()),
  );

/** Lists the accounts that are managing the specified Organizations member account. This is useful for any member account so that they can view the accounts who are managing their account. This operation only returns the managing administrators that have the requested account within their AdminScope. This call returns one page. Use listAdminsManagingAccountPages to read subsequent pages. */
export const makeListAdminsManagingAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listAdminsManagingAccountOperation()),
  );

/** Returns an array of AppsListDataSummary objects. This call returns one page. Use listAppsListsPages to read subsequent pages. */
export const makeListAppsLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listAppsListsOperation()),
  );

/** Returns an array of PolicyComplianceStatus objects. Use PolicyComplianceStatus to get a summary of which member accounts are protected by the specified policy. This call returns one page. Use listComplianceStatusPages to read subsequent pages. */
export const makeListComplianceStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listComplianceStatusOperation()),
  );

/** Returns an array of resources in the organization's accounts that are available to be associated with a resource set. */
export const makeListDiscoveredResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listDiscoveredResourcesOperation()),
  );

/** Returns a MemberAccounts object that lists the member accounts in the administrator's Amazon Web Services organization. This call returns one page. Use listMemberAccountsPages to read subsequent pages. */
export const makeListMemberAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listMemberAccountsOperation()),
  );

/** Returns an array of PolicySummary objects. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listPoliciesOperation()),
  );

/** Returns an array of ProtocolsListDataSummary objects. This call returns one page. Use listProtocolsListsPages to read subsequent pages. */
export const makeListProtocolsLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listProtocolsListsOperation()),
  );

/** Returns an array of resources that are currently associated to a resource set. */
export const makeListResourceSetResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listResourceSetResourcesOperation()),
  );

/** Returns an array of ResourceSetSummary objects. */
export const makeListResourceSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listResourceSetsOperation()),
  );

/** Retrieves the list of tags for the specified Amazon Web Services resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(listTagsForResourceOperation()),
  );

/** Retrieves a list of all of the third-party firewall policies that are associated with the third-party firewall administrator's account. This call returns one page. Use listThirdPartyFirewallFirewallPoliciesPages to read subsequent pages. */
export const makeListThirdPartyFirewallFirewallPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(
      listThirdPartyFirewallFirewallPoliciesOperation(),
    ),
  );

/** Creates or updates an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by AssociateAdminAccount. Only the organization's management account can create an Firewall Manager administrator account. When you create an Firewall Manager administrator account, the service checks to see if the account is already a delegated administrator within Organizations. If the account isn't a delegated administrator, Firewall Manager calls Organizations to delegate the account within Organizations. For more information about administrator accounts within Organizations, see Managing the Amazon Web Services Accounts in Your Organization. Success means AWS accepted the request. */
export const makePutAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(putAdminAccountOperation()),
  );

/** Creates an Firewall Manager applications list. */
export const makePutAppsList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(putAppsListOperation()),
  );

/** Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall Manager uses to record SNS logs. Success means AWS accepted the request. */
export const makePutNotificationChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(putNotificationChannelOperation()),
  );

/** Creates an Firewall Manager policy. */
export const makePutPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(putPolicyOperation()),
  );

/** Creates an Firewall Manager protocols list. */
export const makePutProtocolsList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(putProtocolsListOperation()),
  );

/** Creates the resource set. */
export const makePutResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(putResourceSetOperation()),
  );

/** Adds one or more tags to an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(tagResourceOperation()),
  );

/** Removes one or more tags from an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fmsService)(untagResourceOperation()),
  );

/** The makeFMSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFMSClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(fmsService);
  const bindOperationPages = aws.bindOperationPages(fmsService);
  const listAdminAccountsForOrganizationOperationDefinition =
    listAdminAccountsForOrganizationOperation();
  const listAdminsManagingAccountOperationDefinition =
    listAdminsManagingAccountOperation();
  const listAppsListsOperationDefinition = listAppsListsOperation();
  const listComplianceStatusOperationDefinition =
    listComplianceStatusOperation();
  const listMemberAccountsOperationDefinition = listMemberAccountsOperation();
  const listPoliciesOperationDefinition = listPoliciesOperation();
  const listProtocolsListsOperationDefinition = listProtocolsListsOperation();
  const listThirdPartyFirewallFirewallPoliciesOperationDefinition =
    listThirdPartyFirewallFirewallPoliciesOperation();
  return {
    /** Sets a Firewall Manager default administrator account. The Firewall Manager default administrator account can manage third-party firewalls and has full administrative scope that allows administration of all policy types, accounts, organizational units, and Regions. This account must be a member account of the organization in Organizations whose resources you want to protect. Success means AWS accepted the request. */
    associateAdminAccount: bindOperation(associateAdminAccountOperation()),
    /** Sets the Firewall Manager policy administrator as a tenant administrator of a third-party firewall service. A tenant is an instance of the third-party firewall service that's associated with your Amazon Web Services customer account. */
    associateThirdPartyFirewall: bindOperation(
      associateThirdPartyFirewallOperation(),
    ),
    /** Associate resources to a Firewall Manager resource set. */
    batchAssociateResource: bindOperation(batchAssociateResourceOperation()),
    /** Disassociates resources from a Firewall Manager resource set. */
    batchDisassociateResource: bindOperation(
      batchDisassociateResourceOperation(),
    ),
    /** Permanently deletes an Firewall Manager applications list. Success means AWS accepted the request. */
    deleteAppsList: bindOperation(deleteAppsListOperation()),
    /** Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs. Success means AWS accepted the request. */
    deleteNotificationChannel: bindOperation(
      deleteNotificationChannelOperation(),
    ),
    /** Permanently deletes an Firewall Manager policy. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation()),
    /** Permanently deletes an Firewall Manager protocols list. Success means AWS accepted the request. */
    deleteProtocolsList: bindOperation(deleteProtocolsListOperation()),
    /** Deletes the specified ResourceSet. Success means AWS accepted the request. */
    deleteResourceSet: bindOperation(deleteResourceSetOperation()),
    /** Disassociates an Firewall Manager administrator account. To set a different account as an Firewall Manager administrator, submit a PutAdminAccount request. To set an account as a default administrator account, you must submit an AssociateAdminAccount request. Success means AWS accepted the request. */
    disassociateAdminAccount: bindOperation(
      disassociateAdminAccountOperation(),
    ),
    /** Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When you call DisassociateThirdPartyFirewall, the third-party firewall vendor deletes all of the firewalls that are associated with the account. */
    disassociateThirdPartyFirewall: bindOperation(
      disassociateThirdPartyFirewallOperation(),
    ),
    /** Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator. */
    getAdminAccount: bindOperation(getAdminAccountOperation()),
    /** Returns information about the specified account's administrative scope. The administrative scope defines the resources that an Firewall Manager administrator can manage. */
    getAdminScope: bindOperation(getAdminScopeOperation()),
    /** Returns information about the specified Firewall Manager applications list. */
    getAppsList: bindOperation(getAppsListOperation()),
    /** Returns detailed compliance information about the specified member account. Details include resources that are in and out of compliance with the specified policy. */
    getComplianceDetail: bindOperation(getComplianceDetailOperation()),
    /** Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs. */
    getNotificationChannel: bindOperation(getNotificationChannelOperation()),
    /** Returns information about the specified Firewall Manager policy. */
    getPolicy: bindOperation(getPolicyOperation()),
    /** If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported. */
    getProtectionStatus: bindOperation(getProtectionStatusOperation()),
    /** Returns information about the specified Firewall Manager protocols list. */
    getProtocolsList: bindOperation(getProtocolsListOperation()),
    /** Gets information about a specific resource set. */
    getResourceSet: bindOperation(getResourceSetOperation()),
    /** The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant. */
    getThirdPartyFirewallAssociationStatus: bindOperation(
      getThirdPartyFirewallAssociationStatusOperation(),
    ),
    /** Retrieves violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account. */
    getViolationDetails: bindOperation(getViolationDetailsOperation()),
    /** Returns a AdminAccounts object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by AssociateAdminAccount. This call returns one page. Use listAdminAccountsForOrganizationPages to read subsequent pages. */
    listAdminAccountsForOrganization: bindOperation(
      listAdminAccountsForOrganizationOperationDefinition,
    ),
    /** Lists the accounts that are managing the specified Organizations member account. This is useful for any member account so that they can view the accounts who are managing their account. This operation only returns the managing administrators that have the requested account within their AdminScope. This call returns one page. Use listAdminsManagingAccountPages to read subsequent pages. */
    listAdminsManagingAccount: bindOperation(
      listAdminsManagingAccountOperationDefinition,
    ),
    /** Returns an array of AppsListDataSummary objects. This call returns one page. Use listAppsListsPages to read subsequent pages. */
    listAppsLists: bindOperation(listAppsListsOperationDefinition),
    /** Returns an array of PolicyComplianceStatus objects. Use PolicyComplianceStatus to get a summary of which member accounts are protected by the specified policy. This call returns one page. Use listComplianceStatusPages to read subsequent pages. */
    listComplianceStatus: bindOperation(
      listComplianceStatusOperationDefinition,
    ),
    /** Returns an array of resources in the organization's accounts that are available to be associated with a resource set. */
    listDiscoveredResources: bindOperation(listDiscoveredResourcesOperation()),
    /** Returns a MemberAccounts object that lists the member accounts in the administrator's Amazon Web Services organization. This call returns one page. Use listMemberAccountsPages to read subsequent pages. */
    listMemberAccounts: bindOperation(listMemberAccountsOperationDefinition),
    /** Returns an array of PolicySummary objects. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperationDefinition),
    /** Returns an array of ProtocolsListDataSummary objects. This call returns one page. Use listProtocolsListsPages to read subsequent pages. */
    listProtocolsLists: bindOperation(listProtocolsListsOperationDefinition),
    /** Returns an array of resources that are currently associated to a resource set. */
    listResourceSetResources: bindOperation(
      listResourceSetResourcesOperation(),
    ),
    /** Returns an array of ResourceSetSummary objects. */
    listResourceSets: bindOperation(listResourceSetsOperation()),
    /** Retrieves the list of tags for the specified Amazon Web Services resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Retrieves a list of all of the third-party firewall policies that are associated with the third-party firewall administrator's account. This call returns one page. Use listThirdPartyFirewallFirewallPoliciesPages to read subsequent pages. */
    listThirdPartyFirewallFirewallPolicies: bindOperation(
      listThirdPartyFirewallFirewallPoliciesOperationDefinition,
    ),
    /** Creates or updates an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by AssociateAdminAccount. Only the organization's management account can create an Firewall Manager administrator account. When you create an Firewall Manager administrator account, the service checks to see if the account is already a delegated administrator within Organizations. If the account isn't a delegated administrator, Firewall Manager calls Organizations to delegate the account within Organizations. For more information about administrator accounts within Organizations, see Managing the Amazon Web Services Accounts in Your Organization. Success means AWS accepted the request. */
    putAdminAccount: bindOperation(putAdminAccountOperation()),
    /** Creates an Firewall Manager applications list. */
    putAppsList: bindOperation(putAppsListOperation()),
    /** Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall Manager uses to record SNS logs. Success means AWS accepted the request. */
    putNotificationChannel: bindOperation(putNotificationChannelOperation()),
    /** Creates an Firewall Manager policy. */
    putPolicy: bindOperation(putPolicyOperation()),
    /** Creates an Firewall Manager protocols list. */
    putProtocolsList: bindOperation(putProtocolsListOperation()),
    /** Creates the resource set. */
    putResourceSet: bindOperation(putResourceSetOperation()),
    /** Adds one or more tags to an Amazon Web Services resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from an Amazon Web Services resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAdminAccountsForOrganizationPages: bindOperationPages(
      listAdminAccountsForOrganizationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAdminsManagingAccountPages: bindOperationPages(
      listAdminsManagingAccountOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppsListsPages: bindOperationPages(listAppsListsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceStatusPages: bindOperationPages(
      listComplianceStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMemberAccountsPages: bindOperationPages(
      listMemberAccountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtocolsListsPages: bindOperationPages(
      listProtocolsListsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThirdPartyFirewallFirewallPoliciesPages: bindOperationPages(
      listThirdPartyFirewallFirewallPoliciesOperationDefinition,
    ),
  };
});
