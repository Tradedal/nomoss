import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptNetworkFirewallTransitGatewayAttachmentRequest as Schemas_AcceptNetworkFirewallTransitGatewayAttachmentRequest,
  AcceptNetworkFirewallTransitGatewayAttachmentResponse as Schemas_AcceptNetworkFirewallTransitGatewayAttachmentResponse,
  AssociateAvailabilityZonesRequest as Schemas_AssociateAvailabilityZonesRequest,
  AssociateAvailabilityZonesResponse as Schemas_AssociateAvailabilityZonesResponse,
  AssociateFirewallPolicyRequest as Schemas_AssociateFirewallPolicyRequest,
  AssociateFirewallPolicyResponse as Schemas_AssociateFirewallPolicyResponse,
  AssociateSubnetsRequest as Schemas_AssociateSubnetsRequest,
  AssociateSubnetsResponse as Schemas_AssociateSubnetsResponse,
  AttachRuleGroupsToProxyConfigurationRequest as Schemas_AttachRuleGroupsToProxyConfigurationRequest,
  AttachRuleGroupsToProxyConfigurationResponse as Schemas_AttachRuleGroupsToProxyConfigurationResponse,
  CreateContainerAssociationRequest as Schemas_CreateContainerAssociationRequest,
  CreateContainerAssociationResponse as Schemas_CreateContainerAssociationResponse,
  CreateFirewallPolicyRequest as Schemas_CreateFirewallPolicyRequest,
  CreateFirewallPolicyResponse as Schemas_CreateFirewallPolicyResponse,
  CreateFirewallRequest as Schemas_CreateFirewallRequest,
  CreateFirewallResponse as Schemas_CreateFirewallResponse,
  CreateProxyConfigurationRequest as Schemas_CreateProxyConfigurationRequest,
  CreateProxyConfigurationResponse as Schemas_CreateProxyConfigurationResponse,
  CreateProxyRequest as Schemas_CreateProxyRequest,
  CreateProxyResponse as Schemas_CreateProxyResponse,
  CreateProxyRuleGroupRequest as Schemas_CreateProxyRuleGroupRequest,
  CreateProxyRuleGroupResponse as Schemas_CreateProxyRuleGroupResponse,
  CreateProxyRulesRequest as Schemas_CreateProxyRulesRequest,
  CreateProxyRulesResponse as Schemas_CreateProxyRulesResponse,
  CreateRuleGroupRequest as Schemas_CreateRuleGroupRequest,
  CreateRuleGroupResponse as Schemas_CreateRuleGroupResponse,
  CreateTLSInspectionConfigurationRequest as Schemas_CreateTLSInspectionConfigurationRequest,
  CreateTLSInspectionConfigurationResponse as Schemas_CreateTLSInspectionConfigurationResponse,
  CreateVpcEndpointAssociationRequest as Schemas_CreateVpcEndpointAssociationRequest,
  CreateVpcEndpointAssociationResponse as Schemas_CreateVpcEndpointAssociationResponse,
  DeleteContainerAssociationRequest as Schemas_DeleteContainerAssociationRequest,
  DeleteContainerAssociationResponse as Schemas_DeleteContainerAssociationResponse,
  DeleteFirewallPolicyRequest as Schemas_DeleteFirewallPolicyRequest,
  DeleteFirewallPolicyResponse as Schemas_DeleteFirewallPolicyResponse,
  DeleteFirewallRequest as Schemas_DeleteFirewallRequest,
  DeleteFirewallResponse as Schemas_DeleteFirewallResponse,
  DeleteNetworkFirewallTransitGatewayAttachmentRequest as Schemas_DeleteNetworkFirewallTransitGatewayAttachmentRequest,
  DeleteNetworkFirewallTransitGatewayAttachmentResponse as Schemas_DeleteNetworkFirewallTransitGatewayAttachmentResponse,
  DeleteProxyConfigurationRequest as Schemas_DeleteProxyConfigurationRequest,
  DeleteProxyConfigurationResponse as Schemas_DeleteProxyConfigurationResponse,
  DeleteProxyRequest as Schemas_DeleteProxyRequest,
  DeleteProxyResponse as Schemas_DeleteProxyResponse,
  DeleteProxyRuleGroupRequest as Schemas_DeleteProxyRuleGroupRequest,
  DeleteProxyRuleGroupResponse as Schemas_DeleteProxyRuleGroupResponse,
  DeleteProxyRulesRequest as Schemas_DeleteProxyRulesRequest,
  DeleteProxyRulesResponse as Schemas_DeleteProxyRulesResponse,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteRuleGroupRequest as Schemas_DeleteRuleGroupRequest,
  DeleteRuleGroupResponse as Schemas_DeleteRuleGroupResponse,
  DeleteTLSInspectionConfigurationRequest as Schemas_DeleteTLSInspectionConfigurationRequest,
  DeleteTLSInspectionConfigurationResponse as Schemas_DeleteTLSInspectionConfigurationResponse,
  DeleteVpcEndpointAssociationRequest as Schemas_DeleteVpcEndpointAssociationRequest,
  DeleteVpcEndpointAssociationResponse as Schemas_DeleteVpcEndpointAssociationResponse,
  DescribeContainerAssociationRequest as Schemas_DescribeContainerAssociationRequest,
  DescribeContainerAssociationResponse as Schemas_DescribeContainerAssociationResponse,
  DescribeFirewallMetadataRequest as Schemas_DescribeFirewallMetadataRequest,
  DescribeFirewallMetadataResponse as Schemas_DescribeFirewallMetadataResponse,
  DescribeFirewallPolicyRequest as Schemas_DescribeFirewallPolicyRequest,
  DescribeFirewallPolicyResponse as Schemas_DescribeFirewallPolicyResponse,
  DescribeFirewallRequest as Schemas_DescribeFirewallRequest,
  DescribeFirewallResponse as Schemas_DescribeFirewallResponse,
  DescribeFlowOperationRequest as Schemas_DescribeFlowOperationRequest,
  DescribeFlowOperationResponse as Schemas_DescribeFlowOperationResponse,
  DescribeLoggingConfigurationRequest as Schemas_DescribeLoggingConfigurationRequest,
  DescribeLoggingConfigurationResponse as Schemas_DescribeLoggingConfigurationResponse,
  DescribeProxyConfigurationRequest as Schemas_DescribeProxyConfigurationRequest,
  DescribeProxyConfigurationResponse as Schemas_DescribeProxyConfigurationResponse,
  DescribeProxyRequest as Schemas_DescribeProxyRequest,
  DescribeProxyResponse as Schemas_DescribeProxyResponse,
  DescribeProxyRuleGroupRequest as Schemas_DescribeProxyRuleGroupRequest,
  DescribeProxyRuleGroupResponse as Schemas_DescribeProxyRuleGroupResponse,
  DescribeProxyRuleRequest as Schemas_DescribeProxyRuleRequest,
  DescribeProxyRuleResponse as Schemas_DescribeProxyRuleResponse,
  DescribeResourcePolicyRequest as Schemas_DescribeResourcePolicyRequest,
  DescribeResourcePolicyResponse as Schemas_DescribeResourcePolicyResponse,
  DescribeRuleGroupMetadataRequest as Schemas_DescribeRuleGroupMetadataRequest,
  DescribeRuleGroupMetadataResponse as Schemas_DescribeRuleGroupMetadataResponse,
  DescribeRuleGroupRequest as Schemas_DescribeRuleGroupRequest,
  DescribeRuleGroupResponse as Schemas_DescribeRuleGroupResponse,
  DescribeRuleGroupSummaryRequest as Schemas_DescribeRuleGroupSummaryRequest,
  DescribeRuleGroupSummaryResponse as Schemas_DescribeRuleGroupSummaryResponse,
  DescribeTLSInspectionConfigurationRequest as Schemas_DescribeTLSInspectionConfigurationRequest,
  DescribeTLSInspectionConfigurationResponse as Schemas_DescribeTLSInspectionConfigurationResponse,
  DescribeVpcEndpointAssociationRequest as Schemas_DescribeVpcEndpointAssociationRequest,
  DescribeVpcEndpointAssociationResponse as Schemas_DescribeVpcEndpointAssociationResponse,
  DetachRuleGroupsFromProxyConfigurationRequest as Schemas_DetachRuleGroupsFromProxyConfigurationRequest,
  DetachRuleGroupsFromProxyConfigurationResponse as Schemas_DetachRuleGroupsFromProxyConfigurationResponse,
  DisassociateAvailabilityZonesRequest as Schemas_DisassociateAvailabilityZonesRequest,
  DisassociateAvailabilityZonesResponse as Schemas_DisassociateAvailabilityZonesResponse,
  DisassociateSubnetsRequest as Schemas_DisassociateSubnetsRequest,
  DisassociateSubnetsResponse as Schemas_DisassociateSubnetsResponse,
  GetAnalysisReportResultsRequest as Schemas_GetAnalysisReportResultsRequest,
  GetAnalysisReportResultsResponse as Schemas_GetAnalysisReportResultsResponse,
  InsufficientCapacityException as Schemas_InsufficientCapacityException,
  InternalServerError as Schemas_InternalServerError,
  InvalidOperationException as Schemas_InvalidOperationException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvalidResourcePolicyException as Schemas_InvalidResourcePolicyException,
  InvalidTokenException as Schemas_InvalidTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAnalysisReportsRequest as Schemas_ListAnalysisReportsRequest,
  ListAnalysisReportsResponse as Schemas_ListAnalysisReportsResponse,
  ListContainerAssociationsRequest as Schemas_ListContainerAssociationsRequest,
  ListContainerAssociationsResponse as Schemas_ListContainerAssociationsResponse,
  ListFirewallPoliciesRequest as Schemas_ListFirewallPoliciesRequest,
  ListFirewallPoliciesResponse as Schemas_ListFirewallPoliciesResponse,
  ListFirewallsRequest as Schemas_ListFirewallsRequest,
  ListFirewallsResponse as Schemas_ListFirewallsResponse,
  ListFlowOperationResultsRequest as Schemas_ListFlowOperationResultsRequest,
  ListFlowOperationResultsResponse as Schemas_ListFlowOperationResultsResponse,
  ListFlowOperationsRequest as Schemas_ListFlowOperationsRequest,
  ListFlowOperationsResponse as Schemas_ListFlowOperationsResponse,
  ListProxiesRequest as Schemas_ListProxiesRequest,
  ListProxiesResponse as Schemas_ListProxiesResponse,
  ListProxyConfigurationsRequest as Schemas_ListProxyConfigurationsRequest,
  ListProxyConfigurationsResponse as Schemas_ListProxyConfigurationsResponse,
  ListProxyRuleGroupsRequest as Schemas_ListProxyRuleGroupsRequest,
  ListProxyRuleGroupsResponse as Schemas_ListProxyRuleGroupsResponse,
  ListRuleGroupsRequest as Schemas_ListRuleGroupsRequest,
  ListRuleGroupsResponse as Schemas_ListRuleGroupsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTLSInspectionConfigurationsRequest as Schemas_ListTLSInspectionConfigurationsRequest,
  ListTLSInspectionConfigurationsResponse as Schemas_ListTLSInspectionConfigurationsResponse,
  ListVpcEndpointAssociationsRequest as Schemas_ListVpcEndpointAssociationsRequest,
  ListVpcEndpointAssociationsResponse as Schemas_ListVpcEndpointAssociationsResponse,
  LogDestinationPermissionException as Schemas_LogDestinationPermissionException,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  RejectNetworkFirewallTransitGatewayAttachmentRequest as Schemas_RejectNetworkFirewallTransitGatewayAttachmentRequest,
  RejectNetworkFirewallTransitGatewayAttachmentResponse as Schemas_RejectNetworkFirewallTransitGatewayAttachmentResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceOwnerCheckException as Schemas_ResourceOwnerCheckException,
  StartAnalysisReportRequest as Schemas_StartAnalysisReportRequest,
  StartAnalysisReportResponse as Schemas_StartAnalysisReportResponse,
  StartFlowCaptureRequest as Schemas_StartFlowCaptureRequest,
  StartFlowCaptureResponse as Schemas_StartFlowCaptureResponse,
  StartFlowFlushRequest as Schemas_StartFlowFlushRequest,
  StartFlowFlushResponse as Schemas_StartFlowFlushResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAvailabilityZoneChangeProtectionRequest as Schemas_UpdateAvailabilityZoneChangeProtectionRequest,
  UpdateAvailabilityZoneChangeProtectionResponse as Schemas_UpdateAvailabilityZoneChangeProtectionResponse,
  UpdateContainerAssociationRequest as Schemas_UpdateContainerAssociationRequest,
  UpdateContainerAssociationResponse as Schemas_UpdateContainerAssociationResponse,
  UpdateFirewallAnalysisSettingsRequest as Schemas_UpdateFirewallAnalysisSettingsRequest,
  UpdateFirewallAnalysisSettingsResponse as Schemas_UpdateFirewallAnalysisSettingsResponse,
  UpdateFirewallDeleteProtectionRequest as Schemas_UpdateFirewallDeleteProtectionRequest,
  UpdateFirewallDeleteProtectionResponse as Schemas_UpdateFirewallDeleteProtectionResponse,
  UpdateFirewallDescriptionRequest as Schemas_UpdateFirewallDescriptionRequest,
  UpdateFirewallDescriptionResponse as Schemas_UpdateFirewallDescriptionResponse,
  UpdateFirewallEncryptionConfigurationRequest as Schemas_UpdateFirewallEncryptionConfigurationRequest,
  UpdateFirewallEncryptionConfigurationResponse as Schemas_UpdateFirewallEncryptionConfigurationResponse,
  UpdateFirewallPolicyChangeProtectionRequest as Schemas_UpdateFirewallPolicyChangeProtectionRequest,
  UpdateFirewallPolicyChangeProtectionResponse as Schemas_UpdateFirewallPolicyChangeProtectionResponse,
  UpdateFirewallPolicyRequest as Schemas_UpdateFirewallPolicyRequest,
  UpdateFirewallPolicyResponse as Schemas_UpdateFirewallPolicyResponse,
  UpdateLoggingConfigurationRequest as Schemas_UpdateLoggingConfigurationRequest,
  UpdateLoggingConfigurationResponse as Schemas_UpdateLoggingConfigurationResponse,
  UpdateProxyConfigurationRequest as Schemas_UpdateProxyConfigurationRequest,
  UpdateProxyConfigurationResponse as Schemas_UpdateProxyConfigurationResponse,
  UpdateProxyRequest as Schemas_UpdateProxyRequest,
  UpdateProxyResponse as Schemas_UpdateProxyResponse,
  UpdateProxyRuleGroupPrioritiesRequest as Schemas_UpdateProxyRuleGroupPrioritiesRequest,
  UpdateProxyRuleGroupPrioritiesResponse as Schemas_UpdateProxyRuleGroupPrioritiesResponse,
  UpdateProxyRulePrioritiesRequest as Schemas_UpdateProxyRulePrioritiesRequest,
  UpdateProxyRulePrioritiesResponse as Schemas_UpdateProxyRulePrioritiesResponse,
  UpdateProxyRuleRequest as Schemas_UpdateProxyRuleRequest,
  UpdateProxyRuleResponse as Schemas_UpdateProxyRuleResponse,
  UpdateProxySettingsRequest as Schemas_UpdateProxySettingsRequest,
  UpdateProxySettingsResponse as Schemas_UpdateProxySettingsResponse,
  UpdateRuleGroupRequest as Schemas_UpdateRuleGroupRequest,
  UpdateRuleGroupResponse as Schemas_UpdateRuleGroupResponse,
  UpdateSubnetChangeProtectionRequest as Schemas_UpdateSubnetChangeProtectionRequest,
  UpdateSubnetChangeProtectionResponse as Schemas_UpdateSubnetChangeProtectionResponse,
  UpdateTLSInspectionConfigurationRequest as Schemas_UpdateTLSInspectionConfigurationRequest,
  UpdateTLSInspectionConfigurationResponse as Schemas_UpdateTLSInspectionConfigurationResponse,
} from "./schemas.js";

