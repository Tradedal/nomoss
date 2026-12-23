import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptNetworkFirewallTransitGatewayAttachmentRequest,
  AcceptNetworkFirewallTransitGatewayAttachmentResponse,
  AssociateAvailabilityZonesRequest,
  AssociateAvailabilityZonesResponse,
  AssociateFirewallPolicyRequest,
  AssociateFirewallPolicyResponse,
  AssociateSubnetsRequest,
  AssociateSubnetsResponse,
  CreateContainerAssociationRequest,
  CreateContainerAssociationResponse,
  CreateFirewallPolicyRequest,
  CreateFirewallPolicyResponse,
  CreateFirewallPolicyV2Request,
  CreateFirewallPolicyV2Response,
  CreateFirewallRequest,
  CreateFirewallResponse,
  CreateRuleGroupRequest,
  CreateRuleGroupResponse,
  CreateTLSInspectionConfigurationRequest,
  CreateTLSInspectionConfigurationResponse,
  CreateVpcEndpointAssociationRequest,
  CreateVpcEndpointAssociationResponse,
  DeleteContainerAssociationRequest,
  DeleteContainerAssociationResponse,
  DeleteFirewallPolicyRequest,
  DeleteFirewallPolicyResponse,
  DeleteFirewallPolicyV2Request,
  DeleteFirewallPolicyV2Response,
  DeleteFirewallRequest,
  DeleteFirewallResponse,
  DeleteNetworkFirewallTransitGatewayAttachmentRequest,
  DeleteNetworkFirewallTransitGatewayAttachmentResponse,
  DeleteProxyRequest,
  DeleteProxyResponse,
  DeleteResourcePolicyRequest,
  DeleteRuleGroupRequest,
  DeleteRuleGroupResponse,
  DeleteTLSInspectionConfigurationRequest,
  DeleteTLSInspectionConfigurationResponse,
  DeleteVpcEndpointAssociationRequest,
  DeleteVpcEndpointAssociationResponse,
  DescribeContainerAssociationRequest,
  DescribeContainerAssociationResponse,
  DescribeFirewallMetadataRequest,
  DescribeFirewallMetadataResponse,
  DescribeFirewallPolicyRequest,
  DescribeFirewallPolicyResponse,
  DescribeFirewallPolicyV2Request,
  DescribeFirewallPolicyV2Response,
  DescribeFirewallRequest,
  DescribeFirewallResponse,
  DescribeFlowOperationRequest,
  DescribeFlowOperationResponse,
  DescribeLoggingConfigurationRequest,
  DescribeLoggingConfigurationResponse,
  DescribeProxyRequest,
  DescribeProxyResponse,
  DescribeResourcePolicyRequest,
  DescribeResourcePolicyResponse,
  DescribeRuleGroupMetadataRequest,
  DescribeRuleGroupMetadataResponse,
  DescribeRuleGroupRequest,
  DescribeRuleGroupResponse,
  DescribeRuleGroupSummaryRequest,
  DescribeRuleGroupSummaryResponse,
  DescribeTLSInspectionConfigurationRequest,
  DescribeTLSInspectionConfigurationResponse,
  DescribeVpcEndpointAssociationRequest,
  DescribeVpcEndpointAssociationResponse,
  DisassociateAvailabilityZonesRequest,
  DisassociateAvailabilityZonesResponse,
  DisassociateSubnetsRequest,
  DisassociateSubnetsResponse,
  GetAnalysisReportResultsRequest,
  GetAnalysisReportResultsResponse,
  InsufficientCapacityException,
  InternalServerError,
  InvalidOperationException,
  InvalidRequestException,
  InvalidResourcePolicyException,
  InvalidTokenException,
  LimitExceededException,
  ListAnalysisReportsRequest,
  ListAnalysisReportsResponse,
  ListContainerAssociationsRequest,
  ListContainerAssociationsResponse,
  ListContextStoresRequest,
  ListContextStoresResponse,
  ListFirewallPoliciesRequest,
  ListFirewallPoliciesResponse,
  ListFirewallPoliciesV2Request,
  ListFirewallPoliciesV2Response,
  ListFirewallsRequest,
  ListFirewallsResponse,
  ListFlowOperationResultsRequest,
  ListFlowOperationResultsResponse,
  ListFlowOperationsRequest,
  ListFlowOperationsResponse,
  ListResourcesInContextStoreRequest,
  ListResourcesInContextStoreResponse,
  ListRuleGroupsRequest,
  ListRuleGroupsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTLSInspectionConfigurationsRequest,
  ListTLSInspectionConfigurationsResponse,
  ListVpcEndpointAssociationsRequest,
  ListVpcEndpointAssociationsResponse,
  LogDestinationPermissionException,
  PutResourcePolicyRequest,
  RejectNetworkFirewallTransitGatewayAttachmentRequest,
  RejectNetworkFirewallTransitGatewayAttachmentResponse,
  ResourceNotFoundException,
  ResourceOwnerCheckException,
  StartAnalysisReportRequest,
  StartAnalysisReportResponse,
  StartFlowCaptureRequest,
  StartFlowCaptureResponse,
  StartFlowFlushRequest,
  StartFlowFlushResponse,
  TagResourceRequest,
  ThrottlingException,
  UnsupportedOperationException,
  UntagResourceRequest,
  UpdateAvailabilityZoneChangeProtectionRequest,
  UpdateAvailabilityZoneChangeProtectionResponse,
  UpdateContainerAssociationRequest,
  UpdateContainerAssociationResponse,
  UpdateFirewallAnalysisSettingsRequest,
  UpdateFirewallAnalysisSettingsResponse,
  UpdateFirewallDeleteProtectionRequest,
  UpdateFirewallDeleteProtectionResponse,
  UpdateFirewallDescriptionRequest,
  UpdateFirewallDescriptionResponse,
  UpdateFirewallEncryptionConfigurationRequest,
  UpdateFirewallEncryptionConfigurationResponse,
  UpdateFirewallPolicyChangeProtectionRequest,
  UpdateFirewallPolicyChangeProtectionResponse,
  UpdateFirewallPolicyRequest,
  UpdateFirewallPolicyResponse,
  UpdateFirewallPolicyV2Request,
  UpdateFirewallPolicyV2Response,
  UpdateLoggingConfigurationRequest,
  UpdateLoggingConfigurationResponse,
  UpdateProxySettingsRequest,
  UpdateProxySettingsResponse,
  UpdateRuleGroupRequest,
  UpdateRuleGroupResponse,
  UpdateSubnetChangeProtectionRequest,
  UpdateSubnetChangeProtectionResponse,
  UpdateTLSInspectionConfigurationRequest,
  UpdateTLSInspectionConfigurationResponse,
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
  schema: InvalidRequestException,
};

const networkFirewallErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const networkFirewallErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const networkFirewallErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const networkFirewallErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: InvalidOperationException,
};

const networkFirewallErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: null,
  schema: InvalidTokenException,
};

const networkFirewallErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: null,
  schema: InsufficientCapacityException,
};

const networkFirewallErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const networkFirewallErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: UnsupportedOperationException,
};

const networkFirewallErrorInvalidResourcePolicyException = {
  name: "InvalidResourcePolicyException",
  retryable: null,
  schema: InvalidResourcePolicyException,
};

const networkFirewallErrorResourceOwnerCheckException = {
  name: "ResourceOwnerCheckException",
  retryable: null,
  schema: ResourceOwnerCheckException,
};

const networkFirewallErrorLogDestinationPermissionException = {
  name: "LogDestinationPermissionException",
  retryable: null,
  schema: LogDestinationPermissionException,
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
      payload: AcceptNetworkFirewallTransitGatewayAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptNetworkFirewallTransitGatewayAttachmentRequest,
    output: AcceptNetworkFirewallTransitGatewayAttachmentResponse,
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
      payload: AssociateAvailabilityZonesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateAvailabilityZonesRequest,
    output: AssociateAvailabilityZonesResponse,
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
      payload: AssociateFirewallPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateFirewallPolicyRequest,
    output: AssociateFirewallPolicyResponse,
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
      payload: AssociateSubnetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateSubnetsRequest,
    output: AssociateSubnetsResponse,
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
      payload: CreateContainerAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateContainerAssociationRequest,
    output: CreateContainerAssociationResponse,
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
      payload: CreateFirewallRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateFirewallRequest,
    output: CreateFirewallResponse,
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
      payload: CreateFirewallPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateFirewallPolicyRequest,
    output: CreateFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const createFirewallPolicyV2Operation = () =>
  ({
    name: "CreateFirewallPolicyV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.CreateFirewallPolicyV2",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateFirewallPolicyV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateFirewallPolicyV2Request,
    output: CreateFirewallPolicyV2Response,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorLimitExceededException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInsufficientCapacityException,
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
      payload: CreateRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRuleGroupRequest,
    output: CreateRuleGroupResponse,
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
      payload: CreateTLSInspectionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateTLSInspectionConfigurationRequest,
    output: CreateTLSInspectionConfigurationResponse,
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
      payload: CreateVpcEndpointAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateVpcEndpointAssociationRequest,
    output: CreateVpcEndpointAssociationResponse,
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
      payload: DeleteContainerAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteContainerAssociationRequest,
    output: DeleteContainerAssociationResponse,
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
      payload: DeleteFirewallRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteFirewallRequest,
    output: DeleteFirewallResponse,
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
      payload: DeleteFirewallPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteFirewallPolicyRequest,
    output: DeleteFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const deleteFirewallPolicyV2Operation = () =>
  ({
    name: "DeleteFirewallPolicyV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DeleteFirewallPolicyV2",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteFirewallPolicyV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteFirewallPolicyV2Request,
    output: DeleteFirewallPolicyV2Response,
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
      payload: DeleteNetworkFirewallTransitGatewayAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteNetworkFirewallTransitGatewayAttachmentRequest,
    output: DeleteNetworkFirewallTransitGatewayAttachmentResponse,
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
      payload: DeleteProxyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteProxyRequest,
    output: DeleteProxyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorUnsupportedOperationException,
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
      payload: DeleteResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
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
      payload: DeleteRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRuleGroupRequest,
    output: DeleteRuleGroupResponse,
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
      payload: DeleteTLSInspectionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteTLSInspectionConfigurationRequest,
    output: DeleteTLSInspectionConfigurationResponse,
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
      payload: DeleteVpcEndpointAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteVpcEndpointAssociationRequest,
    output: DeleteVpcEndpointAssociationResponse,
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
      payload: DescribeContainerAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeContainerAssociationRequest,
    output: DescribeContainerAssociationResponse,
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
      payload: DescribeFirewallRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFirewallRequest,
    output: DescribeFirewallResponse,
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
      payload: DescribeFirewallMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFirewallMetadataRequest,
    output: DescribeFirewallMetadataResponse,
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
      payload: DescribeFirewallPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFirewallPolicyRequest,
    output: DescribeFirewallPolicyResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const describeFirewallPolicyV2Operation = () =>
  ({
    name: "DescribeFirewallPolicyV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.DescribeFirewallPolicyV2",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DescribeFirewallPolicyV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFirewallPolicyV2Request,
    output: DescribeFirewallPolicyV2Response,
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
      payload: DescribeFlowOperationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFlowOperationRequest,
    output: DescribeFlowOperationResponse,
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
      payload: DescribeLoggingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeLoggingConfigurationRequest,
    output: DescribeLoggingConfigurationResponse,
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
      payload: DescribeProxyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeProxyRequest,
    output: DescribeProxyResponse,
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
      payload: DescribeResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeResourcePolicyRequest,
    output: DescribeResourcePolicyResponse,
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
      payload: DescribeRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRuleGroupRequest,
    output: DescribeRuleGroupResponse,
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
      payload: DescribeRuleGroupMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRuleGroupMetadataRequest,
    output: DescribeRuleGroupMetadataResponse,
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
      payload: DescribeRuleGroupSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRuleGroupSummaryRequest,
    output: DescribeRuleGroupSummaryResponse,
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
      payload: DescribeTLSInspectionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeTLSInspectionConfigurationRequest,
    output: DescribeTLSInspectionConfigurationResponse,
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
      payload: DescribeVpcEndpointAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeVpcEndpointAssociationRequest,
    output: DescribeVpcEndpointAssociationResponse,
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
      payload: DisassociateAvailabilityZonesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateAvailabilityZonesRequest,
    output: DisassociateAvailabilityZonesResponse,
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
      payload: DisassociateSubnetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateSubnetsRequest,
    output: DisassociateSubnetsResponse,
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
      payload: GetAnalysisReportResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAnalysisReportResultsRequest,
    output: GetAnalysisReportResultsResponse,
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
      payload: ListAnalysisReportsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAnalysisReportsRequest,
    output: ListAnalysisReportsResponse,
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
      payload: ListContainerAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContainerAssociationsRequest,
    output: ListContainerAssociationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listContextStoresOperation = () =>
  ({
    name: "ListContextStores",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListContextStores",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListContextStoresRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContextStoresRequest,
    output: ListContextStoresResponse,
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
      payload: ListFirewallPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFirewallPoliciesRequest,
    output: ListFirewallPoliciesResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listFirewallPoliciesV2Operation = () =>
  ({
    name: "ListFirewallPoliciesV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListFirewallPoliciesV2",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallPoliciesV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFirewallPoliciesV2Request,
    output: ListFirewallPoliciesV2Response,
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
      payload: ListFirewallsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFirewallsRequest,
    output: ListFirewallsResponse,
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
      payload: ListFlowOperationResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFlowOperationResultsRequest,
    output: ListFlowOperationResultsResponse,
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
      payload: ListFlowOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFlowOperationsRequest,
    output: ListFlowOperationsResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const listResourcesInContextStoreOperation = () =>
  ({
    name: "ListResourcesInContextStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.ListResourcesInContextStore",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourcesInContextStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListResourcesInContextStoreRequest,
    output: ListResourcesInContextStoreResponse,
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
      payload: ListRuleGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRuleGroupsRequest,
    output: ListRuleGroupsResponse,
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
      payload: ListTLSInspectionConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTLSInspectionConfigurationsRequest,
    output: ListTLSInspectionConfigurationsResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListVpcEndpointAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListVpcEndpointAssociationsRequest,
    output: ListVpcEndpointAssociationsResponse,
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
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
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
      payload: RejectNetworkFirewallTransitGatewayAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectNetworkFirewallTransitGatewayAttachmentRequest,
    output: RejectNetworkFirewallTransitGatewayAttachmentResponse,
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
      payload: StartAnalysisReportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartAnalysisReportRequest,
    output: StartAnalysisReportResponse,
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
      payload: StartFlowCaptureRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartFlowCaptureRequest,
    output: StartFlowCaptureResponse,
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
      payload: StartFlowFlushRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartFlowFlushRequest,
    output: StartFlowFlushResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAvailabilityZoneChangeProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateAvailabilityZoneChangeProtectionRequest,
    output: UpdateAvailabilityZoneChangeProtectionResponse,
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
      payload: UpdateContainerAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateContainerAssociationRequest,
    output: UpdateContainerAssociationResponse,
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
      payload: UpdateFirewallAnalysisSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallAnalysisSettingsRequest,
    output: UpdateFirewallAnalysisSettingsResponse,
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
      payload: UpdateFirewallDeleteProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallDeleteProtectionRequest,
    output: UpdateFirewallDeleteProtectionResponse,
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
      payload: UpdateFirewallDescriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallDescriptionRequest,
    output: UpdateFirewallDescriptionResponse,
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
      payload: UpdateFirewallEncryptionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallEncryptionConfigurationRequest,
    output: UpdateFirewallEncryptionConfigurationResponse,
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
      payload: UpdateFirewallPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallPolicyRequest,
    output: UpdateFirewallPolicyResponse,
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
      payload: UpdateFirewallPolicyChangeProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallPolicyChangeProtectionRequest,
    output: UpdateFirewallPolicyChangeProtectionResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
      networkFirewallErrorResourceOwnerCheckException,
      networkFirewallErrorThrottlingException,
      networkFirewallErrorInternalServerError,
    ],
  }) as const;

const updateFirewallPolicyV2Operation = () =>
  ({
    name: "UpdateFirewallPolicyV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "NetworkFirewall_20201112.UpdateFirewallPolicyV2",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateFirewallPolicyV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFirewallPolicyV2Request,
    output: UpdateFirewallPolicyV2Response,
    errors: [
      networkFirewallErrorInvalidOperationException,
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorResourceNotFoundException,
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
      payload: UpdateLoggingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateLoggingConfigurationRequest,
    output: UpdateLoggingConfigurationResponse,
    errors: [
      networkFirewallErrorInvalidRequestException,
      networkFirewallErrorInvalidTokenException,
      networkFirewallErrorLogDestinationPermissionException,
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
      payload: UpdateProxySettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateProxySettingsRequest,
    output: UpdateProxySettingsResponse,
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
      payload: UpdateRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateRuleGroupRequest,
    output: UpdateRuleGroupResponse,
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
      payload: UpdateSubnetChangeProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateSubnetChangeProtectionRequest,
    output: UpdateSubnetChangeProtectionResponse,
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
      payload: UpdateTLSInspectionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateTLSInspectionConfigurationRequest,
    output: UpdateTLSInspectionConfigurationResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      acceptNetworkFirewallTransitGatewayAttachmentOperation(),
    ),
  );

/** Associates the specified Availability Zones with a transit gateway-attached firewall. For each Availability Zone, Network Firewall creates a firewall endpoint to process traffic. You can specify one or more Availability Zones where you want to deploy the firewall. */
export const makeAssociateAvailabilityZones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      associateAvailabilityZonesOperation(),
    ),
  );

/** Associates a FirewallPolicy to a Firewall. */
export const makeAssociateFirewallPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      associateFirewallPolicyOperation(),
    ),
  );

/** Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. */
export const makeAssociateSubnets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(associateSubnetsOperation()),
  );

/** Creates a Network Firewall container association. The association monitors container lifecycle events in your Amazon ECS or Amazon EKS clusters and resolves running container addresses for use in firewall rules. */
export const makeCreateContainerAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createContainerAssociationOperation(),
    ),
  );

/** Creates an Network Firewall Firewall and accompanying FirewallStatus for a VPC. */
export const makeCreateFirewall = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createFirewallOperation()),
  );

/** Creates the firewall policy for the firewall according to the specifications. */
export const makeCreateFirewallPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createFirewallPolicyOperation()),
  );

/** Creates a Next Generation policy according to the specifications. */
export const makeCreateFirewallPolicyV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createFirewallPolicyV2Operation(),
    ),
  );

/** Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. */
export const makeCreateRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(createRuleGroupOperation()),
  );

/** Creates an Network Firewall TLS inspection configuration. Network Firewall uses TLS inspection configurations to decrypt your firewall's inbound and outbound SSL/TLS traffic. After decryption, Network Firewall inspects the traffic according to your firewall policy's stateful rules, and then re-encrypts it before sending it to its destination. You can enable inspection of your firewall's inbound traffic, outbound traffic, or both. To use TLS inspection with your firewall, you must first import or provision certificates using ACM, create a TLS inspection configuration, add that configuration to a new firewall policy, and then associate that policy with your firewall. */
export const makeCreateTLSInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createTLSInspectionConfigurationOperation(),
    ),
  );

/** Creates a firewall endpoint for an Network Firewall firewall. This type of firewall endpoint is independent of the firewall endpoints that you specify in the Firewall itself, and you define it in addition to those endpoints after the firewall has been created. You can define a VPC endpoint association using a different VPC than the one you used in the firewall specifications. */
export const makeCreateVpcEndpointAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      createVpcEndpointAssociationOperation(),
    ),
  );

/** Deletes a container association. The resource transitions to a DELETING state. Deletion is asynchronous - Network Firewall returns immediately while cleanup proceeds in the background. You can't delete a container association while a rule group references it. */
export const makeDeleteContainerAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteContainerAssociationOperation(),
    ),
  );

