import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

export const ec2Service: AwsServiceDefinition = {
  service: "com.amazonaws.ec2#AmazonEC2",
  version: "2016-11-15",
  protocol: "ec2Query",
  signingName: "ec2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ec2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ec2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://ec2.amazonaws.com/doc/2016-11-15",
};

const acceptAddressTransferOperation = () =>
  queryOperation({
    name: "AcceptAddressTransfer",
    input: Schemas.AcceptAddressTransferRequest,
    output: Schemas.AcceptAddressTransferResult,
    errors: [],
  } as const);

const acceptCapacityReservationBillingOwnershipOperation = () =>
  queryOperation({
    name: "AcceptCapacityReservationBillingOwnership",
    input: Schemas.AcceptCapacityReservationBillingOwnershipRequest,
    output: Schemas.AcceptCapacityReservationBillingOwnershipResult,
    errors: [],
  } as const);

const acceptReservedInstancesExchangeQuoteOperation = () =>
  queryOperation({
    name: "AcceptReservedInstancesExchangeQuote",
    input: Schemas.AcceptReservedInstancesExchangeQuoteRequest,
    output: Schemas.AcceptReservedInstancesExchangeQuoteResult,
    errors: [],
  } as const);

const acceptTransitGatewayClientVpnAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayClientVpnAttachment",
    input: Schemas.AcceptTransitGatewayClientVpnAttachmentRequest,
    output: Schemas.AcceptTransitGatewayClientVpnAttachmentResult,
    errors: [],
  } as const);

const acceptTransitGatewayMulticastDomainAssociationsOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayMulticastDomainAssociations",
    input: Schemas.AcceptTransitGatewayMulticastDomainAssociationsRequest,
    output: Schemas.AcceptTransitGatewayMulticastDomainAssociationsResult,
    errors: [],
  } as const);

const acceptTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayPeeringAttachment",
    input: Schemas.AcceptTransitGatewayPeeringAttachmentRequest,
    output: Schemas.AcceptTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const acceptTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayVpcAttachment",
    input: Schemas.AcceptTransitGatewayVpcAttachmentRequest,
    output: Schemas.AcceptTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const acceptVpcEndpointConnectionsOperation = () =>
  queryOperation({
    name: "AcceptVpcEndpointConnections",
    input: Schemas.AcceptVpcEndpointConnectionsRequest,
    output: Schemas.AcceptVpcEndpointConnectionsResult,
    errors: [],
  } as const);

const acceptVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "AcceptVpcPeeringConnection",
    input: Schemas.AcceptVpcPeeringConnectionRequest,
    output: Schemas.AcceptVpcPeeringConnectionResult,
    errors: [],
  } as const);

const advertiseByoipCidrOperation = () =>
  queryOperation({
    name: "AdvertiseByoipCidr",
    input: Schemas.AdvertiseByoipCidrRequest,
    output: Schemas.AdvertiseByoipCidrResult,
    errors: [],
  } as const);

const allocateAddressOperation = () =>
  queryOperation({
    name: "AllocateAddress",
    input: Schemas.AllocateAddressRequest,
    output: Schemas.AllocateAddressResult,
    errors: [],
  } as const);

const allocateHostsOperation = () =>
  queryOperation({
    name: "AllocateHosts",
    input: Schemas.AllocateHostsRequest,
    output: Schemas.AllocateHostsResult,
    errors: [],
  } as const);

const allocateIpamPoolCidrOperation = () =>
  queryOperation({
    name: "AllocateIpamPoolCidr",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AllocateIpamPoolCidrRequest,
    output: Schemas.AllocateIpamPoolCidrResult,
    errors: [],
  } as const);

const applySecurityGroupsToClientVpnTargetNetworkOperation = () =>
  queryOperation({
    name: "ApplySecurityGroupsToClientVpnTargetNetwork",
    input: Schemas.ApplySecurityGroupsToClientVpnTargetNetworkRequest,
    output: Schemas.ApplySecurityGroupsToClientVpnTargetNetworkResult,
    errors: [],
  } as const);

const assignIpv6AddressesOperation = () =>
  queryOperation({
    name: "AssignIpv6Addresses",
    input: Schemas.AssignIpv6AddressesRequest,
    output: Schemas.AssignIpv6AddressesResult,
    errors: [],
  } as const);

const assignPrivateIpAddressesOperation = () =>
  queryOperation({
    name: "AssignPrivateIpAddresses",
    input: Schemas.AssignPrivateIpAddressesRequest,
    output: Schemas.AssignPrivateIpAddressesResult,
    errors: [],
  } as const);

const assignPrivateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "AssignPrivateNatGatewayAddress",
    input: Schemas.AssignPrivateNatGatewayAddressRequest,
    output: Schemas.AssignPrivateNatGatewayAddressResult,
    errors: [],
  } as const);

const associateAddressOperation = () =>
  queryOperation({
    name: "AssociateAddress",
    input: Schemas.AssociateAddressRequest,
    output: Schemas.AssociateAddressResult,
    errors: [],
  } as const);

const associateApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "AssociateApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AssociateApplicationStatusCheckRequest,
    output: Schemas.AssociateApplicationStatusCheckResult,
    errors: [],
  } as const);

const associateCapacityReservationBillingOwnerOperation = () =>
  queryOperation({
    name: "AssociateCapacityReservationBillingOwner",
    input: Schemas.AssociateCapacityReservationBillingOwnerRequest,
    output: Schemas.AssociateCapacityReservationBillingOwnerResult,
    errors: [],
  } as const);

const associateClientVpnTargetNetworkOperation = () =>
  queryOperation({
    name: "AssociateClientVpnTargetNetwork",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AssociateClientVpnTargetNetworkRequest,
    output: Schemas.AssociateClientVpnTargetNetworkResult,
    errors: [],
  } as const);

const associateDhcpOptionsOperation = () =>
  queryOperation({
    name: "AssociateDhcpOptions",
    input: Schemas.AssociateDhcpOptionsRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const associateEnclaveCertificateIamRoleOperation = () =>
  queryOperation({
    name: "AssociateEnclaveCertificateIamRole",
    input: Schemas.AssociateEnclaveCertificateIamRoleRequest,
    output: Schemas.AssociateEnclaveCertificateIamRoleResult,
    errors: [],
  } as const);

const associateIamInstanceProfileOperation = () =>
  queryOperation({
    name: "AssociateIamInstanceProfile",
    input: Schemas.AssociateIamInstanceProfileRequest,
    output: Schemas.AssociateIamInstanceProfileResult,
    errors: [],
  } as const);

const associateInstanceEventWindowOperation = () =>
  queryOperation({
    name: "AssociateInstanceEventWindow",
    input: Schemas.AssociateInstanceEventWindowRequest,
    output: Schemas.AssociateInstanceEventWindowResult,
    errors: [],
  } as const);

const associateIpamByoasnOperation = () =>
  queryOperation({
    name: "AssociateIpamByoasn",
    input: Schemas.AssociateIpamByoasnRequest,
    output: Schemas.AssociateIpamByoasnResult,
    errors: [],
  } as const);

const associateIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "AssociateIpamResourceDiscovery",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AssociateIpamResourceDiscoveryRequest,
    output: Schemas.AssociateIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const associateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "AssociateNatGatewayAddress",
    input: Schemas.AssociateNatGatewayAddressRequest,
    output: Schemas.AssociateNatGatewayAddressResult,
    errors: [],
  } as const);

const associateRouteServerOperation = () =>
  queryOperation({
    name: "AssociateRouteServer",
    input: Schemas.AssociateRouteServerRequest,
    output: Schemas.AssociateRouteServerResult,
    errors: [],
  } as const);

const associateRouteTableOperation = () =>
  queryOperation({
    name: "AssociateRouteTable",
    input: Schemas.AssociateRouteTableRequest,
    output: Schemas.AssociateRouteTableResult,
    errors: [],
  } as const);

const associateSecurityGroupVpcOperation = () =>
  queryOperation({
    name: "AssociateSecurityGroupVpc",
    input: Schemas.AssociateSecurityGroupVpcRequest,
    output: Schemas.AssociateSecurityGroupVpcResult,
    errors: [],
  } as const);

const associateSubnetCidrBlockOperation = () =>
  queryOperation({
    name: "AssociateSubnetCidrBlock",
    input: Schemas.AssociateSubnetCidrBlockRequest,
    output: Schemas.AssociateSubnetCidrBlockResult,
    errors: [],
  } as const);

const associateTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "AssociateTransitGatewayMulticastDomain",
    input: Schemas.AssociateTransitGatewayMulticastDomainRequest,
    output: Schemas.AssociateTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const associateTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "AssociateTransitGatewayPolicyTable",
    input: Schemas.AssociateTransitGatewayPolicyTableRequest,
    output: Schemas.AssociateTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const associateTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "AssociateTransitGatewayRouteTable",
    input: Schemas.AssociateTransitGatewayRouteTableRequest,
    output: Schemas.AssociateTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const associateTrunkInterfaceOperation = () =>
  queryOperation({
    name: "AssociateTrunkInterface",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AssociateTrunkInterfaceRequest,
    output: Schemas.AssociateTrunkInterfaceResult,
    errors: [],
  } as const);

const associateVpcCidrBlockOperation = () =>
  queryOperation({
    name: "AssociateVpcCidrBlock",
    input: Schemas.AssociateVpcCidrBlockRequest,
    output: Schemas.AssociateVpcCidrBlockResult,
    errors: [],
  } as const);

const attachClassicLinkVpcOperation = () =>
  queryOperation({
    name: "AttachClassicLinkVpc",
    input: Schemas.AttachClassicLinkVpcRequest,
    output: Schemas.AttachClassicLinkVpcResult,
    errors: [],
  } as const);

const attachImageWatermarkOperation = () =>
  queryOperation({
    name: "AttachImageWatermark",
    input: Schemas.AttachImageWatermarkRequest,
    output: Schemas.AttachImageWatermarkResult,
    errors: [],
  } as const);

const attachInternetGatewayOperation = () =>
  queryOperation({
    name: "AttachInternetGateway",
    input: Schemas.AttachInternetGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const attachNetworkInterfaceOperation = () =>
  queryOperation({
    name: "AttachNetworkInterface",
    input: Schemas.AttachNetworkInterfaceRequest,
    output: Schemas.AttachNetworkInterfaceResult,
    errors: [],
  } as const);

const attachVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "AttachVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AttachVerifiedAccessTrustProviderRequest,
    output: Schemas.AttachVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const attachVolumeOperation = () =>
  queryOperation({
    name: "AttachVolume",
    input: Schemas.AttachVolumeRequest,
    output: Schemas.VolumeAttachment1,
    errors: [],
  } as const);

const attachVpnGatewayOperation = () =>
  queryOperation({
    name: "AttachVpnGateway",
    input: Schemas.AttachVpnGatewayRequest,
    output: Schemas.AttachVpnGatewayResult,
    errors: [],
  } as const);

const authorizeClientVpnIngressOperation = () =>
  queryOperation({
    name: "AuthorizeClientVpnIngress",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.AuthorizeClientVpnIngressRequest,
    output: Schemas.AuthorizeClientVpnIngressResult,
    errors: [],
  } as const);

const authorizeSecurityGroupEgressOperation = () =>
  queryOperation({
    name: "AuthorizeSecurityGroupEgress",
    input: Schemas.AuthorizeSecurityGroupEgressRequest,
    output: Schemas.AuthorizeSecurityGroupEgressResult,
    errors: [],
  } as const);

const authorizeSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "AuthorizeSecurityGroupIngress",
    input: Schemas.AuthorizeSecurityGroupIngressRequest,
    output: Schemas.AuthorizeSecurityGroupIngressResult,
    errors: [],
  } as const);

const batchModifyIpamRoutingPolicyRegistrationsOperation = () =>
  queryOperation({
    name: "BatchModifyIpamRoutingPolicyRegistrations",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.BatchModifyIpamRoutingPolicyRegistrationsRequest,
    output: Schemas.BatchModifyIpamRoutingPolicyRegistrationsResult,
    errors: [],
  } as const);

const bundleInstanceOperation = () =>
  queryOperation({
    name: "BundleInstance",
    input: Schemas.BundleInstanceRequest,
    output: Schemas.BundleInstanceResult,
    errors: [],
  } as const);

const cancelBundleTaskOperation = () =>
  queryOperation({
    name: "CancelBundleTask",
    input: Schemas.CancelBundleTaskRequest,
    output: Schemas.CancelBundleTaskResult,
    errors: [],
  } as const);

const cancelCapacityReservationOperation = () =>
  queryOperation({
    name: "CancelCapacityReservation",
    input: Schemas.CancelCapacityReservationRequest,
    output: Schemas.CancelCapacityReservationResult,
    errors: [],
  } as const);

const cancelCapacityReservationFleetsOperation = () =>
  queryOperation({
    name: "CancelCapacityReservationFleets",
    input: Schemas.CancelCapacityReservationFleetsRequest,
    output: Schemas.CancelCapacityReservationFleetsResult,
    errors: [],
  } as const);

const cancelConversionTaskOperation = () =>
  queryOperation({
    name: "CancelConversionTask",
    input: Schemas.CancelConversionRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const cancelDeclarativePoliciesReportOperation = () =>
  queryOperation({
    name: "CancelDeclarativePoliciesReport",
    input: Schemas.CancelDeclarativePoliciesReportRequest,
    output: Schemas.CancelDeclarativePoliciesReportResult,
    errors: [],
  } as const);

const cancelExportTaskOperation = () =>
  queryOperation({
    name: "CancelExportTask",
    input: Schemas.CancelExportTaskRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const cancelImageLaunchPermissionOperation = () =>
  queryOperation({
    name: "CancelImageLaunchPermission",
    input: Schemas.CancelImageLaunchPermissionRequest,
    output: Schemas.CancelImageLaunchPermissionResult,
    errors: [],
  } as const);

const cancelImportTaskOperation = () =>
  queryOperation({
    name: "CancelImportTask",
    input: Schemas.CancelImportTaskRequest,
    output: Schemas.CancelImportTaskResult,
    errors: [],
  } as const);

const cancelReservedInstancesListingOperation = () =>
  queryOperation({
    name: "CancelReservedInstancesListing",
    input: Schemas.CancelReservedInstancesListingRequest,
    output: Schemas.CancelReservedInstancesListingResult,
    errors: [],
  } as const);

const cancelSpotFleetRequestsOperation = () =>
  queryOperation({
    name: "CancelSpotFleetRequests",
    input: Schemas.CancelSpotFleetRequestsRequest,
    output: Schemas.CancelSpotFleetRequestsResponse,
    errors: [],
  } as const);

const cancelSpotInstanceRequestsOperation = () =>
  queryOperation({
    name: "CancelSpotInstanceRequests",
    input: Schemas.CancelSpotInstanceRequestsRequest,
    output: Schemas.CancelSpotInstanceRequestsResult,
    errors: [],
  } as const);

const confirmProductInstanceOperation = () =>
  queryOperation({
    name: "ConfirmProductInstance",
    input: Schemas.ConfirmProductInstanceRequest,
    output: Schemas.ConfirmProductInstanceResult,
    errors: [],
  } as const);

const copyFpgaImageOperation = () =>
  queryOperation({
    name: "CopyFpgaImage",
    input: Schemas.CopyFpgaImageRequest,
    output: Schemas.CopyFpgaImageResult,
    errors: [],
  } as const);

const copyImageOperation = () =>
  queryOperation({
    name: "CopyImage",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CopyImageRequest,
    output: Schemas.CopyImageResult,
    errors: [],
  } as const);

const copySnapshotOperation = () =>
  queryOperation({
    name: "CopySnapshot",
    input: Schemas.CopySnapshotRequest,
    output: Schemas.CopySnapshotResult,
    errors: [],
  } as const);

const copyVolumesOperation = () =>
  queryOperation({
    name: "CopyVolumes",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CopyVolumesRequest,
    output: Schemas.CopyVolumesResult,
    errors: [],
  } as const);

const createApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "CreateApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateApplicationStatusCheckRequest,
    output: Schemas.CreateApplicationStatusCheckResult,
    errors: [],
  } as const);

const createCapacityManagerDataExportOperation = () =>
  queryOperation({
    name: "CreateCapacityManagerDataExport",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateCapacityManagerDataExportRequest,
    output: Schemas.CreateCapacityManagerDataExportResult,
    errors: [],
  } as const);

const createCapacityReservationOperation = () =>
  queryOperation({
    name: "CreateCapacityReservation",
    input: Schemas.CreateCapacityReservationRequest,
    output: Schemas.CreateCapacityReservationResult,
    errors: [],
  } as const);

const createCapacityReservationBySplittingOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationBySplitting",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateCapacityReservationBySplittingRequest,
    output: Schemas.CreateCapacityReservationBySplittingResult,
    errors: [],
  } as const);

const createCapacityReservationCancellationQuoteOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationCancellationQuote",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateCapacityReservationCancellationQuoteRequest,
    output: Schemas.CreateCapacityReservationCancellationQuoteResult,
    errors: [],
  } as const);

const createCapacityReservationDateChangeQuoteOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationDateChangeQuote",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateCapacityReservationDateChangeQuoteRequest,
    output: Schemas.CreateCapacityReservationDateChangeQuoteResult,
    errors: [],
  } as const);

const createCapacityReservationFleetOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationFleet",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateCapacityReservationFleetRequest,
    output: Schemas.CreateCapacityReservationFleetResult,
    errors: [],
  } as const);

const createCarrierGatewayOperation = () =>
  queryOperation({
    name: "CreateCarrierGateway",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateCarrierGatewayRequest,
    output: Schemas.CreateCarrierGatewayResult,
    errors: [],
  } as const);

const createClientVpnEndpointOperation = () =>
  queryOperation({
    name: "CreateClientVpnEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateClientVpnEndpointRequest,
    output: Schemas.CreateClientVpnEndpointResult,
    errors: [],
  } as const);

const createClientVpnRouteOperation = () =>
  queryOperation({
    name: "CreateClientVpnRoute",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateClientVpnRouteRequest,
    output: Schemas.CreateClientVpnRouteResult,
    errors: [],
  } as const);

const createCoipCidrOperation = () =>
  queryOperation({
    name: "CreateCoipCidr",
    input: Schemas.CreateCoipCidrRequest,
    output: Schemas.CreateCoipCidrResult,
    errors: [],
  } as const);

const createCoipPoolOperation = () =>
  queryOperation({
    name: "CreateCoipPool",
    input: Schemas.CreateCoipPoolRequest,
    output: Schemas.CreateCoipPoolResult,
    errors: [],
  } as const);

const createCustomerGatewayOperation = () =>
  queryOperation({
    name: "CreateCustomerGateway",
    input: Schemas.CreateCustomerGatewayRequest,
    output: Schemas.CreateCustomerGatewayResult,
    errors: [],
  } as const);

const createDefaultSubnetOperation = () =>
  queryOperation({
    name: "CreateDefaultSubnet",
    input: Schemas.CreateDefaultSubnetRequest,
    output: Schemas.CreateDefaultSubnetResult,
    errors: [],
  } as const);

const createDefaultVpcOperation = () =>
  queryOperation({
    name: "CreateDefaultVpc",
    input: Schemas.CreateDefaultVpcRequest,
    output: Schemas.CreateDefaultVpcResult,
    errors: [],
  } as const);

const createDelegateMacVolumeOwnershipTaskOperation = () =>
  queryOperation({
    name: "CreateDelegateMacVolumeOwnershipTask",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateDelegateMacVolumeOwnershipTaskRequest,
    output: Schemas.CreateDelegateMacVolumeOwnershipTaskResult,
    errors: [],
  } as const);

const createDhcpOptionsOperation = () =>
  queryOperation({
    name: "CreateDhcpOptions",
    input: Schemas.CreateDhcpOptionsRequest,
    output: Schemas.CreateDhcpOptionsResult,
    errors: [],
  } as const);

const createEgressOnlyInternetGatewayOperation = () =>
  queryOperation({
    name: "CreateEgressOnlyInternetGateway",
    input: Schemas.CreateEgressOnlyInternetGatewayRequest,
    output: Schemas.CreateEgressOnlyInternetGatewayResult,
    errors: [],
  } as const);

const createFleetOperation = () =>
  queryOperation({
    name: "CreateFleet",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateFleetRequest,
    output: Schemas.CreateFleetResult,
    errors: [],
  } as const);

const createFlowLogsOperation = () =>
  queryOperation({
    name: "CreateFlowLogs",
    input: Schemas.CreateFlowLogsRequest,
    output: Schemas.CreateFlowLogsResult,
    errors: [],
  } as const);

const createFpgaImageOperation = () =>
  queryOperation({
    name: "CreateFpgaImage",
    input: Schemas.CreateFpgaImageRequest,
    output: Schemas.CreateFpgaImageResult,
    errors: [],
  } as const);

const createImageOperation = () =>
  queryOperation({
    name: "CreateImage",
    input: Schemas.CreateImageRequest,
    output: Schemas.CreateImageResult,
    errors: [],
  } as const);

const createImageUsageReportOperation = () =>
  queryOperation({
    name: "CreateImageUsageReport",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateImageUsageReportRequest,
    output: Schemas.CreateImageUsageReportResult,
    errors: [],
  } as const);

const createInstanceConnectEndpointOperation = () =>
  queryOperation({
    name: "CreateInstanceConnectEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateInstanceConnectEndpointRequest,
    output: Schemas.CreateInstanceConnectEndpointResult,
    errors: [],
  } as const);

const createInstanceEventWindowOperation = () =>
  queryOperation({
    name: "CreateInstanceEventWindow",
    input: Schemas.CreateInstanceEventWindowRequest,
    output: Schemas.CreateInstanceEventWindowResult,
    errors: [],
  } as const);

const createInstanceExportTaskOperation = () =>
  queryOperation({
    name: "CreateInstanceExportTask",
    input: Schemas.CreateInstanceExportTaskRequest,
    output: Schemas.CreateInstanceExportTaskResult,
    errors: [],
  } as const);

const createInternetGatewayOperation = () =>
  queryOperation({
    name: "CreateInternetGateway",
    input: Schemas.CreateInternetGatewayRequest,
    output: Schemas.CreateInternetGatewayResult,
    errors: [],
  } as const);

const createInterruptibleCapacityReservationAllocationOperation = () =>
  queryOperation({
    name: "CreateInterruptibleCapacityReservationAllocation",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateInterruptibleCapacityReservationAllocationRequest,
    output: Schemas.CreateInterruptibleCapacityReservationAllocationResult,
    errors: [],
  } as const);

const createIpamOperation = () =>
  queryOperation({
    name: "CreateIpam",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamRequest,
    output: Schemas.CreateIpamResult,
    errors: [],
  } as const);

const createIpamExternalResourceVerificationTokenOperation = () =>
  queryOperation({
    name: "CreateIpamExternalResourceVerificationToken",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamExternalResourceVerificationTokenRequest,
    output: Schemas.CreateIpamExternalResourceVerificationTokenResult,
    errors: [],
  } as const);

const createIpamInternetRegistryAssociationOperation = () =>
  queryOperation({
    name: "CreateIpamInternetRegistryAssociation",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamInternetRegistryAssociationRequest,
    output: Schemas.CreateIpamInternetRegistryAssociationResult,
    errors: [],
  } as const);

const createIpamPolicyOperation = () =>
  queryOperation({
    name: "CreateIpamPolicy",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamPolicyRequest,
    output: Schemas.CreateIpamPolicyResult,
    errors: [],
  } as const);

const createIpamPoolOperation = () =>
  queryOperation({
    name: "CreateIpamPool",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamPoolRequest,
    output: Schemas.CreateIpamPoolResult,
    errors: [],
  } as const);

const createIpamPrefixListResolverOperation = () =>
  queryOperation({
    name: "CreateIpamPrefixListResolver",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamPrefixListResolverRequest,
    output: Schemas.CreateIpamPrefixListResolverResult,
    errors: [],
  } as const);

const createIpamPrefixListResolverTargetOperation = () =>
  queryOperation({
    name: "CreateIpamPrefixListResolverTarget",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamPrefixListResolverTargetRequest,
    output: Schemas.CreateIpamPrefixListResolverTargetResult,
    errors: [],
  } as const);

const createIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "CreateIpamResourceDiscovery",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamResourceDiscoveryRequest,
    output: Schemas.CreateIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const createIpamRoutingPolicyRegistrationOperation = () =>
  queryOperation({
    name: "CreateIpamRoutingPolicyRegistration",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamRoutingPolicyRegistrationRequest,
    output: Schemas.CreateIpamRoutingPolicyRegistrationResult,
    errors: [],
  } as const);

const createIpamScopeOperation = () =>
  queryOperation({
    name: "CreateIpamScope",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateIpamScopeRequest,
    output: Schemas.CreateIpamScopeResult,
    errors: [],
  } as const);

const createKeyPairOperation = () =>
  queryOperation({
    name: "CreateKeyPair",
    input: Schemas.CreateKeyPairRequest,
    output: Schemas.KeyPair,
    errors: [],
  } as const);

const createLaunchTemplateOperation = () =>
  queryOperation({
    name: "CreateLaunchTemplate",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateLaunchTemplateRequest,
    output: Schemas.CreateLaunchTemplateResult,
    errors: [],
  } as const);

const createLaunchTemplateVersionOperation = () =>
  queryOperation({
    name: "CreateLaunchTemplateVersion",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateLaunchTemplateVersionRequest,
    output: Schemas.CreateLaunchTemplateVersionResult,
    errors: [],
  } as const);

const createLocalGatewayRouteOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayRoute",
    input: Schemas.CreateLocalGatewayRouteRequest,
    output: Schemas.CreateLocalGatewayRouteResult,
    errors: [],
  } as const);

const createLocalGatewayRouteTableOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayRouteTable",
    input: Schemas.CreateLocalGatewayRouteTableRequest,
    output: Schemas.CreateLocalGatewayRouteTableResult,
    errors: [],
  } as const);

const createLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation =
  () =>
    queryOperation({
      name: "CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation",
      input:
        Schemas.CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
      output:
        Schemas.CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult,
      errors: [],
    } as const);

const createLocalGatewayRouteTableVpcAssociationOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayRouteTableVpcAssociation",
    input: Schemas.CreateLocalGatewayRouteTableVpcAssociationRequest,
    output: Schemas.CreateLocalGatewayRouteTableVpcAssociationResult,
    errors: [],
  } as const);

const createLocalGatewayVirtualInterfaceOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayVirtualInterface",
    input: Schemas.CreateLocalGatewayVirtualInterfaceRequest,
    output: Schemas.CreateLocalGatewayVirtualInterfaceResult,
    errors: [],
  } as const);

const createLocalGatewayVirtualInterfaceGroupOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayVirtualInterfaceGroup",
    input: Schemas.CreateLocalGatewayVirtualInterfaceGroupRequest,
    output: Schemas.CreateLocalGatewayVirtualInterfaceGroupResult,
    errors: [],
  } as const);

const createMacSystemIntegrityProtectionModificationTaskOperation = () =>
  queryOperation({
    name: "CreateMacSystemIntegrityProtectionModificationTask",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateMacSystemIntegrityProtectionModificationTaskRequest,
    output: Schemas.CreateMacSystemIntegrityProtectionModificationTaskResult,
    errors: [],
  } as const);

const createManagedPrefixListOperation = () =>
  queryOperation({
    name: "CreateManagedPrefixList",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateManagedPrefixListRequest,
    output: Schemas.CreateManagedPrefixListResult,
    errors: [],
  } as const);

const createNatGatewayOperation = () =>
  queryOperation({
    name: "CreateNatGateway",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateNatGatewayRequest,
    output: Schemas.CreateNatGatewayResult,
    errors: [],
  } as const);

const createNetworkAclOperation = () =>
  queryOperation({
    name: "CreateNetworkAcl",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateNetworkAclRequest,
    output: Schemas.CreateNetworkAclResult,
    errors: [],
  } as const);

const createNetworkAclEntryOperation = () =>
  queryOperation({
    name: "CreateNetworkAclEntry",
    input: Schemas.CreateNetworkAclEntryRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const createNetworkInsightsAccessScopeOperation = () =>
  queryOperation({
    name: "CreateNetworkInsightsAccessScope",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateNetworkInsightsAccessScopeRequest,
    output: Schemas.CreateNetworkInsightsAccessScopeResult,
    errors: [],
  } as const);

const createNetworkInsightsPathOperation = () =>
  queryOperation({
    name: "CreateNetworkInsightsPath",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateNetworkInsightsPathRequest,
    output: Schemas.CreateNetworkInsightsPathResult,
    errors: [],
  } as const);

const createNetworkInterfaceOperation = () =>
  queryOperation({
    name: "CreateNetworkInterface",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateNetworkInterfaceRequest,
    output: Schemas.CreateNetworkInterfaceResult,
    errors: [],
  } as const);

const createNetworkInterfacePermissionOperation = () =>
  queryOperation({
    name: "CreateNetworkInterfacePermission",
    input: Schemas.CreateNetworkInterfacePermissionRequest,
    output: Schemas.CreateNetworkInterfacePermissionResult,
    errors: [],
  } as const);

const createPlacementGroupOperation = () =>
  queryOperation({
    name: "CreatePlacementGroup",
    input: Schemas.CreatePlacementGroupRequest,
    output: Schemas.CreatePlacementGroupResult,
    errors: [],
  } as const);

const createPublicIpv4PoolOperation = () =>
  queryOperation({
    name: "CreatePublicIpv4Pool",
    input: Schemas.CreatePublicIpv4PoolRequest,
    output: Schemas.CreatePublicIpv4PoolResult,
    errors: [],
  } as const);

const createReplaceRootVolumeTaskOperation = () =>
  queryOperation({
    name: "CreateReplaceRootVolumeTask",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateReplaceRootVolumeTaskRequest,
    output: Schemas.CreateReplaceRootVolumeTaskResult,
    errors: [],
  } as const);

const createReservedInstancesListingOperation = () =>
  queryOperation({
    name: "CreateReservedInstancesListing",
    input: Schemas.CreateReservedInstancesListingRequest,
    output: Schemas.CreateReservedInstancesListingResult,
    errors: [],
  } as const);

const createRestoreImageTaskOperation = () =>
  queryOperation({
    name: "CreateRestoreImageTask",
    input: Schemas.CreateRestoreImageTaskRequest,
    output: Schemas.CreateRestoreImageTaskResult,
    errors: [],
  } as const);

const createRouteOperation = () =>
  queryOperation({
    name: "CreateRoute",
    input: Schemas.CreateRouteRequest,
    output: Schemas.CreateRouteResult,
    errors: [],
  } as const);

const createRouteServerOperation = () =>
  queryOperation({
    name: "CreateRouteServer",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateRouteServerRequest,
    output: Schemas.CreateRouteServerResult,
    errors: [],
  } as const);

const createRouteServerEndpointOperation = () =>
  queryOperation({
    name: "CreateRouteServerEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateRouteServerEndpointRequest,
    output: Schemas.CreateRouteServerEndpointResult,
    errors: [],
  } as const);

const createRouteServerPeerOperation = () =>
  queryOperation({
    name: "CreateRouteServerPeer",
    input: Schemas.CreateRouteServerPeerRequest,
    output: Schemas.CreateRouteServerPeerResult,
    errors: [],
  } as const);

const createRouteTableOperation = () =>
  queryOperation({
    name: "CreateRouteTable",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateRouteTableRequest,
    output: Schemas.CreateRouteTableResult,
    errors: [],
  } as const);

const createSecondaryNetworkOperation = () =>
  queryOperation({
    name: "CreateSecondaryNetwork",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateSecondaryNetworkRequest,
    output: Schemas.CreateSecondaryNetworkResult,
    errors: [],
  } as const);

const createSecondarySubnetOperation = () =>
  queryOperation({
    name: "CreateSecondarySubnet",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateSecondarySubnetRequest,
    output: Schemas.CreateSecondarySubnetResult,
    errors: [],
  } as const);

const createSecurityGroupOperation = () =>
  queryOperation({
    name: "CreateSecurityGroup",
    input: Schemas.CreateSecurityGroupRequest,
    output: Schemas.CreateSecurityGroupResult,
    errors: [],
  } as const);

const createSnapshotOperation = () =>
  queryOperation({
    name: "CreateSnapshot",
    input: Schemas.CreateSnapshotRequest,
    output: Schemas.Snapshot1,
    errors: [],
  } as const);

const createSnapshotsOperation = () =>
  queryOperation({
    name: "CreateSnapshots",
    input: Schemas.CreateSnapshotsRequest,
    output: Schemas.CreateSnapshotsResult,
    errors: [],
  } as const);

const createSpotDatafeedSubscriptionOperation = () =>
  queryOperation({
    name: "CreateSpotDatafeedSubscription",
    input: Schemas.CreateSpotDatafeedSubscriptionRequest,
    output: Schemas.CreateSpotDatafeedSubscriptionResult,
    errors: [],
  } as const);

const createStoreImageTaskOperation = () =>
  queryOperation({
    name: "CreateStoreImageTask",
    input: Schemas.CreateStoreImageTaskRequest,
    output: Schemas.CreateStoreImageTaskResult,
    errors: [],
  } as const);

const createSubnetOperation = () =>
  queryOperation({
    name: "CreateSubnet",
    input: Schemas.CreateSubnetRequest,
    output: Schemas.CreateSubnetResult,
    errors: [],
  } as const);

const createSubnetCidrReservationOperation = () =>
  queryOperation({
    name: "CreateSubnetCidrReservation",
    input: Schemas.CreateSubnetCidrReservationRequest,
    output: Schemas.CreateSubnetCidrReservationResult,
    errors: [],
  } as const);

const createTagsOperation = () =>
  queryOperation({
    name: "CreateTags",
    input: Schemas.CreateTagsRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const createTrafficMirrorFilterOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorFilter",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateTrafficMirrorFilterRequest,
    output: Schemas.CreateTrafficMirrorFilterResult,
    errors: [],
  } as const);

const createTrafficMirrorFilterRuleOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorFilterRule",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateTrafficMirrorFilterRuleRequest,
    output: Schemas.CreateTrafficMirrorFilterRuleResult,
    errors: [],
  } as const);

const createTrafficMirrorSessionOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorSession",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateTrafficMirrorSessionRequest,
    output: Schemas.CreateTrafficMirrorSessionResult,
    errors: [],
  } as const);

const createTrafficMirrorTargetOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorTarget",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateTrafficMirrorTargetRequest,
    output: Schemas.CreateTrafficMirrorTargetResult,
    errors: [],
  } as const);

const createTransitGatewayOperation = () =>
  queryOperation({
    name: "CreateTransitGateway",
    input: Schemas.CreateTransitGatewayRequest,
    output: Schemas.CreateTransitGatewayResult,
    errors: [],
  } as const);

const createTransitGatewayConnectOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayConnect",
    input: Schemas.CreateTransitGatewayConnectRequest,
    output: Schemas.CreateTransitGatewayConnectResult,
    errors: [],
  } as const);

const createTransitGatewayConnectPeerOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayConnectPeer",
    input: Schemas.CreateTransitGatewayConnectPeerRequest,
    output: Schemas.CreateTransitGatewayConnectPeerResult,
    errors: [],
  } as const);

const createTransitGatewayMeteringPolicyOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayMeteringPolicy",
    input: Schemas.CreateTransitGatewayMeteringPolicyRequest,
    output: Schemas.CreateTransitGatewayMeteringPolicyResult,
    errors: [],
  } as const);

const createTransitGatewayMeteringPolicyEntryOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayMeteringPolicyEntry",
    input: Schemas.CreateTransitGatewayMeteringPolicyEntryRequest,
    output: Schemas.CreateTransitGatewayMeteringPolicyEntryResult,
    errors: [],
  } as const);

const createTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayMulticastDomain",
    input: Schemas.CreateTransitGatewayMulticastDomainRequest,
    output: Schemas.CreateTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const createTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPeeringAttachment",
    input: Schemas.CreateTransitGatewayPeeringAttachmentRequest,
    output: Schemas.CreateTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const createTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPolicyTable",
    input: Schemas.CreateTransitGatewayPolicyTableRequest,
    output: Schemas.CreateTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const createTransitGatewayPolicyTableEntryOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPolicyTableEntry",
    input: Schemas.CreateTransitGatewayPolicyTableEntryRequest,
    output: Schemas.CreateTransitGatewayPolicyTableEntryResult,
    errors: [],
  } as const);

const createTransitGatewayPrefixListReferenceOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPrefixListReference",
    input: Schemas.CreateTransitGatewayPrefixListReferenceRequest,
    output: Schemas.CreateTransitGatewayPrefixListReferenceResult,
    errors: [],
  } as const);

const createTransitGatewayRouteOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayRoute",
    input: Schemas.CreateTransitGatewayRouteRequest,
    output: Schemas.CreateTransitGatewayRouteResult,
    errors: [],
  } as const);

const createTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayRouteTable",
    input: Schemas.CreateTransitGatewayRouteTableRequest,
    output: Schemas.CreateTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const createTransitGatewayRouteTableAnnouncementOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayRouteTableAnnouncement",
    input: Schemas.CreateTransitGatewayRouteTableAnnouncementRequest,
    output: Schemas.CreateTransitGatewayRouteTableAnnouncementResult,
    errors: [],
  } as const);

const createTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayVpcAttachment",
    input: Schemas.CreateTransitGatewayVpcAttachmentRequest,
    output: Schemas.CreateTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const createVerifiedAccessEndpointOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateVerifiedAccessEndpointRequest,
    output: Schemas.CreateVerifiedAccessEndpointResult,
    errors: [],
  } as const);

const createVerifiedAccessGroupOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessGroup",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateVerifiedAccessGroupRequest,
    output: Schemas.CreateVerifiedAccessGroupResult,
    errors: [],
  } as const);

const createVerifiedAccessInstanceOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessInstance",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateVerifiedAccessInstanceRequest,
    output: Schemas.CreateVerifiedAccessInstanceResult,
    errors: [],
  } as const);

const createVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateVerifiedAccessTrustProviderRequest,
    output: Schemas.CreateVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const createVolumeOperation = () =>
  queryOperation({
    name: "CreateVolume",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateVolumeRequest,
    output: Schemas.Volume1,
    errors: [],
  } as const);

const createVpcOperation = () =>
  queryOperation({
    name: "CreateVpc",
    input: Schemas.CreateVpcRequest,
    output: Schemas.CreateVpcResult,
    errors: [],
  } as const);

const createVpcBlockPublicAccessExclusionOperation = () =>
  queryOperation({
    name: "CreateVpcBlockPublicAccessExclusion",
    input: Schemas.CreateVpcBlockPublicAccessExclusionRequest,
    output: Schemas.CreateVpcBlockPublicAccessExclusionResult,
    errors: [],
  } as const);

const createVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "CreateVpcEncryptionControl",
    input: Schemas.CreateVpcEncryptionControlRequest,
    output: Schemas.CreateVpcEncryptionControlResult,
    errors: [],
  } as const);

const createVpcEndpointOperation = () =>
  queryOperation({
    name: "CreateVpcEndpoint",
    input: Schemas.CreateVpcEndpointRequest,
    output: Schemas.CreateVpcEndpointResult,
    errors: [],
  } as const);

const createVpcEndpointConnectionNotificationOperation = () =>
  queryOperation({
    name: "CreateVpcEndpointConnectionNotification",
    input: Schemas.CreateVpcEndpointConnectionNotificationRequest,
    output: Schemas.CreateVpcEndpointConnectionNotificationResult,
    errors: [],
  } as const);

const createVpcEndpointServiceConfigurationOperation = () =>
  queryOperation({
    name: "CreateVpcEndpointServiceConfiguration",
    input: Schemas.CreateVpcEndpointServiceConfigurationRequest,
    output: Schemas.CreateVpcEndpointServiceConfigurationResult,
    errors: [],
  } as const);

const createVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "CreateVpcPeeringConnection",
    input: Schemas.CreateVpcPeeringConnectionRequest,
    output: Schemas.CreateVpcPeeringConnectionResult,
    errors: [],
  } as const);

const createVpnConcentratorOperation = () =>
  queryOperation({
    name: "CreateVpnConcentrator",
    input: Schemas.CreateVpnConcentratorRequest,
    output: Schemas.CreateVpnConcentratorResult,
    errors: [],
  } as const);

const createVpnConnectionOperation = () =>
  queryOperation({
    name: "CreateVpnConnection",
    input: Schemas.CreateVpnConnectionRequest,
    output: Schemas.CreateVpnConnectionResult,
    errors: [],
  } as const);

const createVpnConnectionRouteOperation = () =>
  queryOperation({
    name: "CreateVpnConnectionRoute",
    input: Schemas.CreateVpnConnectionRouteRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const createVpnGatewayOperation = () =>
  queryOperation({
    name: "CreateVpnGateway",
    input: Schemas.CreateVpnGatewayRequest,
    output: Schemas.CreateVpnGatewayResult,
    errors: [],
  } as const);

const deleteApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "DeleteApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteApplicationStatusCheckRequest,
    output: Schemas.DeleteApplicationStatusCheckResult,
    errors: [],
  } as const);

const deleteCapacityManagerDataExportOperation = () =>
  queryOperation({
    name: "DeleteCapacityManagerDataExport",
    input: Schemas.DeleteCapacityManagerDataExportRequest,
    output: Schemas.DeleteCapacityManagerDataExportResult,
    errors: [],
  } as const);

const deleteCarrierGatewayOperation = () =>
  queryOperation({
    name: "DeleteCarrierGateway",
    input: Schemas.DeleteCarrierGatewayRequest,
    output: Schemas.DeleteCarrierGatewayResult,
    errors: [],
  } as const);

const deleteClientVpnEndpointOperation = () =>
  queryOperation({
    name: "DeleteClientVpnEndpoint",
    input: Schemas.DeleteClientVpnEndpointRequest,
    output: Schemas.DeleteClientVpnEndpointResult,
    errors: [],
  } as const);

const deleteClientVpnEndpointAuthorizationPolicyOperation = () =>
  queryOperation({
    name: "DeleteClientVpnEndpointAuthorizationPolicy",
    input: Schemas.DeleteClientVpnEndpointAuthorizationPolicyRequest,
    output: Schemas.DeleteClientVpnEndpointAuthorizationPolicyResult,
    errors: [],
  } as const);

const deleteClientVpnRouteOperation = () =>
  queryOperation({
    name: "DeleteClientVpnRoute",
    input: Schemas.DeleteClientVpnRouteRequest,
    output: Schemas.DeleteClientVpnRouteResult,
    errors: [],
  } as const);

const deleteCoipCidrOperation = () =>
  queryOperation({
    name: "DeleteCoipCidr",
    input: Schemas.DeleteCoipCidrRequest,
    output: Schemas.DeleteCoipCidrResult,
    errors: [],
  } as const);

const deleteCoipPoolOperation = () =>
  queryOperation({
    name: "DeleteCoipPool",
    input: Schemas.DeleteCoipPoolRequest,
    output: Schemas.DeleteCoipPoolResult,
    errors: [],
  } as const);

const deleteCustomerGatewayOperation = () =>
  queryOperation({
    name: "DeleteCustomerGateway",
    input: Schemas.DeleteCustomerGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteDhcpOptionsOperation = () =>
  queryOperation({
    name: "DeleteDhcpOptions",
    input: Schemas.DeleteDhcpOptionsRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteEgressOnlyInternetGatewayOperation = () =>
  queryOperation({
    name: "DeleteEgressOnlyInternetGateway",
    input: Schemas.DeleteEgressOnlyInternetGatewayRequest,
    output: Schemas.DeleteEgressOnlyInternetGatewayResult,
    errors: [],
  } as const);

const deleteFleetsOperation = () =>
  queryOperation({
    name: "DeleteFleets",
    input: Schemas.DeleteFleetsRequest,
    output: Schemas.DeleteFleetsResult,
    errors: [],
  } as const);

const deleteFlowLogsOperation = () =>
  queryOperation({
    name: "DeleteFlowLogs",
    input: Schemas.DeleteFlowLogsRequest,
    output: Schemas.DeleteFlowLogsResult,
    errors: [],
  } as const);

const deleteFpgaImageOperation = () =>
  queryOperation({
    name: "DeleteFpgaImage",
    input: Schemas.DeleteFpgaImageRequest,
    output: Schemas.DeleteFpgaImageResult,
    errors: [],
  } as const);

const deleteImageUsageReportOperation = () =>
  queryOperation({
    name: "DeleteImageUsageReport",
    input: Schemas.DeleteImageUsageReportRequest,
    output: Schemas.DeleteImageUsageReportResult,
    errors: [],
  } as const);

const deleteInstanceConnectEndpointOperation = () =>
  queryOperation({
    name: "DeleteInstanceConnectEndpoint",
    input: Schemas.DeleteInstanceConnectEndpointRequest,
    output: Schemas.DeleteInstanceConnectEndpointResult,
    errors: [],
  } as const);

const deleteInstanceEventWindowOperation = () =>
  queryOperation({
    name: "DeleteInstanceEventWindow",
    input: Schemas.DeleteInstanceEventWindowRequest,
    output: Schemas.DeleteInstanceEventWindowResult,
    errors: [],
  } as const);

const deleteInternetGatewayOperation = () =>
  queryOperation({
    name: "DeleteInternetGateway",
    input: Schemas.DeleteInternetGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteIpamOperation = () =>
  queryOperation({
    name: "DeleteIpam",
    input: Schemas.DeleteIpamRequest,
    output: Schemas.DeleteIpamResult,
    errors: [],
  } as const);

const deleteIpamExternalResourceVerificationTokenOperation = () =>
  queryOperation({
    name: "DeleteIpamExternalResourceVerificationToken",
    input: Schemas.DeleteIpamExternalResourceVerificationTokenRequest,
    output: Schemas.DeleteIpamExternalResourceVerificationTokenResult,
    errors: [],
  } as const);

const deleteIpamInternetRegistryAssociationOperation = () =>
  queryOperation({
    name: "DeleteIpamInternetRegistryAssociation",
    input: Schemas.DeleteIpamInternetRegistryAssociationRequest,
    output: Schemas.DeleteIpamInternetRegistryAssociationResult,
    errors: [],
  } as const);

const deleteIpamPolicyOperation = () =>
  queryOperation({
    name: "DeleteIpamPolicy",
    input: Schemas.DeleteIpamPolicyRequest,
    output: Schemas.DeleteIpamPolicyResult,
    errors: [],
  } as const);

const deleteIpamPoolOperation = () =>
  queryOperation({
    name: "DeleteIpamPool",
    input: Schemas.DeleteIpamPoolRequest,
    output: Schemas.DeleteIpamPoolResult,
    errors: [],
  } as const);

const deleteIpamPrefixListResolverOperation = () =>
  queryOperation({
    name: "DeleteIpamPrefixListResolver",
    input: Schemas.DeleteIpamPrefixListResolverRequest,
    output: Schemas.DeleteIpamPrefixListResolverResult,
    errors: [],
  } as const);

const deleteIpamPrefixListResolverTargetOperation = () =>
  queryOperation({
    name: "DeleteIpamPrefixListResolverTarget",
    input: Schemas.DeleteIpamPrefixListResolverTargetRequest,
    output: Schemas.DeleteIpamPrefixListResolverTargetResult,
    errors: [],
  } as const);

const deleteIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "DeleteIpamResourceDiscovery",
    input: Schemas.DeleteIpamResourceDiscoveryRequest,
    output: Schemas.DeleteIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const deleteIpamRoutingPolicyRegistrationOperation = () =>
  queryOperation({
    name: "DeleteIpamRoutingPolicyRegistration",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteIpamRoutingPolicyRegistrationRequest,
    output: Schemas.DeleteIpamRoutingPolicyRegistrationResult,
    errors: [],
  } as const);

const deleteIpamScopeOperation = () =>
  queryOperation({
    name: "DeleteIpamScope",
    input: Schemas.DeleteIpamScopeRequest,
    output: Schemas.DeleteIpamScopeResult,
    errors: [],
  } as const);

const deleteKeyPairOperation = () =>
  queryOperation({
    name: "DeleteKeyPair",
    input: Schemas.DeleteKeyPairRequest,
    output: Schemas.DeleteKeyPairResult,
    errors: [],
  } as const);

const deleteLaunchTemplateOperation = () =>
  queryOperation({
    name: "DeleteLaunchTemplate",
    input: Schemas.DeleteLaunchTemplateRequest,
    output: Schemas.DeleteLaunchTemplateResult,
    errors: [],
  } as const);

const deleteLaunchTemplateVersionsOperation = () =>
  queryOperation({
    name: "DeleteLaunchTemplateVersions",
    input: Schemas.DeleteLaunchTemplateVersionsRequest,
    output: Schemas.DeleteLaunchTemplateVersionsResult,
    errors: [],
  } as const);

const deleteLocalGatewayRouteOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayRoute",
    input: Schemas.DeleteLocalGatewayRouteRequest,
    output: Schemas.DeleteLocalGatewayRouteResult,
    errors: [],
  } as const);

const deleteLocalGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayRouteTable",
    input: Schemas.DeleteLocalGatewayRouteTableRequest,
    output: Schemas.DeleteLocalGatewayRouteTableResult,
    errors: [],
  } as const);

const deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation =
  () =>
    queryOperation({
      name: "DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation",
      input:
        Schemas.DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
      output:
        Schemas.DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult,
      errors: [],
    } as const);

const deleteLocalGatewayRouteTableVpcAssociationOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayRouteTableVpcAssociation",
    input: Schemas.DeleteLocalGatewayRouteTableVpcAssociationRequest,
    output: Schemas.DeleteLocalGatewayRouteTableVpcAssociationResult,
    errors: [],
  } as const);

const deleteLocalGatewayVirtualInterfaceOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayVirtualInterface",
    input: Schemas.DeleteLocalGatewayVirtualInterfaceRequest,
    output: Schemas.DeleteLocalGatewayVirtualInterfaceResult,
    errors: [],
  } as const);

const deleteLocalGatewayVirtualInterfaceGroupOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayVirtualInterfaceGroup",
    input: Schemas.DeleteLocalGatewayVirtualInterfaceGroupRequest,
    output: Schemas.DeleteLocalGatewayVirtualInterfaceGroupResult,
    errors: [],
  } as const);

const deleteManagedPrefixListOperation = () =>
  queryOperation({
    name: "DeleteManagedPrefixList",
    input: Schemas.DeleteManagedPrefixListRequest,
    output: Schemas.DeleteManagedPrefixListResult,
    errors: [],
  } as const);

const deleteNatGatewayOperation = () =>
  queryOperation({
    name: "DeleteNatGateway",
    input: Schemas.DeleteNatGatewayRequest,
    output: Schemas.DeleteNatGatewayResult,
    errors: [],
  } as const);

const deleteNetworkAclOperation = () =>
  queryOperation({
    name: "DeleteNetworkAcl",
    input: Schemas.DeleteNetworkAclRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteNetworkAclEntryOperation = () =>
  queryOperation({
    name: "DeleteNetworkAclEntry",
    input: Schemas.DeleteNetworkAclEntryRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteNetworkInsightsAccessScopeOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsAccessScope",
    input: Schemas.DeleteNetworkInsightsAccessScopeRequest,
    output: Schemas.DeleteNetworkInsightsAccessScopeResult,
    errors: [],
  } as const);

const deleteNetworkInsightsAccessScopeAnalysisOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsAccessScopeAnalysis",
    input: Schemas.DeleteNetworkInsightsAccessScopeAnalysisRequest,
    output: Schemas.DeleteNetworkInsightsAccessScopeAnalysisResult,
    errors: [],
  } as const);

const deleteNetworkInsightsAnalysisOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsAnalysis",
    input: Schemas.DeleteNetworkInsightsAnalysisRequest,
    output: Schemas.DeleteNetworkInsightsAnalysisResult,
    errors: [],
  } as const);

const deleteNetworkInsightsPathOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsPath",
    input: Schemas.DeleteNetworkInsightsPathRequest,
    output: Schemas.DeleteNetworkInsightsPathResult,
    errors: [],
  } as const);

const deleteNetworkInterfaceOperation = () =>
  queryOperation({
    name: "DeleteNetworkInterface",
    input: Schemas.DeleteNetworkInterfaceRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteNetworkInterfacePermissionOperation = () =>
  queryOperation({
    name: "DeleteNetworkInterfacePermission",
    input: Schemas.DeleteNetworkInterfacePermissionRequest,
    output: Schemas.DeleteNetworkInterfacePermissionResult,
    errors: [],
  } as const);

const deletePlacementGroupOperation = () =>
  queryOperation({
    name: "DeletePlacementGroup",
    input: Schemas.DeletePlacementGroupRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deletePublicIpv4PoolOperation = () =>
  queryOperation({
    name: "DeletePublicIpv4Pool",
    input: Schemas.DeletePublicIpv4PoolRequest,
    output: Schemas.DeletePublicIpv4PoolResult,
    errors: [],
  } as const);

const deleteQueuedReservedInstancesOperation = () =>
  queryOperation({
    name: "DeleteQueuedReservedInstances",
    input: Schemas.DeleteQueuedReservedInstancesRequest,
    output: Schemas.DeleteQueuedReservedInstancesResult,
    errors: [],
  } as const);

const deleteRouteOperation = () =>
  queryOperation({
    name: "DeleteRoute",
    input: Schemas.DeleteRouteRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteRouteServerOperation = () =>
  queryOperation({
    name: "DeleteRouteServer",
    input: Schemas.DeleteRouteServerRequest,
    output: Schemas.DeleteRouteServerResult,
    errors: [],
  } as const);

const deleteRouteServerEndpointOperation = () =>
  queryOperation({
    name: "DeleteRouteServerEndpoint",
    input: Schemas.DeleteRouteServerEndpointRequest,
    output: Schemas.DeleteRouteServerEndpointResult,
    errors: [],
  } as const);

const deleteRouteServerPeerOperation = () =>
  queryOperation({
    name: "DeleteRouteServerPeer",
    input: Schemas.DeleteRouteServerPeerRequest,
    output: Schemas.DeleteRouteServerPeerResult,
    errors: [],
  } as const);

const deleteRouteTableOperation = () =>
  queryOperation({
    name: "DeleteRouteTable",
    input: Schemas.DeleteRouteTableRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteSecondaryNetworkOperation = () =>
  queryOperation({
    name: "DeleteSecondaryNetwork",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteSecondaryNetworkRequest,
    output: Schemas.DeleteSecondaryNetworkResult,
    errors: [],
  } as const);

const deleteSecondarySubnetOperation = () =>
  queryOperation({
    name: "DeleteSecondarySubnet",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteSecondarySubnetRequest,
    output: Schemas.DeleteSecondarySubnetResult,
    errors: [],
  } as const);

const deleteSecurityGroupOperation = () =>
  queryOperation({
    name: "DeleteSecurityGroup",
    input: Schemas.DeleteSecurityGroupRequest,
    output: Schemas.DeleteSecurityGroupResult,
    errors: [],
  } as const);

const deleteSnapshotOperation = () =>
  queryOperation({
    name: "DeleteSnapshot",
    input: Schemas.DeleteSnapshotRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteSpotDatafeedSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteSpotDatafeedSubscription",
    input: Schemas.DeleteSpotDatafeedSubscriptionRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteSubnetOperation = () =>
  queryOperation({
    name: "DeleteSubnet",
    input: Schemas.DeleteSubnetRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteSubnetCidrReservationOperation = () =>
  queryOperation({
    name: "DeleteSubnetCidrReservation",
    input: Schemas.DeleteSubnetCidrReservationRequest,
    output: Schemas.DeleteSubnetCidrReservationResult,
    errors: [],
  } as const);

const deleteTagsOperation = () =>
  queryOperation({
    name: "DeleteTags",
    input: Schemas.DeleteTagsRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteTrafficMirrorFilterOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorFilter",
    input: Schemas.DeleteTrafficMirrorFilterRequest,
    output: Schemas.DeleteTrafficMirrorFilterResult,
    errors: [],
  } as const);

const deleteTrafficMirrorFilterRuleOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorFilterRule",
    input: Schemas.DeleteTrafficMirrorFilterRuleRequest,
    output: Schemas.DeleteTrafficMirrorFilterRuleResult,
    errors: [],
  } as const);

const deleteTrafficMirrorSessionOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorSession",
    input: Schemas.DeleteTrafficMirrorSessionRequest,
    output: Schemas.DeleteTrafficMirrorSessionResult,
    errors: [],
  } as const);

const deleteTrafficMirrorTargetOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorTarget",
    input: Schemas.DeleteTrafficMirrorTargetRequest,
    output: Schemas.DeleteTrafficMirrorTargetResult,
    errors: [],
  } as const);

const deleteTransitGatewayOperation = () =>
  queryOperation({
    name: "DeleteTransitGateway",
    input: Schemas.DeleteTransitGatewayRequest,
    output: Schemas.DeleteTransitGatewayResult,
    errors: [],
  } as const);

const deleteTransitGatewayClientVpnAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayClientVpnAttachment",
    input: Schemas.DeleteTransitGatewayClientVpnAttachmentRequest,
    output: Schemas.DeleteTransitGatewayClientVpnAttachmentResult,
    errors: [],
  } as const);

const deleteTransitGatewayConnectOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayConnect",
    input: Schemas.DeleteTransitGatewayConnectRequest,
    output: Schemas.DeleteTransitGatewayConnectResult,
    errors: [],
  } as const);

const deleteTransitGatewayConnectPeerOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayConnectPeer",
    input: Schemas.DeleteTransitGatewayConnectPeerRequest,
    output: Schemas.DeleteTransitGatewayConnectPeerResult,
    errors: [],
  } as const);

const deleteTransitGatewayMeteringPolicyOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayMeteringPolicy",
    input: Schemas.DeleteTransitGatewayMeteringPolicyRequest,
    output: Schemas.DeleteTransitGatewayMeteringPolicyResult,
    errors: [],
  } as const);

const deleteTransitGatewayMeteringPolicyEntryOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayMeteringPolicyEntry",
    input: Schemas.DeleteTransitGatewayMeteringPolicyEntryRequest,
    output: Schemas.DeleteTransitGatewayMeteringPolicyEntryResult,
    errors: [],
  } as const);

const deleteTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayMulticastDomain",
    input: Schemas.DeleteTransitGatewayMulticastDomainRequest,
    output: Schemas.DeleteTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const deleteTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPeeringAttachment",
    input: Schemas.DeleteTransitGatewayPeeringAttachmentRequest,
    output: Schemas.DeleteTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const deleteTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPolicyTable",
    input: Schemas.DeleteTransitGatewayPolicyTableRequest,
    output: Schemas.DeleteTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const deleteTransitGatewayPolicyTableEntryOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPolicyTableEntry",
    input: Schemas.DeleteTransitGatewayPolicyTableEntryRequest,
    output: Schemas.DeleteTransitGatewayPolicyTableEntryResult,
    errors: [],
  } as const);

const deleteTransitGatewayPrefixListReferenceOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPrefixListReference",
    input: Schemas.DeleteTransitGatewayPrefixListReferenceRequest,
    output: Schemas.DeleteTransitGatewayPrefixListReferenceResult,
    errors: [],
  } as const);

const deleteTransitGatewayRouteOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayRoute",
    input: Schemas.DeleteTransitGatewayRouteRequest,
    output: Schemas.DeleteTransitGatewayRouteResult,
    errors: [],
  } as const);

const deleteTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayRouteTable",
    input: Schemas.DeleteTransitGatewayRouteTableRequest,
    output: Schemas.DeleteTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const deleteTransitGatewayRouteTableAnnouncementOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayRouteTableAnnouncement",
    input: Schemas.DeleteTransitGatewayRouteTableAnnouncementRequest,
    output: Schemas.DeleteTransitGatewayRouteTableAnnouncementResult,
    errors: [],
  } as const);

const deleteTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayVpcAttachment",
    input: Schemas.DeleteTransitGatewayVpcAttachmentRequest,
    output: Schemas.DeleteTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const deleteVerifiedAccessEndpointOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteVerifiedAccessEndpointRequest,
    output: Schemas.DeleteVerifiedAccessEndpointResult,
    errors: [],
  } as const);

const deleteVerifiedAccessGroupOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessGroup",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteVerifiedAccessGroupRequest,
    output: Schemas.DeleteVerifiedAccessGroupResult,
    errors: [],
  } as const);

const deleteVerifiedAccessInstanceOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessInstance",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteVerifiedAccessInstanceRequest,
    output: Schemas.DeleteVerifiedAccessInstanceResult,
    errors: [],
  } as const);

const deleteVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DeleteVerifiedAccessTrustProviderRequest,
    output: Schemas.DeleteVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const deleteVolumeOperation = () =>
  queryOperation({
    name: "DeleteVolume",
    input: Schemas.DeleteVolumeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteVpcOperation = () =>
  queryOperation({
    name: "DeleteVpc",
    input: Schemas.DeleteVpcRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteVpcBlockPublicAccessExclusionOperation = () =>
  queryOperation({
    name: "DeleteVpcBlockPublicAccessExclusion",
    input: Schemas.DeleteVpcBlockPublicAccessExclusionRequest,
    output: Schemas.DeleteVpcBlockPublicAccessExclusionResult,
    errors: [],
  } as const);

const deleteVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "DeleteVpcEncryptionControl",
    input: Schemas.DeleteVpcEncryptionControlRequest,
    output: Schemas.DeleteVpcEncryptionControlResult,
    errors: [],
  } as const);

const deleteVpcEndpointConnectionNotificationsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpointConnectionNotifications",
    input: Schemas.DeleteVpcEndpointConnectionNotificationsRequest,
    output: Schemas.DeleteVpcEndpointConnectionNotificationsResult,
    errors: [],
  } as const);

const deleteVpcEndpointServiceConfigurationsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpointServiceConfigurations",
    input: Schemas.DeleteVpcEndpointServiceConfigurationsRequest,
    output: Schemas.DeleteVpcEndpointServiceConfigurationsResult,
    errors: [],
  } as const);

const deleteVpcEndpointsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpoints",
    input: Schemas.DeleteVpcEndpointsRequest,
    output: Schemas.DeleteVpcEndpointsResult,
    errors: [],
  } as const);

const deleteVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "DeleteVpcPeeringConnection",
    input: Schemas.DeleteVpcPeeringConnectionRequest,
    output: Schemas.DeleteVpcPeeringConnectionResult,
    errors: [],
  } as const);

const deleteVpnConcentratorOperation = () =>
  queryOperation({
    name: "DeleteVpnConcentrator",
    input: Schemas.DeleteVpnConcentratorRequest,
    output: Schemas.DeleteVpnConcentratorResult,
    errors: [],
  } as const);

const deleteVpnConnectionOperation = () =>
  queryOperation({
    name: "DeleteVpnConnection",
    input: Schemas.DeleteVpnConnectionRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteVpnConnectionRouteOperation = () =>
  queryOperation({
    name: "DeleteVpnConnectionRoute",
    input: Schemas.DeleteVpnConnectionRouteRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteVpnGatewayOperation = () =>
  queryOperation({
    name: "DeleteVpnGateway",
    input: Schemas.DeleteVpnGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deprovisionByoipCidrOperation = () =>
  queryOperation({
    name: "DeprovisionByoipCidr",
    input: Schemas.DeprovisionByoipCidrRequest,
    output: Schemas.DeprovisionByoipCidrResult,
    errors: [],
  } as const);

const deprovisionIpamByoasnOperation = () =>
  queryOperation({
    name: "DeprovisionIpamByoasn",
    input: Schemas.DeprovisionIpamByoasnRequest,
    output: Schemas.DeprovisionIpamByoasnResult,
    errors: [],
  } as const);

const deprovisionIpamPoolCidrOperation = () =>
  queryOperation({
    name: "DeprovisionIpamPoolCidr",
    input: Schemas.DeprovisionIpamPoolCidrRequest,
    output: Schemas.DeprovisionIpamPoolCidrResult,
    errors: [],
  } as const);

const deprovisionPublicIpv4PoolCidrOperation = () =>
  queryOperation({
    name: "DeprovisionPublicIpv4PoolCidr",
    input: Schemas.DeprovisionPublicIpv4PoolCidrRequest,
    output: Schemas.DeprovisionPublicIpv4PoolCidrResult,
    errors: [],
  } as const);

const deregisterImageOperation = () =>
  queryOperation({
    name: "DeregisterImage",
    input: Schemas.DeregisterImageRequest,
    output: Schemas.DeregisterImageResult,
    errors: [],
  } as const);

const deregisterInstanceEventNotificationAttributesOperation = () =>
  queryOperation({
    name: "DeregisterInstanceEventNotificationAttributes",
    input: Schemas.DeregisterInstanceEventNotificationAttributesRequest,
    output: Schemas.DeregisterInstanceEventNotificationAttributesResult,
    errors: [],
  } as const);

const deregisterTransitGatewayMulticastGroupMembersOperation = () =>
  queryOperation({
    name: "DeregisterTransitGatewayMulticastGroupMembers",
    input: Schemas.DeregisterTransitGatewayMulticastGroupMembersRequest,
    output: Schemas.DeregisterTransitGatewayMulticastGroupMembersResult,
    errors: [],
  } as const);

const deregisterTransitGatewayMulticastGroupSourcesOperation = () =>
  queryOperation({
    name: "DeregisterTransitGatewayMulticastGroupSources",
    input: Schemas.DeregisterTransitGatewayMulticastGroupSourcesRequest,
    output: Schemas.DeregisterTransitGatewayMulticastGroupSourcesResult,
    errors: [],
  } as const);

const describeAccountAttributesOperation = () =>
  queryOperation({
    name: "DescribeAccountAttributes",
    input: Schemas.DescribeAccountAttributesRequest,
    output: Schemas.DescribeAccountAttributesResult,
    errors: [],
  } as const);

const describeAccountVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "DescribeAccountVpcEncryptionControl",
    input: Schemas.DescribeAccountVpcEncryptionControlRequest,
    output: Schemas.DescribeAccountVpcEncryptionControlResult,
    errors: [],
  } as const);

const describeAddressTransfersOperation = () =>
  queryOperation({
    name: "DescribeAddressTransfers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeAddressTransfersRequest,
    output: Schemas.DescribeAddressTransfersResult,
    errors: [],
  } as const);

const describeAddressesOperation = () =>
  queryOperation({
    name: "DescribeAddresses",
    input: Schemas.DescribeAddressesRequest,
    output: Schemas.DescribeAddressesResult,
    errors: [],
  } as const);

const describeAddressesAttributeOperation = () =>
  queryOperation({
    name: "DescribeAddressesAttribute",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeAddressesAttributeRequest,
    output: Schemas.DescribeAddressesAttributeResult,
    errors: [],
  } as const);

const describeAggregateIdFormatOperation = () =>
  queryOperation({
    name: "DescribeAggregateIdFormat",
    input: Schemas.DescribeAggregateIdFormatRequest,
    output: Schemas.DescribeAggregateIdFormatResult,
    errors: [],
  } as const);

const describeApplicationStatusOperation = () =>
  queryOperation({
    name: "DescribeApplicationStatus",
    input: Schemas.DescribeApplicationStatusRequest,
    output: Schemas.DescribeApplicationStatusResult,
    errors: [],
  } as const);

const describeApplicationStatusCheckAssociationsOperation = () =>
  queryOperation({
    name: "DescribeApplicationStatusCheckAssociations",
    input: Schemas.DescribeApplicationStatusCheckAssociationsRequest,
    output: Schemas.DescribeApplicationStatusCheckAssociationsResult,
    errors: [],
  } as const);

const describeApplicationStatusChecksOperation = () =>
  queryOperation({
    name: "DescribeApplicationStatusChecks",
    input: Schemas.DescribeApplicationStatusChecksRequest,
    output: Schemas.DescribeApplicationStatusChecksResult,
    errors: [],
  } as const);

const describeAvailabilityZonesOperation = () =>
  queryOperation({
    name: "DescribeAvailabilityZones",
    input: Schemas.DescribeAvailabilityZonesRequest,
    output: Schemas.DescribeAvailabilityZonesResult,
    errors: [],
  } as const);

const describeAwsNetworkPerformanceMetricSubscriptionsOperation = () =>
  queryOperation({
    name: "DescribeAwsNetworkPerformanceMetricSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeAwsNetworkPerformanceMetricSubscriptionsRequest,
    output: Schemas.DescribeAwsNetworkPerformanceMetricSubscriptionsResult,
    errors: [],
  } as const);

const describeBundleTasksOperation = () =>
  queryOperation({
    name: "DescribeBundleTasks",
    input: Schemas.DescribeBundleTasksRequest,
    output: Schemas.DescribeBundleTasksResult,
    errors: [],
  } as const);

const describeByoipCidrsOperation = () =>
  queryOperation({
    name: "DescribeByoipCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeByoipCidrsRequest,
    output: Schemas.DescribeByoipCidrsResult,
    errors: [],
  } as const);

const describeCapacityBlockExtensionHistoryOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockExtensionHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityBlockExtensionHistoryRequest,
    output: Schemas.DescribeCapacityBlockExtensionHistoryResult,
    errors: [],
  } as const);

const describeCapacityBlockExtensionOfferingsOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockExtensionOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityBlockExtensionOfferingsRequest,
    output: Schemas.DescribeCapacityBlockExtensionOfferingsResult,
    errors: [],
  } as const);

const describeCapacityBlockOfferingsOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityBlockOfferingsRequest,
    output: Schemas.DescribeCapacityBlockOfferingsResult,
    errors: [],
  } as const);

const describeCapacityBlockStatusOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityBlockStatusRequest,
    output: Schemas.DescribeCapacityBlockStatusResult,
    errors: [],
  } as const);

const describeCapacityBlocksOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlocks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityBlocksRequest,
    output: Schemas.DescribeCapacityBlocksResult,
    errors: [],
  } as const);

const describeCapacityManagerDataExportsOperation = () =>
  queryOperation({
    name: "DescribeCapacityManagerDataExports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityManagerDataExportsRequest,
    output: Schemas.DescribeCapacityManagerDataExportsResult,
    errors: [],
  } as const);

const describeCapacityReservationBillingRequestsOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationBillingRequests",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityReservationBillingRequestsRequest,
    output: Schemas.DescribeCapacityReservationBillingRequestsResult,
    errors: [],
  } as const);

const describeCapacityReservationCancellationQuotesOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationCancellationQuotes",
    input: Schemas.DescribeCapacityReservationCancellationQuotesRequest,
    output: Schemas.DescribeCapacityReservationCancellationQuotesResult,
    errors: [],
  } as const);

const describeCapacityReservationDateChangeQuotesOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationDateChangeQuotes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityReservationDateChangeQuotesRequest,
    output: Schemas.DescribeCapacityReservationDateChangeQuotesResult,
    errors: [],
  } as const);

const describeCapacityReservationFleetsOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationFleets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityReservationFleetsRequest,
    output: Schemas.DescribeCapacityReservationFleetsResult,
    errors: [],
  } as const);

const describeCapacityReservationTopologyOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationTopology",
    input: Schemas.DescribeCapacityReservationTopologyRequest,
    output: Schemas.DescribeCapacityReservationTopologyResult,
    errors: [],
  } as const);

const describeCapacityReservationsOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCapacityReservationsRequest,
    output: Schemas.DescribeCapacityReservationsResult,
    errors: [],
  } as const);

const describeCarrierGatewaysOperation = () =>
  queryOperation({
    name: "DescribeCarrierGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCarrierGatewaysRequest,
    output: Schemas.DescribeCarrierGatewaysResult,
    errors: [],
  } as const);

const describeClassicLinkInstancesOperation = () =>
  queryOperation({
    name: "DescribeClassicLinkInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeClassicLinkInstancesRequest,
    output: Schemas.DescribeClassicLinkInstancesResult,
    errors: [],
  } as const);

const describeClientVpnAuthorizationRulesOperation = () =>
  queryOperation({
    name: "DescribeClientVpnAuthorizationRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeClientVpnAuthorizationRulesRequest,
    output: Schemas.DescribeClientVpnAuthorizationRulesResult,
    errors: [],
  } as const);

const describeClientVpnConnectionsOperation = () =>
  queryOperation({
    name: "DescribeClientVpnConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeClientVpnConnectionsRequest,
    output: Schemas.DescribeClientVpnConnectionsResult,
    errors: [],
  } as const);

const describeClientVpnEndpointsOperation = () =>
  queryOperation({
    name: "DescribeClientVpnEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeClientVpnEndpointsRequest,
    output: Schemas.DescribeClientVpnEndpointsResult,
    errors: [],
  } as const);

const describeClientVpnRoutesOperation = () =>
  queryOperation({
    name: "DescribeClientVpnRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeClientVpnRoutesRequest,
    output: Schemas.DescribeClientVpnRoutesResult,
    errors: [],
  } as const);

const describeClientVpnTargetNetworksOperation = () =>
  queryOperation({
    name: "DescribeClientVpnTargetNetworks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeClientVpnTargetNetworksRequest,
    output: Schemas.DescribeClientVpnTargetNetworksResult,
    errors: [],
  } as const);

const describeCoipPoolsOperation = () =>
  queryOperation({
    name: "DescribeCoipPools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeCoipPoolsRequest,
    output: Schemas.DescribeCoipPoolsResult,
    errors: [],
  } as const);

const describeConversionTasksOperation = () =>
  queryOperation({
    name: "DescribeConversionTasks",
    input: Schemas.DescribeConversionTasksRequest,
    output: Schemas.DescribeConversionTasksResult,
    errors: [],
  } as const);

const describeCustomerGatewaysOperation = () =>
  queryOperation({
    name: "DescribeCustomerGateways",
    input: Schemas.DescribeCustomerGatewaysRequest,
    output: Schemas.DescribeCustomerGatewaysResult,
    errors: [],
  } as const);

const describeDeclarativePoliciesReportsOperation = () =>
  queryOperation({
    name: "DescribeDeclarativePoliciesReports",
    input: Schemas.DescribeDeclarativePoliciesReportsRequest,
    output: Schemas.DescribeDeclarativePoliciesReportsResult,
    errors: [],
  } as const);

const describeDhcpOptionsOperation = () =>
  queryOperation({
    name: "DescribeDhcpOptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeDhcpOptionsRequest,
    output: Schemas.DescribeDhcpOptionsResult,
    errors: [],
  } as const);

const describeEgressOnlyInternetGatewaysOperation = () =>
  queryOperation({
    name: "DescribeEgressOnlyInternetGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeEgressOnlyInternetGatewaysRequest,
    output: Schemas.DescribeEgressOnlyInternetGatewaysResult,
    errors: [],
  } as const);

const describeElasticGpusOperation = () =>
  queryOperation({
    name: "DescribeElasticGpus",
    input: Schemas.DescribeElasticGpusRequest,
    output: Schemas.DescribeElasticGpusResult,
    errors: [],
  } as const);

const describeExportImageTasksOperation = () =>
  queryOperation({
    name: "DescribeExportImageTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeExportImageTasksRequest,
    output: Schemas.DescribeExportImageTasksResult,
    errors: [],
  } as const);

const describeExportTasksOperation = () =>
  queryOperation({
    name: "DescribeExportTasks",
    input: Schemas.DescribeExportTasksRequest,
    output: Schemas.DescribeExportTasksResult,
    errors: [],
  } as const);

const describeFastLaunchImagesOperation = () =>
  queryOperation({
    name: "DescribeFastLaunchImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeFastLaunchImagesRequest,
    output: Schemas.DescribeFastLaunchImagesResult,
    errors: [],
  } as const);

const describeFastSnapshotRestoresOperation = () =>
  queryOperation({
    name: "DescribeFastSnapshotRestores",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeFastSnapshotRestoresRequest,
    output: Schemas.DescribeFastSnapshotRestoresResult,
    errors: [],
  } as const);

const describeFleetHistoryOperation = () =>
  queryOperation({
    name: "DescribeFleetHistory",
    input: Schemas.DescribeFleetHistoryRequest,
    output: Schemas.DescribeFleetHistoryResult,
    errors: [],
  } as const);

const describeFleetInstancesOperation = () =>
  queryOperation({
    name: "DescribeFleetInstances",
    input: Schemas.DescribeFleetInstancesRequest,
    output: Schemas.DescribeFleetInstancesResult,
    errors: [],
  } as const);

const describeFleetsOperation = () =>
  queryOperation({
    name: "DescribeFleets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeFleetsRequest,
    output: Schemas.DescribeFleetsResult,
    errors: [],
  } as const);

const describeFlowLogsOperation = () =>
  queryOperation({
    name: "DescribeFlowLogs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeFlowLogsRequest,
    output: Schemas.DescribeFlowLogsResult,
    errors: [],
  } as const);

const describeFpgaImageAttributeOperation = () =>
  queryOperation({
    name: "DescribeFpgaImageAttribute",
    input: Schemas.DescribeFpgaImageAttributeRequest,
    output: Schemas.DescribeFpgaImageAttributeResult,
    errors: [],
  } as const);

const describeFpgaImagesOperation = () =>
  queryOperation({
    name: "DescribeFpgaImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeFpgaImagesRequest,
    output: Schemas.DescribeFpgaImagesResult,
    errors: [],
  } as const);

const describeHostReservationOfferingsOperation = () =>
  queryOperation({
    name: "DescribeHostReservationOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeHostReservationOfferingsRequest,
    output: Schemas.DescribeHostReservationOfferingsResult,
    errors: [],
  } as const);

const describeHostReservationsOperation = () =>
  queryOperation({
    name: "DescribeHostReservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeHostReservationsRequest,
    output: Schemas.DescribeHostReservationsResult,
    errors: [],
  } as const);

const describeHostsOperation = () =>
  queryOperation({
    name: "DescribeHosts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeHostsRequest,
    output: Schemas.DescribeHostsResult,
    errors: [],
  } as const);

const describeIamInstanceProfileAssociationsOperation = () =>
  queryOperation({
    name: "DescribeIamInstanceProfileAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIamInstanceProfileAssociationsRequest,
    output: Schemas.DescribeIamInstanceProfileAssociationsResult,
    errors: [],
  } as const);

const describeIdFormatOperation = () =>
  queryOperation({
    name: "DescribeIdFormat",
    input: Schemas.DescribeIdFormatRequest,
    output: Schemas.DescribeIdFormatResult,
    errors: [],
  } as const);

const describeIdentityIdFormatOperation = () =>
  queryOperation({
    name: "DescribeIdentityIdFormat",
    input: Schemas.DescribeIdentityIdFormatRequest,
    output: Schemas.DescribeIdentityIdFormatResult,
    errors: [],
  } as const);

const describeImageAttributeOperation = () =>
  queryOperation({
    name: "DescribeImageAttribute",
    input: Schemas.DescribeImageAttributeRequest,
    output: Schemas.ImageAttribute,
    errors: [],
  } as const);

const describeImageReferencesOperation = () =>
  queryOperation({
    name: "DescribeImageReferences",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeImageReferencesRequest,
    output: Schemas.DescribeImageReferencesResult,
    errors: [],
  } as const);

const describeImageUsageReportEntriesOperation = () =>
  queryOperation({
    name: "DescribeImageUsageReportEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeImageUsageReportEntriesRequest,
    output: Schemas.DescribeImageUsageReportEntriesResult,
    errors: [],
  } as const);

const describeImageUsageReportsOperation = () =>
  queryOperation({
    name: "DescribeImageUsageReports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeImageUsageReportsRequest,
    output: Schemas.DescribeImageUsageReportsResult,
    errors: [],
  } as const);

const describeImagesOperation = () =>
  queryOperation({
    name: "DescribeImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeImagesRequest,
    output: Schemas.DescribeImagesResult,
    errors: [],
  } as const);

const describeImportImageTasksOperation = () =>
  queryOperation({
    name: "DescribeImportImageTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeImportImageTasksRequest,
    output: Schemas.DescribeImportImageTasksResult,
    errors: [],
  } as const);

const describeImportSnapshotTasksOperation = () =>
  queryOperation({
    name: "DescribeImportSnapshotTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeImportSnapshotTasksRequest,
    output: Schemas.DescribeImportSnapshotTasksResult,
    errors: [],
  } as const);

const describeInstanceAttributeOperation = () =>
  queryOperation({
    name: "DescribeInstanceAttribute",
    input: Schemas.DescribeInstanceAttributeRequest,
    output: Schemas.InstanceAttribute,
    errors: [],
  } as const);

const describeInstanceConnectEndpointsOperation = () =>
  queryOperation({
    name: "DescribeInstanceConnectEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceConnectEndpointsRequest,
    output: Schemas.DescribeInstanceConnectEndpointsResult,
    errors: [],
  } as const);

const describeInstanceCreditSpecificationsOperation = () =>
  queryOperation({
    name: "DescribeInstanceCreditSpecifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceCreditSpecificationsRequest,
    output: Schemas.DescribeInstanceCreditSpecificationsResult,
    errors: [],
  } as const);

const describeInstanceEventNotificationAttributesOperation = () =>
  queryOperation({
    name: "DescribeInstanceEventNotificationAttributes",
    input: Schemas.DescribeInstanceEventNotificationAttributesRequest,
    output: Schemas.DescribeInstanceEventNotificationAttributesResult,
    errors: [],
  } as const);

const describeInstanceEventWindowsOperation = () =>
  queryOperation({
    name: "DescribeInstanceEventWindows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceEventWindowsRequest,
    output: Schemas.DescribeInstanceEventWindowsResult,
    errors: [],
  } as const);

const describeInstanceImageMetadataOperation = () =>
  queryOperation({
    name: "DescribeInstanceImageMetadata",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceImageMetadataRequest,
    output: Schemas.DescribeInstanceImageMetadataResult,
    errors: [],
  } as const);

const describeInstanceSqlHaHistoryStatesOperation = () =>
  queryOperation({
    name: "DescribeInstanceSqlHaHistoryStates",
    input: Schemas.DescribeInstanceSqlHaHistoryStatesRequest,
    output: Schemas.DescribeInstanceSqlHaHistoryStatesResult,
    errors: [],
  } as const);

const describeInstanceSqlHaStatesOperation = () =>
  queryOperation({
    name: "DescribeInstanceSqlHaStates",
    input: Schemas.DescribeInstanceSqlHaStatesRequest,
    output: Schemas.DescribeInstanceSqlHaStatesResult,
    errors: [],
  } as const);

const describeInstanceStatusOperation = () =>
  queryOperation({
    name: "DescribeInstanceStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceStatusRequest,
    output: Schemas.DescribeInstanceStatusResult,
    errors: [],
  } as const);

const describeInstanceTopologyOperation = () =>
  queryOperation({
    name: "DescribeInstanceTopology",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceTopologyRequest,
    output: Schemas.DescribeInstanceTopologyResult,
    errors: [],
  } as const);

const describeInstanceTypeOfferingsOperation = () =>
  queryOperation({
    name: "DescribeInstanceTypeOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceTypeOfferingsRequest,
    output: Schemas.DescribeInstanceTypeOfferingsResult,
    errors: [],
  } as const);

const describeInstanceTypesOperation = () =>
  queryOperation({
    name: "DescribeInstanceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceTypesRequest,
    output: Schemas.DescribeInstanceTypesResult,
    errors: [],
  } as const);

const describeInstancesOperation = () =>
  queryOperation({
    name: "DescribeInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstancesRequest,
    output: Schemas.DescribeInstancesResult,
    errors: [],
  } as const);

const describeInternetGatewaysOperation = () =>
  queryOperation({
    name: "DescribeInternetGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInternetGatewaysRequest,
    output: Schemas.DescribeInternetGatewaysResult,
    errors: [],
  } as const);

const describeIpamByoasnOperation = () =>
  queryOperation({
    name: "DescribeIpamByoasn",
    input: Schemas.DescribeIpamByoasnRequest,
    output: Schemas.DescribeIpamByoasnResult,
    errors: [],
  } as const);

const describeIpamExternalResourceVerificationTokensOperation = () =>
  queryOperation({
    name: "DescribeIpamExternalResourceVerificationTokens",
    input: Schemas.DescribeIpamExternalResourceVerificationTokensRequest,
    output: Schemas.DescribeIpamExternalResourceVerificationTokensResult,
    errors: [],
  } as const);

const describeIpamInternetRegistryAssociationsOperation = () =>
  queryOperation({
    name: "DescribeIpamInternetRegistryAssociations",
    input: Schemas.DescribeIpamInternetRegistryAssociationsRequest,
    output: Schemas.DescribeIpamInternetRegistryAssociationsResult,
    errors: [],
  } as const);

const describeIpamPoliciesOperation = () =>
  queryOperation({
    name: "DescribeIpamPolicies",
    input: Schemas.DescribeIpamPoliciesRequest,
    output: Schemas.DescribeIpamPoliciesResult,
    errors: [],
  } as const);

const describeIpamPoolAllocationsOperation = () =>
  queryOperation({
    name: "DescribeIpamPoolAllocations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamPoolAllocationsRequest,
    output: Schemas.DescribeIpamPoolAllocationsResult,
    errors: [],
  } as const);

const describeIpamPoolsOperation = () =>
  queryOperation({
    name: "DescribeIpamPools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamPoolsRequest,
    output: Schemas.DescribeIpamPoolsResult,
    errors: [],
  } as const);

const describeIpamPrefixListResolverTargetsOperation = () =>
  queryOperation({
    name: "DescribeIpamPrefixListResolverTargets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamPrefixListResolverTargetsRequest,
    output: Schemas.DescribeIpamPrefixListResolverTargetsResult,
    errors: [],
  } as const);

const describeIpamPrefixListResolversOperation = () =>
  queryOperation({
    name: "DescribeIpamPrefixListResolvers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamPrefixListResolversRequest,
    output: Schemas.DescribeIpamPrefixListResolversResult,
    errors: [],
  } as const);

const describeIpamResourceDiscoveriesOperation = () =>
  queryOperation({
    name: "DescribeIpamResourceDiscoveries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamResourceDiscoveriesRequest,
    output: Schemas.DescribeIpamResourceDiscoveriesResult,
    errors: [],
  } as const);

const describeIpamResourceDiscoveryAssociationsOperation = () =>
  queryOperation({
    name: "DescribeIpamResourceDiscoveryAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamResourceDiscoveryAssociationsRequest,
    output: Schemas.DescribeIpamResourceDiscoveryAssociationsResult,
    errors: [],
  } as const);

const describeIpamScopesOperation = () =>
  queryOperation({
    name: "DescribeIpamScopes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamScopesRequest,
    output: Schemas.DescribeIpamScopesResult,
    errors: [],
  } as const);

const describeIpamsOperation = () =>
  queryOperation({
    name: "DescribeIpams",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpamsRequest,
    output: Schemas.DescribeIpamsResult,
    errors: [],
  } as const);

const describeIpv6PoolsOperation = () =>
  queryOperation({
    name: "DescribeIpv6Pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeIpv6PoolsRequest,
    output: Schemas.DescribeIpv6PoolsResult,
    errors: [],
  } as const);

const describeKeyPairsOperation = () =>
  queryOperation({
    name: "DescribeKeyPairs",
    input: Schemas.DescribeKeyPairsRequest,
    output: Schemas.DescribeKeyPairsResult,
    errors: [],
  } as const);

const describeLaunchTemplateVersionsOperation = () =>
  queryOperation({
    name: "DescribeLaunchTemplateVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLaunchTemplateVersionsRequest,
    output: Schemas.DescribeLaunchTemplateVersionsResult,
    errors: [],
  } as const);

const describeLaunchTemplatesOperation = () =>
  queryOperation({
    name: "DescribeLaunchTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLaunchTemplatesRequest,
    output: Schemas.DescribeLaunchTemplatesResult,
    errors: [],
  } as const);

const describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperation =
  () =>
    queryOperation({
      name: "DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations",
      pagination: {
        inputToken: "NextToken",
        outputToken: "NextToken",
      },
      input:
        Schemas.DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest,
      output:
        Schemas.DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult,
      errors: [],
    } as const);

const describeLocalGatewayRouteTableVpcAssociationsOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayRouteTableVpcAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLocalGatewayRouteTableVpcAssociationsRequest,
    output: Schemas.DescribeLocalGatewayRouteTableVpcAssociationsResult,
    errors: [],
  } as const);

const describeLocalGatewayRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLocalGatewayRouteTablesRequest,
    output: Schemas.DescribeLocalGatewayRouteTablesResult,
    errors: [],
  } as const);

const describeLocalGatewayVirtualInterfaceGroupsOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayVirtualInterfaceGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLocalGatewayVirtualInterfaceGroupsRequest,
    output: Schemas.DescribeLocalGatewayVirtualInterfaceGroupsResult,
    errors: [],
  } as const);

const describeLocalGatewayVirtualInterfacesOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayVirtualInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLocalGatewayVirtualInterfacesRequest,
    output: Schemas.DescribeLocalGatewayVirtualInterfacesResult,
    errors: [],
  } as const);

const describeLocalGatewaysOperation = () =>
  queryOperation({
    name: "DescribeLocalGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLocalGatewaysRequest,
    output: Schemas.DescribeLocalGatewaysResult,
    errors: [],
  } as const);

const describeLockedSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeLockedSnapshots",
    input: Schemas.DescribeLockedSnapshotsRequest,
    output: Schemas.DescribeLockedSnapshotsResult,
    errors: [],
  } as const);

const describeMacHostsOperation = () =>
  queryOperation({
    name: "DescribeMacHosts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeMacHostsRequest,
    output: Schemas.DescribeMacHostsResult,
    errors: [],
  } as const);

const describeMacModificationTasksOperation = () =>
  queryOperation({
    name: "DescribeMacModificationTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeMacModificationTasksRequest,
    output: Schemas.DescribeMacModificationTasksResult,
    errors: [],
  } as const);

const describeManagedPrefixListsOperation = () =>
  queryOperation({
    name: "DescribeManagedPrefixLists",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeManagedPrefixListsRequest,
    output: Schemas.DescribeManagedPrefixListsResult,
    errors: [],
  } as const);

const describeMovingAddressesOperation = () =>
  queryOperation({
    name: "DescribeMovingAddresses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeMovingAddressesRequest,
    output: Schemas.DescribeMovingAddressesResult,
    errors: [],
  } as const);

const describeNatGatewaysOperation = () =>
  queryOperation({
    name: "DescribeNatGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNatGatewaysRequest,
    output: Schemas.DescribeNatGatewaysResult,
    errors: [],
  } as const);

const describeNetworkAclsOperation = () =>
  queryOperation({
    name: "DescribeNetworkAcls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkAclsRequest,
    output: Schemas.DescribeNetworkAclsResult,
    errors: [],
  } as const);

const describeNetworkInsightsAccessScopeAnalysesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsAccessScopeAnalyses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInsightsAccessScopeAnalysesRequest,
    output: Schemas.DescribeNetworkInsightsAccessScopeAnalysesResult,
    errors: [],
  } as const);

const describeNetworkInsightsAccessScopesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsAccessScopes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInsightsAccessScopesRequest,
    output: Schemas.DescribeNetworkInsightsAccessScopesResult,
    errors: [],
  } as const);

const describeNetworkInsightsAnalysesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsAnalyses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInsightsAnalysesRequest,
    output: Schemas.DescribeNetworkInsightsAnalysesResult,
    errors: [],
  } as const);

const describeNetworkInsightsPathsOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsPaths",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInsightsPathsRequest,
    output: Schemas.DescribeNetworkInsightsPathsResult,
    errors: [],
  } as const);

const describeNetworkInterfaceAttributeOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfaceAttribute",
    input: Schemas.DescribeNetworkInterfaceAttributeRequest,
    output: Schemas.DescribeNetworkInterfaceAttributeResult,
    errors: [],
  } as const);

const describeNetworkInterfacePermissionsOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfacePermissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInterfacePermissionsRequest,
    output: Schemas.DescribeNetworkInterfacePermissionsResult,
    errors: [],
  } as const);

const describeNetworkInterfacesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInterfacesRequest,
    output: Schemas.DescribeNetworkInterfacesResult,
    errors: [],
  } as const);

const describeOutpostLagsOperation = () =>
  queryOperation({
    name: "DescribeOutpostLags",
    input: Schemas.DescribeOutpostLagsRequest,
    output: Schemas.DescribeOutpostLagsResult,
    errors: [],
  } as const);

const describePlacementGroupsOperation = () =>
  queryOperation({
    name: "DescribePlacementGroups",
    input: Schemas.DescribePlacementGroupsRequest,
    output: Schemas.DescribePlacementGroupsResult,
    errors: [],
  } as const);

const describePrefixListsOperation = () =>
  queryOperation({
    name: "DescribePrefixLists",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribePrefixListsRequest,
    output: Schemas.DescribePrefixListsResult,
    errors: [],
  } as const);

const describePrincipalIdFormatOperation = () =>
  queryOperation({
    name: "DescribePrincipalIdFormat",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribePrincipalIdFormatRequest,
    output: Schemas.DescribePrincipalIdFormatResult,
    errors: [],
  } as const);

const describePublicIpv4PoolsOperation = () =>
  queryOperation({
    name: "DescribePublicIpv4Pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribePublicIpv4PoolsRequest,
    output: Schemas.DescribePublicIpv4PoolsResult,
    errors: [],
  } as const);

const describeRegionsOperation = () =>
  queryOperation({
    name: "DescribeRegions",
    input: Schemas.DescribeRegionsRequest,
    output: Schemas.DescribeRegionsResult,
    errors: [],
  } as const);

const describeReplaceRootVolumeTasksOperation = () =>
  queryOperation({
    name: "DescribeReplaceRootVolumeTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeReplaceRootVolumeTasksRequest,
    output: Schemas.DescribeReplaceRootVolumeTasksResult,
    errors: [],
  } as const);

const describeReservedInstancesOperation = () =>
  queryOperation({
    name: "DescribeReservedInstances",
    input: Schemas.DescribeReservedInstancesRequest,
    output: Schemas.DescribeReservedInstancesResult,
    errors: [],
  } as const);

const describeReservedInstancesListingsOperation = () =>
  queryOperation({
    name: "DescribeReservedInstancesListings",
    input: Schemas.DescribeReservedInstancesListingsRequest,
    output: Schemas.DescribeReservedInstancesListingsResult,
    errors: [],
  } as const);

const describeReservedInstancesModificationsOperation = () =>
  queryOperation({
    name: "DescribeReservedInstancesModifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeReservedInstancesModificationsRequest,
    output: Schemas.DescribeReservedInstancesModificationsResult,
    errors: [],
  } as const);

const describeReservedInstancesOfferingsOperation = () =>
  queryOperation({
    name: "DescribeReservedInstancesOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeReservedInstancesOfferingsRequest,
    output: Schemas.DescribeReservedInstancesOfferingsResult,
    errors: [],
  } as const);

const describeRouteServerEndpointsOperation = () =>
  queryOperation({
    name: "DescribeRouteServerEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeRouteServerEndpointsRequest,
    output: Schemas.DescribeRouteServerEndpointsResult,
    errors: [],
  } as const);

const describeRouteServerPeersOperation = () =>
  queryOperation({
    name: "DescribeRouteServerPeers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeRouteServerPeersRequest,
    output: Schemas.DescribeRouteServerPeersResult,
    errors: [],
  } as const);

const describeRouteServersOperation = () =>
  queryOperation({
    name: "DescribeRouteServers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeRouteServersRequest,
    output: Schemas.DescribeRouteServersResult,
    errors: [],
  } as const);

const describeRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeRouteTablesRequest,
    output: Schemas.DescribeRouteTablesResult,
    errors: [],
  } as const);

const describeScheduledInstanceAvailabilityOperation = () =>
  queryOperation({
    name: "DescribeScheduledInstanceAvailability",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeScheduledInstanceAvailabilityRequest,
    output: Schemas.DescribeScheduledInstanceAvailabilityResult,
    errors: [],
  } as const);

const describeScheduledInstancesOperation = () =>
  queryOperation({
    name: "DescribeScheduledInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeScheduledInstancesRequest,
    output: Schemas.DescribeScheduledInstancesResult,
    errors: [],
  } as const);

const describeSecondaryInterfacesOperation = () =>
  queryOperation({
    name: "DescribeSecondaryInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecondaryInterfacesRequest,
    output: Schemas.DescribeSecondaryInterfacesResult,
    errors: [],
  } as const);

const describeSecondaryNetworksOperation = () =>
  queryOperation({
    name: "DescribeSecondaryNetworks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecondaryNetworksRequest,
    output: Schemas.DescribeSecondaryNetworksResult,
    errors: [],
  } as const);

const describeSecondarySubnetsOperation = () =>
  queryOperation({
    name: "DescribeSecondarySubnets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecondarySubnetsRequest,
    output: Schemas.DescribeSecondarySubnetsResult,
    errors: [],
  } as const);

const describeSecurityGroupReferencesOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroupReferences",
    input: Schemas.DescribeSecurityGroupReferencesRequest,
    output: Schemas.DescribeSecurityGroupReferencesResult,
    errors: [],
  } as const);

const describeSecurityGroupRulesOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroupRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecurityGroupRulesRequest,
    output: Schemas.DescribeSecurityGroupRulesResult,
    errors: [],
  } as const);

const describeSecurityGroupVpcAssociationsOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroupVpcAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecurityGroupVpcAssociationsRequest,
    output: Schemas.DescribeSecurityGroupVpcAssociationsResult,
    errors: [],
  } as const);

const describeSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecurityGroupsRequest,
    output: Schemas.DescribeSecurityGroupsResult,
    errors: [],
  } as const);

const describeServiceLinkVirtualInterfacesOperation = () =>
  queryOperation({
    name: "DescribeServiceLinkVirtualInterfaces",
    input: Schemas.DescribeServiceLinkVirtualInterfacesRequest,
    output: Schemas.DescribeServiceLinkVirtualInterfacesResult,
    errors: [],
  } as const);

const describeSnapshotAttributeOperation = () =>
  queryOperation({
    name: "DescribeSnapshotAttribute",
    input: Schemas.DescribeSnapshotAttributeRequest,
    output: Schemas.DescribeSnapshotAttributeResult,
    errors: [],
  } as const);

const describeSnapshotTierStatusOperation = () =>
  queryOperation({
    name: "DescribeSnapshotTierStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSnapshotTierStatusRequest,
    output: Schemas.DescribeSnapshotTierStatusResult,
    errors: [],
  } as const);

const describeSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeSnapshots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSnapshotsRequest,
    output: Schemas.DescribeSnapshotsResult,
    errors: [],
  } as const);

const describeSpotDatafeedSubscriptionOperation = () =>
  queryOperation({
    name: "DescribeSpotDatafeedSubscription",
    input: Schemas.DescribeSpotDatafeedSubscriptionRequest,
    output: Schemas.DescribeSpotDatafeedSubscriptionResult,
    errors: [],
  } as const);

const describeSpotFleetInstancesOperation = () =>
  queryOperation({
    name: "DescribeSpotFleetInstances",
    input: Schemas.DescribeSpotFleetInstancesRequest,
    output: Schemas.DescribeSpotFleetInstancesResponse,
    errors: [],
  } as const);

const describeSpotFleetRequestHistoryOperation = () =>
  queryOperation({
    name: "DescribeSpotFleetRequestHistory",
    input: Schemas.DescribeSpotFleetRequestHistoryRequest,
    output: Schemas.DescribeSpotFleetRequestHistoryResponse,
    errors: [],
  } as const);

const describeSpotFleetRequestsOperation = () =>
  queryOperation({
    name: "DescribeSpotFleetRequests",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSpotFleetRequestsRequest,
    output: Schemas.DescribeSpotFleetRequestsResponse,
    errors: [],
  } as const);

const describeSpotInstanceRequestsOperation = () =>
  queryOperation({
    name: "DescribeSpotInstanceRequests",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSpotInstanceRequestsRequest,
    output: Schemas.DescribeSpotInstanceRequestsResult,
    errors: [],
  } as const);

const describeSpotPriceHistoryOperation = () =>
  queryOperation({
    name: "DescribeSpotPriceHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSpotPriceHistoryRequest,
    output: Schemas.DescribeSpotPriceHistoryResult,
    errors: [],
  } as const);

const describeStaleSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeStaleSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeStaleSecurityGroupsRequest,
    output: Schemas.DescribeStaleSecurityGroupsResult,
    errors: [],
  } as const);

const describeStoreImageTasksOperation = () =>
  queryOperation({
    name: "DescribeStoreImageTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeStoreImageTasksRequest,
    output: Schemas.DescribeStoreImageTasksResult,
    errors: [],
  } as const);

const describeSubnetsOperation = () =>
  queryOperation({
    name: "DescribeSubnets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSubnetsRequest,
    output: Schemas.DescribeSubnetsResult,
    errors: [],
  } as const);

const describeTagsOperation = () =>
  queryOperation({
    name: "DescribeTags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTagsRequest,
    output: Schemas.DescribeTagsResult,
    errors: [],
  } as const);

const describeTrafficMirrorFilterRulesOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorFilterRules",
    input: Schemas.DescribeTrafficMirrorFilterRulesRequest,
    output: Schemas.DescribeTrafficMirrorFilterRulesResult,
    errors: [],
  } as const);

const describeTrafficMirrorFiltersOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorFilters",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTrafficMirrorFiltersRequest,
    output: Schemas.DescribeTrafficMirrorFiltersResult,
    errors: [],
  } as const);

const describeTrafficMirrorSessionsOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorSessions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTrafficMirrorSessionsRequest,
    output: Schemas.DescribeTrafficMirrorSessionsResult,
    errors: [],
  } as const);

const describeTrafficMirrorTargetsOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorTargets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTrafficMirrorTargetsRequest,
    output: Schemas.DescribeTrafficMirrorTargetsResult,
    errors: [],
  } as const);

const describeTransitGatewayAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayAttachmentsRequest,
    output: Schemas.DescribeTransitGatewayAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewayConnectPeersOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayConnectPeers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayConnectPeersRequest,
    output: Schemas.DescribeTransitGatewayConnectPeersResult,
    errors: [],
  } as const);

const describeTransitGatewayConnectsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayConnects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayConnectsRequest,
    output: Schemas.DescribeTransitGatewayConnectsResult,
    errors: [],
  } as const);

const describeTransitGatewayMeteringPoliciesOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayMeteringPolicies",
    input: Schemas.DescribeTransitGatewayMeteringPoliciesRequest,
    output: Schemas.DescribeTransitGatewayMeteringPoliciesResult,
    errors: [],
  } as const);

const describeTransitGatewayMulticastDomainsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayMulticastDomains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayMulticastDomainsRequest,
    output: Schemas.DescribeTransitGatewayMulticastDomainsResult,
    errors: [],
  } as const);

const describeTransitGatewayPeeringAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayPeeringAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayPeeringAttachmentsRequest,
    output: Schemas.DescribeTransitGatewayPeeringAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewayPolicyTablesOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayPolicyTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayPolicyTablesRequest,
    output: Schemas.DescribeTransitGatewayPolicyTablesResult,
    errors: [],
  } as const);

const describeTransitGatewayRouteTableAnnouncementsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayRouteTableAnnouncements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayRouteTableAnnouncementsRequest,
    output: Schemas.DescribeTransitGatewayRouteTableAnnouncementsResult,
    errors: [],
  } as const);

const describeTransitGatewayRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayRouteTablesRequest,
    output: Schemas.DescribeTransitGatewayRouteTablesResult,
    errors: [],
  } as const);

const describeTransitGatewayVpcAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayVpcAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewayVpcAttachmentsRequest,
    output: Schemas.DescribeTransitGatewayVpcAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewaysOperation = () =>
  queryOperation({
    name: "DescribeTransitGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTransitGatewaysRequest,
    output: Schemas.DescribeTransitGatewaysResult,
    errors: [],
  } as const);

const describeTrunkInterfaceAssociationsOperation = () =>
  queryOperation({
    name: "DescribeTrunkInterfaceAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTrunkInterfaceAssociationsRequest,
    output: Schemas.DescribeTrunkInterfaceAssociationsResult,
    errors: [],
  } as const);

const describeVerifiedAccessEndpointsOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVerifiedAccessEndpointsRequest,
    output: Schemas.DescribeVerifiedAccessEndpointsResult,
    errors: [],
  } as const);

const describeVerifiedAccessGroupsOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVerifiedAccessGroupsRequest,
    output: Schemas.DescribeVerifiedAccessGroupsResult,
    errors: [],
  } as const);

const describeVerifiedAccessInstanceLoggingConfigurationsOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessInstanceLoggingConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVerifiedAccessInstanceLoggingConfigurationsRequest,
    output: Schemas.DescribeVerifiedAccessInstanceLoggingConfigurationsResult,
    errors: [],
  } as const);

const describeVerifiedAccessInstancesOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVerifiedAccessInstancesRequest,
    output: Schemas.DescribeVerifiedAccessInstancesResult,
    errors: [],
  } as const);

const describeVerifiedAccessTrustProvidersOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessTrustProviders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVerifiedAccessTrustProvidersRequest,
    output: Schemas.DescribeVerifiedAccessTrustProvidersResult,
    errors: [],
  } as const);

const describeVolumeAttributeOperation = () =>
  queryOperation({
    name: "DescribeVolumeAttribute",
    input: Schemas.DescribeVolumeAttributeRequest,
    output: Schemas.DescribeVolumeAttributeResult,
    errors: [],
  } as const);

const describeVolumeStatusOperation = () =>
  queryOperation({
    name: "DescribeVolumeStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVolumeStatusRequest,
    output: Schemas.DescribeVolumeStatusResult,
    errors: [],
  } as const);

const describeVolumesOperation = () =>
  queryOperation({
    name: "DescribeVolumes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVolumesRequest,
    output: Schemas.DescribeVolumesResult,
    errors: [],
  } as const);

const describeVolumesModificationsOperation = () =>
  queryOperation({
    name: "DescribeVolumesModifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVolumesModificationsRequest,
    output: Schemas.DescribeVolumesModificationsResult,
    errors: [],
  } as const);

const describeVpcAttributeOperation = () =>
  queryOperation({
    name: "DescribeVpcAttribute",
    input: Schemas.DescribeVpcAttributeRequest,
    output: Schemas.DescribeVpcAttributeResult,
    errors: [],
  } as const);

const describeVpcBlockPublicAccessExclusionsOperation = () =>
  queryOperation({
    name: "DescribeVpcBlockPublicAccessExclusions",
    input: Schemas.DescribeVpcBlockPublicAccessExclusionsRequest,
    output: Schemas.DescribeVpcBlockPublicAccessExclusionsResult,
    errors: [],
  } as const);

const describeVpcBlockPublicAccessOptionsOperation = () =>
  queryOperation({
    name: "DescribeVpcBlockPublicAccessOptions",
    input: Schemas.DescribeVpcBlockPublicAccessOptionsRequest,
    output: Schemas.DescribeVpcBlockPublicAccessOptionsResult,
    errors: [],
  } as const);

const describeVpcClassicLinkOperation = () =>
  queryOperation({
    name: "DescribeVpcClassicLink",
    input: Schemas.DescribeVpcClassicLinkRequest,
    output: Schemas.DescribeVpcClassicLinkResult,
    errors: [],
  } as const);

const describeVpcClassicLinkDnsSupportOperation = () =>
  queryOperation({
    name: "DescribeVpcClassicLinkDnsSupport",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcClassicLinkDnsSupportRequest,
    output: Schemas.DescribeVpcClassicLinkDnsSupportResult,
    errors: [],
  } as const);

const describeVpcEncryptionControlsOperation = () =>
  queryOperation({
    name: "DescribeVpcEncryptionControls",
    input: Schemas.DescribeVpcEncryptionControlsRequest,
    output: Schemas.DescribeVpcEncryptionControlsResult,
    errors: [],
  } as const);

const describeVpcEndpointAssociationsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointAssociations",
    input: Schemas.DescribeVpcEndpointAssociationsRequest,
    output: Schemas.DescribeVpcEndpointAssociationsResult,
    errors: [],
  } as const);

const describeVpcEndpointConnectionNotificationsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointConnectionNotifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcEndpointConnectionNotificationsRequest,
    output: Schemas.DescribeVpcEndpointConnectionNotificationsResult,
    errors: [],
  } as const);

const describeVpcEndpointConnectionsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcEndpointConnectionsRequest,
    output: Schemas.DescribeVpcEndpointConnectionsResult,
    errors: [],
  } as const);

const describeVpcEndpointServiceConfigurationsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointServiceConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcEndpointServiceConfigurationsRequest,
    output: Schemas.DescribeVpcEndpointServiceConfigurationsResult,
    errors: [],
  } as const);

const describeVpcEndpointServicePermissionsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointServicePermissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcEndpointServicePermissionsRequest,
    output: Schemas.DescribeVpcEndpointServicePermissionsResult,
    errors: [],
  } as const);

const describeVpcEndpointServicesOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointServices",
    input: Schemas.DescribeVpcEndpointServicesRequest,
    output: Schemas.DescribeVpcEndpointServicesResult,
    errors: [],
  } as const);

const describeVpcEndpointsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcEndpointsRequest,
    output: Schemas.DescribeVpcEndpointsResult,
    errors: [],
  } as const);

const describeVpcPeeringConnectionsOperation = () =>
  queryOperation({
    name: "DescribeVpcPeeringConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcPeeringConnectionsRequest,
    output: Schemas.DescribeVpcPeeringConnectionsResult,
    errors: [],
  } as const);

const describeVpcsOperation = () =>
  queryOperation({
    name: "DescribeVpcs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcsRequest,
    output: Schemas.DescribeVpcsResult,
    errors: [],
  } as const);

const describeVpnConcentratorsOperation = () =>
  queryOperation({
    name: "DescribeVpnConcentrators",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpnConcentratorsRequest,
    output: Schemas.DescribeVpnConcentratorsResult,
    errors: [],
  } as const);

const describeVpnConnectionsOperation = () =>
  queryOperation({
    name: "DescribeVpnConnections",
    input: Schemas.DescribeVpnConnectionsRequest,
    output: Schemas.DescribeVpnConnectionsResult,
    errors: [],
  } as const);

const describeVpnGatewaysOperation = () =>
  queryOperation({
    name: "DescribeVpnGateways",
    input: Schemas.DescribeVpnGatewaysRequest,
    output: Schemas.DescribeVpnGatewaysResult,
    errors: [],
  } as const);

const detachClassicLinkVpcOperation = () =>
  queryOperation({
    name: "DetachClassicLinkVpc",
    input: Schemas.DetachClassicLinkVpcRequest,
    output: Schemas.DetachClassicLinkVpcResult,
    errors: [],
  } as const);

const detachImageWatermarkOperation = () =>
  queryOperation({
    name: "DetachImageWatermark",
    input: Schemas.DetachImageWatermarkRequest,
    output: Schemas.DetachImageWatermarkResult,
    errors: [],
  } as const);

const detachInternetGatewayOperation = () =>
  queryOperation({
    name: "DetachInternetGateway",
    input: Schemas.DetachInternetGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const detachNetworkInterfaceOperation = () =>
  queryOperation({
    name: "DetachNetworkInterface",
    input: Schemas.DetachNetworkInterfaceRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const detachVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "DetachVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DetachVerifiedAccessTrustProviderRequest,
    output: Schemas.DetachVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const detachVolumeOperation = () =>
  queryOperation({
    name: "DetachVolume",
    input: Schemas.DetachVolumeRequest,
    output: Schemas.VolumeAttachment1,
    errors: [],
  } as const);

const detachVpnGatewayOperation = () =>
  queryOperation({
    name: "DetachVpnGateway",
    input: Schemas.DetachVpnGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const disableAddressTransferOperation = () =>
  queryOperation({
    name: "DisableAddressTransfer",
    input: Schemas.DisableAddressTransferRequest,
    output: Schemas.DisableAddressTransferResult,
    errors: [],
  } as const);

const disableAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "DisableAllowedImagesSettings",
    input: Schemas.DisableAllowedImagesSettingsRequest,
    output: Schemas.DisableAllowedImagesSettingsResult,
    errors: [],
  } as const);

const disableApplicationStatusCheckSuppressionOperation = () =>
  queryOperation({
    name: "DisableApplicationStatusCheckSuppression",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DisableApplicationStatusCheckSuppressionRequest,
    output: Schemas.DisableApplicationStatusCheckSuppressionResult,
    errors: [],
  } as const);

const disableAwsNetworkPerformanceMetricSubscriptionOperation = () =>
  queryOperation({
    name: "DisableAwsNetworkPerformanceMetricSubscription",
    input: Schemas.DisableAwsNetworkPerformanceMetricSubscriptionRequest,
    output: Schemas.DisableAwsNetworkPerformanceMetricSubscriptionResult,
    errors: [],
  } as const);

const disableCapacityManagerOperation = () =>
  queryOperation({
    name: "DisableCapacityManager",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DisableCapacityManagerRequest,
    output: Schemas.DisableCapacityManagerResult,
    errors: [],
  } as const);

const disableEbsEncryptionByDefaultOperation = () =>
  queryOperation({
    name: "DisableEbsEncryptionByDefault",
    input: Schemas.DisableEbsEncryptionByDefaultRequest,
    output: Schemas.DisableEbsEncryptionByDefaultResult,
    errors: [],
  } as const);

const disableFastLaunchOperation = () =>
  queryOperation({
    name: "DisableFastLaunch",
    input: Schemas.DisableFastLaunchRequest,
    output: Schemas.DisableFastLaunchResult,
    errors: [],
  } as const);

const disableFastSnapshotRestoresOperation = () =>
  queryOperation({
    name: "DisableFastSnapshotRestores",
    input: Schemas.DisableFastSnapshotRestoresRequest,
    output: Schemas.DisableFastSnapshotRestoresResult,
    errors: [],
  } as const);

const disableImageOperation = () =>
  queryOperation({
    name: "DisableImage",
    input: Schemas.DisableImageRequest,
    output: Schemas.DisableImageResult,
    errors: [],
  } as const);

const disableImageBlockPublicAccessOperation = () =>
  queryOperation({
    name: "DisableImageBlockPublicAccess",
    input: Schemas.DisableImageBlockPublicAccessRequest,
    output: Schemas.DisableImageBlockPublicAccessResult,
    errors: [],
  } as const);

const disableImageDeprecationOperation = () =>
  queryOperation({
    name: "DisableImageDeprecation",
    input: Schemas.DisableImageDeprecationRequest,
    output: Schemas.DisableImageDeprecationResult,
    errors: [],
  } as const);

const disableImageDeregistrationProtectionOperation = () =>
  queryOperation({
    name: "DisableImageDeregistrationProtection",
    input: Schemas.DisableImageDeregistrationProtectionRequest,
    output: Schemas.DisableImageDeregistrationProtectionResult,
    errors: [],
  } as const);

const disableInstanceSqlHaStandbyDetectionsOperation = () =>
  queryOperation({
    name: "DisableInstanceSqlHaStandbyDetections",
    input: Schemas.DisableInstanceSqlHaStandbyDetectionsRequest,
    output: Schemas.DisableInstanceSqlHaStandbyDetectionsResult,
    errors: [],
  } as const);

const disableIpamOrganizationAdminAccountOperation = () =>
  queryOperation({
    name: "DisableIpamOrganizationAdminAccount",
    input: Schemas.DisableIpamOrganizationAdminAccountRequest,
    output: Schemas.DisableIpamOrganizationAdminAccountResult,
    errors: [],
  } as const);

const disableIpamPolicyOperation = () =>
  queryOperation({
    name: "DisableIpamPolicy",
    input: Schemas.DisableIpamPolicyRequest,
    output: Schemas.DisableIpamPolicyResult,
    errors: [],
  } as const);

const disableRouteServerPropagationOperation = () =>
  queryOperation({
    name: "DisableRouteServerPropagation",
    input: Schemas.DisableRouteServerPropagationRequest,
    output: Schemas.DisableRouteServerPropagationResult,
    errors: [],
  } as const);

const disableSerialConsoleAccessOperation = () =>
  queryOperation({
    name: "DisableSerialConsoleAccess",
    input: Schemas.DisableSerialConsoleAccessRequest,
    output: Schemas.DisableSerialConsoleAccessResult,
    errors: [],
  } as const);

const disableSnapshotBlockPublicAccessOperation = () =>
  queryOperation({
    name: "DisableSnapshotBlockPublicAccess",
    input: Schemas.DisableSnapshotBlockPublicAccessRequest,
    output: Schemas.DisableSnapshotBlockPublicAccessResult,
    errors: [],
  } as const);

const disableTransitGatewayRouteTablePropagationOperation = () =>
  queryOperation({
    name: "DisableTransitGatewayRouteTablePropagation",
    input: Schemas.DisableTransitGatewayRouteTablePropagationRequest,
    output: Schemas.DisableTransitGatewayRouteTablePropagationResult,
    errors: [],
  } as const);

const disableVgwRoutePropagationOperation = () =>
  queryOperation({
    name: "DisableVgwRoutePropagation",
    input: Schemas.DisableVgwRoutePropagationRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const disableVpcClassicLinkOperation = () =>
  queryOperation({
    name: "DisableVpcClassicLink",
    input: Schemas.DisableVpcClassicLinkRequest,
    output: Schemas.DisableVpcClassicLinkResult,
    errors: [],
  } as const);

const disableVpcClassicLinkDnsSupportOperation = () =>
  queryOperation({
    name: "DisableVpcClassicLinkDnsSupport",
    input: Schemas.DisableVpcClassicLinkDnsSupportRequest,
    output: Schemas.DisableVpcClassicLinkDnsSupportResult,
    errors: [],
  } as const);

const disassociateAddressOperation = () =>
  queryOperation({
    name: "DisassociateAddress",
    input: Schemas.DisassociateAddressRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const disassociateApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "DisassociateApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DisassociateApplicationStatusCheckRequest,
    output: Schemas.DisassociateApplicationStatusCheckResult,
    errors: [],
  } as const);

const disassociateCapacityReservationBillingOwnerOperation = () =>
  queryOperation({
    name: "DisassociateCapacityReservationBillingOwner",
    input: Schemas.DisassociateCapacityReservationBillingOwnerRequest,
    output: Schemas.DisassociateCapacityReservationBillingOwnerResult,
    errors: [],
  } as const);

const disassociateClientVpnTargetNetworkOperation = () =>
  queryOperation({
    name: "DisassociateClientVpnTargetNetwork",
    input: Schemas.DisassociateClientVpnTargetNetworkRequest,
    output: Schemas.DisassociateClientVpnTargetNetworkResult,
    errors: [],
  } as const);

const disassociateEnclaveCertificateIamRoleOperation = () =>
  queryOperation({
    name: "DisassociateEnclaveCertificateIamRole",
    input: Schemas.DisassociateEnclaveCertificateIamRoleRequest,
    output: Schemas.DisassociateEnclaveCertificateIamRoleResult,
    errors: [],
  } as const);

const disassociateIamInstanceProfileOperation = () =>
  queryOperation({
    name: "DisassociateIamInstanceProfile",
    input: Schemas.DisassociateIamInstanceProfileRequest,
    output: Schemas.DisassociateIamInstanceProfileResult,
    errors: [],
  } as const);

const disassociateInstanceEventWindowOperation = () =>
  queryOperation({
    name: "DisassociateInstanceEventWindow",
    input: Schemas.DisassociateInstanceEventWindowRequest,
    output: Schemas.DisassociateInstanceEventWindowResult,
    errors: [],
  } as const);

const disassociateIpamByoasnOperation = () =>
  queryOperation({
    name: "DisassociateIpamByoasn",
    input: Schemas.DisassociateIpamByoasnRequest,
    output: Schemas.DisassociateIpamByoasnResult,
    errors: [],
  } as const);

const disassociateIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "DisassociateIpamResourceDiscovery",
    input: Schemas.DisassociateIpamResourceDiscoveryRequest,
    output: Schemas.DisassociateIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const disassociateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "DisassociateNatGatewayAddress",
    input: Schemas.DisassociateNatGatewayAddressRequest,
    output: Schemas.DisassociateNatGatewayAddressResult,
    errors: [],
  } as const);

const disassociateRouteServerOperation = () =>
  queryOperation({
    name: "DisassociateRouteServer",
    input: Schemas.DisassociateRouteServerRequest,
    output: Schemas.DisassociateRouteServerResult,
    errors: [],
  } as const);

const disassociateRouteTableOperation = () =>
  queryOperation({
    name: "DisassociateRouteTable",
    input: Schemas.DisassociateRouteTableRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const disassociateSecurityGroupVpcOperation = () =>
  queryOperation({
    name: "DisassociateSecurityGroupVpc",
    input: Schemas.DisassociateSecurityGroupVpcRequest,
    output: Schemas.DisassociateSecurityGroupVpcResult,
    errors: [],
  } as const);

const disassociateSubnetCidrBlockOperation = () =>
  queryOperation({
    name: "DisassociateSubnetCidrBlock",
    input: Schemas.DisassociateSubnetCidrBlockRequest,
    output: Schemas.DisassociateSubnetCidrBlockResult,
    errors: [],
  } as const);

const disassociateTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "DisassociateTransitGatewayMulticastDomain",
    input: Schemas.DisassociateTransitGatewayMulticastDomainRequest,
    output: Schemas.DisassociateTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const disassociateTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "DisassociateTransitGatewayPolicyTable",
    input: Schemas.DisassociateTransitGatewayPolicyTableRequest,
    output: Schemas.DisassociateTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const disassociateTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DisassociateTransitGatewayRouteTable",
    input: Schemas.DisassociateTransitGatewayRouteTableRequest,
    output: Schemas.DisassociateTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const disassociateTrunkInterfaceOperation = () =>
  queryOperation({
    name: "DisassociateTrunkInterface",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.DisassociateTrunkInterfaceRequest,
    output: Schemas.DisassociateTrunkInterfaceResult,
    errors: [],
  } as const);

const disassociateVpcCidrBlockOperation = () =>
  queryOperation({
    name: "DisassociateVpcCidrBlock",
    input: Schemas.DisassociateVpcCidrBlockRequest,
    output: Schemas.DisassociateVpcCidrBlockResult,
    errors: [],
  } as const);

const enableAddressTransferOperation = () =>
  queryOperation({
    name: "EnableAddressTransfer",
    input: Schemas.EnableAddressTransferRequest,
    output: Schemas.EnableAddressTransferResult,
    errors: [],
  } as const);

const enableAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "EnableAllowedImagesSettings",
    input: Schemas.EnableAllowedImagesSettingsRequest,
    output: Schemas.EnableAllowedImagesSettingsResult,
    errors: [],
  } as const);

const enableApplicationStatusCheckSuppressionOperation = () =>
  queryOperation({
    name: "EnableApplicationStatusCheckSuppression",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.EnableApplicationStatusCheckSuppressionRequest,
    output: Schemas.EnableApplicationStatusCheckSuppressionResult,
    errors: [],
  } as const);

const enableAwsNetworkPerformanceMetricSubscriptionOperation = () =>
  queryOperation({
    name: "EnableAwsNetworkPerformanceMetricSubscription",
    input: Schemas.EnableAwsNetworkPerformanceMetricSubscriptionRequest,
    output: Schemas.EnableAwsNetworkPerformanceMetricSubscriptionResult,
    errors: [],
  } as const);

const enableCapacityManagerOperation = () =>
  queryOperation({
    name: "EnableCapacityManager",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.EnableCapacityManagerRequest,
    output: Schemas.EnableCapacityManagerResult,
    errors: [],
  } as const);

const enableEbsEncryptionByDefaultOperation = () =>
  queryOperation({
    name: "EnableEbsEncryptionByDefault",
    input: Schemas.EnableEbsEncryptionByDefaultRequest,
    output: Schemas.EnableEbsEncryptionByDefaultResult,
    errors: [],
  } as const);

const enableFastLaunchOperation = () =>
  queryOperation({
    name: "EnableFastLaunch",
    input: Schemas.EnableFastLaunchRequest,
    output: Schemas.EnableFastLaunchResult,
    errors: [],
  } as const);

const enableFastSnapshotRestoresOperation = () =>
  queryOperation({
    name: "EnableFastSnapshotRestores",
    input: Schemas.EnableFastSnapshotRestoresRequest,
    output: Schemas.EnableFastSnapshotRestoresResult,
    errors: [],
  } as const);

const enableImageOperation = () =>
  queryOperation({
    name: "EnableImage",
    input: Schemas.EnableImageRequest,
    output: Schemas.EnableImageResult,
    errors: [],
  } as const);

const enableImageBlockPublicAccessOperation = () =>
  queryOperation({
    name: "EnableImageBlockPublicAccess",
    input: Schemas.EnableImageBlockPublicAccessRequest,
    output: Schemas.EnableImageBlockPublicAccessResult,
    errors: [],
  } as const);

const enableImageDeprecationOperation = () =>
  queryOperation({
    name: "EnableImageDeprecation",
    input: Schemas.EnableImageDeprecationRequest,
    output: Schemas.EnableImageDeprecationResult,
    errors: [],
  } as const);

const enableImageDeregistrationProtectionOperation = () =>
  queryOperation({
    name: "EnableImageDeregistrationProtection",
    input: Schemas.EnableImageDeregistrationProtectionRequest,
    output: Schemas.EnableImageDeregistrationProtectionResult,
    errors: [],
  } as const);

const enableInstanceSqlHaStandbyDetectionsOperation = () =>
  queryOperation({
    name: "EnableInstanceSqlHaStandbyDetections",
    input: Schemas.EnableInstanceSqlHaStandbyDetectionsRequest,
    output: Schemas.EnableInstanceSqlHaStandbyDetectionsResult,
    errors: [],
  } as const);

const enableIpamInternetRegistryAssociationOperation = () =>
  queryOperation({
    name: "EnableIpamInternetRegistryAssociation",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.EnableIpamInternetRegistryAssociationRequest,
    output: Schemas.EnableIpamInternetRegistryAssociationResult,
    errors: [],
  } as const);

const enableIpamOrganizationAdminAccountOperation = () =>
  queryOperation({
    name: "EnableIpamOrganizationAdminAccount",
    input: Schemas.EnableIpamOrganizationAdminAccountRequest,
    output: Schemas.EnableIpamOrganizationAdminAccountResult,
    errors: [],
  } as const);

const enableIpamPolicyOperation = () =>
  queryOperation({
    name: "EnableIpamPolicy",
    input: Schemas.EnableIpamPolicyRequest,
    output: Schemas.EnableIpamPolicyResult,
    errors: [],
  } as const);

const enableReachabilityAnalyzerOrganizationSharingOperation = () =>
  queryOperation({
    name: "EnableReachabilityAnalyzerOrganizationSharing",
    input: Schemas.EnableReachabilityAnalyzerOrganizationSharingRequest,
    output: Schemas.EnableReachabilityAnalyzerOrganizationSharingResult,
    errors: [],
  } as const);

const enableRouteServerPropagationOperation = () =>
  queryOperation({
    name: "EnableRouteServerPropagation",
    input: Schemas.EnableRouteServerPropagationRequest,
    output: Schemas.EnableRouteServerPropagationResult,
    errors: [],
  } as const);

const enableSerialConsoleAccessOperation = () =>
  queryOperation({
    name: "EnableSerialConsoleAccess",
    input: Schemas.EnableSerialConsoleAccessRequest,
    output: Schemas.EnableSerialConsoleAccessResult,
    errors: [],
  } as const);

const enableSnapshotBlockPublicAccessOperation = () =>
  queryOperation({
    name: "EnableSnapshotBlockPublicAccess",
    input: Schemas.EnableSnapshotBlockPublicAccessRequest,
    output: Schemas.EnableSnapshotBlockPublicAccessResult,
    errors: [],
  } as const);

const enableTransitGatewayRouteTablePropagationOperation = () =>
  queryOperation({
    name: "EnableTransitGatewayRouteTablePropagation",
    input: Schemas.EnableTransitGatewayRouteTablePropagationRequest,
    output: Schemas.EnableTransitGatewayRouteTablePropagationResult,
    errors: [],
  } as const);

const enableVgwRoutePropagationOperation = () =>
  queryOperation({
    name: "EnableVgwRoutePropagation",
    input: Schemas.EnableVgwRoutePropagationRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const enableVolumeIOOperation = () =>
  queryOperation({
    name: "EnableVolumeIO",
    input: Schemas.EnableVolumeIORequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const enableVpcClassicLinkOperation = () =>
  queryOperation({
    name: "EnableVpcClassicLink",
    input: Schemas.EnableVpcClassicLinkRequest,
    output: Schemas.EnableVpcClassicLinkResult,
    errors: [],
  } as const);

const enableVpcClassicLinkDnsSupportOperation = () =>
  queryOperation({
    name: "EnableVpcClassicLinkDnsSupport",
    input: Schemas.EnableVpcClassicLinkDnsSupportRequest,
    output: Schemas.EnableVpcClassicLinkDnsSupportResult,
    errors: [],
  } as const);

const exportClientVpnClientCertificateRevocationListOperation = () =>
  queryOperation({
    name: "ExportClientVpnClientCertificateRevocationList",
    input: Schemas.ExportClientVpnClientCertificateRevocationListRequest,
    output: Schemas.ExportClientVpnClientCertificateRevocationListResult,
    errors: [],
  } as const);

const exportClientVpnClientConfigurationOperation = () =>
  queryOperation({
    name: "ExportClientVpnClientConfiguration",
    input: Schemas.ExportClientVpnClientConfigurationRequest,
    output: Schemas.ExportClientVpnClientConfigurationResult,
    errors: [],
  } as const);

const exportImageOperation = () =>
  queryOperation({
    name: "ExportImage",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ExportImageRequest,
    output: Schemas.ExportImageResult,
    errors: [],
  } as const);

const exportTransitGatewayRoutesOperation = () =>
  queryOperation({
    name: "ExportTransitGatewayRoutes",
    input: Schemas.ExportTransitGatewayRoutesRequest,
    output: Schemas.ExportTransitGatewayRoutesResult,
    errors: [],
  } as const);

const exportVerifiedAccessInstanceClientConfigurationOperation = () =>
  queryOperation({
    name: "ExportVerifiedAccessInstanceClientConfiguration",
    input: Schemas.ExportVerifiedAccessInstanceClientConfigurationRequest,
    output: Schemas.ExportVerifiedAccessInstanceClientConfigurationResult,
    errors: [],
  } as const);

const getActiveVpnTunnelStatusOperation = () =>
  queryOperation({
    name: "GetActiveVpnTunnelStatus",
    input: Schemas.GetActiveVpnTunnelStatusRequest,
    output: Schemas.GetActiveVpnTunnelStatusResult,
    errors: [],
  } as const);

const getAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "GetAllowedImagesSettings",
    input: Schemas.GetAllowedImagesSettingsRequest,
    output: Schemas.GetAllowedImagesSettingsResult,
    errors: [],
  } as const);

const getAssociatedEnclaveCertificateIamRolesOperation = () =>
  queryOperation({
    name: "GetAssociatedEnclaveCertificateIamRoles",
    input: Schemas.GetAssociatedEnclaveCertificateIamRolesRequest,
    output: Schemas.GetAssociatedEnclaveCertificateIamRolesResult,
    errors: [],
  } as const);

const getAssociatedIpv6PoolCidrsOperation = () =>
  queryOperation({
    name: "GetAssociatedIpv6PoolCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetAssociatedIpv6PoolCidrsRequest,
    output: Schemas.GetAssociatedIpv6PoolCidrsResult,
    errors: [],
  } as const);

const getAwsNetworkPerformanceDataOperation = () =>
  queryOperation({
    name: "GetAwsNetworkPerformanceData",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetAwsNetworkPerformanceDataRequest,
    output: Schemas.GetAwsNetworkPerformanceDataResult,
    errors: [],
  } as const);

const getCapacityManagerAttributesOperation = () =>
  queryOperation({
    name: "GetCapacityManagerAttributes",
    input: Schemas.GetCapacityManagerAttributesRequest,
    output: Schemas.GetCapacityManagerAttributesResult,
    errors: [],
  } as const);

const getCapacityManagerMetricDataOperation = () =>
  queryOperation({
    name: "GetCapacityManagerMetricData",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetCapacityManagerMetricDataRequest,
    output: Schemas.GetCapacityManagerMetricDataResult,
    errors: [],
  } as const);

const getCapacityManagerMetricDimensionsOperation = () =>
  queryOperation({
    name: "GetCapacityManagerMetricDimensions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetCapacityManagerMetricDimensionsRequest,
    output: Schemas.GetCapacityManagerMetricDimensionsResult,
    errors: [],
  } as const);

const getCapacityManagerMonitoredTagKeysOperation = () =>
  queryOperation({
    name: "GetCapacityManagerMonitoredTagKeys",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetCapacityManagerMonitoredTagKeysRequest,
    output: Schemas.GetCapacityManagerMonitoredTagKeysResult,
    errors: [],
  } as const);

const getCapacityManagerSupportabilityScoresOperation = () =>
  queryOperation({
    name: "GetCapacityManagerSupportabilityScores",
    input: Schemas.GetCapacityManagerSupportabilityScoresRequest,
    output: Schemas.GetCapacityManagerSupportabilityScoresResult,
    errors: [],
  } as const);

const getCapacityReservationUsageOperation = () =>
  queryOperation({
    name: "GetCapacityReservationUsage",
    input: Schemas.GetCapacityReservationUsageRequest,
    output: Schemas.GetCapacityReservationUsageResult,
    errors: [],
  } as const);

const getClientVpnEndpointAuthorizationPolicyOperation = () =>
  queryOperation({
    name: "GetClientVpnEndpointAuthorizationPolicy",
    input: Schemas.GetClientVpnEndpointAuthorizationPolicyRequest,
    output: Schemas.GetClientVpnEndpointAuthorizationPolicyResult,
    errors: [],
  } as const);

const getCoipPoolUsageOperation = () =>
  queryOperation({
    name: "GetCoipPoolUsage",
    input: Schemas.GetCoipPoolUsageRequest,
    output: Schemas.GetCoipPoolUsageResult,
    errors: [],
  } as const);

const getConsoleOutputOperation = () =>
  queryOperation({
    name: "GetConsoleOutput",
    input: Schemas.GetConsoleOutputRequest,
    output: Schemas.GetConsoleOutputResult,
    errors: [],
  } as const);

const getConsoleScreenshotOperation = () =>
  queryOperation({
    name: "GetConsoleScreenshot",
    input: Schemas.GetConsoleScreenshotRequest,
    output: Schemas.GetConsoleScreenshotResult,
    errors: [],
  } as const);

const getDeclarativePoliciesReportSummaryOperation = () =>
  queryOperation({
    name: "GetDeclarativePoliciesReportSummary",
    input: Schemas.GetDeclarativePoliciesReportSummaryRequest,
    output: Schemas.GetDeclarativePoliciesReportSummaryResult,
    errors: [],
  } as const);

const getDefaultCreditSpecificationOperation = () =>
  queryOperation({
    name: "GetDefaultCreditSpecification",
    input: Schemas.GetDefaultCreditSpecificationRequest,
    output: Schemas.GetDefaultCreditSpecificationResult,
    errors: [],
  } as const);

const getEbsDefaultKmsKeyIdOperation = () =>
  queryOperation({
    name: "GetEbsDefaultKmsKeyId",
    input: Schemas.GetEbsDefaultKmsKeyIdRequest,
    output: Schemas.GetEbsDefaultKmsKeyIdResult,
    errors: [],
  } as const);

const getEbsEncryptionByDefaultOperation = () =>
  queryOperation({
    name: "GetEbsEncryptionByDefault",
    input: Schemas.GetEbsEncryptionByDefaultRequest,
    output: Schemas.GetEbsEncryptionByDefaultResult,
    errors: [],
  } as const);

const getEnabledIpamPolicyOperation = () =>
  queryOperation({
    name: "GetEnabledIpamPolicy",
    input: Schemas.GetEnabledIpamPolicyRequest,
    output: Schemas.GetEnabledIpamPolicyResult,
    errors: [],
  } as const);

const getFlowLogsIntegrationTemplateOperation = () =>
  queryOperation({
    name: "GetFlowLogsIntegrationTemplate",
    input: Schemas.GetFlowLogsIntegrationTemplateRequest,
    output: Schemas.GetFlowLogsIntegrationTemplateResult,
    errors: [],
  } as const);

const getGroupsForCapacityReservationOperation = () =>
  queryOperation({
    name: "GetGroupsForCapacityReservation",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetGroupsForCapacityReservationRequest,
    output: Schemas.GetGroupsForCapacityReservationResult,
    errors: [],
  } as const);

const getHostReservationPurchasePreviewOperation = () =>
  queryOperation({
    name: "GetHostReservationPurchasePreview",
    input: Schemas.GetHostReservationPurchasePreviewRequest,
    output: Schemas.GetHostReservationPurchasePreviewResult,
    errors: [],
  } as const);

const getImageAncestryOperation = () =>
  queryOperation({
    name: "GetImageAncestry",
    input: Schemas.GetImageAncestryRequest,
    output: Schemas.GetImageAncestryResult,
    errors: [],
  } as const);

const getImageBlockPublicAccessStateOperation = () =>
  queryOperation({
    name: "GetImageBlockPublicAccessState",
    input: Schemas.GetImageBlockPublicAccessStateRequest,
    output: Schemas.GetImageBlockPublicAccessStateResult,
    errors: [],
  } as const);

const getImageFindingsOperation = () =>
  queryOperation({
    name: "GetImageFindings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetImageFindingsRequest,
    output: Schemas.GetImageFindingsResult,
    errors: [],
  } as const);

const getInstanceMetadataDefaultsOperation = () =>
  queryOperation({
    name: "GetInstanceMetadataDefaults",
    input: Schemas.GetInstanceMetadataDefaultsRequest,
    output: Schemas.GetInstanceMetadataDefaultsResult,
    errors: [],
  } as const);

const getInstanceTpmEkPubOperation = () =>
  queryOperation({
    name: "GetInstanceTpmEkPub",
    input: Schemas.GetInstanceTpmEkPubRequest,
    output: Schemas.GetInstanceTpmEkPubResult,
    errors: [],
  } as const);

const getInstanceTypesFromInstanceRequirementsOperation = () =>
  queryOperation({
    name: "GetInstanceTypesFromInstanceRequirements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetInstanceTypesFromInstanceRequirementsRequest,
    output: Schemas.GetInstanceTypesFromInstanceRequirementsResult,
    errors: [],
  } as const);

const getInstanceUefiDataOperation = () =>
  queryOperation({
    name: "GetInstanceUefiData",
    input: Schemas.GetInstanceUefiDataRequest,
    output: Schemas.GetInstanceUefiDataResult,
    errors: [],
  } as const);

const getIpamAddressHistoryOperation = () =>
  queryOperation({
    name: "GetIpamAddressHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamAddressHistoryRequest,
    output: Schemas.GetIpamAddressHistoryResult,
    errors: [],
  } as const);

const getIpamDiscoveredAccountsOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredAccounts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamDiscoveredAccountsRequest,
    output: Schemas.GetIpamDiscoveredAccountsResult,
    errors: [],
  } as const);

const getIpamDiscoveredPublicAddressesOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredPublicAddresses",
    input: Schemas.GetIpamDiscoveredPublicAddressesRequest,
    output: Schemas.GetIpamDiscoveredPublicAddressesResult,
    errors: [],
  } as const);

const getIpamDiscoveredResourceCidrsOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredResourceCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamDiscoveredResourceCidrsRequest,
    output: Schemas.GetIpamDiscoveredResourceCidrsResult,
    errors: [],
  } as const);

const getIpamDiscoveredRoutesOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredRoutes",
    input: Schemas.GetIpamDiscoveredRoutesRequest,
    output: Schemas.GetIpamDiscoveredRoutesResult,
    errors: [],
  } as const);

const getIpamInternetRegistryAssociationAsnsOperation = () =>
  queryOperation({
    name: "GetIpamInternetRegistryAssociationAsns",
    input: Schemas.GetIpamInternetRegistryAssociationAsnsRequest,
    output: Schemas.GetIpamInternetRegistryAssociationAsnsResult,
    errors: [],
  } as const);

const getIpamInternetRegistryAssociationCidrsOperation = () =>
  queryOperation({
    name: "GetIpamInternetRegistryAssociationCidrs",
    input: Schemas.GetIpamInternetRegistryAssociationCidrsRequest,
    output: Schemas.GetIpamInternetRegistryAssociationCidrsResult,
    errors: [],
  } as const);

const getIpamPolicyAllocationRulesOperation = () =>
  queryOperation({
    name: "GetIpamPolicyAllocationRules",
    input: Schemas.GetIpamPolicyAllocationRulesRequest,
    output: Schemas.GetIpamPolicyAllocationRulesResult,
    errors: [],
  } as const);

const getIpamPolicyOrganizationTargetsOperation = () =>
  queryOperation({
    name: "GetIpamPolicyOrganizationTargets",
    input: Schemas.GetIpamPolicyOrganizationTargetsRequest,
    output: Schemas.GetIpamPolicyOrganizationTargetsResult,
    errors: [],
  } as const);

const getIpamPoolAllocationsOperation = () =>
  queryOperation({
    name: "GetIpamPoolAllocations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamPoolAllocationsRequest,
    output: Schemas.GetIpamPoolAllocationsResult,
    errors: [],
  } as const);

const getIpamPoolCidrsOperation = () =>
  queryOperation({
    name: "GetIpamPoolCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamPoolCidrsRequest,
    output: Schemas.GetIpamPoolCidrsResult,
    errors: [],
  } as const);

const getIpamPrefixListResolverRulesOperation = () =>
  queryOperation({
    name: "GetIpamPrefixListResolverRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamPrefixListResolverRulesRequest,
    output: Schemas.GetIpamPrefixListResolverRulesResult,
    errors: [],
  } as const);

const getIpamPrefixListResolverVersionEntriesOperation = () =>
  queryOperation({
    name: "GetIpamPrefixListResolverVersionEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamPrefixListResolverVersionEntriesRequest,
    output: Schemas.GetIpamPrefixListResolverVersionEntriesResult,
    errors: [],
  } as const);

const getIpamPrefixListResolverVersionsOperation = () =>
  queryOperation({
    name: "GetIpamPrefixListResolverVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamPrefixListResolverVersionsRequest,
    output: Schemas.GetIpamPrefixListResolverVersionsResult,
    errors: [],
  } as const);

const getIpamResourceCidrsOperation = () =>
  queryOperation({
    name: "GetIpamResourceCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetIpamResourceCidrsRequest,
    output: Schemas.GetIpamResourceCidrsResult,
    errors: [],
  } as const);

const getIpamRouteOriginAuthorizationsOperation = () =>
  queryOperation({
    name: "GetIpamRouteOriginAuthorizations",
    input: Schemas.GetIpamRouteOriginAuthorizationsRequest,
    output: Schemas.GetIpamRouteOriginAuthorizationsResult,
    errors: [],
  } as const);

const getIpamRouteProtectionFindingsOperation = () =>
  queryOperation({
    name: "GetIpamRouteProtectionFindings",
    input: Schemas.GetIpamRouteProtectionFindingsRequest,
    output: Schemas.GetIpamRouteProtectionFindingsResult,
    errors: [],
  } as const);

const getIpamRoutingPolicyRegistrationDeltasOperation = () =>
  queryOperation({
    name: "GetIpamRoutingPolicyRegistrationDeltas",
    input: Schemas.GetIpamRoutingPolicyRegistrationDeltasRequest,
    output: Schemas.GetIpamRoutingPolicyRegistrationDeltasResult,
    errors: [],
  } as const);

const getIpamRoutingPolicyRegistrationsOperation = () =>
  queryOperation({
    name: "GetIpamRoutingPolicyRegistrations",
    input: Schemas.GetIpamRoutingPolicyRegistrationsRequest,
    output: Schemas.GetIpamRoutingPolicyRegistrationsResult,
    errors: [],
  } as const);

const getLaunchTemplateDataOperation = () =>
  queryOperation({
    name: "GetLaunchTemplateData",
    input: Schemas.GetLaunchTemplateDataRequest,
    output: Schemas.GetLaunchTemplateDataResult,
    errors: [],
  } as const);

const getManagedPrefixListAssociationsOperation = () =>
  queryOperation({
    name: "GetManagedPrefixListAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetManagedPrefixListAssociationsRequest,
    output: Schemas.GetManagedPrefixListAssociationsResult,
    errors: [],
  } as const);

const getManagedPrefixListEntriesOperation = () =>
  queryOperation({
    name: "GetManagedPrefixListEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetManagedPrefixListEntriesRequest,
    output: Schemas.GetManagedPrefixListEntriesResult,
    errors: [],
  } as const);

const getManagedResourceVisibilityOperation = () =>
  queryOperation({
    name: "GetManagedResourceVisibility",
    input: Schemas.GetManagedResourceVisibilityRequest,
    output: Schemas.GetManagedResourceVisibilityResult,
    errors: [],
  } as const);

const getNetworkInsightsAccessScopeAnalysisFindingsOperation = () =>
  queryOperation({
    name: "GetNetworkInsightsAccessScopeAnalysisFindings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetNetworkInsightsAccessScopeAnalysisFindingsRequest,
    output: Schemas.GetNetworkInsightsAccessScopeAnalysisFindingsResult,
    errors: [],
  } as const);

const getNetworkInsightsAccessScopeContentOperation = () =>
  queryOperation({
    name: "GetNetworkInsightsAccessScopeContent",
    input: Schemas.GetNetworkInsightsAccessScopeContentRequest,
    output: Schemas.GetNetworkInsightsAccessScopeContentResult,
    errors: [],
  } as const);

const getPasswordDataOperation = () =>
  queryOperation({
    name: "GetPasswordData",
    input: Schemas.GetPasswordDataRequest,
    output: Schemas.GetPasswordDataResult,
    errors: [],
  } as const);

const getReservedInstancesExchangeQuoteOperation = () =>
  queryOperation({
    name: "GetReservedInstancesExchangeQuote",
    input: Schemas.GetReservedInstancesExchangeQuoteRequest,
    output: Schemas.GetReservedInstancesExchangeQuoteResult,
    errors: [],
  } as const);

const getRouteServerAssociationsOperation = () =>
  queryOperation({
    name: "GetRouteServerAssociations",
    input: Schemas.GetRouteServerAssociationsRequest,
    output: Schemas.GetRouteServerAssociationsResult,
    errors: [],
  } as const);

const getRouteServerPropagationsOperation = () =>
  queryOperation({
    name: "GetRouteServerPropagations",
    input: Schemas.GetRouteServerPropagationsRequest,
    output: Schemas.GetRouteServerPropagationsResult,
    errors: [],
  } as const);

const getRouteServerRoutingDatabaseOperation = () =>
  queryOperation({
    name: "GetRouteServerRoutingDatabase",
    input: Schemas.GetRouteServerRoutingDatabaseRequest,
    output: Schemas.GetRouteServerRoutingDatabaseResult,
    errors: [],
  } as const);

const getSecurityGroupsForVpcOperation = () =>
  queryOperation({
    name: "GetSecurityGroupsForVpc",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetSecurityGroupsForVpcRequest,
    output: Schemas.GetSecurityGroupsForVpcResult,
    errors: [],
  } as const);

const getSerialConsoleAccessStatusOperation = () =>
  queryOperation({
    name: "GetSerialConsoleAccessStatus",
    input: Schemas.GetSerialConsoleAccessStatusRequest,
    output: Schemas.GetSerialConsoleAccessStatusResult,
    errors: [],
  } as const);

const getSnapshotBlockPublicAccessStateOperation = () =>
  queryOperation({
    name: "GetSnapshotBlockPublicAccessState",
    input: Schemas.GetSnapshotBlockPublicAccessStateRequest,
    output: Schemas.GetSnapshotBlockPublicAccessStateResult,
    errors: [],
  } as const);

const getSpotPlacementScoresOperation = () =>
  queryOperation({
    name: "GetSpotPlacementScores",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetSpotPlacementScoresRequest,
    output: Schemas.GetSpotPlacementScoresResult,
    errors: [],
  } as const);

const getSubnetCidrReservationsOperation = () =>
  queryOperation({
    name: "GetSubnetCidrReservations",
    input: Schemas.GetSubnetCidrReservationsRequest,
    output: Schemas.GetSubnetCidrReservationsResult,
    errors: [],
  } as const);

const getTransitGatewayAttachmentNatConfigurationOperation = () =>
  queryOperation({
    name: "GetTransitGatewayAttachmentNatConfiguration",
    input: Schemas.GetTransitGatewayAttachmentNatConfigurationRequest,
    output: Schemas.GetTransitGatewayAttachmentNatConfigurationResult,
    errors: [],
  } as const);

const getTransitGatewayAttachmentPropagationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayAttachmentPropagations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayAttachmentPropagationsRequest,
    output: Schemas.GetTransitGatewayAttachmentPropagationsResult,
    errors: [],
  } as const);

const getTransitGatewayMeteringPolicyEntriesOperation = () =>
  queryOperation({
    name: "GetTransitGatewayMeteringPolicyEntries",
    input: Schemas.GetTransitGatewayMeteringPolicyEntriesRequest,
    output: Schemas.GetTransitGatewayMeteringPolicyEntriesResult,
    errors: [],
  } as const);

const getTransitGatewayMulticastDomainAssociationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayMulticastDomainAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayMulticastDomainAssociationsRequest,
    output: Schemas.GetTransitGatewayMulticastDomainAssociationsResult,
    errors: [],
  } as const);

const getTransitGatewayPolicyTableAssociationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayPolicyTableAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayPolicyTableAssociationsRequest,
    output: Schemas.GetTransitGatewayPolicyTableAssociationsResult,
    errors: [],
  } as const);

const getTransitGatewayPolicyTableEntriesOperation = () =>
  queryOperation({
    name: "GetTransitGatewayPolicyTableEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayPolicyTableEntriesRequest,
    output: Schemas.GetTransitGatewayPolicyTableEntriesResult,
    errors: [],
  } as const);

const getTransitGatewayPrefixListReferencesOperation = () =>
  queryOperation({
    name: "GetTransitGatewayPrefixListReferences",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayPrefixListReferencesRequest,
    output: Schemas.GetTransitGatewayPrefixListReferencesResult,
    errors: [],
  } as const);

const getTransitGatewayRouteTableAssociationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayRouteTableAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayRouteTableAssociationsRequest,
    output: Schemas.GetTransitGatewayRouteTableAssociationsResult,
    errors: [],
  } as const);

const getTransitGatewayRouteTablePropagationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayRouteTablePropagations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetTransitGatewayRouteTablePropagationsRequest,
    output: Schemas.GetTransitGatewayRouteTablePropagationsResult,
    errors: [],
  } as const);

const getVerifiedAccessEndpointPolicyOperation = () =>
  queryOperation({
    name: "GetVerifiedAccessEndpointPolicy",
    input: Schemas.GetVerifiedAccessEndpointPolicyRequest,
    output: Schemas.GetVerifiedAccessEndpointPolicyResult,
    errors: [],
  } as const);

const getVerifiedAccessEndpointTargetsOperation = () =>
  queryOperation({
    name: "GetVerifiedAccessEndpointTargets",
    input: Schemas.GetVerifiedAccessEndpointTargetsRequest,
    output: Schemas.GetVerifiedAccessEndpointTargetsResult,
    errors: [],
  } as const);

const getVerifiedAccessGroupPolicyOperation = () =>
  queryOperation({
    name: "GetVerifiedAccessGroupPolicy",
    input: Schemas.GetVerifiedAccessGroupPolicyRequest,
    output: Schemas.GetVerifiedAccessGroupPolicyResult,
    errors: [],
  } as const);

const getVpcResourcesBlockingEncryptionEnforcementOperation = () =>
  queryOperation({
    name: "GetVpcResourcesBlockingEncryptionEnforcement",
    input: Schemas.GetVpcResourcesBlockingEncryptionEnforcementRequest,
    output: Schemas.GetVpcResourcesBlockingEncryptionEnforcementResult,
    errors: [],
  } as const);

const getVpnConnectionDeviceSampleConfigurationOperation = () =>
  queryOperation({
    name: "GetVpnConnectionDeviceSampleConfiguration",
    input: Schemas.GetVpnConnectionDeviceSampleConfigurationRequest,
    output: Schemas.GetVpnConnectionDeviceSampleConfigurationResult,
    errors: [],
  } as const);

const getVpnConnectionDeviceTypesOperation = () =>
  queryOperation({
    name: "GetVpnConnectionDeviceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.GetVpnConnectionDeviceTypesRequest,
    output: Schemas.GetVpnConnectionDeviceTypesResult,
    errors: [],
  } as const);

const getVpnTunnelReplacementStatusOperation = () =>
  queryOperation({
    name: "GetVpnTunnelReplacementStatus",
    input: Schemas.GetVpnTunnelReplacementStatusRequest,
    output: Schemas.GetVpnTunnelReplacementStatusResult,
    errors: [],
  } as const);

const importClientVpnClientCertificateRevocationListOperation = () =>
  queryOperation({
    name: "ImportClientVpnClientCertificateRevocationList",
    input: Schemas.ImportClientVpnClientCertificateRevocationListRequest,
    output: Schemas.ImportClientVpnClientCertificateRevocationListResult,
    errors: [],
  } as const);

const importImageOperation = () =>
  queryOperation({
    name: "ImportImage",
    input: Schemas.ImportImageRequest,
    output: Schemas.ImportImageResult,
    errors: [],
  } as const);

const importInstanceOperation = () =>
  queryOperation({
    name: "ImportInstance",
    input: Schemas.ImportInstanceRequest,
    output: Schemas.ImportInstanceResult,
    errors: [],
  } as const);

const importKeyPairOperation = () =>
  queryOperation({
    name: "ImportKeyPair",
    input: Schemas.ImportKeyPairRequest,
    output: Schemas.ImportKeyPairResult,
    errors: [],
  } as const);

const importSnapshotOperation = () =>
  queryOperation({
    name: "ImportSnapshot",
    input: Schemas.ImportSnapshotRequest,
    output: Schemas.ImportSnapshotResult,
    errors: [],
  } as const);

const importVolumeOperation = () =>
  queryOperation({
    name: "ImportVolume",
    input: Schemas.ImportVolumeRequest,
    output: Schemas.ImportVolumeResult,
    errors: [],
  } as const);

const listImagesInRecycleBinOperation = () =>
  queryOperation({
    name: "ListImagesInRecycleBin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListImagesInRecycleBinRequest,
    output: Schemas.ListImagesInRecycleBinResult,
    errors: [],
  } as const);

const listSnapshotsInRecycleBinOperation = () =>
  queryOperation({
    name: "ListSnapshotsInRecycleBin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSnapshotsInRecycleBinRequest,
    output: Schemas.ListSnapshotsInRecycleBinResult,
    errors: [],
  } as const);

const listVolumesInRecycleBinOperation = () =>
  queryOperation({
    name: "ListVolumesInRecycleBin",
    input: Schemas.ListVolumesInRecycleBinRequest,
    output: Schemas.ListVolumesInRecycleBinResult,
    errors: [],
  } as const);

const lockSnapshotOperation = () =>
  queryOperation({
    name: "LockSnapshot",
    input: Schemas.LockSnapshotRequest,
    output: Schemas.LockSnapshotResult,
    errors: [],
  } as const);

const modifyAccountVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "ModifyAccountVpcEncryptionControl",
    input: Schemas.ModifyAccountVpcEncryptionControlRequest,
    output: Schemas.ModifyAccountVpcEncryptionControlResult,
    errors: [],
  } as const);

const modifyAddressAttributeOperation = () =>
  queryOperation({
    name: "ModifyAddressAttribute",
    input: Schemas.ModifyAddressAttributeRequest,
    output: Schemas.ModifyAddressAttributeResult,
    errors: [],
  } as const);

const modifyApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "ModifyApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyApplicationStatusCheckRequest,
    output: Schemas.ModifyApplicationStatusCheckResult,
    errors: [],
  } as const);

const modifyAvailabilityZoneGroupOperation = () =>
  queryOperation({
    name: "ModifyAvailabilityZoneGroup",
    input: Schemas.ModifyAvailabilityZoneGroupRequest,
    output: Schemas.ModifyAvailabilityZoneGroupResult,
    errors: [],
  } as const);

const modifyCapacityReservationOperation = () =>
  queryOperation({
    name: "ModifyCapacityReservation",
    input: Schemas.ModifyCapacityReservationRequest,
    output: Schemas.ModifyCapacityReservationResult,
    errors: [],
  } as const);

const modifyCapacityReservationFleetOperation = () =>
  queryOperation({
    name: "ModifyCapacityReservationFleet",
    input: Schemas.ModifyCapacityReservationFleetRequest,
    output: Schemas.ModifyCapacityReservationFleetResult,
    errors: [],
  } as const);

const modifyClientVpnEndpointOperation = () =>
  queryOperation({
    name: "ModifyClientVpnEndpoint",
    input: Schemas.ModifyClientVpnEndpointRequest,
    output: Schemas.ModifyClientVpnEndpointResult,
    errors: [],
  } as const);

const modifyClientVpnEndpointAuthorizationPolicyOperation = () =>
  queryOperation({
    name: "ModifyClientVpnEndpointAuthorizationPolicy",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyClientVpnEndpointAuthorizationPolicyRequest,
    output: Schemas.ModifyClientVpnEndpointAuthorizationPolicyResult,
    errors: [],
  } as const);

const modifyDefaultCreditSpecificationOperation = () =>
  queryOperation({
    name: "ModifyDefaultCreditSpecification",
    input: Schemas.ModifyDefaultCreditSpecificationRequest,
    output: Schemas.ModifyDefaultCreditSpecificationResult,
    errors: [],
  } as const);

const modifyEbsDefaultKmsKeyIdOperation = () =>
  queryOperation({
    name: "ModifyEbsDefaultKmsKeyId",
    input: Schemas.ModifyEbsDefaultKmsKeyIdRequest,
    output: Schemas.ModifyEbsDefaultKmsKeyIdResult,
    errors: [],
  } as const);

const modifyFleetOperation = () =>
  queryOperation({
    name: "ModifyFleet",
    input: Schemas.ModifyFleetRequest,
    output: Schemas.ModifyFleetResult,
    errors: [],
  } as const);

const modifyFpgaImageAttributeOperation = () =>
  queryOperation({
    name: "ModifyFpgaImageAttribute",
    input: Schemas.ModifyFpgaImageAttributeRequest,
    output: Schemas.ModifyFpgaImageAttributeResult,
    errors: [],
  } as const);

const modifyHostsOperation = () =>
  queryOperation({
    name: "ModifyHosts",
    input: Schemas.ModifyHostsRequest,
    output: Schemas.ModifyHostsResult,
    errors: [],
  } as const);

const modifyIdFormatOperation = () =>
  queryOperation({
    name: "ModifyIdFormat",
    input: Schemas.ModifyIdFormatRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyIdentityIdFormatOperation = () =>
  queryOperation({
    name: "ModifyIdentityIdFormat",
    input: Schemas.ModifyIdentityIdFormatRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyImageAttributeOperation = () =>
  queryOperation({
    name: "ModifyImageAttribute",
    input: Schemas.ModifyImageAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyInstanceAttributeOperation = () =>
  queryOperation({
    name: "ModifyInstanceAttribute",
    input: Schemas.ModifyInstanceAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyInstanceCapacityReservationAttributesOperation = () =>
  queryOperation({
    name: "ModifyInstanceCapacityReservationAttributes",
    input: Schemas.ModifyInstanceCapacityReservationAttributesRequest,
    output: Schemas.ModifyInstanceCapacityReservationAttributesResult,
    errors: [],
  } as const);

const modifyInstanceConnectEndpointOperation = () =>
  queryOperation({
    name: "ModifyInstanceConnectEndpoint",
    input: Schemas.ModifyInstanceConnectEndpointRequest,
    output: Schemas.ModifyInstanceConnectEndpointResult,
    errors: [],
  } as const);

const modifyInstanceCpuOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceCpuOptions",
    input: Schemas.ModifyInstanceCpuOptionsRequest,
    output: Schemas.ModifyInstanceCpuOptionsResult,
    errors: [],
  } as const);

const modifyInstanceCreditSpecificationOperation = () =>
  queryOperation({
    name: "ModifyInstanceCreditSpecification",
    input: Schemas.ModifyInstanceCreditSpecificationRequest,
    output: Schemas.ModifyInstanceCreditSpecificationResult,
    errors: [],
  } as const);

const modifyInstanceEventStartTimeOperation = () =>
  queryOperation({
    name: "ModifyInstanceEventStartTime",
    input: Schemas.ModifyInstanceEventStartTimeRequest,
    output: Schemas.ModifyInstanceEventStartTimeResult,
    errors: [],
  } as const);

const modifyInstanceEventWindowOperation = () =>
  queryOperation({
    name: "ModifyInstanceEventWindow",
    input: Schemas.ModifyInstanceEventWindowRequest,
    output: Schemas.ModifyInstanceEventWindowResult,
    errors: [],
  } as const);

const modifyInstanceMaintenanceOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceMaintenanceOptions",
    input: Schemas.ModifyInstanceMaintenanceOptionsRequest,
    output: Schemas.ModifyInstanceMaintenanceOptionsResult,
    errors: [],
  } as const);

const modifyInstanceMetadataDefaultsOperation = () =>
  queryOperation({
    name: "ModifyInstanceMetadataDefaults",
    input: Schemas.ModifyInstanceMetadataDefaultsRequest,
    output: Schemas.ModifyInstanceMetadataDefaultsResult,
    errors: [],
  } as const);

const modifyInstanceMetadataOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceMetadataOptions",
    input: Schemas.ModifyInstanceMetadataOptionsRequest,
    output: Schemas.ModifyInstanceMetadataOptionsResult,
    errors: [],
  } as const);

const modifyInstanceNetworkPerformanceOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceNetworkPerformanceOptions",
    input: Schemas.ModifyInstanceNetworkPerformanceRequest,
    output: Schemas.ModifyInstanceNetworkPerformanceResult,
    errors: [],
  } as const);

const modifyInstancePlacementOperation = () =>
  queryOperation({
    name: "ModifyInstancePlacement",
    input: Schemas.ModifyInstancePlacementRequest,
    output: Schemas.ModifyInstancePlacementResult,
    errors: [],
  } as const);

const modifyIpamOperation = () =>
  queryOperation({
    name: "ModifyIpam",
    input: Schemas.ModifyIpamRequest,
    output: Schemas.ModifyIpamResult,
    errors: [],
  } as const);

const modifyIpamPolicyAllocationRulesOperation = () =>
  queryOperation({
    name: "ModifyIpamPolicyAllocationRules",
    input: Schemas.ModifyIpamPolicyAllocationRulesRequest,
    output: Schemas.ModifyIpamPolicyAllocationRulesResult,
    errors: [],
  } as const);

const modifyIpamPoolOperation = () =>
  queryOperation({
    name: "ModifyIpamPool",
    input: Schemas.ModifyIpamPoolRequest,
    output: Schemas.ModifyIpamPoolResult,
    errors: [],
  } as const);

const modifyIpamPoolAllocationOperation = () =>
  queryOperation({
    name: "ModifyIpamPoolAllocation",
    input: Schemas.ModifyIpamPoolAllocationRequest,
    output: Schemas.ModifyIpamPoolAllocationResult,
    errors: [],
  } as const);

const modifyIpamPrefixListResolverOperation = () =>
  queryOperation({
    name: "ModifyIpamPrefixListResolver",
    input: Schemas.ModifyIpamPrefixListResolverRequest,
    output: Schemas.ModifyIpamPrefixListResolverResult,
    errors: [],
  } as const);

const modifyIpamPrefixListResolverTargetOperation = () =>
  queryOperation({
    name: "ModifyIpamPrefixListResolverTarget",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyIpamPrefixListResolverTargetRequest,
    output: Schemas.ModifyIpamPrefixListResolverTargetResult,
    errors: [],
  } as const);

const modifyIpamResourceCidrOperation = () =>
  queryOperation({
    name: "ModifyIpamResourceCidr",
    input: Schemas.ModifyIpamResourceCidrRequest,
    output: Schemas.ModifyIpamResourceCidrResult,
    errors: [],
  } as const);

const modifyIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "ModifyIpamResourceDiscovery",
    input: Schemas.ModifyIpamResourceDiscoveryRequest,
    output: Schemas.ModifyIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const modifyIpamRoutingPolicyRegistrationOperation = () =>
  queryOperation({
    name: "ModifyIpamRoutingPolicyRegistration",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyIpamRoutingPolicyRegistrationRequest,
    output: Schemas.ModifyIpamRoutingPolicyRegistrationResult,
    errors: [],
  } as const);

const modifyIpamScopeOperation = () =>
  queryOperation({
    name: "ModifyIpamScope",
    input: Schemas.ModifyIpamScopeRequest,
    output: Schemas.ModifyIpamScopeResult,
    errors: [],
  } as const);

const modifyLaunchTemplateOperation = () =>
  queryOperation({
    name: "ModifyLaunchTemplate",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyLaunchTemplateRequest,
    output: Schemas.ModifyLaunchTemplateResult,
    errors: [],
  } as const);

const modifyLocalGatewayRouteOperation = () =>
  queryOperation({
    name: "ModifyLocalGatewayRoute",
    input: Schemas.ModifyLocalGatewayRouteRequest,
    output: Schemas.ModifyLocalGatewayRouteResult,
    errors: [],
  } as const);

const modifyManagedPrefixListOperation = () =>
  queryOperation({
    name: "ModifyManagedPrefixList",
    input: Schemas.ModifyManagedPrefixListRequest,
    output: Schemas.ModifyManagedPrefixListResult,
    errors: [],
  } as const);

const modifyManagedResourceVisibilityOperation = () =>
  queryOperation({
    name: "ModifyManagedResourceVisibility",
    input: Schemas.ModifyManagedResourceVisibilityRequest,
    output: Schemas.ModifyManagedResourceVisibilityResult,
    errors: [],
  } as const);

const modifyNetworkInterfaceAttributeOperation = () =>
  queryOperation({
    name: "ModifyNetworkInterfaceAttribute",
    input: Schemas.ModifyNetworkInterfaceAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyPrivateDnsNameOptionsOperation = () =>
  queryOperation({
    name: "ModifyPrivateDnsNameOptions",
    input: Schemas.ModifyPrivateDnsNameOptionsRequest,
    output: Schemas.ModifyPrivateDnsNameOptionsResult,
    errors: [],
  } as const);

const modifyPublicIpDnsNameOptionsOperation = () =>
  queryOperation({
    name: "ModifyPublicIpDnsNameOptions",
    input: Schemas.ModifyPublicIpDnsNameOptionsRequest,
    output: Schemas.ModifyPublicIpDnsNameOptionsResult,
    errors: [],
  } as const);

const modifyReservedInstancesOperation = () =>
  queryOperation({
    name: "ModifyReservedInstances",
    input: Schemas.ModifyReservedInstancesRequest,
    output: Schemas.ModifyReservedInstancesResult,
    errors: [],
  } as const);

const modifyRouteServerOperation = () =>
  queryOperation({
    name: "ModifyRouteServer",
    input: Schemas.ModifyRouteServerRequest,
    output: Schemas.ModifyRouteServerResult,
    errors: [],
  } as const);

const modifySecurityGroupRulesOperation = () =>
  queryOperation({
    name: "ModifySecurityGroupRules",
    input: Schemas.ModifySecurityGroupRulesRequest,
    output: Schemas.ModifySecurityGroupRulesResult,
    errors: [],
  } as const);

const modifySnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifySnapshotAttribute",
    input: Schemas.ModifySnapshotAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifySnapshotTierOperation = () =>
  queryOperation({
    name: "ModifySnapshotTier",
    input: Schemas.ModifySnapshotTierRequest,
    output: Schemas.ModifySnapshotTierResult,
    errors: [],
  } as const);

const modifySpotFleetRequestOperation = () =>
  queryOperation({
    name: "ModifySpotFleetRequest",
    input: Schemas.ModifySpotFleetRequestRequest,
    output: Schemas.ModifySpotFleetRequestResponse,
    errors: [],
  } as const);

const modifySubnetAttributeOperation = () =>
  queryOperation({
    name: "ModifySubnetAttribute",
    input: Schemas.ModifySubnetAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyTrafficMirrorFilterNetworkServicesOperation = () =>
  queryOperation({
    name: "ModifyTrafficMirrorFilterNetworkServices",
    input: Schemas.ModifyTrafficMirrorFilterNetworkServicesRequest,
    output: Schemas.ModifyTrafficMirrorFilterNetworkServicesResult,
    errors: [],
  } as const);

const modifyTrafficMirrorFilterRuleOperation = () =>
  queryOperation({
    name: "ModifyTrafficMirrorFilterRule",
    input: Schemas.ModifyTrafficMirrorFilterRuleRequest,
    output: Schemas.ModifyTrafficMirrorFilterRuleResult,
    errors: [],
  } as const);

const modifyTrafficMirrorSessionOperation = () =>
  queryOperation({
    name: "ModifyTrafficMirrorSession",
    input: Schemas.ModifyTrafficMirrorSessionRequest,
    output: Schemas.ModifyTrafficMirrorSessionResult,
    errors: [],
  } as const);

const modifyTransitGatewayOperation = () =>
  queryOperation({
    name: "ModifyTransitGateway",
    input: Schemas.ModifyTransitGatewayRequest,
    output: Schemas.ModifyTransitGatewayResult,
    errors: [],
  } as const);

const modifyTransitGatewayAttachmentNatConfigurationOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayAttachmentNatConfiguration",
    input: Schemas.ModifyTransitGatewayAttachmentNatConfigurationRequest,
    output: Schemas.ModifyTransitGatewayAttachmentNatConfigurationResult,
    errors: [],
  } as const);

const modifyTransitGatewayMeteringPolicyOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayMeteringPolicy",
    input: Schemas.ModifyTransitGatewayMeteringPolicyRequest,
    output: Schemas.ModifyTransitGatewayMeteringPolicyResult,
    errors: [],
  } as const);

const modifyTransitGatewayPolicyTableEntryOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayPolicyTableEntry",
    input: Schemas.ModifyTransitGatewayPolicyTableEntryRequest,
    output: Schemas.ModifyTransitGatewayPolicyTableEntryResult,
    errors: [],
  } as const);

const modifyTransitGatewayPrefixListReferenceOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayPrefixListReference",
    input: Schemas.ModifyTransitGatewayPrefixListReferenceRequest,
    output: Schemas.ModifyTransitGatewayPrefixListReferenceResult,
    errors: [],
  } as const);

const modifyTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayVpcAttachment",
    input: Schemas.ModifyTransitGatewayVpcAttachmentRequest,
    output: Schemas.ModifyTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const modifyVerifiedAccessEndpointOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessEndpointRequest,
    output: Schemas.ModifyVerifiedAccessEndpointResult,
    errors: [],
  } as const);

const modifyVerifiedAccessEndpointPolicyOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessEndpointPolicy",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessEndpointPolicyRequest,
    output: Schemas.ModifyVerifiedAccessEndpointPolicyResult,
    errors: [],
  } as const);

const modifyVerifiedAccessGroupOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessGroup",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessGroupRequest,
    output: Schemas.ModifyVerifiedAccessGroupResult,
    errors: [],
  } as const);

const modifyVerifiedAccessGroupPolicyOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessGroupPolicy",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessGroupPolicyRequest,
    output: Schemas.ModifyVerifiedAccessGroupPolicyResult,
    errors: [],
  } as const);

const modifyVerifiedAccessInstanceOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessInstance",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessInstanceRequest,
    output: Schemas.ModifyVerifiedAccessInstanceResult,
    errors: [],
  } as const);

const modifyVerifiedAccessInstanceLoggingConfigurationOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessInstanceLoggingConfiguration",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessInstanceLoggingConfigurationRequest,
    output: Schemas.ModifyVerifiedAccessInstanceLoggingConfigurationResult,
    errors: [],
  } as const);

const modifyVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ModifyVerifiedAccessTrustProviderRequest,
    output: Schemas.ModifyVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const modifyVolumeOperation = () =>
  queryOperation({
    name: "ModifyVolume",
    input: Schemas.ModifyVolumeRequest,
    output: Schemas.ModifyVolumeResult,
    errors: [],
  } as const);

const modifyVolumeAttributeOperation = () =>
  queryOperation({
    name: "ModifyVolumeAttribute",
    input: Schemas.ModifyVolumeAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyVpcAttributeOperation = () =>
  queryOperation({
    name: "ModifyVpcAttribute",
    input: Schemas.ModifyVpcAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyVpcBlockPublicAccessExclusionOperation = () =>
  queryOperation({
    name: "ModifyVpcBlockPublicAccessExclusion",
    input: Schemas.ModifyVpcBlockPublicAccessExclusionRequest,
    output: Schemas.ModifyVpcBlockPublicAccessExclusionResult,
    errors: [],
  } as const);

const modifyVpcBlockPublicAccessOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpcBlockPublicAccessOptions",
    input: Schemas.ModifyVpcBlockPublicAccessOptionsRequest,
    output: Schemas.ModifyVpcBlockPublicAccessOptionsResult,
    errors: [],
  } as const);

const modifyVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "ModifyVpcEncryptionControl",
    input: Schemas.ModifyVpcEncryptionControlRequest,
    output: Schemas.ModifyVpcEncryptionControlResult,
    errors: [],
  } as const);

const modifyVpcEndpointOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpoint",
    input: Schemas.ModifyVpcEndpointRequest,
    output: Schemas.ModifyVpcEndpointResult,
    errors: [],
  } as const);

const modifyVpcEndpointConnectionNotificationOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointConnectionNotification",
    input: Schemas.ModifyVpcEndpointConnectionNotificationRequest,
    output: Schemas.ModifyVpcEndpointConnectionNotificationResult,
    errors: [],
  } as const);

const modifyVpcEndpointPayerResponsibilityOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointPayerResponsibility",
    input: Schemas.ModifyVpcEndpointPayerResponsibilityRequest,
    output: Schemas.ModifyVpcEndpointPayerResponsibilityResult,
    errors: [],
  } as const);

const modifyVpcEndpointServiceConfigurationOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointServiceConfiguration",
    input: Schemas.ModifyVpcEndpointServiceConfigurationRequest,
    output: Schemas.ModifyVpcEndpointServiceConfigurationResult,
    errors: [],
  } as const);

const modifyVpcEndpointServicePayerResponsibilityOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointServicePayerResponsibility",
    input: Schemas.ModifyVpcEndpointServicePayerResponsibilityRequest,
    output: Schemas.ModifyVpcEndpointServicePayerResponsibilityResult,
    errors: [],
  } as const);

const modifyVpcEndpointServicePermissionsOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointServicePermissions",
    input: Schemas.ModifyVpcEndpointServicePermissionsRequest,
    output: Schemas.ModifyVpcEndpointServicePermissionsResult,
    errors: [],
  } as const);

const modifyVpcPeeringConnectionOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpcPeeringConnectionOptions",
    input: Schemas.ModifyVpcPeeringConnectionOptionsRequest,
    output: Schemas.ModifyVpcPeeringConnectionOptionsResult,
    errors: [],
  } as const);

const modifyVpcTenancyOperation = () =>
  queryOperation({
    name: "ModifyVpcTenancy",
    input: Schemas.ModifyVpcTenancyRequest,
    output: Schemas.ModifyVpcTenancyResult,
    errors: [],
  } as const);

const modifyVpnConnectionOperation = () =>
  queryOperation({
    name: "ModifyVpnConnection",
    input: Schemas.ModifyVpnConnectionRequest,
    output: Schemas.ModifyVpnConnectionResult,
    errors: [],
  } as const);

const modifyVpnConnectionOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpnConnectionOptions",
    input: Schemas.ModifyVpnConnectionOptionsRequest,
    output: Schemas.ModifyVpnConnectionOptionsResult,
    errors: [],
  } as const);

const modifyVpnTunnelCertificateOperation = () =>
  queryOperation({
    name: "ModifyVpnTunnelCertificate",
    input: Schemas.ModifyVpnTunnelCertificateRequest,
    output: Schemas.ModifyVpnTunnelCertificateResult,
    errors: [],
  } as const);

const modifyVpnTunnelOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpnTunnelOptions",
    input: Schemas.ModifyVpnTunnelOptionsRequest,
    output: Schemas.ModifyVpnTunnelOptionsResult,
    errors: [],
  } as const);

const monitorInstancesOperation = () =>
  queryOperation({
    name: "MonitorInstances",
    input: Schemas.MonitorInstancesRequest,
    output: Schemas.MonitorInstancesResult,
    errors: [],
  } as const);

const moveAddressToVpcOperation = () =>
  queryOperation({
    name: "MoveAddressToVpc",
    input: Schemas.MoveAddressToVpcRequest,
    output: Schemas.MoveAddressToVpcResult,
    errors: [],
  } as const);

const moveByoipCidrToIpamOperation = () =>
  queryOperation({
    name: "MoveByoipCidrToIpam",
    input: Schemas.MoveByoipCidrToIpamRequest,
    output: Schemas.MoveByoipCidrToIpamResult,
    errors: [],
  } as const);

const moveCapacityReservationInstancesOperation = () =>
  queryOperation({
    name: "MoveCapacityReservationInstances",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.MoveCapacityReservationInstancesRequest,
    output: Schemas.MoveCapacityReservationInstancesResult,
    errors: [],
  } as const);

const provisionByoipCidrOperation = () =>
  queryOperation({
    name: "ProvisionByoipCidr",
    input: Schemas.ProvisionByoipCidrRequest,
    output: Schemas.ProvisionByoipCidrResult,
    errors: [],
  } as const);

const provisionIpamByoasnOperation = () =>
  queryOperation({
    name: "ProvisionIpamByoasn",
    input: Schemas.ProvisionIpamByoasnRequest,
    output: Schemas.ProvisionIpamByoasnResult,
    errors: [],
  } as const);

const provisionIpamPoolCidrOperation = () =>
  queryOperation({
    name: "ProvisionIpamPoolCidr",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.ProvisionIpamPoolCidrRequest,
    output: Schemas.ProvisionIpamPoolCidrResult,
    errors: [],
  } as const);

const provisionPublicIpv4PoolCidrOperation = () =>
  queryOperation({
    name: "ProvisionPublicIpv4PoolCidr",
    input: Schemas.ProvisionPublicIpv4PoolCidrRequest,
    output: Schemas.ProvisionPublicIpv4PoolCidrResult,
    errors: [],
  } as const);

const purchaseCapacityBlockOperation = () =>
  queryOperation({
    name: "PurchaseCapacityBlock",
    input: Schemas.PurchaseCapacityBlockRequest,
    output: Schemas.PurchaseCapacityBlockResult,
    errors: [],
  } as const);

const purchaseCapacityBlockExtensionOperation = () =>
  queryOperation({
    name: "PurchaseCapacityBlockExtension",
    input: Schemas.PurchaseCapacityBlockExtensionRequest,
    output: Schemas.PurchaseCapacityBlockExtensionResult,
    errors: [],
  } as const);

const purchaseHostReservationOperation = () =>
  queryOperation({
    name: "PurchaseHostReservation",
    input: Schemas.PurchaseHostReservationRequest,
    output: Schemas.PurchaseHostReservationResult,
    errors: [],
  } as const);

const purchaseReservedInstancesOfferingOperation = () =>
  queryOperation({
    name: "PurchaseReservedInstancesOffering",
    input: Schemas.PurchaseReservedInstancesOfferingRequest,
    output: Schemas.PurchaseReservedInstancesOfferingResult,
    errors: [],
  } as const);

const purchaseScheduledInstancesOperation = () =>
  queryOperation({
    name: "PurchaseScheduledInstances",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.PurchaseScheduledInstancesRequest,
    output: Schemas.PurchaseScheduledInstancesResult,
    errors: [],
  } as const);

const rebootInstancesOperation = () =>
  queryOperation({
    name: "RebootInstances",
    input: Schemas.RebootInstancesRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const registerImageOperation = () =>
  queryOperation({
    name: "RegisterImage",
    input: Schemas.RegisterImageRequest,
    output: Schemas.RegisterImageResult,
    errors: [],
  } as const);

const registerInstanceEventNotificationAttributesOperation = () =>
  queryOperation({
    name: "RegisterInstanceEventNotificationAttributes",
    input: Schemas.RegisterInstanceEventNotificationAttributesRequest,
    output: Schemas.RegisterInstanceEventNotificationAttributesResult,
    errors: [],
  } as const);

const registerTransitGatewayMulticastGroupMembersOperation = () =>
  queryOperation({
    name: "RegisterTransitGatewayMulticastGroupMembers",
    input: Schemas.RegisterTransitGatewayMulticastGroupMembersRequest,
    output: Schemas.RegisterTransitGatewayMulticastGroupMembersResult,
    errors: [],
  } as const);

const registerTransitGatewayMulticastGroupSourcesOperation = () =>
  queryOperation({
    name: "RegisterTransitGatewayMulticastGroupSources",
    input: Schemas.RegisterTransitGatewayMulticastGroupSourcesRequest,
    output: Schemas.RegisterTransitGatewayMulticastGroupSourcesResult,
    errors: [],
  } as const);

const rejectCapacityReservationBillingOwnershipOperation = () =>
  queryOperation({
    name: "RejectCapacityReservationBillingOwnership",
    input: Schemas.RejectCapacityReservationBillingOwnershipRequest,
    output: Schemas.RejectCapacityReservationBillingOwnershipResult,
    errors: [],
  } as const);

const rejectTransitGatewayClientVpnAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayClientVpnAttachment",
    input: Schemas.RejectTransitGatewayClientVpnAttachmentRequest,
    output: Schemas.RejectTransitGatewayClientVpnAttachmentResult,
    errors: [],
  } as const);

const rejectTransitGatewayMulticastDomainAssociationsOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayMulticastDomainAssociations",
    input: Schemas.RejectTransitGatewayMulticastDomainAssociationsRequest,
    output: Schemas.RejectTransitGatewayMulticastDomainAssociationsResult,
    errors: [],
  } as const);

const rejectTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayPeeringAttachment",
    input: Schemas.RejectTransitGatewayPeeringAttachmentRequest,
    output: Schemas.RejectTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const rejectTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayVpcAttachment",
    input: Schemas.RejectTransitGatewayVpcAttachmentRequest,
    output: Schemas.RejectTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const rejectVpcEndpointConnectionsOperation = () =>
  queryOperation({
    name: "RejectVpcEndpointConnections",
    input: Schemas.RejectVpcEndpointConnectionsRequest,
    output: Schemas.RejectVpcEndpointConnectionsResult,
    errors: [],
  } as const);

const rejectVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "RejectVpcPeeringConnection",
    input: Schemas.RejectVpcPeeringConnectionRequest,
    output: Schemas.RejectVpcPeeringConnectionResult,
    errors: [],
  } as const);

const releaseAddressOperation = () =>
  queryOperation({
    name: "ReleaseAddress",
    input: Schemas.ReleaseAddressRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const releaseHostsOperation = () =>
  queryOperation({
    name: "ReleaseHosts",
    input: Schemas.ReleaseHostsRequest,
    output: Schemas.ReleaseHostsResult,
    errors: [],
  } as const);

const releaseIpamPoolAllocationOperation = () =>
  queryOperation({
    name: "ReleaseIpamPoolAllocation",
    input: Schemas.ReleaseIpamPoolAllocationRequest,
    output: Schemas.ReleaseIpamPoolAllocationResult,
    errors: [],
  } as const);

const replaceIamInstanceProfileAssociationOperation = () =>
  queryOperation({
    name: "ReplaceIamInstanceProfileAssociation",
    input: Schemas.ReplaceIamInstanceProfileAssociationRequest,
    output: Schemas.ReplaceIamInstanceProfileAssociationResult,
    errors: [],
  } as const);

const replaceImageCriteriaInAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "ReplaceImageCriteriaInAllowedImagesSettings",
    input: Schemas.ReplaceImageCriteriaInAllowedImagesSettingsRequest,
    output: Schemas.ReplaceImageCriteriaInAllowedImagesSettingsResult,
    errors: [],
  } as const);

const replaceImageInstanceTypeSpecificationOperation = () =>
  queryOperation({
    name: "ReplaceImageInstanceTypeSpecification",
    input: Schemas.ReplaceImageInstanceTypeSpecificationRequest,
    output: Schemas.ReplaceImageInstanceTypeSpecificationResult,
    errors: [],
  } as const);

const replaceNetworkAclAssociationOperation = () =>
  queryOperation({
    name: "ReplaceNetworkAclAssociation",
    input: Schemas.ReplaceNetworkAclAssociationRequest,
    output: Schemas.ReplaceNetworkAclAssociationResult,
    errors: [],
  } as const);

const replaceNetworkAclEntryOperation = () =>
  queryOperation({
    name: "ReplaceNetworkAclEntry",
    input: Schemas.ReplaceNetworkAclEntryRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const replaceRouteOperation = () =>
  queryOperation({
    name: "ReplaceRoute",
    input: Schemas.ReplaceRouteRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const replaceRouteTableAssociationOperation = () =>
  queryOperation({
    name: "ReplaceRouteTableAssociation",
    input: Schemas.ReplaceRouteTableAssociationRequest,
    output: Schemas.ReplaceRouteTableAssociationResult,
    errors: [],
  } as const);

const replaceTransitGatewayRouteOperation = () =>
  queryOperation({
    name: "ReplaceTransitGatewayRoute",
    input: Schemas.ReplaceTransitGatewayRouteRequest,
    output: Schemas.ReplaceTransitGatewayRouteResult,
    errors: [],
  } as const);

const replaceVpnTunnelOperation = () =>
  queryOperation({
    name: "ReplaceVpnTunnel",
    input: Schemas.ReplaceVpnTunnelRequest,
    output: Schemas.ReplaceVpnTunnelResult,
    errors: [],
  } as const);

const reportInstanceStatusOperation = () =>
  queryOperation({
    name: "ReportInstanceStatus",
    input: Schemas.ReportInstanceStatusRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const requestSpotFleetOperation = () =>
  queryOperation({
    name: "RequestSpotFleet",
    input: Schemas.RequestSpotFleetRequest,
    output: Schemas.RequestSpotFleetResponse,
    errors: [],
  } as const);

const requestSpotInstancesOperation = () =>
  queryOperation({
    name: "RequestSpotInstances",
    input: Schemas.RequestSpotInstancesRequest,
    output: Schemas.RequestSpotInstancesResult,
    errors: [],
  } as const);

const resetAddressAttributeOperation = () =>
  queryOperation({
    name: "ResetAddressAttribute",
    input: Schemas.ResetAddressAttributeRequest,
    output: Schemas.ResetAddressAttributeResult,
    errors: [],
  } as const);

const resetEbsDefaultKmsKeyIdOperation = () =>
  queryOperation({
    name: "ResetEbsDefaultKmsKeyId",
    input: Schemas.ResetEbsDefaultKmsKeyIdRequest,
    output: Schemas.ResetEbsDefaultKmsKeyIdResult,
    errors: [],
  } as const);

const resetFpgaImageAttributeOperation = () =>
  queryOperation({
    name: "ResetFpgaImageAttribute",
    input: Schemas.ResetFpgaImageAttributeRequest,
    output: Schemas.ResetFpgaImageAttributeResult,
    errors: [],
  } as const);

const resetImageAttributeOperation = () =>
  queryOperation({
    name: "ResetImageAttribute",
    input: Schemas.ResetImageAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const resetInstanceAttributeOperation = () =>
  queryOperation({
    name: "ResetInstanceAttribute",
    input: Schemas.ResetInstanceAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const resetNetworkInterfaceAttributeOperation = () =>
  queryOperation({
    name: "ResetNetworkInterfaceAttribute",
    input: Schemas.ResetNetworkInterfaceAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const resetSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ResetSnapshotAttribute",
    input: Schemas.ResetSnapshotAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const restoreAddressToClassicOperation = () =>
  queryOperation({
    name: "RestoreAddressToClassic",
    input: Schemas.RestoreAddressToClassicRequest,
    output: Schemas.RestoreAddressToClassicResult,
    errors: [],
  } as const);

const restoreImageFromRecycleBinOperation = () =>
  queryOperation({
    name: "RestoreImageFromRecycleBin",
    input: Schemas.RestoreImageFromRecycleBinRequest,
    output: Schemas.RestoreImageFromRecycleBinResult,
    errors: [],
  } as const);

const restoreManagedPrefixListVersionOperation = () =>
  queryOperation({
    name: "RestoreManagedPrefixListVersion",
    input: Schemas.RestoreManagedPrefixListVersionRequest,
    output: Schemas.RestoreManagedPrefixListVersionResult,
    errors: [],
  } as const);

const restoreSnapshotFromRecycleBinOperation = () =>
  queryOperation({
    name: "RestoreSnapshotFromRecycleBin",
    input: Schemas.RestoreSnapshotFromRecycleBinRequest,
    output: Schemas.RestoreSnapshotFromRecycleBinResult,
    errors: [],
  } as const);

const restoreSnapshotTierOperation = () =>
  queryOperation({
    name: "RestoreSnapshotTier",
    input: Schemas.RestoreSnapshotTierRequest,
    output: Schemas.RestoreSnapshotTierResult,
    errors: [],
  } as const);

const restoreVolumeFromRecycleBinOperation = () =>
  queryOperation({
    name: "RestoreVolumeFromRecycleBin",
    input: Schemas.RestoreVolumeFromRecycleBinRequest,
    output: Schemas.RestoreVolumeFromRecycleBinResult,
    errors: [],
  } as const);

const revokeClientVpnIngressOperation = () =>
  queryOperation({
    name: "RevokeClientVpnIngress",
    input: Schemas.RevokeClientVpnIngressRequest,
    output: Schemas.RevokeClientVpnIngressResult,
    errors: [],
  } as const);

const revokeSecurityGroupEgressOperation = () =>
  queryOperation({
    name: "RevokeSecurityGroupEgress",
    input: Schemas.RevokeSecurityGroupEgressRequest,
    output: Schemas.RevokeSecurityGroupEgressResult,
    errors: [],
  } as const);

const revokeSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "RevokeSecurityGroupIngress",
    input: Schemas.RevokeSecurityGroupIngressRequest,
    output: Schemas.RevokeSecurityGroupIngressResult,
    errors: [],
  } as const);

const runInstancesOperation = () =>
  queryOperation({
    name: "RunInstances",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.RunInstancesRequest,
    output: Schemas.Reservation1,
    errors: [],
  } as const);

const runScheduledInstancesOperation = () =>
  queryOperation({
    name: "RunScheduledInstances",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.RunScheduledInstancesRequest,
    output: Schemas.RunScheduledInstancesResult,
    errors: [],
  } as const);

const searchLocalGatewayRoutesOperation = () =>
  queryOperation({
    name: "SearchLocalGatewayRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.SearchLocalGatewayRoutesRequest,
    output: Schemas.SearchLocalGatewayRoutesResult,
    errors: [],
  } as const);

const searchTransitGatewayMulticastGroupsOperation = () =>
  queryOperation({
    name: "SearchTransitGatewayMulticastGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.SearchTransitGatewayMulticastGroupsRequest,
    output: Schemas.SearchTransitGatewayMulticastGroupsResult,
    errors: [],
  } as const);

const searchTransitGatewayRoutesOperation = () =>
  queryOperation({
    name: "SearchTransitGatewayRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.SearchTransitGatewayRoutesRequest,
    output: Schemas.SearchTransitGatewayRoutesResult,
    errors: [],
  } as const);

const sendDiagnosticInterruptOperation = () =>
  queryOperation({
    name: "SendDiagnosticInterrupt",
    input: Schemas.SendDiagnosticInterruptRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const startDeclarativePoliciesReportOperation = () =>
  queryOperation({
    name: "StartDeclarativePoliciesReport",
    input: Schemas.StartDeclarativePoliciesReportRequest,
    output: Schemas.StartDeclarativePoliciesReportResult,
    errors: [],
  } as const);

const startInstancesOperation = () =>
  queryOperation({
    name: "StartInstances",
    input: Schemas.StartInstancesRequest,
    output: Schemas.StartInstancesResult,
    errors: [],
  } as const);

const startNetworkInsightsAccessScopeAnalysisOperation = () =>
  queryOperation({
    name: "StartNetworkInsightsAccessScopeAnalysis",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.StartNetworkInsightsAccessScopeAnalysisRequest,
    output: Schemas.StartNetworkInsightsAccessScopeAnalysisResult,
    errors: [],
  } as const);

const startNetworkInsightsAnalysisOperation = () =>
  queryOperation({
    name: "StartNetworkInsightsAnalysis",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.StartNetworkInsightsAnalysisRequest,
    output: Schemas.StartNetworkInsightsAnalysisResult,
    errors: [],
  } as const);

const startVpcEndpointServicePrivateDnsVerificationOperation = () =>
  queryOperation({
    name: "StartVpcEndpointServicePrivateDnsVerification",
    input: Schemas.StartVpcEndpointServicePrivateDnsVerificationRequest,
    output: Schemas.StartVpcEndpointServicePrivateDnsVerificationResult,
    errors: [],
  } as const);

const stopInstancesOperation = () =>
  queryOperation({
    name: "StopInstances",
    input: Schemas.StopInstancesRequest,
    output: Schemas.StopInstancesResult,
    errors: [],
  } as const);

const terminateClientVpnConnectionsOperation = () =>
  queryOperation({
    name: "TerminateClientVpnConnections",
    input: Schemas.TerminateClientVpnConnectionsRequest,
    output: Schemas.TerminateClientVpnConnectionsResult,
    errors: [],
  } as const);

const terminateInstancesOperation = () =>
  queryOperation({
    name: "TerminateInstances",
    input: Schemas.TerminateInstancesRequest,
    output: Schemas.TerminateInstancesResult,
    errors: [],
  } as const);

const unassignIpv6AddressesOperation = () =>
  queryOperation({
    name: "UnassignIpv6Addresses",
    input: Schemas.UnassignIpv6AddressesRequest,
    output: Schemas.UnassignIpv6AddressesResult,
    errors: [],
  } as const);

const unassignPrivateIpAddressesOperation = () =>
  queryOperation({
    name: "UnassignPrivateIpAddresses",
    input: Schemas.UnassignPrivateIpAddressesRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const unassignPrivateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "UnassignPrivateNatGatewayAddress",
    input: Schemas.UnassignPrivateNatGatewayAddressRequest,
    output: Schemas.UnassignPrivateNatGatewayAddressResult,
    errors: [],
  } as const);

const unlockSnapshotOperation = () =>
  queryOperation({
    name: "UnlockSnapshot",
    input: Schemas.UnlockSnapshotRequest,
    output: Schemas.UnlockSnapshotResult,
    errors: [],
  } as const);

const unmonitorInstancesOperation = () =>
  queryOperation({
    name: "UnmonitorInstances",
    input: Schemas.UnmonitorInstancesRequest,
    output: Schemas.UnmonitorInstancesResult,
    errors: [],
  } as const);

const updateCapacityManagerMonitoredTagKeysOperation = () =>
  queryOperation({
    name: "UpdateCapacityManagerMonitoredTagKeys",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.UpdateCapacityManagerMonitoredTagKeysRequest,
    output: Schemas.UpdateCapacityManagerMonitoredTagKeysResult,
    errors: [],
  } as const);

const updateCapacityManagerOrganizationsAccessOperation = () =>
  queryOperation({
    name: "UpdateCapacityManagerOrganizationsAccess",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.UpdateCapacityManagerOrganizationsAccessRequest,
    output: Schemas.UpdateCapacityManagerOrganizationsAccessResult,
    errors: [],
  } as const);

const updateInterruptibleCapacityReservationAllocationOperation = () =>
  queryOperation({
    name: "UpdateInterruptibleCapacityReservationAllocation",
    input: Schemas.UpdateInterruptibleCapacityReservationAllocationRequest,
    output: Schemas.UpdateInterruptibleCapacityReservationAllocationResult,
    errors: [],
  } as const);

const updateSecurityGroupRuleDescriptionsEgressOperation = () =>
  queryOperation({
    name: "UpdateSecurityGroupRuleDescriptionsEgress",
    input: Schemas.UpdateSecurityGroupRuleDescriptionsEgressRequest,
    output: Schemas.UpdateSecurityGroupRuleDescriptionsEgressResult,
    errors: [],
  } as const);

const updateSecurityGroupRuleDescriptionsIngressOperation = () =>
  queryOperation({
    name: "UpdateSecurityGroupRuleDescriptionsIngress",
    input: Schemas.UpdateSecurityGroupRuleDescriptionsIngressRequest,
    output: Schemas.UpdateSecurityGroupRuleDescriptionsIngressResult,
    errors: [],
  } as const);

const validateSecurityGroupQuotasForInterfaceOperation = () =>
  queryOperation({
    name: "ValidateSecurityGroupQuotasForInterface",
    input: Schemas.ValidateSecurityGroupQuotasForInterfaceRequest,
    output: Schemas.ValidateSecurityGroupQuotasForInterfaceResult,
    errors: [],
  } as const);

const withdrawByoipCidrOperation = () =>
  queryOperation({
    name: "WithdrawByoipCidr",
    input: Schemas.WithdrawByoipCidrRequest,
    output: Schemas.WithdrawByoipCidrResult,
    errors: [],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  ec2Service.version,
  "ec2Query",
);

/** Accepts an Elastic IP address transfer. For more information, see Accept a transferred Elastic IP address in the Amazon VPC User Guide. */
export const makeAcceptAddressTransfer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptAddressTransferOperation()),
  );

/** Accepts a request to assign billing of the available capacity of a shared Capacity Reservation to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeAcceptCapacityReservationBillingOwnership = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptCapacityReservationBillingOwnershipOperation(),
    ),
  );

/** Accepts the Convertible Reserved Instance exchange quote described in the GetReservedInstancesExchangeQuote call. */
export const makeAcceptReservedInstancesExchangeQuote = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptReservedInstancesExchangeQuoteOperation(),
    ),
  );

/** Accepts a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway owner must accept the attachment request before the Client VPN endpoint can route traffic through the Transit Gateway. */
export const makeAcceptTransitGatewayClientVpnAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewayClientVpnAttachmentOperation(),
    ),
  );

/** Accepts a request to associate subnets with a transit gateway multicast domain. */
export const makeAcceptTransitGatewayMulticastDomainAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewayMulticastDomainAssociationsOperation(),
    ),
  );

/** Accepts a transit gateway peering attachment request. The peering attachment must be in the pendingAcceptance state. */
export const makeAcceptTransitGatewayPeeringAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Accepts a request to attach a VPC to a transit gateway. */
export const makeAcceptTransitGatewayVpcAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptTransitGatewayVpcAttachmentOperation()),
  );

/** Accepts connection requests to your VPC endpoint service. */
export const makeAcceptVpcEndpointConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptVpcEndpointConnectionsOperation()),
  );

/** Accept a VPC peering connection request. To accept a request, the VPC peering connection must be in the pending-acceptance state, and you must be the owner of the peer VPC. Use DescribeVpcPeeringConnections to view your outstanding VPC peering connection requests. */
export const makeAcceptVpcPeeringConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptVpcPeeringConnectionOperation()),
  );

/** Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). */
export const makeAdvertiseByoipCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(advertiseByoipCidrOperation()),
  );

/** Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account. */
export const makeAllocateAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateAddressOperation()),
  );

/** Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate. */
export const makeAllocateHosts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateHostsOperation()),
  );

/** Allocate a CIDR from an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. */
export const makeAllocateIpamPoolCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateIpamPoolCidrOperation()),
  );

/** Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups. */
export const makeApplySecurityGroupsToClientVpnTargetNetwork = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      applySecurityGroupsToClientVpnTargetNetworkOperation(),
    ),
  );

/** Assigns the specified IPv6 addresses to the specified network interface. You can specify specific IPv6 addresses, or you can specify the number of IPv6 addresses to be automatically assigned from the subnet's IPv6 CIDR block range. You can assign as many IPv6 addresses to a network interface as you can assign private IPv4 addresses, and the limit varies by instance type. */
export const makeAssignIpv6Addresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(assignIpv6AddressesOperation()),
  );

/** Assigns the specified secondary private IP addresses to the specified network interface. */
export const makeAssignPrivateIpAddresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(assignPrivateIpAddressesOperation()),
  );

/** Assigns private IPv4 addresses to a private NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
export const makeAssignPrivateNatGatewayAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(assignPrivateNatGatewayAddressOperation()),
  );

/** Associates an Elastic IP address, or carrier IP address (for instances that are in subnets in Wavelength Zones) with an instance or a network interface. Before you can use an Elastic IP address, you must allocate it to your account. */
export const makeAssociateAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateAddressOperation()),
  );

/** Associates an application status check with instances or tags. Once you create an association, health monitoring automatically begins for the specified instances or for instances that match the specified tags. The following rules apply: */
export const makeAssociateApplicationStatusCheck = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateApplicationStatusCheckOperation()),
  );

/** Initiates a request to assign billing of the unused capacity of a shared Capacity Reservation to a consumer account that is consolidated under the same Amazon Web Services organizations payer account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeAssociateCapacityReservationBillingOwner = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateCapacityReservationBillingOwnerOperation(),
    ),
  );

/** Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy. */
export const makeAssociateClientVpnTargetNetwork = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateClientVpnTargetNetworkOperation()),
  );

/** Associates a set of DHCP options (that you've previously created) with the specified VPC, or associates no DHCP options with the VPC. Success means AWS accepted the request. */
export const makeAssociateDhcpOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateDhcpOptionsOperation()),
  );

/** Associates an Identity and Access Management (IAM) role with an Certificate Manager (ACM) certificate. This enables the certificate to be used by the ACM for Nitro Enclaves application inside an enclave. For more information, see Certificate Manager for Nitro Enclaves in the Amazon Web Services Nitro Enclaves User Guide. */
export const makeAssociateEnclaveCertificateIamRole = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateEnclaveCertificateIamRoleOperation(),
    ),
  );

/** Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance. */
export const makeAssociateIamInstanceProfile = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateIamInstanceProfileOperation()),
  );

/** Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window. */
export const makeAssociateInstanceEventWindow = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateInstanceEventWindowOperation()),
  );

/** Associates your Autonomous System Number (ASN) with a BYOIP CIDR that you own in the same Amazon Web Services Region. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeAssociateIpamByoasn = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateIpamByoasnOperation()),
  );

/** Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeAssociateIpamResourceDiscovery = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateIpamResourceDiscoveryOperation()),
  );

/** Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
export const makeAssociateNatGatewayAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateNatGatewayAddressOperation()),
  );

/** Associates a route server with a VPC to enable dynamic route updates. */
export const makeAssociateRouteServer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateRouteServerOperation()),
  );

/** Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets. */
export const makeAssociateRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateRouteTableOperation()),
  );

/** Associates a security group with another VPC in the same Region. This enables you to use the same security group with network interfaces and instances in the specified VPC. */
export const makeAssociateSecurityGroupVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateSecurityGroupVpcOperation()),
  );

/** Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. */
export const makeAssociateSubnetCidrBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateSubnetCidrBlockOperation()),
  );

/** Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain. */
export const makeAssociateTransitGatewayMulticastDomain = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Associates the specified transit gateway attachment with a transit gateway policy table. */
export const makeAssociateTransitGatewayPolicyTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateTransitGatewayPolicyTableOperation(),
    ),
  );

/** Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment. */
export const makeAssociateTransitGatewayRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateTransitGatewayRouteTableOperation()),
  );

/** Associates a branch network interface with a trunk network interface. */
export const makeAssociateTrunkInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateTrunkInterfaceOperation()),
  );

/** Associates a CIDR block with your VPC. You can associate a secondary IPv4 CIDR block, an Amazon-provided IPv6 CIDR block, or an IPv6 CIDR block from an IPv6 address pool that you provisioned through bring your own IP addresses (BYOIP). */
export const makeAssociateVpcCidrBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateVpcCidrBlockOperation()),
  );

/** This action is deprecated. */
export const makeAttachClassicLinkVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachClassicLinkVpcOperation()),
  );

/** Attaches a watermark to a non-public AMI. The watermark is a structured identifier that automatically propagates to all derivative images created through CreateImage, and CopyImage. */
export const makeAttachImageWatermark = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachImageWatermarkOperation()),
  );

/** Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information, see Internet gateways in the Amazon VPC User Guide. Success means AWS accepted the request. */
export const makeAttachInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachInternetGatewayOperation()),
  );

/** Attaches a network interface to an instance. */
export const makeAttachNetworkInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachNetworkInterfaceOperation()),
  );

/** Attaches the specified Amazon Web Services Verified Access trust provider to the specified Amazon Web Services Verified Access instance. */
export const makeAttachVerifiedAccessTrustProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVerifiedAccessTrustProviderOperation()),
  );

/** Attaches an Amazon EBS volume to a running or stopped instance, and exposes it to the instance with the specified device name. */
export const makeAttachVolume = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVolumeOperation()),
  );

/** Attaches an available virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time. */
export const makeAttachVpnGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVpnGatewayOperation()),
  );

/** Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks. */
export const makeAuthorizeClientVpnIngress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(authorizeClientVpnIngressOperation()),
  );

/** Adds the specified outbound (egress) rules to a security group. */
export const makeAuthorizeSecurityGroupEgress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(authorizeSecurityGroupEgressOperation()),
  );

/** Adds the specified inbound (ingress) rules to a security group. */
export const makeAuthorizeSecurityGroupIngress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(authorizeSecurityGroupIngressOperation()),
  );

/** Modifies multiple routing policy registrations in a single operation. You can create, update, or delete Route Origin Authorizations (ROAs) in batch. */
export const makeBatchModifyIpamRoutingPolicyRegistrations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      batchModifyIpamRoutingPolicyRegistrationsOperation(),
    ),
  );

/** Bundles an Amazon instance store-backed Windows instance. */
export const makeBundleInstance = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(bundleInstanceOperation()),
  );

/** Cancels a bundling operation for an instance store-backed Windows instance. */
export const makeCancelBundleTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelBundleTaskOperation()),
  );

/** Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to cancelled. */
export const makeCancelCapacityReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelCapacityReservationOperation()),
  );

/** Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens: */
export const makeCancelCapacityReservationFleets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelCapacityReservationFleetsOperation()),
  );

/** Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception. Success means AWS accepted the request. */
export const makeCancelConversionTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelConversionTaskOperation()),
  );

/** Cancels the generation of an account status report. */
export const makeCancelDeclarativePoliciesReport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelDeclarativePoliciesReportOperation()),
  );

/** Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error. Success means AWS accepted the request. */
export const makeCancelExportTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelExportTaskOperation()),
  );

/** Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see Cancel having an AMI shared with your Amazon Web Services account in the Amazon EC2 User Guide. */
export const makeCancelImageLaunchPermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelImageLaunchPermissionOperation()),
  );

/** Cancels an in-process import virtual machine or import snapshot task. */
export const makeCancelImportTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelImportTaskOperation()),
  );

/** Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace. */
export const makeCancelReservedInstancesListing = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelReservedInstancesListingOperation()),
  );

/** Cancels the specified Spot Fleet requests. */
export const makeCancelSpotFleetRequests = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelSpotFleetRequestsOperation()),
  );

/** Cancels one or more Spot Instance requests. */
export const makeCancelSpotInstanceRequests = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelSpotInstanceRequestsOperation()),
  );

/** Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support. */
export const makeConfirmProductInstance = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(confirmProductInstanceOperation()),
  );

/** Copies the specified Amazon FPGA Image (AFI) to the current Region. */
export const makeCopyFpgaImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copyFpgaImageOperation()),
  );

/** Initiates an AMI copy operation. You must specify the source AMI ID and both the source and destination locations. The copy operation must be initiated in the destination Region. */
export const makeCopyImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copyImageOperation()),
  );

/** Creates an exact copy of an Amazon EBS snapshot. */
export const makeCopySnapshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copySnapshotOperation()),
  );

/** Creates a crash-consistent, point-in-time copy of an existing Amazon EBS volume within the same Availability Zone. The volume copy can be attached to an Amazon EC2 instance once it reaches the available state. For more information, see Copy an Amazon EBS volume. */
export const makeCopyVolumes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copyVolumesOperation()),
  );

/** Creates an application status check for monitoring the health of applications running on your instances. You can configure the protocol, port, path, and thresholds for the health check. The following rules apply: */
export const makeCreateApplicationStatusCheck = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createApplicationStatusCheckOperation()),
  );

/** Creates a new data export configuration for EC2 Capacity Manager. This allows you to automatically export capacity usage data to an S3 bucket on a scheduled basis. The exported data includes metrics for On-Demand, Spot, and Capacity Reservations usage across your organization. */
export const makeCreateCapacityManagerDataExport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCapacityManagerDataExportOperation()),
  );

/** Creates a new Capacity Reservation with the specified attributes. Capacity Reservations enable you to reserve capacity for your Amazon EC2 instances in a specific Availability Zone for any duration. */
export const makeCreateCapacityReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCapacityReservationOperation()),
  );

/** Create a new Capacity Reservation by splitting the capacity of the source Capacity Reservation. The new Capacity Reservation will have the same attributes as the source Capacity Reservation except for tags. The source Capacity Reservation must be active and owned by your Amazon Web Services account. */
export const makeCreateCapacityReservationBySplitting = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createCapacityReservationBySplittingOperation(),
    ),
  );

/** Generates a cancellation quote for a future-dated Capacity Reservation that is within its commitment duration. The quote includes the cancellation terms and a quote ID that you can pass to the CancelCapacityReservation action. Cancellation quotes are valid for 24 hours. */
export const makeCreateCapacityReservationCancellationQuote = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createCapacityReservationCancellationQuoteOperation(),
    ),
  );

/** Generates a quote for changing the start date of a future-dated Capacity Reservation that has not yet been delivered. The quote includes the new start date, the resulting commitment end date, and a quote ID. Pass the quote ID to ModifyCapacityReservation to apply the change. */
export const makeCreateCapacityReservationDateChangeQuote = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createCapacityReservationDateChangeQuoteOperation(),
    ),
  );

/** Creates a Capacity Reservation Fleet. For more information, see Create a Capacity Reservation Fleet in the Amazon EC2 User Guide. */
export const makeCreateCapacityReservationFleet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCapacityReservationFleetOperation()),
  );

/** Creates a carrier gateway. For more information about carrier gateways, see Carrier gateways in the Amazon Web Services Wavelength Developer Guide. */
export const makeCreateCarrierGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCarrierGatewayOperation()),
  );

/** Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated. */
export const makeCreateClientVpnEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createClientVpnEndpointOperation()),
  );

/** Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks. */
export const makeCreateClientVpnRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createClientVpnRouteOperation()),
  );

/** Creates a range of customer-owned IP addresses. */
export const makeCreateCoipCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCoipCidrOperation()),
  );

/** Creates a pool of customer-owned IP (CoIP) addresses. */
export const makeCreateCoipPool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCoipPoolOperation()),
  );

/** Provides information to Amazon Web Services about your customer gateway device. The customer gateway device is the appliance at your end of the VPN connection. You must provide the IP address of the customer gateway device’s external interface. The IP address must be static and can be behind a device performing network address translation (NAT). */
export const makeCreateCustomerGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCustomerGatewayOperation()),
  );

/** Creates a default subnet with a size /20 IPv4 CIDR block in the specified Availability Zone in your default VPC. You can have only one default subnet per Availability Zone. For more information, see Create a default subnet in the Amazon VPC User Guide. */
export const makeCreateDefaultSubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createDefaultSubnetOperation()),
  );

/** Creates a default VPC with a size /16 IPv4 CIDR block and a default subnet in each Availability Zone. For more information about the components of a default VPC, see Default VPCs in the Amazon VPC User Guide. You cannot specify the components of the default VPC yourself. */
export const makeCreateDefaultVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createDefaultVpcOperation()),
  );

/** Delegates ownership of the Amazon EBS root volume for an Apple silicon Mac instance to an administrative user. */
export const makeCreateDelegateMacVolumeOwnershipTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createDelegateMacVolumeOwnershipTaskOperation(),
    ),
  );

/** Creates a custom set of DHCP options. After you create a DHCP option set, you associate it with a VPC. After you associate a DHCP option set with a VPC, all existing and newly launched instances in the VPC use this set of DHCP options. */
export const makeCreateDhcpOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createDhcpOptionsOperation()),
  );

/** [IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance. */
export const makeCreateEgressOnlyInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createEgressOnlyInternetGatewayOperation()),
  );

/** Creates an EC2 Fleet that contains the configuration information for On-Demand Instances and Spot Instances. Instances are launched immediately if there is available capacity. */
export const makeCreateFleet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createFleetOperation()),
  );

/** Creates one or more flow logs to capture information about IP traffic for a specific network interface, subnet, or VPC. */
export const makeCreateFlowLogs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createFlowLogsOperation()),
  );

/** Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP). */
export const makeCreateFpgaImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createFpgaImageOperation()),
  );

/** Creates an Amazon EBS-backed AMI from an Amazon EBS-backed instance that is either running or stopped. */
export const makeCreateImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createImageOperation()),
  );

/** Creates a report that shows how your image is used across other Amazon Web Services accounts. The report provides visibility into which accounts are using the specified image, and how many resources (EC2 instances or launch templates) are referencing it. */
export const makeCreateImageUsageReport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createImageUsageReportOperation()),
  );

/** Creates an EC2 Instance Connect Endpoint. */
export const makeCreateInstanceConnectEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInstanceConnectEndpointOperation()),
  );

/** Creates an event window in which scheduled events for the associated Amazon EC2 instances can run. */
export const makeCreateInstanceEventWindow = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInstanceEventWindowOperation()),
  );

/** Exports a running or stopped instance to an Amazon S3 bucket. */
export const makeCreateInstanceExportTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInstanceExportTaskOperation()),
  );

/** Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using AttachInternetGateway. */
export const makeCreateInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInternetGatewayOperation()),
  );

/** Creates an interruptible Capacity Reservation by specifying the number of unused instances you want to allocate from your source reservation. This helps you make unused capacity available for other workloads within your account while maintaining control to reclaim it. */
export const makeCreateInterruptibleCapacityReservationAllocation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createInterruptibleCapacityReservationAllocationOperation(),
    ),
  );

/** Create an IPAM. Amazon VPC IP Address Manager (IPAM) is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization. */
export const makeCreateIpam = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamOperation()),
  );

/** Create a verification token. */
export const makeCreateIpamExternalResourceVerificationToken = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamExternalResourceVerificationTokenOperation(),
    ),
  );

/** Creates an association between an IPAM and a Regional Internet Registry (RIR) for Resource Public Key Infrastructure (RPKI) management. You can use this association to create Route Origin Authorizations (ROAs) for IP address prefixes registered with the internet registry. Your IPAM must be in the Advanced tier to use this feature. */
export const makeCreateIpamInternetRegistryAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamInternetRegistryAssociationOperation(),
    ),
  );

/** Creates an IPAM policy. */
export const makeCreateIpamPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamPolicyOperation()),
  );

/** Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each. */
export const makeCreateIpamPool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamPoolOperation()),
  );

/** Creates an IPAM prefix list resolver. */
export const makeCreateIpamPrefixListResolver = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamPrefixListResolverOperation()),
  );

/** Creates an IPAM prefix list resolver target. */
export const makeCreateIpamPrefixListResolverTarget = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamPrefixListResolverTargetOperation(),
    ),
  );

/** Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeCreateIpamResourceDiscovery = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamResourceDiscoveryOperation()),
  );

/** Creates a routing policy registration and publishes Route Origin Authorizations (ROAs) to the RPKI for the specified CIDR prefix and ASNs. */
export const makeCreateIpamRoutingPolicyRegistration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamRoutingPolicyRegistrationOperation(),
    ),
  );

/** Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict. */
export const makeCreateIpamScope = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamScopeOperation()),
  );

/** Creates an ED25519 or 2048-bit RSA key pair with the specified name and in the specified format. Amazon EC2 stores the public key and displays the private key for you to save to a file. The private key is returned as an unencrypted PEM encoded PKCS#1 private key or an unencrypted PPK formatted private key for use with PuTTY. If a key with the specified name already exists, Amazon EC2 returns an error. */
export const makeCreateKeyPair = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createKeyPairOperation()),
  );

/** Creates a launch template. */
export const makeCreateLaunchTemplate = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLaunchTemplateOperation()),
  );

/** Creates a new version of a launch template. You must specify an existing launch template, either by name or ID. You can determine whether the new version inherits parameters from a source version, and add or overwrite parameters as needed. */
export const makeCreateLaunchTemplateVersion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLaunchTemplateVersionOperation()),
  );

/** Creates a static route for the specified local gateway route table. You must specify one of the following targets: */
export const makeCreateLocalGatewayRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLocalGatewayRouteOperation()),
  );

/** Creates a local gateway route table. */
export const makeCreateLocalGatewayRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLocalGatewayRouteTableOperation()),
  );

/** Creates a local gateway route table virtual interface group association. */
export const makeCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  () =>
    FxEffect.map(AwsOperationClient, (aws) =>
      aws.bindOperation(ec2Service)(
        createLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation(),
      ),
    );

/** Associates the specified VPC with the specified local gateway route table. */
export const makeCreateLocalGatewayRouteTableVpcAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createLocalGatewayRouteTableVpcAssociationOperation(),
    ),
  );

/** Create a virtual interface for a local gateway. */
export const makeCreateLocalGatewayVirtualInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createLocalGatewayVirtualInterfaceOperation(),
    ),
  );

/** Create a local gateway virtual interface group. */
export const makeCreateLocalGatewayVirtualInterfaceGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createLocalGatewayVirtualInterfaceGroupOperation(),
    ),
  );

/** Creates a System Integrity Protection (SIP) modification task to configure the SIP settings for an x86 Mac instance or Apple silicon Mac instance. For more information, see Configure SIP for Amazon EC2 instances in the Amazon EC2 User Guide. */
export const makeCreateMacSystemIntegrityProtectionModificationTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createMacSystemIntegrityProtectionModificationTaskOperation(),
    ),
  );

/** Creates a managed prefix list. You can specify entries for the prefix list. Each entry consists of a CIDR block and an optional description. */
export const makeCreateManagedPrefixList = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createManagedPrefixListOperation()),
  );

/** Creates a NAT gateway in the specified subnet. This action creates a network interface in the specified subnet with a private IP address from the IP address range of the subnet. You can create either a public NAT gateway or a private NAT gateway. */
export const makeCreateNatGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNatGatewayOperation()),
  );

/** Creates a network ACL in a VPC. Network ACLs provide an optional layer of security (in addition to security groups) for the instances in your VPC. */
export const makeCreateNetworkAcl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkAclOperation()),
  );

/** Creates an entry (a rule) in a network ACL with the specified rule number. Each network ACL has a set of numbered ingress rules and a separate set of numbered egress rules. When determining whether a packet should be allowed in or out of a subnet associated with the ACL, we process the entries in the ACL according to the rule numbers, in ascending order. Each network ACL has a set of ingress rules and a separate set of egress rules. Success means AWS accepted the request. */
export const makeCreateNetworkAclEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkAclEntryOperation()),
  );

/** Creates a Network Access Scope. */
export const makeCreateNetworkInsightsAccessScope = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInsightsAccessScopeOperation()),
  );

/** Creates a path to analyze for reachability. */
export const makeCreateNetworkInsightsPath = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInsightsPathOperation()),
  );

/** Creates a network interface in the specified subnet. */
export const makeCreateNetworkInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInterfaceOperation()),
  );

/** Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account. */
export const makeCreateNetworkInterfacePermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInterfacePermissionOperation()),
  );

/** Creates a placement group in which to launch instances. The strategy of the placement group determines how the instances are organized within the group. */
export const makeCreatePlacementGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createPlacementGroupOperation()),
  );

/** Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status of pool creation, use DescribePublicIpv4Pools. */
export const makeCreatePublicIpv4Pool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createPublicIpv4PoolOperation()),
  );

/** Replaces the EBS-backed root volume for a running instance with a new volume that is restored to the original root volume's launch state, that is restored to a specific snapshot taken from the original root volume, that is restored from an AMI that has the same key characteristics as that of the instance, or that is replaced by a specified volume. */
export const makeCreateReplaceRootVolumeTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createReplaceRootVolumeTaskOperation()),
  );

/** Creates a listing for Amazon EC2 Standard Reserved Instances to be sold in the Reserved Instance Marketplace. You can submit one Standard Reserved Instance listing at a time. To get a list of your Standard Reserved Instances, you can use the DescribeReservedInstances operation. */
export const makeCreateReservedInstancesListing = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createReservedInstancesListingOperation()),
  );

/** Starts a task that restores an AMI from an Amazon S3 object that was previously created by using CreateStoreImageTask. */
export const makeCreateRestoreImageTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRestoreImageTaskOperation()),
  );

/** Creates a route in a route table within a VPC. */
export const makeCreateRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteOperation()),
  );

/** Creates a new route server to manage dynamic routing in a VPC. */
export const makeCreateRouteServer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteServerOperation()),
  );

/** Creates a new endpoint for a route server in a specified subnet. */
export const makeCreateRouteServerEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteServerEndpointOperation()),
  );

/** Creates a new BGP peer for a specified route server endpoint. */
export const makeCreateRouteServerPeer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteServerPeerOperation()),
  );

/** Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet. */
export const makeCreateRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteTableOperation()),
  );

/** Creates a secondary network. */
export const makeCreateSecondaryNetwork = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecondaryNetworkOperation()),
  );

/** Creates a secondary subnet in a secondary network. */
export const makeCreateSecondarySubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecondarySubnetOperation()),
  );

/** Creates a security group. */
export const makeCreateSecurityGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecurityGroupOperation()),
  );

/** Creates a snapshot of an EBS volume and stores it in Amazon S3. You can use snapshots for backups, to make copies of EBS volumes, and to save data before shutting down an instance. */
export const makeCreateSnapshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSnapshotOperation()),
  );

/** Creates crash-consistent snapshots of multiple EBS volumes attached to an Amazon EC2 instance. Volumes are chosen by specifying an instance. Each volume attached to the specified instance will produce one snapshot that is crash-consistent across the instance. You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set. */
export const makeCreateSnapshots = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSnapshotsOperation()),
  );

/** Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see Spot Instance data feed in the Amazon EC2 User Guide. */
export const makeCreateSpotDatafeedSubscription = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSpotDatafeedSubscriptionOperation()),
  );

/** Stores an AMI as a single object in an Amazon S3 bucket. */
export const makeCreateStoreImageTask = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createStoreImageTaskOperation()),
  );

/** Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify both an IPv4 CIDR block and an IPv6 CIDR block. */
export const makeCreateSubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSubnetOperation()),
  );

/** Creates a subnet CIDR reservation. For more information, see Subnet CIDR reservations in the Amazon VPC User Guide and Manage prefixes for your network interfaces in the Amazon EC2 User Guide. */
export const makeCreateSubnetCidrReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSubnetCidrReservationOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTagsOperation()),
  );

/** Creates a Traffic Mirror filter. */
export const makeCreateTrafficMirrorFilter = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorFilterOperation()),
  );

/** Creates a Traffic Mirror filter rule. */
export const makeCreateTrafficMirrorFilterRule = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorFilterRuleOperation()),
  );

/** Creates a Traffic Mirror session. */
export const makeCreateTrafficMirrorSession = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorSessionOperation()),
  );

/** Creates a target for your Traffic Mirror session. */
export const makeCreateTrafficMirrorTarget = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorTargetOperation()),
  );

/** Creates a transit gateway. */
export const makeCreateTransitGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayOperation()),
  );

/** Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance. */
export const makeCreateTransitGatewayConnect = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayConnectOperation()),
  );

/** Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance. */
export const makeCreateTransitGatewayConnectPeer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayConnectPeerOperation()),
  );

/** Creates a metering policy for a transit gateway to track and measure network traffic. */
export const makeCreateTransitGatewayMeteringPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayMeteringPolicyOperation(),
    ),
  );

/** Creates an entry in a transit gateway metering policy to define traffic measurement rules. */
export const makeCreateTransitGatewayMeteringPolicyEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayMeteringPolicyEntryOperation(),
    ),
  );

/** Creates a multicast domain using the specified transit gateway. */
export const makeCreateTransitGatewayMulticastDomain = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account. */
export const makeCreateTransitGatewayPeeringAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Creates a transit gateway policy table. */
export const makeCreateTransitGatewayPolicyTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayPolicyTableOperation()),
  );

/** Creates an entry in a transit gateway policy table to route matching traffic to a specified route table. */
export const makeCreateTransitGatewayPolicyTableEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayPolicyTableEntryOperation(),
    ),
  );

/** Creates a reference (route) to a prefix list in a specified transit gateway route table. */
export const makeCreateTransitGatewayPrefixListReference = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayPrefixListReferenceOperation(),
    ),
  );

/** Creates a static route for the specified transit gateway route table. */
export const makeCreateTransitGatewayRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayRouteOperation()),
  );

/** Creates a route table for the specified transit gateway. */
export const makeCreateTransitGatewayRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayRouteTableOperation()),
  );

/** Advertises a new transit gateway route table. */
export const makeCreateTransitGatewayRouteTableAnnouncement = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayRouteTableAnnouncementOperation(),
    ),
  );

/** Attaches the specified VPC to the specified transit gateway. */
export const makeCreateTransitGatewayVpcAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayVpcAttachmentOperation()),
  );

/** An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy. */
export const makeCreateVerifiedAccessEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessEndpointOperation()),
  );

/** An Amazon Web Services Verified Access group is a collection of Amazon Web Services Verified Access endpoints who's associated applications have similar security requirements. Each instance within a Verified Access group shares an Verified Access policy. For example, you can group all Verified Access instances associated with "sales" applications together and use one common Verified Access policy. */
export const makeCreateVerifiedAccessGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessGroupOperation()),
  );

/** An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met. */
export const makeCreateVerifiedAccessInstance = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessInstanceOperation()),
  );

/** A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider is evaluated by Verified Access before allowing or denying the application request. */
export const makeCreateVerifiedAccessTrustProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessTrustProviderOperation()),
  );

/** Creates an EBS volume that can be attached to an instance in the same Availability Zone. */
export const makeCreateVolume = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVolumeOperation()),
  );

/** Creates a VPC with the specified CIDR blocks. */
export const makeCreateVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcOperation()),
  );

/** Create a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeCreateVpcBlockPublicAccessExclusion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVpcBlockPublicAccessExclusionOperation(),
    ),
  );

/** Creates a VPC Encryption Control configuration for a specified VPC. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements for standards like HIPAA, FedRAMP, and PCI DSS. */
export const makeCreateVpcEncryptionControl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcEncryptionControlOperation()),
  );

/** Creates a VPC endpoint. A VPC endpoint provides a private connection between the specified VPC and the specified endpoint service. You can use an endpoint service provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the Amazon Web Services PrivateLink User Guide. */
export const makeCreateVpcEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcEndpointOperation()),
  );

/** Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. */
export const makeCreateVpcEndpointConnectionNotification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVpcEndpointConnectionNotificationOperation(),
    ),
  );

/** Creates a VPC endpoint service to which service consumers (Amazon Web Services accounts, users, and IAM roles) can connect. */
export const makeCreateVpcEndpointServiceConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVpcEndpointServiceConfigurationOperation(),
    ),
  );

/** Requests a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. The accepter VPC can belong to another Amazon Web Services account and can be in a different Region to the requester VPC. The requester VPC and accepter VPC cannot have overlapping CIDR blocks. */
export const makeCreateVpcPeeringConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcPeeringConnectionOperation()),
  );

/** Creates a VPN concentrator that aggregates multiple VPN connections to a transit gateway. */
export const makeCreateVpnConcentrator = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnConcentratorOperation()),
  );

/** Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is ipsec.1. */
export const makeCreateVpnConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnConnectionOperation()),
  );

/** Creates a static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway. Success means AWS accepted the request. */
export const makeCreateVpnConnectionRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnConnectionRouteOperation()),
  );

/** Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself. */
export const makeCreateVpnGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnGatewayOperation()),
  );

/** Deletes an application status check. The following rules apply: */
export const makeDeleteApplicationStatusCheck = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteApplicationStatusCheckOperation()),
  );

/** Deletes an existing Capacity Manager data export configuration. This stops future scheduled exports but does not delete previously exported files from S3. */
export const makeDeleteCapacityManagerDataExport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCapacityManagerDataExportOperation()),
  );

/** Deletes a carrier gateway. */
export const makeDeleteCarrierGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCarrierGatewayOperation()),
  );

/** Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint. */
export const makeDeleteClientVpnEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteClientVpnEndpointOperation()),
  );

/** Deletes the authorization policy for a Client VPN endpoint. */
export const makeDeleteClientVpnEndpointAuthorizationPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteClientVpnEndpointAuthorizationPolicyOperation(),
    ),
  );

/** Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the CreateClientVpnRoute action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint. */
export const makeDeleteClientVpnRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteClientVpnRouteOperation()),
  );

/** Deletes a range of customer-owned IP addresses. */
export const makeDeleteCoipCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCoipCidrOperation()),
  );

/** Deletes a pool of customer-owned IP (CoIP) addresses. */
export const makeDeleteCoipPool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCoipPoolOperation()),
  );

/** Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway. Success means AWS accepted the request. */
export const makeDeleteCustomerGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCustomerGatewayOperation()),
  );

/** Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC. Success means AWS accepted the request. */
export const makeDeleteDhcpOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteDhcpOptionsOperation()),
  );

/** Deletes an egress-only internet gateway. */
export const makeDeleteEgressOnlyInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteEgressOnlyInternetGatewayOperation()),
  );

/** Deletes the specified EC2 Fleet request. */
export const makeDeleteFleets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteFleetsOperation()),
  );

/** Deletes one or more flow logs. */
export const makeDeleteFlowLogs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteFlowLogsOperation()),
  );

/** Deletes the specified Amazon FPGA Image (AFI). */
export const makeDeleteFpgaImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteFpgaImageOperation()),
  );

/** Deletes the specified image usage report. */
export const makeDeleteImageUsageReport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteImageUsageReportOperation()),
  );

/** Deletes the specified EC2 Instance Connect Endpoint. */
export const makeDeleteInstanceConnectEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInstanceConnectEndpointOperation()),
  );

/** Deletes the specified event window. */
export const makeDeleteInstanceEventWindow = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInstanceEventWindowOperation()),
  );

/** Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it. Success means AWS accepted the request. */
export const makeDeleteInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInternetGatewayOperation()),
  );

/** Delete an IPAM. Deleting an IPAM removes all monitored data associated with the IPAM including the historical data for CIDRs. */
export const makeDeleteIpam = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamOperation()),
  );

/** Delete a verification token. */
export const makeDeleteIpamExternalResourceVerificationToken = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamExternalResourceVerificationTokenOperation(),
    ),
  );

/** Deletes an IPAM internet registry association. Before deleting, you must remove all routing policy registrations associated with the internet registry. */
export const makeDeleteIpamInternetRegistryAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamInternetRegistryAssociationOperation(),
    ),
  );

/** Deletes an IPAM policy. */
export const makeDeleteIpamPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamPolicyOperation()),
  );

/** Delete an IPAM pool. */
export const makeDeleteIpamPool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamPoolOperation()),
  );

/** Deletes an IPAM prefix list resolver. Before deleting a resolver, you must first delete all resolver targets associated with it. */
export const makeDeleteIpamPrefixListResolver = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamPrefixListResolverOperation()),
  );

/** Deletes an IPAM prefix list resolver target. This removes the association between the resolver and the managed prefix list, stopping automatic CIDR synchronization. */
export const makeDeleteIpamPrefixListResolverTarget = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamPrefixListResolverTargetOperation(),
    ),
  );

/** Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeDeleteIpamResourceDiscovery = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamResourceDiscoveryOperation()),
  );

/** Deletes a routing policy registration for a specified CIDR prefix. */
export const makeDeleteIpamRoutingPolicyRegistration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamRoutingPolicyRegistrationOperation(),
    ),
  );

/** Delete the scope for an IPAM. You cannot delete the default scopes. */
export const makeDeleteIpamScope = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamScopeOperation()),
  );

/** Deletes the specified key pair, by removing the public key from Amazon EC2. */
export const makeDeleteKeyPair = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteKeyPairOperation()),
  );

/** Deletes a launch template. Deleting a launch template deletes all of its versions. */
export const makeDeleteLaunchTemplate = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLaunchTemplateOperation()),
  );

/** Deletes one or more versions of a launch template. */
export const makeDeleteLaunchTemplateVersions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLaunchTemplateVersionsOperation()),
  );

/** Deletes the specified route from the specified local gateway route table. */
export const makeDeleteLocalGatewayRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLocalGatewayRouteOperation()),
  );

/** Deletes a local gateway route table. */
export const makeDeleteLocalGatewayRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLocalGatewayRouteTableOperation()),
  );

/** Deletes a local gateway route table virtual interface group association. */
export const makeDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  () =>
    FxEffect.map(AwsOperationClient, (aws) =>
      aws.bindOperation(ec2Service)(
        deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation(),
      ),
    );

/** Deletes the specified association between a VPC and local gateway route table. */
export const makeDeleteLocalGatewayRouteTableVpcAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteLocalGatewayRouteTableVpcAssociationOperation(),
    ),
  );

/** Deletes the specified local gateway virtual interface. */
export const makeDeleteLocalGatewayVirtualInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteLocalGatewayVirtualInterfaceOperation(),
    ),
  );

/** Delete the specified local gateway interface group. */
export const makeDeleteLocalGatewayVirtualInterfaceGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteLocalGatewayVirtualInterfaceGroupOperation(),
    ),
  );

/** Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources. */
export const makeDeleteManagedPrefixList = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteManagedPrefixListOperation()),
  );

/** Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables. */
export const makeDeleteNatGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNatGatewayOperation()),
  );

/** Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL. Success means AWS accepted the request. */
export const makeDeleteNetworkAcl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkAclOperation()),
  );

/** Deletes the specified ingress or egress entry (rule) from the specified network ACL. Success means AWS accepted the request. */
export const makeDeleteNetworkAclEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkAclEntryOperation()),
  );

/** Deletes the specified Network Access Scope. */
export const makeDeleteNetworkInsightsAccessScope = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInsightsAccessScopeOperation()),
  );

/** Deletes the specified Network Access Scope analysis. */
export const makeDeleteNetworkInsightsAccessScopeAnalysis = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteNetworkInsightsAccessScopeAnalysisOperation(),
    ),
  );

/** Deletes the specified network insights analysis. */
export const makeDeleteNetworkInsightsAnalysis = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInsightsAnalysisOperation()),
  );

/** Deletes the specified path. */
export const makeDeleteNetworkInsightsPath = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInsightsPathOperation()),
  );

/** Deletes the specified network interface. You must detach the network interface before you can delete it. Success means AWS accepted the request. */
export const makeDeleteNetworkInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInterfaceOperation()),
  );

/** Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment. */
export const makeDeleteNetworkInterfacePermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInterfacePermissionOperation()),
  );

/** Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. You cannot delete a placement group that is a parent of a cluster placement group. Delete the cluster placement groups first. For more information, see Placement groups in the Amazon EC2 User Guide. Success means AWS accepted the request. */
export const makeDeletePlacementGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deletePlacementGroupOperation()),
  );

/** Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. */
export const makeDeletePublicIpv4Pool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deletePublicIpv4PoolOperation()),
  );

/** Deletes the queued purchases for the specified Reserved Instances. */
export const makeDeleteQueuedReservedInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteQueuedReservedInstancesOperation()),
  );

/** Deletes the specified route from the specified route table. Success means AWS accepted the request. */
export const makeDeleteRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteOperation()),
  );

/** Deletes the specified route server. */
export const makeDeleteRouteServer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteServerOperation()),
  );

/** Deletes the specified route server endpoint. */
export const makeDeleteRouteServerEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteServerEndpointOperation()),
  );

/** Deletes the specified BGP peer from a route server. */
export const makeDeleteRouteServerPeer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteServerPeerOperation()),
  );

/** Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table. Success means AWS accepted the request. */
export const makeDeleteRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteTableOperation()),
  );

/** Deletes a secondary network. You must delete all secondary subnets in the secondary network before you can delete the secondary network. */
export const makeDeleteSecondaryNetwork = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecondaryNetworkOperation()),
  );

/** Deletes a secondary subnet. A secondary subnet must not contain any secondary interfaces prior to deletion. */
export const makeDeleteSecondarySubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecondarySubnetOperation()),
  );

/** Deletes a security group. */
export const makeDeleteSecurityGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecurityGroupOperation()),
  );

/** Deletes the specified snapshot. Success means AWS accepted the request. */
export const makeDeleteSnapshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSnapshotOperation()),
  );

/** Deletes the data feed for Spot Instances. Success means AWS accepted the request. */
export const makeDeleteSpotDatafeedSubscription = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSpotDatafeedSubscriptionOperation()),
  );

/** Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet. Success means AWS accepted the request. */
export const makeDeleteSubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSubnetOperation()),
  );

/** Deletes a subnet CIDR reservation. */
export const makeDeleteSubnetCidrReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSubnetCidrReservationOperation()),
  );

/** Deletes the specified set of tags from the specified set of resources. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTagsOperation()),
  );

/** Deletes the specified Traffic Mirror filter. */
export const makeDeleteTrafficMirrorFilter = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorFilterOperation()),
  );

/** Deletes the specified Traffic Mirror rule. */
export const makeDeleteTrafficMirrorFilterRule = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorFilterRuleOperation()),
  );

/** Deletes the specified Traffic Mirror session. */
export const makeDeleteTrafficMirrorSession = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorSessionOperation()),
  );

/** Deletes the specified Traffic Mirror target. */
export const makeDeleteTrafficMirrorTarget = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorTargetOperation()),
  );

/** Deletes the specified transit gateway. */
export const makeDeleteTransitGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayOperation()),
  );

/** Deletes a Transit Gateway attachment for a Client VPN endpoint. The Transit Gateway owner can delete the attachment to remove the association between the Client VPN endpoint and the Transit Gateway. */
export const makeDeleteTransitGatewayClientVpnAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayClientVpnAttachmentOperation(),
    ),
  );

/** Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment. */
export const makeDeleteTransitGatewayConnect = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayConnectOperation()),
  );

/** Deletes the specified Connect peer. */
export const makeDeleteTransitGatewayConnectPeer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayConnectPeerOperation()),
  );

/** Deletes a transit gateway metering policy. */
export const makeDeleteTransitGatewayMeteringPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayMeteringPolicyOperation(),
    ),
  );

/** Deletes an entry from a transit gateway metering policy. */
export const makeDeleteTransitGatewayMeteringPolicyEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayMeteringPolicyEntryOperation(),
    ),
  );

/** Deletes the specified transit gateway multicast domain. */
export const makeDeleteTransitGatewayMulticastDomain = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Deletes a transit gateway peering attachment. */
export const makeDeleteTransitGatewayPeeringAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Deletes the specified transit gateway policy table. */
export const makeDeleteTransitGatewayPolicyTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayPolicyTableOperation()),
  );

/** Deletes the specified transit gateway policy table entry. */
export const makeDeleteTransitGatewayPolicyTableEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayPolicyTableEntryOperation(),
    ),
  );

/** Deletes a reference (route) to a prefix list in a specified transit gateway route table. */
export const makeDeleteTransitGatewayPrefixListReference = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayPrefixListReferenceOperation(),
    ),
  );

/** Deletes the specified route from the specified transit gateway route table. */
export const makeDeleteTransitGatewayRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayRouteOperation()),
  );

/** Deletes the specified transit gateway route table. Before you can delete a transit gateway route table, you must disassociate all attachments from it by using DisassociateTransitGatewayRouteTable and wait for the disassociations to complete. You can't delete a transit gateway route table that is the default association route table or default propagation route table for the transit gateway. To change the default route tables, use ModifyTransitGateway. */
export const makeDeleteTransitGatewayRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayRouteTableOperation()),
  );

/** Advertises to the transit gateway that a transit gateway route table is deleted. */
export const makeDeleteTransitGatewayRouteTableAnnouncement = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayRouteTableAnnouncementOperation(),
    ),
  );

/** Deletes the specified VPC attachment. */
export const makeDeleteTransitGatewayVpcAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayVpcAttachmentOperation()),
  );

/** Delete an Amazon Web Services Verified Access endpoint. */
export const makeDeleteVerifiedAccessEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessEndpointOperation()),
  );

/** Delete an Amazon Web Services Verified Access group. */
export const makeDeleteVerifiedAccessGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessGroupOperation()),
  );

/** Delete an Amazon Web Services Verified Access instance. */
export const makeDeleteVerifiedAccessInstance = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessInstanceOperation()),
  );

/** Delete an Amazon Web Services Verified Access trust provider. */
export const makeDeleteVerifiedAccessTrustProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessTrustProviderOperation()),
  );

/** Deletes the specified EBS volume. The volume must be in the available state (not attached to an instance). Success means AWS accepted the request. */
export const makeDeleteVolume = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVolumeOperation()),
  );

/** Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on. When you delete the VPC, it deletes the default security group, network ACL, and route table for the VPC. Success means AWS accepted the request. */
export const makeDeleteVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcOperation()),
  );

/** Delete a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeDeleteVpcBlockPublicAccessExclusion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVpcBlockPublicAccessExclusionOperation(),
    ),
  );

/** Deletes a VPC Encryption Control configuration. This removes the encryption policy enforcement from the specified VPC. */
export const makeDeleteVpcEncryptionControl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcEncryptionControlOperation()),
  );

/** Deletes the specified VPC endpoint connection notifications. */
export const makeDeleteVpcEndpointConnectionNotifications = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVpcEndpointConnectionNotificationsOperation(),
    ),
  );

/** Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any Available or PendingAcceptance interface endpoint connections that are attached to the service. */
export const makeDeleteVpcEndpointServiceConfigurations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVpcEndpointServiceConfigurationsOperation(),
    ),
  );

/** Deletes the specified VPC endpoints. */
export const makeDeleteVpcEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcEndpointsOperation()),
  );

/** Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the active state. The owner of the requester VPC can delete a VPC peering connection in the pending-acceptance state. You cannot delete a VPC peering connection that's in the failed or rejected state. */
export const makeDeleteVpcPeeringConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcPeeringConnectionOperation()),
  );

/** Deletes the specified VPN concentrator. */
export const makeDeleteVpnConcentrator = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnConcentratorOperation()),
  );

/** Deletes the specified VPN connection. Success means AWS accepted the request. */
export const makeDeleteVpnConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnConnectionOperation()),
  );

/** Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway. Success means AWS accepted the request. */
export const makeDeleteVpnConnectionRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnConnectionRouteOperation()),
  );

/** Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network. Success means AWS accepted the request. */
export const makeDeleteVpnGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnGatewayOperation()),
  );

/** Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. */
export const makeDeprovisionByoipCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionByoipCidrOperation()),
  );

/** Deprovisions your Autonomous System Number (ASN) from your Amazon Web Services account. This action can only be called after any BYOIP CIDR associations are removed from your Amazon Web Services account with DisassociateIpamByoasn. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeDeprovisionIpamByoasn = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionIpamByoasnOperation()),
  );

/** Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see Deprovision pool CIDRs in the Amazon VPC IPAM User Guide. */
export const makeDeprovisionIpamPoolCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionIpamPoolCidrOperation()),
  );

/** Deprovision a CIDR from a public IPv4 pool. */
export const makeDeprovisionPublicIpv4PoolCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionPublicIpv4PoolCidrOperation()),
  );

/** Deregisters the specified AMI. A deregistered AMI can't be used to launch new instances. */
export const makeDeregisterImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deregisterImageOperation()),
  );

/** Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region. */
export const makeDeregisterInstanceEventNotificationAttributes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deregisterInstanceEventNotificationAttributesOperation(),
    ),
  );

/** Deregisters the specified members (network interfaces) from the transit gateway multicast group. */
export const makeDeregisterTransitGatewayMulticastGroupMembers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deregisterTransitGatewayMulticastGroupMembersOperation(),
    ),
  );

/** Deregisters the specified sources (network interfaces) from the transit gateway multicast group. */
export const makeDeregisterTransitGatewayMulticastGroupSources = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deregisterTransitGatewayMulticastGroupSourcesOperation(),
    ),
  );

/** Describes attributes of your Amazon Web Services account. The following are the supported account attributes: */
export const makeDescribeAccountAttributes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAccountAttributesOperation()),
  );

/** Describes the account-level VPC Encryption Control configuration for your account. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements. */
export const makeDescribeAccountVpcEncryptionControl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeAccountVpcEncryptionControlOperation(),
    ),
  );

/** Describes an Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. This call returns one page. Use describeAddressTransfersPages to read subsequent pages. */
export const makeDescribeAddressTransfers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressTransfersOperation()),
  );

/** Describes the specified Elastic IP addresses or all of your Elastic IP addresses. */
export const makeDescribeAddresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressesOperation()),
  );

/** Describes the attributes of the specified Elastic IP addresses. For requirements, see Using reverse DNS for email applications. This call returns one page. Use describeAddressesAttributePages to read subsequent pages. */
export const makeDescribeAddressesAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressesAttributeOperation()),
  );

/** Describes the longer ID format settings for all resource types in a specific Region. This request is useful for performing a quick audit to determine whether a specific Region is fully opted in for longer IDs (17-character IDs). */
export const makeDescribeAggregateIdFormat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAggregateIdFormatOperation()),
  );

/** Describes the aggregated application health status for the specified instances. The following rules apply: */
export const makeDescribeApplicationStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeApplicationStatusOperation()),
  );

/** Describes the associations for one or more application status checks. For more information, see Application status checks. To avoid timeouts and retrieve complete results, use the pagination parameters. */
export const makeDescribeApplicationStatusCheckAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeApplicationStatusCheckAssociationsOperation(),
    ),
  );

/** Describes application status checks, including configuration details such as protocol, port, path, thresholds, and associations. Results are paginated. Use the NextToken parameter to retrieve additional results. The following rules apply: */
export const makeDescribeApplicationStatusChecks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeApplicationStatusChecksOperation()),
  );

/** Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you. */
export const makeDescribeAvailabilityZones = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAvailabilityZonesOperation()),
  );

/** Describes the current Infrastructure Performance metric subscriptions. This call returns one page. Use describeAwsNetworkPerformanceMetricSubscriptionsPages to read subsequent pages. */
export const makeDescribeAwsNetworkPerformanceMetricSubscriptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeAwsNetworkPerformanceMetricSubscriptionsOperation(),
    ),
  );

/** Describes the specified bundle tasks or all of your bundle tasks. */
export const makeDescribeBundleTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeBundleTasksOperation()),
  );

/** Describes the IP address ranges that were provisioned for use with Amazon Web Services resources through through bring your own IP addresses (BYOIP). This call returns one page. Use describeByoipCidrsPages to read subsequent pages. */
export const makeDescribeByoipCidrs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeByoipCidrsOperation()),
  );

/** Describes the events for the specified Capacity Block extension during the specified time. This call returns one page. Use describeCapacityBlockExtensionHistoryPages to read subsequent pages. */
export const makeDescribeCapacityBlockExtensionHistory = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityBlockExtensionHistoryOperation(),
    ),
  );

/** Describes Capacity Block extension offerings available for purchase in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityBlockExtensionOfferingsPages to read subsequent pages. */
export const makeDescribeCapacityBlockExtensionOfferings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityBlockExtensionOfferingsOperation(),
    ),
  );

/** Describes Capacity Block offerings available for purchase in the Amazon Web Services Region that you're currently using. With Capacity Blocks, you can purchase a specific GPU instance type or EC2 UltraServer for a period of time. This call returns one page. Use describeCapacityBlockOfferingsPages to read subsequent pages. */
export const makeDescribeCapacityBlockOfferings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityBlockOfferingsOperation()),
  );

/** Describes the availability of capacity for the specified Capacity blocks, or all of your Capacity Blocks. This call returns one page. Use describeCapacityBlockStatusPages to read subsequent pages. */
export const makeDescribeCapacityBlockStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityBlockStatusOperation()),
  );

/** Describes details about Capacity Blocks in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityBlocksPages to read subsequent pages. */
export const makeDescribeCapacityBlocks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityBlocksOperation()),
  );

/** Describes one or more Capacity Manager data export configurations. Returns information about export settings, delivery status, and recent export activity. This call returns one page. Use describeCapacityManagerDataExportsPages to read subsequent pages. */
export const makeDescribeCapacityManagerDataExports = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityManagerDataExportsOperation(),
    ),
  );

/** Describes a request to assign the billing of the unused capacity of a Capacity Reservation. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. This call returns one page. Use describeCapacityReservationBillingRequestsPages to read subsequent pages. */
export const makeDescribeCapacityReservationBillingRequests = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationBillingRequestsOperation(),
    ),
  );

/** Describes one or more Capacity Reservation cancellation quotes. The results describe only the quotes that you have previously generated by using the CreateCapacityReservationCancellationQuote action. */
export const makeDescribeCapacityReservationCancellationQuotes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationCancellationQuotesOperation(),
    ),
  );

/** Describes one or more Capacity Reservation date change quotes that you generated by using the CreateCapacityReservationDateChangeQuote operation. This call returns one page. Use describeCapacityReservationDateChangeQuotesPages to read subsequent pages. */
export const makeDescribeCapacityReservationDateChangeQuotes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationDateChangeQuotesOperation(),
    ),
  );

/** Describes one or more Capacity Reservation Fleets. This call returns one page. Use describeCapacityReservationFleetsPages to read subsequent pages. */
export const makeDescribeCapacityReservationFleets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityReservationFleetsOperation()),
  );

/** Describes a tree-based hierarchy that represents the physical host placement of your pending or active Capacity Reservations within an Availability Zone or Local Zone. You can use this information to determine the relative proximity of your capacity within the Amazon Web Services network before it is launched and use this information to allocate capacity together to support your tightly coupled workloads. */
export const makeDescribeCapacityReservationTopology = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationTopologyOperation(),
    ),
  );

/** Describes one or more of your Capacity Reservations. The results describe only the Capacity Reservations in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityReservationsPages to read subsequent pages. */
export const makeDescribeCapacityReservations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityReservationsOperation()),
  );

/** Describes one or more of your carrier gateways. This call returns one page. Use describeCarrierGatewaysPages to read subsequent pages. */
export const makeDescribeCarrierGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCarrierGatewaysOperation()),
  );

/** This action is deprecated. This call returns one page. Use describeClassicLinkInstancesPages to read subsequent pages. */
export const makeDescribeClassicLinkInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClassicLinkInstancesOperation()),
  );

/** Describes the authorization rules for a specified Client VPN endpoint. This call returns one page. Use describeClientVpnAuthorizationRulesPages to read subsequent pages. */
export const makeDescribeClientVpnAuthorizationRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeClientVpnAuthorizationRulesOperation(),
    ),
  );

/** Describes active client connections and connections that have been terminated within the last 60 minutes for the specified Client VPN endpoint. This call returns one page. Use describeClientVpnConnectionsPages to read subsequent pages. */
export const makeDescribeClientVpnConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnConnectionsOperation()),
  );

/** Describes one or more Client VPN endpoints in the account. This call returns one page. Use describeClientVpnEndpointsPages to read subsequent pages. */
export const makeDescribeClientVpnEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnEndpointsOperation()),
  );

/** Describes the routes for the specified Client VPN endpoint. This call returns one page. Use describeClientVpnRoutesPages to read subsequent pages. */
export const makeDescribeClientVpnRoutes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnRoutesOperation()),
  );

/** Describes the target networks associated with the specified Client VPN endpoint. This call returns one page. Use describeClientVpnTargetNetworksPages to read subsequent pages. */
export const makeDescribeClientVpnTargetNetworks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnTargetNetworksOperation()),
  );

/** Describes the specified customer-owned address pools or all of your customer-owned address pools. This call returns one page. Use describeCoipPoolsPages to read subsequent pages. */
export const makeDescribeCoipPools = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCoipPoolsOperation()),
  );

/** Describes the specified conversion tasks or all your conversion tasks. For more information, see the VM Import/Export User Guide. */
export const makeDescribeConversionTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeConversionTasksOperation()),
  );

/** Describes one or more of your VPN customer gateways. */
export const makeDescribeCustomerGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCustomerGatewaysOperation()),
  );

/** Describes the metadata of an account status report, including the status of the report. */
export const makeDescribeDeclarativePoliciesReports = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeDeclarativePoliciesReportsOperation(),
    ),
  );

/** Describes your DHCP option sets. The default is to describe all your DHCP option sets. Alternatively, you can specify specific DHCP option set IDs or filter the results to include only the DHCP option sets that match specific criteria. This call returns one page. Use describeDhcpOptionsPages to read subsequent pages. */
export const makeDescribeDhcpOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeDhcpOptionsOperation()),
  );

/** Describes your egress-only internet gateways. The default is to describe all your egress-only internet gateways. Alternatively, you can specify specific egress-only internet gateway IDs or filter the results to include only the egress-only internet gateways that match specific criteria. This call returns one page. Use describeEgressOnlyInternetGatewaysPages to read subsequent pages. */
export const makeDescribeEgressOnlyInternetGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeEgressOnlyInternetGatewaysOperation(),
    ),
  );

/** Amazon Elastic Graphics reached end of life on January 8, 2024. */
export const makeDescribeElasticGpus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeElasticGpusOperation()),
  );

/** Describes the specified export image tasks or all of your export image tasks. This call returns one page. Use describeExportImageTasksPages to read subsequent pages. */
export const makeDescribeExportImageTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeExportImageTasksOperation()),
  );

/** Describes the specified export instance tasks or all of your export instance tasks. */
export const makeDescribeExportTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeExportTasksOperation()),
  );

/** Describe details for Windows AMIs that are configured for Windows fast launch. This call returns one page. Use describeFastLaunchImagesPages to read subsequent pages. */
export const makeDescribeFastLaunchImages = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFastLaunchImagesOperation()),
  );

/** Describes the state of fast snapshot restores for your snapshots. This call returns one page. Use describeFastSnapshotRestoresPages to read subsequent pages. */
export const makeDescribeFastSnapshotRestores = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFastSnapshotRestoresOperation()),
  );

/** Describes the events for the specified EC2 Fleet during the specified time. */
export const makeDescribeFleetHistory = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFleetHistoryOperation()),
  );

/** Describes the running instances for the specified EC2 Fleet. */
export const makeDescribeFleetInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFleetInstancesOperation()),
  );

/** Describes the specified EC2 Fleet or all of your EC2 Fleets. This call returns one page. Use describeFleetsPages to read subsequent pages. */
export const makeDescribeFleets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFleetsOperation()),
  );

/** Describes one or more flow logs. This call returns one page. Use describeFlowLogsPages to read subsequent pages. */
export const makeDescribeFlowLogs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFlowLogsOperation()),
  );

/** Describes the specified attribute of the specified Amazon FPGA Image (AFI). */
export const makeDescribeFpgaImageAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFpgaImageAttributeOperation()),
  );

/** Describes the Amazon FPGA Images (AFIs) available to you. These include public AFIs, private AFIs that you own, and AFIs owned by other Amazon Web Services accounts for which you have load permissions. This call returns one page. Use describeFpgaImagesPages to read subsequent pages. */
export const makeDescribeFpgaImages = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFpgaImagesOperation()),
  );

/** Describes the Dedicated Host reservations that are available to purchase. This call returns one page. Use describeHostReservationOfferingsPages to read subsequent pages. */
export const makeDescribeHostReservationOfferings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeHostReservationOfferingsOperation()),
  );

/** Describes reservations that are associated with Dedicated Hosts in your account. This call returns one page. Use describeHostReservationsPages to read subsequent pages. */
export const makeDescribeHostReservations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeHostReservationsOperation()),
  );

/** Describes the specified Dedicated Hosts or all your Dedicated Hosts. This call returns one page. Use describeHostsPages to read subsequent pages. */
export const makeDescribeHosts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeHostsOperation()),
  );

/** Describes your IAM instance profile associations. This call returns one page. Use describeIamInstanceProfileAssociationsPages to read subsequent pages. */
export const makeDescribeIamInstanceProfileAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIamInstanceProfileAssociationsOperation(),
    ),
  );

/** Describes the ID format settings for your resources on a per-Region basis, for example, to view which resource types are enabled for longer IDs. This request only returns information about resource types whose ID formats can be modified; it does not return information about other resource types. */
export const makeDescribeIdFormat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIdFormatOperation()),
  );

/** Describes the ID format settings for resources for the specified IAM user, IAM role, or root user. For example, you can view the resource types that are enabled for longer IDs. This request only returns information about resource types whose ID formats can be modified; it does not return information about other resource types. For more information, see Resource IDs in the Amazon Elastic Compute Cloud User Guide. */
export const makeDescribeIdentityIdFormat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIdentityIdFormatOperation()),
  );

/** Describes the specified attribute of the specified AMI. You can specify only one attribute at a time. */
export const makeDescribeImageAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageAttributeOperation()),
  );

/** Describes your Amazon Web Services resources that are referencing the specified images. This call returns one page. Use describeImageReferencesPages to read subsequent pages. */
export const makeDescribeImageReferences = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageReferencesOperation()),
  );

/** Describes the entries in image usage reports, showing how your images are used across other Amazon Web Services accounts. This call returns one page. Use describeImageUsageReportEntriesPages to read subsequent pages. */
export const makeDescribeImageUsageReportEntries = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageUsageReportEntriesOperation()),
  );

/** Describes the configuration and status of image usage reports, filtered by report IDs or image IDs. This call returns one page. Use describeImageUsageReportsPages to read subsequent pages. */
export const makeDescribeImageUsageReports = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageUsageReportsOperation()),
  );

/** Describes the specified images (AMIs, AKIs, and ARIs) available to you or all of the images available to you. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImagesOperation()),
  );

/** Displays details about an import virtual machine or import snapshot tasks that are already created. This call returns one page. Use describeImportImageTasksPages to read subsequent pages. */
export const makeDescribeImportImageTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImportImageTasksOperation()),
  );

/** Describes your import snapshot tasks. This call returns one page. Use describeImportSnapshotTasksPages to read subsequent pages. */
export const makeDescribeImportSnapshotTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImportSnapshotTasksOperation()),
  );

/** Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Available attributes include SQL license exemption configuration for instances registered with the SQL LE service. */
export const makeDescribeInstanceAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceAttributeOperation()),
  );

/** Describes the specified EC2 Instance Connect Endpoints or all EC2 Instance Connect Endpoints. This call returns one page. Use describeInstanceConnectEndpointsPages to read subsequent pages. */
export const makeDescribeInstanceConnectEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceConnectEndpointsOperation()),
  );

/** Describes the credit option for CPU usage of the specified burstable performance instances. The credit options are standard and unlimited. This call returns one page. Use describeInstanceCreditSpecificationsPages to read subsequent pages. */
export const makeDescribeInstanceCreditSpecifications = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeInstanceCreditSpecificationsOperation(),
    ),
  );

/** Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region. */
export const makeDescribeInstanceEventNotificationAttributes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeInstanceEventNotificationAttributesOperation(),
    ),
  );

/** Describes the specified event windows or all event windows. This call returns one page. Use describeInstanceEventWindowsPages to read subsequent pages. */
export const makeDescribeInstanceEventWindows = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceEventWindowsOperation()),
  );

/** Describes the AMI that was used to launch an instance, even if the AMI is deprecated, deregistered, made private (no longer public or shared with your account), or not allowed. This call returns one page. Use describeInstanceImageMetadataPages to read subsequent pages. */
export const makeDescribeInstanceImageMetadata = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceImageMetadataOperation()),
  );

/** Describes the historical SQL Server High Availability states for Amazon EC2 instances that are enabled for Amazon EC2 High Availability for SQL Server monitoring. */
export const makeDescribeInstanceSqlHaHistoryStates = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeInstanceSqlHaHistoryStatesOperation(),
    ),
  );

/** Describes the SQL Server High Availability states for Amazon EC2 instances that are enabled for Amazon EC2 High Availability for SQL Server monitoring. */
export const makeDescribeInstanceSqlHaStates = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceSqlHaStatesOperation()),
  );

/** Describes the status of the specified instances or all of your instances. By default, only running instances are described, unless you specifically indicate to return the status of all instances. This call returns one page. Use describeInstanceStatusPages to read subsequent pages. */
export const makeDescribeInstanceStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceStatusOperation()),
  );

/** Describes a tree-based hierarchy that represents the physical host placement of your EC2 instances within an Availability Zone or Local Zone. You can use this information to determine the relative proximity of your EC2 instances within the Amazon Web Services network to support your tightly coupled workloads. This call returns one page. Use describeInstanceTopologyPages to read subsequent pages. */
export const makeDescribeInstanceTopology = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceTopologyOperation()),
  );

/** Lists the instance types that are offered for the specified location. If no location is specified, the default is to list the instance types that are offered in the current Region. This call returns one page. Use describeInstanceTypeOfferingsPages to read subsequent pages. */
export const makeDescribeInstanceTypeOfferings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceTypeOfferingsOperation()),
  );

/** Describes the specified instance types. By default, all instance types for the current Region are described. Alternatively, you can filter the results. To include instance types that are not supported in the current Region, set IncludeUnsupportedInRegion to true. This call returns one page. Use describeInstanceTypesPages to read subsequent pages. */
export const makeDescribeInstanceTypes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceTypesOperation()),
  );

/** Describes the specified instances or all instances. This call returns one page. Use describeInstancesPages to read subsequent pages. */
export const makeDescribeInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstancesOperation()),
  );

/** Describes your internet gateways. The default is to describe all your internet gateways. Alternatively, you can specify specific internet gateway IDs or filter the results to include only the internet gateways that match specific criteria. This call returns one page. Use describeInternetGatewaysPages to read subsequent pages. */
export const makeDescribeInternetGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInternetGatewaysOperation()),
  );

/** Describes your Autonomous System Numbers (ASNs), their provisioning statuses, and the BYOIP CIDRs with which they are associated. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeDescribeIpamByoasn = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamByoasnOperation()),
  );

/** Describe verification tokens. */
export const makeDescribeIpamExternalResourceVerificationTokens = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamExternalResourceVerificationTokensOperation(),
    ),
  );

/** Describes one or more IPAM internet registry associations. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeDescribeIpamInternetRegistryAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamInternetRegistryAssociationsOperation(),
    ),
  );

/** Describes one or more IPAM policies. */
export const makeDescribeIpamPolicies = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPoliciesOperation()),
  );

/** Describes IPAM pool allocations. You can describe all allocations owned by you across all pools, or you can describe specific allocations by ID. This call returns one page. Use describeIpamPoolAllocationsPages to read subsequent pages. */
export const makeDescribeIpamPoolAllocations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPoolAllocationsOperation()),
  );

/** Get information about your IPAM pools. This call returns one page. Use describeIpamPoolsPages to read subsequent pages. */
export const makeDescribeIpamPools = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPoolsOperation()),
  );

/** Describes one or more IPAM prefix list resolver Targets. Use this operation to view the configuration and status of resolver targets. This call returns one page. Use describeIpamPrefixListResolverTargetsPages to read subsequent pages. */
export const makeDescribeIpamPrefixListResolverTargets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamPrefixListResolverTargetsOperation(),
    ),
  );

/** Describes one or more IPAM prefix list resolvers. Use this operation to view the configuration, status, and properties of your resolvers. This call returns one page. Use describeIpamPrefixListResolversPages to read subsequent pages. */
export const makeDescribeIpamPrefixListResolvers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPrefixListResolversOperation()),
  );

/** Describes IPAM resource discoveries. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. This call returns one page. Use describeIpamResourceDiscoveriesPages to read subsequent pages. */
export const makeDescribeIpamResourceDiscoveries = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamResourceDiscoveriesOperation()),
  );

/** Describes resource discovery association with an Amazon VPC IPAM. An associated resource discovery is a resource discovery that has been associated with an IPAM.. This call returns one page. Use describeIpamResourceDiscoveryAssociationsPages to read subsequent pages. */
export const makeDescribeIpamResourceDiscoveryAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamResourceDiscoveryAssociationsOperation(),
    ),
  );

/** Get information about your IPAM scopes. This call returns one page. Use describeIpamScopesPages to read subsequent pages. */
export const makeDescribeIpamScopes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamScopesOperation()),
  );

/** Get information about your IPAM pools. This call returns one page. Use describeIpamsPages to read subsequent pages. */
export const makeDescribeIpams = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamsOperation()),
  );

/** Describes your IPv6 address pools. This call returns one page. Use describeIpv6PoolsPages to read subsequent pages. */
export const makeDescribeIpv6Pools = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpv6PoolsOperation()),
  );

/** Describes the specified key pairs or all of your key pairs. */
export const makeDescribeKeyPairs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeKeyPairsOperation()),
  );

/** Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account. This call returns one page. Use describeLaunchTemplateVersionsPages to read subsequent pages. */
export const makeDescribeLaunchTemplateVersions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLaunchTemplateVersionsOperation()),
  );

/** Describes one or more launch templates. This call returns one page. Use describeLaunchTemplatesPages to read subsequent pages. */
export const makeDescribeLaunchTemplates = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLaunchTemplatesOperation()),
  );

/** Describes the associations between virtual interface groups and local gateway route tables. This call returns one page. Use describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsPages to read subsequent pages. */
export const makeDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations =
  () =>
    FxEffect.map(AwsOperationClient, (aws) =>
      aws.bindOperation(ec2Service)(
        describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperation(),
      ),
    );

/** Describes the specified associations between VPCs and local gateway route tables. This call returns one page. Use describeLocalGatewayRouteTableVpcAssociationsPages to read subsequent pages. */
export const makeDescribeLocalGatewayRouteTableVpcAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeLocalGatewayRouteTableVpcAssociationsOperation(),
    ),
  );

/** Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results. This call returns one page. Use describeLocalGatewayRouteTablesPages to read subsequent pages. */
export const makeDescribeLocalGatewayRouteTables = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLocalGatewayRouteTablesOperation()),
  );

/** Describes the specified local gateway virtual interface groups. This call returns one page. Use describeLocalGatewayVirtualInterfaceGroupsPages to read subsequent pages. */
export const makeDescribeLocalGatewayVirtualInterfaceGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeLocalGatewayVirtualInterfaceGroupsOperation(),
    ),
  );

/** Describes the specified local gateway virtual interfaces. This call returns one page. Use describeLocalGatewayVirtualInterfacesPages to read subsequent pages. */
export const makeDescribeLocalGatewayVirtualInterfaces = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeLocalGatewayVirtualInterfacesOperation(),
    ),
  );

/** Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results. This call returns one page. Use describeLocalGatewaysPages to read subsequent pages. */
export const makeDescribeLocalGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLocalGatewaysOperation()),
  );

/** Describes the lock status for a snapshot. */
export const makeDescribeLockedSnapshots = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLockedSnapshotsOperation()),
  );

/** Describes the specified EC2 Mac Dedicated Host or all of your EC2 Mac Dedicated Hosts. This call returns one page. Use describeMacHostsPages to read subsequent pages. */
export const makeDescribeMacHosts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMacHostsOperation()),
  );

/** Describes a System Integrity Protection (SIP) modification task or volume ownership delegation task for an Amazon EC2 Mac instance. For more information, see Configure SIP for Amazon EC2 instances in the Amazon EC2 User Guide. This call returns one page. Use describeMacModificationTasksPages to read subsequent pages. */
export const makeDescribeMacModificationTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMacModificationTasksOperation()),
  );

/** Describes your managed prefix lists and any Amazon Web Services-managed prefix lists. This call returns one page. Use describeManagedPrefixListsPages to read subsequent pages. */
export const makeDescribeManagedPrefixLists = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeManagedPrefixListsOperation()),
  );

/** This action is deprecated. This call returns one page. Use describeMovingAddressesPages to read subsequent pages. */
export const makeDescribeMovingAddresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMovingAddressesOperation()),
  );

/** Describes your NAT gateways. The default is to describe all your NAT gateways. Alternatively, you can specify specific NAT gateway IDs or filter the results to include only the NAT gateways that match specific criteria. This call returns one page. Use describeNatGatewaysPages to read subsequent pages. */
export const makeDescribeNatGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNatGatewaysOperation()),
  );

/** Describes your network ACLs. The default is to describe all your network ACLs. Alternatively, you can specify specific network ACL IDs or filter the results to include only the network ACLs that match specific criteria. This call returns one page. Use describeNetworkAclsPages to read subsequent pages. */
export const makeDescribeNetworkAcls = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkAclsOperation()),
  );

/** Describes the specified Network Access Scope analyses. This call returns one page. Use describeNetworkInsightsAccessScopeAnalysesPages to read subsequent pages. */
export const makeDescribeNetworkInsightsAccessScopeAnalyses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkInsightsAccessScopeAnalysesOperation(),
    ),
  );

/** Describes the specified Network Access Scopes. This call returns one page. Use describeNetworkInsightsAccessScopesPages to read subsequent pages. */
export const makeDescribeNetworkInsightsAccessScopes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkInsightsAccessScopesOperation(),
    ),
  );

/** Describes one or more of your network insights analyses. This call returns one page. Use describeNetworkInsightsAnalysesPages to read subsequent pages. */
export const makeDescribeNetworkInsightsAnalyses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInsightsAnalysesOperation()),
  );

/** Describes one or more of your paths. This call returns one page. Use describeNetworkInsightsPathsPages to read subsequent pages. */
export const makeDescribeNetworkInsightsPaths = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInsightsPathsOperation()),
  );

/** Describes a network interface attribute. You can specify only one attribute at a time. */
export const makeDescribeNetworkInterfaceAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInterfaceAttributeOperation()),
  );

/** Describes the permissions for your network interfaces. This call returns one page. Use describeNetworkInterfacePermissionsPages to read subsequent pages. */
export const makeDescribeNetworkInterfacePermissions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkInterfacePermissionsOperation(),
    ),
  );

/** Describes the specified network interfaces or all your network interfaces. This call returns one page. Use describeNetworkInterfacesPages to read subsequent pages. */
export const makeDescribeNetworkInterfaces = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInterfacesOperation()),
  );

/** Describes the Outposts link aggregation groups (LAGs). */
export const makeDescribeOutpostLags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeOutpostLagsOperation()),
  );

/** Describes the specified placement groups or all of your placement groups. */
export const makeDescribePlacementGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePlacementGroupsOperation()),
  );

/** Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service. This call returns one page. Use describePrefixListsPages to read subsequent pages. */
export const makeDescribePrefixLists = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePrefixListsOperation()),
  );

/** Describes the ID format settings for the root user and all IAM roles and IAM users that have explicitly specified a longer ID (17-character ID) preference. This call returns one page. Use describePrincipalIdFormatPages to read subsequent pages. */
export const makeDescribePrincipalIdFormat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePrincipalIdFormatOperation()),
  );

/** Describes the specified IPv4 address pools. This call returns one page. Use describePublicIpv4PoolsPages to read subsequent pages. */
export const makeDescribePublicIpv4Pools = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePublicIpv4PoolsOperation()),
  );

/** Describes the Regions that are enabled for your account, or all Regions. */
export const makeDescribeRegions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRegionsOperation()),
  );

/** Describes a root volume replacement task. For more information, see Replace a root volume in the Amazon EC2 User Guide. This call returns one page. Use describeReplaceRootVolumeTasksPages to read subsequent pages. */
export const makeDescribeReplaceRootVolumeTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeReplaceRootVolumeTasksOperation()),
  );

/** Describes one or more of the Reserved Instances that you purchased. */
export const makeDescribeReservedInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeReservedInstancesOperation()),
  );

/** Describes your account's Reserved Instance listings in the Reserved Instance Marketplace. */
export const makeDescribeReservedInstancesListings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeReservedInstancesListingsOperation()),
  );

/** Describes the modifications made to your Reserved Instances. If no parameter is specified, information about all your Reserved Instances modification requests is returned. If a modification ID is specified, only information about the specific modification is returned. This call returns one page. Use describeReservedInstancesModificationsPages to read subsequent pages. */
export const makeDescribeReservedInstancesModifications = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeReservedInstancesModificationsOperation(),
    ),
  );

/** Describes Reserved Instance offerings that are available for purchase. With Reserved Instances, you purchase the right to launch instances for a period of time. During that time period, you do not receive insufficient capacity errors, and you pay a lower usage rate than the rate charged for On-Demand instances for the actual time used. This call returns one page. Use describeReservedInstancesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedInstancesOfferings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeReservedInstancesOfferingsOperation(),
    ),
  );

/** Describes one or more route server endpoints. This call returns one page. Use describeRouteServerEndpointsPages to read subsequent pages. */
export const makeDescribeRouteServerEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteServerEndpointsOperation()),
  );

/** Describes one or more route server peers. This call returns one page. Use describeRouteServerPeersPages to read subsequent pages. */
export const makeDescribeRouteServerPeers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteServerPeersOperation()),
  );

/** Describes one or more route servers. This call returns one page. Use describeRouteServersPages to read subsequent pages. */
export const makeDescribeRouteServers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteServersOperation()),
  );

/** Describes your route tables. The default is to describe all your route tables. Alternatively, you can specify specific route table IDs or filter the results to include only the route tables that match specific criteria. This call returns one page. Use describeRouteTablesPages to read subsequent pages. */
export const makeDescribeRouteTables = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteTablesOperation()),
  );

/** Finds available schedules that meet the specified criteria. This call returns one page. Use describeScheduledInstanceAvailabilityPages to read subsequent pages. */
export const makeDescribeScheduledInstanceAvailability = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeScheduledInstanceAvailabilityOperation(),
    ),
  );

/** Describes the specified Scheduled Instances or all your Scheduled Instances. This call returns one page. Use describeScheduledInstancesPages to read subsequent pages. */
export const makeDescribeScheduledInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeScheduledInstancesOperation()),
  );

/** Describes one or more of your secondary interfaces. This call returns one page. Use describeSecondaryInterfacesPages to read subsequent pages. */
export const makeDescribeSecondaryInterfaces = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondaryInterfacesOperation()),
  );

/** Describes one or more secondary networks. This call returns one page. Use describeSecondaryNetworksPages to read subsequent pages. */
export const makeDescribeSecondaryNetworks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondaryNetworksOperation()),
  );

/** Describes one or more of your secondary subnets. This call returns one page. Use describeSecondarySubnetsPages to read subsequent pages. */
export const makeDescribeSecondarySubnets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondarySubnetsOperation()),
  );

/** Describes the VPCs on the other side of a VPC peering or Transit Gateway connection that are referencing the security groups you've specified in this request. */
export const makeDescribeSecurityGroupReferences = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupReferencesOperation()),
  );

/** Describes one or more of your security group rules. This call returns one page. Use describeSecurityGroupRulesPages to read subsequent pages. */
export const makeDescribeSecurityGroupRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupRulesOperation()),
  );

/** Describes security group VPC associations made with AssociateSecurityGroupVpc. This call returns one page. Use describeSecurityGroupVpcAssociationsPages to read subsequent pages. */
export const makeDescribeSecurityGroupVpcAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeSecurityGroupVpcAssociationsOperation(),
    ),
  );

/** Describes the specified security groups or all of your security groups. This call returns one page. Use describeSecurityGroupsPages to read subsequent pages. */
export const makeDescribeSecurityGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupsOperation()),
  );

/** Describes the Outpost service link virtual interfaces. */
export const makeDescribeServiceLinkVirtualInterfaces = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeServiceLinkVirtualInterfacesOperation(),
    ),
  );

/** Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time. */
export const makeDescribeSnapshotAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSnapshotAttributeOperation()),
  );

/** Describes the storage tier status of one or more Amazon EBS snapshots. This call returns one page. Use describeSnapshotTierStatusPages to read subsequent pages. */
export const makeDescribeSnapshotTierStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSnapshotTierStatusOperation()),
  );

/** Describes the specified EBS snapshots available to you or all of the EBS snapshots available to you. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSnapshotsOperation()),
  );

/** Describes the data feed for Spot Instances. For more information, see Spot Instance data feed in the Amazon EC2 User Guide. */
export const makeDescribeSpotDatafeedSubscription = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotDatafeedSubscriptionOperation()),
  );

/** Describes the running instances for the specified Spot Fleet. */
export const makeDescribeSpotFleetInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotFleetInstancesOperation()),
  );

/** Describes the events for the specified Spot Fleet request during the specified time. */
export const makeDescribeSpotFleetRequestHistory = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotFleetRequestHistoryOperation()),
  );

/** Describes your Spot Fleet requests. This call returns one page. Use describeSpotFleetRequestsPages to read subsequent pages. */
export const makeDescribeSpotFleetRequests = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotFleetRequestsOperation()),
  );

/** Describes the specified Spot Instance requests. This call returns one page. Use describeSpotInstanceRequestsPages to read subsequent pages. */
export const makeDescribeSpotInstanceRequests = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotInstanceRequestsOperation()),
  );

/** Describes the Spot price history. For more information, see Spot Instance pricing history in the Amazon EC2 User Guide. This call returns one page. Use describeSpotPriceHistoryPages to read subsequent pages. */
export const makeDescribeSpotPriceHistory = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotPriceHistoryOperation()),
  );

/** Describes the stale security group rules for security groups referenced across a VPC peering connection, transit gateway connection, or with a security group VPC association. Rules are stale when they reference a deleted security group. Rules can also be stale if they reference a security group in a peer VPC for which the VPC peering connection has been deleted, across a transit gateway where the transit gateway has been deleted (or the transit gateway security group referencing feature has been disabled), or if a security group VPC association has been disassociated. This call returns one page. Use describeStaleSecurityGroupsPages to read subsequent pages. */
export const makeDescribeStaleSecurityGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeStaleSecurityGroupsOperation()),
  );

/** Describes the progress of the AMI store tasks. You can describe the store tasks for specified AMIs. If you don't specify the AMIs, you get a paginated list of store tasks from the last 31 days. This call returns one page. Use describeStoreImageTasksPages to read subsequent pages. */
export const makeDescribeStoreImageTasks = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeStoreImageTasksOperation()),
  );

/** Describes your subnets. The default is to describe all your subnets. Alternatively, you can specify specific subnet IDs or filter the results to include only the subnets that match specific criteria. This call returns one page. Use describeSubnetsPages to read subsequent pages. */
export const makeDescribeSubnets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSubnetsOperation()),
  );

/** Describes the specified tags for your EC2 resources. This call returns one page. Use describeTagsPages to read subsequent pages. */
export const makeDescribeTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTagsOperation()),
  );

/** Describe traffic mirror filters that determine the traffic that is mirrored. */
export const makeDescribeTrafficMirrorFilterRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorFilterRulesOperation()),
  );

/** Describes one or more Traffic Mirror filters. This call returns one page. Use describeTrafficMirrorFiltersPages to read subsequent pages. */
export const makeDescribeTrafficMirrorFilters = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorFiltersOperation()),
  );

/** Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are described. Alternatively, you can filter the results. This call returns one page. Use describeTrafficMirrorSessionsPages to read subsequent pages. */
export const makeDescribeTrafficMirrorSessions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorSessionsOperation()),
  );

/** Information about one or more Traffic Mirror targets. This call returns one page. Use describeTrafficMirrorTargetsPages to read subsequent pages. */
export const makeDescribeTrafficMirrorTargets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorTargetsOperation()),
  );

/** Describes one or more attachments between resources and transit gateways. By default, all attachments are described. Alternatively, you can filter the results by attachment ID, attachment state, resource ID, or resource owner. This call returns one page. Use describeTransitGatewayAttachmentsPages to read subsequent pages. */
export const makeDescribeTransitGatewayAttachments = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewayAttachmentsOperation()),
  );

/** Describes one or more Connect peers. This call returns one page. Use describeTransitGatewayConnectPeersPages to read subsequent pages. */
export const makeDescribeTransitGatewayConnectPeers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayConnectPeersOperation(),
    ),
  );

/** Describes one or more Connect attachments. This call returns one page. Use describeTransitGatewayConnectsPages to read subsequent pages. */
export const makeDescribeTransitGatewayConnects = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewayConnectsOperation()),
  );

/** Describes one or more transit gateway metering policies. */
export const makeDescribeTransitGatewayMeteringPolicies = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayMeteringPoliciesOperation(),
    ),
  );

/** Describes one or more transit gateway multicast domains. This call returns one page. Use describeTransitGatewayMulticastDomainsPages to read subsequent pages. */
export const makeDescribeTransitGatewayMulticastDomains = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayMulticastDomainsOperation(),
    ),
  );

/** Describes your transit gateway peering attachments. This call returns one page. Use describeTransitGatewayPeeringAttachmentsPages to read subsequent pages. */
export const makeDescribeTransitGatewayPeeringAttachments = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayPeeringAttachmentsOperation(),
    ),
  );

/** Describes one or more transit gateway route policy tables. This call returns one page. Use describeTransitGatewayPolicyTablesPages to read subsequent pages. */
export const makeDescribeTransitGatewayPolicyTables = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayPolicyTablesOperation(),
    ),
  );

/** Describes one or more transit gateway route table advertisements. This call returns one page. Use describeTransitGatewayRouteTableAnnouncementsPages to read subsequent pages. */
export const makeDescribeTransitGatewayRouteTableAnnouncements = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayRouteTableAnnouncementsOperation(),
    ),
  );

/** Describes one or more transit gateway route tables. By default, all transit gateway route tables are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewayRouteTablesPages to read subsequent pages. */
export const makeDescribeTransitGatewayRouteTables = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewayRouteTablesOperation()),
  );

/** Describes one or more VPC attachments. By default, all VPC attachments are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewayVpcAttachmentsPages to read subsequent pages. */
export const makeDescribeTransitGatewayVpcAttachments = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayVpcAttachmentsOperation(),
    ),
  );

/** Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewaysPages to read subsequent pages. */
export const makeDescribeTransitGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewaysOperation()),
  );

/** Describes one or more network interface trunk associations. This call returns one page. Use describeTrunkInterfaceAssociationsPages to read subsequent pages. */
export const makeDescribeTrunkInterfaceAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTrunkInterfaceAssociationsOperation(),
    ),
  );

/** Describes the specified Amazon Web Services Verified Access endpoints. This call returns one page. Use describeVerifiedAccessEndpointsPages to read subsequent pages. */
export const makeDescribeVerifiedAccessEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVerifiedAccessEndpointsOperation()),
  );

/** Describes the specified Verified Access groups. This call returns one page. Use describeVerifiedAccessGroupsPages to read subsequent pages. */
export const makeDescribeVerifiedAccessGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVerifiedAccessGroupsOperation()),
  );

/** Describes the specified Amazon Web Services Verified Access instances. This call returns one page. Use describeVerifiedAccessInstanceLoggingConfigurationsPages to read subsequent pages. */
export const makeDescribeVerifiedAccessInstanceLoggingConfigurations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVerifiedAccessInstanceLoggingConfigurationsOperation(),
    ),
  );

/** Describes the specified Amazon Web Services Verified Access instances. This call returns one page. Use describeVerifiedAccessInstancesPages to read subsequent pages. */
export const makeDescribeVerifiedAccessInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVerifiedAccessInstancesOperation()),
  );

/** Describes the specified Amazon Web Services Verified Access trust providers. This call returns one page. Use describeVerifiedAccessTrustProvidersPages to read subsequent pages. */
export const makeDescribeVerifiedAccessTrustProviders = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVerifiedAccessTrustProvidersOperation(),
    ),
  );

/** Describes the specified attribute of the specified volume. You can specify only one attribute at a time. */
export const makeDescribeVolumeAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumeAttributeOperation()),
  );

/** Describes the status of the specified volumes. Volume status provides the result of the checks performed on your volumes to determine events that can impair the performance of your volumes. The performance of a volume can be affected if an issue occurs on the volume's underlying host. If the volume's underlying host experiences a power outage or system issue, after the system is restored, there could be data inconsistencies on the volume. Volume events notify you if this occurs. Volume actions notify you if any action needs to be taken in response to the event. This call returns one page. Use describeVolumeStatusPages to read subsequent pages. */
export const makeDescribeVolumeStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumeStatusOperation()),
  );

/** Describes the specified EBS volumes or all of your EBS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
export const makeDescribeVolumes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumesOperation()),
  );

/** Describes the most recent volume modification request for the specified EBS volumes. This call returns one page. Use describeVolumesModificationsPages to read subsequent pages. */
export const makeDescribeVolumesModifications = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumesModificationsOperation()),
  );

/** Describes the specified attribute of the specified VPC. You can specify only one attribute at a time. */
export const makeDescribeVpcAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcAttributeOperation()),
  );

/** Describe VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeDescribeVpcBlockPublicAccessExclusions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcBlockPublicAccessExclusionsOperation(),
    ),
  );

/** Describe VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeDescribeVpcBlockPublicAccessOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcBlockPublicAccessOptionsOperation(),
    ),
  );

/** This action is deprecated. */
export const makeDescribeVpcClassicLink = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcClassicLinkOperation()),
  );

/** This action is deprecated. This call returns one page. Use describeVpcClassicLinkDnsSupportPages to read subsequent pages. */
export const makeDescribeVpcClassicLinkDnsSupport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcClassicLinkDnsSupportOperation()),
  );

/** Describes one or more VPC Encryption Control configurations. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements You can filter the results to return information about specific encryption controls or VPCs. */
export const makeDescribeVpcEncryptionControls = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEncryptionControlsOperation()),
  );

/** Describes the VPC resources, VPC endpoint services, Amazon Lattice services, or service networks associated with the VPC endpoint. */
export const makeDescribeVpcEndpointAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointAssociationsOperation()),
  );

/** Describes the connection notifications for VPC endpoints and VPC endpoint services. This call returns one page. Use describeVpcEndpointConnectionNotificationsPages to read subsequent pages. */
export const makeDescribeVpcEndpointConnectionNotifications = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcEndpointConnectionNotificationsOperation(),
    ),
  );

/** Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance. This call returns one page. Use describeVpcEndpointConnectionsPages to read subsequent pages. */
export const makeDescribeVpcEndpointConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointConnectionsOperation()),
  );

/** Describes the VPC endpoint service configurations in your account (your services). This call returns one page. Use describeVpcEndpointServiceConfigurationsPages to read subsequent pages. */
export const makeDescribeVpcEndpointServiceConfigurations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcEndpointServiceConfigurationsOperation(),
    ),
  );

/** Describes the principals (service consumers) that are permitted to discover your VPC endpoint service. Principal ARNs with path components aren't supported. This call returns one page. Use describeVpcEndpointServicePermissionsPages to read subsequent pages. */
export const makeDescribeVpcEndpointServicePermissions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcEndpointServicePermissionsOperation(),
    ),
  );

/** Describes available services to which you can create a VPC endpoint. */
export const makeDescribeVpcEndpointServices = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointServicesOperation()),
  );

/** Describes your VPC endpoints. The default is to describe all your VPC endpoints. Alternatively, you can specify specific VPC endpoint IDs or filter the results to include only the VPC endpoints that match specific criteria. This call returns one page. Use describeVpcEndpointsPages to read subsequent pages. */
export const makeDescribeVpcEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointsOperation()),
  );

/** Describes your VPC peering connections. The default is to describe all your VPC peering connections. Alternatively, you can specify specific VPC peering connection IDs or filter the results to include only the VPC peering connections that match specific criteria. This call returns one page. Use describeVpcPeeringConnectionsPages to read subsequent pages. */
export const makeDescribeVpcPeeringConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcPeeringConnectionsOperation()),
  );

/** Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify specific VPC IDs or filter the results to include only the VPCs that match specific criteria. This call returns one page. Use describeVpcsPages to read subsequent pages. */
export const makeDescribeVpcs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcsOperation()),
  );

/** Describes one or more of your VPN concentrators. This call returns one page. Use describeVpnConcentratorsPages to read subsequent pages. */
export const makeDescribeVpnConcentrators = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnConcentratorsOperation()),
  );

/** Describes one or more of your VPN connections. */
export const makeDescribeVpnConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnConnectionsOperation()),
  );

/** Describes one or more of your virtual private gateways. */
export const makeDescribeVpnGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnGatewaysOperation()),
  );

/** This action is deprecated. */
export const makeDetachClassicLinkVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachClassicLinkVpcOperation()),
  );

/** Removes a watermark from the specified AMI. This is an idempotent operation. It succeeds even if the watermark does not exist on the image. */
export const makeDetachImageWatermark = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachImageWatermarkOperation()),
  );

/** Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses. Success means AWS accepted the request. */
export const makeDetachInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachInternetGatewayOperation()),
  );

/** Detaches a network interface from an instance. Success means AWS accepted the request. */
export const makeDetachNetworkInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachNetworkInterfaceOperation()),
  );

/** Detaches the specified Amazon Web Services Verified Access trust provider from the specified Amazon Web Services Verified Access instance. */
export const makeDetachVerifiedAccessTrustProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVerifiedAccessTrustProviderOperation()),
  );

/** Detaches an EBS volume from an instance. Make sure to unmount any file systems on the device within your operating system before detaching the volume. Failure to do so can result in the volume becoming stuck in the busy state while detaching. If this happens, detachment can be delayed indefinitely until you unmount the volume, force detachment, reboot the instance, or all three. If an EBS volume is the root device of an instance, it can't be detached while the instance is running. To detach the root volume, stop the instance first. */
export const makeDetachVolume = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVolumeOperation()),
  );

/** Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described). Success means AWS accepted the request. */
export const makeDetachVpnGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVpnGatewayOperation()),
  );

/** Disables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. */
export const makeDisableAddressTransfer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableAddressTransferOperation()),
  );

/** Disables Allowed AMIs for your account in the specified Amazon Web Services Region. When set to disabled, the image criteria in your Allowed AMIs settings do not apply, and no restrictions are placed on AMI discoverability or usage. Users in your account can launch instances using any public AMI or AMI shared with your account. */
export const makeDisableAllowedImagesSettings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableAllowedImagesSettingsOperation()),
  );

/** Disables suppression of application status checks for the specified instances. After suppression is disabled, health check results resume affecting the instance-level application status. You can specify a maximum of 100 instance IDs for each request. */
export const makeDisableApplicationStatusCheckSuppression = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableApplicationStatusCheckSuppressionOperation(),
    ),
  );

/** Disables Infrastructure Performance metric subscriptions. */
export const makeDisableAwsNetworkPerformanceMetricSubscription = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableAwsNetworkPerformanceMetricSubscriptionOperation(),
    ),
  );

/** Disables EC2 Capacity Manager for your account. This stops data ingestion and removes access to capacity analytics and optimization recommendations. Previously collected data is retained but no new data will be processed. */
export const makeDisableCapacityManager = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableCapacityManagerOperation()),
  );

/** Disables EBS encryption by default for your account in the current Region. */
export const makeDisableEbsEncryptionByDefault = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableEbsEncryptionByDefaultOperation()),
  );

/** Discontinue Windows fast launch for a Windows AMI, and clean up existing pre-provisioned snapshots. After you disable Windows fast launch, the AMI uses the standard launch process for each new instance. Amazon EC2 must remove all pre-provisioned snapshots before you can enable Windows fast launch again. */
export const makeDisableFastLaunch = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableFastLaunchOperation()),
  );

/** Disables fast snapshot restores for the specified snapshots in the specified Availability Zones. */
export const makeDisableFastSnapshotRestores = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableFastSnapshotRestoresOperation()),
  );

/** Sets the AMI state to disabled and removes all launch permissions from the AMI. A disabled AMI can't be used for instance launches. */
export const makeDisableImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableImageOperation()),
  );

/** Disables block public access for AMIs at the account level in the specified Amazon Web Services Region. This removes the block public access restriction from your account. With the restriction removed, you can publicly share your AMIs in the specified Amazon Web Services Region. */
export const makeDisableImageBlockPublicAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableImageBlockPublicAccessOperation()),
  );

/** Cancels the deprecation of the specified AMI. */
export const makeDisableImageDeprecation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableImageDeprecationOperation()),
  );

/** Disables deregistration protection for an AMI. When deregistration protection is disabled, the AMI can be deregistered. */
export const makeDisableImageDeregistrationProtection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableImageDeregistrationProtectionOperation(),
    ),
  );

/** Disable Amazon EC2 instances running in an SQL Server High Availability cluster from SQL Server High Availability instance standby detection monitoring. Once disabled, Amazon Web Services no longer monitors the metadata for the instances to determine whether they are active or standby nodes in the SQL Server High Availability cluster. */
export const makeDisableInstanceSqlHaStandbyDetections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableInstanceSqlHaStandbyDetectionsOperation(),
    ),
  );

/** Disable the IPAM account. For more information, see Enable integration with Organizations in the Amazon VPC IPAM User Guide. */
export const makeDisableIpamOrganizationAdminAccount = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableIpamOrganizationAdminAccountOperation(),
    ),
  );

/** Disables an IPAM policy. */
export const makeDisableIpamPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableIpamPolicyOperation()),
  );

/** Disables route propagation from a route server to a specified route table. */
export const makeDisableRouteServerPropagation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableRouteServerPropagationOperation()),
  );

/** Disables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
export const makeDisableSerialConsoleAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableSerialConsoleAccessOperation()),
  );

/** Disables the block public access for snapshots setting at the account level for the specified Amazon Web Services Region. After you disable block public access for snapshots in a Region, users can publicly share snapshots in that Region. */
export const makeDisableSnapshotBlockPublicAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableSnapshotBlockPublicAccessOperation()),
  );

/** Disables the specified resource attachment from propagating routes to the specified propagation route table. */
export const makeDisableTransitGatewayRouteTablePropagation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableTransitGatewayRouteTablePropagationOperation(),
    ),
  );

/** Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC. Success means AWS accepted the request. */
export const makeDisableVgwRoutePropagation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableVgwRoutePropagationOperation()),
  );

/** This action is deprecated. */
export const makeDisableVpcClassicLink = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableVpcClassicLinkOperation()),
  );

/** This action is deprecated. */
export const makeDisableVpcClassicLinkDnsSupport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableVpcClassicLinkDnsSupportOperation()),
  );

/** Disassociates an Elastic IP address from the instance or network interface it's associated with. Success means AWS accepted the request. */
export const makeDisassociateAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateAddressOperation()),
  );

/** Disassociates an application status check from instances or tags. After disassociation, health monitoring stops for the affected instances. The following rules apply: */
export const makeDisassociateApplicationStatusCheck = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateApplicationStatusCheckOperation(),
    ),
  );

/** Cancels a pending request to assign billing of the unused capacity of a Capacity Reservation to a consumer account, or revokes a request that has already been accepted. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeDisassociateCapacityReservationBillingOwner = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateCapacityReservationBillingOwnerOperation(),
    ),
  );

/** Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens: */
export const makeDisassociateClientVpnTargetNetwork = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateClientVpnTargetNetworkOperation(),
    ),
  );

/** Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate. */
export const makeDisassociateEnclaveCertificateIamRole = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateEnclaveCertificateIamRoleOperation(),
    ),
  );

/** Disassociates an IAM instance profile from a running or stopped instance. */
export const makeDisassociateIamInstanceProfile = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateIamInstanceProfileOperation()),
  );

/** Disassociates one or more targets from an event window. */
export const makeDisassociateInstanceEventWindow = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateInstanceEventWindowOperation()),
  );

/** Remove the association between your Autonomous System Number (ASN) and your BYOIP CIDR. You may want to use this action to disassociate an ASN from a CIDR or if you want to swap ASNs. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeDisassociateIpamByoasn = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateIpamByoasnOperation()),
  );

/** Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeDisassociateIpamResourceDiscovery = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateIpamResourceDiscoveryOperation()),
  );

/** Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot disassociate your primary EIP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
export const makeDisassociateNatGatewayAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateNatGatewayAddressOperation()),
  );

/** Disassociates a route server from a VPC. */
export const makeDisassociateRouteServer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateRouteServerOperation()),
  );

/** Disassociates a subnet or gateway from a route table. Success means AWS accepted the request. */
export const makeDisassociateRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateRouteTableOperation()),
  );

/** Disassociates a security group from a VPC. You cannot disassociate the security group if any Elastic network interfaces in the associated VPC are still associated with the security group. Note that the disassociation is asynchronous and you can check the status of the request with DescribeSecurityGroupVpcAssociations. */
export const makeDisassociateSecurityGroupVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateSecurityGroupVpcOperation()),
  );

/** Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
export const makeDisassociateSubnetCidrBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateSubnetCidrBlockOperation()),
  );

/** Disassociates the specified subnets from the transit gateway multicast domain. */
export const makeDisassociateTransitGatewayMulticastDomain = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Removes the association between an an attachment and a policy table. */
export const makeDisassociateTransitGatewayPolicyTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateTransitGatewayPolicyTableOperation(),
    ),
  );

/** Disassociates a resource attachment from a transit gateway route table. */
export const makeDisassociateTransitGatewayRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateTransitGatewayRouteTableOperation(),
    ),
  );

/** Removes an association between a branch network interface with a trunk network interface. */
export const makeDisassociateTrunkInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateTrunkInterfaceOperation()),
  );

/** Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using DescribeVpcs. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
export const makeDisassociateVpcCidrBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateVpcCidrBlockOperation()),
  );

/** Enables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. */
export const makeEnableAddressTransfer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableAddressTransferOperation()),
  );

/** Enables Allowed AMIs for your account in the specified Amazon Web Services Region. Two values are accepted: */
export const makeEnableAllowedImagesSettings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableAllowedImagesSettingsOperation()),
  );

/** Suppresses application status checks for the specified instances. While suppressed, health checks continue to run but do not affect the instance-level application status. The following rules apply: */
export const makeEnableApplicationStatusCheckSuppression = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableApplicationStatusCheckSuppressionOperation(),
    ),
  );

/** Enables Infrastructure Performance subscriptions. */
export const makeEnableAwsNetworkPerformanceMetricSubscription = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableAwsNetworkPerformanceMetricSubscriptionOperation(),
    ),
  );

/** Enables EC2 Capacity Manager for your account. This starts data ingestion for your EC2 capacity usage across On-Demand, Spot, and Capacity Reservations. Initial data processing may take several hours to complete. */
export const makeEnableCapacityManager = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableCapacityManagerOperation()),
  );

/** Enables EBS encryption by default for your account in the current Region. */
export const makeEnableEbsEncryptionByDefault = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableEbsEncryptionByDefaultOperation()),
  );

/** When you enable Windows fast launch for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency. */
export const makeEnableFastLaunch = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableFastLaunchOperation()),
  );

/** Enables fast snapshot restores for the specified snapshots in the specified Availability Zones. */
export const makeEnableFastSnapshotRestores = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableFastSnapshotRestoresOperation()),
  );

/** Re-enables a disabled AMI. The re-enabled AMI is marked as available and can be used for instance launches, appears in describe operations, and can be shared. Amazon Web Services accounts, organizations, and Organizational Units that lost access to the AMI when it was disabled do not regain access automatically. Once the AMI is available, it can be shared with them again. */
export const makeEnableImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableImageOperation()),
  );

/** Enables block public access for AMIs at the account level in the specified Amazon Web Services Region. This prevents the public sharing of your AMIs. However, if you already have public AMIs, they will remain publicly available. */
export const makeEnableImageBlockPublicAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableImageBlockPublicAccessOperation()),
  );

/** Enables deprecation of the specified AMI at the specified date and time. */
export const makeEnableImageDeprecation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableImageDeprecationOperation()),
  );

/** Enables deregistration protection for an AMI. When deregistration protection is enabled, the AMI can't be deregistered. */
export const makeEnableImageDeregistrationProtection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableImageDeregistrationProtectionOperation(),
    ),
  );

/** Enable Amazon EC2 instances running in an SQL Server High Availability cluster for SQL Server High Availability instance standby detection monitoring. Once enabled, Amazon Web Services monitors the metadata for the instances to determine whether they are active or standby nodes in the SQL Server High Availability cluster. If the instances are determined to be standby failover nodes, Amazon Web Services automatically applies SQL Server licensing fee waiver for those instances. */
export const makeEnableInstanceSqlHaStandbyDetections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableInstanceSqlHaStandbyDetectionsOperation(),
    ),
  );

/** Enables Resource Public Key Infrastructure (RPKI) on an existing IPAM internet registry association by providing BGP Public Key Infrastructure (BPKI) certificate details. After enabling, you can create Route Origin Authorizations (ROAs) for prefixes registered with the internet registry. */
export const makeEnableIpamInternetRegistryAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableIpamInternetRegistryAssociationOperation(),
    ),
  );

/** Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see Enable integration with Organizations in the Amazon VPC IPAM User Guide. */
export const makeEnableIpamOrganizationAdminAccount = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableIpamOrganizationAdminAccountOperation(),
    ),
  );

/** Enables an IPAM policy. */
export const makeEnableIpamPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableIpamPolicyOperation()),
  );

/** Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization. */
export const makeEnableReachabilityAnalyzerOrganizationSharing = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableReachabilityAnalyzerOrganizationSharingOperation(),
    ),
  );

/** Defines which route tables the route server can update with routes. */
export const makeEnableRouteServerPropagation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableRouteServerPropagationOperation()),
  );

/** Enables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
export const makeEnableSerialConsoleAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableSerialConsoleAccessOperation()),
  );

/** Enables or modifies the block public access for snapshots setting at the account level for the specified Amazon Web Services Region. After you enable block public access for snapshots in a Region, users can no longer request public sharing for snapshots in that Region. Snapshots that are already publicly shared are either treated as private or they remain publicly shared, depending on the State that you specify. */
export const makeEnableSnapshotBlockPublicAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableSnapshotBlockPublicAccessOperation()),
  );

/** Enables the specified attachment to propagate routes to the specified propagation route table. */
export const makeEnableTransitGatewayRouteTablePropagation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableTransitGatewayRouteTablePropagationOperation(),
    ),
  );

/** Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC. Success means AWS accepted the request. */
export const makeEnableVgwRoutePropagation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVgwRoutePropagationOperation()),
  );

/** Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent. Success means AWS accepted the request. */
export const makeEnableVolumeIO = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVolumeIOOperation()),
  );

/** This action is deprecated. */
export const makeEnableVpcClassicLink = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVpcClassicLinkOperation()),
  );

/** This action is deprecated. */
export const makeEnableVpcClassicLinkDnsSupport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVpcClassicLinkDnsSupportOperation()),
  );

/** Downloads the client certificate revocation list for the specified Client VPN endpoint. */
export const makeExportClientVpnClientCertificateRevocationList = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      exportClientVpnClientCertificateRevocationListOperation(),
    ),
  );

/** Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint. */
export const makeExportClientVpnClientConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      exportClientVpnClientConfigurationOperation(),
    ),
  );

/** Exports an Amazon Machine Image (AMI) to a VM file. For more information, see Exporting a VM directly from an Amazon Machine Image (AMI) in the VM Import/Export User Guide. */
export const makeExportImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(exportImageOperation()),
  );

/** Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range. */
export const makeExportTransitGatewayRoutes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(exportTransitGatewayRoutesOperation()),
  );

/** Exports the client configuration for a Verified Access instance. */
export const makeExportVerifiedAccessInstanceClientConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      exportVerifiedAccessInstanceClientConfigurationOperation(),
    ),
  );

/** Returns the currently negotiated security parameters for an active VPN tunnel, including IKE version, DH groups, encryption algorithms, and integrity algorithms. */
export const makeGetActiveVpnTunnelStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getActiveVpnTunnelStatusOperation()),
  );

/** Gets the current state of the Allowed AMIs setting and the list of Allowed AMIs criteria at the account level in the specified Region. */
export const makeGetAllowedImagesSettings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAllowedImagesSettingsOperation()),
  );

/** Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key. */
export const makeGetAssociatedEnclaveCertificateIamRoles = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getAssociatedEnclaveCertificateIamRolesOperation(),
    ),
  );

/** Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool. This call returns one page. Use getAssociatedIpv6PoolCidrsPages to read subsequent pages. */
export const makeGetAssociatedIpv6PoolCidrs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAssociatedIpv6PoolCidrsOperation()),
  );

/** Gets network performance data. This call returns one page. Use getAwsNetworkPerformanceDataPages to read subsequent pages. */
export const makeGetAwsNetworkPerformanceData = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAwsNetworkPerformanceDataOperation()),
  );

/** Retrieves the current configuration and status of EC2 Capacity Manager for your account, including enablement status, Organizations access settings, and data ingestion status. */
export const makeGetCapacityManagerAttributes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCapacityManagerAttributesOperation()),
  );

/** Retrieves capacity usage metrics for your EC2 resources. Returns time-series data for metrics like unused capacity, utilization rates, and costs across On-Demand, Spot, and Capacity Reservations. Data can be grouped and filtered by various dimensions such as region, account, and instance family. This call returns one page. Use getCapacityManagerMetricDataPages to read subsequent pages. */
export const makeGetCapacityManagerMetricData = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCapacityManagerMetricDataOperation()),
  );

/** Retrieves the available dimension values for capacity metrics within a specified time range. This is useful for discovering what accounts, regions, instance families, and other dimensions have data available for filtering and grouping. This call returns one page. Use getCapacityManagerMetricDimensionsPages to read subsequent pages. */
export const makeGetCapacityManagerMetricDimensions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getCapacityManagerMetricDimensionsOperation(),
    ),
  );

/** Retrieves the tag keys that are currently being monitored by EC2 Capacity Manager. Monitored tag keys are included as dimensions in capacity metric data, enabling you to group and filter metrics by tag values. This call returns one page. Use getCapacityManagerMonitoredTagKeysPages to read subsequent pages. */
export const makeGetCapacityManagerMonitoredTagKeys = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getCapacityManagerMonitoredTagKeysOperation(),
    ),
  );

/** Scores how well each instance type and Availability Zone combination can support a capacity request, based on current Amazon EC2 capacity. The response includes a score for each combination and an aggregate score for all combinations in the request. This action doesn't launch or reserve instances, and a score doesn't guarantee that a later launch will succeed. */
export const makeGetCapacityManagerSupportabilityScores = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getCapacityManagerSupportabilityScoresOperation(),
    ),
  );

/** Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage. */
export const makeGetCapacityReservationUsage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCapacityReservationUsageOperation()),
  );

/** Describes the authorization policy for a Client VPN endpoint. */
export const makeGetClientVpnEndpointAuthorizationPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getClientVpnEndpointAuthorizationPolicyOperation(),
    ),
  );

/** Describes the allocations from the specified customer-owned address pool. */
export const makeGetCoipPoolUsage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCoipPoolUsageOperation()),
  );

/** Gets the console output for the specified instance. For Linux instances, the instance console output displays the exact console output that would normally be displayed on a physical monitor attached to a computer. For Windows instances, the instance console output includes the last three system event log errors. */
export const makeGetConsoleOutput = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getConsoleOutputOperation()),
  );

/** Retrieve a JPG-format screenshot of a running instance to help with troubleshooting. */
export const makeGetConsoleScreenshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getConsoleScreenshotOperation()),
  );

/** Retrieves a summary of the account status report. */
export const makeGetDeclarativePoliciesReportSummary = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getDeclarativePoliciesReportSummaryOperation(),
    ),
  );

/** Describes the default credit option for CPU usage of a burstable performance instance family. */
export const makeGetDefaultCreditSpecification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getDefaultCreditSpecificationOperation()),
  );

/** Describes the default KMS key for EBS encryption by default for your account in this Region. */
export const makeGetEbsDefaultKmsKeyId = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getEbsDefaultKmsKeyIdOperation()),
  );

/** Describes whether EBS encryption by default is enabled for your account in the current Region. */
export const makeGetEbsEncryptionByDefault = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getEbsEncryptionByDefaultOperation()),
  );

/** Gets the enabled IPAM policy. */
export const makeGetEnabledIpamPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getEnabledIpamPolicyOperation()),
  );

/** Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following: */
export const makeGetFlowLogsIntegrationTemplate = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getFlowLogsIntegrationTemplateOperation()),
  );

/** Lists the resource groups to which a Capacity Reservation has been added. This call returns one page. Use getGroupsForCapacityReservationPages to read subsequent pages. */
export const makeGetGroupsForCapacityReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getGroupsForCapacityReservationOperation()),
  );

/** Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. */
export const makeGetHostReservationPurchasePreview = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getHostReservationPurchasePreviewOperation()),
  );

/** Retrieves the ancestry chain of the specified AMI, tracing its lineage back to the root AMI. For more information, see AMI ancestry in Amazon EC2 User Guide. */
export const makeGetImageAncestry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getImageAncestryOperation()),
  );

/** Gets the current state of block public access for AMIs at the account level in the specified Amazon Web Services Region. */
export const makeGetImageBlockPublicAccessState = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getImageBlockPublicAccessStateOperation()),
  );

/** Describes the Amazon Inspector vulnerability findings for the specified AMI. This call returns one page. Use getImageFindingsPages to read subsequent pages. */
export const makeGetImageFindings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getImageFindingsOperation()),
  );

/** Gets the default instance metadata service (IMDS) settings that are set at the account level in the specified Amazon Web Services Region. */
export const makeGetInstanceMetadataDefaults = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getInstanceMetadataDefaultsOperation()),
  );

/** Gets the public endorsement key associated with the Nitro Trusted Platform Module (NitroTPM) for the specified instance. */
export const makeGetInstanceTpmEkPub = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getInstanceTpmEkPubOperation()),
  );

/** Returns a list of instance types with the specified instance attributes. You can use the response to preview the instance types without launching instances. Note that the response does not consider capacity. This call returns one page. Use getInstanceTypesFromInstanceRequirementsPages to read subsequent pages. */
export const makeGetInstanceTypesFromInstanceRequirements = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getInstanceTypesFromInstanceRequirementsOperation(),
    ),
  );

/** A binary representation of the UEFI variable store. Only non-volatile variables are stored. This is a base64 encoded and zlib compressed binary value that must be properly encoded. */
export const makeGetInstanceUefiData = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getInstanceUefiDataOperation()),
  );

/** Retrieve historical information about a CIDR within an IPAM scope. For more information, see View the history of IP addresses in the Amazon VPC IPAM User Guide. This call returns one page. Use getIpamAddressHistoryPages to read subsequent pages. */
export const makeGetIpamAddressHistory = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamAddressHistoryOperation()),
  );

/** Gets IPAM discovered accounts. A discovered account is an Amazon Web Services account that is monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services Organizations, all accounts in the organization are discovered accounts. Only the IPAM account can get all discovered accounts in the organization. This call returns one page. Use getIpamDiscoveredAccountsPages to read subsequent pages. */
export const makeGetIpamDiscoveredAccounts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredAccountsOperation()),
  );

/** Gets the public IP addresses that have been discovered by IPAM. */
export const makeGetIpamDiscoveredPublicAddresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredPublicAddressesOperation()),
  );

/** Returns the resource CIDRs that are monitored as part of a resource discovery. A discovered resource is a resource CIDR monitored under a resource discovery. The following resources can be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses. This call returns one page. Use getIpamDiscoveredResourceCidrsPages to read subsequent pages. */
export const makeGetIpamDiscoveredResourceCidrs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredResourceCidrsOperation()),
  );

/** Retrieves Border Gateway Protocol (BGP) routes discovered by IPAM resource discovery for a specified Region. Use this operation to view the Bring Your Own IP (BYOIP) address ranges that are currently advertised through BGP. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamDiscoveredRoutes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredRoutesOperation()),
  );

/** Retrieves Autonomous System Numbers (ASNs) registered with an internet registry for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamInternetRegistryAssociationAsns = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamInternetRegistryAssociationAsnsOperation(),
    ),
  );

/** Retrieves IP address CIDRs registered with an internet registry for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamInternetRegistryAssociationCidrs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamInternetRegistryAssociationCidrsOperation(),
    ),
  );

/** Gets the allocation rules for an IPAM policy. */
export const makeGetIpamPolicyAllocationRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPolicyAllocationRulesOperation()),
  );

/** Gets the Amazon Web Services Organizations targets for an IPAM policy. */
export const makeGetIpamPolicyOrganizationTargets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPolicyOrganizationTargetsOperation()),
  );

/** Get a list of all the CIDR allocations in an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. This call returns one page. Use getIpamPoolAllocationsPages to read subsequent pages. */
export const makeGetIpamPoolAllocations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPoolAllocationsOperation()),
  );

/** Get the CIDRs provisioned to an IPAM pool. This call returns one page. Use getIpamPoolCidrsPages to read subsequent pages. */
export const makeGetIpamPoolCidrs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPoolCidrsOperation()),
  );

/** Retrieves the CIDR selection rules for an IPAM prefix list resolver. Use this operation to view the business logic that determines which CIDRs are selected for synchronization with prefix lists. This call returns one page. Use getIpamPrefixListResolverRulesPages to read subsequent pages. */
export const makeGetIpamPrefixListResolverRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPrefixListResolverRulesOperation()),
  );

/** Retrieves the CIDR entries for a specific version of an IPAM prefix list resolver. This shows the actual CIDRs that were selected and synchronized at a particular point in time. This call returns one page. Use getIpamPrefixListResolverVersionEntriesPages to read subsequent pages. */
export const makeGetIpamPrefixListResolverVersionEntries = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamPrefixListResolverVersionEntriesOperation(),
    ),
  );

/** Retrieves version information for an IPAM prefix list resolver. This call returns one page. Use getIpamPrefixListResolverVersionsPages to read subsequent pages. */
export const makeGetIpamPrefixListResolverVersions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPrefixListResolverVersionsOperation()),
  );

/** Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. This call returns one page. Use getIpamResourceCidrsPages to read subsequent pages. */
export const makeGetIpamResourceCidrs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamResourceCidrsOperation()),
  );

/** Retrieves the current Route Origin Authorizations (ROAs) published to the RPKI for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRouteOriginAuthorizations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamRouteOriginAuthorizationsOperation()),
  );

/** Retrieves route protection findings for an IPAM. Route protection findings show the Resource Public Key Infrastructure (RPKI) validation status of your Bring Your Own IP (BYOIP) routes. Findings identify routes that have valid, invalid, or unknown validation states. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRouteProtectionFindings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamRouteProtectionFindingsOperation()),
  );

/** Retrieves the history of routing policy registration changes for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRoutingPolicyRegistrationDeltas = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamRoutingPolicyRegistrationDeltasOperation(),
    ),
  );

/** Retrieves routing policy registrations for an IPAM internet registry association. Each registration represents a Route Origin Authorization (ROA) that has been created or is pending publication to the RPKI. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRoutingPolicyRegistrations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamRoutingPolicyRegistrationsOperation()),
  );

/** Retrieves the configuration data of the specified instance. You can use this data to create a launch template. */
export const makeGetLaunchTemplateData = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getLaunchTemplateDataOperation()),
  );

/** Gets information about the resources that are associated with the specified managed prefix list. This call returns one page. Use getManagedPrefixListAssociationsPages to read subsequent pages. */
export const makeGetManagedPrefixListAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getManagedPrefixListAssociationsOperation()),
  );

/** Gets information about the entries for a specified managed prefix list. This call returns one page. Use getManagedPrefixListEntriesPages to read subsequent pages. */
export const makeGetManagedPrefixListEntries = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getManagedPrefixListEntriesOperation()),
  );

/** Retrieves the managed resource visibility configuration for the account. The response indicates whether managed resources are hidden or visible by default. */
export const makeGetManagedResourceVisibility = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getManagedResourceVisibilityOperation()),
  );

/** Gets the findings for the specified Network Access Scope analysis. This call returns one page. Use getNetworkInsightsAccessScopeAnalysisFindingsPages to read subsequent pages. */
export const makeGetNetworkInsightsAccessScopeAnalysisFindings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getNetworkInsightsAccessScopeAnalysisFindingsOperation(),
    ),
  );

/** Gets the content for the specified Network Access Scope. */
export const makeGetNetworkInsightsAccessScopeContent = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getNetworkInsightsAccessScopeContentOperation(),
    ),
  );

/** Retrieves the encrypted administrator password for a running Windows instance. */
export const makeGetPasswordData = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getPasswordDataOperation()),
  );

/** Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use AcceptReservedInstancesExchangeQuote to perform the exchange. */
export const makeGetReservedInstancesExchangeQuote = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getReservedInstancesExchangeQuoteOperation()),
  );

/** Gets information about the associations for the specified route server. */
export const makeGetRouteServerAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getRouteServerAssociationsOperation()),
  );

/** Gets information about the route propagations for the specified route server. */
export const makeGetRouteServerPropagations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getRouteServerPropagationsOperation()),
  );

/** Gets the routing database for the specified route server. The Routing Information Base (RIB) serves as a database that stores all the routing information and network topology data collected by a router or routing system, such as routes learned from BGP peers. The RIB is constantly updated as new routing information is received or existing routes change. This ensures that the route server always has the most current view of the network topology and can make optimal routing decisions. */
export const makeGetRouteServerRoutingDatabase = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getRouteServerRoutingDatabaseOperation()),
  );

/** Gets security groups that can be associated by the Amazon Web Services account making the request with network interfaces in the specified VPC. This call returns one page. Use getSecurityGroupsForVpcPages to read subsequent pages. */
export const makeGetSecurityGroupsForVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSecurityGroupsForVpcOperation()),
  );

/** Retrieves the access status of your account to the EC2 serial console of all instances. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
export const makeGetSerialConsoleAccessStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSerialConsoleAccessStatusOperation()),
  );

/** Gets the current state of block public access for snapshots setting for the account and Region. */
export const makeGetSnapshotBlockPublicAccessState = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSnapshotBlockPublicAccessStateOperation()),
  );

/** Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements. This call returns one page. Use getSpotPlacementScoresPages to read subsequent pages. */
export const makeGetSpotPlacementScores = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSpotPlacementScoresOperation()),
  );

/** Gets information about the subnet CIDR reservations. */
export const makeGetSubnetCidrReservations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSubnetCidrReservationsOperation()),
  );

/** Describes the NAT configuration for the specified transit gateway attachment. Only the owner of the transit gateway can describe the NAT configuration. */
export const makeGetTransitGatewayAttachmentNatConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayAttachmentNatConfigurationOperation(),
    ),
  );

/** Lists the route tables to which the specified resource attachment propagates routes. This call returns one page. Use getTransitGatewayAttachmentPropagationsPages to read subsequent pages. */
export const makeGetTransitGatewayAttachmentPropagations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayAttachmentPropagationsOperation(),
    ),
  );

/** Retrieves the entries for a transit gateway metering policy. */
export const makeGetTransitGatewayMeteringPolicyEntries = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayMeteringPolicyEntriesOperation(),
    ),
  );

/** Gets information about the associations for the transit gateway multicast domain. This call returns one page. Use getTransitGatewayMulticastDomainAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayMulticastDomainAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayMulticastDomainAssociationsOperation(),
    ),
  );

/** Gets a list of the transit gateway policy table associations. This call returns one page. Use getTransitGatewayPolicyTableAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayPolicyTableAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayPolicyTableAssociationsOperation(),
    ),
  );

/** Returns a list of transit gateway policy table entries. This call returns one page. Use getTransitGatewayPolicyTableEntriesPages to read subsequent pages. */
export const makeGetTransitGatewayPolicyTableEntries = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayPolicyTableEntriesOperation(),
    ),
  );

/** Gets information about the prefix list references in a specified transit gateway route table. This call returns one page. Use getTransitGatewayPrefixListReferencesPages to read subsequent pages. */
export const makeGetTransitGatewayPrefixListReferences = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayPrefixListReferencesOperation(),
    ),
  );

/** Gets information about the associations for the specified transit gateway route table. This call returns one page. Use getTransitGatewayRouteTableAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayRouteTableAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayRouteTableAssociationsOperation(),
    ),
  );

/** Gets information about the route table propagations for the specified transit gateway route table. This call returns one page. Use getTransitGatewayRouteTablePropagationsPages to read subsequent pages. */
export const makeGetTransitGatewayRouteTablePropagations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayRouteTablePropagationsOperation(),
    ),
  );

/** Get the Verified Access policy associated with the endpoint. */
export const makeGetVerifiedAccessEndpointPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVerifiedAccessEndpointPolicyOperation()),
  );

/** Gets the targets for the specified network CIDR endpoint for Verified Access. */
export const makeGetVerifiedAccessEndpointTargets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVerifiedAccessEndpointTargetsOperation()),
  );

/** Shows the contents of the Verified Access policy associated with the group. */
export const makeGetVerifiedAccessGroupPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVerifiedAccessGroupPolicyOperation()),
  );

/** Gets information about resources in a VPC that are blocking encryption enforcement. */
export const makeGetVpcResourcesBlockingEncryptionEnforcement = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getVpcResourcesBlockingEncryptionEnforcementOperation(),
    ),
  );

/** Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection. */
export const makeGetVpnConnectionDeviceSampleConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getVpnConnectionDeviceSampleConfigurationOperation(),
    ),
  );

/** Obtain a list of customer gateway devices for which sample configuration files can be provided. The request has no additional parameters. You can also see the list of device types with sample configuration files available under Your customer gateway device in the Amazon Web Services Site-to-Site VPN User Guide. This call returns one page. Use getVpnConnectionDeviceTypesPages to read subsequent pages. */
export const makeGetVpnConnectionDeviceTypes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVpnConnectionDeviceTypesOperation()),
  );

/** Get details of available tunnel endpoint maintenance. */
export const makeGetVpnTunnelReplacementStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVpnTunnelReplacementStatusOperation()),
  );

/** Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list. */
export const makeImportClientVpnClientCertificateRevocationList = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      importClientVpnClientCertificateRevocationListOperation(),
    ),
  );

/** To import your virtual machines (VMs) with a console-based experience, you can use the Import virtual machine images to Amazon Web Services template in the Migration Hub Orchestrator console. For more information, see the Migration Hub Orchestrator User Guide . */
export const makeImportImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importImageOperation()),
  );

/** We recommend that you use the ImportImage API instead. For more information, see Importing a VM as an image using VM Import/Export in the VM Import/Export User Guide. */
export const makeImportInstance = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importInstanceOperation()),
  );

/** Imports the public key from an RSA or ED25519 key pair that you created using a third-party tool. You give Amazon Web Services only the public key. The private key is never transferred between you and Amazon Web Services. */
export const makeImportKeyPair = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importKeyPairOperation()),
  );

/** Imports a disk into an EBS snapshot. */
export const makeImportSnapshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importSnapshotOperation()),
  );

/** This API action supports only single-volume VMs. To import multi-volume VMs, use ImportImage instead. To import a disk to a snapshot, use ImportSnapshot instead. */
export const makeImportVolume = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importVolumeOperation()),
  );

/** Lists one or more AMIs that are currently in the Recycle Bin. For more information, see Recycle Bin in the Amazon EC2 User Guide. This call returns one page. Use listImagesInRecycleBinPages to read subsequent pages. */
export const makeListImagesInRecycleBin = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(listImagesInRecycleBinOperation()),
  );

/** Lists one or more snapshots that are currently in the Recycle Bin. This call returns one page. Use listSnapshotsInRecycleBinPages to read subsequent pages. */
export const makeListSnapshotsInRecycleBin = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(listSnapshotsInRecycleBinOperation()),
  );

/** Lists one or more volumes that are currently in the Recycle Bin. */
export const makeListVolumesInRecycleBin = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(listVolumesInRecycleBinOperation()),
  );

/** Locks an Amazon EBS snapshot in either governance or compliance mode to protect it against accidental or malicious deletions for a specific duration. A locked snapshot can't be deleted. */
export const makeLockSnapshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(lockSnapshotOperation()),
  );

/** Modifies the account-level VPC Encryption Control configuration. This sets the encryption control mode and resource exclusions that apply to the VPCs in your account. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements. */
export const makeModifyAccountVpcEncryptionControl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyAccountVpcEncryptionControlOperation()),
  );

/** Modifies an attribute of the specified Elastic IP address. For requirements, see Using reverse DNS for email applications. */
export const makeModifyAddressAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyAddressAttributeOperation()),
  );

/** Modifies an existing application status check. You can update the protocol, port, path, thresholds, and other configuration settings. The following rules apply: */
export const makeModifyApplicationStatusCheck = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyApplicationStatusCheckOperation()),
  );

/** Changes the opt-in status of the specified zone group for your account. */
export const makeModifyAvailabilityZoneGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyAvailabilityZoneGroupOperation()),
  );

/** Modifies a Capacity Reservation's capacity, instance eligibility, and the conditions under which it is to be released. You can't modify a Capacity Reservation's instance type, EBS optimization, platform, instance store settings, Availability Zone, or tenancy. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes. For more information, see Modify an active Capacity Reservation. */
export const makeModifyCapacityReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyCapacityReservationOperation()),
  );

/** Modifies a Capacity Reservation Fleet. */
export const makeModifyCapacityReservationFleet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyCapacityReservationFleetOperation()),
  );

/** Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections. */
export const makeModifyClientVpnEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyClientVpnEndpointOperation()),
  );

/** Creates or updates the authorization policy for a Client VPN endpoint. A Client VPN endpoint can have one authorization policy. If a policy already exists for the endpoint, the values that you specify replace the corresponding values in the existing policy, and values that you do not specify remain unchanged. */
export const makeModifyClientVpnEndpointAuthorizationPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyClientVpnEndpointAuthorizationPolicyOperation(),
    ),
  );

/** Modifies the default credit option for CPU usage of burstable performance instances. The default credit option is set at the account level per Amazon Web Services Region, and is specified per instance family. All new burstable performance instances in the account launch using the default credit option. */
export const makeModifyDefaultCreditSpecification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyDefaultCreditSpecificationOperation()),
  );

/** Changes the default KMS key for EBS encryption by default for your account in this Region. */
export const makeModifyEbsDefaultKmsKeyId = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyEbsDefaultKmsKeyIdOperation()),
  );

/** Modifies the specified EC2 Fleet. */
export const makeModifyFleet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyFleetOperation()),
  );

/** Modifies the specified attribute of the specified Amazon FPGA Image (AFI). */
export const makeModifyFpgaImageAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyFpgaImageAttributeOperation()),
  );

/** Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of host but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled. */
export const makeModifyHosts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyHostsOperation()),
  );

/** Modifies the ID format for the specified resource on a per-Region basis. You can specify that resources should receive longer IDs (17-character IDs) when they are created. Success means AWS accepted the request. */
export const makeModifyIdFormat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIdFormatOperation()),
  );

/** Modifies the ID format of a resource for a specified IAM user, IAM role, or the root user for an account; or all IAM users, IAM roles, and the root user for an account. You can specify that resources should receive longer IDs (17-character IDs) when they are created. Success means AWS accepted the request. */
export const makeModifyIdentityIdFormat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIdentityIdFormatOperation()),
  );

/** Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time. Success means AWS accepted the request. */
export const makeModifyImageAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyImageAttributeOperation()),
  );

/** Modifies the specified attribute of the specified instance. You can specify only one attribute at a time. Success means AWS accepted the request. */
export const makeModifyInstanceAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceAttributeOperation()),
  );

/** Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any open Capacity Reservation with matching attributes, run in On-Demand Instance capacity, or only run in a Capacity Reservation. */
export const makeModifyInstanceCapacityReservationAttributes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyInstanceCapacityReservationAttributesOperation(),
    ),
  );

/** Modifies the specified EC2 Instance Connect Endpoint. */
export const makeModifyInstanceConnectEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceConnectEndpointOperation()),
  );

/** By default, all vCPUs for the instance type are active when you launch an instance. When you configure the number of active vCPUs for the instance, it can help you save on licensing costs and optimize performance. The base cost of the instance remains unchanged. */
export const makeModifyInstanceCpuOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceCpuOptionsOperation()),
  );

/** Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are standard and unlimited. */
export const makeModifyInstanceCreditSpecification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceCreditSpecificationOperation()),
  );

/** Modifies the start time for a scheduled Amazon EC2 instance event. */
export const makeModifyInstanceEventStartTime = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceEventStartTimeOperation()),
  );

/** Modifies the specified event window. */
export const makeModifyInstanceEventWindow = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceEventWindowOperation()),
  );

/** Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see Simplified automatic recovery. */
export const makeModifyInstanceMaintenanceOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceMaintenanceOptionsOperation()),
  );

/** Modifies the default instance metadata service (IMDS) settings at the account level in the specified Amazon Web Services Region. */
export const makeModifyInstanceMetadataDefaults = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceMetadataDefaultsOperation()),
  );

/** Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see Instance metadata and user data in the Amazon EC2 User Guide. */
export const makeModifyInstanceMetadataOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceMetadataOptionsOperation()),
  );

/** Change the configuration of the network performance options for an existing instance. */
export const makeModifyInstanceNetworkPerformanceOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyInstanceNetworkPerformanceOptionsOperation(),
    ),
  );

/** Modifies the placement attributes for a specified instance. You can do the following: */
export const makeModifyInstancePlacement = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstancePlacementOperation()),
  );

/** Modify the configurations of an IPAM. */
export const makeModifyIpam = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamOperation()),
  );

/** Modifies the allocation rules in an IPAM policy. */
export const makeModifyIpamPolicyAllocationRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPolicyAllocationRulesOperation()),
  );

/** Modify the configurations of an IPAM pool. */
export const makeModifyIpamPool = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPoolOperation()),
  );

/** Modifies the description of an IPAM pool allocation. For more information, see Modify an IPAM pool allocation in the Amazon VPC IPAM User Guide. */
export const makeModifyIpamPoolAllocation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPoolAllocationOperation()),
  );

/** Modifies an IPAM prefix list resolver. You can update the description and CIDR selection rules. Changes to rules will trigger re-evaluation and potential updates to associated prefix lists. */
export const makeModifyIpamPrefixListResolver = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPrefixListResolverOperation()),
  );

/** Modifies an IPAM prefix list resolver target. You can update version tracking settings and the desired version of the target prefix list. */
export const makeModifyIpamPrefixListResolverTarget = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyIpamPrefixListResolverTargetOperation(),
    ),
  );

/** Modify a resource CIDR. You can use this action to transfer resource CIDRs between scopes and ignore resource CIDRs that you do not want to manage. If set to false, the resource will not be tracked for overlap, it cannot be auto-imported into a pool, and it will be removed from any pool it has an allocation in. */
export const makeModifyIpamResourceCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamResourceCidrOperation()),
  );

/** Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeModifyIpamResourceDiscovery = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamResourceDiscoveryOperation()),
  );

/** Modifies an existing routing policy registration. You can update the authorized ASNs, maximum prefix length, and other properties of a Route Origin Authorization (ROA). */
export const makeModifyIpamRoutingPolicyRegistration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyIpamRoutingPolicyRegistrationOperation(),
    ),
  );

/** Modify an IPAM scope. */
export const makeModifyIpamScope = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamScopeOperation()),
  );

/** Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified. */
export const makeModifyLaunchTemplate = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyLaunchTemplateOperation()),
  );

/** Modifies the specified local gateway route. */
export const makeModifyLocalGatewayRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyLocalGatewayRouteOperation()),
  );

/** Modifies the specified managed prefix list. */
export const makeModifyManagedPrefixList = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyManagedPrefixListOperation()),
  );

/** Modifies the managed resource visibility configuration for the account. Use this operation to control whether managed resources are hidden or visible by default. Visibility settings are account-wide and affect all IAM principals uniformly. Hidden resources remain fully operational and billable. */
export const makeModifyManagedResourceVisibility = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyManagedResourceVisibilityOperation()),
  );

/** Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance. Success means AWS accepted the request. */
export const makeModifyNetworkInterfaceAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyNetworkInterfaceAttributeOperation()),
  );

/** Modifies the options for instance hostnames for the specified instance. */
export const makeModifyPrivateDnsNameOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyPrivateDnsNameOptionsOperation()),
  );

/** Modify public hostname options for a network interface. For more information, see EC2 instance hostnames, DNS names, and domains in the Amazon EC2 User Guide. */
export const makeModifyPublicIpDnsNameOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyPublicIpDnsNameOptionsOperation()),
  );

/** Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type. */
export const makeModifyReservedInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyReservedInstancesOperation()),
  );

/** Modifies the configuration of an existing route server. */
export const makeModifyRouteServer = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyRouteServerOperation()),
  );

/** Modifies the rules of a security group. */
export const makeModifySecurityGroupRules = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySecurityGroupRulesOperation()),
  );

/** Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot's list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation. Success means AWS accepted the request. */
export const makeModifySnapshotAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySnapshotAttributeOperation()),
  );

/** Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see Archive Amazon EBS snapshots in the Amazon EBS User Guide. */
export const makeModifySnapshotTier = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySnapshotTierOperation()),
  );

/** Modifies the specified Spot Fleet request. */
export const makeModifySpotFleetRequest = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySpotFleetRequestOperation()),
  );

/** Modifies a subnet attribute. You can only modify one attribute at a time. Success means AWS accepted the request. */
export const makeModifySubnetAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySubnetAttributeOperation()),
  );

/** Allows or restricts mirroring network services. */
export const makeModifyTrafficMirrorFilterNetworkServices = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTrafficMirrorFilterNetworkServicesOperation(),
    ),
  );

/** Modifies the specified Traffic Mirror rule. */
export const makeModifyTrafficMirrorFilterRule = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTrafficMirrorFilterRuleOperation()),
  );

/** Modifies a Traffic Mirror session. */
export const makeModifyTrafficMirrorSession = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTrafficMirrorSessionOperation()),
  );

/** Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified. */
export const makeModifyTransitGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTransitGatewayOperation()),
  );

/** Modifies the NAT configuration for the specified transit gateway attachment. Use this operation to do the following: */
export const makeModifyTransitGatewayAttachmentNatConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayAttachmentNatConfigurationOperation(),
    ),
  );

/** Modifies a transit gateway metering policy. */
export const makeModifyTransitGatewayMeteringPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayMeteringPolicyOperation(),
    ),
  );

/** Modifies the specified transit gateway policy table entry. */
export const makeModifyTransitGatewayPolicyTableEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayPolicyTableEntryOperation(),
    ),
  );

/** Modifies a reference (route) to a prefix list in a specified transit gateway route table. */
export const makeModifyTransitGatewayPrefixListReference = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayPrefixListReferenceOperation(),
    ),
  );

/** Modifies the specified VPC attachment. */
export const makeModifyTransitGatewayVpcAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTransitGatewayVpcAttachmentOperation()),
  );

/** Modifies the configuration of the specified Amazon Web Services Verified Access endpoint. */
export const makeModifyVerifiedAccessEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessEndpointOperation()),
  );

/** Modifies the specified Amazon Web Services Verified Access endpoint policy. */
export const makeModifyVerifiedAccessEndpointPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVerifiedAccessEndpointPolicyOperation(),
    ),
  );

/** Modifies the specified Amazon Web Services Verified Access group configuration. */
export const makeModifyVerifiedAccessGroup = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessGroupOperation()),
  );

/** Modifies the specified Amazon Web Services Verified Access group policy. */
export const makeModifyVerifiedAccessGroupPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessGroupPolicyOperation()),
  );

/** Modifies the configuration of the specified Amazon Web Services Verified Access instance. */
export const makeModifyVerifiedAccessInstance = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessInstanceOperation()),
  );

/** Modifies the logging configuration for the specified Amazon Web Services Verified Access instance. */
export const makeModifyVerifiedAccessInstanceLoggingConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVerifiedAccessInstanceLoggingConfigurationOperation(),
    ),
  );

/** Modifies the configuration of the specified Amazon Web Services Verified Access trust provider. */
export const makeModifyVerifiedAccessTrustProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessTrustProviderOperation()),
  );

/** You can modify several parameters of an existing EBS volume, including volume size, volume type, and IOPS capacity. If your EBS volume is attached to a current-generation EC2 instance type, you might be able to apply these changes without stopping the instance or detaching the volume from it. For more information about modifying EBS volumes, see Amazon EBS Elastic Volumes in the Amazon EBS User Guide. */
export const makeModifyVolume = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVolumeOperation()),
  );

/** Modifies a volume attribute. Success means AWS accepted the request. */
export const makeModifyVolumeAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVolumeAttributeOperation()),
  );

/** Modifies the specified attribute of the specified VPC. Success means AWS accepted the request. */
export const makeModifyVpcAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcAttributeOperation()),
  );

/** Modify VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. */
export const makeModifyVpcBlockPublicAccessExclusion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcBlockPublicAccessExclusionOperation(),
    ),
  );

/** Modify VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeModifyVpcBlockPublicAccessOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcBlockPublicAccessOptionsOperation()),
  );

/** Modifies the encryption control configuration for a VPC. You can update the encryption mode and exclusion settings for various gateway types and peering connections. */
export const makeModifyVpcEncryptionControl = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcEncryptionControlOperation()),
  );

/** Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the Amazon Web Services PrivateLink Guide. */
export const makeModifyVpcEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcEndpointOperation()),
  );

/** Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. */
export const makeModifyVpcEndpointConnectionNotification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointConnectionNotificationOperation(),
    ),
  );

/** Modifies the billing account for VPC endpoint usage/charges. */
export const makeModifyVpcEndpointPayerResponsibility = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointPayerResponsibilityOperation(),
    ),
  );

/** Modifies the attributes of the specified VPC endpoint service configuration. */
export const makeModifyVpcEndpointServiceConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointServiceConfigurationOperation(),
    ),
  );

/** Modifies the payer responsibility for your VPC endpoint service. */
export const makeModifyVpcEndpointServicePayerResponsibility = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointServicePayerResponsibilityOperation(),
    ),
  );

/** Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service. Principal ARNs with path components aren't supported. */
export const makeModifyVpcEndpointServicePermissions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointServicePermissionsOperation(),
    ),
  );

/** Modifies the VPC peering connection options on one side of a VPC peering connection. */
export const makeModifyVpcPeeringConnectionOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcPeeringConnectionOptionsOperation()),
  );

/** Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to dedicated. */
export const makeModifyVpcTenancy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcTenancyOperation()),
  );

/** Modifies the customer gateway or the target gateway of an Amazon Web Services Site-to-Site VPN connection. To modify the target gateway, the following migration options are available: */
export const makeModifyVpnConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnConnectionOperation()),
  );

/** Modifies the connection options for your Site-to-Site VPN connection. */
export const makeModifyVpnConnectionOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnConnectionOptionsOperation()),
  );

/** Modifies the VPN tunnel endpoint certificate. */
export const makeModifyVpnTunnelCertificate = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnTunnelCertificateOperation()),
  );

/** Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see Site-to-Site VPN tunnel options for your Site-to-Site VPN connection in the Amazon Web Services Site-to-Site VPN User Guide. */
export const makeModifyVpnTunnelOptions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnTunnelOptionsOperation()),
  );

/** Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled. For more information, see Monitor your instances using CloudWatch in the Amazon EC2 User Guide. */
export const makeMonitorInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(monitorInstancesOperation()),
  );

/** This action is deprecated. */
export const makeMoveAddressToVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(moveAddressToVpcOperation()),
  );

/** Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool. */
export const makeMoveByoipCidrToIpam = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(moveByoipCidrToIpamOperation()),
  );

/** Move available capacity from a source Capacity Reservation to a destination Capacity Reservation. The source Capacity Reservation and the destination Capacity Reservation must be active, owned by your Amazon Web Services account, and share the following: */
export const makeMoveCapacityReservationInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(moveCapacityReservationInstancesOperation()),
  );

/** Provisions an IPv4 or IPv6 address range for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised. */
export const makeProvisionByoipCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionByoipCidrOperation()),
  );

/** Provisions your Autonomous System Number (ASN) for use in your Amazon Web Services account. This action requires authorization context for Amazon to bring the ASN to an Amazon Web Services account. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeProvisionIpamByoasn = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionIpamByoasnOperation()),
  );

/** Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it. */
export const makeProvisionIpamPoolCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionIpamPoolCidrOperation()),
  );

/** Provision a CIDR to a public IPv4 pool. */
export const makeProvisionPublicIpv4PoolCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionPublicIpv4PoolCidrOperation()),
  );

/** Purchase the Capacity Block for use with your account. With Capacity Blocks you ensure GPU capacity is available for machine learning (ML) workloads. You must specify the ID of the Capacity Block offering you are purchasing. */
export const makePurchaseCapacityBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseCapacityBlockOperation()),
  );

/** Purchase the Capacity Block extension for use with your account. You must specify the ID of the Capacity Block extension offering you are purchasing. */
export const makePurchaseCapacityBlockExtension = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseCapacityBlockExtensionOperation()),
  );

/** Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account. */
export const makePurchaseHostReservation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseHostReservationOperation()),
  );

/** Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing. */
export const makePurchaseReservedInstancesOffering = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseReservedInstancesOfferingOperation()),
  );

/** You can no longer purchase Scheduled Instances. */
export const makePurchaseScheduledInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseScheduledInstancesOperation()),
  );

/** Requests a reboot of the specified instances. This operation is asynchronous; it only queues a request to reboot the specified instances. The operation succeeds if the instances are valid and belong to you. Requests to reboot terminated instances are ignored. Success means AWS accepted the request. */
export const makeRebootInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rebootInstancesOperation()),
  );

/** Registers an AMI. When you're creating an instance-store backed AMI, registering the AMI is the final step in the creation process. For more information about creating AMIs, see Create an AMI from a snapshot and Create an instance-store backed AMI in the Amazon EC2 User Guide. */
export const makeRegisterImage = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(registerImageOperation()),
  );

/** Registers a set of tag keys to include in scheduled event notifications for your resources. */
export const makeRegisterInstanceEventNotificationAttributes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      registerInstanceEventNotificationAttributesOperation(),
    ),
  );

/** Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For more information, see Multicast on transit gateways in the Amazon Web Services Transit Gateways Guide. */
export const makeRegisterTransitGatewayMulticastGroupMembers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      registerTransitGatewayMulticastGroupMembersOperation(),
    ),
  );

/** Registers sources (network interfaces) with the specified transit gateway multicast group. */
export const makeRegisterTransitGatewayMulticastGroupSources = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      registerTransitGatewayMulticastGroupSourcesOperation(),
    ),
  );

/** Rejects a request to assign billing of the available capacity of a shared Capacity Reservation to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeRejectCapacityReservationBillingOwnership = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectCapacityReservationBillingOwnershipOperation(),
    ),
  );

/** Rejects a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway owner can reject the attachment request to prevent the Client VPN endpoint from routing traffic through the Transit Gateway. */
export const makeRejectTransitGatewayClientVpnAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewayClientVpnAttachmentOperation(),
    ),
  );

/** Rejects a request to associate cross-account subnets with a transit gateway multicast domain. */
export const makeRejectTransitGatewayMulticastDomainAssociations = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewayMulticastDomainAssociationsOperation(),
    ),
  );

/** Rejects a transit gateway peering attachment request. */
export const makeRejectTransitGatewayPeeringAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Rejects a request to attach a VPC to a transit gateway. */
export const makeRejectTransitGatewayVpcAttachment = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rejectTransitGatewayVpcAttachmentOperation()),
  );

/** Rejects VPC endpoint connection requests to your VPC endpoint service. */
export const makeRejectVpcEndpointConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rejectVpcEndpointConnectionsOperation()),
  );

/** Rejects a VPC peering connection request. The VPC peering connection must be in the pending-acceptance state. Use the DescribeVpcPeeringConnections request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use DeleteVpcPeeringConnection. */
export const makeRejectVpcPeeringConnection = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rejectVpcPeeringConnectionOperation()),
  );

/** Releases the specified Elastic IP address. Success means AWS accepted the request. */
export const makeReleaseAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseAddressOperation()),
  );

/** When you no longer want to use an On-Demand Dedicated Host it can be released. On-Demand billing is stopped and the host goes into released state. The host ID of Dedicated Hosts that have been released can no longer be specified in another request, for example, to modify the host. You must stop or terminate all instances on a host before it can be released. */
export const makeReleaseHosts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseHostsOperation()),
  );

/** Release an allocation within an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using ModifyIpamResourceCidr. For more information, see Release an allocation in the Amazon VPC IPAM User Guide. */
export const makeReleaseIpamPoolAllocation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseIpamPoolAllocationOperation()),
  );

/** Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first. */
export const makeReplaceIamInstanceProfileAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      replaceIamInstanceProfileAssociationOperation(),
    ),
  );

/** Sets or replaces the criteria for Allowed AMIs. */
export const makeReplaceImageCriteriaInAllowedImagesSettings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      replaceImageCriteriaInAllowedImagesSettingsOperation(),
    ),
  );

/** Replaces or removes the instance type specification for an AMI. The instance type specification defines which instance types are compatible with the AMI. */
export const makeReplaceImageInstanceTypeSpecification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      replaceImageInstanceTypeSpecificationOperation(),
    ),
  );

/** Changes which network ACL a subnet is associated with. By default when you create a subnet, it's automatically associated with the default network ACL. For more information, see Network ACLs in the Amazon VPC User Guide. */
export const makeReplaceNetworkAclAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceNetworkAclAssociationOperation()),
  );

/** Replaces an entry (rule) in a network ACL. For more information, see Network ACLs in the Amazon VPC User Guide. Success means AWS accepted the request. */
export const makeReplaceNetworkAclEntry = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceNetworkAclEntryOperation()),
  );

/** Replaces an existing route within a route table in a VPC. Success means AWS accepted the request. */
export const makeReplaceRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceRouteOperation()),
  );

/** Changes the route table associated with a given subnet, internet gateway, or virtual private gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the new route table. For more information about route tables, see Route tables in the Amazon VPC User Guide. */
export const makeReplaceRouteTableAssociation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceRouteTableAssociationOperation()),
  );

/** Replaces the specified route in the specified transit gateway route table. */
export const makeReplaceTransitGatewayRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceTransitGatewayRouteOperation()),
  );

/** Trigger replacement of specified VPN tunnel. */
export const makeReplaceVpnTunnel = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceVpnTunnelOperation()),
  );

/** Submits feedback about the status of an instance. The instance must be in the running state. If your experience with the instance differs from the instance status returned by DescribeInstanceStatus, use ReportInstanceStatus to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks. Success means AWS accepted the request. */
export const makeReportInstanceStatus = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(reportInstanceStatusOperation()),
  );

/** Creates a Spot Fleet request. */
export const makeRequestSpotFleet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(requestSpotFleetOperation()),
  );

/** Creates a Spot Instance request. */
export const makeRequestSpotInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(requestSpotInstancesOperation()),
  );

/** Resets the attribute of the specified IP address. For requirements, see Using reverse DNS for email applications. */
export const makeResetAddressAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetAddressAttributeOperation()),
  );

/** Resets the default KMS key for EBS encryption for your account in this Region to the Amazon Web Services managed KMS key for EBS. */
export const makeResetEbsDefaultKmsKeyId = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetEbsDefaultKmsKeyIdOperation()),
  );

/** Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute. */
export const makeResetFpgaImageAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetFpgaImageAttributeOperation()),
  );

/** Resets an attribute of an AMI to its default value. Success means AWS accepted the request. */
export const makeResetImageAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetImageAttributeOperation()),
  );

/** Resets an attribute of an instance to its default value. To reset the kernel or ramdisk, the instance must be in a stopped state. To reset the sourceDestCheck, the instance can be either running or stopped. Success means AWS accepted the request. */
export const makeResetInstanceAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetInstanceAttributeOperation()),
  );

/** Resets a network interface attribute. You can specify only one attribute at a time. Success means AWS accepted the request. */
export const makeResetNetworkInterfaceAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetNetworkInterfaceAttributeOperation()),
  );

/** Resets permission settings for the specified snapshot. Success means AWS accepted the request. */
export const makeResetSnapshotAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetSnapshotAttributeOperation()),
  );

/** This action is deprecated. */
export const makeRestoreAddressToClassic = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreAddressToClassicOperation()),
  );

/** Restores an AMI from the Recycle Bin. For more information, see Recover deleted Amazon EBS snapshots and EBS-back AMIs with Recycle Bin in the Amazon EC2 User Guide. */
export const makeRestoreImageFromRecycleBin = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreImageFromRecycleBinOperation()),
  );

/** Restores the entries from a previous version of a managed prefix list to a new version of the prefix list. */
export const makeRestoreManagedPrefixListVersion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreManagedPrefixListVersionOperation()),
  );

/** Restores a snapshot from the Recycle Bin. For more information, see Restore snapshots from the Recycle Bin in the Amazon EBS User Guide. */
export const makeRestoreSnapshotFromRecycleBin = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreSnapshotFromRecycleBinOperation()),
  );

/** Restores an archived Amazon EBS snapshot for use temporarily or permanently, or modifies the restore period or restore type for a snapshot that was previously temporarily restored. */
export const makeRestoreSnapshotTier = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreSnapshotTierOperation()),
  );

/** Restores a volume from the Recycle Bin. For more information, see Restore volumes from the Recycle Bin in the Amazon EBS User Guide. */
export const makeRestoreVolumeFromRecycleBin = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreVolumeFromRecycleBinOperation()),
  );

/** Removes an ingress authorization rule from a Client VPN endpoint. */
export const makeRevokeClientVpnIngress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(revokeClientVpnIngressOperation()),
  );

/** Removes the specified outbound (egress) rules from the specified security group. */
export const makeRevokeSecurityGroupEgress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(revokeSecurityGroupEgressOperation()),
  );

/** Removes the specified inbound (ingress) rules from a security group. */
export const makeRevokeSecurityGroupIngress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(revokeSecurityGroupIngressOperation()),
  );

/** Launches the specified number of instances using an AMI for which you have permissions. */
export const makeRunInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(runInstancesOperation()),
  );

/** Launches the specified Scheduled Instances. */
export const makeRunScheduledInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(runScheduledInstancesOperation()),
  );

/** Searches for routes in the specified local gateway route table. This call returns one page. Use searchLocalGatewayRoutesPages to read subsequent pages. */
export const makeSearchLocalGatewayRoutes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(searchLocalGatewayRoutesOperation()),
  );

/** Searches one or more transit gateway multicast groups and returns the group membership information. This call returns one page. Use searchTransitGatewayMulticastGroupsPages to read subsequent pages. */
export const makeSearchTransitGatewayMulticastGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      searchTransitGatewayMulticastGroupsOperation(),
    ),
  );

/** Searches for routes in the specified transit gateway route table. This call returns one page. Use searchTransitGatewayRoutesPages to read subsequent pages. */
export const makeSearchTransitGatewayRoutes = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(searchTransitGatewayRoutesOperation()),
  );

/** Sends a diagnostic interrupt to the specified Amazon EC2 instance to trigger a kernel panic (on Linux instances), or a blue screen/stop error (on Windows instances). For instances based on Intel and AMD processors, the interrupt is received as a non-maskable interrupt (NMI). Success means AWS accepted the request. */
export const makeSendDiagnosticInterrupt = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(sendDiagnosticInterruptOperation()),
  );

/** Generates an account status report. The report is generated asynchronously, and can take several hours to complete. */
export const makeStartDeclarativePoliciesReport = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(startDeclarativePoliciesReportOperation()),
  );

/** Starts an Amazon EBS-backed instance that you've previously stopped. */
export const makeStartInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(startInstancesOperation()),
  );

/** Starts analyzing the specified Network Access Scope. */
export const makeStartNetworkInsightsAccessScopeAnalysis = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      startNetworkInsightsAccessScopeAnalysisOperation(),
    ),
  );

/** Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path. */
export const makeStartNetworkInsightsAnalysis = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(startNetworkInsightsAnalysisOperation()),
  );

/** Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service. */
export const makeStartVpcEndpointServicePrivateDnsVerification = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      startVpcEndpointServicePrivateDnsVerificationOperation(),
    ),
  );

/** Stops an Amazon EBS-backed instance. You can restart your instance at any time using the StartInstances API. For more information, see Stop and start Amazon EC2 instances in the Amazon EC2 User Guide. */
export const makeStopInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(stopInstancesOperation()),
  );

/** Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user. */
export const makeTerminateClientVpnConnections = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(terminateClientVpnConnectionsOperation()),
  );

/** Terminates (deletes) the specified instances. This operation is idempotent; if you terminate an instance more than once, each call succeeds. */
export const makeTerminateInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(terminateInstancesOperation()),
  );

/** Unassigns the specified IPv6 addresses or Prefix Delegation prefixes from a network interface. */
export const makeUnassignIpv6Addresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unassignIpv6AddressesOperation()),
  );

/** Unassigns the specified secondary private IP addresses or IPv4 Prefix Delegation prefixes from a network interface. Success means AWS accepted the request. */
export const makeUnassignPrivateIpAddresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unassignPrivateIpAddressesOperation()),
  );

/** Unassigns secondary private IPv4 addresses from a private NAT gateway. You cannot unassign your primary private IP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
export const makeUnassignPrivateNatGatewayAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unassignPrivateNatGatewayAddressOperation()),
  );

/** Unlocks a snapshot that is locked in governance mode or that is locked in compliance mode but still in the cooling-off period. You can't unlock a snapshot that is locked in compliance mode after the cooling-off period has expired. */
export const makeUnlockSnapshot = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unlockSnapshotOperation()),
  );

/** Disables detailed monitoring for a running instance. For more information, see Monitoring your instances and volumes in the Amazon EC2 User Guide. */
export const makeUnmonitorInstances = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unmonitorInstancesOperation()),
  );

/** Activates or deactivates tag keys for monitoring by EC2 Capacity Manager. Activated tag keys are included as dimensions in capacity metric data, enabling you to group and filter metrics by tag values. */
export const makeUpdateCapacityManagerMonitoredTagKeys = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateCapacityManagerMonitoredTagKeysOperation(),
    ),
  );

/** Updates the Organizations access setting for EC2 Capacity Manager. This controls whether Capacity Manager can aggregate data from all accounts in your Amazon Web Services Organization or only from the current account. */
export const makeUpdateCapacityManagerOrganizationsAccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateCapacityManagerOrganizationsAccessOperation(),
    ),
  );

/** Modifies the number of instances allocated to an interruptible reservation, allowing you to add more capacity or reclaim capacity to your source Capacity Reservation. */
export const makeUpdateInterruptibleCapacityReservationAllocation = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateInterruptibleCapacityReservationAllocationOperation(),
    ),
  );

/** Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request. */
export const makeUpdateSecurityGroupRuleDescriptionsEgress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateSecurityGroupRuleDescriptionsEgressOperation(),
    ),
  );

/** Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request. */
export const makeUpdateSecurityGroupRuleDescriptionsIngress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateSecurityGroupRuleDescriptionsIngressOperation(),
    ),
  );

/** Validates whether the specified security groups can be associated with a single network interface. The operation checks Amazon Virtual Private Cloud (Amazon VPC) quotas. It checks inbound or outbound rules per security group and security groups per network interface. Only authorized Amazon Web Services services can call this operation. */
export const makeValidateSecurityGroupQuotasForInterface = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      validateSecurityGroupQuotasForInterfaceOperation(),
    ),
  );

/** Stops advertising an address range that is provisioned as an address pool. */
export const makeWithdrawByoipCidr = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(withdrawByoipCidrOperation()),
  );

const bindEC2Operations = (aws: FxEffect.Success<typeof AwsClient>) => {
  const bindOperation = aws.bindOperation(ec2Service);
  const bindOperationPages = aws.bindOperationPages(ec2Service);
  return { bindOperation, bindOperationPages };
};

const bindEC2ClientGroup1 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
    /** Accepts an Elastic IP address transfer. For more information, see Accept a transferred Elastic IP address in the Amazon VPC User Guide. */
    acceptAddressTransfer: bindOperation(acceptAddressTransferOperation()),
    /** Accepts a request to assign billing of the available capacity of a shared Capacity Reservation to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
    acceptCapacityReservationBillingOwnership: bindOperation(
      acceptCapacityReservationBillingOwnershipOperation(),
    ),
    /** Accepts the Convertible Reserved Instance exchange quote described in the GetReservedInstancesExchangeQuote call. */
    acceptReservedInstancesExchangeQuote: bindOperation(
      acceptReservedInstancesExchangeQuoteOperation(),
    ),
    /** Accepts a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway owner must accept the attachment request before the Client VPN endpoint can route traffic through the Transit Gateway. */
    acceptTransitGatewayClientVpnAttachment: bindOperation(
      acceptTransitGatewayClientVpnAttachmentOperation(),
    ),
    /** Accepts a request to associate subnets with a transit gateway multicast domain. */
    acceptTransitGatewayMulticastDomainAssociations: bindOperation(
      acceptTransitGatewayMulticastDomainAssociationsOperation(),
    ),
    /** Accepts a transit gateway peering attachment request. The peering attachment must be in the pendingAcceptance state. */
    acceptTransitGatewayPeeringAttachment: bindOperation(
      acceptTransitGatewayPeeringAttachmentOperation(),
    ),
    /** Accepts a request to attach a VPC to a transit gateway. */
    acceptTransitGatewayVpcAttachment: bindOperation(
      acceptTransitGatewayVpcAttachmentOperation(),
    ),
    /** Accepts connection requests to your VPC endpoint service. */
    acceptVpcEndpointConnections: bindOperation(
      acceptVpcEndpointConnectionsOperation(),
    ),
    /** Accept a VPC peering connection request. To accept a request, the VPC peering connection must be in the pending-acceptance state, and you must be the owner of the peer VPC. Use DescribeVpcPeeringConnections to view your outstanding VPC peering connection requests. */
    acceptVpcPeeringConnection: bindOperation(
      acceptVpcPeeringConnectionOperation(),
    ),
    /** Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). */
    advertiseByoipCidr: bindOperation(advertiseByoipCidrOperation()),
    /** Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account. */
    allocateAddress: bindOperation(allocateAddressOperation()),
    /** Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate. */
    allocateHosts: bindOperation(allocateHostsOperation()),
    /** Allocate a CIDR from an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. */
    allocateIpamPoolCidr: bindOperation(allocateIpamPoolCidrOperation()),
    /** Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups. */
    applySecurityGroupsToClientVpnTargetNetwork: bindOperation(
      applySecurityGroupsToClientVpnTargetNetworkOperation(),
    ),
    /** Assigns the specified IPv6 addresses to the specified network interface. You can specify specific IPv6 addresses, or you can specify the number of IPv6 addresses to be automatically assigned from the subnet's IPv6 CIDR block range. You can assign as many IPv6 addresses to a network interface as you can assign private IPv4 addresses, and the limit varies by instance type. */
    assignIpv6Addresses: bindOperation(assignIpv6AddressesOperation()),
    /** Assigns the specified secondary private IP addresses to the specified network interface. */
    assignPrivateIpAddresses: bindOperation(
      assignPrivateIpAddressesOperation(),
    ),
    /** Assigns private IPv4 addresses to a private NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
    assignPrivateNatGatewayAddress: bindOperation(
      assignPrivateNatGatewayAddressOperation(),
    ),
    /** Associates an Elastic IP address, or carrier IP address (for instances that are in subnets in Wavelength Zones) with an instance or a network interface. Before you can use an Elastic IP address, you must allocate it to your account. */
    associateAddress: bindOperation(associateAddressOperation()),
    /** Associates an application status check with instances or tags. Once you create an association, health monitoring automatically begins for the specified instances or for instances that match the specified tags. The following rules apply: */
    associateApplicationStatusCheck: bindOperation(
      associateApplicationStatusCheckOperation(),
    ),
    /** Initiates a request to assign billing of the unused capacity of a shared Capacity Reservation to a consumer account that is consolidated under the same Amazon Web Services organizations payer account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
    associateCapacityReservationBillingOwner: bindOperation(
      associateCapacityReservationBillingOwnerOperation(),
    ),
    /** Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy. */
    associateClientVpnTargetNetwork: bindOperation(
      associateClientVpnTargetNetworkOperation(),
    ),
    /** Associates a set of DHCP options (that you've previously created) with the specified VPC, or associates no DHCP options with the VPC. Success means AWS accepted the request. */
    associateDhcpOptions: bindOperation(associateDhcpOptionsOperation()),
    /** Associates an Identity and Access Management (IAM) role with an Certificate Manager (ACM) certificate. This enables the certificate to be used by the ACM for Nitro Enclaves application inside an enclave. For more information, see Certificate Manager for Nitro Enclaves in the Amazon Web Services Nitro Enclaves User Guide. */
    associateEnclaveCertificateIamRole: bindOperation(
      associateEnclaveCertificateIamRoleOperation(),
    ),
    /** Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance. */
    associateIamInstanceProfile: bindOperation(
      associateIamInstanceProfileOperation(),
    ),
    /** Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window. */
    associateInstanceEventWindow: bindOperation(
      associateInstanceEventWindowOperation(),
    ),
    /** Associates your Autonomous System Number (ASN) with a BYOIP CIDR that you own in the same Amazon Web Services Region. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
    associateIpamByoasn: bindOperation(associateIpamByoasnOperation()),
    /** Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
    associateIpamResourceDiscovery: bindOperation(
      associateIpamResourceDiscoveryOperation(),
    ),
    /** Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
    associateNatGatewayAddress: bindOperation(
      associateNatGatewayAddressOperation(),
    ),
    /** Associates a route server with a VPC to enable dynamic route updates. */
    associateRouteServer: bindOperation(associateRouteServerOperation()),
    /** Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets. */
    associateRouteTable: bindOperation(associateRouteTableOperation()),
    /** Associates a security group with another VPC in the same Region. This enables you to use the same security group with network interfaces and instances in the specified VPC. */
    associateSecurityGroupVpc: bindOperation(
      associateSecurityGroupVpcOperation(),
    ),
    /** Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. */
    associateSubnetCidrBlock: bindOperation(
      associateSubnetCidrBlockOperation(),
    ),
    /** Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain. */
    associateTransitGatewayMulticastDomain: bindOperation(
      associateTransitGatewayMulticastDomainOperation(),
    ),
    /** Associates the specified transit gateway attachment with a transit gateway policy table. */
    associateTransitGatewayPolicyTable: bindOperation(
      associateTransitGatewayPolicyTableOperation(),
    ),
    /** Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment. */
    associateTransitGatewayRouteTable: bindOperation(
      associateTransitGatewayRouteTableOperation(),
    ),
    /** Associates a branch network interface with a trunk network interface. */
    associateTrunkInterface: bindOperation(associateTrunkInterfaceOperation()),
    /** Associates a CIDR block with your VPC. You can associate a secondary IPv4 CIDR block, an Amazon-provided IPv6 CIDR block, or an IPv6 CIDR block from an IPv6 address pool that you provisioned through bring your own IP addresses (BYOIP). */
    associateVpcCidrBlock: bindOperation(associateVpcCidrBlockOperation()),
    /** This action is deprecated. */
    attachClassicLinkVpc: bindOperation(attachClassicLinkVpcOperation()),
    /** Attaches a watermark to a non-public AMI. The watermark is a structured identifier that automatically propagates to all derivative images created through CreateImage, and CopyImage. */
    attachImageWatermark: bindOperation(attachImageWatermarkOperation()),
    /** Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information, see Internet gateways in the Amazon VPC User Guide. Success means AWS accepted the request. */
    attachInternetGateway: bindOperation(attachInternetGatewayOperation()),
    /** Attaches a network interface to an instance. */
    attachNetworkInterface: bindOperation(attachNetworkInterfaceOperation()),
    /** Attaches the specified Amazon Web Services Verified Access trust provider to the specified Amazon Web Services Verified Access instance. */
    attachVerifiedAccessTrustProvider: bindOperation(
      attachVerifiedAccessTrustProviderOperation(),
    ),
    /** Attaches an Amazon EBS volume to a running or stopped instance, and exposes it to the instance with the specified device name. */
    attachVolume: bindOperation(attachVolumeOperation()),
    /** Attaches an available virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time. */
    attachVpnGateway: bindOperation(attachVpnGatewayOperation()),
    /** Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks. */
    authorizeClientVpnIngress: bindOperation(
      authorizeClientVpnIngressOperation(),
    ),
    /** Adds the specified outbound (egress) rules to a security group. */
    authorizeSecurityGroupEgress: bindOperation(
      authorizeSecurityGroupEgressOperation(),
    ),
    /** Adds the specified inbound (ingress) rules to a security group. */
    authorizeSecurityGroupIngress: bindOperation(
      authorizeSecurityGroupIngressOperation(),
    ),
    /** Modifies multiple routing policy registrations in a single operation. You can create, update, or delete Route Origin Authorizations (ROAs) in batch. */
    batchModifyIpamRoutingPolicyRegistrations: bindOperation(
      batchModifyIpamRoutingPolicyRegistrationsOperation(),
    ),
    /** Bundles an Amazon instance store-backed Windows instance. */
    bundleInstance: bindOperation(bundleInstanceOperation()),
    /** Cancels a bundling operation for an instance store-backed Windows instance. */
    cancelBundleTask: bindOperation(cancelBundleTaskOperation()),
    /** Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to cancelled. */
    cancelCapacityReservation: bindOperation(
      cancelCapacityReservationOperation(),
    ),
    /** Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens: */
    cancelCapacityReservationFleets: bindOperation(
      cancelCapacityReservationFleetsOperation(),
    ),
    /** Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception. Success means AWS accepted the request. */
    cancelConversionTask: bindOperation(cancelConversionTaskOperation()),
    /** Cancels the generation of an account status report. */
    cancelDeclarativePoliciesReport: bindOperation(
      cancelDeclarativePoliciesReportOperation(),
    ),
    /** Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error. Success means AWS accepted the request. */
    cancelExportTask: bindOperation(cancelExportTaskOperation()),
    /** Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see Cancel having an AMI shared with your Amazon Web Services account in the Amazon EC2 User Guide. */
    cancelImageLaunchPermission: bindOperation(
      cancelImageLaunchPermissionOperation(),
    ),
    /** Cancels an in-process import virtual machine or import snapshot task. */
    cancelImportTask: bindOperation(cancelImportTaskOperation()),
    /** Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace. */
    cancelReservedInstancesListing: bindOperation(
      cancelReservedInstancesListingOperation(),
    ),
    /** Cancels the specified Spot Fleet requests. */
    cancelSpotFleetRequests: bindOperation(cancelSpotFleetRequestsOperation()),
    /** Cancels one or more Spot Instance requests. */
    cancelSpotInstanceRequests: bindOperation(
      cancelSpotInstanceRequestsOperation(),
    ),
    /** Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support. */
    confirmProductInstance: bindOperation(confirmProductInstanceOperation()),
    /** Copies the specified Amazon FPGA Image (AFI) to the current Region. */
    copyFpgaImage: bindOperation(copyFpgaImageOperation()),
    /** Initiates an AMI copy operation. You must specify the source AMI ID and both the source and destination locations. The copy operation must be initiated in the destination Region. */
    copyImage: bindOperation(copyImageOperation()),
    /** Creates an exact copy of an Amazon EBS snapshot. */
    copySnapshot: bindOperation(copySnapshotOperation()),
  };
};

const bindEC2ClientGroup2 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
    /** Creates a crash-consistent, point-in-time copy of an existing Amazon EBS volume within the same Availability Zone. The volume copy can be attached to an Amazon EC2 instance once it reaches the available state. For more information, see Copy an Amazon EBS volume. */
    copyVolumes: bindOperation(copyVolumesOperation()),
    /** Creates an application status check for monitoring the health of applications running on your instances. You can configure the protocol, port, path, and thresholds for the health check. The following rules apply: */
    createApplicationStatusCheck: bindOperation(
      createApplicationStatusCheckOperation(),
    ),
    /** Creates a new data export configuration for EC2 Capacity Manager. This allows you to automatically export capacity usage data to an S3 bucket on a scheduled basis. The exported data includes metrics for On-Demand, Spot, and Capacity Reservations usage across your organization. */
    createCapacityManagerDataExport: bindOperation(
      createCapacityManagerDataExportOperation(),
    ),
    /** Creates a new Capacity Reservation with the specified attributes. Capacity Reservations enable you to reserve capacity for your Amazon EC2 instances in a specific Availability Zone for any duration. */
    createCapacityReservation: bindOperation(
      createCapacityReservationOperation(),
    ),
    /** Create a new Capacity Reservation by splitting the capacity of the source Capacity Reservation. The new Capacity Reservation will have the same attributes as the source Capacity Reservation except for tags. The source Capacity Reservation must be active and owned by your Amazon Web Services account. */
    createCapacityReservationBySplitting: bindOperation(
      createCapacityReservationBySplittingOperation(),
    ),
    /** Generates a cancellation quote for a future-dated Capacity Reservation that is within its commitment duration. The quote includes the cancellation terms and a quote ID that you can pass to the CancelCapacityReservation action. Cancellation quotes are valid for 24 hours. */
    createCapacityReservationCancellationQuote: bindOperation(
      createCapacityReservationCancellationQuoteOperation(),
    ),
    /** Generates a quote for changing the start date of a future-dated Capacity Reservation that has not yet been delivered. The quote includes the new start date, the resulting commitment end date, and a quote ID. Pass the quote ID to ModifyCapacityReservation to apply the change. */
    createCapacityReservationDateChangeQuote: bindOperation(
      createCapacityReservationDateChangeQuoteOperation(),
    ),
    /** Creates a Capacity Reservation Fleet. For more information, see Create a Capacity Reservation Fleet in the Amazon EC2 User Guide. */
    createCapacityReservationFleet: bindOperation(
      createCapacityReservationFleetOperation(),
    ),
    /** Creates a carrier gateway. For more information about carrier gateways, see Carrier gateways in the Amazon Web Services Wavelength Developer Guide. */
    createCarrierGateway: bindOperation(createCarrierGatewayOperation()),
    /** Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated. */
    createClientVpnEndpoint: bindOperation(createClientVpnEndpointOperation()),
    /** Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks. */
    createClientVpnRoute: bindOperation(createClientVpnRouteOperation()),
    /** Creates a range of customer-owned IP addresses. */
    createCoipCidr: bindOperation(createCoipCidrOperation()),
    /** Creates a pool of customer-owned IP (CoIP) addresses. */
    createCoipPool: bindOperation(createCoipPoolOperation()),
    /** Provides information to Amazon Web Services about your customer gateway device. The customer gateway device is the appliance at your end of the VPN connection. You must provide the IP address of the customer gateway device’s external interface. The IP address must be static and can be behind a device performing network address translation (NAT). */
    createCustomerGateway: bindOperation(createCustomerGatewayOperation()),
    /** Creates a default subnet with a size /20 IPv4 CIDR block in the specified Availability Zone in your default VPC. You can have only one default subnet per Availability Zone. For more information, see Create a default subnet in the Amazon VPC User Guide. */
    createDefaultSubnet: bindOperation(createDefaultSubnetOperation()),
    /** Creates a default VPC with a size /16 IPv4 CIDR block and a default subnet in each Availability Zone. For more information about the components of a default VPC, see Default VPCs in the Amazon VPC User Guide. You cannot specify the components of the default VPC yourself. */
    createDefaultVpc: bindOperation(createDefaultVpcOperation()),
    /** Delegates ownership of the Amazon EBS root volume for an Apple silicon Mac instance to an administrative user. */
    createDelegateMacVolumeOwnershipTask: bindOperation(
      createDelegateMacVolumeOwnershipTaskOperation(),
    ),
    /** Creates a custom set of DHCP options. After you create a DHCP option set, you associate it with a VPC. After you associate a DHCP option set with a VPC, all existing and newly launched instances in the VPC use this set of DHCP options. */
    createDhcpOptions: bindOperation(createDhcpOptionsOperation()),
    /** [IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance. */
    createEgressOnlyInternetGateway: bindOperation(
      createEgressOnlyInternetGatewayOperation(),
    ),
    /** Creates an EC2 Fleet that contains the configuration information for On-Demand Instances and Spot Instances. Instances are launched immediately if there is available capacity. */
    createFleet: bindOperation(createFleetOperation()),
    /** Creates one or more flow logs to capture information about IP traffic for a specific network interface, subnet, or VPC. */
    createFlowLogs: bindOperation(createFlowLogsOperation()),
    /** Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP). */
    createFpgaImage: bindOperation(createFpgaImageOperation()),
    /** Creates an Amazon EBS-backed AMI from an Amazon EBS-backed instance that is either running or stopped. */
    createImage: bindOperation(createImageOperation()),
    /** Creates a report that shows how your image is used across other Amazon Web Services accounts. The report provides visibility into which accounts are using the specified image, and how many resources (EC2 instances or launch templates) are referencing it. */
    createImageUsageReport: bindOperation(createImageUsageReportOperation()),
    /** Creates an EC2 Instance Connect Endpoint. */
    createInstanceConnectEndpoint: bindOperation(
      createInstanceConnectEndpointOperation(),
    ),
    /** Creates an event window in which scheduled events for the associated Amazon EC2 instances can run. */
    createInstanceEventWindow: bindOperation(
      createInstanceEventWindowOperation(),
    ),
    /** Exports a running or stopped instance to an Amazon S3 bucket. */
    createInstanceExportTask: bindOperation(
      createInstanceExportTaskOperation(),
    ),
    /** Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using AttachInternetGateway. */
    createInternetGateway: bindOperation(createInternetGatewayOperation()),
    /** Creates an interruptible Capacity Reservation by specifying the number of unused instances you want to allocate from your source reservation. This helps you make unused capacity available for other workloads within your account while maintaining control to reclaim it. */
    createInterruptibleCapacityReservationAllocation: bindOperation(
      createInterruptibleCapacityReservationAllocationOperation(),
    ),
    /** Create an IPAM. Amazon VPC IP Address Manager (IPAM) is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization. */
    createIpam: bindOperation(createIpamOperation()),
    /** Create a verification token. */
    createIpamExternalResourceVerificationToken: bindOperation(
      createIpamExternalResourceVerificationTokenOperation(),
    ),
    /** Creates an association between an IPAM and a Regional Internet Registry (RIR) for Resource Public Key Infrastructure (RPKI) management. You can use this association to create Route Origin Authorizations (ROAs) for IP address prefixes registered with the internet registry. Your IPAM must be in the Advanced tier to use this feature. */
    createIpamInternetRegistryAssociation: bindOperation(
      createIpamInternetRegistryAssociationOperation(),
    ),
    /** Creates an IPAM policy. */
    createIpamPolicy: bindOperation(createIpamPolicyOperation()),
    /** Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each. */
    createIpamPool: bindOperation(createIpamPoolOperation()),
    /** Creates an IPAM prefix list resolver. */
    createIpamPrefixListResolver: bindOperation(
      createIpamPrefixListResolverOperation(),
    ),
    /** Creates an IPAM prefix list resolver target. */
    createIpamPrefixListResolverTarget: bindOperation(
      createIpamPrefixListResolverTargetOperation(),
    ),
    /** Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
    createIpamResourceDiscovery: bindOperation(
      createIpamResourceDiscoveryOperation(),
    ),
    /** Creates a routing policy registration and publishes Route Origin Authorizations (ROAs) to the RPKI for the specified CIDR prefix and ASNs. */
    createIpamRoutingPolicyRegistration: bindOperation(
      createIpamRoutingPolicyRegistrationOperation(),
    ),
    /** Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict. */
    createIpamScope: bindOperation(createIpamScopeOperation()),
    /** Creates an ED25519 or 2048-bit RSA key pair with the specified name and in the specified format. Amazon EC2 stores the public key and displays the private key for you to save to a file. The private key is returned as an unencrypted PEM encoded PKCS#1 private key or an unencrypted PPK formatted private key for use with PuTTY. If a key with the specified name already exists, Amazon EC2 returns an error. */
    createKeyPair: bindOperation(createKeyPairOperation()),
    /** Creates a launch template. */
    createLaunchTemplate: bindOperation(createLaunchTemplateOperation()),
    /** Creates a new version of a launch template. You must specify an existing launch template, either by name or ID. You can determine whether the new version inherits parameters from a source version, and add or overwrite parameters as needed. */
    createLaunchTemplateVersion: bindOperation(
      createLaunchTemplateVersionOperation(),
    ),
    /** Creates a static route for the specified local gateway route table. You must specify one of the following targets: */
    createLocalGatewayRoute: bindOperation(createLocalGatewayRouteOperation()),
    /** Creates a local gateway route table. */
    createLocalGatewayRouteTable: bindOperation(
      createLocalGatewayRouteTableOperation(),
    ),
    /** Creates a local gateway route table virtual interface group association. */
    createLocalGatewayRouteTableVirtualInterfaceGroupAssociation: bindOperation(
      createLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation(),
    ),
    /** Associates the specified VPC with the specified local gateway route table. */
    createLocalGatewayRouteTableVpcAssociation: bindOperation(
      createLocalGatewayRouteTableVpcAssociationOperation(),
    ),
    /** Create a virtual interface for a local gateway. */
    createLocalGatewayVirtualInterface: bindOperation(
      createLocalGatewayVirtualInterfaceOperation(),
    ),
    /** Create a local gateway virtual interface group. */
    createLocalGatewayVirtualInterfaceGroup: bindOperation(
      createLocalGatewayVirtualInterfaceGroupOperation(),
    ),
    /** Creates a System Integrity Protection (SIP) modification task to configure the SIP settings for an x86 Mac instance or Apple silicon Mac instance. For more information, see Configure SIP for Amazon EC2 instances in the Amazon EC2 User Guide. */
    createMacSystemIntegrityProtectionModificationTask: bindOperation(
      createMacSystemIntegrityProtectionModificationTaskOperation(),
    ),
    /** Creates a managed prefix list. You can specify entries for the prefix list. Each entry consists of a CIDR block and an optional description. */
    createManagedPrefixList: bindOperation(createManagedPrefixListOperation()),
    /** Creates a NAT gateway in the specified subnet. This action creates a network interface in the specified subnet with a private IP address from the IP address range of the subnet. You can create either a public NAT gateway or a private NAT gateway. */
    createNatGateway: bindOperation(createNatGatewayOperation()),
    /** Creates a network ACL in a VPC. Network ACLs provide an optional layer of security (in addition to security groups) for the instances in your VPC. */
    createNetworkAcl: bindOperation(createNetworkAclOperation()),
    /** Creates an entry (a rule) in a network ACL with the specified rule number. Each network ACL has a set of numbered ingress rules and a separate set of numbered egress rules. When determining whether a packet should be allowed in or out of a subnet associated with the ACL, we process the entries in the ACL according to the rule numbers, in ascending order. Each network ACL has a set of ingress rules and a separate set of egress rules. Success means AWS accepted the request. */
    createNetworkAclEntry: bindOperation(createNetworkAclEntryOperation()),
    /** Creates a Network Access Scope. */
    createNetworkInsightsAccessScope: bindOperation(
      createNetworkInsightsAccessScopeOperation(),
    ),
    /** Creates a path to analyze for reachability. */
    createNetworkInsightsPath: bindOperation(
      createNetworkInsightsPathOperation(),
    ),
    /** Creates a network interface in the specified subnet. */
    createNetworkInterface: bindOperation(createNetworkInterfaceOperation()),
    /** Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account. */
    createNetworkInterfacePermission: bindOperation(
      createNetworkInterfacePermissionOperation(),
    ),
    /** Creates a placement group in which to launch instances. The strategy of the placement group determines how the instances are organized within the group. */
    createPlacementGroup: bindOperation(createPlacementGroupOperation()),
    /** Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status of pool creation, use DescribePublicIpv4Pools. */
    createPublicIpv4Pool: bindOperation(createPublicIpv4PoolOperation()),
    /** Replaces the EBS-backed root volume for a running instance with a new volume that is restored to the original root volume's launch state, that is restored to a specific snapshot taken from the original root volume, that is restored from an AMI that has the same key characteristics as that of the instance, or that is replaced by a specified volume. */
    createReplaceRootVolumeTask: bindOperation(
      createReplaceRootVolumeTaskOperation(),
    ),
    /** Creates a listing for Amazon EC2 Standard Reserved Instances to be sold in the Reserved Instance Marketplace. You can submit one Standard Reserved Instance listing at a time. To get a list of your Standard Reserved Instances, you can use the DescribeReservedInstances operation. */
    createReservedInstancesListing: bindOperation(
      createReservedInstancesListingOperation(),
    ),
    /** Starts a task that restores an AMI from an Amazon S3 object that was previously created by using CreateStoreImageTask. */
    createRestoreImageTask: bindOperation(createRestoreImageTaskOperation()),
    /** Creates a route in a route table within a VPC. */
    createRoute: bindOperation(createRouteOperation()),
    /** Creates a new route server to manage dynamic routing in a VPC. */
    createRouteServer: bindOperation(createRouteServerOperation()),
  };
};

const bindEC2ClientGroup3 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
    /** Creates a new endpoint for a route server in a specified subnet. */
    createRouteServerEndpoint: bindOperation(
      createRouteServerEndpointOperation(),
    ),
    /** Creates a new BGP peer for a specified route server endpoint. */
    createRouteServerPeer: bindOperation(createRouteServerPeerOperation()),
    /** Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet. */
    createRouteTable: bindOperation(createRouteTableOperation()),
    /** Creates a secondary network. */
    createSecondaryNetwork: bindOperation(createSecondaryNetworkOperation()),
    /** Creates a secondary subnet in a secondary network. */
    createSecondarySubnet: bindOperation(createSecondarySubnetOperation()),
    /** Creates a security group. */
    createSecurityGroup: bindOperation(createSecurityGroupOperation()),
    /** Creates a snapshot of an EBS volume and stores it in Amazon S3. You can use snapshots for backups, to make copies of EBS volumes, and to save data before shutting down an instance. */
    createSnapshot: bindOperation(createSnapshotOperation()),
    /** Creates crash-consistent snapshots of multiple EBS volumes attached to an Amazon EC2 instance. Volumes are chosen by specifying an instance. Each volume attached to the specified instance will produce one snapshot that is crash-consistent across the instance. You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set. */
    createSnapshots: bindOperation(createSnapshotsOperation()),
    /** Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see Spot Instance data feed in the Amazon EC2 User Guide. */
    createSpotDatafeedSubscription: bindOperation(
      createSpotDatafeedSubscriptionOperation(),
    ),
    /** Stores an AMI as a single object in an Amazon S3 bucket. */
    createStoreImageTask: bindOperation(createStoreImageTaskOperation()),
    /** Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify both an IPv4 CIDR block and an IPv6 CIDR block. */
    createSubnet: bindOperation(createSubnetOperation()),
    /** Creates a subnet CIDR reservation. For more information, see Subnet CIDR reservations in the Amazon VPC User Guide and Manage prefixes for your network interfaces in the Amazon EC2 User Guide. */
    createSubnetCidrReservation: bindOperation(
      createSubnetCidrReservationOperation(),
    ),
    /** Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation()),
    /** Creates a Traffic Mirror filter. */
    createTrafficMirrorFilter: bindOperation(
      createTrafficMirrorFilterOperation(),
    ),
    /** Creates a Traffic Mirror filter rule. */
    createTrafficMirrorFilterRule: bindOperation(
      createTrafficMirrorFilterRuleOperation(),
    ),
    /** Creates a Traffic Mirror session. */
    createTrafficMirrorSession: bindOperation(
      createTrafficMirrorSessionOperation(),
    ),
    /** Creates a target for your Traffic Mirror session. */
    createTrafficMirrorTarget: bindOperation(
      createTrafficMirrorTargetOperation(),
    ),
    /** Creates a transit gateway. */
    createTransitGateway: bindOperation(createTransitGatewayOperation()),
    /** Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance. */
    createTransitGatewayConnect: bindOperation(
      createTransitGatewayConnectOperation(),
    ),
    /** Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance. */
    createTransitGatewayConnectPeer: bindOperation(
      createTransitGatewayConnectPeerOperation(),
    ),
    /** Creates a metering policy for a transit gateway to track and measure network traffic. */
    createTransitGatewayMeteringPolicy: bindOperation(
      createTransitGatewayMeteringPolicyOperation(),
    ),
    /** Creates an entry in a transit gateway metering policy to define traffic measurement rules. */
    createTransitGatewayMeteringPolicyEntry: bindOperation(
      createTransitGatewayMeteringPolicyEntryOperation(),
    ),
    /** Creates a multicast domain using the specified transit gateway. */
    createTransitGatewayMulticastDomain: bindOperation(
      createTransitGatewayMulticastDomainOperation(),
    ),
    /** Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account. */
    createTransitGatewayPeeringAttachment: bindOperation(
      createTransitGatewayPeeringAttachmentOperation(),
    ),
    /** Creates a transit gateway policy table. */
    createTransitGatewayPolicyTable: bindOperation(
      createTransitGatewayPolicyTableOperation(),
    ),
    /** Creates an entry in a transit gateway policy table to route matching traffic to a specified route table. */
    createTransitGatewayPolicyTableEntry: bindOperation(
      createTransitGatewayPolicyTableEntryOperation(),
    ),
    /** Creates a reference (route) to a prefix list in a specified transit gateway route table. */
    createTransitGatewayPrefixListReference: bindOperation(
      createTransitGatewayPrefixListReferenceOperation(),
    ),
    /** Creates a static route for the specified transit gateway route table. */
    createTransitGatewayRoute: bindOperation(
      createTransitGatewayRouteOperation(),
    ),
    /** Creates a route table for the specified transit gateway. */
    createTransitGatewayRouteTable: bindOperation(
      createTransitGatewayRouteTableOperation(),
    ),
    /** Advertises a new transit gateway route table. */
    createTransitGatewayRouteTableAnnouncement: bindOperation(
      createTransitGatewayRouteTableAnnouncementOperation(),
    ),
    /** Attaches the specified VPC to the specified transit gateway. */
    createTransitGatewayVpcAttachment: bindOperation(
      createTransitGatewayVpcAttachmentOperation(),
    ),
    /** An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy. */
    createVerifiedAccessEndpoint: bindOperation(
      createVerifiedAccessEndpointOperation(),
    ),
    /** An Amazon Web Services Verified Access group is a collection of Amazon Web Services Verified Access endpoints who's associated applications have similar security requirements. Each instance within a Verified Access group shares an Verified Access policy. For example, you can group all Verified Access instances associated with "sales" applications together and use one common Verified Access policy. */
    createVerifiedAccessGroup: bindOperation(
      createVerifiedAccessGroupOperation(),
    ),
    /** An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met. */
    createVerifiedAccessInstance: bindOperation(
      createVerifiedAccessInstanceOperation(),
    ),
    /** A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider is evaluated by Verified Access before allowing or denying the application request. */
    createVerifiedAccessTrustProvider: bindOperation(
      createVerifiedAccessTrustProviderOperation(),
    ),
    /** Creates an EBS volume that can be attached to an instance in the same Availability Zone. */
    createVolume: bindOperation(createVolumeOperation()),
    /** Creates a VPC with the specified CIDR blocks. */
    createVpc: bindOperation(createVpcOperation()),
    /** Create a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
    createVpcBlockPublicAccessExclusion: bindOperation(
      createVpcBlockPublicAccessExclusionOperation(),
    ),
    /** Creates a VPC Encryption Control configuration for a specified VPC. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements for standards like HIPAA, FedRAMP, and PCI DSS. */
    createVpcEncryptionControl: bindOperation(
      createVpcEncryptionControlOperation(),
    ),
    /** Creates a VPC endpoint. A VPC endpoint provides a private connection between the specified VPC and the specified endpoint service. You can use an endpoint service provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the Amazon Web Services PrivateLink User Guide. */
    createVpcEndpoint: bindOperation(createVpcEndpointOperation()),
    /** Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. */
    createVpcEndpointConnectionNotification: bindOperation(
      createVpcEndpointConnectionNotificationOperation(),
    ),
    /** Creates a VPC endpoint service to which service consumers (Amazon Web Services accounts, users, and IAM roles) can connect. */
    createVpcEndpointServiceConfiguration: bindOperation(
      createVpcEndpointServiceConfigurationOperation(),
    ),
    /** Requests a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. The accepter VPC can belong to another Amazon Web Services account and can be in a different Region to the requester VPC. The requester VPC and accepter VPC cannot have overlapping CIDR blocks. */
    createVpcPeeringConnection: bindOperation(
      createVpcPeeringConnectionOperation(),
    ),
    /** Creates a VPN concentrator that aggregates multiple VPN connections to a transit gateway. */
    createVpnConcentrator: bindOperation(createVpnConcentratorOperation()),
    /** Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is ipsec.1. */
    createVpnConnection: bindOperation(createVpnConnectionOperation()),
    /** Creates a static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway. Success means AWS accepted the request. */
    createVpnConnectionRoute: bindOperation(
      createVpnConnectionRouteOperation(),
    ),
    /** Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself. */
    createVpnGateway: bindOperation(createVpnGatewayOperation()),
    /** Deletes an application status check. The following rules apply: */
    deleteApplicationStatusCheck: bindOperation(
      deleteApplicationStatusCheckOperation(),
    ),
    /** Deletes an existing Capacity Manager data export configuration. This stops future scheduled exports but does not delete previously exported files from S3. */
    deleteCapacityManagerDataExport: bindOperation(
      deleteCapacityManagerDataExportOperation(),
    ),
    /** Deletes a carrier gateway. */
    deleteCarrierGateway: bindOperation(deleteCarrierGatewayOperation()),
    /** Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint. */
    deleteClientVpnEndpoint: bindOperation(deleteClientVpnEndpointOperation()),
    /** Deletes the authorization policy for a Client VPN endpoint. */
    deleteClientVpnEndpointAuthorizationPolicy: bindOperation(
      deleteClientVpnEndpointAuthorizationPolicyOperation(),
    ),
    /** Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the CreateClientVpnRoute action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint. */
    deleteClientVpnRoute: bindOperation(deleteClientVpnRouteOperation()),
    /** Deletes a range of customer-owned IP addresses. */
    deleteCoipCidr: bindOperation(deleteCoipCidrOperation()),
    /** Deletes a pool of customer-owned IP (CoIP) addresses. */
    deleteCoipPool: bindOperation(deleteCoipPoolOperation()),
    /** Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway. Success means AWS accepted the request. */
    deleteCustomerGateway: bindOperation(deleteCustomerGatewayOperation()),
    /** Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC. Success means AWS accepted the request. */
    deleteDhcpOptions: bindOperation(deleteDhcpOptionsOperation()),
    /** Deletes an egress-only internet gateway. */
    deleteEgressOnlyInternetGateway: bindOperation(
      deleteEgressOnlyInternetGatewayOperation(),
    ),
    /** Deletes the specified EC2 Fleet request. */
    deleteFleets: bindOperation(deleteFleetsOperation()),
    /** Deletes one or more flow logs. */
    deleteFlowLogs: bindOperation(deleteFlowLogsOperation()),
    /** Deletes the specified Amazon FPGA Image (AFI). */
    deleteFpgaImage: bindOperation(deleteFpgaImageOperation()),
    /** Deletes the specified image usage report. */
    deleteImageUsageReport: bindOperation(deleteImageUsageReportOperation()),
    /** Deletes the specified EC2 Instance Connect Endpoint. */
    deleteInstanceConnectEndpoint: bindOperation(
      deleteInstanceConnectEndpointOperation(),
    ),
    /** Deletes the specified event window. */
    deleteInstanceEventWindow: bindOperation(
      deleteInstanceEventWindowOperation(),
    ),
  };
};

const bindEC2ClientGroup4 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
    /** Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it. Success means AWS accepted the request. */
    deleteInternetGateway: bindOperation(deleteInternetGatewayOperation()),
    /** Delete an IPAM. Deleting an IPAM removes all monitored data associated with the IPAM including the historical data for CIDRs. */
    deleteIpam: bindOperation(deleteIpamOperation()),
    /** Delete a verification token. */
    deleteIpamExternalResourceVerificationToken: bindOperation(
      deleteIpamExternalResourceVerificationTokenOperation(),
    ),
    /** Deletes an IPAM internet registry association. Before deleting, you must remove all routing policy registrations associated with the internet registry. */
    deleteIpamInternetRegistryAssociation: bindOperation(
      deleteIpamInternetRegistryAssociationOperation(),
    ),
    /** Deletes an IPAM policy. */
    deleteIpamPolicy: bindOperation(deleteIpamPolicyOperation()),
    /** Delete an IPAM pool. */
    deleteIpamPool: bindOperation(deleteIpamPoolOperation()),
    /** Deletes an IPAM prefix list resolver. Before deleting a resolver, you must first delete all resolver targets associated with it. */
    deleteIpamPrefixListResolver: bindOperation(
      deleteIpamPrefixListResolverOperation(),
    ),
    /** Deletes an IPAM prefix list resolver target. This removes the association between the resolver and the managed prefix list, stopping automatic CIDR synchronization. */
    deleteIpamPrefixListResolverTarget: bindOperation(
      deleteIpamPrefixListResolverTargetOperation(),
    ),
    /** Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
    deleteIpamResourceDiscovery: bindOperation(
      deleteIpamResourceDiscoveryOperation(),
    ),
    /** Deletes a routing policy registration for a specified CIDR prefix. */
    deleteIpamRoutingPolicyRegistration: bindOperation(
      deleteIpamRoutingPolicyRegistrationOperation(),
    ),
    /** Delete the scope for an IPAM. You cannot delete the default scopes. */
    deleteIpamScope: bindOperation(deleteIpamScopeOperation()),
    /** Deletes the specified key pair, by removing the public key from Amazon EC2. */
    deleteKeyPair: bindOperation(deleteKeyPairOperation()),
    /** Deletes a launch template. Deleting a launch template deletes all of its versions. */
    deleteLaunchTemplate: bindOperation(deleteLaunchTemplateOperation()),
    /** Deletes one or more versions of a launch template. */
    deleteLaunchTemplateVersions: bindOperation(
      deleteLaunchTemplateVersionsOperation(),
    ),
    /** Deletes the specified route from the specified local gateway route table. */
    deleteLocalGatewayRoute: bindOperation(deleteLocalGatewayRouteOperation()),
    /** Deletes a local gateway route table. */
    deleteLocalGatewayRouteTable: bindOperation(
      deleteLocalGatewayRouteTableOperation(),
    ),
    /** Deletes a local gateway route table virtual interface group association. */
    deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: bindOperation(
      deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation(),
    ),
    /** Deletes the specified association between a VPC and local gateway route table. */
    deleteLocalGatewayRouteTableVpcAssociation: bindOperation(
      deleteLocalGatewayRouteTableVpcAssociationOperation(),
    ),
    /** Deletes the specified local gateway virtual interface. */
    deleteLocalGatewayVirtualInterface: bindOperation(
      deleteLocalGatewayVirtualInterfaceOperation(),
    ),
    /** Delete the specified local gateway interface group. */
    deleteLocalGatewayVirtualInterfaceGroup: bindOperation(
      deleteLocalGatewayVirtualInterfaceGroupOperation(),
    ),
    /** Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources. */
    deleteManagedPrefixList: bindOperation(deleteManagedPrefixListOperation()),
    /** Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables. */
    deleteNatGateway: bindOperation(deleteNatGatewayOperation()),
    /** Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL. Success means AWS accepted the request. */
    deleteNetworkAcl: bindOperation(deleteNetworkAclOperation()),
    /** Deletes the specified ingress or egress entry (rule) from the specified network ACL. Success means AWS accepted the request. */
    deleteNetworkAclEntry: bindOperation(deleteNetworkAclEntryOperation()),
    /** Deletes the specified Network Access Scope. */
    deleteNetworkInsightsAccessScope: bindOperation(
      deleteNetworkInsightsAccessScopeOperation(),
    ),
    /** Deletes the specified Network Access Scope analysis. */
    deleteNetworkInsightsAccessScopeAnalysis: bindOperation(
      deleteNetworkInsightsAccessScopeAnalysisOperation(),
    ),
    /** Deletes the specified network insights analysis. */
    deleteNetworkInsightsAnalysis: bindOperation(
      deleteNetworkInsightsAnalysisOperation(),
    ),
    /** Deletes the specified path. */
    deleteNetworkInsightsPath: bindOperation(
      deleteNetworkInsightsPathOperation(),
    ),
    /** Deletes the specified network interface. You must detach the network interface before you can delete it. Success means AWS accepted the request. */
    deleteNetworkInterface: bindOperation(deleteNetworkInterfaceOperation()),
    /** Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment. */
    deleteNetworkInterfacePermission: bindOperation(
      deleteNetworkInterfacePermissionOperation(),
    ),
    /** Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. You cannot delete a placement group that is a parent of a cluster placement group. Delete the cluster placement groups first. For more information, see Placement groups in the Amazon EC2 User Guide. Success means AWS accepted the request. */
    deletePlacementGroup: bindOperation(deletePlacementGroupOperation()),
    /** Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. */
    deletePublicIpv4Pool: bindOperation(deletePublicIpv4PoolOperation()),
    /** Deletes the queued purchases for the specified Reserved Instances. */
    deleteQueuedReservedInstances: bindOperation(
      deleteQueuedReservedInstancesOperation(),
    ),
    /** Deletes the specified route from the specified route table. Success means AWS accepted the request. */
    deleteRoute: bindOperation(deleteRouteOperation()),
    /** Deletes the specified route server. */
    deleteRouteServer: bindOperation(deleteRouteServerOperation()),
    /** Deletes the specified route server endpoint. */
    deleteRouteServerEndpoint: bindOperation(
      deleteRouteServerEndpointOperation(),
    ),
    /** Deletes the specified BGP peer from a route server. */
    deleteRouteServerPeer: bindOperation(deleteRouteServerPeerOperation()),
    /** Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table. Success means AWS accepted the request. */
    deleteRouteTable: bindOperation(deleteRouteTableOperation()),
    /** Deletes a secondary network. You must delete all secondary subnets in the secondary network before you can delete the secondary network. */
    deleteSecondaryNetwork: bindOperation(deleteSecondaryNetworkOperation()),
    /** Deletes a secondary subnet. A secondary subnet must not contain any secondary interfaces prior to deletion. */
    deleteSecondarySubnet: bindOperation(deleteSecondarySubnetOperation()),
    /** Deletes a security group. */
    deleteSecurityGroup: bindOperation(deleteSecurityGroupOperation()),
    /** Deletes the specified snapshot. Success means AWS accepted the request. */
    deleteSnapshot: bindOperation(deleteSnapshotOperation()),
    /** Deletes the data feed for Spot Instances. Success means AWS accepted the request. */
    deleteSpotDatafeedSubscription: bindOperation(
      deleteSpotDatafeedSubscriptionOperation(),
    ),
    /** Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet. Success means AWS accepted the request. */
    deleteSubnet: bindOperation(deleteSubnetOperation()),
    /** Deletes a subnet CIDR reservation. */
    deleteSubnetCidrReservation: bindOperation(
      deleteSubnetCidrReservationOperation(),
    ),
    /** Deletes the specified set of tags from the specified set of resources. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation()),
    /** Deletes the specified Traffic Mirror filter. */
    deleteTrafficMirrorFilter: bindOperation(
      deleteTrafficMirrorFilterOperation(),
    ),
    /** Deletes the specified Traffic Mirror rule. */
    deleteTrafficMirrorFilterRule: bindOperation(
      deleteTrafficMirrorFilterRuleOperation(),
    ),
    /** Deletes the specified Traffic Mirror session. */
    deleteTrafficMirrorSession: bindOperation(
      deleteTrafficMirrorSessionOperation(),
    ),
    /** Deletes the specified Traffic Mirror target. */
    deleteTrafficMirrorTarget: bindOperation(
      deleteTrafficMirrorTargetOperation(),
    ),
    /** Deletes the specified transit gateway. */
    deleteTransitGateway: bindOperation(deleteTransitGatewayOperation()),
    /** Deletes a Transit Gateway attachment for a Client VPN endpoint. The Transit Gateway owner can delete the attachment to remove the association between the Client VPN endpoint and the Transit Gateway. */
    deleteTransitGatewayClientVpnAttachment: bindOperation(
      deleteTransitGatewayClientVpnAttachmentOperation(),
    ),
    /** Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment. */
    deleteTransitGatewayConnect: bindOperation(
      deleteTransitGatewayConnectOperation(),
    ),
    /** Deletes the specified Connect peer. */
    deleteTransitGatewayConnectPeer: bindOperation(
      deleteTransitGatewayConnectPeerOperation(),
    ),
    /** Deletes a transit gateway metering policy. */
    deleteTransitGatewayMeteringPolicy: bindOperation(
      deleteTransitGatewayMeteringPolicyOperation(),
    ),
    /** Deletes an entry from a transit gateway metering policy. */
    deleteTransitGatewayMeteringPolicyEntry: bindOperation(
      deleteTransitGatewayMeteringPolicyEntryOperation(),
    ),
    /** Deletes the specified transit gateway multicast domain. */
    deleteTransitGatewayMulticastDomain: bindOperation(
      deleteTransitGatewayMulticastDomainOperation(),
    ),
    /** Deletes a transit gateway peering attachment. */
    deleteTransitGatewayPeeringAttachment: bindOperation(
      deleteTransitGatewayPeeringAttachmentOperation(),
    ),
    /** Deletes the specified transit gateway policy table. */
    deleteTransitGatewayPolicyTable: bindOperation(
      deleteTransitGatewayPolicyTableOperation(),
    ),
    /** Deletes the specified transit gateway policy table entry. */
    deleteTransitGatewayPolicyTableEntry: bindOperation(
      deleteTransitGatewayPolicyTableEntryOperation(),
    ),
    /** Deletes a reference (route) to a prefix list in a specified transit gateway route table. */
    deleteTransitGatewayPrefixListReference: bindOperation(
      deleteTransitGatewayPrefixListReferenceOperation(),
    ),
    /** Deletes the specified route from the specified transit gateway route table. */
    deleteTransitGatewayRoute: bindOperation(
      deleteTransitGatewayRouteOperation(),
    ),
    /** Deletes the specified transit gateway route table. Before you can delete a transit gateway route table, you must disassociate all attachments from it by using DisassociateTransitGatewayRouteTable and wait for the disassociations to complete. You can't delete a transit gateway route table that is the default association route table or default propagation route table for the transit gateway. To change the default route tables, use ModifyTransitGateway. */
    deleteTransitGatewayRouteTable: bindOperation(
      deleteTransitGatewayRouteTableOperation(),
    ),
    /** Advertises to the transit gateway that a transit gateway route table is deleted. */
    deleteTransitGatewayRouteTableAnnouncement: bindOperation(
      deleteTransitGatewayRouteTableAnnouncementOperation(),
    ),
  };
};

const bindEC2ClientGroup5 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const describeAddressTransfersOperationDefinition =
    describeAddressTransfersOperation();
  const describeAddressesAttributeOperationDefinition =
    describeAddressesAttributeOperation();
  const describeAwsNetworkPerformanceMetricSubscriptionsOperationDefinition =
    describeAwsNetworkPerformanceMetricSubscriptionsOperation();
  const describeByoipCidrsOperationDefinition = describeByoipCidrsOperation();
  const describeCapacityBlockExtensionHistoryOperationDefinition =
    describeCapacityBlockExtensionHistoryOperation();
  const describeCapacityBlockExtensionOfferingsOperationDefinition =
    describeCapacityBlockExtensionOfferingsOperation();
  const describeCapacityBlockOfferingsOperationDefinition =
    describeCapacityBlockOfferingsOperation();
  const describeCapacityBlockStatusOperationDefinition =
    describeCapacityBlockStatusOperation();
  const describeCapacityBlocksOperationDefinition =
    describeCapacityBlocksOperation();
  const describeCapacityManagerDataExportsOperationDefinition =
    describeCapacityManagerDataExportsOperation();
  const describeCapacityReservationBillingRequestsOperationDefinition =
    describeCapacityReservationBillingRequestsOperation();
  const describeCapacityReservationDateChangeQuotesOperationDefinition =
    describeCapacityReservationDateChangeQuotesOperation();
  const describeCapacityReservationFleetsOperationDefinition =
    describeCapacityReservationFleetsOperation();
  const describeCapacityReservationsOperationDefinition =
    describeCapacityReservationsOperation();
  const describeCarrierGatewaysOperationDefinition =
    describeCarrierGatewaysOperation();
  const describeClassicLinkInstancesOperationDefinition =
    describeClassicLinkInstancesOperation();
  const describeClientVpnAuthorizationRulesOperationDefinition =
    describeClientVpnAuthorizationRulesOperation();
  const describeClientVpnConnectionsOperationDefinition =
    describeClientVpnConnectionsOperation();
  const describeClientVpnEndpointsOperationDefinition =
    describeClientVpnEndpointsOperation();
  const describeClientVpnRoutesOperationDefinition =
    describeClientVpnRoutesOperation();
  const describeClientVpnTargetNetworksOperationDefinition =
    describeClientVpnTargetNetworksOperation();
  const describeCoipPoolsOperationDefinition = describeCoipPoolsOperation();
  const describeDhcpOptionsOperationDefinition = describeDhcpOptionsOperation();
  const describeEgressOnlyInternetGatewaysOperationDefinition =
    describeEgressOnlyInternetGatewaysOperation();
  return {
    /** Deletes the specified VPC attachment. */
    deleteTransitGatewayVpcAttachment: bindOperation(
      deleteTransitGatewayVpcAttachmentOperation(),
    ),
    /** Delete an Amazon Web Services Verified Access endpoint. */
    deleteVerifiedAccessEndpoint: bindOperation(
      deleteVerifiedAccessEndpointOperation(),
    ),
    /** Delete an Amazon Web Services Verified Access group. */
    deleteVerifiedAccessGroup: bindOperation(
      deleteVerifiedAccessGroupOperation(),
    ),
    /** Delete an Amazon Web Services Verified Access instance. */
    deleteVerifiedAccessInstance: bindOperation(
      deleteVerifiedAccessInstanceOperation(),
    ),
    /** Delete an Amazon Web Services Verified Access trust provider. */
    deleteVerifiedAccessTrustProvider: bindOperation(
      deleteVerifiedAccessTrustProviderOperation(),
    ),
    /** Deletes the specified EBS volume. The volume must be in the available state (not attached to an instance). Success means AWS accepted the request. */
    deleteVolume: bindOperation(deleteVolumeOperation()),
    /** Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on. When you delete the VPC, it deletes the default security group, network ACL, and route table for the VPC. Success means AWS accepted the request. */
    deleteVpc: bindOperation(deleteVpcOperation()),
    /** Delete a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
    deleteVpcBlockPublicAccessExclusion: bindOperation(
      deleteVpcBlockPublicAccessExclusionOperation(),
    ),
    /** Deletes a VPC Encryption Control configuration. This removes the encryption policy enforcement from the specified VPC. */
    deleteVpcEncryptionControl: bindOperation(
      deleteVpcEncryptionControlOperation(),
    ),
    /** Deletes the specified VPC endpoint connection notifications. */
    deleteVpcEndpointConnectionNotifications: bindOperation(
      deleteVpcEndpointConnectionNotificationsOperation(),
    ),
    /** Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any Available or PendingAcceptance interface endpoint connections that are attached to the service. */
    deleteVpcEndpointServiceConfigurations: bindOperation(
      deleteVpcEndpointServiceConfigurationsOperation(),
    ),
    /** Deletes the specified VPC endpoints. */
    deleteVpcEndpoints: bindOperation(deleteVpcEndpointsOperation()),
    /** Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the active state. The owner of the requester VPC can delete a VPC peering connection in the pending-acceptance state. You cannot delete a VPC peering connection that's in the failed or rejected state. */
    deleteVpcPeeringConnection: bindOperation(
      deleteVpcPeeringConnectionOperation(),
    ),
    /** Deletes the specified VPN concentrator. */
    deleteVpnConcentrator: bindOperation(deleteVpnConcentratorOperation()),
    /** Deletes the specified VPN connection. Success means AWS accepted the request. */
    deleteVpnConnection: bindOperation(deleteVpnConnectionOperation()),
    /** Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway. Success means AWS accepted the request. */
    deleteVpnConnectionRoute: bindOperation(
      deleteVpnConnectionRouteOperation(),
    ),
    /** Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network. Success means AWS accepted the request. */
    deleteVpnGateway: bindOperation(deleteVpnGatewayOperation()),
    /** Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. */
    deprovisionByoipCidr: bindOperation(deprovisionByoipCidrOperation()),
    /** Deprovisions your Autonomous System Number (ASN) from your Amazon Web Services account. This action can only be called after any BYOIP CIDR associations are removed from your Amazon Web Services account with DisassociateIpamByoasn. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
    deprovisionIpamByoasn: bindOperation(deprovisionIpamByoasnOperation()),
    /** Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see Deprovision pool CIDRs in the Amazon VPC IPAM User Guide. */
    deprovisionIpamPoolCidr: bindOperation(deprovisionIpamPoolCidrOperation()),
    /** Deprovision a CIDR from a public IPv4 pool. */
    deprovisionPublicIpv4PoolCidr: bindOperation(
      deprovisionPublicIpv4PoolCidrOperation(),
    ),
    /** Deregisters the specified AMI. A deregistered AMI can't be used to launch new instances. */
    deregisterImage: bindOperation(deregisterImageOperation()),
    /** Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region. */
    deregisterInstanceEventNotificationAttributes: bindOperation(
      deregisterInstanceEventNotificationAttributesOperation(),
    ),
    /** Deregisters the specified members (network interfaces) from the transit gateway multicast group. */
    deregisterTransitGatewayMulticastGroupMembers: bindOperation(
      deregisterTransitGatewayMulticastGroupMembersOperation(),
    ),
    /** Deregisters the specified sources (network interfaces) from the transit gateway multicast group. */
    deregisterTransitGatewayMulticastGroupSources: bindOperation(
      deregisterTransitGatewayMulticastGroupSourcesOperation(),
    ),
    /** Describes attributes of your Amazon Web Services account. The following are the supported account attributes: */
    describeAccountAttributes: bindOperation(
      describeAccountAttributesOperation(),
    ),
    /** Describes the account-level VPC Encryption Control configuration for your account. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements. */
    describeAccountVpcEncryptionControl: bindOperation(
      describeAccountVpcEncryptionControlOperation(),
    ),
    /** Describes an Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. This call returns one page. Use describeAddressTransfersPages to read subsequent pages. */
    describeAddressTransfers: bindOperation(
      describeAddressTransfersOperationDefinition,
    ),
    /** Describes the specified Elastic IP addresses or all of your Elastic IP addresses. */
    describeAddresses: bindOperation(describeAddressesOperation()),
    /** Describes the attributes of the specified Elastic IP addresses. For requirements, see Using reverse DNS for email applications. This call returns one page. Use describeAddressesAttributePages to read subsequent pages. */
    describeAddressesAttribute: bindOperation(
      describeAddressesAttributeOperationDefinition,
    ),
    /** Describes the longer ID format settings for all resource types in a specific Region. This request is useful for performing a quick audit to determine whether a specific Region is fully opted in for longer IDs (17-character IDs). */
    describeAggregateIdFormat: bindOperation(
      describeAggregateIdFormatOperation(),
    ),
    /** Describes the aggregated application health status for the specified instances. The following rules apply: */
    describeApplicationStatus: bindOperation(
      describeApplicationStatusOperation(),
    ),
    /** Describes the associations for one or more application status checks. For more information, see Application status checks. To avoid timeouts and retrieve complete results, use the pagination parameters. */
    describeApplicationStatusCheckAssociations: bindOperation(
      describeApplicationStatusCheckAssociationsOperation(),
    ),
    /** Describes application status checks, including configuration details such as protocol, port, path, thresholds, and associations. Results are paginated. Use the NextToken parameter to retrieve additional results. The following rules apply: */
    describeApplicationStatusChecks: bindOperation(
      describeApplicationStatusChecksOperation(),
    ),
    /** Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you. */
    describeAvailabilityZones: bindOperation(
      describeAvailabilityZonesOperation(),
    ),
    /** Describes the current Infrastructure Performance metric subscriptions. This call returns one page. Use describeAwsNetworkPerformanceMetricSubscriptionsPages to read subsequent pages. */
    describeAwsNetworkPerformanceMetricSubscriptions: bindOperation(
      describeAwsNetworkPerformanceMetricSubscriptionsOperationDefinition,
    ),
    /** Describes the specified bundle tasks or all of your bundle tasks. */
    describeBundleTasks: bindOperation(describeBundleTasksOperation()),
    /** Describes the IP address ranges that were provisioned for use with Amazon Web Services resources through through bring your own IP addresses (BYOIP). This call returns one page. Use describeByoipCidrsPages to read subsequent pages. */
    describeByoipCidrs: bindOperation(describeByoipCidrsOperationDefinition),
    /** Describes the events for the specified Capacity Block extension during the specified time. This call returns one page. Use describeCapacityBlockExtensionHistoryPages to read subsequent pages. */
    describeCapacityBlockExtensionHistory: bindOperation(
      describeCapacityBlockExtensionHistoryOperationDefinition,
    ),
    /** Describes Capacity Block extension offerings available for purchase in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityBlockExtensionOfferingsPages to read subsequent pages. */
    describeCapacityBlockExtensionOfferings: bindOperation(
      describeCapacityBlockExtensionOfferingsOperationDefinition,
    ),
    /** Describes Capacity Block offerings available for purchase in the Amazon Web Services Region that you're currently using. With Capacity Blocks, you can purchase a specific GPU instance type or EC2 UltraServer for a period of time. This call returns one page. Use describeCapacityBlockOfferingsPages to read subsequent pages. */
    describeCapacityBlockOfferings: bindOperation(
      describeCapacityBlockOfferingsOperationDefinition,
    ),
    /** Describes the availability of capacity for the specified Capacity blocks, or all of your Capacity Blocks. This call returns one page. Use describeCapacityBlockStatusPages to read subsequent pages. */
    describeCapacityBlockStatus: bindOperation(
      describeCapacityBlockStatusOperationDefinition,
    ),
    /** Describes details about Capacity Blocks in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityBlocksPages to read subsequent pages. */
    describeCapacityBlocks: bindOperation(
      describeCapacityBlocksOperationDefinition,
    ),
    /** Describes one or more Capacity Manager data export configurations. Returns information about export settings, delivery status, and recent export activity. This call returns one page. Use describeCapacityManagerDataExportsPages to read subsequent pages. */
    describeCapacityManagerDataExports: bindOperation(
      describeCapacityManagerDataExportsOperationDefinition,
    ),
    /** Describes a request to assign the billing of the unused capacity of a Capacity Reservation. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. This call returns one page. Use describeCapacityReservationBillingRequestsPages to read subsequent pages. */
    describeCapacityReservationBillingRequests: bindOperation(
      describeCapacityReservationBillingRequestsOperationDefinition,
    ),
    /** Describes one or more Capacity Reservation cancellation quotes. The results describe only the quotes that you have previously generated by using the CreateCapacityReservationCancellationQuote action. */
    describeCapacityReservationCancellationQuotes: bindOperation(
      describeCapacityReservationCancellationQuotesOperation(),
    ),
    /** Describes one or more Capacity Reservation date change quotes that you generated by using the CreateCapacityReservationDateChangeQuote operation. This call returns one page. Use describeCapacityReservationDateChangeQuotesPages to read subsequent pages. */
    describeCapacityReservationDateChangeQuotes: bindOperation(
      describeCapacityReservationDateChangeQuotesOperationDefinition,
    ),
    /** Describes one or more Capacity Reservation Fleets. This call returns one page. Use describeCapacityReservationFleetsPages to read subsequent pages. */
    describeCapacityReservationFleets: bindOperation(
      describeCapacityReservationFleetsOperationDefinition,
    ),
    /** Describes a tree-based hierarchy that represents the physical host placement of your pending or active Capacity Reservations within an Availability Zone or Local Zone. You can use this information to determine the relative proximity of your capacity within the Amazon Web Services network before it is launched and use this information to allocate capacity together to support your tightly coupled workloads. */
    describeCapacityReservationTopology: bindOperation(
      describeCapacityReservationTopologyOperation(),
    ),
    /** Describes one or more of your Capacity Reservations. The results describe only the Capacity Reservations in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityReservationsPages to read subsequent pages. */
    describeCapacityReservations: bindOperation(
      describeCapacityReservationsOperationDefinition,
    ),
    /** Describes one or more of your carrier gateways. This call returns one page. Use describeCarrierGatewaysPages to read subsequent pages. */
    describeCarrierGateways: bindOperation(
      describeCarrierGatewaysOperationDefinition,
    ),
    /** This action is deprecated. This call returns one page. Use describeClassicLinkInstancesPages to read subsequent pages. */
    describeClassicLinkInstances: bindOperation(
      describeClassicLinkInstancesOperationDefinition,
    ),
    /** Describes the authorization rules for a specified Client VPN endpoint. This call returns one page. Use describeClientVpnAuthorizationRulesPages to read subsequent pages. */
    describeClientVpnAuthorizationRules: bindOperation(
      describeClientVpnAuthorizationRulesOperationDefinition,
    ),
    /** Describes active client connections and connections that have been terminated within the last 60 minutes for the specified Client VPN endpoint. This call returns one page. Use describeClientVpnConnectionsPages to read subsequent pages. */
    describeClientVpnConnections: bindOperation(
      describeClientVpnConnectionsOperationDefinition,
    ),
    /** Describes one or more Client VPN endpoints in the account. This call returns one page. Use describeClientVpnEndpointsPages to read subsequent pages. */
    describeClientVpnEndpoints: bindOperation(
      describeClientVpnEndpointsOperationDefinition,
    ),
    /** Describes the routes for the specified Client VPN endpoint. This call returns one page. Use describeClientVpnRoutesPages to read subsequent pages. */
    describeClientVpnRoutes: bindOperation(
      describeClientVpnRoutesOperationDefinition,
    ),
    /** Describes the target networks associated with the specified Client VPN endpoint. This call returns one page. Use describeClientVpnTargetNetworksPages to read subsequent pages. */
    describeClientVpnTargetNetworks: bindOperation(
      describeClientVpnTargetNetworksOperationDefinition,
    ),
    /** Describes the specified customer-owned address pools or all of your customer-owned address pools. This call returns one page. Use describeCoipPoolsPages to read subsequent pages. */
    describeCoipPools: bindOperation(describeCoipPoolsOperationDefinition),
    /** Describes the specified conversion tasks or all your conversion tasks. For more information, see the VM Import/Export User Guide. */
    describeConversionTasks: bindOperation(describeConversionTasksOperation()),
    /** Describes one or more of your VPN customer gateways. */
    describeCustomerGateways: bindOperation(
      describeCustomerGatewaysOperation(),
    ),
    /** Describes the metadata of an account status report, including the status of the report. */
    describeDeclarativePoliciesReports: bindOperation(
      describeDeclarativePoliciesReportsOperation(),
    ),
    /** Describes your DHCP option sets. The default is to describe all your DHCP option sets. Alternatively, you can specify specific DHCP option set IDs or filter the results to include only the DHCP option sets that match specific criteria. This call returns one page. Use describeDhcpOptionsPages to read subsequent pages. */
    describeDhcpOptions: bindOperation(describeDhcpOptionsOperationDefinition),
    /** Describes your egress-only internet gateways. The default is to describe all your egress-only internet gateways. Alternatively, you can specify specific egress-only internet gateway IDs or filter the results to include only the egress-only internet gateways that match specific criteria. This call returns one page. Use describeEgressOnlyInternetGatewaysPages to read subsequent pages. */
    describeEgressOnlyInternetGateways: bindOperation(
      describeEgressOnlyInternetGatewaysOperationDefinition,
    ),
    /** Amazon Elastic Graphics reached end of life on January 8, 2024. */
    describeElasticGpus: bindOperation(describeElasticGpusOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAddressTransfersPages: bindOperationPages(
      describeAddressTransfersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAddressesAttributePages: bindOperationPages(
      describeAddressesAttributeOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAwsNetworkPerformanceMetricSubscriptionsPages: bindOperationPages(
      describeAwsNetworkPerformanceMetricSubscriptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeByoipCidrsPages: bindOperationPages(
      describeByoipCidrsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityBlockExtensionHistoryPages: bindOperationPages(
      describeCapacityBlockExtensionHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityBlockExtensionOfferingsPages: bindOperationPages(
      describeCapacityBlockExtensionOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityBlockOfferingsPages: bindOperationPages(
      describeCapacityBlockOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityBlockStatusPages: bindOperationPages(
      describeCapacityBlockStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityBlocksPages: bindOperationPages(
      describeCapacityBlocksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityManagerDataExportsPages: bindOperationPages(
      describeCapacityManagerDataExportsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityReservationBillingRequestsPages: bindOperationPages(
      describeCapacityReservationBillingRequestsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityReservationDateChangeQuotesPages: bindOperationPages(
      describeCapacityReservationDateChangeQuotesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityReservationFleetsPages: bindOperationPages(
      describeCapacityReservationFleetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCapacityReservationsPages: bindOperationPages(
      describeCapacityReservationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCarrierGatewaysPages: bindOperationPages(
      describeCarrierGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClassicLinkInstancesPages: bindOperationPages(
      describeClassicLinkInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClientVpnAuthorizationRulesPages: bindOperationPages(
      describeClientVpnAuthorizationRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClientVpnConnectionsPages: bindOperationPages(
      describeClientVpnConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClientVpnEndpointsPages: bindOperationPages(
      describeClientVpnEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClientVpnRoutesPages: bindOperationPages(
      describeClientVpnRoutesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClientVpnTargetNetworksPages: bindOperationPages(
      describeClientVpnTargetNetworksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCoipPoolsPages: bindOperationPages(
      describeCoipPoolsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDhcpOptionsPages: bindOperationPages(
      describeDhcpOptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEgressOnlyInternetGatewaysPages: bindOperationPages(
      describeEgressOnlyInternetGatewaysOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup6 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const describeExportImageTasksOperationDefinition =
    describeExportImageTasksOperation();
  const describeFastLaunchImagesOperationDefinition =
    describeFastLaunchImagesOperation();
  const describeFastSnapshotRestoresOperationDefinition =
    describeFastSnapshotRestoresOperation();
  const describeFleetsOperationDefinition = describeFleetsOperation();
  const describeFlowLogsOperationDefinition = describeFlowLogsOperation();
  const describeFpgaImagesOperationDefinition = describeFpgaImagesOperation();
  const describeHostReservationOfferingsOperationDefinition =
    describeHostReservationOfferingsOperation();
  const describeHostReservationsOperationDefinition =
    describeHostReservationsOperation();
  const describeHostsOperationDefinition = describeHostsOperation();
  const describeIamInstanceProfileAssociationsOperationDefinition =
    describeIamInstanceProfileAssociationsOperation();
  const describeImageReferencesOperationDefinition =
    describeImageReferencesOperation();
  const describeImageUsageReportEntriesOperationDefinition =
    describeImageUsageReportEntriesOperation();
  const describeImageUsageReportsOperationDefinition =
    describeImageUsageReportsOperation();
  const describeImagesOperationDefinition = describeImagesOperation();
  const describeImportImageTasksOperationDefinition =
    describeImportImageTasksOperation();
  const describeImportSnapshotTasksOperationDefinition =
    describeImportSnapshotTasksOperation();
  const describeInstanceConnectEndpointsOperationDefinition =
    describeInstanceConnectEndpointsOperation();
  const describeInstanceCreditSpecificationsOperationDefinition =
    describeInstanceCreditSpecificationsOperation();
  const describeInstanceEventWindowsOperationDefinition =
    describeInstanceEventWindowsOperation();
  const describeInstanceImageMetadataOperationDefinition =
    describeInstanceImageMetadataOperation();
  const describeInstanceStatusOperationDefinition =
    describeInstanceStatusOperation();
  const describeInstanceTopologyOperationDefinition =
    describeInstanceTopologyOperation();
  const describeInstanceTypeOfferingsOperationDefinition =
    describeInstanceTypeOfferingsOperation();
  const describeInstanceTypesOperationDefinition =
    describeInstanceTypesOperation();
  const describeInstancesOperationDefinition = describeInstancesOperation();
  const describeInternetGatewaysOperationDefinition =
    describeInternetGatewaysOperation();
  const describeIpamPoolAllocationsOperationDefinition =
    describeIpamPoolAllocationsOperation();
  const describeIpamPoolsOperationDefinition = describeIpamPoolsOperation();
  const describeIpamPrefixListResolverTargetsOperationDefinition =
    describeIpamPrefixListResolverTargetsOperation();
  const describeIpamPrefixListResolversOperationDefinition =
    describeIpamPrefixListResolversOperation();
  const describeIpamResourceDiscoveriesOperationDefinition =
    describeIpamResourceDiscoveriesOperation();
  const describeIpamResourceDiscoveryAssociationsOperationDefinition =
    describeIpamResourceDiscoveryAssociationsOperation();
  const describeIpamScopesOperationDefinition = describeIpamScopesOperation();
  const describeIpamsOperationDefinition = describeIpamsOperation();
  const describeIpv6PoolsOperationDefinition = describeIpv6PoolsOperation();
  const describeLaunchTemplateVersionsOperationDefinition =
    describeLaunchTemplateVersionsOperation();
  const describeLaunchTemplatesOperationDefinition =
    describeLaunchTemplatesOperation();
  const describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperationDefinition =
    describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperation();
  const describeLocalGatewayRouteTableVpcAssociationsOperationDefinition =
    describeLocalGatewayRouteTableVpcAssociationsOperation();
  const describeLocalGatewayRouteTablesOperationDefinition =
    describeLocalGatewayRouteTablesOperation();
  const describeLocalGatewayVirtualInterfaceGroupsOperationDefinition =
    describeLocalGatewayVirtualInterfaceGroupsOperation();
  const describeLocalGatewayVirtualInterfacesOperationDefinition =
    describeLocalGatewayVirtualInterfacesOperation();
  const describeLocalGatewaysOperationDefinition =
    describeLocalGatewaysOperation();
  const describeMacHostsOperationDefinition = describeMacHostsOperation();
  const describeMacModificationTasksOperationDefinition =
    describeMacModificationTasksOperation();
  const describeManagedPrefixListsOperationDefinition =
    describeManagedPrefixListsOperation();
  const describeMovingAddressesOperationDefinition =
    describeMovingAddressesOperation();
  return {
    /** Describes the specified export image tasks or all of your export image tasks. This call returns one page. Use describeExportImageTasksPages to read subsequent pages. */
    describeExportImageTasks: bindOperation(
      describeExportImageTasksOperationDefinition,
    ),
    /** Describes the specified export instance tasks or all of your export instance tasks. */
    describeExportTasks: bindOperation(describeExportTasksOperation()),
    /** Describe details for Windows AMIs that are configured for Windows fast launch. This call returns one page. Use describeFastLaunchImagesPages to read subsequent pages. */
    describeFastLaunchImages: bindOperation(
      describeFastLaunchImagesOperationDefinition,
    ),
    /** Describes the state of fast snapshot restores for your snapshots. This call returns one page. Use describeFastSnapshotRestoresPages to read subsequent pages. */
    describeFastSnapshotRestores: bindOperation(
      describeFastSnapshotRestoresOperationDefinition,
    ),
    /** Describes the events for the specified EC2 Fleet during the specified time. */
    describeFleetHistory: bindOperation(describeFleetHistoryOperation()),
    /** Describes the running instances for the specified EC2 Fleet. */
    describeFleetInstances: bindOperation(describeFleetInstancesOperation()),
    /** Describes the specified EC2 Fleet or all of your EC2 Fleets. This call returns one page. Use describeFleetsPages to read subsequent pages. */
    describeFleets: bindOperation(describeFleetsOperationDefinition),
    /** Describes one or more flow logs. This call returns one page. Use describeFlowLogsPages to read subsequent pages. */
    describeFlowLogs: bindOperation(describeFlowLogsOperationDefinition),
    /** Describes the specified attribute of the specified Amazon FPGA Image (AFI). */
    describeFpgaImageAttribute: bindOperation(
      describeFpgaImageAttributeOperation(),
    ),
    /** Describes the Amazon FPGA Images (AFIs) available to you. These include public AFIs, private AFIs that you own, and AFIs owned by other Amazon Web Services accounts for which you have load permissions. This call returns one page. Use describeFpgaImagesPages to read subsequent pages. */
    describeFpgaImages: bindOperation(describeFpgaImagesOperationDefinition),
    /** Describes the Dedicated Host reservations that are available to purchase. This call returns one page. Use describeHostReservationOfferingsPages to read subsequent pages. */
    describeHostReservationOfferings: bindOperation(
      describeHostReservationOfferingsOperationDefinition,
    ),
    /** Describes reservations that are associated with Dedicated Hosts in your account. This call returns one page. Use describeHostReservationsPages to read subsequent pages. */
    describeHostReservations: bindOperation(
      describeHostReservationsOperationDefinition,
    ),
    /** Describes the specified Dedicated Hosts or all your Dedicated Hosts. This call returns one page. Use describeHostsPages to read subsequent pages. */
    describeHosts: bindOperation(describeHostsOperationDefinition),
    /** Describes your IAM instance profile associations. This call returns one page. Use describeIamInstanceProfileAssociationsPages to read subsequent pages. */
    describeIamInstanceProfileAssociations: bindOperation(
      describeIamInstanceProfileAssociationsOperationDefinition,
    ),
    /** Describes the ID format settings for your resources on a per-Region basis, for example, to view which resource types are enabled for longer IDs. This request only returns information about resource types whose ID formats can be modified; it does not return information about other resource types. */
    describeIdFormat: bindOperation(describeIdFormatOperation()),
    /** Describes the ID format settings for resources for the specified IAM user, IAM role, or root user. For example, you can view the resource types that are enabled for longer IDs. This request only returns information about resource types whose ID formats can be modified; it does not return information about other resource types. For more information, see Resource IDs in the Amazon Elastic Compute Cloud User Guide. */
    describeIdentityIdFormat: bindOperation(
      describeIdentityIdFormatOperation(),
    ),
    /** Describes the specified attribute of the specified AMI. You can specify only one attribute at a time. */
    describeImageAttribute: bindOperation(describeImageAttributeOperation()),
    /** Describes your Amazon Web Services resources that are referencing the specified images. This call returns one page. Use describeImageReferencesPages to read subsequent pages. */
    describeImageReferences: bindOperation(
      describeImageReferencesOperationDefinition,
    ),
    /** Describes the entries in image usage reports, showing how your images are used across other Amazon Web Services accounts. This call returns one page. Use describeImageUsageReportEntriesPages to read subsequent pages. */
    describeImageUsageReportEntries: bindOperation(
      describeImageUsageReportEntriesOperationDefinition,
    ),
    /** Describes the configuration and status of image usage reports, filtered by report IDs or image IDs. This call returns one page. Use describeImageUsageReportsPages to read subsequent pages. */
    describeImageUsageReports: bindOperation(
      describeImageUsageReportsOperationDefinition,
    ),
    /** Describes the specified images (AMIs, AKIs, and ARIs) available to you or all of the images available to you. This call returns one page. Use describeImagesPages to read subsequent pages. */
    describeImages: bindOperation(describeImagesOperationDefinition),
    /** Displays details about an import virtual machine or import snapshot tasks that are already created. This call returns one page. Use describeImportImageTasksPages to read subsequent pages. */
    describeImportImageTasks: bindOperation(
      describeImportImageTasksOperationDefinition,
    ),
    /** Describes your import snapshot tasks. This call returns one page. Use describeImportSnapshotTasksPages to read subsequent pages. */
    describeImportSnapshotTasks: bindOperation(
      describeImportSnapshotTasksOperationDefinition,
    ),
    /** Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Available attributes include SQL license exemption configuration for instances registered with the SQL LE service. */
    describeInstanceAttribute: bindOperation(
      describeInstanceAttributeOperation(),
    ),
    /** Describes the specified EC2 Instance Connect Endpoints or all EC2 Instance Connect Endpoints. This call returns one page. Use describeInstanceConnectEndpointsPages to read subsequent pages. */
    describeInstanceConnectEndpoints: bindOperation(
      describeInstanceConnectEndpointsOperationDefinition,
    ),
    /** Describes the credit option for CPU usage of the specified burstable performance instances. The credit options are standard and unlimited. This call returns one page. Use describeInstanceCreditSpecificationsPages to read subsequent pages. */
    describeInstanceCreditSpecifications: bindOperation(
      describeInstanceCreditSpecificationsOperationDefinition,
    ),
    /** Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region. */
    describeInstanceEventNotificationAttributes: bindOperation(
      describeInstanceEventNotificationAttributesOperation(),
    ),
    /** Describes the specified event windows or all event windows. This call returns one page. Use describeInstanceEventWindowsPages to read subsequent pages. */
    describeInstanceEventWindows: bindOperation(
      describeInstanceEventWindowsOperationDefinition,
    ),
    /** Describes the AMI that was used to launch an instance, even if the AMI is deprecated, deregistered, made private (no longer public or shared with your account), or not allowed. This call returns one page. Use describeInstanceImageMetadataPages to read subsequent pages. */
    describeInstanceImageMetadata: bindOperation(
      describeInstanceImageMetadataOperationDefinition,
    ),
    /** Describes the historical SQL Server High Availability states for Amazon EC2 instances that are enabled for Amazon EC2 High Availability for SQL Server monitoring. */
    describeInstanceSqlHaHistoryStates: bindOperation(
      describeInstanceSqlHaHistoryStatesOperation(),
    ),
    /** Describes the SQL Server High Availability states for Amazon EC2 instances that are enabled for Amazon EC2 High Availability for SQL Server monitoring. */
    describeInstanceSqlHaStates: bindOperation(
      describeInstanceSqlHaStatesOperation(),
    ),
    /** Describes the status of the specified instances or all of your instances. By default, only running instances are described, unless you specifically indicate to return the status of all instances. This call returns one page. Use describeInstanceStatusPages to read subsequent pages. */
    describeInstanceStatus: bindOperation(
      describeInstanceStatusOperationDefinition,
    ),
    /** Describes a tree-based hierarchy that represents the physical host placement of your EC2 instances within an Availability Zone or Local Zone. You can use this information to determine the relative proximity of your EC2 instances within the Amazon Web Services network to support your tightly coupled workloads. This call returns one page. Use describeInstanceTopologyPages to read subsequent pages. */
    describeInstanceTopology: bindOperation(
      describeInstanceTopologyOperationDefinition,
    ),
    /** Lists the instance types that are offered for the specified location. If no location is specified, the default is to list the instance types that are offered in the current Region. This call returns one page. Use describeInstanceTypeOfferingsPages to read subsequent pages. */
    describeInstanceTypeOfferings: bindOperation(
      describeInstanceTypeOfferingsOperationDefinition,
    ),
    /** Describes the specified instance types. By default, all instance types for the current Region are described. Alternatively, you can filter the results. To include instance types that are not supported in the current Region, set IncludeUnsupportedInRegion to true. This call returns one page. Use describeInstanceTypesPages to read subsequent pages. */
    describeInstanceTypes: bindOperation(
      describeInstanceTypesOperationDefinition,
    ),
    /** Describes the specified instances or all instances. This call returns one page. Use describeInstancesPages to read subsequent pages. */
    describeInstances: bindOperation(describeInstancesOperationDefinition),
    /** Describes your internet gateways. The default is to describe all your internet gateways. Alternatively, you can specify specific internet gateway IDs or filter the results to include only the internet gateways that match specific criteria. This call returns one page. Use describeInternetGatewaysPages to read subsequent pages. */
    describeInternetGateways: bindOperation(
      describeInternetGatewaysOperationDefinition,
    ),
    /** Describes your Autonomous System Numbers (ASNs), their provisioning statuses, and the BYOIP CIDRs with which they are associated. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
    describeIpamByoasn: bindOperation(describeIpamByoasnOperation()),
    /** Describe verification tokens. */
    describeIpamExternalResourceVerificationTokens: bindOperation(
      describeIpamExternalResourceVerificationTokensOperation(),
    ),
    /** Describes one or more IPAM internet registry associations. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    describeIpamInternetRegistryAssociations: bindOperation(
      describeIpamInternetRegistryAssociationsOperation(),
    ),
    /** Describes one or more IPAM policies. */
    describeIpamPolicies: bindOperation(describeIpamPoliciesOperation()),
    /** Describes IPAM pool allocations. You can describe all allocations owned by you across all pools, or you can describe specific allocations by ID. This call returns one page. Use describeIpamPoolAllocationsPages to read subsequent pages. */
    describeIpamPoolAllocations: bindOperation(
      describeIpamPoolAllocationsOperationDefinition,
    ),
    /** Get information about your IPAM pools. This call returns one page. Use describeIpamPoolsPages to read subsequent pages. */
    describeIpamPools: bindOperation(describeIpamPoolsOperationDefinition),
    /** Describes one or more IPAM prefix list resolver Targets. Use this operation to view the configuration and status of resolver targets. This call returns one page. Use describeIpamPrefixListResolverTargetsPages to read subsequent pages. */
    describeIpamPrefixListResolverTargets: bindOperation(
      describeIpamPrefixListResolverTargetsOperationDefinition,
    ),
    /** Describes one or more IPAM prefix list resolvers. Use this operation to view the configuration, status, and properties of your resolvers. This call returns one page. Use describeIpamPrefixListResolversPages to read subsequent pages. */
    describeIpamPrefixListResolvers: bindOperation(
      describeIpamPrefixListResolversOperationDefinition,
    ),
    /** Describes IPAM resource discoveries. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. This call returns one page. Use describeIpamResourceDiscoveriesPages to read subsequent pages. */
    describeIpamResourceDiscoveries: bindOperation(
      describeIpamResourceDiscoveriesOperationDefinition,
    ),
    /** Describes resource discovery association with an Amazon VPC IPAM. An associated resource discovery is a resource discovery that has been associated with an IPAM.. This call returns one page. Use describeIpamResourceDiscoveryAssociationsPages to read subsequent pages. */
    describeIpamResourceDiscoveryAssociations: bindOperation(
      describeIpamResourceDiscoveryAssociationsOperationDefinition,
    ),
    /** Get information about your IPAM scopes. This call returns one page. Use describeIpamScopesPages to read subsequent pages. */
    describeIpamScopes: bindOperation(describeIpamScopesOperationDefinition),
    /** Get information about your IPAM pools. This call returns one page. Use describeIpamsPages to read subsequent pages. */
    describeIpams: bindOperation(describeIpamsOperationDefinition),
    /** Describes your IPv6 address pools. This call returns one page. Use describeIpv6PoolsPages to read subsequent pages. */
    describeIpv6Pools: bindOperation(describeIpv6PoolsOperationDefinition),
    /** Describes the specified key pairs or all of your key pairs. */
    describeKeyPairs: bindOperation(describeKeyPairsOperation()),
    /** Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account. This call returns one page. Use describeLaunchTemplateVersionsPages to read subsequent pages. */
    describeLaunchTemplateVersions: bindOperation(
      describeLaunchTemplateVersionsOperationDefinition,
    ),
    /** Describes one or more launch templates. This call returns one page. Use describeLaunchTemplatesPages to read subsequent pages. */
    describeLaunchTemplates: bindOperation(
      describeLaunchTemplatesOperationDefinition,
    ),
    /** Describes the associations between virtual interface groups and local gateway route tables. This call returns one page. Use describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsPages to read subsequent pages. */
    describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations:
      bindOperation(
        describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperationDefinition,
      ),
    /** Describes the specified associations between VPCs and local gateway route tables. This call returns one page. Use describeLocalGatewayRouteTableVpcAssociationsPages to read subsequent pages. */
    describeLocalGatewayRouteTableVpcAssociations: bindOperation(
      describeLocalGatewayRouteTableVpcAssociationsOperationDefinition,
    ),
    /** Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results. This call returns one page. Use describeLocalGatewayRouteTablesPages to read subsequent pages. */
    describeLocalGatewayRouteTables: bindOperation(
      describeLocalGatewayRouteTablesOperationDefinition,
    ),
    /** Describes the specified local gateway virtual interface groups. This call returns one page. Use describeLocalGatewayVirtualInterfaceGroupsPages to read subsequent pages. */
    describeLocalGatewayVirtualInterfaceGroups: bindOperation(
      describeLocalGatewayVirtualInterfaceGroupsOperationDefinition,
    ),
    /** Describes the specified local gateway virtual interfaces. This call returns one page. Use describeLocalGatewayVirtualInterfacesPages to read subsequent pages. */
    describeLocalGatewayVirtualInterfaces: bindOperation(
      describeLocalGatewayVirtualInterfacesOperationDefinition,
    ),
    /** Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results. This call returns one page. Use describeLocalGatewaysPages to read subsequent pages. */
    describeLocalGateways: bindOperation(
      describeLocalGatewaysOperationDefinition,
    ),
    /** Describes the lock status for a snapshot. */
    describeLockedSnapshots: bindOperation(describeLockedSnapshotsOperation()),
    /** Describes the specified EC2 Mac Dedicated Host or all of your EC2 Mac Dedicated Hosts. This call returns one page. Use describeMacHostsPages to read subsequent pages. */
    describeMacHosts: bindOperation(describeMacHostsOperationDefinition),
    /** Describes a System Integrity Protection (SIP) modification task or volume ownership delegation task for an Amazon EC2 Mac instance. For more information, see Configure SIP for Amazon EC2 instances in the Amazon EC2 User Guide. This call returns one page. Use describeMacModificationTasksPages to read subsequent pages. */
    describeMacModificationTasks: bindOperation(
      describeMacModificationTasksOperationDefinition,
    ),
    /** Describes your managed prefix lists and any Amazon Web Services-managed prefix lists. This call returns one page. Use describeManagedPrefixListsPages to read subsequent pages. */
    describeManagedPrefixLists: bindOperation(
      describeManagedPrefixListsOperationDefinition,
    ),
    /** This action is deprecated. This call returns one page. Use describeMovingAddressesPages to read subsequent pages. */
    describeMovingAddresses: bindOperation(
      describeMovingAddressesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeExportImageTasksPages: bindOperationPages(
      describeExportImageTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFastLaunchImagesPages: bindOperationPages(
      describeFastLaunchImagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFastSnapshotRestoresPages: bindOperationPages(
      describeFastSnapshotRestoresOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFleetsPages: bindOperationPages(describeFleetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFlowLogsPages: bindOperationPages(
      describeFlowLogsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFpgaImagesPages: bindOperationPages(
      describeFpgaImagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeHostReservationOfferingsPages: bindOperationPages(
      describeHostReservationOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeHostReservationsPages: bindOperationPages(
      describeHostReservationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeHostsPages: bindOperationPages(describeHostsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIamInstanceProfileAssociationsPages: bindOperationPages(
      describeIamInstanceProfileAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageReferencesPages: bindOperationPages(
      describeImageReferencesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageUsageReportEntriesPages: bindOperationPages(
      describeImageUsageReportEntriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageUsageReportsPages: bindOperationPages(
      describeImageUsageReportsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImagesPages: bindOperationPages(describeImagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImportImageTasksPages: bindOperationPages(
      describeImportImageTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImportSnapshotTasksPages: bindOperationPages(
      describeImportSnapshotTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceConnectEndpointsPages: bindOperationPages(
      describeInstanceConnectEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceCreditSpecificationsPages: bindOperationPages(
      describeInstanceCreditSpecificationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceEventWindowsPages: bindOperationPages(
      describeInstanceEventWindowsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceImageMetadataPages: bindOperationPages(
      describeInstanceImageMetadataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceStatusPages: bindOperationPages(
      describeInstanceStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceTopologyPages: bindOperationPages(
      describeInstanceTopologyOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceTypeOfferingsPages: bindOperationPages(
      describeInstanceTypeOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceTypesPages: bindOperationPages(
      describeInstanceTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancesPages: bindOperationPages(
      describeInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInternetGatewaysPages: bindOperationPages(
      describeInternetGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamPoolAllocationsPages: bindOperationPages(
      describeIpamPoolAllocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamPoolsPages: bindOperationPages(
      describeIpamPoolsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamPrefixListResolverTargetsPages: bindOperationPages(
      describeIpamPrefixListResolverTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamPrefixListResolversPages: bindOperationPages(
      describeIpamPrefixListResolversOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamResourceDiscoveriesPages: bindOperationPages(
      describeIpamResourceDiscoveriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamResourceDiscoveryAssociationsPages: bindOperationPages(
      describeIpamResourceDiscoveryAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamScopesPages: bindOperationPages(
      describeIpamScopesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpamsPages: bindOperationPages(describeIpamsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIpv6PoolsPages: bindOperationPages(
      describeIpv6PoolsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLaunchTemplateVersionsPages: bindOperationPages(
      describeLaunchTemplateVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLaunchTemplatesPages: bindOperationPages(
      describeLaunchTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsPages:
      bindOperationPages(
        describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperationDefinition,
      ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLocalGatewayRouteTableVpcAssociationsPages: bindOperationPages(
      describeLocalGatewayRouteTableVpcAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLocalGatewayRouteTablesPages: bindOperationPages(
      describeLocalGatewayRouteTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLocalGatewayVirtualInterfaceGroupsPages: bindOperationPages(
      describeLocalGatewayVirtualInterfaceGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLocalGatewayVirtualInterfacesPages: bindOperationPages(
      describeLocalGatewayVirtualInterfacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLocalGatewaysPages: bindOperationPages(
      describeLocalGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMacHostsPages: bindOperationPages(
      describeMacHostsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMacModificationTasksPages: bindOperationPages(
      describeMacModificationTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeManagedPrefixListsPages: bindOperationPages(
      describeManagedPrefixListsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMovingAddressesPages: bindOperationPages(
      describeMovingAddressesOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup7 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const describeNatGatewaysOperationDefinition = describeNatGatewaysOperation();
  const describeNetworkAclsOperationDefinition = describeNetworkAclsOperation();
  const describeNetworkInsightsAccessScopeAnalysesOperationDefinition =
    describeNetworkInsightsAccessScopeAnalysesOperation();
  const describeNetworkInsightsAccessScopesOperationDefinition =
    describeNetworkInsightsAccessScopesOperation();
  const describeNetworkInsightsAnalysesOperationDefinition =
    describeNetworkInsightsAnalysesOperation();
  const describeNetworkInsightsPathsOperationDefinition =
    describeNetworkInsightsPathsOperation();
  const describeNetworkInterfacePermissionsOperationDefinition =
    describeNetworkInterfacePermissionsOperation();
  const describeNetworkInterfacesOperationDefinition =
    describeNetworkInterfacesOperation();
  const describePrefixListsOperationDefinition = describePrefixListsOperation();
  const describePrincipalIdFormatOperationDefinition =
    describePrincipalIdFormatOperation();
  const describePublicIpv4PoolsOperationDefinition =
    describePublicIpv4PoolsOperation();
  const describeReplaceRootVolumeTasksOperationDefinition =
    describeReplaceRootVolumeTasksOperation();
  const describeReservedInstancesModificationsOperationDefinition =
    describeReservedInstancesModificationsOperation();
  const describeReservedInstancesOfferingsOperationDefinition =
    describeReservedInstancesOfferingsOperation();
  const describeRouteServerEndpointsOperationDefinition =
    describeRouteServerEndpointsOperation();
  const describeRouteServerPeersOperationDefinition =
    describeRouteServerPeersOperation();
  const describeRouteServersOperationDefinition =
    describeRouteServersOperation();
  const describeRouteTablesOperationDefinition = describeRouteTablesOperation();
  const describeScheduledInstanceAvailabilityOperationDefinition =
    describeScheduledInstanceAvailabilityOperation();
  const describeScheduledInstancesOperationDefinition =
    describeScheduledInstancesOperation();
  const describeSecondaryInterfacesOperationDefinition =
    describeSecondaryInterfacesOperation();
  const describeSecondaryNetworksOperationDefinition =
    describeSecondaryNetworksOperation();
  const describeSecondarySubnetsOperationDefinition =
    describeSecondarySubnetsOperation();
  const describeSecurityGroupRulesOperationDefinition =
    describeSecurityGroupRulesOperation();
  const describeSecurityGroupVpcAssociationsOperationDefinition =
    describeSecurityGroupVpcAssociationsOperation();
  const describeSecurityGroupsOperationDefinition =
    describeSecurityGroupsOperation();
  const describeSnapshotTierStatusOperationDefinition =
    describeSnapshotTierStatusOperation();
  const describeSnapshotsOperationDefinition = describeSnapshotsOperation();
  const describeSpotFleetRequestsOperationDefinition =
    describeSpotFleetRequestsOperation();
  const describeSpotInstanceRequestsOperationDefinition =
    describeSpotInstanceRequestsOperation();
  const describeSpotPriceHistoryOperationDefinition =
    describeSpotPriceHistoryOperation();
  const describeStaleSecurityGroupsOperationDefinition =
    describeStaleSecurityGroupsOperation();
  const describeStoreImageTasksOperationDefinition =
    describeStoreImageTasksOperation();
  const describeSubnetsOperationDefinition = describeSubnetsOperation();
  const describeTagsOperationDefinition = describeTagsOperation();
  const describeTrafficMirrorFiltersOperationDefinition =
    describeTrafficMirrorFiltersOperation();
  const describeTrafficMirrorSessionsOperationDefinition =
    describeTrafficMirrorSessionsOperation();
  const describeTrafficMirrorTargetsOperationDefinition =
    describeTrafficMirrorTargetsOperation();
  const describeTransitGatewayAttachmentsOperationDefinition =
    describeTransitGatewayAttachmentsOperation();
  const describeTransitGatewayConnectPeersOperationDefinition =
    describeTransitGatewayConnectPeersOperation();
  const describeTransitGatewayConnectsOperationDefinition =
    describeTransitGatewayConnectsOperation();
  const describeTransitGatewayMulticastDomainsOperationDefinition =
    describeTransitGatewayMulticastDomainsOperation();
  const describeTransitGatewayPeeringAttachmentsOperationDefinition =
    describeTransitGatewayPeeringAttachmentsOperation();
  const describeTransitGatewayPolicyTablesOperationDefinition =
    describeTransitGatewayPolicyTablesOperation();
  const describeTransitGatewayRouteTableAnnouncementsOperationDefinition =
    describeTransitGatewayRouteTableAnnouncementsOperation();
  const describeTransitGatewayRouteTablesOperationDefinition =
    describeTransitGatewayRouteTablesOperation();
  const describeTransitGatewayVpcAttachmentsOperationDefinition =
    describeTransitGatewayVpcAttachmentsOperation();
  const describeTransitGatewaysOperationDefinition =
    describeTransitGatewaysOperation();
  const describeTrunkInterfaceAssociationsOperationDefinition =
    describeTrunkInterfaceAssociationsOperation();
  const describeVerifiedAccessEndpointsOperationDefinition =
    describeVerifiedAccessEndpointsOperation();
  return {
    /** Describes your NAT gateways. The default is to describe all your NAT gateways. Alternatively, you can specify specific NAT gateway IDs or filter the results to include only the NAT gateways that match specific criteria. This call returns one page. Use describeNatGatewaysPages to read subsequent pages. */
    describeNatGateways: bindOperation(describeNatGatewaysOperationDefinition),
    /** Describes your network ACLs. The default is to describe all your network ACLs. Alternatively, you can specify specific network ACL IDs or filter the results to include only the network ACLs that match specific criteria. This call returns one page. Use describeNetworkAclsPages to read subsequent pages. */
    describeNetworkAcls: bindOperation(describeNetworkAclsOperationDefinition),
    /** Describes the specified Network Access Scope analyses. This call returns one page. Use describeNetworkInsightsAccessScopeAnalysesPages to read subsequent pages. */
    describeNetworkInsightsAccessScopeAnalyses: bindOperation(
      describeNetworkInsightsAccessScopeAnalysesOperationDefinition,
    ),
    /** Describes the specified Network Access Scopes. This call returns one page. Use describeNetworkInsightsAccessScopesPages to read subsequent pages. */
    describeNetworkInsightsAccessScopes: bindOperation(
      describeNetworkInsightsAccessScopesOperationDefinition,
    ),
    /** Describes one or more of your network insights analyses. This call returns one page. Use describeNetworkInsightsAnalysesPages to read subsequent pages. */
    describeNetworkInsightsAnalyses: bindOperation(
      describeNetworkInsightsAnalysesOperationDefinition,
    ),
    /** Describes one or more of your paths. This call returns one page. Use describeNetworkInsightsPathsPages to read subsequent pages. */
    describeNetworkInsightsPaths: bindOperation(
      describeNetworkInsightsPathsOperationDefinition,
    ),
    /** Describes a network interface attribute. You can specify only one attribute at a time. */
    describeNetworkInterfaceAttribute: bindOperation(
      describeNetworkInterfaceAttributeOperation(),
    ),
    /** Describes the permissions for your network interfaces. This call returns one page. Use describeNetworkInterfacePermissionsPages to read subsequent pages. */
    describeNetworkInterfacePermissions: bindOperation(
      describeNetworkInterfacePermissionsOperationDefinition,
    ),
    /** Describes the specified network interfaces or all your network interfaces. This call returns one page. Use describeNetworkInterfacesPages to read subsequent pages. */
    describeNetworkInterfaces: bindOperation(
      describeNetworkInterfacesOperationDefinition,
    ),
    /** Describes the Outposts link aggregation groups (LAGs). */
    describeOutpostLags: bindOperation(describeOutpostLagsOperation()),
    /** Describes the specified placement groups or all of your placement groups. */
    describePlacementGroups: bindOperation(describePlacementGroupsOperation()),
    /** Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service. This call returns one page. Use describePrefixListsPages to read subsequent pages. */
    describePrefixLists: bindOperation(describePrefixListsOperationDefinition),
    /** Describes the ID format settings for the root user and all IAM roles and IAM users that have explicitly specified a longer ID (17-character ID) preference. This call returns one page. Use describePrincipalIdFormatPages to read subsequent pages. */
    describePrincipalIdFormat: bindOperation(
      describePrincipalIdFormatOperationDefinition,
    ),
    /** Describes the specified IPv4 address pools. This call returns one page. Use describePublicIpv4PoolsPages to read subsequent pages. */
    describePublicIpv4Pools: bindOperation(
      describePublicIpv4PoolsOperationDefinition,
    ),
    /** Describes the Regions that are enabled for your account, or all Regions. */
    describeRegions: bindOperation(describeRegionsOperation()),
    /** Describes a root volume replacement task. For more information, see Replace a root volume in the Amazon EC2 User Guide. This call returns one page. Use describeReplaceRootVolumeTasksPages to read subsequent pages. */
    describeReplaceRootVolumeTasks: bindOperation(
      describeReplaceRootVolumeTasksOperationDefinition,
    ),
    /** Describes one or more of the Reserved Instances that you purchased. */
    describeReservedInstances: bindOperation(
      describeReservedInstancesOperation(),
    ),
    /** Describes your account's Reserved Instance listings in the Reserved Instance Marketplace. */
    describeReservedInstancesListings: bindOperation(
      describeReservedInstancesListingsOperation(),
    ),
    /** Describes the modifications made to your Reserved Instances. If no parameter is specified, information about all your Reserved Instances modification requests is returned. If a modification ID is specified, only information about the specific modification is returned. This call returns one page. Use describeReservedInstancesModificationsPages to read subsequent pages. */
    describeReservedInstancesModifications: bindOperation(
      describeReservedInstancesModificationsOperationDefinition,
    ),
    /** Describes Reserved Instance offerings that are available for purchase. With Reserved Instances, you purchase the right to launch instances for a period of time. During that time period, you do not receive insufficient capacity errors, and you pay a lower usage rate than the rate charged for On-Demand instances for the actual time used. This call returns one page. Use describeReservedInstancesOfferingsPages to read subsequent pages. */
    describeReservedInstancesOfferings: bindOperation(
      describeReservedInstancesOfferingsOperationDefinition,
    ),
    /** Describes one or more route server endpoints. This call returns one page. Use describeRouteServerEndpointsPages to read subsequent pages. */
    describeRouteServerEndpoints: bindOperation(
      describeRouteServerEndpointsOperationDefinition,
    ),
    /** Describes one or more route server peers. This call returns one page. Use describeRouteServerPeersPages to read subsequent pages. */
    describeRouteServerPeers: bindOperation(
      describeRouteServerPeersOperationDefinition,
    ),
    /** Describes one or more route servers. This call returns one page. Use describeRouteServersPages to read subsequent pages. */
    describeRouteServers: bindOperation(
      describeRouteServersOperationDefinition,
    ),
    /** Describes your route tables. The default is to describe all your route tables. Alternatively, you can specify specific route table IDs or filter the results to include only the route tables that match specific criteria. This call returns one page. Use describeRouteTablesPages to read subsequent pages. */
    describeRouteTables: bindOperation(describeRouteTablesOperationDefinition),
    /** Finds available schedules that meet the specified criteria. This call returns one page. Use describeScheduledInstanceAvailabilityPages to read subsequent pages. */
    describeScheduledInstanceAvailability: bindOperation(
      describeScheduledInstanceAvailabilityOperationDefinition,
    ),
    /** Describes the specified Scheduled Instances or all your Scheduled Instances. This call returns one page. Use describeScheduledInstancesPages to read subsequent pages. */
    describeScheduledInstances: bindOperation(
      describeScheduledInstancesOperationDefinition,
    ),
    /** Describes one or more of your secondary interfaces. This call returns one page. Use describeSecondaryInterfacesPages to read subsequent pages. */
    describeSecondaryInterfaces: bindOperation(
      describeSecondaryInterfacesOperationDefinition,
    ),
    /** Describes one or more secondary networks. This call returns one page. Use describeSecondaryNetworksPages to read subsequent pages. */
    describeSecondaryNetworks: bindOperation(
      describeSecondaryNetworksOperationDefinition,
    ),
    /** Describes one or more of your secondary subnets. This call returns one page. Use describeSecondarySubnetsPages to read subsequent pages. */
    describeSecondarySubnets: bindOperation(
      describeSecondarySubnetsOperationDefinition,
    ),
    /** Describes the VPCs on the other side of a VPC peering or Transit Gateway connection that are referencing the security groups you've specified in this request. */
    describeSecurityGroupReferences: bindOperation(
      describeSecurityGroupReferencesOperation(),
    ),
    /** Describes one or more of your security group rules. This call returns one page. Use describeSecurityGroupRulesPages to read subsequent pages. */
    describeSecurityGroupRules: bindOperation(
      describeSecurityGroupRulesOperationDefinition,
    ),
    /** Describes security group VPC associations made with AssociateSecurityGroupVpc. This call returns one page. Use describeSecurityGroupVpcAssociationsPages to read subsequent pages. */
    describeSecurityGroupVpcAssociations: bindOperation(
      describeSecurityGroupVpcAssociationsOperationDefinition,
    ),
    /** Describes the specified security groups or all of your security groups. This call returns one page. Use describeSecurityGroupsPages to read subsequent pages. */
    describeSecurityGroups: bindOperation(
      describeSecurityGroupsOperationDefinition,
    ),
    /** Describes the Outpost service link virtual interfaces. */
    describeServiceLinkVirtualInterfaces: bindOperation(
      describeServiceLinkVirtualInterfacesOperation(),
    ),
    /** Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time. */
    describeSnapshotAttribute: bindOperation(
      describeSnapshotAttributeOperation(),
    ),
    /** Describes the storage tier status of one or more Amazon EBS snapshots. This call returns one page. Use describeSnapshotTierStatusPages to read subsequent pages. */
    describeSnapshotTierStatus: bindOperation(
      describeSnapshotTierStatusOperationDefinition,
    ),
    /** Describes the specified EBS snapshots available to you or all of the EBS snapshots available to you. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
    describeSnapshots: bindOperation(describeSnapshotsOperationDefinition),
    /** Describes the data feed for Spot Instances. For more information, see Spot Instance data feed in the Amazon EC2 User Guide. */
    describeSpotDatafeedSubscription: bindOperation(
      describeSpotDatafeedSubscriptionOperation(),
    ),
    /** Describes the running instances for the specified Spot Fleet. */
    describeSpotFleetInstances: bindOperation(
      describeSpotFleetInstancesOperation(),
    ),
    /** Describes the events for the specified Spot Fleet request during the specified time. */
    describeSpotFleetRequestHistory: bindOperation(
      describeSpotFleetRequestHistoryOperation(),
    ),
    /** Describes your Spot Fleet requests. This call returns one page. Use describeSpotFleetRequestsPages to read subsequent pages. */
    describeSpotFleetRequests: bindOperation(
      describeSpotFleetRequestsOperationDefinition,
    ),
    /** Describes the specified Spot Instance requests. This call returns one page. Use describeSpotInstanceRequestsPages to read subsequent pages. */
    describeSpotInstanceRequests: bindOperation(
      describeSpotInstanceRequestsOperationDefinition,
    ),
    /** Describes the Spot price history. For more information, see Spot Instance pricing history in the Amazon EC2 User Guide. This call returns one page. Use describeSpotPriceHistoryPages to read subsequent pages. */
    describeSpotPriceHistory: bindOperation(
      describeSpotPriceHistoryOperationDefinition,
    ),
    /** Describes the stale security group rules for security groups referenced across a VPC peering connection, transit gateway connection, or with a security group VPC association. Rules are stale when they reference a deleted security group. Rules can also be stale if they reference a security group in a peer VPC for which the VPC peering connection has been deleted, across a transit gateway where the transit gateway has been deleted (or the transit gateway security group referencing feature has been disabled), or if a security group VPC association has been disassociated. This call returns one page. Use describeStaleSecurityGroupsPages to read subsequent pages. */
    describeStaleSecurityGroups: bindOperation(
      describeStaleSecurityGroupsOperationDefinition,
    ),
    /** Describes the progress of the AMI store tasks. You can describe the store tasks for specified AMIs. If you don't specify the AMIs, you get a paginated list of store tasks from the last 31 days. This call returns one page. Use describeStoreImageTasksPages to read subsequent pages. */
    describeStoreImageTasks: bindOperation(
      describeStoreImageTasksOperationDefinition,
    ),
    /** Describes your subnets. The default is to describe all your subnets. Alternatively, you can specify specific subnet IDs or filter the results to include only the subnets that match specific criteria. This call returns one page. Use describeSubnetsPages to read subsequent pages. */
    describeSubnets: bindOperation(describeSubnetsOperationDefinition),
    /** Describes the specified tags for your EC2 resources. This call returns one page. Use describeTagsPages to read subsequent pages. */
    describeTags: bindOperation(describeTagsOperationDefinition),
    /** Describe traffic mirror filters that determine the traffic that is mirrored. */
    describeTrafficMirrorFilterRules: bindOperation(
      describeTrafficMirrorFilterRulesOperation(),
    ),
    /** Describes one or more Traffic Mirror filters. This call returns one page. Use describeTrafficMirrorFiltersPages to read subsequent pages. */
    describeTrafficMirrorFilters: bindOperation(
      describeTrafficMirrorFiltersOperationDefinition,
    ),
    /** Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are described. Alternatively, you can filter the results. This call returns one page. Use describeTrafficMirrorSessionsPages to read subsequent pages. */
    describeTrafficMirrorSessions: bindOperation(
      describeTrafficMirrorSessionsOperationDefinition,
    ),
    /** Information about one or more Traffic Mirror targets. This call returns one page. Use describeTrafficMirrorTargetsPages to read subsequent pages. */
    describeTrafficMirrorTargets: bindOperation(
      describeTrafficMirrorTargetsOperationDefinition,
    ),
    /** Describes one or more attachments between resources and transit gateways. By default, all attachments are described. Alternatively, you can filter the results by attachment ID, attachment state, resource ID, or resource owner. This call returns one page. Use describeTransitGatewayAttachmentsPages to read subsequent pages. */
    describeTransitGatewayAttachments: bindOperation(
      describeTransitGatewayAttachmentsOperationDefinition,
    ),
    /** Describes one or more Connect peers. This call returns one page. Use describeTransitGatewayConnectPeersPages to read subsequent pages. */
    describeTransitGatewayConnectPeers: bindOperation(
      describeTransitGatewayConnectPeersOperationDefinition,
    ),
    /** Describes one or more Connect attachments. This call returns one page. Use describeTransitGatewayConnectsPages to read subsequent pages. */
    describeTransitGatewayConnects: bindOperation(
      describeTransitGatewayConnectsOperationDefinition,
    ),
    /** Describes one or more transit gateway metering policies. */
    describeTransitGatewayMeteringPolicies: bindOperation(
      describeTransitGatewayMeteringPoliciesOperation(),
    ),
    /** Describes one or more transit gateway multicast domains. This call returns one page. Use describeTransitGatewayMulticastDomainsPages to read subsequent pages. */
    describeTransitGatewayMulticastDomains: bindOperation(
      describeTransitGatewayMulticastDomainsOperationDefinition,
    ),
    /** Describes your transit gateway peering attachments. This call returns one page. Use describeTransitGatewayPeeringAttachmentsPages to read subsequent pages. */
    describeTransitGatewayPeeringAttachments: bindOperation(
      describeTransitGatewayPeeringAttachmentsOperationDefinition,
    ),
    /** Describes one or more transit gateway route policy tables. This call returns one page. Use describeTransitGatewayPolicyTablesPages to read subsequent pages. */
    describeTransitGatewayPolicyTables: bindOperation(
      describeTransitGatewayPolicyTablesOperationDefinition,
    ),
    /** Describes one or more transit gateway route table advertisements. This call returns one page. Use describeTransitGatewayRouteTableAnnouncementsPages to read subsequent pages. */
    describeTransitGatewayRouteTableAnnouncements: bindOperation(
      describeTransitGatewayRouteTableAnnouncementsOperationDefinition,
    ),
    /** Describes one or more transit gateway route tables. By default, all transit gateway route tables are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewayRouteTablesPages to read subsequent pages. */
    describeTransitGatewayRouteTables: bindOperation(
      describeTransitGatewayRouteTablesOperationDefinition,
    ),
    /** Describes one or more VPC attachments. By default, all VPC attachments are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewayVpcAttachmentsPages to read subsequent pages. */
    describeTransitGatewayVpcAttachments: bindOperation(
      describeTransitGatewayVpcAttachmentsOperationDefinition,
    ),
    /** Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewaysPages to read subsequent pages. */
    describeTransitGateways: bindOperation(
      describeTransitGatewaysOperationDefinition,
    ),
    /** Describes one or more network interface trunk associations. This call returns one page. Use describeTrunkInterfaceAssociationsPages to read subsequent pages. */
    describeTrunkInterfaceAssociations: bindOperation(
      describeTrunkInterfaceAssociationsOperationDefinition,
    ),
    /** Describes the specified Amazon Web Services Verified Access endpoints. This call returns one page. Use describeVerifiedAccessEndpointsPages to read subsequent pages. */
    describeVerifiedAccessEndpoints: bindOperation(
      describeVerifiedAccessEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNatGatewaysPages: bindOperationPages(
      describeNatGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkAclsPages: bindOperationPages(
      describeNetworkAclsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInsightsAccessScopeAnalysesPages: bindOperationPages(
      describeNetworkInsightsAccessScopeAnalysesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInsightsAccessScopesPages: bindOperationPages(
      describeNetworkInsightsAccessScopesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInsightsAnalysesPages: bindOperationPages(
      describeNetworkInsightsAnalysesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInsightsPathsPages: bindOperationPages(
      describeNetworkInsightsPathsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInterfacePermissionsPages: bindOperationPages(
      describeNetworkInterfacePermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInterfacesPages: bindOperationPages(
      describeNetworkInterfacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePrefixListsPages: bindOperationPages(
      describePrefixListsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePrincipalIdFormatPages: bindOperationPages(
      describePrincipalIdFormatOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePublicIpv4PoolsPages: bindOperationPages(
      describePublicIpv4PoolsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplaceRootVolumeTasksPages: bindOperationPages(
      describeReplaceRootVolumeTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedInstancesModificationsPages: bindOperationPages(
      describeReservedInstancesModificationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedInstancesOfferingsPages: bindOperationPages(
      describeReservedInstancesOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRouteServerEndpointsPages: bindOperationPages(
      describeRouteServerEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRouteServerPeersPages: bindOperationPages(
      describeRouteServerPeersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRouteServersPages: bindOperationPages(
      describeRouteServersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRouteTablesPages: bindOperationPages(
      describeRouteTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeScheduledInstanceAvailabilityPages: bindOperationPages(
      describeScheduledInstanceAvailabilityOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeScheduledInstancesPages: bindOperationPages(
      describeScheduledInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecondaryInterfacesPages: bindOperationPages(
      describeSecondaryInterfacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecondaryNetworksPages: bindOperationPages(
      describeSecondaryNetworksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecondarySubnetsPages: bindOperationPages(
      describeSecondarySubnetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecurityGroupRulesPages: bindOperationPages(
      describeSecurityGroupRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecurityGroupVpcAssociationsPages: bindOperationPages(
      describeSecurityGroupVpcAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecurityGroupsPages: bindOperationPages(
      describeSecurityGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotTierStatusPages: bindOperationPages(
      describeSnapshotTierStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotsPages: bindOperationPages(
      describeSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSpotFleetRequestsPages: bindOperationPages(
      describeSpotFleetRequestsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSpotInstanceRequestsPages: bindOperationPages(
      describeSpotInstanceRequestsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSpotPriceHistoryPages: bindOperationPages(
      describeSpotPriceHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStaleSecurityGroupsPages: bindOperationPages(
      describeStaleSecurityGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStoreImageTasksPages: bindOperationPages(
      describeStoreImageTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSubnetsPages: bindOperationPages(
      describeSubnetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTagsPages: bindOperationPages(describeTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTrafficMirrorFiltersPages: bindOperationPages(
      describeTrafficMirrorFiltersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTrafficMirrorSessionsPages: bindOperationPages(
      describeTrafficMirrorSessionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTrafficMirrorTargetsPages: bindOperationPages(
      describeTrafficMirrorTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayAttachmentsPages: bindOperationPages(
      describeTransitGatewayAttachmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayConnectPeersPages: bindOperationPages(
      describeTransitGatewayConnectPeersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayConnectsPages: bindOperationPages(
      describeTransitGatewayConnectsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayMulticastDomainsPages: bindOperationPages(
      describeTransitGatewayMulticastDomainsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayPeeringAttachmentsPages: bindOperationPages(
      describeTransitGatewayPeeringAttachmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayPolicyTablesPages: bindOperationPages(
      describeTransitGatewayPolicyTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayRouteTableAnnouncementsPages: bindOperationPages(
      describeTransitGatewayRouteTableAnnouncementsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayRouteTablesPages: bindOperationPages(
      describeTransitGatewayRouteTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewayVpcAttachmentsPages: bindOperationPages(
      describeTransitGatewayVpcAttachmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTransitGatewaysPages: bindOperationPages(
      describeTransitGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTrunkInterfaceAssociationsPages: bindOperationPages(
      describeTrunkInterfaceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVerifiedAccessEndpointsPages: bindOperationPages(
      describeVerifiedAccessEndpointsOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup8 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const describeVerifiedAccessGroupsOperationDefinition =
    describeVerifiedAccessGroupsOperation();
  const describeVerifiedAccessInstanceLoggingConfigurationsOperationDefinition =
    describeVerifiedAccessInstanceLoggingConfigurationsOperation();
  const describeVerifiedAccessInstancesOperationDefinition =
    describeVerifiedAccessInstancesOperation();
  const describeVerifiedAccessTrustProvidersOperationDefinition =
    describeVerifiedAccessTrustProvidersOperation();
  const describeVolumeStatusOperationDefinition =
    describeVolumeStatusOperation();
  const describeVolumesOperationDefinition = describeVolumesOperation();
  const describeVolumesModificationsOperationDefinition =
    describeVolumesModificationsOperation();
  const describeVpcClassicLinkDnsSupportOperationDefinition =
    describeVpcClassicLinkDnsSupportOperation();
  const describeVpcEndpointConnectionNotificationsOperationDefinition =
    describeVpcEndpointConnectionNotificationsOperation();
  const describeVpcEndpointConnectionsOperationDefinition =
    describeVpcEndpointConnectionsOperation();
  const describeVpcEndpointServiceConfigurationsOperationDefinition =
    describeVpcEndpointServiceConfigurationsOperation();
  const describeVpcEndpointServicePermissionsOperationDefinition =
    describeVpcEndpointServicePermissionsOperation();
  const describeVpcEndpointsOperationDefinition =
    describeVpcEndpointsOperation();
  const describeVpcPeeringConnectionsOperationDefinition =
    describeVpcPeeringConnectionsOperation();
  const describeVpcsOperationDefinition = describeVpcsOperation();
  const describeVpnConcentratorsOperationDefinition =
    describeVpnConcentratorsOperation();
  return {
    /** Describes the specified Verified Access groups. This call returns one page. Use describeVerifiedAccessGroupsPages to read subsequent pages. */
    describeVerifiedAccessGroups: bindOperation(
      describeVerifiedAccessGroupsOperationDefinition,
    ),
    /** Describes the specified Amazon Web Services Verified Access instances. This call returns one page. Use describeVerifiedAccessInstanceLoggingConfigurationsPages to read subsequent pages. */
    describeVerifiedAccessInstanceLoggingConfigurations: bindOperation(
      describeVerifiedAccessInstanceLoggingConfigurationsOperationDefinition,
    ),
    /** Describes the specified Amazon Web Services Verified Access instances. This call returns one page. Use describeVerifiedAccessInstancesPages to read subsequent pages. */
    describeVerifiedAccessInstances: bindOperation(
      describeVerifiedAccessInstancesOperationDefinition,
    ),
    /** Describes the specified Amazon Web Services Verified Access trust providers. This call returns one page. Use describeVerifiedAccessTrustProvidersPages to read subsequent pages. */
    describeVerifiedAccessTrustProviders: bindOperation(
      describeVerifiedAccessTrustProvidersOperationDefinition,
    ),
    /** Describes the specified attribute of the specified volume. You can specify only one attribute at a time. */
    describeVolumeAttribute: bindOperation(describeVolumeAttributeOperation()),
    /** Describes the status of the specified volumes. Volume status provides the result of the checks performed on your volumes to determine events that can impair the performance of your volumes. The performance of a volume can be affected if an issue occurs on the volume's underlying host. If the volume's underlying host experiences a power outage or system issue, after the system is restored, there could be data inconsistencies on the volume. Volume events notify you if this occurs. Volume actions notify you if any action needs to be taken in response to the event. This call returns one page. Use describeVolumeStatusPages to read subsequent pages. */
    describeVolumeStatus: bindOperation(
      describeVolumeStatusOperationDefinition,
    ),
    /** Describes the specified EBS volumes or all of your EBS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
    describeVolumes: bindOperation(describeVolumesOperationDefinition),
    /** Describes the most recent volume modification request for the specified EBS volumes. This call returns one page. Use describeVolumesModificationsPages to read subsequent pages. */
    describeVolumesModifications: bindOperation(
      describeVolumesModificationsOperationDefinition,
    ),
    /** Describes the specified attribute of the specified VPC. You can specify only one attribute at a time. */
    describeVpcAttribute: bindOperation(describeVpcAttributeOperation()),
    /** Describe VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
    describeVpcBlockPublicAccessExclusions: bindOperation(
      describeVpcBlockPublicAccessExclusionsOperation(),
    ),
    /** Describe VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
    describeVpcBlockPublicAccessOptions: bindOperation(
      describeVpcBlockPublicAccessOptionsOperation(),
    ),
    /** This action is deprecated. */
    describeVpcClassicLink: bindOperation(describeVpcClassicLinkOperation()),
    /** This action is deprecated. This call returns one page. Use describeVpcClassicLinkDnsSupportPages to read subsequent pages. */
    describeVpcClassicLinkDnsSupport: bindOperation(
      describeVpcClassicLinkDnsSupportOperationDefinition,
    ),
    /** Describes one or more VPC Encryption Control configurations. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements You can filter the results to return information about specific encryption controls or VPCs. */
    describeVpcEncryptionControls: bindOperation(
      describeVpcEncryptionControlsOperation(),
    ),
    /** Describes the VPC resources, VPC endpoint services, Amazon Lattice services, or service networks associated with the VPC endpoint. */
    describeVpcEndpointAssociations: bindOperation(
      describeVpcEndpointAssociationsOperation(),
    ),
    /** Describes the connection notifications for VPC endpoints and VPC endpoint services. This call returns one page. Use describeVpcEndpointConnectionNotificationsPages to read subsequent pages. */
    describeVpcEndpointConnectionNotifications: bindOperation(
      describeVpcEndpointConnectionNotificationsOperationDefinition,
    ),
    /** Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance. This call returns one page. Use describeVpcEndpointConnectionsPages to read subsequent pages. */
    describeVpcEndpointConnections: bindOperation(
      describeVpcEndpointConnectionsOperationDefinition,
    ),
    /** Describes the VPC endpoint service configurations in your account (your services). This call returns one page. Use describeVpcEndpointServiceConfigurationsPages to read subsequent pages. */
    describeVpcEndpointServiceConfigurations: bindOperation(
      describeVpcEndpointServiceConfigurationsOperationDefinition,
    ),
    /** Describes the principals (service consumers) that are permitted to discover your VPC endpoint service. Principal ARNs with path components aren't supported. This call returns one page. Use describeVpcEndpointServicePermissionsPages to read subsequent pages. */
    describeVpcEndpointServicePermissions: bindOperation(
      describeVpcEndpointServicePermissionsOperationDefinition,
    ),
    /** Describes available services to which you can create a VPC endpoint. */
    describeVpcEndpointServices: bindOperation(
      describeVpcEndpointServicesOperation(),
    ),
    /** Describes your VPC endpoints. The default is to describe all your VPC endpoints. Alternatively, you can specify specific VPC endpoint IDs or filter the results to include only the VPC endpoints that match specific criteria. This call returns one page. Use describeVpcEndpointsPages to read subsequent pages. */
    describeVpcEndpoints: bindOperation(
      describeVpcEndpointsOperationDefinition,
    ),
    /** Describes your VPC peering connections. The default is to describe all your VPC peering connections. Alternatively, you can specify specific VPC peering connection IDs or filter the results to include only the VPC peering connections that match specific criteria. This call returns one page. Use describeVpcPeeringConnectionsPages to read subsequent pages. */
    describeVpcPeeringConnections: bindOperation(
      describeVpcPeeringConnectionsOperationDefinition,
    ),
    /** Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify specific VPC IDs or filter the results to include only the VPCs that match specific criteria. This call returns one page. Use describeVpcsPages to read subsequent pages. */
    describeVpcs: bindOperation(describeVpcsOperationDefinition),
    /** Describes one or more of your VPN concentrators. This call returns one page. Use describeVpnConcentratorsPages to read subsequent pages. */
    describeVpnConcentrators: bindOperation(
      describeVpnConcentratorsOperationDefinition,
    ),
    /** Describes one or more of your VPN connections. */
    describeVpnConnections: bindOperation(describeVpnConnectionsOperation()),
    /** Describes one or more of your virtual private gateways. */
    describeVpnGateways: bindOperation(describeVpnGatewaysOperation()),
    /** This action is deprecated. */
    detachClassicLinkVpc: bindOperation(detachClassicLinkVpcOperation()),
    /** Removes a watermark from the specified AMI. This is an idempotent operation. It succeeds even if the watermark does not exist on the image. */
    detachImageWatermark: bindOperation(detachImageWatermarkOperation()),
    /** Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses. Success means AWS accepted the request. */
    detachInternetGateway: bindOperation(detachInternetGatewayOperation()),
    /** Detaches a network interface from an instance. Success means AWS accepted the request. */
    detachNetworkInterface: bindOperation(detachNetworkInterfaceOperation()),
    /** Detaches the specified Amazon Web Services Verified Access trust provider from the specified Amazon Web Services Verified Access instance. */
    detachVerifiedAccessTrustProvider: bindOperation(
      detachVerifiedAccessTrustProviderOperation(),
    ),
    /** Detaches an EBS volume from an instance. Make sure to unmount any file systems on the device within your operating system before detaching the volume. Failure to do so can result in the volume becoming stuck in the busy state while detaching. If this happens, detachment can be delayed indefinitely until you unmount the volume, force detachment, reboot the instance, or all three. If an EBS volume is the root device of an instance, it can't be detached while the instance is running. To detach the root volume, stop the instance first. */
    detachVolume: bindOperation(detachVolumeOperation()),
    /** Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described). Success means AWS accepted the request. */
    detachVpnGateway: bindOperation(detachVpnGatewayOperation()),
    /** Disables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. */
    disableAddressTransfer: bindOperation(disableAddressTransferOperation()),
    /** Disables Allowed AMIs for your account in the specified Amazon Web Services Region. When set to disabled, the image criteria in your Allowed AMIs settings do not apply, and no restrictions are placed on AMI discoverability or usage. Users in your account can launch instances using any public AMI or AMI shared with your account. */
    disableAllowedImagesSettings: bindOperation(
      disableAllowedImagesSettingsOperation(),
    ),
    /** Disables suppression of application status checks for the specified instances. After suppression is disabled, health check results resume affecting the instance-level application status. You can specify a maximum of 100 instance IDs for each request. */
    disableApplicationStatusCheckSuppression: bindOperation(
      disableApplicationStatusCheckSuppressionOperation(),
    ),
    /** Disables Infrastructure Performance metric subscriptions. */
    disableAwsNetworkPerformanceMetricSubscription: bindOperation(
      disableAwsNetworkPerformanceMetricSubscriptionOperation(),
    ),
    /** Disables EC2 Capacity Manager for your account. This stops data ingestion and removes access to capacity analytics and optimization recommendations. Previously collected data is retained but no new data will be processed. */
    disableCapacityManager: bindOperation(disableCapacityManagerOperation()),
    /** Disables EBS encryption by default for your account in the current Region. */
    disableEbsEncryptionByDefault: bindOperation(
      disableEbsEncryptionByDefaultOperation(),
    ),
    /** Discontinue Windows fast launch for a Windows AMI, and clean up existing pre-provisioned snapshots. After you disable Windows fast launch, the AMI uses the standard launch process for each new instance. Amazon EC2 must remove all pre-provisioned snapshots before you can enable Windows fast launch again. */
    disableFastLaunch: bindOperation(disableFastLaunchOperation()),
    /** Disables fast snapshot restores for the specified snapshots in the specified Availability Zones. */
    disableFastSnapshotRestores: bindOperation(
      disableFastSnapshotRestoresOperation(),
    ),
    /** Sets the AMI state to disabled and removes all launch permissions from the AMI. A disabled AMI can't be used for instance launches. */
    disableImage: bindOperation(disableImageOperation()),
    /** Disables block public access for AMIs at the account level in the specified Amazon Web Services Region. This removes the block public access restriction from your account. With the restriction removed, you can publicly share your AMIs in the specified Amazon Web Services Region. */
    disableImageBlockPublicAccess: bindOperation(
      disableImageBlockPublicAccessOperation(),
    ),
    /** Cancels the deprecation of the specified AMI. */
    disableImageDeprecation: bindOperation(disableImageDeprecationOperation()),
    /** Disables deregistration protection for an AMI. When deregistration protection is disabled, the AMI can be deregistered. */
    disableImageDeregistrationProtection: bindOperation(
      disableImageDeregistrationProtectionOperation(),
    ),
    /** Disable Amazon EC2 instances running in an SQL Server High Availability cluster from SQL Server High Availability instance standby detection monitoring. Once disabled, Amazon Web Services no longer monitors the metadata for the instances to determine whether they are active or standby nodes in the SQL Server High Availability cluster. */
    disableInstanceSqlHaStandbyDetections: bindOperation(
      disableInstanceSqlHaStandbyDetectionsOperation(),
    ),
    /** Disable the IPAM account. For more information, see Enable integration with Organizations in the Amazon VPC IPAM User Guide. */
    disableIpamOrganizationAdminAccount: bindOperation(
      disableIpamOrganizationAdminAccountOperation(),
    ),
    /** Disables an IPAM policy. */
    disableIpamPolicy: bindOperation(disableIpamPolicyOperation()),
    /** Disables route propagation from a route server to a specified route table. */
    disableRouteServerPropagation: bindOperation(
      disableRouteServerPropagationOperation(),
    ),
    /** Disables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
    disableSerialConsoleAccess: bindOperation(
      disableSerialConsoleAccessOperation(),
    ),
    /** Disables the block public access for snapshots setting at the account level for the specified Amazon Web Services Region. After you disable block public access for snapshots in a Region, users can publicly share snapshots in that Region. */
    disableSnapshotBlockPublicAccess: bindOperation(
      disableSnapshotBlockPublicAccessOperation(),
    ),
    /** Disables the specified resource attachment from propagating routes to the specified propagation route table. */
    disableTransitGatewayRouteTablePropagation: bindOperation(
      disableTransitGatewayRouteTablePropagationOperation(),
    ),
    /** Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC. Success means AWS accepted the request. */
    disableVgwRoutePropagation: bindOperation(
      disableVgwRoutePropagationOperation(),
    ),
    /** This action is deprecated. */
    disableVpcClassicLink: bindOperation(disableVpcClassicLinkOperation()),
    /** This action is deprecated. */
    disableVpcClassicLinkDnsSupport: bindOperation(
      disableVpcClassicLinkDnsSupportOperation(),
    ),
    /** Disassociates an Elastic IP address from the instance or network interface it's associated with. Success means AWS accepted the request. */
    disassociateAddress: bindOperation(disassociateAddressOperation()),
    /** Disassociates an application status check from instances or tags. After disassociation, health monitoring stops for the affected instances. The following rules apply: */
    disassociateApplicationStatusCheck: bindOperation(
      disassociateApplicationStatusCheckOperation(),
    ),
    /** Cancels a pending request to assign billing of the unused capacity of a Capacity Reservation to a consumer account, or revokes a request that has already been accepted. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
    disassociateCapacityReservationBillingOwner: bindOperation(
      disassociateCapacityReservationBillingOwnerOperation(),
    ),
    /** Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens: */
    disassociateClientVpnTargetNetwork: bindOperation(
      disassociateClientVpnTargetNetworkOperation(),
    ),
    /** Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate. */
    disassociateEnclaveCertificateIamRole: bindOperation(
      disassociateEnclaveCertificateIamRoleOperation(),
    ),
    /** Disassociates an IAM instance profile from a running or stopped instance. */
    disassociateIamInstanceProfile: bindOperation(
      disassociateIamInstanceProfileOperation(),
    ),
    /** Disassociates one or more targets from an event window. */
    disassociateInstanceEventWindow: bindOperation(
      disassociateInstanceEventWindowOperation(),
    ),
    /** Remove the association between your Autonomous System Number (ASN) and your BYOIP CIDR. You may want to use this action to disassociate an ASN from a CIDR or if you want to swap ASNs. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
    disassociateIpamByoasn: bindOperation(disassociateIpamByoasnOperation()),
    /** Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
    disassociateIpamResourceDiscovery: bindOperation(
      disassociateIpamResourceDiscoveryOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVerifiedAccessGroupsPages: bindOperationPages(
      describeVerifiedAccessGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVerifiedAccessInstanceLoggingConfigurationsPages:
      bindOperationPages(
        describeVerifiedAccessInstanceLoggingConfigurationsOperationDefinition,
      ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVerifiedAccessInstancesPages: bindOperationPages(
      describeVerifiedAccessInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVerifiedAccessTrustProvidersPages: bindOperationPages(
      describeVerifiedAccessTrustProvidersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVolumeStatusPages: bindOperationPages(
      describeVolumeStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVolumesPages: bindOperationPages(
      describeVolumesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVolumesModificationsPages: bindOperationPages(
      describeVolumesModificationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcClassicLinkDnsSupportPages: bindOperationPages(
      describeVpcClassicLinkDnsSupportOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcEndpointConnectionNotificationsPages: bindOperationPages(
      describeVpcEndpointConnectionNotificationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcEndpointConnectionsPages: bindOperationPages(
      describeVpcEndpointConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcEndpointServiceConfigurationsPages: bindOperationPages(
      describeVpcEndpointServiceConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcEndpointServicePermissionsPages: bindOperationPages(
      describeVpcEndpointServicePermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcEndpointsPages: bindOperationPages(
      describeVpcEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcPeeringConnectionsPages: bindOperationPages(
      describeVpcPeeringConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcsPages: bindOperationPages(describeVpcsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpnConcentratorsPages: bindOperationPages(
      describeVpnConcentratorsOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup9 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const getAssociatedIpv6PoolCidrsOperationDefinition =
    getAssociatedIpv6PoolCidrsOperation();
  const getAwsNetworkPerformanceDataOperationDefinition =
    getAwsNetworkPerformanceDataOperation();
  const getCapacityManagerMetricDataOperationDefinition =
    getCapacityManagerMetricDataOperation();
  const getCapacityManagerMetricDimensionsOperationDefinition =
    getCapacityManagerMetricDimensionsOperation();
  const getCapacityManagerMonitoredTagKeysOperationDefinition =
    getCapacityManagerMonitoredTagKeysOperation();
  const getGroupsForCapacityReservationOperationDefinition =
    getGroupsForCapacityReservationOperation();
  return {
    /** Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot disassociate your primary EIP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
    disassociateNatGatewayAddress: bindOperation(
      disassociateNatGatewayAddressOperation(),
    ),
    /** Disassociates a route server from a VPC. */
    disassociateRouteServer: bindOperation(disassociateRouteServerOperation()),
    /** Disassociates a subnet or gateway from a route table. Success means AWS accepted the request. */
    disassociateRouteTable: bindOperation(disassociateRouteTableOperation()),
    /** Disassociates a security group from a VPC. You cannot disassociate the security group if any Elastic network interfaces in the associated VPC are still associated with the security group. Note that the disassociation is asynchronous and you can check the status of the request with DescribeSecurityGroupVpcAssociations. */
    disassociateSecurityGroupVpc: bindOperation(
      disassociateSecurityGroupVpcOperation(),
    ),
    /** Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
    disassociateSubnetCidrBlock: bindOperation(
      disassociateSubnetCidrBlockOperation(),
    ),
    /** Disassociates the specified subnets from the transit gateway multicast domain. */
    disassociateTransitGatewayMulticastDomain: bindOperation(
      disassociateTransitGatewayMulticastDomainOperation(),
    ),
    /** Removes the association between an an attachment and a policy table. */
    disassociateTransitGatewayPolicyTable: bindOperation(
      disassociateTransitGatewayPolicyTableOperation(),
    ),
    /** Disassociates a resource attachment from a transit gateway route table. */
    disassociateTransitGatewayRouteTable: bindOperation(
      disassociateTransitGatewayRouteTableOperation(),
    ),
    /** Removes an association between a branch network interface with a trunk network interface. */
    disassociateTrunkInterface: bindOperation(
      disassociateTrunkInterfaceOperation(),
    ),
    /** Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using DescribeVpcs. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
    disassociateVpcCidrBlock: bindOperation(
      disassociateVpcCidrBlockOperation(),
    ),
    /** Enables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. */
    enableAddressTransfer: bindOperation(enableAddressTransferOperation()),
    /** Enables Allowed AMIs for your account in the specified Amazon Web Services Region. Two values are accepted: */
    enableAllowedImagesSettings: bindOperation(
      enableAllowedImagesSettingsOperation(),
    ),
    /** Suppresses application status checks for the specified instances. While suppressed, health checks continue to run but do not affect the instance-level application status. The following rules apply: */
    enableApplicationStatusCheckSuppression: bindOperation(
      enableApplicationStatusCheckSuppressionOperation(),
    ),
    /** Enables Infrastructure Performance subscriptions. */
    enableAwsNetworkPerformanceMetricSubscription: bindOperation(
      enableAwsNetworkPerformanceMetricSubscriptionOperation(),
    ),
    /** Enables EC2 Capacity Manager for your account. This starts data ingestion for your EC2 capacity usage across On-Demand, Spot, and Capacity Reservations. Initial data processing may take several hours to complete. */
    enableCapacityManager: bindOperation(enableCapacityManagerOperation()),
    /** Enables EBS encryption by default for your account in the current Region. */
    enableEbsEncryptionByDefault: bindOperation(
      enableEbsEncryptionByDefaultOperation(),
    ),
    /** When you enable Windows fast launch for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency. */
    enableFastLaunch: bindOperation(enableFastLaunchOperation()),
    /** Enables fast snapshot restores for the specified snapshots in the specified Availability Zones. */
    enableFastSnapshotRestores: bindOperation(
      enableFastSnapshotRestoresOperation(),
    ),
    /** Re-enables a disabled AMI. The re-enabled AMI is marked as available and can be used for instance launches, appears in describe operations, and can be shared. Amazon Web Services accounts, organizations, and Organizational Units that lost access to the AMI when it was disabled do not regain access automatically. Once the AMI is available, it can be shared with them again. */
    enableImage: bindOperation(enableImageOperation()),
    /** Enables block public access for AMIs at the account level in the specified Amazon Web Services Region. This prevents the public sharing of your AMIs. However, if you already have public AMIs, they will remain publicly available. */
    enableImageBlockPublicAccess: bindOperation(
      enableImageBlockPublicAccessOperation(),
    ),
    /** Enables deprecation of the specified AMI at the specified date and time. */
    enableImageDeprecation: bindOperation(enableImageDeprecationOperation()),
    /** Enables deregistration protection for an AMI. When deregistration protection is enabled, the AMI can't be deregistered. */
    enableImageDeregistrationProtection: bindOperation(
      enableImageDeregistrationProtectionOperation(),
    ),
    /** Enable Amazon EC2 instances running in an SQL Server High Availability cluster for SQL Server High Availability instance standby detection monitoring. Once enabled, Amazon Web Services monitors the metadata for the instances to determine whether they are active or standby nodes in the SQL Server High Availability cluster. If the instances are determined to be standby failover nodes, Amazon Web Services automatically applies SQL Server licensing fee waiver for those instances. */
    enableInstanceSqlHaStandbyDetections: bindOperation(
      enableInstanceSqlHaStandbyDetectionsOperation(),
    ),
    /** Enables Resource Public Key Infrastructure (RPKI) on an existing IPAM internet registry association by providing BGP Public Key Infrastructure (BPKI) certificate details. After enabling, you can create Route Origin Authorizations (ROAs) for prefixes registered with the internet registry. */
    enableIpamInternetRegistryAssociation: bindOperation(
      enableIpamInternetRegistryAssociationOperation(),
    ),
    /** Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see Enable integration with Organizations in the Amazon VPC IPAM User Guide. */
    enableIpamOrganizationAdminAccount: bindOperation(
      enableIpamOrganizationAdminAccountOperation(),
    ),
    /** Enables an IPAM policy. */
    enableIpamPolicy: bindOperation(enableIpamPolicyOperation()),
    /** Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization. */
    enableReachabilityAnalyzerOrganizationSharing: bindOperation(
      enableReachabilityAnalyzerOrganizationSharingOperation(),
    ),
    /** Defines which route tables the route server can update with routes. */
    enableRouteServerPropagation: bindOperation(
      enableRouteServerPropagationOperation(),
    ),
    /** Enables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
    enableSerialConsoleAccess: bindOperation(
      enableSerialConsoleAccessOperation(),
    ),
    /** Enables or modifies the block public access for snapshots setting at the account level for the specified Amazon Web Services Region. After you enable block public access for snapshots in a Region, users can no longer request public sharing for snapshots in that Region. Snapshots that are already publicly shared are either treated as private or they remain publicly shared, depending on the State that you specify. */
    enableSnapshotBlockPublicAccess: bindOperation(
      enableSnapshotBlockPublicAccessOperation(),
    ),
    /** Enables the specified attachment to propagate routes to the specified propagation route table. */
    enableTransitGatewayRouteTablePropagation: bindOperation(
      enableTransitGatewayRouteTablePropagationOperation(),
    ),
    /** Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC. Success means AWS accepted the request. */
    enableVgwRoutePropagation: bindOperation(
      enableVgwRoutePropagationOperation(),
    ),
    /** Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent. Success means AWS accepted the request. */
    enableVolumeIO: bindOperation(enableVolumeIOOperation()),
    /** This action is deprecated. */
    enableVpcClassicLink: bindOperation(enableVpcClassicLinkOperation()),
    /** This action is deprecated. */
    enableVpcClassicLinkDnsSupport: bindOperation(
      enableVpcClassicLinkDnsSupportOperation(),
    ),
    /** Downloads the client certificate revocation list for the specified Client VPN endpoint. */
    exportClientVpnClientCertificateRevocationList: bindOperation(
      exportClientVpnClientCertificateRevocationListOperation(),
    ),
    /** Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint. */
    exportClientVpnClientConfiguration: bindOperation(
      exportClientVpnClientConfigurationOperation(),
    ),
    /** Exports an Amazon Machine Image (AMI) to a VM file. For more information, see Exporting a VM directly from an Amazon Machine Image (AMI) in the VM Import/Export User Guide. */
    exportImage: bindOperation(exportImageOperation()),
    /** Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range. */
    exportTransitGatewayRoutes: bindOperation(
      exportTransitGatewayRoutesOperation(),
    ),
    /** Exports the client configuration for a Verified Access instance. */
    exportVerifiedAccessInstanceClientConfiguration: bindOperation(
      exportVerifiedAccessInstanceClientConfigurationOperation(),
    ),
    /** Returns the currently negotiated security parameters for an active VPN tunnel, including IKE version, DH groups, encryption algorithms, and integrity algorithms. */
    getActiveVpnTunnelStatus: bindOperation(
      getActiveVpnTunnelStatusOperation(),
    ),
    /** Gets the current state of the Allowed AMIs setting and the list of Allowed AMIs criteria at the account level in the specified Region. */
    getAllowedImagesSettings: bindOperation(
      getAllowedImagesSettingsOperation(),
    ),
    /** Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key. */
    getAssociatedEnclaveCertificateIamRoles: bindOperation(
      getAssociatedEnclaveCertificateIamRolesOperation(),
    ),
    /** Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool. This call returns one page. Use getAssociatedIpv6PoolCidrsPages to read subsequent pages. */
    getAssociatedIpv6PoolCidrs: bindOperation(
      getAssociatedIpv6PoolCidrsOperationDefinition,
    ),
    /** Gets network performance data. This call returns one page. Use getAwsNetworkPerformanceDataPages to read subsequent pages. */
    getAwsNetworkPerformanceData: bindOperation(
      getAwsNetworkPerformanceDataOperationDefinition,
    ),
    /** Retrieves the current configuration and status of EC2 Capacity Manager for your account, including enablement status, Organizations access settings, and data ingestion status. */
    getCapacityManagerAttributes: bindOperation(
      getCapacityManagerAttributesOperation(),
    ),
    /** Retrieves capacity usage metrics for your EC2 resources. Returns time-series data for metrics like unused capacity, utilization rates, and costs across On-Demand, Spot, and Capacity Reservations. Data can be grouped and filtered by various dimensions such as region, account, and instance family. This call returns one page. Use getCapacityManagerMetricDataPages to read subsequent pages. */
    getCapacityManagerMetricData: bindOperation(
      getCapacityManagerMetricDataOperationDefinition,
    ),
    /** Retrieves the available dimension values for capacity metrics within a specified time range. This is useful for discovering what accounts, regions, instance families, and other dimensions have data available for filtering and grouping. This call returns one page. Use getCapacityManagerMetricDimensionsPages to read subsequent pages. */
    getCapacityManagerMetricDimensions: bindOperation(
      getCapacityManagerMetricDimensionsOperationDefinition,
    ),
    /** Retrieves the tag keys that are currently being monitored by EC2 Capacity Manager. Monitored tag keys are included as dimensions in capacity metric data, enabling you to group and filter metrics by tag values. This call returns one page. Use getCapacityManagerMonitoredTagKeysPages to read subsequent pages. */
    getCapacityManagerMonitoredTagKeys: bindOperation(
      getCapacityManagerMonitoredTagKeysOperationDefinition,
    ),
    /** Scores how well each instance type and Availability Zone combination can support a capacity request, based on current Amazon EC2 capacity. The response includes a score for each combination and an aggregate score for all combinations in the request. This action doesn't launch or reserve instances, and a score doesn't guarantee that a later launch will succeed. */
    getCapacityManagerSupportabilityScores: bindOperation(
      getCapacityManagerSupportabilityScoresOperation(),
    ),
    /** Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage. */
    getCapacityReservationUsage: bindOperation(
      getCapacityReservationUsageOperation(),
    ),
    /** Describes the authorization policy for a Client VPN endpoint. */
    getClientVpnEndpointAuthorizationPolicy: bindOperation(
      getClientVpnEndpointAuthorizationPolicyOperation(),
    ),
    /** Describes the allocations from the specified customer-owned address pool. */
    getCoipPoolUsage: bindOperation(getCoipPoolUsageOperation()),
    /** Gets the console output for the specified instance. For Linux instances, the instance console output displays the exact console output that would normally be displayed on a physical monitor attached to a computer. For Windows instances, the instance console output includes the last three system event log errors. */
    getConsoleOutput: bindOperation(getConsoleOutputOperation()),
    /** Retrieve a JPG-format screenshot of a running instance to help with troubleshooting. */
    getConsoleScreenshot: bindOperation(getConsoleScreenshotOperation()),
    /** Retrieves a summary of the account status report. */
    getDeclarativePoliciesReportSummary: bindOperation(
      getDeclarativePoliciesReportSummaryOperation(),
    ),
    /** Describes the default credit option for CPU usage of a burstable performance instance family. */
    getDefaultCreditSpecification: bindOperation(
      getDefaultCreditSpecificationOperation(),
    ),
    /** Describes the default KMS key for EBS encryption by default for your account in this Region. */
    getEbsDefaultKmsKeyId: bindOperation(getEbsDefaultKmsKeyIdOperation()),
    /** Describes whether EBS encryption by default is enabled for your account in the current Region. */
    getEbsEncryptionByDefault: bindOperation(
      getEbsEncryptionByDefaultOperation(),
    ),
    /** Gets the enabled IPAM policy. */
    getEnabledIpamPolicy: bindOperation(getEnabledIpamPolicyOperation()),
    /** Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following: */
    getFlowLogsIntegrationTemplate: bindOperation(
      getFlowLogsIntegrationTemplateOperation(),
    ),
    /** Lists the resource groups to which a Capacity Reservation has been added. This call returns one page. Use getGroupsForCapacityReservationPages to read subsequent pages. */
    getGroupsForCapacityReservation: bindOperation(
      getGroupsForCapacityReservationOperationDefinition,
    ),
    /** Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. */
    getHostReservationPurchasePreview: bindOperation(
      getHostReservationPurchasePreviewOperation(),
    ),
    /** Retrieves the ancestry chain of the specified AMI, tracing its lineage back to the root AMI. For more information, see AMI ancestry in Amazon EC2 User Guide. */
    getImageAncestry: bindOperation(getImageAncestryOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAssociatedIpv6PoolCidrsPages: bindOperationPages(
      getAssociatedIpv6PoolCidrsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAwsNetworkPerformanceDataPages: bindOperationPages(
      getAwsNetworkPerformanceDataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCapacityManagerMetricDataPages: bindOperationPages(
      getCapacityManagerMetricDataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCapacityManagerMetricDimensionsPages: bindOperationPages(
      getCapacityManagerMetricDimensionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCapacityManagerMonitoredTagKeysPages: bindOperationPages(
      getCapacityManagerMonitoredTagKeysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getGroupsForCapacityReservationPages: bindOperationPages(
      getGroupsForCapacityReservationOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup10 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const getImageFindingsOperationDefinition = getImageFindingsOperation();
  const getInstanceTypesFromInstanceRequirementsOperationDefinition =
    getInstanceTypesFromInstanceRequirementsOperation();
  const getIpamAddressHistoryOperationDefinition =
    getIpamAddressHistoryOperation();
  const getIpamDiscoveredAccountsOperationDefinition =
    getIpamDiscoveredAccountsOperation();
  const getIpamDiscoveredResourceCidrsOperationDefinition =
    getIpamDiscoveredResourceCidrsOperation();
  const getIpamPoolAllocationsOperationDefinition =
    getIpamPoolAllocationsOperation();
  const getIpamPoolCidrsOperationDefinition = getIpamPoolCidrsOperation();
  const getIpamPrefixListResolverRulesOperationDefinition =
    getIpamPrefixListResolverRulesOperation();
  const getIpamPrefixListResolverVersionEntriesOperationDefinition =
    getIpamPrefixListResolverVersionEntriesOperation();
  const getIpamPrefixListResolverVersionsOperationDefinition =
    getIpamPrefixListResolverVersionsOperation();
  const getIpamResourceCidrsOperationDefinition =
    getIpamResourceCidrsOperation();
  const getManagedPrefixListAssociationsOperationDefinition =
    getManagedPrefixListAssociationsOperation();
  const getManagedPrefixListEntriesOperationDefinition =
    getManagedPrefixListEntriesOperation();
  const getNetworkInsightsAccessScopeAnalysisFindingsOperationDefinition =
    getNetworkInsightsAccessScopeAnalysisFindingsOperation();
  const getSecurityGroupsForVpcOperationDefinition =
    getSecurityGroupsForVpcOperation();
  const getSpotPlacementScoresOperationDefinition =
    getSpotPlacementScoresOperation();
  const getTransitGatewayAttachmentPropagationsOperationDefinition =
    getTransitGatewayAttachmentPropagationsOperation();
  const getTransitGatewayMulticastDomainAssociationsOperationDefinition =
    getTransitGatewayMulticastDomainAssociationsOperation();
  const getTransitGatewayPolicyTableAssociationsOperationDefinition =
    getTransitGatewayPolicyTableAssociationsOperation();
  const getTransitGatewayPolicyTableEntriesOperationDefinition =
    getTransitGatewayPolicyTableEntriesOperation();
  const getTransitGatewayPrefixListReferencesOperationDefinition =
    getTransitGatewayPrefixListReferencesOperation();
  const getTransitGatewayRouteTableAssociationsOperationDefinition =
    getTransitGatewayRouteTableAssociationsOperation();
  const getTransitGatewayRouteTablePropagationsOperationDefinition =
    getTransitGatewayRouteTablePropagationsOperation();
  const getVpnConnectionDeviceTypesOperationDefinition =
    getVpnConnectionDeviceTypesOperation();
  const listImagesInRecycleBinOperationDefinition =
    listImagesInRecycleBinOperation();
  return {
    /** Gets the current state of block public access for AMIs at the account level in the specified Amazon Web Services Region. */
    getImageBlockPublicAccessState: bindOperation(
      getImageBlockPublicAccessStateOperation(),
    ),
    /** Describes the Amazon Inspector vulnerability findings for the specified AMI. This call returns one page. Use getImageFindingsPages to read subsequent pages. */
    getImageFindings: bindOperation(getImageFindingsOperationDefinition),
    /** Gets the default instance metadata service (IMDS) settings that are set at the account level in the specified Amazon Web Services Region. */
    getInstanceMetadataDefaults: bindOperation(
      getInstanceMetadataDefaultsOperation(),
    ),
    /** Gets the public endorsement key associated with the Nitro Trusted Platform Module (NitroTPM) for the specified instance. */
    getInstanceTpmEkPub: bindOperation(getInstanceTpmEkPubOperation()),
    /** Returns a list of instance types with the specified instance attributes. You can use the response to preview the instance types without launching instances. Note that the response does not consider capacity. This call returns one page. Use getInstanceTypesFromInstanceRequirementsPages to read subsequent pages. */
    getInstanceTypesFromInstanceRequirements: bindOperation(
      getInstanceTypesFromInstanceRequirementsOperationDefinition,
    ),
    /** A binary representation of the UEFI variable store. Only non-volatile variables are stored. This is a base64 encoded and zlib compressed binary value that must be properly encoded. */
    getInstanceUefiData: bindOperation(getInstanceUefiDataOperation()),
    /** Retrieve historical information about a CIDR within an IPAM scope. For more information, see View the history of IP addresses in the Amazon VPC IPAM User Guide. This call returns one page. Use getIpamAddressHistoryPages to read subsequent pages. */
    getIpamAddressHistory: bindOperation(
      getIpamAddressHistoryOperationDefinition,
    ),
    /** Gets IPAM discovered accounts. A discovered account is an Amazon Web Services account that is monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services Organizations, all accounts in the organization are discovered accounts. Only the IPAM account can get all discovered accounts in the organization. This call returns one page. Use getIpamDiscoveredAccountsPages to read subsequent pages. */
    getIpamDiscoveredAccounts: bindOperation(
      getIpamDiscoveredAccountsOperationDefinition,
    ),
    /** Gets the public IP addresses that have been discovered by IPAM. */
    getIpamDiscoveredPublicAddresses: bindOperation(
      getIpamDiscoveredPublicAddressesOperation(),
    ),
    /** Returns the resource CIDRs that are monitored as part of a resource discovery. A discovered resource is a resource CIDR monitored under a resource discovery. The following resources can be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses. This call returns one page. Use getIpamDiscoveredResourceCidrsPages to read subsequent pages. */
    getIpamDiscoveredResourceCidrs: bindOperation(
      getIpamDiscoveredResourceCidrsOperationDefinition,
    ),
    /** Retrieves Border Gateway Protocol (BGP) routes discovered by IPAM resource discovery for a specified Region. Use this operation to view the Bring Your Own IP (BYOIP) address ranges that are currently advertised through BGP. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamDiscoveredRoutes: bindOperation(getIpamDiscoveredRoutesOperation()),
    /** Retrieves Autonomous System Numbers (ASNs) registered with an internet registry for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamInternetRegistryAssociationAsns: bindOperation(
      getIpamInternetRegistryAssociationAsnsOperation(),
    ),
    /** Retrieves IP address CIDRs registered with an internet registry for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamInternetRegistryAssociationCidrs: bindOperation(
      getIpamInternetRegistryAssociationCidrsOperation(),
    ),
    /** Gets the allocation rules for an IPAM policy. */
    getIpamPolicyAllocationRules: bindOperation(
      getIpamPolicyAllocationRulesOperation(),
    ),
    /** Gets the Amazon Web Services Organizations targets for an IPAM policy. */
    getIpamPolicyOrganizationTargets: bindOperation(
      getIpamPolicyOrganizationTargetsOperation(),
    ),
    /** Get a list of all the CIDR allocations in an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. This call returns one page. Use getIpamPoolAllocationsPages to read subsequent pages. */
    getIpamPoolAllocations: bindOperation(
      getIpamPoolAllocationsOperationDefinition,
    ),
    /** Get the CIDRs provisioned to an IPAM pool. This call returns one page. Use getIpamPoolCidrsPages to read subsequent pages. */
    getIpamPoolCidrs: bindOperation(getIpamPoolCidrsOperationDefinition),
    /** Retrieves the CIDR selection rules for an IPAM prefix list resolver. Use this operation to view the business logic that determines which CIDRs are selected for synchronization with prefix lists. This call returns one page. Use getIpamPrefixListResolverRulesPages to read subsequent pages. */
    getIpamPrefixListResolverRules: bindOperation(
      getIpamPrefixListResolverRulesOperationDefinition,
    ),
    /** Retrieves the CIDR entries for a specific version of an IPAM prefix list resolver. This shows the actual CIDRs that were selected and synchronized at a particular point in time. This call returns one page. Use getIpamPrefixListResolverVersionEntriesPages to read subsequent pages. */
    getIpamPrefixListResolverVersionEntries: bindOperation(
      getIpamPrefixListResolverVersionEntriesOperationDefinition,
    ),
    /** Retrieves version information for an IPAM prefix list resolver. This call returns one page. Use getIpamPrefixListResolverVersionsPages to read subsequent pages. */
    getIpamPrefixListResolverVersions: bindOperation(
      getIpamPrefixListResolverVersionsOperationDefinition,
    ),
    /** Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. This call returns one page. Use getIpamResourceCidrsPages to read subsequent pages. */
    getIpamResourceCidrs: bindOperation(
      getIpamResourceCidrsOperationDefinition,
    ),
    /** Retrieves the current Route Origin Authorizations (ROAs) published to the RPKI for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamRouteOriginAuthorizations: bindOperation(
      getIpamRouteOriginAuthorizationsOperation(),
    ),
    /** Retrieves route protection findings for an IPAM. Route protection findings show the Resource Public Key Infrastructure (RPKI) validation status of your Bring Your Own IP (BYOIP) routes. Findings identify routes that have valid, invalid, or unknown validation states. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamRouteProtectionFindings: bindOperation(
      getIpamRouteProtectionFindingsOperation(),
    ),
    /** Retrieves the history of routing policy registration changes for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamRoutingPolicyRegistrationDeltas: bindOperation(
      getIpamRoutingPolicyRegistrationDeltasOperation(),
    ),
    /** Retrieves routing policy registrations for an IPAM internet registry association. Each registration represents a Route Origin Authorization (ROA) that has been created or is pending publication to the RPKI. We recommend using pagination to ensure that the operation returns quickly and successfully. */
    getIpamRoutingPolicyRegistrations: bindOperation(
      getIpamRoutingPolicyRegistrationsOperation(),
    ),
    /** Retrieves the configuration data of the specified instance. You can use this data to create a launch template. */
    getLaunchTemplateData: bindOperation(getLaunchTemplateDataOperation()),
    /** Gets information about the resources that are associated with the specified managed prefix list. This call returns one page. Use getManagedPrefixListAssociationsPages to read subsequent pages. */
    getManagedPrefixListAssociations: bindOperation(
      getManagedPrefixListAssociationsOperationDefinition,
    ),
    /** Gets information about the entries for a specified managed prefix list. This call returns one page. Use getManagedPrefixListEntriesPages to read subsequent pages. */
    getManagedPrefixListEntries: bindOperation(
      getManagedPrefixListEntriesOperationDefinition,
    ),
    /** Retrieves the managed resource visibility configuration for the account. The response indicates whether managed resources are hidden or visible by default. */
    getManagedResourceVisibility: bindOperation(
      getManagedResourceVisibilityOperation(),
    ),
    /** Gets the findings for the specified Network Access Scope analysis. This call returns one page. Use getNetworkInsightsAccessScopeAnalysisFindingsPages to read subsequent pages. */
    getNetworkInsightsAccessScopeAnalysisFindings: bindOperation(
      getNetworkInsightsAccessScopeAnalysisFindingsOperationDefinition,
    ),
    /** Gets the content for the specified Network Access Scope. */
    getNetworkInsightsAccessScopeContent: bindOperation(
      getNetworkInsightsAccessScopeContentOperation(),
    ),
    /** Retrieves the encrypted administrator password for a running Windows instance. */
    getPasswordData: bindOperation(getPasswordDataOperation()),
    /** Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use AcceptReservedInstancesExchangeQuote to perform the exchange. */
    getReservedInstancesExchangeQuote: bindOperation(
      getReservedInstancesExchangeQuoteOperation(),
    ),
    /** Gets information about the associations for the specified route server. */
    getRouteServerAssociations: bindOperation(
      getRouteServerAssociationsOperation(),
    ),
    /** Gets information about the route propagations for the specified route server. */
    getRouteServerPropagations: bindOperation(
      getRouteServerPropagationsOperation(),
    ),
    /** Gets the routing database for the specified route server. The Routing Information Base (RIB) serves as a database that stores all the routing information and network topology data collected by a router or routing system, such as routes learned from BGP peers. The RIB is constantly updated as new routing information is received or existing routes change. This ensures that the route server always has the most current view of the network topology and can make optimal routing decisions. */
    getRouteServerRoutingDatabase: bindOperation(
      getRouteServerRoutingDatabaseOperation(),
    ),
    /** Gets security groups that can be associated by the Amazon Web Services account making the request with network interfaces in the specified VPC. This call returns one page. Use getSecurityGroupsForVpcPages to read subsequent pages. */
    getSecurityGroupsForVpc: bindOperation(
      getSecurityGroupsForVpcOperationDefinition,
    ),
    /** Retrieves the access status of your account to the EC2 serial console of all instances. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
    getSerialConsoleAccessStatus: bindOperation(
      getSerialConsoleAccessStatusOperation(),
    ),
    /** Gets the current state of block public access for snapshots setting for the account and Region. */
    getSnapshotBlockPublicAccessState: bindOperation(
      getSnapshotBlockPublicAccessStateOperation(),
    ),
    /** Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements. This call returns one page. Use getSpotPlacementScoresPages to read subsequent pages. */
    getSpotPlacementScores: bindOperation(
      getSpotPlacementScoresOperationDefinition,
    ),
    /** Gets information about the subnet CIDR reservations. */
    getSubnetCidrReservations: bindOperation(
      getSubnetCidrReservationsOperation(),
    ),
    /** Describes the NAT configuration for the specified transit gateway attachment. Only the owner of the transit gateway can describe the NAT configuration. */
    getTransitGatewayAttachmentNatConfiguration: bindOperation(
      getTransitGatewayAttachmentNatConfigurationOperation(),
    ),
    /** Lists the route tables to which the specified resource attachment propagates routes. This call returns one page. Use getTransitGatewayAttachmentPropagationsPages to read subsequent pages. */
    getTransitGatewayAttachmentPropagations: bindOperation(
      getTransitGatewayAttachmentPropagationsOperationDefinition,
    ),
    /** Retrieves the entries for a transit gateway metering policy. */
    getTransitGatewayMeteringPolicyEntries: bindOperation(
      getTransitGatewayMeteringPolicyEntriesOperation(),
    ),
    /** Gets information about the associations for the transit gateway multicast domain. This call returns one page. Use getTransitGatewayMulticastDomainAssociationsPages to read subsequent pages. */
    getTransitGatewayMulticastDomainAssociations: bindOperation(
      getTransitGatewayMulticastDomainAssociationsOperationDefinition,
    ),
    /** Gets a list of the transit gateway policy table associations. This call returns one page. Use getTransitGatewayPolicyTableAssociationsPages to read subsequent pages. */
    getTransitGatewayPolicyTableAssociations: bindOperation(
      getTransitGatewayPolicyTableAssociationsOperationDefinition,
    ),
    /** Returns a list of transit gateway policy table entries. This call returns one page. Use getTransitGatewayPolicyTableEntriesPages to read subsequent pages. */
    getTransitGatewayPolicyTableEntries: bindOperation(
      getTransitGatewayPolicyTableEntriesOperationDefinition,
    ),
    /** Gets information about the prefix list references in a specified transit gateway route table. This call returns one page. Use getTransitGatewayPrefixListReferencesPages to read subsequent pages. */
    getTransitGatewayPrefixListReferences: bindOperation(
      getTransitGatewayPrefixListReferencesOperationDefinition,
    ),
    /** Gets information about the associations for the specified transit gateway route table. This call returns one page. Use getTransitGatewayRouteTableAssociationsPages to read subsequent pages. */
    getTransitGatewayRouteTableAssociations: bindOperation(
      getTransitGatewayRouteTableAssociationsOperationDefinition,
    ),
    /** Gets information about the route table propagations for the specified transit gateway route table. This call returns one page. Use getTransitGatewayRouteTablePropagationsPages to read subsequent pages. */
    getTransitGatewayRouteTablePropagations: bindOperation(
      getTransitGatewayRouteTablePropagationsOperationDefinition,
    ),
    /** Get the Verified Access policy associated with the endpoint. */
    getVerifiedAccessEndpointPolicy: bindOperation(
      getVerifiedAccessEndpointPolicyOperation(),
    ),
    /** Gets the targets for the specified network CIDR endpoint for Verified Access. */
    getVerifiedAccessEndpointTargets: bindOperation(
      getVerifiedAccessEndpointTargetsOperation(),
    ),
    /** Shows the contents of the Verified Access policy associated with the group. */
    getVerifiedAccessGroupPolicy: bindOperation(
      getVerifiedAccessGroupPolicyOperation(),
    ),
    /** Gets information about resources in a VPC that are blocking encryption enforcement. */
    getVpcResourcesBlockingEncryptionEnforcement: bindOperation(
      getVpcResourcesBlockingEncryptionEnforcementOperation(),
    ),
    /** Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection. */
    getVpnConnectionDeviceSampleConfiguration: bindOperation(
      getVpnConnectionDeviceSampleConfigurationOperation(),
    ),
    /** Obtain a list of customer gateway devices for which sample configuration files can be provided. The request has no additional parameters. You can also see the list of device types with sample configuration files available under Your customer gateway device in the Amazon Web Services Site-to-Site VPN User Guide. This call returns one page. Use getVpnConnectionDeviceTypesPages to read subsequent pages. */
    getVpnConnectionDeviceTypes: bindOperation(
      getVpnConnectionDeviceTypesOperationDefinition,
    ),
    /** Get details of available tunnel endpoint maintenance. */
    getVpnTunnelReplacementStatus: bindOperation(
      getVpnTunnelReplacementStatusOperation(),
    ),
    /** Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list. */
    importClientVpnClientCertificateRevocationList: bindOperation(
      importClientVpnClientCertificateRevocationListOperation(),
    ),
    /** To import your virtual machines (VMs) with a console-based experience, you can use the Import virtual machine images to Amazon Web Services template in the Migration Hub Orchestrator console. For more information, see the Migration Hub Orchestrator User Guide . */
    importImage: bindOperation(importImageOperation()),
    /** We recommend that you use the ImportImage API instead. For more information, see Importing a VM as an image using VM Import/Export in the VM Import/Export User Guide. */
    importInstance: bindOperation(importInstanceOperation()),
    /** Imports the public key from an RSA or ED25519 key pair that you created using a third-party tool. You give Amazon Web Services only the public key. The private key is never transferred between you and Amazon Web Services. */
    importKeyPair: bindOperation(importKeyPairOperation()),
    /** Imports a disk into an EBS snapshot. */
    importSnapshot: bindOperation(importSnapshotOperation()),
    /** This API action supports only single-volume VMs. To import multi-volume VMs, use ImportImage instead. To import a disk to a snapshot, use ImportSnapshot instead. */
    importVolume: bindOperation(importVolumeOperation()),
    /** Lists one or more AMIs that are currently in the Recycle Bin. For more information, see Recycle Bin in the Amazon EC2 User Guide. This call returns one page. Use listImagesInRecycleBinPages to read subsequent pages. */
    listImagesInRecycleBin: bindOperation(
      listImagesInRecycleBinOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getImageFindingsPages: bindOperationPages(
      getImageFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInstanceTypesFromInstanceRequirementsPages: bindOperationPages(
      getInstanceTypesFromInstanceRequirementsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamAddressHistoryPages: bindOperationPages(
      getIpamAddressHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamDiscoveredAccountsPages: bindOperationPages(
      getIpamDiscoveredAccountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamDiscoveredResourceCidrsPages: bindOperationPages(
      getIpamDiscoveredResourceCidrsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamPoolAllocationsPages: bindOperationPages(
      getIpamPoolAllocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamPoolCidrsPages: bindOperationPages(
      getIpamPoolCidrsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamPrefixListResolverRulesPages: bindOperationPages(
      getIpamPrefixListResolverRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamPrefixListResolverVersionEntriesPages: bindOperationPages(
      getIpamPrefixListResolverVersionEntriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamPrefixListResolverVersionsPages: bindOperationPages(
      getIpamPrefixListResolverVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getIpamResourceCidrsPages: bindOperationPages(
      getIpamResourceCidrsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getManagedPrefixListAssociationsPages: bindOperationPages(
      getManagedPrefixListAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getManagedPrefixListEntriesPages: bindOperationPages(
      getManagedPrefixListEntriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getNetworkInsightsAccessScopeAnalysisFindingsPages: bindOperationPages(
      getNetworkInsightsAccessScopeAnalysisFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSecurityGroupsForVpcPages: bindOperationPages(
      getSecurityGroupsForVpcOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSpotPlacementScoresPages: bindOperationPages(
      getSpotPlacementScoresOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayAttachmentPropagationsPages: bindOperationPages(
      getTransitGatewayAttachmentPropagationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayMulticastDomainAssociationsPages: bindOperationPages(
      getTransitGatewayMulticastDomainAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayPolicyTableAssociationsPages: bindOperationPages(
      getTransitGatewayPolicyTableAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayPolicyTableEntriesPages: bindOperationPages(
      getTransitGatewayPolicyTableEntriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayPrefixListReferencesPages: bindOperationPages(
      getTransitGatewayPrefixListReferencesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayRouteTableAssociationsPages: bindOperationPages(
      getTransitGatewayRouteTableAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTransitGatewayRouteTablePropagationsPages: bindOperationPages(
      getTransitGatewayRouteTablePropagationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getVpnConnectionDeviceTypesPages: bindOperationPages(
      getVpnConnectionDeviceTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagesInRecycleBinPages: bindOperationPages(
      listImagesInRecycleBinOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup11 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const listSnapshotsInRecycleBinOperationDefinition =
    listSnapshotsInRecycleBinOperation();
  return {
    /** Lists one or more snapshots that are currently in the Recycle Bin. This call returns one page. Use listSnapshotsInRecycleBinPages to read subsequent pages. */
    listSnapshotsInRecycleBin: bindOperation(
      listSnapshotsInRecycleBinOperationDefinition,
    ),
    /** Lists one or more volumes that are currently in the Recycle Bin. */
    listVolumesInRecycleBin: bindOperation(listVolumesInRecycleBinOperation()),
    /** Locks an Amazon EBS snapshot in either governance or compliance mode to protect it against accidental or malicious deletions for a specific duration. A locked snapshot can't be deleted. */
    lockSnapshot: bindOperation(lockSnapshotOperation()),
    /** Modifies the account-level VPC Encryption Control configuration. This sets the encryption control mode and resource exclusions that apply to the VPCs in your account. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements. */
    modifyAccountVpcEncryptionControl: bindOperation(
      modifyAccountVpcEncryptionControlOperation(),
    ),
    /** Modifies an attribute of the specified Elastic IP address. For requirements, see Using reverse DNS for email applications. */
    modifyAddressAttribute: bindOperation(modifyAddressAttributeOperation()),
    /** Modifies an existing application status check. You can update the protocol, port, path, thresholds, and other configuration settings. The following rules apply: */
    modifyApplicationStatusCheck: bindOperation(
      modifyApplicationStatusCheckOperation(),
    ),
    /** Changes the opt-in status of the specified zone group for your account. */
    modifyAvailabilityZoneGroup: bindOperation(
      modifyAvailabilityZoneGroupOperation(),
    ),
    /** Modifies a Capacity Reservation's capacity, instance eligibility, and the conditions under which it is to be released. You can't modify a Capacity Reservation's instance type, EBS optimization, platform, instance store settings, Availability Zone, or tenancy. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes. For more information, see Modify an active Capacity Reservation. */
    modifyCapacityReservation: bindOperation(
      modifyCapacityReservationOperation(),
    ),
    /** Modifies a Capacity Reservation Fleet. */
    modifyCapacityReservationFleet: bindOperation(
      modifyCapacityReservationFleetOperation(),
    ),
    /** Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections. */
    modifyClientVpnEndpoint: bindOperation(modifyClientVpnEndpointOperation()),
    /** Creates or updates the authorization policy for a Client VPN endpoint. A Client VPN endpoint can have one authorization policy. If a policy already exists for the endpoint, the values that you specify replace the corresponding values in the existing policy, and values that you do not specify remain unchanged. */
    modifyClientVpnEndpointAuthorizationPolicy: bindOperation(
      modifyClientVpnEndpointAuthorizationPolicyOperation(),
    ),
    /** Modifies the default credit option for CPU usage of burstable performance instances. The default credit option is set at the account level per Amazon Web Services Region, and is specified per instance family. All new burstable performance instances in the account launch using the default credit option. */
    modifyDefaultCreditSpecification: bindOperation(
      modifyDefaultCreditSpecificationOperation(),
    ),
    /** Changes the default KMS key for EBS encryption by default for your account in this Region. */
    modifyEbsDefaultKmsKeyId: bindOperation(
      modifyEbsDefaultKmsKeyIdOperation(),
    ),
    /** Modifies the specified EC2 Fleet. */
    modifyFleet: bindOperation(modifyFleetOperation()),
    /** Modifies the specified attribute of the specified Amazon FPGA Image (AFI). */
    modifyFpgaImageAttribute: bindOperation(
      modifyFpgaImageAttributeOperation(),
    ),
    /** Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of host but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled. */
    modifyHosts: bindOperation(modifyHostsOperation()),
    /** Modifies the ID format for the specified resource on a per-Region basis. You can specify that resources should receive longer IDs (17-character IDs) when they are created. Success means AWS accepted the request. */
    modifyIdFormat: bindOperation(modifyIdFormatOperation()),
    /** Modifies the ID format of a resource for a specified IAM user, IAM role, or the root user for an account; or all IAM users, IAM roles, and the root user for an account. You can specify that resources should receive longer IDs (17-character IDs) when they are created. Success means AWS accepted the request. */
    modifyIdentityIdFormat: bindOperation(modifyIdentityIdFormatOperation()),
    /** Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time. Success means AWS accepted the request. */
    modifyImageAttribute: bindOperation(modifyImageAttributeOperation()),
    /** Modifies the specified attribute of the specified instance. You can specify only one attribute at a time. Success means AWS accepted the request. */
    modifyInstanceAttribute: bindOperation(modifyInstanceAttributeOperation()),
    /** Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any open Capacity Reservation with matching attributes, run in On-Demand Instance capacity, or only run in a Capacity Reservation. */
    modifyInstanceCapacityReservationAttributes: bindOperation(
      modifyInstanceCapacityReservationAttributesOperation(),
    ),
    /** Modifies the specified EC2 Instance Connect Endpoint. */
    modifyInstanceConnectEndpoint: bindOperation(
      modifyInstanceConnectEndpointOperation(),
    ),
    /** By default, all vCPUs for the instance type are active when you launch an instance. When you configure the number of active vCPUs for the instance, it can help you save on licensing costs and optimize performance. The base cost of the instance remains unchanged. */
    modifyInstanceCpuOptions: bindOperation(
      modifyInstanceCpuOptionsOperation(),
    ),
    /** Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are standard and unlimited. */
    modifyInstanceCreditSpecification: bindOperation(
      modifyInstanceCreditSpecificationOperation(),
    ),
    /** Modifies the start time for a scheduled Amazon EC2 instance event. */
    modifyInstanceEventStartTime: bindOperation(
      modifyInstanceEventStartTimeOperation(),
    ),
    /** Modifies the specified event window. */
    modifyInstanceEventWindow: bindOperation(
      modifyInstanceEventWindowOperation(),
    ),
    /** Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see Simplified automatic recovery. */
    modifyInstanceMaintenanceOptions: bindOperation(
      modifyInstanceMaintenanceOptionsOperation(),
    ),
    /** Modifies the default instance metadata service (IMDS) settings at the account level in the specified Amazon Web Services Region. */
    modifyInstanceMetadataDefaults: bindOperation(
      modifyInstanceMetadataDefaultsOperation(),
    ),
    /** Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see Instance metadata and user data in the Amazon EC2 User Guide. */
    modifyInstanceMetadataOptions: bindOperation(
      modifyInstanceMetadataOptionsOperation(),
    ),
    /** Change the configuration of the network performance options for an existing instance. */
    modifyInstanceNetworkPerformanceOptions: bindOperation(
      modifyInstanceNetworkPerformanceOptionsOperation(),
    ),
    /** Modifies the placement attributes for a specified instance. You can do the following: */
    modifyInstancePlacement: bindOperation(modifyInstancePlacementOperation()),
    /** Modify the configurations of an IPAM. */
    modifyIpam: bindOperation(modifyIpamOperation()),
    /** Modifies the allocation rules in an IPAM policy. */
    modifyIpamPolicyAllocationRules: bindOperation(
      modifyIpamPolicyAllocationRulesOperation(),
    ),
    /** Modify the configurations of an IPAM pool. */
    modifyIpamPool: bindOperation(modifyIpamPoolOperation()),
    /** Modifies the description of an IPAM pool allocation. For more information, see Modify an IPAM pool allocation in the Amazon VPC IPAM User Guide. */
    modifyIpamPoolAllocation: bindOperation(
      modifyIpamPoolAllocationOperation(),
    ),
    /** Modifies an IPAM prefix list resolver. You can update the description and CIDR selection rules. Changes to rules will trigger re-evaluation and potential updates to associated prefix lists. */
    modifyIpamPrefixListResolver: bindOperation(
      modifyIpamPrefixListResolverOperation(),
    ),
    /** Modifies an IPAM prefix list resolver target. You can update version tracking settings and the desired version of the target prefix list. */
    modifyIpamPrefixListResolverTarget: bindOperation(
      modifyIpamPrefixListResolverTargetOperation(),
    ),
    /** Modify a resource CIDR. You can use this action to transfer resource CIDRs between scopes and ignore resource CIDRs that you do not want to manage. If set to false, the resource will not be tracked for overlap, it cannot be auto-imported into a pool, and it will be removed from any pool it has an allocation in. */
    modifyIpamResourceCidr: bindOperation(modifyIpamResourceCidrOperation()),
    /** Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
    modifyIpamResourceDiscovery: bindOperation(
      modifyIpamResourceDiscoveryOperation(),
    ),
    /** Modifies an existing routing policy registration. You can update the authorized ASNs, maximum prefix length, and other properties of a Route Origin Authorization (ROA). */
    modifyIpamRoutingPolicyRegistration: bindOperation(
      modifyIpamRoutingPolicyRegistrationOperation(),
    ),
    /** Modify an IPAM scope. */
    modifyIpamScope: bindOperation(modifyIpamScopeOperation()),
    /** Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified. */
    modifyLaunchTemplate: bindOperation(modifyLaunchTemplateOperation()),
    /** Modifies the specified local gateway route. */
    modifyLocalGatewayRoute: bindOperation(modifyLocalGatewayRouteOperation()),
    /** Modifies the specified managed prefix list. */
    modifyManagedPrefixList: bindOperation(modifyManagedPrefixListOperation()),
    /** Modifies the managed resource visibility configuration for the account. Use this operation to control whether managed resources are hidden or visible by default. Visibility settings are account-wide and affect all IAM principals uniformly. Hidden resources remain fully operational and billable. */
    modifyManagedResourceVisibility: bindOperation(
      modifyManagedResourceVisibilityOperation(),
    ),
    /** Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance. Success means AWS accepted the request. */
    modifyNetworkInterfaceAttribute: bindOperation(
      modifyNetworkInterfaceAttributeOperation(),
    ),
    /** Modifies the options for instance hostnames for the specified instance. */
    modifyPrivateDnsNameOptions: bindOperation(
      modifyPrivateDnsNameOptionsOperation(),
    ),
    /** Modify public hostname options for a network interface. For more information, see EC2 instance hostnames, DNS names, and domains in the Amazon EC2 User Guide. */
    modifyPublicIpDnsNameOptions: bindOperation(
      modifyPublicIpDnsNameOptionsOperation(),
    ),
    /** Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type. */
    modifyReservedInstances: bindOperation(modifyReservedInstancesOperation()),
    /** Modifies the configuration of an existing route server. */
    modifyRouteServer: bindOperation(modifyRouteServerOperation()),
    /** Modifies the rules of a security group. */
    modifySecurityGroupRules: bindOperation(
      modifySecurityGroupRulesOperation(),
    ),
    /** Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot's list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation. Success means AWS accepted the request. */
    modifySnapshotAttribute: bindOperation(modifySnapshotAttributeOperation()),
    /** Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see Archive Amazon EBS snapshots in the Amazon EBS User Guide. */
    modifySnapshotTier: bindOperation(modifySnapshotTierOperation()),
    /** Modifies the specified Spot Fleet request. */
    modifySpotFleetRequest: bindOperation(modifySpotFleetRequestOperation()),
    /** Modifies a subnet attribute. You can only modify one attribute at a time. Success means AWS accepted the request. */
    modifySubnetAttribute: bindOperation(modifySubnetAttributeOperation()),
    /** Allows or restricts mirroring network services. */
    modifyTrafficMirrorFilterNetworkServices: bindOperation(
      modifyTrafficMirrorFilterNetworkServicesOperation(),
    ),
    /** Modifies the specified Traffic Mirror rule. */
    modifyTrafficMirrorFilterRule: bindOperation(
      modifyTrafficMirrorFilterRuleOperation(),
    ),
    /** Modifies a Traffic Mirror session. */
    modifyTrafficMirrorSession: bindOperation(
      modifyTrafficMirrorSessionOperation(),
    ),
    /** Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified. */
    modifyTransitGateway: bindOperation(modifyTransitGatewayOperation()),
    /** Modifies the NAT configuration for the specified transit gateway attachment. Use this operation to do the following: */
    modifyTransitGatewayAttachmentNatConfiguration: bindOperation(
      modifyTransitGatewayAttachmentNatConfigurationOperation(),
    ),
    /** Modifies a transit gateway metering policy. */
    modifyTransitGatewayMeteringPolicy: bindOperation(
      modifyTransitGatewayMeteringPolicyOperation(),
    ),
    /** Modifies the specified transit gateway policy table entry. */
    modifyTransitGatewayPolicyTableEntry: bindOperation(
      modifyTransitGatewayPolicyTableEntryOperation(),
    ),
    /** Modifies a reference (route) to a prefix list in a specified transit gateway route table. */
    modifyTransitGatewayPrefixListReference: bindOperation(
      modifyTransitGatewayPrefixListReferenceOperation(),
    ),
    /** Modifies the specified VPC attachment. */
    modifyTransitGatewayVpcAttachment: bindOperation(
      modifyTransitGatewayVpcAttachmentOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSnapshotsInRecycleBinPages: bindOperationPages(
      listSnapshotsInRecycleBinOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup12 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
    /** Modifies the configuration of the specified Amazon Web Services Verified Access endpoint. */
    modifyVerifiedAccessEndpoint: bindOperation(
      modifyVerifiedAccessEndpointOperation(),
    ),
    /** Modifies the specified Amazon Web Services Verified Access endpoint policy. */
    modifyVerifiedAccessEndpointPolicy: bindOperation(
      modifyVerifiedAccessEndpointPolicyOperation(),
    ),
    /** Modifies the specified Amazon Web Services Verified Access group configuration. */
    modifyVerifiedAccessGroup: bindOperation(
      modifyVerifiedAccessGroupOperation(),
    ),
    /** Modifies the specified Amazon Web Services Verified Access group policy. */
    modifyVerifiedAccessGroupPolicy: bindOperation(
      modifyVerifiedAccessGroupPolicyOperation(),
    ),
    /** Modifies the configuration of the specified Amazon Web Services Verified Access instance. */
    modifyVerifiedAccessInstance: bindOperation(
      modifyVerifiedAccessInstanceOperation(),
    ),
    /** Modifies the logging configuration for the specified Amazon Web Services Verified Access instance. */
    modifyVerifiedAccessInstanceLoggingConfiguration: bindOperation(
      modifyVerifiedAccessInstanceLoggingConfigurationOperation(),
    ),
    /** Modifies the configuration of the specified Amazon Web Services Verified Access trust provider. */
    modifyVerifiedAccessTrustProvider: bindOperation(
      modifyVerifiedAccessTrustProviderOperation(),
    ),
    /** You can modify several parameters of an existing EBS volume, including volume size, volume type, and IOPS capacity. If your EBS volume is attached to a current-generation EC2 instance type, you might be able to apply these changes without stopping the instance or detaching the volume from it. For more information about modifying EBS volumes, see Amazon EBS Elastic Volumes in the Amazon EBS User Guide. */
    modifyVolume: bindOperation(modifyVolumeOperation()),
    /** Modifies a volume attribute. Success means AWS accepted the request. */
    modifyVolumeAttribute: bindOperation(modifyVolumeAttributeOperation()),
    /** Modifies the specified attribute of the specified VPC. Success means AWS accepted the request. */
    modifyVpcAttribute: bindOperation(modifyVpcAttributeOperation()),
    /** Modify VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. */
    modifyVpcBlockPublicAccessExclusion: bindOperation(
      modifyVpcBlockPublicAccessExclusionOperation(),
    ),
    /** Modify VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
    modifyVpcBlockPublicAccessOptions: bindOperation(
      modifyVpcBlockPublicAccessOptionsOperation(),
    ),
    /** Modifies the encryption control configuration for a VPC. You can update the encryption mode and exclusion settings for various gateway types and peering connections. */
    modifyVpcEncryptionControl: bindOperation(
      modifyVpcEncryptionControlOperation(),
    ),
    /** Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the Amazon Web Services PrivateLink Guide. */
    modifyVpcEndpoint: bindOperation(modifyVpcEndpointOperation()),
    /** Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. */
    modifyVpcEndpointConnectionNotification: bindOperation(
      modifyVpcEndpointConnectionNotificationOperation(),
    ),
    /** Modifies the billing account for VPC endpoint usage/charges. */
    modifyVpcEndpointPayerResponsibility: bindOperation(
      modifyVpcEndpointPayerResponsibilityOperation(),
    ),
    /** Modifies the attributes of the specified VPC endpoint service configuration. */
    modifyVpcEndpointServiceConfiguration: bindOperation(
      modifyVpcEndpointServiceConfigurationOperation(),
    ),
    /** Modifies the payer responsibility for your VPC endpoint service. */
    modifyVpcEndpointServicePayerResponsibility: bindOperation(
      modifyVpcEndpointServicePayerResponsibilityOperation(),
    ),
    /** Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service. Principal ARNs with path components aren't supported. */
    modifyVpcEndpointServicePermissions: bindOperation(
      modifyVpcEndpointServicePermissionsOperation(),
    ),
    /** Modifies the VPC peering connection options on one side of a VPC peering connection. */
    modifyVpcPeeringConnectionOptions: bindOperation(
      modifyVpcPeeringConnectionOptionsOperation(),
    ),
    /** Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to dedicated. */
    modifyVpcTenancy: bindOperation(modifyVpcTenancyOperation()),
    /** Modifies the customer gateway or the target gateway of an Amazon Web Services Site-to-Site VPN connection. To modify the target gateway, the following migration options are available: */
    modifyVpnConnection: bindOperation(modifyVpnConnectionOperation()),
    /** Modifies the connection options for your Site-to-Site VPN connection. */
    modifyVpnConnectionOptions: bindOperation(
      modifyVpnConnectionOptionsOperation(),
    ),
    /** Modifies the VPN tunnel endpoint certificate. */
    modifyVpnTunnelCertificate: bindOperation(
      modifyVpnTunnelCertificateOperation(),
    ),
    /** Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see Site-to-Site VPN tunnel options for your Site-to-Site VPN connection in the Amazon Web Services Site-to-Site VPN User Guide. */
    modifyVpnTunnelOptions: bindOperation(modifyVpnTunnelOptionsOperation()),
    /** Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled. For more information, see Monitor your instances using CloudWatch in the Amazon EC2 User Guide. */
    monitorInstances: bindOperation(monitorInstancesOperation()),
    /** This action is deprecated. */
    moveAddressToVpc: bindOperation(moveAddressToVpcOperation()),
    /** Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool. */
    moveByoipCidrToIpam: bindOperation(moveByoipCidrToIpamOperation()),
    /** Move available capacity from a source Capacity Reservation to a destination Capacity Reservation. The source Capacity Reservation and the destination Capacity Reservation must be active, owned by your Amazon Web Services account, and share the following: */
    moveCapacityReservationInstances: bindOperation(
      moveCapacityReservationInstancesOperation(),
    ),
    /** Provisions an IPv4 or IPv6 address range for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised. */
    provisionByoipCidr: bindOperation(provisionByoipCidrOperation()),
    /** Provisions your Autonomous System Number (ASN) for use in your Amazon Web Services account. This action requires authorization context for Amazon to bring the ASN to an Amazon Web Services account. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
    provisionIpamByoasn: bindOperation(provisionIpamByoasnOperation()),
    /** Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it. */
    provisionIpamPoolCidr: bindOperation(provisionIpamPoolCidrOperation()),
    /** Provision a CIDR to a public IPv4 pool. */
    provisionPublicIpv4PoolCidr: bindOperation(
      provisionPublicIpv4PoolCidrOperation(),
    ),
    /** Purchase the Capacity Block for use with your account. With Capacity Blocks you ensure GPU capacity is available for machine learning (ML) workloads. You must specify the ID of the Capacity Block offering you are purchasing. */
    purchaseCapacityBlock: bindOperation(purchaseCapacityBlockOperation()),
    /** Purchase the Capacity Block extension for use with your account. You must specify the ID of the Capacity Block extension offering you are purchasing. */
    purchaseCapacityBlockExtension: bindOperation(
      purchaseCapacityBlockExtensionOperation(),
    ),
    /** Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account. */
    purchaseHostReservation: bindOperation(purchaseHostReservationOperation()),
    /** Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing. */
    purchaseReservedInstancesOffering: bindOperation(
      purchaseReservedInstancesOfferingOperation(),
    ),
    /** You can no longer purchase Scheduled Instances. */
    purchaseScheduledInstances: bindOperation(
      purchaseScheduledInstancesOperation(),
    ),
    /** Requests a reboot of the specified instances. This operation is asynchronous; it only queues a request to reboot the specified instances. The operation succeeds if the instances are valid and belong to you. Requests to reboot terminated instances are ignored. Success means AWS accepted the request. */
    rebootInstances: bindOperation(rebootInstancesOperation()),
    /** Registers an AMI. When you're creating an instance-store backed AMI, registering the AMI is the final step in the creation process. For more information about creating AMIs, see Create an AMI from a snapshot and Create an instance-store backed AMI in the Amazon EC2 User Guide. */
    registerImage: bindOperation(registerImageOperation()),
    /** Registers a set of tag keys to include in scheduled event notifications for your resources. */
    registerInstanceEventNotificationAttributes: bindOperation(
      registerInstanceEventNotificationAttributesOperation(),
    ),
    /** Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For more information, see Multicast on transit gateways in the Amazon Web Services Transit Gateways Guide. */
    registerTransitGatewayMulticastGroupMembers: bindOperation(
      registerTransitGatewayMulticastGroupMembersOperation(),
    ),
    /** Registers sources (network interfaces) with the specified transit gateway multicast group. */
    registerTransitGatewayMulticastGroupSources: bindOperation(
      registerTransitGatewayMulticastGroupSourcesOperation(),
    ),
    /** Rejects a request to assign billing of the available capacity of a shared Capacity Reservation to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
    rejectCapacityReservationBillingOwnership: bindOperation(
      rejectCapacityReservationBillingOwnershipOperation(),
    ),
    /** Rejects a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway owner can reject the attachment request to prevent the Client VPN endpoint from routing traffic through the Transit Gateway. */
    rejectTransitGatewayClientVpnAttachment: bindOperation(
      rejectTransitGatewayClientVpnAttachmentOperation(),
    ),
    /** Rejects a request to associate cross-account subnets with a transit gateway multicast domain. */
    rejectTransitGatewayMulticastDomainAssociations: bindOperation(
      rejectTransitGatewayMulticastDomainAssociationsOperation(),
    ),
    /** Rejects a transit gateway peering attachment request. */
    rejectTransitGatewayPeeringAttachment: bindOperation(
      rejectTransitGatewayPeeringAttachmentOperation(),
    ),
    /** Rejects a request to attach a VPC to a transit gateway. */
    rejectTransitGatewayVpcAttachment: bindOperation(
      rejectTransitGatewayVpcAttachmentOperation(),
    ),
    /** Rejects VPC endpoint connection requests to your VPC endpoint service. */
    rejectVpcEndpointConnections: bindOperation(
      rejectVpcEndpointConnectionsOperation(),
    ),
    /** Rejects a VPC peering connection request. The VPC peering connection must be in the pending-acceptance state. Use the DescribeVpcPeeringConnections request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use DeleteVpcPeeringConnection. */
    rejectVpcPeeringConnection: bindOperation(
      rejectVpcPeeringConnectionOperation(),
    ),
    /** Releases the specified Elastic IP address. Success means AWS accepted the request. */
    releaseAddress: bindOperation(releaseAddressOperation()),
    /** When you no longer want to use an On-Demand Dedicated Host it can be released. On-Demand billing is stopped and the host goes into released state. The host ID of Dedicated Hosts that have been released can no longer be specified in another request, for example, to modify the host. You must stop or terminate all instances on a host before it can be released. */
    releaseHosts: bindOperation(releaseHostsOperation()),
    /** Release an allocation within an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using ModifyIpamResourceCidr. For more information, see Release an allocation in the Amazon VPC IPAM User Guide. */
    releaseIpamPoolAllocation: bindOperation(
      releaseIpamPoolAllocationOperation(),
    ),
    /** Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first. */
    replaceIamInstanceProfileAssociation: bindOperation(
      replaceIamInstanceProfileAssociationOperation(),
    ),
    /** Sets or replaces the criteria for Allowed AMIs. */
    replaceImageCriteriaInAllowedImagesSettings: bindOperation(
      replaceImageCriteriaInAllowedImagesSettingsOperation(),
    ),
    /** Replaces or removes the instance type specification for an AMI. The instance type specification defines which instance types are compatible with the AMI. */
    replaceImageInstanceTypeSpecification: bindOperation(
      replaceImageInstanceTypeSpecificationOperation(),
    ),
    /** Changes which network ACL a subnet is associated with. By default when you create a subnet, it's automatically associated with the default network ACL. For more information, see Network ACLs in the Amazon VPC User Guide. */
    replaceNetworkAclAssociation: bindOperation(
      replaceNetworkAclAssociationOperation(),
    ),
    /** Replaces an entry (rule) in a network ACL. For more information, see Network ACLs in the Amazon VPC User Guide. Success means AWS accepted the request. */
    replaceNetworkAclEntry: bindOperation(replaceNetworkAclEntryOperation()),
    /** Replaces an existing route within a route table in a VPC. Success means AWS accepted the request. */
    replaceRoute: bindOperation(replaceRouteOperation()),
    /** Changes the route table associated with a given subnet, internet gateway, or virtual private gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the new route table. For more information about route tables, see Route tables in the Amazon VPC User Guide. */
    replaceRouteTableAssociation: bindOperation(
      replaceRouteTableAssociationOperation(),
    ),
    /** Replaces the specified route in the specified transit gateway route table. */
    replaceTransitGatewayRoute: bindOperation(
      replaceTransitGatewayRouteOperation(),
    ),
    /** Trigger replacement of specified VPN tunnel. */
    replaceVpnTunnel: bindOperation(replaceVpnTunnelOperation()),
    /** Submits feedback about the status of an instance. The instance must be in the running state. If your experience with the instance differs from the instance status returned by DescribeInstanceStatus, use ReportInstanceStatus to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks. Success means AWS accepted the request. */
    reportInstanceStatus: bindOperation(reportInstanceStatusOperation()),
    /** Creates a Spot Fleet request. */
    requestSpotFleet: bindOperation(requestSpotFleetOperation()),
  };
};

const bindEC2ClientGroup13 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const searchLocalGatewayRoutesOperationDefinition =
    searchLocalGatewayRoutesOperation();
  const searchTransitGatewayMulticastGroupsOperationDefinition =
    searchTransitGatewayMulticastGroupsOperation();
  const searchTransitGatewayRoutesOperationDefinition =
    searchTransitGatewayRoutesOperation();
  return {
    /** Creates a Spot Instance request. */
    requestSpotInstances: bindOperation(requestSpotInstancesOperation()),
    /** Resets the attribute of the specified IP address. For requirements, see Using reverse DNS for email applications. */
    resetAddressAttribute: bindOperation(resetAddressAttributeOperation()),
    /** Resets the default KMS key for EBS encryption for your account in this Region to the Amazon Web Services managed KMS key for EBS. */
    resetEbsDefaultKmsKeyId: bindOperation(resetEbsDefaultKmsKeyIdOperation()),
    /** Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute. */
    resetFpgaImageAttribute: bindOperation(resetFpgaImageAttributeOperation()),
    /** Resets an attribute of an AMI to its default value. Success means AWS accepted the request. */
    resetImageAttribute: bindOperation(resetImageAttributeOperation()),
    /** Resets an attribute of an instance to its default value. To reset the kernel or ramdisk, the instance must be in a stopped state. To reset the sourceDestCheck, the instance can be either running or stopped. Success means AWS accepted the request. */
    resetInstanceAttribute: bindOperation(resetInstanceAttributeOperation()),
    /** Resets a network interface attribute. You can specify only one attribute at a time. Success means AWS accepted the request. */
    resetNetworkInterfaceAttribute: bindOperation(
      resetNetworkInterfaceAttributeOperation(),
    ),
    /** Resets permission settings for the specified snapshot. Success means AWS accepted the request. */
    resetSnapshotAttribute: bindOperation(resetSnapshotAttributeOperation()),
    /** This action is deprecated. */
    restoreAddressToClassic: bindOperation(restoreAddressToClassicOperation()),
    /** Restores an AMI from the Recycle Bin. For more information, see Recover deleted Amazon EBS snapshots and EBS-back AMIs with Recycle Bin in the Amazon EC2 User Guide. */
    restoreImageFromRecycleBin: bindOperation(
      restoreImageFromRecycleBinOperation(),
    ),
    /** Restores the entries from a previous version of a managed prefix list to a new version of the prefix list. */
    restoreManagedPrefixListVersion: bindOperation(
      restoreManagedPrefixListVersionOperation(),
    ),
    /** Restores a snapshot from the Recycle Bin. For more information, see Restore snapshots from the Recycle Bin in the Amazon EBS User Guide. */
    restoreSnapshotFromRecycleBin: bindOperation(
      restoreSnapshotFromRecycleBinOperation(),
    ),
    /** Restores an archived Amazon EBS snapshot for use temporarily or permanently, or modifies the restore period or restore type for a snapshot that was previously temporarily restored. */
    restoreSnapshotTier: bindOperation(restoreSnapshotTierOperation()),
    /** Restores a volume from the Recycle Bin. For more information, see Restore volumes from the Recycle Bin in the Amazon EBS User Guide. */
    restoreVolumeFromRecycleBin: bindOperation(
      restoreVolumeFromRecycleBinOperation(),
    ),
    /** Removes an ingress authorization rule from a Client VPN endpoint. */
    revokeClientVpnIngress: bindOperation(revokeClientVpnIngressOperation()),
    /** Removes the specified outbound (egress) rules from the specified security group. */
    revokeSecurityGroupEgress: bindOperation(
      revokeSecurityGroupEgressOperation(),
    ),
    /** Removes the specified inbound (ingress) rules from a security group. */
    revokeSecurityGroupIngress: bindOperation(
      revokeSecurityGroupIngressOperation(),
    ),
    /** Launches the specified number of instances using an AMI for which you have permissions. */
    runInstances: bindOperation(runInstancesOperation()),
    /** Launches the specified Scheduled Instances. */
    runScheduledInstances: bindOperation(runScheduledInstancesOperation()),
    /** Searches for routes in the specified local gateway route table. This call returns one page. Use searchLocalGatewayRoutesPages to read subsequent pages. */
    searchLocalGatewayRoutes: bindOperation(
      searchLocalGatewayRoutesOperationDefinition,
    ),
    /** Searches one or more transit gateway multicast groups and returns the group membership information. This call returns one page. Use searchTransitGatewayMulticastGroupsPages to read subsequent pages. */
    searchTransitGatewayMulticastGroups: bindOperation(
      searchTransitGatewayMulticastGroupsOperationDefinition,
    ),
    /** Searches for routes in the specified transit gateway route table. This call returns one page. Use searchTransitGatewayRoutesPages to read subsequent pages. */
    searchTransitGatewayRoutes: bindOperation(
      searchTransitGatewayRoutesOperationDefinition,
    ),
    /** Sends a diagnostic interrupt to the specified Amazon EC2 instance to trigger a kernel panic (on Linux instances), or a blue screen/stop error (on Windows instances). For instances based on Intel and AMD processors, the interrupt is received as a non-maskable interrupt (NMI). Success means AWS accepted the request. */
    sendDiagnosticInterrupt: bindOperation(sendDiagnosticInterruptOperation()),
    /** Generates an account status report. The report is generated asynchronously, and can take several hours to complete. */
    startDeclarativePoliciesReport: bindOperation(
      startDeclarativePoliciesReportOperation(),
    ),
    /** Starts an Amazon EBS-backed instance that you've previously stopped. */
    startInstances: bindOperation(startInstancesOperation()),
    /** Starts analyzing the specified Network Access Scope. */
    startNetworkInsightsAccessScopeAnalysis: bindOperation(
      startNetworkInsightsAccessScopeAnalysisOperation(),
    ),
    /** Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path. */
    startNetworkInsightsAnalysis: bindOperation(
      startNetworkInsightsAnalysisOperation(),
    ),
    /** Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service. */
    startVpcEndpointServicePrivateDnsVerification: bindOperation(
      startVpcEndpointServicePrivateDnsVerificationOperation(),
    ),
    /** Stops an Amazon EBS-backed instance. You can restart your instance at any time using the StartInstances API. For more information, see Stop and start Amazon EC2 instances in the Amazon EC2 User Guide. */
    stopInstances: bindOperation(stopInstancesOperation()),
    /** Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user. */
    terminateClientVpnConnections: bindOperation(
      terminateClientVpnConnectionsOperation(),
    ),
    /** Terminates (deletes) the specified instances. This operation is idempotent; if you terminate an instance more than once, each call succeeds. */
    terminateInstances: bindOperation(terminateInstancesOperation()),
    /** Unassigns the specified IPv6 addresses or Prefix Delegation prefixes from a network interface. */
    unassignIpv6Addresses: bindOperation(unassignIpv6AddressesOperation()),
    /** Unassigns the specified secondary private IP addresses or IPv4 Prefix Delegation prefixes from a network interface. Success means AWS accepted the request. */
    unassignPrivateIpAddresses: bindOperation(
      unassignPrivateIpAddressesOperation(),
    ),
    /** Unassigns secondary private IPv4 addresses from a private NAT gateway. You cannot unassign your primary private IP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
    unassignPrivateNatGatewayAddress: bindOperation(
      unassignPrivateNatGatewayAddressOperation(),
    ),
    /** Unlocks a snapshot that is locked in governance mode or that is locked in compliance mode but still in the cooling-off period. You can't unlock a snapshot that is locked in compliance mode after the cooling-off period has expired. */
    unlockSnapshot: bindOperation(unlockSnapshotOperation()),
    /** Disables detailed monitoring for a running instance. For more information, see Monitoring your instances and volumes in the Amazon EC2 User Guide. */
    unmonitorInstances: bindOperation(unmonitorInstancesOperation()),
    /** Activates or deactivates tag keys for monitoring by EC2 Capacity Manager. Activated tag keys are included as dimensions in capacity metric data, enabling you to group and filter metrics by tag values. */
    updateCapacityManagerMonitoredTagKeys: bindOperation(
      updateCapacityManagerMonitoredTagKeysOperation(),
    ),
    /** Updates the Organizations access setting for EC2 Capacity Manager. This controls whether Capacity Manager can aggregate data from all accounts in your Amazon Web Services Organization or only from the current account. */
    updateCapacityManagerOrganizationsAccess: bindOperation(
      updateCapacityManagerOrganizationsAccessOperation(),
    ),
    /** Modifies the number of instances allocated to an interruptible reservation, allowing you to add more capacity or reclaim capacity to your source Capacity Reservation. */
    updateInterruptibleCapacityReservationAllocation: bindOperation(
      updateInterruptibleCapacityReservationAllocationOperation(),
    ),
    /** Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request. */
    updateSecurityGroupRuleDescriptionsEgress: bindOperation(
      updateSecurityGroupRuleDescriptionsEgressOperation(),
    ),
    /** Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request. */
    updateSecurityGroupRuleDescriptionsIngress: bindOperation(
      updateSecurityGroupRuleDescriptionsIngressOperation(),
    ),
    /** Validates whether the specified security groups can be associated with a single network interface. The operation checks Amazon Virtual Private Cloud (Amazon VPC) quotas. It checks inbound or outbound rules per security group and security groups per network interface. Only authorized Amazon Web Services services can call this operation. */
    validateSecurityGroupQuotasForInterface: bindOperation(
      validateSecurityGroupQuotasForInterfaceOperation(),
    ),
    /** Stops advertising an address range that is provisioned as an address pool. */
    withdrawByoipCidr: bindOperation(withdrawByoipCidrOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchLocalGatewayRoutesPages: bindOperationPages(
      searchLocalGatewayRoutesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTransitGatewayMulticastGroupsPages: bindOperationPages(
      searchTransitGatewayMulticastGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTransitGatewayRoutesPages: bindOperationPages(
      searchTransitGatewayRoutesOperationDefinition,
    ),
  };
};

export type EC2Client = ReturnType<typeof bindEC2ClientGroup1> &
  ReturnType<typeof bindEC2ClientGroup2> &
  ReturnType<typeof bindEC2ClientGroup3> &
  ReturnType<typeof bindEC2ClientGroup4> &
  ReturnType<typeof bindEC2ClientGroup5> &
  ReturnType<typeof bindEC2ClientGroup6> &
  ReturnType<typeof bindEC2ClientGroup7> &
  ReturnType<typeof bindEC2ClientGroup8> &
  ReturnType<typeof bindEC2ClientGroup9> &
  ReturnType<typeof bindEC2ClientGroup10> &
  ReturnType<typeof bindEC2ClientGroup11> &
  ReturnType<typeof bindEC2ClientGroup12> &
  ReturnType<typeof bindEC2ClientGroup13>;

/** The makeEC2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEC2Client = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws): EC2Client => {
    const binders = bindEC2Operations(aws);
    return FxStruct.assign(
      FxStruct.assign(
        FxStruct.assign(
          FxStruct.assign(
            FxStruct.assign(
              FxStruct.assign(
                FxStruct.assign(
                  FxStruct.assign(
                    FxStruct.assign(
                      FxStruct.assign(
                        FxStruct.assign(
                          FxStruct.assign(
                            bindEC2ClientGroup1(binders),
                            bindEC2ClientGroup2(binders),
                          ),
                          bindEC2ClientGroup3(binders),
                        ),
                        bindEC2ClientGroup4(binders),
                      ),
                      bindEC2ClientGroup5(binders),
                    ),
                    bindEC2ClientGroup6(binders),
                  ),
                  bindEC2ClientGroup7(binders),
                ),
                bindEC2ClientGroup8(binders),
              ),
              bindEC2ClientGroup9(binders),
            ),
            bindEC2ClientGroup10(binders),
          ),
          bindEC2ClientGroup11(binders),
        ),
        bindEC2ClientGroup12(binders),
      ),
      bindEC2ClientGroup13(binders),
    );
  },
);