export const networkFirewallService: AwsServiceDefinition = {
  service: "com.amazonaws.networkfirewall#NetworkFirewall_20201112",
  version: "2020-11-12",
  protocol: "awsJson1_0",
  signingName: "network-firewall",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://network-firewall.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://network-firewall.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://network-firewall.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://network-firewall.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://network-firewall.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://network-firewall.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://network-firewall-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://network-firewall-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://network-firewall-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://network-firewall-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://network-firewall-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://network-firewall-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://network-firewall.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://network-firewall.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://network-firewall.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://network-firewall.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://network-firewall.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://network-firewall.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://network-firewall-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://network-firewall-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://network-firewall-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://network-firewall-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://network-firewall-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://network-firewall-fips.{region}.api.amazonwebservices.eu",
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

const networkFirewallErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const networkFirewallErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const networkFirewallErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const networkFirewallErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const networkFirewallErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: Schemas_InvalidOperationException,
};

const networkFirewallErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: null,
  schema: Schemas_InvalidTokenException,
};

const networkFirewallErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: null,
  schema: Schemas_InsufficientCapacityException,
};

const networkFirewallErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const networkFirewallErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const networkFirewallErrorInvalidResourcePolicyException = {
  name: "InvalidResourcePolicyException",
  retryable: null,
  schema: Schemas_InvalidResourcePolicyException,
};