/** Deletes the specified Firewall and its FirewallStatus. This operation requires the firewall's DeleteProtection flag to be FALSE. You can't revert this operation. */
export const makeDeleteFirewall = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteFirewallOperation()),
  );

/** Deletes the specified FirewallPolicy. */
export const makeDeleteFirewallPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteFirewallPolicyOperation()),
  );

/** Deletes the specified FirewallPolicyV2. */
export const makeDeleteFirewallPolicyV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteFirewallPolicyV2Operation(),
    ),
  );

/** Deletes a transit gateway attachment from a Network Firewall. Either the firewall owner or the transit gateway owner can delete the attachment. */
export const makeDeleteNetworkFirewallTransitGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteNetworkFirewallTransitGatewayAttachmentOperation(),
    ),
  );

/** Deletes the specified proxy. */
export const makeDeleteProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteProxyOperation()),
  );

/** Deletes a resource policy that you created in a PutResourcePolicy request. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteResourcePolicyOperation()),
  );

/** Deletes the specified RuleGroup. */
export const makeDeleteRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(deleteRuleGroupOperation()),
  );

/** Deletes the specified TLSInspectionConfiguration. */
export const makeDeleteTLSInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteTLSInspectionConfigurationOperation(),
    ),
  );

/** Deletes the specified VpcEndpointAssociation. */
export const makeDeleteVpcEndpointAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      deleteVpcEndpointAssociationOperation(),
    ),
  );