const networkFirewallErrorResourceOwnerCheckException = {
  name: "ResourceOwnerCheckException",
  retryable: null,
  schema: Schemas_ResourceOwnerCheckException,
};

const networkFirewallErrorLogDestinationPermissionException = {
  name: "LogDestinationPermissionException",
  retryable: null,
  schema: Schemas_LogDestinationPermissionException,
};

const acceptNetworkFirewallTransitGatewayAttachmentOperation = () =>
  ({
    name: "AcceptNetworkFirewallTransitGatewayAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.AcceptNetworkFirewallTransitGatewayAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_AcceptNetworkFirewallTransitGatewayAttachmentRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_AcceptNetworkFirewallTransitGatewayAttachmentRequest,
    output: Schemas_AcceptNetworkFirewallTransitGatewayAttachmentResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const associateAvailabilityZonesOperation = () =>
  ({
    name: "AssociateAvailabilityZones",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.AssociateAvailabilityZones",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateAvailabilityZonesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateAvailabilityZonesRequest,
    output: Schemas_AssociateAvailabilityZonesResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const associateFirewallPolicyOperation = () =>
  ({
    name: "AssociateFirewallPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.AssociateFirewallPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateFirewallPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateFirewallPolicyRequest,
    output: Schemas_AssociateFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const associateSubnetsOperation = () =>
  ({
    name: "AssociateSubnets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.AssociateSubnets",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateSubnetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateSubnetsRequest,
    output: Schemas_AssociateSubnetsResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const attachRuleGroupsToProxyConfigurationOperation = () =>
  ({
    name: "AttachRuleGroupsToProxyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.AttachRuleGroupsToProxyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AttachRuleGroupsToProxyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AttachRuleGroupsToProxyConfigurationRequest,
    output: Schemas_AttachRuleGroupsToProxyConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createContainerAssociationOperation = () =>
  ({
    name: "CreateContainerAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateContainerAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateContainerAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateContainerAssociationRequest,
    output: Schemas_CreateContainerAssociationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createFirewallOperation = () =>
  ({
    name: "CreateFirewall",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateFirewall",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateFirewallRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateFirewallRequest,
    output: Schemas_CreateFirewallResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createFirewallPolicyOperation = () =>
  ({
    name: "CreateFirewallPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateFirewallPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateFirewallPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateFirewallPolicyRequest,
    output: Schemas_CreateFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createProxyOperation = () =>
  ({
    name: "CreateProxy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateProxy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateProxyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProxyRequest,
    output: Schemas_CreateProxyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createProxyConfigurationOperation = () =>
  ({
    name: "CreateProxyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateProxyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateProxyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProxyConfigurationRequest,
    output: Schemas_CreateProxyConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createProxyRuleGroupOperation = () =>
  ({
    name: "CreateProxyRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateProxyRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateProxyRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProxyRuleGroupRequest,
    output: Schemas_CreateProxyRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createProxyRulesOperation = () =>
  ({
    name: "CreateProxyRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateProxyRules",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateProxyRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProxyRulesRequest,
    output: Schemas_CreateProxyRulesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createRuleGroupOperation = () =>
  ({
    name: "CreateRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRuleGroupRequest,
    output: Schemas_CreateRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createTLSInspectionConfigurationOperation = () =>
  ({
    name: "CreateTLSInspectionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.CreateTLSInspectionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateTLSInspectionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTLSInspectionConfigurationRequest,
    output: Schemas_CreateTLSInspectionConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createVpcEndpointAssociationOperation = () =>
  ({
    name: "CreateVpcEndpointAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateVpcEndpointAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateVpcEndpointAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVpcEndpointAssociationRequest,
    output: Schemas_CreateVpcEndpointAssociationResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteContainerAssociationOperation = () =>
  ({
    name: "DeleteContainerAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteContainerAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteContainerAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteContainerAssociationRequest,
    output: Schemas_DeleteContainerAssociationResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteFirewallOperation = () =>
  ({
    name: "DeleteFirewall",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteFirewall",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteFirewallRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteFirewallRequest,
    output: Schemas_DeleteFirewallResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteFirewallPolicyOperation = () =>
  ({
    name: "DeleteFirewallPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteFirewallPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteFirewallPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteFirewallPolicyRequest,
    output: Schemas_DeleteFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteNetworkFirewallTransitGatewayAttachmentOperation = () =>
  ({
    name: "DeleteNetworkFirewallTransitGatewayAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.DeleteNetworkFirewallTransitGatewayAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_DeleteNetworkFirewallTransitGatewayAttachmentRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_DeleteNetworkFirewallTransitGatewayAttachmentRequest,
    output: Schemas_DeleteNetworkFirewallTransitGatewayAttachmentResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteProxyOperation = () =>
  ({
    name: "DeleteProxy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteProxy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteProxyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProxyRequest,
    output: Schemas_DeleteProxyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteProxyConfigurationOperation = () =>
  ({
    name: "DeleteProxyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteProxyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteProxyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProxyConfigurationRequest,
    output: Schemas_DeleteProxyConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteProxyRuleGroupOperation = () =>
  ({
    name: "DeleteProxyRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteProxyRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteProxyRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProxyRuleGroupRequest,
    output: Schemas_DeleteProxyRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteProxyRulesOperation = () =>
  ({
    name: "DeleteProxyRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteProxyRules",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteProxyRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProxyRulesRequest,
    output: Schemas_DeleteProxyRulesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidResourcePolicyException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteRuleGroupOperation = () =>
  ({
    name: "DeleteRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRuleGroupRequest,
    output: Schemas_DeleteRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteTLSInspectionConfigurationOperation = () =>
  ({
    name: "DeleteTLSInspectionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.DeleteTLSInspectionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTLSInspectionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTLSInspectionConfigurationRequest,
    output: Schemas_DeleteTLSInspectionConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteVpcEndpointAssociationOperation = () =>
  ({
    name: "DeleteVpcEndpointAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteVpcEndpointAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVpcEndpointAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVpcEndpointAssociationRequest,
    output: Schemas_DeleteVpcEndpointAssociationResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeContainerAssociationOperation = () =>
  ({
    name: "DescribeContainerAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeContainerAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeContainerAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeContainerAssociationRequest,
    output: Schemas_DescribeContainerAssociationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeFirewallOperation = () =>
  ({
    name: "DescribeFirewall",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeFirewall",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFirewallRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFirewallRequest,
    output: Schemas_DescribeFirewallResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeFirewallMetadataOperation = () =>
  ({
    name: "DescribeFirewallMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeFirewallMetadata",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFirewallMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFirewallMetadataRequest,
    output: Schemas_DescribeFirewallMetadataResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeFirewallPolicyOperation = () =>
  ({
    name: "DescribeFirewallPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeFirewallPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFirewallPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFirewallPolicyRequest,
    output: Schemas_DescribeFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeFlowOperationOperation = () =>
  ({
    name: "DescribeFlowOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeFlowOperation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFlowOperationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFlowOperationRequest,
    output: Schemas_DescribeFlowOperationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeLoggingConfigurationOperation = () =>
  ({
    name: "DescribeLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeLoggingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeLoggingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeLoggingConfigurationRequest,
    output: Schemas_DescribeLoggingConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeProxyOperation = () =>
  ({
    name: "DescribeProxy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeProxy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeProxyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeProxyRequest,
    output: Schemas_DescribeProxyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeProxyConfigurationOperation = () =>
  ({
    name: "DescribeProxyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeProxyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeProxyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeProxyConfigurationRequest,
    output: Schemas_DescribeProxyConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeProxyRuleOperation = () =>
  ({
    name: "DescribeProxyRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeProxyRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeProxyRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeProxyRuleRequest,
    output: Schemas_DescribeProxyRuleResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeProxyRuleGroupOperation = () =>
  ({
    name: "DescribeProxyRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeProxyRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeProxyRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeProxyRuleGroupRequest,
    output: Schemas_DescribeProxyRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeResourcePolicyOperation = () =>
  ({
    name: "DescribeResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeResourcePolicyRequest,
    output: Schemas_DescribeResourcePolicyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeRuleGroupOperation = () =>
  ({
    name: "DescribeRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRuleGroupRequest,
    output: Schemas_DescribeRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeRuleGroupMetadataOperation = () =>
  ({
    name: "DescribeRuleGroupMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeRuleGroupMetadata",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeRuleGroupMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRuleGroupMetadataRequest,
    output: Schemas_DescribeRuleGroupMetadataResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeRuleGroupSummaryOperation = () =>
  ({
    name: "DescribeRuleGroupSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeRuleGroupSummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeRuleGroupSummaryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRuleGroupSummaryRequest,
    output: Schemas_DescribeRuleGroupSummaryResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeTLSInspectionConfigurationOperation = () =>
  ({
    name: "DescribeTLSInspectionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.DescribeTLSInspectionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeTLSInspectionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeTLSInspectionConfigurationRequest,
    output: Schemas_DescribeTLSInspectionConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeVpcEndpointAssociationOperation = () =>
  ({
    name: "DescribeVpcEndpointAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeVpcEndpointAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeVpcEndpointAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeVpcEndpointAssociationRequest,
    output: Schemas_DescribeVpcEndpointAssociationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const detachRuleGroupsFromProxyConfigurationOperation = () =>
  ({
    name: "DetachRuleGroupsFromProxyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.DetachRuleGroupsFromProxyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DetachRuleGroupsFromProxyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DetachRuleGroupsFromProxyConfigurationRequest,
    output: Schemas_DetachRuleGroupsFromProxyConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const disassociateAvailabilityZonesOperation = () =>
  ({
    name: "DisassociateAvailabilityZones",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DisassociateAvailabilityZones",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateAvailabilityZonesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateAvailabilityZonesRequest,
    output: Schemas_DisassociateAvailabilityZonesResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const disassociateSubnetsOperation = () =>
  ({
    name: "DisassociateSubnets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DisassociateSubnets",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateSubnetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateSubnetsRequest,
    output: Schemas_DisassociateSubnetsResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const getAnalysisReportResultsOperation = () =>
  ({
    name: "GetAnalysisReportResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.GetAnalysisReportResults",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetAnalysisReportResultsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAnalysisReportResultsRequest,
    output: Schemas_GetAnalysisReportResultsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listAnalysisReportsOperation = () =>
  ({
    name: "ListAnalysisReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListAnalysisReports",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAnalysisReportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAnalysisReportsRequest,
    output: Schemas_ListAnalysisReportsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listContainerAssociationsOperation = () =>
  ({
    name: "ListContainerAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListContainerAssociations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContainerAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListContainerAssociationsRequest,
    output: Schemas_ListContainerAssociationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listFirewallPoliciesOperation = () =>
  ({
    name: "ListFirewallPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListFirewallPolicies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFirewallPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFirewallPoliciesRequest,
    output: Schemas_ListFirewallPoliciesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listFirewallsOperation = () =>
  ({
    name: "ListFirewalls",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListFirewalls",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFirewallsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFirewallsRequest,
    output: Schemas_ListFirewallsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listFlowOperationResultsOperation = () =>
  ({
    name: "ListFlowOperationResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListFlowOperationResults",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFlowOperationResultsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFlowOperationResultsRequest,
    output: Schemas_ListFlowOperationResultsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listFlowOperationsOperation = () =>
  ({
    name: "ListFlowOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListFlowOperations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFlowOperationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFlowOperationsRequest,
    output: Schemas_ListFlowOperationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listProxiesOperation = () =>
  ({
    name: "ListProxies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListProxies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProxiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListProxiesRequest,
    output: Schemas_ListProxiesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listProxyConfigurationsOperation = () =>
  ({
    name: "ListProxyConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListProxyConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProxyConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListProxyConfigurationsRequest,
    output: Schemas_ListProxyConfigurationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listProxyRuleGroupsOperation = () =>
  ({
    name: "ListProxyRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListProxyRuleGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProxyRuleGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListProxyRuleGroupsRequest,
    output: Schemas_ListProxyRuleGroupsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listRuleGroupsOperation = () =>
  ({
    name: "ListRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListRuleGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRuleGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRuleGroupsRequest,
    output: Schemas_ListRuleGroupsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listTLSInspectionConfigurationsOperation = () =>
  ({
    name: "ListTLSInspectionConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.ListTLSInspectionConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTLSInspectionConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTLSInspectionConfigurationsRequest,
    output: Schemas_ListTLSInspectionConfigurationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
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
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listVpcEndpointAssociationsOperation = () =>
  ({
    name: "ListVpcEndpointAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListVpcEndpointAssociations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListVpcEndpointAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointAssociationsRequest,
    output: Schemas_ListVpcEndpointAssociationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidResourcePolicyException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const rejectNetworkFirewallTransitGatewayAttachmentOperation = () =>
  ({
    name: "RejectNetworkFirewallTransitGatewayAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.RejectNetworkFirewallTransitGatewayAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_RejectNetworkFirewallTransitGatewayAttachmentRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_RejectNetworkFirewallTransitGatewayAttachmentRequest,
    output: Schemas_RejectNetworkFirewallTransitGatewayAttachmentResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const startAnalysisReportOperation = () =>
  ({
    name: "StartAnalysisReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.StartAnalysisReport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartAnalysisReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartAnalysisReportRequest,
    output: Schemas_StartAnalysisReportResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const startFlowCaptureOperation = () =>
  ({
    name: "StartFlowCapture",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.StartFlowCapture",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartFlowCaptureRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartFlowCaptureRequest,
    output: Schemas_StartFlowCaptureResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const startFlowFlushOperation = () =>
  ({
    name: "StartFlowFlush",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.StartFlowFlush",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartFlowFlushRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartFlowFlushRequest,
    output: Schemas_StartFlowFlushResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.TagResource",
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
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UntagResource",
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
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateAvailabilityZoneChangeProtectionOperation = () =>
  ({
    name: "UpdateAvailabilityZoneChangeProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.UpdateAvailabilityZoneChangeProtection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAvailabilityZoneChangeProtectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAvailabilityZoneChangeProtectionRequest,
    output: Schemas_UpdateAvailabilityZoneChangeProtectionResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateContainerAssociationOperation = () =>
  ({
    name: "UpdateContainerAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateContainerAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateContainerAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateContainerAssociationRequest,
    output: Schemas_UpdateContainerAssociationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallAnalysisSettingsOperation = () =>
  ({
    name: "UpdateFirewallAnalysisSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateFirewallAnalysisSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFirewallAnalysisSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFirewallAnalysisSettingsRequest,
    output: Schemas_UpdateFirewallAnalysisSettingsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallDeleteProtectionOperation = () =>
  ({
    name: "UpdateFirewallDeleteProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateFirewallDeleteProtection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFirewallDeleteProtectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFirewallDeleteProtectionRequest,
    output: Schemas_UpdateFirewallDeleteProtectionResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallDescriptionOperation = () =>
  ({
    name: "UpdateFirewallDescription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateFirewallDescription",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFirewallDescriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFirewallDescriptionRequest,
    output: Schemas_UpdateFirewallDescriptionResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallEncryptionConfigurationOperation = () =>
  ({
    name: "UpdateFirewallEncryptionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFirewallEncryptionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFirewallEncryptionConfigurationRequest,
    output: Schemas_UpdateFirewallEncryptionConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallPolicyOperation = () =>
  ({
    name: "UpdateFirewallPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateFirewallPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFirewallPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFirewallPolicyRequest,
    output: Schemas_UpdateFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallPolicyChangeProtectionOperation = () =>
  ({
    name: "UpdateFirewallPolicyChangeProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFirewallPolicyChangeProtectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFirewallPolicyChangeProtectionRequest,
    output: Schemas_UpdateFirewallPolicyChangeProtectionResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateLoggingConfigurationOperation = () =>
  ({
    name: "UpdateLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateLoggingConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateLoggingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateLoggingConfigurationRequest,
    output: Schemas_UpdateLoggingConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorLogDestinationPermissionException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateProxyOperation = () =>
  ({
    name: "UpdateProxy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateProxy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProxyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProxyRequest,
    output: Schemas_UpdateProxyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateProxyConfigurationOperation = () =>
  ({
    name: "UpdateProxyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateProxyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProxyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProxyConfigurationRequest,
    output: Schemas_UpdateProxyConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateProxyRuleOperation = () =>
  ({
    name: "UpdateProxyRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateProxyRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProxyRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProxyRuleRequest,
    output: Schemas_UpdateProxyRuleResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateProxyRuleGroupPrioritiesOperation = () =>
  ({
    name: "UpdateProxyRuleGroupPriorities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateProxyRuleGroupPriorities",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProxyRuleGroupPrioritiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProxyRuleGroupPrioritiesRequest,
    output: Schemas_UpdateProxyRuleGroupPrioritiesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateProxyRulePrioritiesOperation = () =>
  ({
    name: "UpdateProxyRulePriorities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateProxyRulePriorities",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProxyRulePrioritiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProxyRulePrioritiesRequest,
    output: Schemas_UpdateProxyRulePrioritiesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateProxySettingsOperation = () =>
  ({
    name: "UpdateProxySettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateProxySettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProxySettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProxySettingsRequest,
    output: Schemas_UpdateProxySettingsResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateRuleGroupOperation = () =>
  ({
    name: "UpdateRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateRuleGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRuleGroupRequest,
    output: Schemas_UpdateRuleGroupResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateSubnetChangeProtectionOperation = () =>
  ({
    name: "UpdateSubnetChangeProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateSubnetChangeProtection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateSubnetChangeProtectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSubnetChangeProtectionRequest,
    output: Schemas_UpdateSubnetChangeProtectionResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateTLSInspectionConfigurationOperation = () =>
  ({
    name: "UpdateTLSInspectionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "NetworkFirewall_20201112.UpdateTLSInspectionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateTLSInspectionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateTLSInspectionConfigurationRequest,
    output: Schemas_UpdateTLSInspectionConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

/** Accepts a transit gateway attachment request for Network Firewall. When you accept the attachment request, Network Firewall creates the necessary routing components to enable traffic flow between the transit gateway and firewall endpoints. */
export const makeAcceptNetworkFirewallTransitGatewayAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      acceptNetworkFirewallTransitGatewayAttachmentOperation(),
    ),
  );

/** Associates the specified Availability Zones with a transit gateway-attached firewall. For each Availability Zone, Network Firewall creates a firewall endpoint to process traffic. You can specify one or more Availability Zones where you want to deploy the firewall. */
export const makeAssociateAvailabilityZones = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      associateAvailabilityZonesOperation(),
    ),
  );

/** Associates a FirewallPolicy to a Firewall. */
export const makeAssociateFirewallPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      associateFirewallPolicyOperation(),
    ),
  );

/** Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. */
export const makeAssociateSubnets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(associateSubnetsOperation()),
  );

/** Attaches ProxyRuleGroup resources to a ProxyConfiguration */
export const makeAttachRuleGroupsToProxyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      attachRuleGroupsToProxyConfigurationOperation(),
    ),
  );

/** Creates a Network Firewall container association. The association monitors container lifecycle events in your Amazon ECS or Amazon EKS clusters and resolves running container addresses for use in firewall rules. */
export const makeCreateContainerAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createContainerAssociationOperation(),
    ),
  );

/** Creates an Network Firewall Firewall and accompanying FirewallStatus for a VPC. */
export const makeCreateFirewall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createFirewallOperation()),
  );

/** Creates the firewall policy for the firewall according to the specifications. */
export const makeCreateFirewallPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createFirewallPolicyOperation()),
  );

/** Creates an Network Firewall Proxy */
export const makeCreateProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createProxyOperation()),
  );

/** Creates an Network Firewall ProxyConfiguration */
export const makeCreateProxyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createProxyConfigurationOperation(),
    ),
  );

/** Creates an Network Firewall ProxyRuleGroup */
export const makeCreateProxyRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createProxyRuleGroupOperation()),
  );

/** Creates Network Firewall ProxyRule resources. */
export const makeCreateProxyRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createProxyRulesOperation()),
  );

/** Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. */
export const makeCreateRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createRuleGroupOperation()),
  );

/** Creates an Network Firewall TLS inspection configuration. Network Firewall uses TLS inspection configurations to decrypt your firewall's inbound and outbound SSL/TLS traffic. After decryption, Network Firewall inspects the traffic according to your firewall policy's stateful rules, and then re-encrypts it before sending it to its destination. You can enable inspection of your firewall's inbound traffic, outbound traffic, or both. To use TLS inspection with your firewall, you must first import or provision certificates using ACM, create a TLS inspection configuration, add that configuration to a new firewall policy, and then associate that policy with your firewall. */
export const makeCreateTLSInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createTLSInspectionConfigurationOperation(),
    ),
  );

/** Creates a firewall endpoint for an Network Firewall firewall. This type of firewall endpoint is independent of the firewall endpoints that you specify in the Firewall itself, and you define it in addition to those endpoints after the firewall has been created. You can define a VPC endpoint association using a different VPC than the one you used in the firewall specifications. */
export const makeCreateVpcEndpointAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createVpcEndpointAssociationOperation(),
    ),
  );

/** Deletes a container association. The resource transitions to a DELETING state. Deletion is asynchronous - Network Firewall returns immediately while cleanup proceeds in the background. You can't delete a container association while a rule group references it. */
export const makeDeleteContainerAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteContainerAssociationOperation(),
    ),
  );

/** Deletes the specified Firewall and its FirewallStatus. This operation requires the firewall's DeleteProtection flag to be FALSE. You can't revert this operation. */
export const makeDeleteFirewall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteFirewallOperation()),
  );

/** Deletes the specified FirewallPolicy. */
export const makeDeleteFirewallPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteFirewallPolicyOperation()),
  );

/** Deletes a transit gateway attachment from a Network Firewall. Either the firewall owner or the transit gateway owner can delete the attachment. */
export const makeDeleteNetworkFirewallTransitGatewayAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteNetworkFirewallTransitGatewayAttachmentOperation(),
    ),
  );

/** Deletes the specified Proxy. */
export const makeDeleteProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteProxyOperation()),
  );

/** Deletes the specified ProxyConfiguration. */
export const makeDeleteProxyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteProxyConfigurationOperation(),
    ),
  );

/** Deletes the specified ProxyRuleGroup. */
export const makeDeleteProxyRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteProxyRuleGroupOperation()),
  );

/** Deletes the specified ProxyRule(s). currently attached to a ProxyRuleGroup */
export const makeDeleteProxyRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteProxyRulesOperation()),
  );

/** Deletes a resource policy that you created in a PutResourcePolicy request. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteResourcePolicyOperation()),
  );

/** Deletes the specified RuleGroup. */
export const makeDeleteRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteRuleGroupOperation()),
  );

/** Deletes the specified TLSInspectionConfiguration. */
export const makeDeleteTLSInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteTLSInspectionConfigurationOperation(),
    ),
  );

/** Deletes the specified VpcEndpointAssociation. */
export const makeDeleteVpcEndpointAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteVpcEndpointAssociationOperation(),
    ),
  );

/** Retrieves the configuration and status of a container association. */
export const makeDescribeContainerAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeContainerAssociationOperation(),
    ),
  );

/** Returns the data objects for the specified firewall. */
export const makeDescribeFirewall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeFirewallOperation()),
  );

/** Returns the high-level information about a firewall, including the Availability Zones where the Firewall is currently in use. */
export const makeDescribeFirewallMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeFirewallMetadataOperation(),
    ),
  );

/** Returns the data objects for the specified firewall policy. */
export const makeDescribeFirewallPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeFirewallPolicyOperation(),
    ),
  );

/** Returns key information about a specific flow operation. */
export const makeDescribeFlowOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeFlowOperationOperation()),
  );

/** Returns the logging configuration for the specified firewall. */
export const makeDescribeLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeLoggingConfigurationOperation(),
    ),
  );

/** Returns the data objects for the specified proxy. */
export const makeDescribeProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeProxyOperation()),
  );

/** Returns the data objects for the specified proxy configuration. */
export const makeDescribeProxyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeProxyConfigurationOperation(),
    ),
  );

/** Returns the data objects for the specified proxy configuration for the specified proxy rule group. */
export const makeDescribeProxyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeProxyRuleOperation()),
  );

/** Returns the data objects for the specified proxy rule group. */
export const makeDescribeProxyRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeProxyRuleGroupOperation(),
    ),
  );

/** Retrieves a resource policy that you created in a PutResourcePolicy request. */
export const makeDescribeResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeResourcePolicyOperation(),
    ),
  );

/** Returns the data objects for the specified rule group. */
export const makeDescribeRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeRuleGroupOperation()),
  );

/** High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling DescribeRuleGroup. */
export const makeDescribeRuleGroupMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeRuleGroupMetadataOperation(),
    ),
  );

/** Returns detailed information for a stateful rule group. */
export const makeDescribeRuleGroupSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeRuleGroupSummaryOperation(),
    ),
  );

/** Returns the data objects for the specified TLS inspection configuration. */
export const makeDescribeTLSInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeTLSInspectionConfigurationOperation(),
    ),
  );

/** Returns the data object for the specified VPC endpoint association. */
export const makeDescribeVpcEndpointAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeVpcEndpointAssociationOperation(),
    ),
  );

/** Detaches ProxyRuleGroup resources from a ProxyConfiguration */
export const makeDetachRuleGroupsFromProxyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      detachRuleGroupsFromProxyConfigurationOperation(),
    ),
  );

/** Removes the specified Availability Zone associations from a transit gateway-attached firewall. This removes the firewall endpoints from these Availability Zones and stops traffic filtering in those zones. Before removing an Availability Zone, ensure you've updated your transit gateway route tables to redirect traffic appropriately. */
export const makeDisassociateAvailabilityZones = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      disassociateAvailabilityZonesOperation(),
    ),
  );

/** Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. */
export const makeDisassociateSubnets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(disassociateSubnetsOperation()),
  );

/** The results of a COMPLETED analysis report generated with StartAnalysisReport. This call returns one page. Use getAnalysisReportResultsPages to read subsequent pages. */
export const makeGetAnalysisReportResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      getAnalysisReportResultsOperation(),
    ),
  );

/** Returns a list of all traffic analysis reports generated within the last 30 days. This call returns one page. Use listAnalysisReportsPages to read subsequent pages. */
export const makeListAnalysisReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listAnalysisReportsOperation()),
  );

/** Lists the container associations in your account and Region. Use the NextToken parameter in subsequent requests to retrieve additional results. This call returns one page. Use listContainerAssociationsPages to read subsequent pages. */
export const makeListContainerAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listContainerAssociationsOperation(),
    ),
  );

/** Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. This call returns one page. Use listFirewallPoliciesPages to read subsequent pages. */
export const makeListFirewallPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listFirewallPoliciesOperation()),
  );

/** Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs. This call returns one page. Use listFirewallsPages to read subsequent pages. */
export const makeListFirewalls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listFirewallsOperation()),
  );

/** Returns the results of a specific flow operation. This call returns one page. Use listFlowOperationResultsPages to read subsequent pages. */
export const makeListFlowOperationResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listFlowOperationResultsOperation(),
    ),
  );

/** Returns a list of all flow operations ran in a specific firewall. You can optionally narrow the request scope by specifying the operation type or Availability Zone associated with a firewall's flow operations. This call returns one page. Use listFlowOperationsPages to read subsequent pages. */
export const makeListFlowOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listFlowOperationsOperation()),
  );

/** Retrieves the metadata for the proxies that you have defined. Depending on your setting for max results and the number of proxies, a single call might not return the full list. This call returns one page. Use listProxiesPages to read subsequent pages. */
export const makeListProxies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listProxiesOperation()),
  );

/** Retrieves the metadata for the proxy configuration that you have defined. Depending on your setting for max results and the number of proxy configurations, a single call might not return the full list. This call returns one page. Use listProxyConfigurationsPages to read subsequent pages. */
export const makeListProxyConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listProxyConfigurationsOperation(),
    ),
  );

/** Retrieves the metadata for the proxy rule groups that you have defined. Depending on your setting for max results and the number of proxy rule groups, a single call might not return the full list. This call returns one page. Use listProxyRuleGroupsPages to read subsequent pages. */
export const makeListProxyRuleGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listProxyRuleGroupsOperation()),
  );

/** Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. This call returns one page. Use listRuleGroupsPages to read subsequent pages. */
export const makeListRuleGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listRuleGroupsOperation()),
  );

/** Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list. This call returns one page. Use listTLSInspectionConfigurationsPages to read subsequent pages. */
export const makeListTLSInspectionConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listTLSInspectionConfigurationsOperation(),
    ),
  );

/** Retrieves the tags associated with the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listTagsForResourceOperation()),
  );

/** Retrieves the metadata for the VPC endpoint associations that you have defined. If you specify a fireawll, this returns only the endpoint associations for that firewall. This call returns one page. Use listVpcEndpointAssociationsPages to read subsequent pages. */
export const makeListVpcEndpointAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listVpcEndpointAssociationsOperation(),
    ),
  );

/** Creates or updates an IAM policy for your rule group, firewall policy, or firewall. Use this to share these resources between accounts. This operation works in conjunction with the Amazon Web Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(putResourcePolicyOperation()),
  );

/** Rejects a transit gateway attachment request for Network Firewall. When you reject the attachment request, Network Firewall cancels the creation of routing components between the transit gateway and firewall endpoints. */
export const makeRejectNetworkFirewallTransitGatewayAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      rejectNetworkFirewallTransitGatewayAttachmentOperation(),
    ),
  );

/** Generates a traffic analysis report for the timeframe and traffic type you specify. */
export const makeStartAnalysisReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(startAnalysisReportOperation()),
  );

/** Begins capturing the flows in a firewall, according to the filters you define. Captures are similar, but not identical to snapshots. Capture operations provide visibility into flows that are not closed and are tracked by a firewall's flow table. Unlike snapshots, captures are a time-boxed view. */
export const makeStartFlowCapture = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(startFlowCaptureOperation()),
  );

/** Begins the flushing of traffic from the firewall, according to the filters you define. When the operation starts, impacted flows are temporarily marked as timed out before the Suricata engine prunes, or flushes, the flows from the firewall table. */
export const makeStartFlowFlush = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(startFlowFlushOperation()),
  );

/** Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(tagResourceOperation()),
  );

/** Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(untagResourceOperation()),
  );

/** Modifies the AvailabilityZoneChangeProtection setting for a transit gateway-attached firewall. When enabled, this setting prevents accidental changes to the firewall's Availability Zone configuration. This helps protect against disrupting traffic flow in production environments. */
export const makeUpdateAvailabilityZoneChangeProtection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateAvailabilityZoneChangeProtectionOperation(),
    ),
  );

/** Updates the monitoring configurations and description of a container association. You can't change the container type after creation. Provide an update token to enable optimistic concurrency control. */
export const makeUpdateContainerAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateContainerAssociationOperation(),
    ),
  );

/** Enables specific types of firewall analysis on a specific firewall you define. */
export const makeUpdateFirewallAnalysisSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallAnalysisSettingsOperation(),
    ),
  );

/** Modifies the flag, DeleteProtection, which indicates whether it is possible to delete the firewall. If the flag is set to TRUE, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. */
export const makeUpdateFirewallDeleteProtection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallDeleteProtectionOperation(),
    ),
  );

/** Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. */
export const makeUpdateFirewallDescription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallDescriptionOperation(),
    ),
  );

/** A complex type that contains settings for encryption of your firewall resources. */
export const makeUpdateFirewallEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallEncryptionConfigurationOperation(),
    ),
  );

/** Updates the properties of the specified firewall policy. */
export const makeUpdateFirewallPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateFirewallPolicyOperation()),
  );

/** Modifies the flag, ChangeProtection, which indicates whether it is possible to change the firewall. If the flag is set to TRUE, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use. */
export const makeUpdateFirewallPolicyChangeProtection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallPolicyChangeProtectionOperation(),
    ),
  );

/** Sets the logging configuration for the specified firewall. */
export const makeUpdateLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateLoggingConfigurationOperation(),
    ),
  );

/** Updates the properties of the specified proxy. */
export const makeUpdateProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateProxyOperation()),
  );

/** Updates the properties of the specified proxy configuration. */
export const makeUpdateProxyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateProxyConfigurationOperation(),
    ),
  );

/** Updates the properties of the specified proxy rule. */
export const makeUpdateProxyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateProxyRuleOperation()),
  );

/** Updates proxy rule group priorities within a proxy configuration. */
export const makeUpdateProxyRuleGroupPriorities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateProxyRuleGroupPrioritiesOperation(),
    ),
  );

/** Updates proxy rule priorities within a proxy rule group. */
export const makeUpdateProxyRulePriorities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateProxyRulePrioritiesOperation(),
    ),
  );

/** Modifies the proxy listener configuration of a proxy mode firewall. Proxy mode firewalls are created with NoSourcePreservation set to TRUE. Use this operation to change the ports and protocols on which the firewall's proxy listens for traffic. */
export const makeUpdateProxySettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateProxySettingsOperation()),
  );

/** Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. */
export const makeUpdateRuleGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateRuleGroupOperation()),
  );

/** The updateSubnetChangeProtection function calls AWS UpdateSubnetChangeProtection. */
export const makeUpdateSubnetChangeProtection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateSubnetChangeProtectionOperation(),
    ),
  );

/** Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by referencing it in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. */
export const makeUpdateTLSInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateTLSInspectionConfigurationOperation(),
    ),
  );

/** The makeNetworkFirewallClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkFirewallClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(networkFirewallService);
    const bindOperationPages = aws.bindOperationPages(networkFirewallService);
    const getAnalysisReportResultsOperationDefinition =
      getAnalysisReportResultsOperation();
    const listAnalysisReportsOperationDefinition =
      listAnalysisReportsOperation();
    const listContainerAssociationsOperationDefinition =
      listContainerAssociationsOperation();
    const listFirewallPoliciesOperationDefinition =
      listFirewallPoliciesOperation();
    const listFirewallsOperationDefinition = listFirewallsOperation();
    const listFlowOperationResultsOperationDefinition =
      listFlowOperationResultsOperation();
    const listFlowOperationsOperationDefinition = listFlowOperationsOperation();
    const listProxiesOperationDefinition = listProxiesOperation();
    const listProxyConfigurationsOperationDefinition =
      listProxyConfigurationsOperation();
    const listProxyRuleGroupsOperationDefinition =
      listProxyRuleGroupsOperation();
    const listRuleGroupsOperationDefinition = listRuleGroupsOperation();
    const listTLSInspectionConfigurationsOperationDefinition =
      listTLSInspectionConfigurationsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listVpcEndpointAssociationsOperationDefinition =
      listVpcEndpointAssociationsOperation();
    return {
      /** Accepts a transit gateway attachment request for Network Firewall. When you accept the attachment request, Network Firewall creates the necessary routing components to enable traffic flow between the transit gateway and firewall endpoints. */
      acceptNetworkFirewallTransitGatewayAttachment: bindOperation(
        acceptNetworkFirewallTransitGatewayAttachmentOperation(),
      ),
      /** Associates the specified Availability Zones with a transit gateway-attached firewall. For each Availability Zone, Network Firewall creates a firewall endpoint to process traffic. You can specify one or more Availability Zones where you want to deploy the firewall. */
      associateAvailabilityZones: bindOperation(
        associateAvailabilityZonesOperation(),
      ),
      /** Associates a FirewallPolicy to a Firewall. */
      associateFirewallPolicy: bindOperation(
        associateFirewallPolicyOperation(),
      ),
      /** Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. */
      associateSubnets: bindOperation(associateSubnetsOperation()),
      /** Attaches ProxyRuleGroup resources to a ProxyConfiguration */
      attachRuleGroupsToProxyConfiguration: bindOperation(
        attachRuleGroupsToProxyConfigurationOperation(),
      ),
      /** Creates a Network Firewall container association. The association monitors container lifecycle events in your Amazon ECS or Amazon EKS clusters and resolves running container addresses for use in firewall rules. */
      createContainerAssociation: bindOperation(
        createContainerAssociationOperation(),
      ),
      /** Creates an Network Firewall Firewall and accompanying FirewallStatus for a VPC. */
      createFirewall: bindOperation(createFirewallOperation()),
      /** Creates the firewall policy for the firewall according to the specifications. */
      createFirewallPolicy: bindOperation(createFirewallPolicyOperation()),
      /** Creates an Network Firewall Proxy */
      createProxy: bindOperation(createProxyOperation()),
      /** Creates an Network Firewall ProxyConfiguration */
      createProxyConfiguration: bindOperation(
        createProxyConfigurationOperation(),
      ),
      /** Creates an Network Firewall ProxyRuleGroup */
      createProxyRuleGroup: bindOperation(createProxyRuleGroupOperation()),
      /** Creates Network Firewall ProxyRule resources. */
      createProxyRules: bindOperation(createProxyRulesOperation()),
      /** Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. */
      createRuleGroup: bindOperation(createRuleGroupOperation()),
      /** Creates an Network Firewall TLS inspection configuration. Network Firewall uses TLS inspection configurations to decrypt your firewall's inbound and outbound SSL/TLS traffic. After decryption, Network Firewall inspects the traffic according to your firewall policy's stateful rules, and then re-encrypts it before sending it to its destination. You can enable inspection of your firewall's inbound traffic, outbound traffic, or both. To use TLS inspection with your firewall, you must first import or provision certificates using ACM, create a TLS inspection configuration, add that configuration to a new firewall policy, and then associate that policy with your firewall. */
      createTLSInspectionConfiguration: bindOperation(
        createTLSInspectionConfigurationOperation(),
      ),
      /** Creates a firewall endpoint for an Network Firewall firewall. This type of firewall endpoint is independent of the firewall endpoints that you specify in the Firewall itself, and you define it in addition to those endpoints after the firewall has been created. You can define a VPC endpoint association using a different VPC than the one you used in the firewall specifications. */
      createVpcEndpointAssociation: bindOperation(
        createVpcEndpointAssociationOperation(),
      ),
      /** Deletes a container association. The resource transitions to a DELETING state. Deletion is asynchronous - Network Firewall returns immediately while cleanup proceeds in the background. You can't delete a container association while a rule group references it. */
      deleteContainerAssociation: bindOperation(
        deleteContainerAssociationOperation(),
      ),
      /** Deletes the specified Firewall and its FirewallStatus. This operation requires the firewall's DeleteProtection flag to be FALSE. You can't revert this operation. */
      deleteFirewall: bindOperation(deleteFirewallOperation()),
      /** Deletes the specified FirewallPolicy. */
      deleteFirewallPolicy: bindOperation(deleteFirewallPolicyOperation()),
      /** Deletes a transit gateway attachment from a Network Firewall. Either the firewall owner or the transit gateway owner can delete the attachment. */
      deleteNetworkFirewallTransitGatewayAttachment: bindOperation(
        deleteNetworkFirewallTransitGatewayAttachmentOperation(),
      ),
      /** Deletes the specified Proxy. */
      deleteProxy: bindOperation(deleteProxyOperation()),
      /** Deletes the specified ProxyConfiguration. */
      deleteProxyConfiguration: bindOperation(
        deleteProxyConfigurationOperation(),
      ),
      /** Deletes the specified ProxyRuleGroup. */
      deleteProxyRuleGroup: bindOperation(deleteProxyRuleGroupOperation()),
      /** Deletes the specified ProxyRule(s). currently attached to a ProxyRuleGroup */
      deleteProxyRules: bindOperation(deleteProxyRulesOperation()),
      /** Deletes a resource policy that you created in a PutResourcePolicy request. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes the specified RuleGroup. */
      deleteRuleGroup: bindOperation(deleteRuleGroupOperation()),
      /** Deletes the specified TLSInspectionConfiguration. */
      deleteTLSInspectionConfiguration: bindOperation(
        deleteTLSInspectionConfigurationOperation(),
      ),
      /** Deletes the specified VpcEndpointAssociation. */
      deleteVpcEndpointAssociation: bindOperation(
        deleteVpcEndpointAssociationOperation(),
      ),
      /** Retrieves the configuration and status of a container association. */
      describeContainerAssociation: bindOperation(
        describeContainerAssociationOperation(),
      ),
      /** Returns the data objects for the specified firewall. */
      describeFirewall: bindOperation(describeFirewallOperation()),
      /** Returns the high-level information about a firewall, including the Availability Zones where the Firewall is currently in use. */
      describeFirewallMetadata: bindOperation(
        describeFirewallMetadataOperation(),
      ),
      /** Returns the data objects for the specified firewall policy. */
      describeFirewallPolicy: bindOperation(describeFirewallPolicyOperation()),
      /** Returns key information about a specific flow operation. */
      describeFlowOperation: bindOperation(describeFlowOperationOperation()),
      /** Returns the logging configuration for the specified firewall. */
      describeLoggingConfiguration: bindOperation(
        describeLoggingConfigurationOperation(),
      ),
      /** Returns the data objects for the specified proxy. */
      describeProxy: bindOperation(describeProxyOperation()),
      /** Returns the data objects for the specified proxy configuration. */
      describeProxyConfiguration: bindOperation(
        describeProxyConfigurationOperation(),
      ),
      /** Returns the data objects for the specified proxy configuration for the specified proxy rule group. */
      describeProxyRule: bindOperation(describeProxyRuleOperation()),
      /** Returns the data objects for the specified proxy rule group. */
      describeProxyRuleGroup: bindOperation(describeProxyRuleGroupOperation()),
      /** Retrieves a resource policy that you created in a PutResourcePolicy request. */
      describeResourcePolicy: bindOperation(describeResourcePolicyOperation()),
      /** Returns the data objects for the specified rule group. */
      describeRuleGroup: bindOperation(describeRuleGroupOperation()),
      /** High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling DescribeRuleGroup. */
      describeRuleGroupMetadata: bindOperation(
        describeRuleGroupMetadataOperation(),
      ),
      /** Returns detailed information for a stateful rule group. */
      describeRuleGroupSummary: bindOperation(
        describeRuleGroupSummaryOperation(),
      ),
      /** Returns the data objects for the specified TLS inspection configuration. */
      describeTLSInspectionConfiguration: bindOperation(
        describeTLSInspectionConfigurationOperation(),
      ),
      /** Returns the data object for the specified VPC endpoint association. */
      describeVpcEndpointAssociation: bindOperation(
        describeVpcEndpointAssociationOperation(),
      ),
      /** Detaches ProxyRuleGroup resources from a ProxyConfiguration */
      detachRuleGroupsFromProxyConfiguration: bindOperation(
        detachRuleGroupsFromProxyConfigurationOperation(),
      ),
      /** Removes the specified Availability Zone associations from a transit gateway-attached firewall. This removes the firewall endpoints from these Availability Zones and stops traffic filtering in those zones. Before removing an Availability Zone, ensure you've updated your transit gateway route tables to redirect traffic appropriately. */
      disassociateAvailabilityZones: bindOperation(
        disassociateAvailabilityZonesOperation(),
      ),
      /** Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. */
      disassociateSubnets: bindOperation(disassociateSubnetsOperation()),
      /** The results of a COMPLETED analysis report generated with StartAnalysisReport. This call returns one page. Use getAnalysisReportResultsPages to read subsequent pages. */
      getAnalysisReportResults: bindOperation(
        getAnalysisReportResultsOperationDefinition,
      ),
      /** Returns a list of all traffic analysis reports generated within the last 30 days. This call returns one page. Use listAnalysisReportsPages to read subsequent pages. */
      listAnalysisReports: bindOperation(
        listAnalysisReportsOperationDefinition,
      ),
      /** Lists the container associations in your account and Region. Use the NextToken parameter in subsequent requests to retrieve additional results. This call returns one page. Use listContainerAssociationsPages to read subsequent pages. */
      listContainerAssociations: bindOperation(
        listContainerAssociationsOperationDefinition,
      ),
      /** Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. This call returns one page. Use listFirewallPoliciesPages to read subsequent pages. */
      listFirewallPolicies: bindOperation(
        listFirewallPoliciesOperationDefinition,
      ),
      /** Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs. This call returns one page. Use listFirewallsPages to read subsequent pages. */
      listFirewalls: bindOperation(listFirewallsOperationDefinition),
      /** Returns the results of a specific flow operation. This call returns one page. Use listFlowOperationResultsPages to read subsequent pages. */
      listFlowOperationResults: bindOperation(
        listFlowOperationResultsOperationDefinition,
      ),
      /** Returns a list of all flow operations ran in a specific firewall. You can optionally narrow the request scope by specifying the operation type or Availability Zone associated with a firewall's flow operations. This call returns one page. Use listFlowOperationsPages to read subsequent pages. */
      listFlowOperations: bindOperation(listFlowOperationsOperationDefinition),
      /** Retrieves the metadata for the proxies that you have defined. Depending on your setting for max results and the number of proxies, a single call might not return the full list. This call returns one page. Use listProxiesPages to read subsequent pages. */
      listProxies: bindOperation(listProxiesOperationDefinition),
      /** Retrieves the metadata for the proxy configuration that you have defined. Depending on your setting for max results and the number of proxy configurations, a single call might not return the full list. This call returns one page. Use listProxyConfigurationsPages to read subsequent pages. */
      listProxyConfigurations: bindOperation(
        listProxyConfigurationsOperationDefinition,
      ),
      /** Retrieves the metadata for the proxy rule groups that you have defined. Depending on your setting for max results and the number of proxy rule groups, a single call might not return the full list. This call returns one page. Use listProxyRuleGroupsPages to read subsequent pages. */
      listProxyRuleGroups: bindOperation(
        listProxyRuleGroupsOperationDefinition,
      ),
      /** Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. This call returns one page. Use listRuleGroupsPages to read subsequent pages. */
      listRuleGroups: bindOperation(listRuleGroupsOperationDefinition),
      /** Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list. This call returns one page. Use listTLSInspectionConfigurationsPages to read subsequent pages. */
      listTLSInspectionConfigurations: bindOperation(
        listTLSInspectionConfigurationsOperationDefinition,
      ),
      /** Retrieves the tags associated with the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Retrieves the metadata for the VPC endpoint associations that you have defined. If you specify a fireawll, this returns only the endpoint associations for that firewall. This call returns one page. Use listVpcEndpointAssociationsPages to read subsequent pages. */
      listVpcEndpointAssociations: bindOperation(
        listVpcEndpointAssociationsOperationDefinition,
      ),
      /** Creates or updates an IAM policy for your rule group, firewall policy, or firewall. Use this to share these resources between accounts. This operation works in conjunction with the Amazon Web Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall. Success means AWS accepted the request. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Rejects a transit gateway attachment request for Network Firewall. When you reject the attachment request, Network Firewall cancels the creation of routing components between the transit gateway and firewall endpoints. */
      rejectNetworkFirewallTransitGatewayAttachment: bindOperation(
        rejectNetworkFirewallTransitGatewayAttachmentOperation(),
      ),
      /** Generates a traffic analysis report for the timeframe and traffic type you specify. */
      startAnalysisReport: bindOperation(startAnalysisReportOperation()),
      /** Begins capturing the flows in a firewall, according to the filters you define. Captures are similar, but not identical to snapshots. Capture operations provide visibility into flows that are not closed and are tracked by a firewall's flow table. Unlike snapshots, captures are a time-boxed view. */
      startFlowCapture: bindOperation(startFlowCaptureOperation()),
      /** Begins the flushing of traffic from the firewall, according to the filters you define. When the operation starts, impacted flows are temporarily marked as timed out before the Suricata engine prunes, or flushes, the flows from the firewall table. */
      startFlowFlush: bindOperation(startFlowFlushOperation()),
      /** Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies the AvailabilityZoneChangeProtection setting for a transit gateway-attached firewall. When enabled, this setting prevents accidental changes to the firewall's Availability Zone configuration. This helps protect against disrupting traffic flow in production environments. */
      updateAvailabilityZoneChangeProtection: bindOperation(
        updateAvailabilityZoneChangeProtectionOperation(),
      ),
      /** Updates the monitoring configurations and description of a container association. You can't change the container type after creation. Provide an update token to enable optimistic concurrency control. */
      updateContainerAssociation: bindOperation(
        updateContainerAssociationOperation(),
      ),
      /** Enables specific types of firewall analysis on a specific firewall you define. */
      updateFirewallAnalysisSettings: bindOperation(
        updateFirewallAnalysisSettingsOperation(),
      ),
      /** Modifies the flag, DeleteProtection, which indicates whether it is possible to delete the firewall. If the flag is set to TRUE, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. */
      updateFirewallDeleteProtection: bindOperation(
        updateFirewallDeleteProtectionOperation(),
      ),
      /** Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. */
      updateFirewallDescription: bindOperation(
        updateFirewallDescriptionOperation(),
      ),
      /** A complex type that contains settings for encryption of your firewall resources. */
      updateFirewallEncryptionConfiguration: bindOperation(
        updateFirewallEncryptionConfigurationOperation(),
      ),
      /** Updates the properties of the specified firewall policy. */
      updateFirewallPolicy: bindOperation(updateFirewallPolicyOperation()),
      /** Modifies the flag, ChangeProtection, which indicates whether it is possible to change the firewall. If the flag is set to TRUE, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use. */
      updateFirewallPolicyChangeProtection: bindOperation(
        updateFirewallPolicyChangeProtectionOperation(),
      ),
      /** Sets the logging configuration for the specified firewall. */
      updateLoggingConfiguration: bindOperation(
        updateLoggingConfigurationOperation(),
      ),
      /** Updates the properties of the specified proxy. */
      updateProxy: bindOperation(updateProxyOperation()),
      /** Updates the properties of the specified proxy configuration. */
      updateProxyConfiguration: bindOperation(
        updateProxyConfigurationOperation(),
      ),
      /** Updates the properties of the specified proxy rule. */
      updateProxyRule: bindOperation(updateProxyRuleOperation()),
      /** Updates proxy rule group priorities within a proxy configuration. */
      updateProxyRuleGroupPriorities: bindOperation(
        updateProxyRuleGroupPrioritiesOperation(),
      ),
      /** Updates proxy rule priorities within a proxy rule group. */
      updateProxyRulePriorities: bindOperation(
        updateProxyRulePrioritiesOperation(),
      ),
      /** Modifies the proxy listener configuration of a proxy mode firewall. Proxy mode firewalls are created with NoSourcePreservation set to TRUE. Use this operation to change the ports and protocols on which the firewall's proxy listens for traffic. */
      updateProxySettings: bindOperation(updateProxySettingsOperation()),
      /** Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. */
      updateRuleGroup: bindOperation(updateRuleGroupOperation()),
      /** The updateSubnetChangeProtection function calls AWS UpdateSubnetChangeProtection. */
      updateSubnetChangeProtection: bindOperation(
        updateSubnetChangeProtectionOperation(),
      ),
      /** Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by referencing it in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. */
      updateTLSInspectionConfiguration: bindOperation(
        updateTLSInspectionConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAnalysisReportResultsPages: bindOperationPages(
        getAnalysisReportResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnalysisReportsPages: bindOperationPages(
        listAnalysisReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContainerAssociationsPages: bindOperationPages(
        listContainerAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallPoliciesPages: bindOperationPages(
        listFirewallPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallsPages: bindOperationPages(listFirewallsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowOperationResultsPages: bindOperationPages(
        listFlowOperationResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowOperationsPages: bindOperationPages(
        listFlowOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProxiesPages: bindOperationPages(listProxiesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProxyConfigurationsPages: bindOperationPages(
        listProxyConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProxyRuleGroupsPages: bindOperationPages(
        listProxyRuleGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRuleGroupsPages: bindOperationPages(
        listRuleGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTLSInspectionConfigurationsPages: bindOperationPages(
        listTLSInspectionConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVpcEndpointAssociationsPages: bindOperationPages(
        listVpcEndpointAssociationsOperationDefinition,
      ),
    };
  },
);