/** Retrieves the configuration and status of a container association. */
export const makeDescribeContainerAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeContainerAssociationOperation(),
    ),
  );

/** Returns the data objects for the specified firewall. */
export const makeDescribeFirewall = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeFirewallOperation()),
  );

/** Returns the high-level information about a firewall, including the Availability Zones where the Firewall is currently in use. */
export const makeDescribeFirewallMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeFirewallMetadataOperation(),
    ),
  );

/** Returns the data objects for the specified firewall policy. */
export const makeDescribeFirewallPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeFirewallPolicyOperation(),
    ),
  );

/** Returns the data objects for the specified Next Generation policy. */
export const makeDescribeFirewallPolicyV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeFirewallPolicyV2Operation(),
    ),
  );

/** Returns key information about a specific flow operation. */
export const makeDescribeFlowOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeFlowOperationOperation()),
  );

/** Returns the logging configuration for the specified firewall. */
export const makeDescribeLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeLoggingConfigurationOperation(),
    ),
  );

/** Returns the data objects for the specified proxy. */
export const makeDescribeProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeProxyOperation()),
  );

/** Retrieves a resource policy that you created in a PutResourcePolicy request. */
export const makeDescribeResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeResourcePolicyOperation(),
    ),
  );

/** Returns the data objects for the specified rule group. */
export const makeDescribeRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(describeRuleGroupOperation()),
  );

/** High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling DescribeRuleGroup. */
export const makeDescribeRuleGroupMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeRuleGroupMetadataOperation(),
    ),
  );

/** Returns detailed information for a stateful rule group. */
export const makeDescribeRuleGroupSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeRuleGroupSummaryOperation(),
    ),
  );

/** Returns the data objects for the specified TLS inspection configuration. */
export const makeDescribeTLSInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeTLSInspectionConfigurationOperation(),
    ),
  );

/** Returns the data object for the specified VPC endpoint association. */
export const makeDescribeVpcEndpointAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      describeVpcEndpointAssociationOperation(),
    ),
  );

/** Removes the specified Availability Zone associations from a transit gateway-attached firewall. This removes the firewall endpoints from these Availability Zones and stops traffic filtering in those zones. Before removing an Availability Zone, ensure you've updated your transit gateway route tables to redirect traffic appropriately. */
export const makeDisassociateAvailabilityZones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      disassociateAvailabilityZonesOperation(),
    ),
  );

/** Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. */
export const makeDisassociateSubnets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(disassociateSubnetsOperation()),
  );

/** The results of a COMPLETED analysis report generated with StartAnalysisReport. This call returns one page. Use getAnalysisReportResultsPages to read subsequent pages. */
export const makeGetAnalysisReportResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      getAnalysisReportResultsOperation(),
    ),
  );

/** Returns a list of all traffic analysis reports generated within the last 30 days. This call returns one page. Use listAnalysisReportsPages to read subsequent pages. */
export const makeListAnalysisReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listAnalysisReportsOperation()),
  );

/** Lists the container associations in your account and Region. Use the NextToken parameter in subsequent requests to retrieve additional results. This call returns one page. Use listContainerAssociationsPages to read subsequent pages. */
export const makeListContainerAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listContainerAssociationsOperation(),
    ),
  );

/** Lists the active context stores that are associated with your firewalls. A context store records network resources that can be used to evaluate context-aware rules. You can list the following resource types: VPCs, subnets, security groups, and transit gateway attachments. This call returns one page. Use listContextStoresPages to read subsequent pages. */
export const makeListContextStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listContextStoresOperation()),
  );

/** Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. This call returns one page. Use listFirewallPoliciesPages to read subsequent pages. */
export const makeListFirewallPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listFirewallPoliciesOperation()),
  );

/** Retrieves the metadata for the Next Generation policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. This call returns one page. Use listFirewallPoliciesV2Pages to read subsequent pages. */
export const makeListFirewallPoliciesV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listFirewallPoliciesV2Operation(),
    ),
  );

/** Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs. This call returns one page. Use listFirewallsPages to read subsequent pages. */
export const makeListFirewalls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listFirewallsOperation()),
  );

/** Returns the results of a specific flow operation. This call returns one page. Use listFlowOperationResultsPages to read subsequent pages. */
export const makeListFlowOperationResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listFlowOperationResultsOperation(),
    ),
  );

/** Returns a list of all flow operations ran in a specific firewall. You can optionally narrow the request scope by specifying the operation type or Availability Zone associated with a firewall's flow operations. This call returns one page. Use listFlowOperationsPages to read subsequent pages. */
export const makeListFlowOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listFlowOperationsOperation()),
  );

/** Lists the resources that a context store records. The context store must be associated with a transit gateway that your firewall is attached to. You can filter the results by Region, resource type, or both. This call returns one page. Use listResourcesInContextStorePages to read subsequent pages. */
export const makeListResourcesInContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listResourcesInContextStoreOperation(),
    ),
  );

/** Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. This call returns one page. Use listRuleGroupsPages to read subsequent pages. */
export const makeListRuleGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listRuleGroupsOperation()),
  );

/** Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list. This call returns one page. Use listTLSInspectionConfigurationsPages to read subsequent pages. */
export const makeListTLSInspectionConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listTLSInspectionConfigurationsOperation(),
    ),
  );

/** Retrieves the tags associated with the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(listTagsForResourceOperation()),
  );

/** Retrieves the metadata for the VPC endpoint associations that you have defined. If you specify a fireawll, this returns only the endpoint associations for that firewall. This call returns one page. Use listVpcEndpointAssociationsPages to read subsequent pages. */
export const makeListVpcEndpointAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      listVpcEndpointAssociationsOperation(),
    ),
  );

/** Creates or updates an IAM policy for your rule group, firewall policy, or firewall. Use this to share these resources between accounts. This operation works in conjunction with the Amazon Web Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(putResourcePolicyOperation()),
  );

/** Rejects a transit gateway attachment request for Network Firewall. When you reject the attachment request, Network Firewall cancels the creation of routing components between the transit gateway and firewall endpoints. */
export const makeRejectNetworkFirewallTransitGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      rejectNetworkFirewallTransitGatewayAttachmentOperation(),
    ),
  );

/** Generates a traffic analysis report for the timeframe and traffic type you specify. */
export const makeStartAnalysisReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(startAnalysisReportOperation()),
  );

/** Begins capturing the flows in a firewall, according to the filters you define. Captures are similar, but not identical to snapshots. Capture operations provide visibility into flows that are not closed and are tracked by a firewall's flow table. Unlike snapshots, captures are a time-boxed view. */
export const makeStartFlowCapture = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(startFlowCaptureOperation()),
  );

/** Begins the flushing of traffic from the firewall, according to the filters you define. When the operation starts, impacted flows are temporarily marked as timed out before the Suricata engine prunes, or flushes, the flows from the firewall table. */
export const makeStartFlowFlush = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(startFlowFlushOperation()),
  );

/** Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(tagResourceOperation()),
  );

/** Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(untagResourceOperation()),
  );

/** Modifies the AvailabilityZoneChangeProtection setting for a transit gateway-attached firewall. When enabled, this setting prevents accidental changes to the firewall's Availability Zone configuration. This helps protect against disrupting traffic flow in production environments. */
export const makeUpdateAvailabilityZoneChangeProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateAvailabilityZoneChangeProtectionOperation(),
    ),
  );

/** Updates the monitoring configurations and description of a container association. You can't change the container type after creation. Provide an update token to enable optimistic concurrency control. */
export const makeUpdateContainerAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateContainerAssociationOperation(),
    ),
  );

/** Enables specific types of firewall analysis on a specific firewall you define. */
export const makeUpdateFirewallAnalysisSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallAnalysisSettingsOperation(),
    ),
  );

/** Modifies the flag, DeleteProtection, which indicates whether it is possible to delete the firewall. If the flag is set to TRUE, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. */
export const makeUpdateFirewallDeleteProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallDeleteProtectionOperation(),
    ),
  );

/** Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. */
export const makeUpdateFirewallDescription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallDescriptionOperation(),
    ),
  );

/** A complex type that contains settings for encryption of your firewall resources. */
export const makeUpdateFirewallEncryptionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallEncryptionConfigurationOperation(),
    ),
  );

/** Updates the properties of the specified firewall policy. */
export const makeUpdateFirewallPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateFirewallPolicyOperation()),
  );

/** Modifies the flag, ChangeProtection, which indicates whether it is possible to change the firewall. If the flag is set to TRUE, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use. */
export const makeUpdateFirewallPolicyChangeProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallPolicyChangeProtectionOperation(),
    ),
  );

/** Updates the properties of the specified Next Generation policy. */
export const makeUpdateFirewallPolicyV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateFirewallPolicyV2Operation(),
    ),
  );

/** Sets the logging configuration for the specified firewall. */
export const makeUpdateLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateLoggingConfigurationOperation(),
    ),
  );

/** Modifies the proxy settings of a proxy mode firewall. Use this operation to change the ports and protocols on which the firewall's proxy listens for traffic. The new listeners take effect without recreating the firewall. */
export const makeUpdateProxySettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateProxySettingsOperation()),
  );

/** Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. */
export const makeUpdateRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(updateRuleGroupOperation()),
  );

/** The updateSubnetChangeProtection function calls AWS UpdateSubnetChangeProtection. */
export const makeUpdateSubnetChangeProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateSubnetChangeProtectionOperation(),
    ),
  );

/** Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by referencing it in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. */
export const makeUpdateTLSInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFirewallService)(
      updateTLSInspectionConfigurationOperation(),
    ),
  );

/** The makeNetworkFirewallClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkFirewallClient = /* @__PURE__ */ map(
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
    const listContextStoresOperationDefinition = listContextStoresOperation();
    const listFirewallPoliciesOperationDefinition =
      listFirewallPoliciesOperation();
    const listFirewallPoliciesV2OperationDefinition =
      listFirewallPoliciesV2Operation();
    const listFirewallsOperationDefinition = listFirewallsOperation();
    const listFlowOperationResultsOperationDefinition =
      listFlowOperationResultsOperation();
    const listFlowOperationsOperationDefinition = listFlowOperationsOperation();
    const listResourcesInContextStoreOperationDefinition =
      listResourcesInContextStoreOperation();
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
      /** Creates a Network Firewall container association. The association monitors container lifecycle events in your Amazon ECS or Amazon EKS clusters and resolves running container addresses for use in firewall rules. */
      createContainerAssociation: bindOperation(
        createContainerAssociationOperation(),
      ),
      /** Creates an Network Firewall Firewall and accompanying FirewallStatus for a VPC. */
      createFirewall: bindOperation(createFirewallOperation()),
      /** Creates the firewall policy for the firewall according to the specifications. */
      createFirewallPolicy: bindOperation(createFirewallPolicyOperation()),
      /** Creates a Next Generation policy according to the specifications. */
      createFirewallPolicyV2: bindOperation(createFirewallPolicyV2Operation()),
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
      /** Deletes the specified FirewallPolicyV2. */
      deleteFirewallPolicyV2: bindOperation(deleteFirewallPolicyV2Operation()),
      /** Deletes a transit gateway attachment from a Network Firewall. Either the firewall owner or the transit gateway owner can delete the attachment. */
      deleteNetworkFirewallTransitGatewayAttachment: bindOperation(
        deleteNetworkFirewallTransitGatewayAttachmentOperation(),
      ),
      /** Deletes the specified proxy. */
      deleteProxy: bindOperation(deleteProxyOperation()),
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
      /** Returns the data objects for the specified Next Generation policy. */
      describeFirewallPolicyV2: bindOperation(
        describeFirewallPolicyV2Operation(),
      ),
      /** Returns key information about a specific flow operation. */
      describeFlowOperation: bindOperation(describeFlowOperationOperation()),
      /** Returns the logging configuration for the specified firewall. */
      describeLoggingConfiguration: bindOperation(
        describeLoggingConfigurationOperation(),
      ),
      /** Returns the data objects for the specified proxy. */
      describeProxy: bindOperation(describeProxyOperation()),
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
      /** Lists the active context stores that are associated with your firewalls. A context store records network resources that can be used to evaluate context-aware rules. You can list the following resource types: VPCs, subnets, security groups, and transit gateway attachments. This call returns one page. Use listContextStoresPages to read subsequent pages. */
      listContextStores: bindOperation(listContextStoresOperationDefinition),
      /** Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. This call returns one page. Use listFirewallPoliciesPages to read subsequent pages. */
      listFirewallPolicies: bindOperation(
        listFirewallPoliciesOperationDefinition,
      ),
      /** Retrieves the metadata for the Next Generation policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. This call returns one page. Use listFirewallPoliciesV2Pages to read subsequent pages. */
      listFirewallPoliciesV2: bindOperation(
        listFirewallPoliciesV2OperationDefinition,
      ),
      /** Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs. This call returns one page. Use listFirewallsPages to read subsequent pages. */
      listFirewalls: bindOperation(listFirewallsOperationDefinition),
      /** Returns the results of a specific flow operation. This call returns one page. Use listFlowOperationResultsPages to read subsequent pages. */
      listFlowOperationResults: bindOperation(
        listFlowOperationResultsOperationDefinition,
      ),
      /** Returns a list of all flow operations ran in a specific firewall. You can optionally narrow the request scope by specifying the operation type or Availability Zone associated with a firewall's flow operations. This call returns one page. Use listFlowOperationsPages to read subsequent pages. */
      listFlowOperations: bindOperation(listFlowOperationsOperationDefinition),
      /** Lists the resources that a context store records. The context store must be associated with a transit gateway that your firewall is attached to. You can filter the results by Region, resource type, or both. This call returns one page. Use listResourcesInContextStorePages to read subsequent pages. */
      listResourcesInContextStore: bindOperation(
        listResourcesInContextStoreOperationDefinition,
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
      /** Updates the properties of the specified Next Generation policy. */
      updateFirewallPolicyV2: bindOperation(updateFirewallPolicyV2Operation()),
      /** Sets the logging configuration for the specified firewall. */
      updateLoggingConfiguration: bindOperation(
        updateLoggingConfigurationOperation(),
      ),
      /** Modifies the proxy settings of a proxy mode firewall. Use this operation to change the ports and protocols on which the firewall's proxy listens for traffic. The new listeners take effect without recreating the firewall. */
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
      listContextStoresPages: bindOperationPages(
        listContextStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallPoliciesPages: bindOperationPages(
        listFirewallPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallPoliciesV2Pages: bindOperationPages(
        listFirewallPoliciesV2OperationDefinition,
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
      listResourcesInContextStorePages: bindOperationPages(
        listResourcesInContextStoreOperationDefinition,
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
