import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map, type Success } from "effect/Effect";
import { Void } from "effect/Schema";
import { assign } from "effect/Struct";
import {
  AcceptAddressTransferRequest,
  AcceptAddressTransferResult,
  AcceptCapacityReservationBillingOwnershipRequest,
  AcceptCapacityReservationBillingOwnershipResult,
  AcceptReservedInstancesExchangeQuoteRequest,
  AcceptReservedInstancesExchangeQuoteResult,
  AcceptTransitGatewayClientVpnAttachmentRequest,
  AcceptTransitGatewayClientVpnAttachmentResult,
  AcceptTransitGatewayMulticastDomainAssociationsRequest,
  AcceptTransitGatewayMulticastDomainAssociationsResult,
  AcceptTransitGatewayPeeringAttachmentRequest,
  AcceptTransitGatewayPeeringAttachmentResult,
  AcceptTransitGatewaySseConnectAttachmentRequest,
  AcceptTransitGatewaySseConnectAttachmentResult,
  AcceptTransitGatewayVpcAttachmentRequest,
  AcceptTransitGatewayVpcAttachmentResult,
  AcceptVpcEndpointConnectionsRequest,
  AcceptVpcEndpointConnectionsResult,
  AcceptVpcPeeringConnectionRequest,
  AcceptVpcPeeringConnectionResult,
  AdvertiseByoipCidrRequest,
  AdvertiseByoipCidrResult,
  AllocateAddressRequest,
  AllocateAddressResult,
  AllocateHostsRequest,
  AllocateHostsResult,
  AllocateIpamPoolCidrRequest,
  AllocateIpamPoolCidrResult,
  ApplySecurityGroupsToClientVpnTargetNetworkRequest,
  ApplySecurityGroupsToClientVpnTargetNetworkResult,
  AssignIpv6AddressesRequest,
  AssignIpv6AddressesResult,
  AssignPrivateIpAddressesRequest,
  AssignPrivateIpAddressesResult,
  AssignPrivateNatGatewayAddressRequest,
  AssignPrivateNatGatewayAddressResult,
  AssociateAddressRequest,
  AssociateAddressResult,
  AssociateApplicationStatusCheckRequest,
  AssociateApplicationStatusCheckResult,
  AssociateCapacityReservationBillingOwnerRequest,
  AssociateCapacityReservationBillingOwnerResult,
  AssociateClientVpnTargetNetworkRequest,
  AssociateClientVpnTargetNetworkResult,
  AssociateDhcpOptionsRequest,
  AssociateEnclaveCertificateIamRoleRequest,
  AssociateEnclaveCertificateIamRoleResult,
  AssociateIamInstanceProfileRequest,
  AssociateIamInstanceProfileResult,
  AssociateInstanceEventWindowRequest,
  AssociateInstanceEventWindowResult,
  AssociateIpamByoasnRequest,
  AssociateIpamByoasnResult,
  AssociateIpamResourceDiscoveryRequest,
  AssociateIpamResourceDiscoveryResult,
  AssociateKmsKeyIdRequest,
  AssociateKmsKeyIdResult,
  AssociateNatGatewayAddressRequest,
  AssociateNatGatewayAddressResult,
  AssociateNetworkingFlexCostAllocationPolicyRequest,
  AssociateNetworkingFlexCostAllocationPolicyResult,
  AssociateRouteServerRequest,
  AssociateRouteServerResult,
  AssociateRouteTableRequest,
  AssociateRouteTableResult,
  AssociateSecurityGroupVpcRequest,
  AssociateSecurityGroupVpcResult,
  AssociateSubnetCidrBlockRequest,
  AssociateSubnetCidrBlockResult,
  AssociateTransitGatewayMulticastDomainRequest,
  AssociateTransitGatewayMulticastDomainResult,
  AssociateTransitGatewayPolicyTableRequest,
  AssociateTransitGatewayPolicyTableResult,
  AssociateTransitGatewayRouteTableRequest,
  AssociateTransitGatewayRouteTableResult,
  AssociateTrunkInterfaceRequest,
  AssociateTrunkInterfaceResult,
  AssociateVpcCidrBlockRequest,
  AssociateVpcCidrBlockResult,
  AttachClassicLinkVpcRequest,
  AttachClassicLinkVpcResult,
  AttachImageWatermarkRequest,
  AttachImageWatermarkResult,
  AttachInternetGatewayRequest,
  AttachNetworkInterfaceRequest,
  AttachNetworkInterfaceResult,
  AttachVerifiedAccessTrustProviderRequest,
  AttachVerifiedAccessTrustProviderResult,
  AttachVolumeRequest,
  AttachVpnGatewayRequest,
  AttachVpnGatewayResult,
  AuthorizeClientVpnIngressRequest,
  AuthorizeClientVpnIngressResult,
  AuthorizeSecurityGroupEgressRequest,
  AuthorizeSecurityGroupEgressResult,
  AuthorizeSecurityGroupIngressRequest,
  AuthorizeSecurityGroupIngressResult,
  BatchModifyIpamRoutingPolicyRegistrationsRequest,
  BatchModifyIpamRoutingPolicyRegistrationsResult,
  BundleInstanceRequest,
  BundleInstanceResult,
  CancelBundleTaskRequest,
  CancelBundleTaskResult,
  CancelCapacityReservationFleetsRequest,
  CancelCapacityReservationFleetsResult,
  CancelCapacityReservationRequest,
  CancelCapacityReservationResult,
  CancelConversionRequest,
  CancelDeclarativePoliciesReportRequest,
  CancelDeclarativePoliciesReportResult,
  CancelExportTaskRequest,
  CancelImageLaunchPermissionRequest,
  CancelImageLaunchPermissionResult,
  CancelImportTaskRequest,
  CancelImportTaskResult,
  CancelReservedInstancesListingRequest,
  CancelReservedInstancesListingResult,
  CancelSpotFleetRequestsRequest,
  CancelSpotFleetRequestsResponse,
  CancelSpotInstanceRequestsRequest,
  CancelSpotInstanceRequestsResult,
  ConfirmProductInstanceRequest,
  ConfirmProductInstanceResult,
  CopyFpgaImageRequest,
  CopyFpgaImageResult,
  CopyImageRequest,
  CopyImageResult,
  CopySnapshotRequest,
  CopySnapshotResult,
  CopyVolumesRequest,
  CopyVolumesResult,
  CreateApplicationStatusCheckRequest,
  CreateApplicationStatusCheckResult,
  CreateCapacityManagerDataExportRequest,
  CreateCapacityManagerDataExportResult,
  CreateCapacityReservationBySplittingRequest,
  CreateCapacityReservationBySplittingResult,
  CreateCapacityReservationCancellationQuoteRequest,
  CreateCapacityReservationCancellationQuoteResult,
  CreateCapacityReservationDateChangeQuoteRequest,
  CreateCapacityReservationDateChangeQuoteResult,
  CreateCapacityReservationFleetRequest,
  CreateCapacityReservationFleetResult,
  CreateCapacityReservationRequest,
  CreateCapacityReservationResult,
  CreateCarrierGatewayRequest,
  CreateCarrierGatewayResult,
  CreateClientVpnEndpointRequest,
  CreateClientVpnEndpointResult,
  CreateClientVpnRouteRequest,
  CreateClientVpnRouteResult,
  CreateCoipCidrRequest,
  CreateCoipCidrResult,
  CreateCoipPoolRequest,
  CreateCoipPoolResult,
  CreateCustomerGatewayRequest,
  CreateCustomerGatewayResult,
  CreateDefaultSubnetRequest,
  CreateDefaultSubnetResult,
  CreateDefaultVpcRequest,
  CreateDefaultVpcResult,
  CreateDelegateMacVolumeOwnershipTaskRequest,
  CreateDelegateMacVolumeOwnershipTaskResult,
  CreateDhcpOptionsRequest,
  CreateDhcpOptionsResult,
  CreateEgressOnlyInternetGatewayRequest,
  CreateEgressOnlyInternetGatewayResult,
  CreateFleetRequest,
  CreateFleetResult,
  CreateFlowLogsRequest,
  CreateFlowLogsResult,
  CreateFpgaImageRequest,
  CreateFpgaImageResult,
  CreateImageRequest,
  CreateImageResult,
  CreateImageUsageReportRequest,
  CreateImageUsageReportResult,
  CreateInstanceConnectEndpointRequest,
  CreateInstanceConnectEndpointResult,
  CreateInstanceEventWindowRequest,
  CreateInstanceEventWindowResult,
  CreateInstanceExportTaskRequest,
  CreateInstanceExportTaskResult,
  CreateInternetGatewayRequest,
  CreateInternetGatewayResult,
  CreateInterruptibleCapacityReservationAllocationRequest,
  CreateInterruptibleCapacityReservationAllocationResult,
  CreateIpamExternalResourceVerificationTokenRequest,
  CreateIpamExternalResourceVerificationTokenResult,
  CreateIpamInternetRegistryAssociationRequest,
  CreateIpamInternetRegistryAssociationResult,
  CreateIpamPolicyRequest,
  CreateIpamPolicyResult,
  CreateIpamPoolRequest,
  CreateIpamPoolResult,
  CreateIpamPrefixListResolverRequest,
  CreateIpamPrefixListResolverResult,
  CreateIpamPrefixListResolverTargetRequest,
  CreateIpamPrefixListResolverTargetResult,
  CreateIpamRequest,
  CreateIpamResourceDiscoveryRequest,
  CreateIpamResourceDiscoveryResult,
  CreateIpamResult,
  CreateIpamRoutingPolicyRegistrationRequest,
  CreateIpamRoutingPolicyRegistrationResult,
  CreateIpamScopeRequest,
  CreateIpamScopeResult,
  CreateKeyPairRequest,
  CreateLaunchTemplateRequest,
  CreateLaunchTemplateResult,
  CreateLaunchTemplateVersionRequest,
  CreateLaunchTemplateVersionResult,
  CreateLocalGatewayRouteRequest,
  CreateLocalGatewayRouteResult,
  CreateLocalGatewayRouteTableRequest,
  CreateLocalGatewayRouteTableResult,
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult,
  CreateLocalGatewayRouteTableVpcAssociationRequest,
  CreateLocalGatewayRouteTableVpcAssociationResult,
  CreateLocalGatewayVirtualInterfaceGroupRequest,
  CreateLocalGatewayVirtualInterfaceGroupResult,
  CreateLocalGatewayVirtualInterfaceRequest,
  CreateLocalGatewayVirtualInterfaceResult,
  CreateMacSystemIntegrityProtectionModificationTaskRequest,
  CreateMacSystemIntegrityProtectionModificationTaskResult,
  CreateManagedPrefixListRequest,
  CreateManagedPrefixListResult,
  CreateMetricCategoryRequest,
  CreateMetricCategoryResult,
  CreateNatGatewayRequest,
  CreateNatGatewayResult,
  CreateNetworkAclEntryRequest,
  CreateNetworkAclRequest,
  CreateNetworkAclResult,
  CreateNetworkInsightsAccessScopeRequest,
  CreateNetworkInsightsAccessScopeResult,
  CreateNetworkInsightsPathRequest,
  CreateNetworkInsightsPathResult,
  CreateNetworkInterfacePermissionRequest,
  CreateNetworkInterfacePermissionResult,
  CreateNetworkInterfaceRequest,
  CreateNetworkInterfaceResult,
  CreateNetworkingFlexCostAllocationPolicyRequest,
  CreateNetworkingFlexCostAllocationPolicyResult,
  CreatePlacementGroupRequest,
  CreatePlacementGroupResult,
  CreatePublicIpv4PoolRequest,
  CreatePublicIpv4PoolResult,
  CreateReplaceRootVolumeTaskRequest,
  CreateReplaceRootVolumeTaskResult,
  CreateReservedInstancesListingRequest,
  CreateReservedInstancesListingResult,
  CreateRestoreImageTaskRequest,
  CreateRestoreImageTaskResult,
  CreateRouteRequest,
  CreateRouteResult,
  CreateRouteServerEndpointRequest,
  CreateRouteServerEndpointResult,
  CreateRouteServerPeerRequest,
  CreateRouteServerPeerResult,
  CreateRouteServerRequest,
  CreateRouteServerResult,
  CreateRouteTableRequest,
  CreateRouteTableResult,
  CreateSecondaryNetworkAclAssociationRequest,
  CreateSecondaryNetworkAclAssociationResult,
  CreateSecondaryNetworkAclEntriesRequest,
  CreateSecondaryNetworkAclEntriesResult,
  CreateSecondaryNetworkAclRequest,
  CreateSecondaryNetworkAclResult,
  CreateSecondaryNetworkRequest,
  CreateSecondaryNetworkResult,
  CreateSecondarySubnetRequest,
  CreateSecondarySubnetResult,
  CreateSecurityGroupRequest,
  CreateSecurityGroupResult,
  CreateSnapshotRequest,
  CreateSnapshotsRequest,
  CreateSnapshotsResult,
  CreateSpotDatafeedSubscriptionRequest,
  CreateSpotDatafeedSubscriptionResult,
  CreateStoreImageTaskRequest,
  CreateStoreImageTaskResult,
  CreateSubnetCidrReservationRequest,
  CreateSubnetCidrReservationResult,
  CreateSubnetRequest,
  CreateSubnetResult,
  CreateTagsRequest,
  CreateTrafficMirrorFilterRequest,
  CreateTrafficMirrorFilterResult,
  CreateTrafficMirrorFilterRuleRequest,
  CreateTrafficMirrorFilterRuleResult,
  CreateTrafficMirrorSessionRequest,
  CreateTrafficMirrorSessionResult,
  CreateTrafficMirrorTargetRequest,
  CreateTrafficMirrorTargetResult,
  CreateTransitGatewayConnectPeerRequest,
  CreateTransitGatewayConnectPeerResult,
  CreateTransitGatewayConnectRequest,
  CreateTransitGatewayConnectResult,
  CreateTransitGatewayMeteringPolicyEntryRequest,
  CreateTransitGatewayMeteringPolicyEntryResult,
  CreateTransitGatewayMeteringPolicyRequest,
  CreateTransitGatewayMeteringPolicyResult,
  CreateTransitGatewayMulticastDomainRequest,
  CreateTransitGatewayMulticastDomainResult,
  CreateTransitGatewayNetworkFunctionAttachmentRequest,
  CreateTransitGatewayNetworkFunctionAttachmentResult,
  CreateTransitGatewayPeeringAttachmentRequest,
  CreateTransitGatewayPeeringAttachmentResult,
  CreateTransitGatewayPolicyTableEntryRequest,
  CreateTransitGatewayPolicyTableEntryResult,
  CreateTransitGatewayPolicyTableRequest,
  CreateTransitGatewayPolicyTableResult,
  CreateTransitGatewayPrefixListReferenceRequest,
  CreateTransitGatewayPrefixListReferenceResult,
  CreateTransitGatewayRequest,
  CreateTransitGatewayResult,
  CreateTransitGatewayRouteRequest,
  CreateTransitGatewayRouteResult,
  CreateTransitGatewayRouteTableAnnouncementRequest,
  CreateTransitGatewayRouteTableAnnouncementResult,
  CreateTransitGatewayRouteTableRequest,
  CreateTransitGatewayRouteTableResult,
  CreateTransitGatewayVpcAttachmentRequest,
  CreateTransitGatewayVpcAttachmentResult,
  CreateVerifiedAccessEndpointRequest,
  CreateVerifiedAccessEndpointResult,
  CreateVerifiedAccessGroupRequest,
  CreateVerifiedAccessGroupResult,
  CreateVerifiedAccessInstanceRequest,
  CreateVerifiedAccessInstanceResult,
  CreateVerifiedAccessTrustProviderRequest,
  CreateVerifiedAccessTrustProviderResult,
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest,
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult,
  CreateVirtualEdgeNetworkGatewayRequest,
  CreateVirtualEdgeNetworkGatewayResult,
  CreateVirtualEdgeNetworkGatewayRoutesRequest,
  CreateVirtualEdgeNetworkGatewayRoutesResult,
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest,
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult,
  CreateVirtualEdgeNetworkGatewayRouteTableRequest,
  CreateVirtualEdgeNetworkGatewayRouteTableResult,
  CreateVirtualEdgeNetworkRouteServerPeerRequest,
  CreateVirtualEdgeNetworkRouteServerPeerResult,
  CreateVolumeRequest,
  CreateVpcBlockPublicAccessExclusionRequest,
  CreateVpcBlockPublicAccessExclusionResult,
  CreateVpcEncryptionControlRequest,
  CreateVpcEncryptionControlResult,
  CreateVpcEndpointConnectionNotificationRequest,
  CreateVpcEndpointConnectionNotificationResult,
  CreateVpcEndpointRequest,
  CreateVpcEndpointResult,
  CreateVpcEndpointServiceConfigurationRequest,
  CreateVpcEndpointServiceConfigurationResult,
  CreateVpcPeeringConnectionRequest,
  CreateVpcPeeringConnectionResult,
  CreateVpcRequest,
  CreateVpcResult,
  CreateVpnConcentratorRequest,
  CreateVpnConcentratorResult,
  CreateVpnConnectionRequest,
  CreateVpnConnectionResult,
  CreateVpnConnectionRouteRequest,
  CreateVpnGatewayRequest,
  CreateVpnGatewayResult,
  DeleteApplicationStatusCheckRequest,
  DeleteApplicationStatusCheckResult,
  DeleteCapacityManagerDataExportRequest,
  DeleteCapacityManagerDataExportResult,
  DeleteCarrierGatewayRequest,
  DeleteCarrierGatewayResult,
  DeleteClientVpnEndpointAuthorizationPolicyRequest,
  DeleteClientVpnEndpointAuthorizationPolicyResult,
  DeleteClientVpnEndpointRequest,
  DeleteClientVpnEndpointResult,
  DeleteClientVpnRouteRequest,
  DeleteClientVpnRouteResult,
  DeleteCoipCidrRequest,
  DeleteCoipCidrResult,
  DeleteCoipPoolRequest,
  DeleteCoipPoolResult,
  DeleteCustomerGatewayRequest,
  DeleteDhcpOptionsRequest,
  DeleteEgressOnlyInternetGatewayRequest,
  DeleteEgressOnlyInternetGatewayResult,
  DeleteFleetsRequest,
  DeleteFleetsResult,
  DeleteFlowLogsRequest,
  DeleteFlowLogsResult,
  DeleteFpgaImageRequest,
  DeleteFpgaImageResult,
  DeleteImageUsageReportRequest,
  DeleteImageUsageReportResult,
  DeleteInstanceConnectEndpointRequest,
  DeleteInstanceConnectEndpointResult,
  DeleteInstanceEventWindowRequest,
  DeleteInstanceEventWindowResult,
  DeleteInternetGatewayRequest,
  DeleteIpamExternalResourceVerificationTokenRequest,
  DeleteIpamExternalResourceVerificationTokenResult,
  DeleteIpamInternetRegistryAssociationRequest,
  DeleteIpamInternetRegistryAssociationResult,
  DeleteIpamPolicyRequest,
  DeleteIpamPolicyResult,
  DeleteIpamPoolRequest,
  DeleteIpamPoolResult,
  DeleteIpamPrefixListResolverRequest,
  DeleteIpamPrefixListResolverResult,
  DeleteIpamPrefixListResolverTargetRequest,
  DeleteIpamPrefixListResolverTargetResult,
  DeleteIpamRequest,
  DeleteIpamResourceDiscoveryRequest,
  DeleteIpamResourceDiscoveryResult,
  DeleteIpamResult,
  DeleteIpamRoutingPolicyRegistrationRequest,
  DeleteIpamRoutingPolicyRegistrationResult,
  DeleteIpamScopeRequest,
  DeleteIpamScopeResult,
  DeleteKeyPairRequest,
  DeleteKeyPairResult,
  DeleteLaunchTemplateRequest,
  DeleteLaunchTemplateResult,
  DeleteLaunchTemplateVersionsRequest,
  DeleteLaunchTemplateVersionsResult,
  DeleteLocalGatewayRouteRequest,
  DeleteLocalGatewayRouteResult,
  DeleteLocalGatewayRouteTableRequest,
  DeleteLocalGatewayRouteTableResult,
  DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
  DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult,
  DeleteLocalGatewayRouteTableVpcAssociationRequest,
  DeleteLocalGatewayRouteTableVpcAssociationResult,
  DeleteLocalGatewayVirtualInterfaceGroupRequest,
  DeleteLocalGatewayVirtualInterfaceGroupResult,
  DeleteLocalGatewayVirtualInterfaceRequest,
  DeleteLocalGatewayVirtualInterfaceResult,
  DeleteManagedPrefixListRequest,
  DeleteManagedPrefixListResult,
  DeleteMetricCategoryRequest,
  DeleteMetricCategoryResult,
  DeleteNatGatewayRequest,
  DeleteNatGatewayResult,
  DeleteNetworkAclEntryRequest,
  DeleteNetworkAclRequest,
  DeleteNetworkInsightsAccessScopeAnalysisRequest,
  DeleteNetworkInsightsAccessScopeAnalysisResult,
  DeleteNetworkInsightsAccessScopeRequest,
  DeleteNetworkInsightsAccessScopeResult,
  DeleteNetworkInsightsAnalysisRequest,
  DeleteNetworkInsightsAnalysisResult,
  DeleteNetworkInsightsPathRequest,
  DeleteNetworkInsightsPathResult,
  DeleteNetworkInterfacePermissionRequest,
  DeleteNetworkInterfacePermissionResult,
  DeleteNetworkInterfaceRequest,
  DeleteNetworkingFlexCostAllocationPoliciesRequest,
  DeleteNetworkingFlexCostAllocationPoliciesResult,
  DeletePlacementGroupRequest,
  DeletePublicIpv4PoolRequest,
  DeletePublicIpv4PoolResult,
  DeleteQueuedReservedInstancesRequest,
  DeleteQueuedReservedInstancesResult,
  DeleteRouteRequest,
  DeleteRouteServerEndpointRequest,
  DeleteRouteServerEndpointResult,
  DeleteRouteServerPeerRequest,
  DeleteRouteServerPeerResult,
  DeleteRouteServerRequest,
  DeleteRouteServerResult,
  DeleteRouteTableRequest,
  DeleteSecondaryNetworkAclAssociationRequest,
  DeleteSecondaryNetworkAclAssociationResult,
  DeleteSecondaryNetworkAclEntriesRequest,
  DeleteSecondaryNetworkAclEntriesResult,
  DeleteSecondaryNetworkAclRequest,
  DeleteSecondaryNetworkAclResult,
  DeleteSecondaryNetworkRequest,
  DeleteSecondaryNetworkResult,
  DeleteSecondarySubnetRequest,
  DeleteSecondarySubnetResult,
  DeleteSecurityGroupRequest,
  DeleteSecurityGroupResult,
  DeleteSnapshotRequest,
  DeleteSpotDatafeedSubscriptionRequest,
  DeleteSubnetCidrReservationRequest,
  DeleteSubnetCidrReservationResult,
  DeleteSubnetRequest,
  DeleteTagsRequest,
  DeleteTrafficMirrorFilterRequest,
  DeleteTrafficMirrorFilterResult,
  DeleteTrafficMirrorFilterRuleRequest,
  DeleteTrafficMirrorFilterRuleResult,
  DeleteTrafficMirrorSessionRequest,
  DeleteTrafficMirrorSessionResult,
  DeleteTrafficMirrorTargetRequest,
  DeleteTrafficMirrorTargetResult,
  DeleteTransitGatewayClientVpnAttachmentRequest,
  DeleteTransitGatewayClientVpnAttachmentResult,
  DeleteTransitGatewayConnectPeerRequest,
  DeleteTransitGatewayConnectPeerResult,
  DeleteTransitGatewayConnectRequest,
  DeleteTransitGatewayConnectResult,
  DeleteTransitGatewayMeteringPolicyEntryRequest,
  DeleteTransitGatewayMeteringPolicyEntryResult,
  DeleteTransitGatewayMeteringPolicyRequest,
  DeleteTransitGatewayMeteringPolicyResult,
  DeleteTransitGatewayMulticastDomainRequest,
  DeleteTransitGatewayMulticastDomainResult,
  DeleteTransitGatewayNetworkFunctionAttachmentRequest,
  DeleteTransitGatewayNetworkFunctionAttachmentResult,
  DeleteTransitGatewayPeeringAttachmentRequest,
  DeleteTransitGatewayPeeringAttachmentResult,
  DeleteTransitGatewayPolicyTableEntryRequest,
  DeleteTransitGatewayPolicyTableEntryResult,
  DeleteTransitGatewayPolicyTableRequest,
  DeleteTransitGatewayPolicyTableResult,
  DeleteTransitGatewayPrefixListReferenceRequest,
  DeleteTransitGatewayPrefixListReferenceResult,
  DeleteTransitGatewayRequest,
  DeleteTransitGatewayResult,
  DeleteTransitGatewayRouteRequest,
  DeleteTransitGatewayRouteResult,
  DeleteTransitGatewayRouteTableAnnouncementRequest,
  DeleteTransitGatewayRouteTableAnnouncementResult,
  DeleteTransitGatewayRouteTableRequest,
  DeleteTransitGatewayRouteTableResult,
  DeleteTransitGatewayVpcAttachmentRequest,
  DeleteTransitGatewayVpcAttachmentResult,
  DeleteVerifiedAccessEndpointRequest,
  DeleteVerifiedAccessEndpointResult,
  DeleteVerifiedAccessGroupRequest,
  DeleteVerifiedAccessGroupResult,
  DeleteVerifiedAccessInstanceRequest,
  DeleteVerifiedAccessInstanceResult,
  DeleteVerifiedAccessTrustProviderRequest,
  DeleteVerifiedAccessTrustProviderResult,
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest,
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult,
  DeleteVirtualEdgeNetworkGatewayRequest,
  DeleteVirtualEdgeNetworkGatewayResult,
  DeleteVirtualEdgeNetworkGatewayRoutesRequest,
  DeleteVirtualEdgeNetworkGatewayRoutesResult,
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest,
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult,
  DeleteVirtualEdgeNetworkGatewayRouteTableRequest,
  DeleteVirtualEdgeNetworkGatewayRouteTableResult,
  DeleteVirtualEdgeNetworkRouteServerPeerRequest,
  DeleteVirtualEdgeNetworkRouteServerPeerResult,
  DeleteVolumeRequest,
  DeleteVpcBlockPublicAccessExclusionRequest,
  DeleteVpcBlockPublicAccessExclusionResult,
  DeleteVpcEncryptionControlRequest,
  DeleteVpcEncryptionControlResult,
  DeleteVpcEndpointConnectionNotificationsRequest,
  DeleteVpcEndpointConnectionNotificationsResult,
  DeleteVpcEndpointServiceConfigurationsRequest,
  DeleteVpcEndpointServiceConfigurationsResult,
  DeleteVpcEndpointsRequest,
  DeleteVpcEndpointsResult,
  DeleteVpcPeeringConnectionRequest,
  DeleteVpcPeeringConnectionResult,
  DeleteVpcRequest,
  DeleteVpnConcentratorRequest,
  DeleteVpnConcentratorResult,
  DeleteVpnConnectionRequest,
  DeleteVpnConnectionRouteRequest,
  DeleteVpnGatewayRequest,
  DeprovisionByoipCidrRequest,
  DeprovisionByoipCidrResult,
  DeprovisionIpamByoasnRequest,
  DeprovisionIpamByoasnResult,
  DeprovisionIpamPoolCidrRequest,
  DeprovisionIpamPoolCidrResult,
  DeprovisionPublicIpv4PoolCidrRequest,
  DeprovisionPublicIpv4PoolCidrResult,
  DeregisterImageRequest,
  DeregisterImageResult,
  DeregisterInstanceEventNotificationAttributesRequest,
  DeregisterInstanceEventNotificationAttributesResult,
  DeregisterTransitGatewayMulticastGroupMembersRequest,
  DeregisterTransitGatewayMulticastGroupMembersResult,
  DeregisterTransitGatewayMulticastGroupSourcesRequest,
  DeregisterTransitGatewayMulticastGroupSourcesResult,
  DescribeAccountAttributesRequest,
  DescribeAccountAttributesResult,
  DescribeAccountVpcEncryptionControlRequest,
  DescribeAccountVpcEncryptionControlResult,
  DescribeAddressesAttributeRequest,
  DescribeAddressesAttributeResult,
  DescribeAddressesRequest,
  DescribeAddressesResult,
  DescribeAddressTransfersRequest,
  DescribeAddressTransfersResult,
  DescribeAggregateIdFormatRequest,
  DescribeAggregateIdFormatResult,
  DescribeApplicationStatusCheckAssociationsRequest,
  DescribeApplicationStatusCheckAssociationsResult,
  DescribeApplicationStatusChecksRequest,
  DescribeApplicationStatusChecksResult,
  DescribeApplicationStatusRequest,
  DescribeApplicationStatusResult,
  DescribeAvailabilityZonesRequest,
  DescribeAvailabilityZonesResult,
  DescribeAwsNetworkPerformanceMetricSubscriptionsRequest,
  DescribeAwsNetworkPerformanceMetricSubscriptionsResult,
  DescribeBundleTasksRequest,
  DescribeBundleTasksResult,
  DescribeByoipCidrsRequest,
  DescribeByoipCidrsResult,
  DescribeCapacityBlockExtensionHistoryRequest,
  DescribeCapacityBlockExtensionHistoryResult,
  DescribeCapacityBlockExtensionOfferingsRequest,
  DescribeCapacityBlockExtensionOfferingsResult,
  DescribeCapacityBlockOfferingsRequest,
  DescribeCapacityBlockOfferingsResult,
  DescribeCapacityBlockStatusRequest,
  DescribeCapacityBlockStatusResult,
  DescribeCapacityBlocksRequest,
  DescribeCapacityBlocksResult,
  DescribeCapacityManagerDataExportsRequest,
  DescribeCapacityManagerDataExportsResult,
  DescribeCapacityReservationBillingRequestsRequest,
  DescribeCapacityReservationBillingRequestsResult,
  DescribeCapacityReservationCancellationQuotesRequest,
  DescribeCapacityReservationCancellationQuotesResult,
  DescribeCapacityReservationDateChangeQuotesRequest,
  DescribeCapacityReservationDateChangeQuotesResult,
  DescribeCapacityReservationFleetsRequest,
  DescribeCapacityReservationFleetsResult,
  DescribeCapacityReservationsRequest,
  DescribeCapacityReservationsResult,
  DescribeCapacityReservationTopologyRequest,
  DescribeCapacityReservationTopologyResult,
  DescribeCarrierGatewaysRequest,
  DescribeCarrierGatewaysResult,
  DescribeClassicLinkInstancesRequest,
  DescribeClassicLinkInstancesResult,
  DescribeClientVpnAuthorizationRulesRequest,
  DescribeClientVpnAuthorizationRulesResult,
  DescribeClientVpnConnectionsRequest,
  DescribeClientVpnConnectionsResult,
  DescribeClientVpnEndpointsRequest,
  DescribeClientVpnEndpointsResult,
  DescribeClientVpnRoutesRequest,
  DescribeClientVpnRoutesResult,
  DescribeClientVpnTargetNetworksRequest,
  DescribeClientVpnTargetNetworksResult,
  DescribeCoipPoolsRequest,
  DescribeCoipPoolsResult,
  DescribeConversionTasksRequest,
  DescribeConversionTasksResult,
  DescribeCustomerGatewaysRequest,
  DescribeCustomerGatewaysResult,
  DescribeDeclarativePoliciesReportsRequest,
  DescribeDeclarativePoliciesReportsResult,
  DescribeDhcpOptionsRequest,
  DescribeDhcpOptionsResult,
  DescribeEgressOnlyInternetGatewaysRequest,
  DescribeEgressOnlyInternetGatewaysResult,
  DescribeElasticGpusRequest,
  DescribeElasticGpusResult,
  DescribeExportImageTasksRequest,
  DescribeExportImageTasksResult,
  DescribeExportTasksRequest,
  DescribeExportTasksResult,
  DescribeFastLaunchImagesRequest,
  DescribeFastLaunchImagesResult,
  DescribeFastSnapshotRestoresRequest,
  DescribeFastSnapshotRestoresResult,
  DescribeFleetHistoryRequest,
  DescribeFleetHistoryResult,
  DescribeFleetInstancesRequest,
  DescribeFleetInstancesResult,
  DescribeFleetsRequest,
  DescribeFleetsResult,
  DescribeFlowLogsRequest,
  DescribeFlowLogsResult,
  DescribeFpgaImageAttributeRequest,
  DescribeFpgaImageAttributeResult,
  DescribeFpgaImagesRequest,
  DescribeFpgaImagesResult,
  DescribeHostReservationOfferingsRequest,
  DescribeHostReservationOfferingsResult,
  DescribeHostReservationsRequest,
  DescribeHostReservationsResult,
  DescribeHostsRequest,
  DescribeHostsResult,
  DescribeIamInstanceProfileAssociationsRequest,
  DescribeIamInstanceProfileAssociationsResult,
  DescribeIdentityIdFormatRequest,
  DescribeIdentityIdFormatResult,
  DescribeIdFormatRequest,
  DescribeIdFormatResult,
  DescribeImageAttributeRequest,
  DescribeImageReferencesRequest,
  DescribeImageReferencesResult,
  DescribeImagesRequest,
  DescribeImagesResult,
  DescribeImageUsageReportEntriesRequest,
  DescribeImageUsageReportEntriesResult,
  DescribeImageUsageReportsRequest,
  DescribeImageUsageReportsResult,
  DescribeImportImageTasksRequest,
  DescribeImportImageTasksResult,
  DescribeImportSnapshotTasksRequest,
  DescribeImportSnapshotTasksResult,
  DescribeInstanceAttributeRequest,
  DescribeInstanceConnectEndpointsRequest,
  DescribeInstanceConnectEndpointsResult,
  DescribeInstanceCreditSpecificationsRequest,
  DescribeInstanceCreditSpecificationsResult,
  DescribeInstanceEventNotificationAttributesRequest,
  DescribeInstanceEventNotificationAttributesResult,
  DescribeInstanceEventWindowsRequest,
  DescribeInstanceEventWindowsResult,
  DescribeInstanceImageMetadataRequest,
  DescribeInstanceImageMetadataResult,
  DescribeInstanceSqlHaHistoryStatesRequest,
  DescribeInstanceSqlHaHistoryStatesResult,
  DescribeInstanceSqlHaStatesRequest,
  DescribeInstanceSqlHaStatesResult,
  DescribeInstanceStatusRequest,
  DescribeInstanceStatusResult,
  DescribeInstancesRequest,
  DescribeInstancesResult,
  DescribeInstanceTopologyRequest,
  DescribeInstanceTopologyResult,
  DescribeInstanceTypeOfferingsRequest,
  DescribeInstanceTypeOfferingsResult,
  DescribeInstanceTypesRequest,
  DescribeInstanceTypesResult,
  DescribeInternetGatewaysRequest,
  DescribeInternetGatewaysResult,
  DescribeIpamByoasnRequest,
  DescribeIpamByoasnResult,
  DescribeIpamExternalResourceVerificationTokensRequest,
  DescribeIpamExternalResourceVerificationTokensResult,
  DescribeIpamInternetRegistryAssociationsRequest,
  DescribeIpamInternetRegistryAssociationsResult,
  DescribeIpamPoliciesRequest,
  DescribeIpamPoliciesResult,
  DescribeIpamPoolAllocationsRequest,
  DescribeIpamPoolAllocationsResult,
  DescribeIpamPoolsRequest,
  DescribeIpamPoolsResult,
  DescribeIpamPrefixListResolversRequest,
  DescribeIpamPrefixListResolversResult,
  DescribeIpamPrefixListResolverTargetsRequest,
  DescribeIpamPrefixListResolverTargetsResult,
  DescribeIpamResourceDiscoveriesRequest,
  DescribeIpamResourceDiscoveriesResult,
  DescribeIpamResourceDiscoveryAssociationsRequest,
  DescribeIpamResourceDiscoveryAssociationsResult,
  DescribeIpamScopesRequest,
  DescribeIpamScopesResult,
  DescribeIpamsRequest,
  DescribeIpamsResult,
  DescribeIpv6PoolsRequest,
  DescribeIpv6PoolsResult,
  DescribeKeyPairsRequest,
  DescribeKeyPairsResult,
  DescribeLaunchTemplatesRequest,
  DescribeLaunchTemplatesResult,
  DescribeLaunchTemplateVersionsRequest,
  DescribeLaunchTemplateVersionsResult,
  DescribeLocalGatewayRouteTablesRequest,
  DescribeLocalGatewayRouteTablesResult,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult,
  DescribeLocalGatewayRouteTableVpcAssociationsRequest,
  DescribeLocalGatewayRouteTableVpcAssociationsResult,
  DescribeLocalGatewaysRequest,
  DescribeLocalGatewaysResult,
  DescribeLocalGatewayVirtualInterfaceGroupsRequest,
  DescribeLocalGatewayVirtualInterfaceGroupsResult,
  DescribeLocalGatewayVirtualInterfacesRequest,
  DescribeLocalGatewayVirtualInterfacesResult,
  DescribeLockedSnapshotsRequest,
  DescribeLockedSnapshotsResult,
  DescribeMacHostsRequest,
  DescribeMacHostsResult,
  DescribeMacModificationTasksRequest,
  DescribeMacModificationTasksResult,
  DescribeManagedPrefixListsRequest,
  DescribeManagedPrefixListsResult,
  DescribeMetricCategoriesRequest,
  DescribeMetricCategoriesResult,
  DescribeMovingAddressesRequest,
  DescribeMovingAddressesResult,
  DescribeNatGatewaysRequest,
  DescribeNatGatewaysResult,
  DescribeNetworkAclsRequest,
  DescribeNetworkAclsResult,
  DescribeNetworkInsightsAccessScopeAnalysesRequest,
  DescribeNetworkInsightsAccessScopeAnalysesResult,
  DescribeNetworkInsightsAccessScopesRequest,
  DescribeNetworkInsightsAccessScopesResult,
  DescribeNetworkInsightsAnalysesRequest,
  DescribeNetworkInsightsAnalysesResult,
  DescribeNetworkInsightsPathsRequest,
  DescribeNetworkInsightsPathsResult,
  DescribeNetworkInterfaceAttributeRequest,
  DescribeNetworkInterfaceAttributeResult,
  DescribeNetworkInterfacePermissionsRequest,
  DescribeNetworkInterfacePermissionsResult,
  DescribeNetworkInterfacesRequest,
  DescribeNetworkInterfacesResult,
  DescribeNetworkingFlexCostAllocationPoliciesRequest,
  DescribeNetworkingFlexCostAllocationPoliciesResult,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsRequest,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsResult,
  DescribeOutpostLagsRequest,
  DescribeOutpostLagsResult,
  DescribePlacementGroupsRequest,
  DescribePlacementGroupsResult,
  DescribePrefixListsRequest,
  DescribePrefixListsResult,
  DescribePrincipalIdFormatRequest,
  DescribePrincipalIdFormatResult,
  DescribePublicIpv4PoolsRequest,
  DescribePublicIpv4PoolsResult,
  DescribeRegionsRequest,
  DescribeRegionsResult,
  DescribeReplaceRootVolumeTasksRequest,
  DescribeReplaceRootVolumeTasksResult,
  DescribeReservedInstancesListingsRequest,
  DescribeReservedInstancesListingsResult,
  DescribeReservedInstancesModificationsRequest,
  DescribeReservedInstancesModificationsResult,
  DescribeReservedInstancesOfferingsRequest,
  DescribeReservedInstancesOfferingsResult,
  DescribeReservedInstancesRequest,
  DescribeReservedInstancesResult,
  DescribeRouteServerEndpointsRequest,
  DescribeRouteServerEndpointsResult,
  DescribeRouteServerPeersRequest,
  DescribeRouteServerPeersResult,
  DescribeRouteServersRequest,
  DescribeRouteServersResult,
  DescribeRouteTablesRequest,
  DescribeRouteTablesResult,
  DescribeScheduledInstanceAvailabilityRequest,
  DescribeScheduledInstanceAvailabilityResult,
  DescribeScheduledInstancesRequest,
  DescribeScheduledInstancesResult,
  DescribeSecondaryInterfacesRequest,
  DescribeSecondaryInterfacesResult,
  DescribeSecondaryNetworkAclAssociationsRequest,
  DescribeSecondaryNetworkAclAssociationsResult,
  DescribeSecondaryNetworkAclEntriesRequest,
  DescribeSecondaryNetworkAclEntriesResult,
  DescribeSecondaryNetworkAclsRequest,
  DescribeSecondaryNetworkAclsResult,
  DescribeSecondaryNetworksRequest,
  DescribeSecondaryNetworksResult,
  DescribeSecondarySubnetsRequest,
  DescribeSecondarySubnetsResult,
  DescribeSecurityGroupReferencesRequest,
  DescribeSecurityGroupReferencesResult,
  DescribeSecurityGroupRulesRequest,
  DescribeSecurityGroupRulesResult,
  DescribeSecurityGroupsRequest,
  DescribeSecurityGroupsResult,
  DescribeSecurityGroupVpcAssociationsRequest,
  DescribeSecurityGroupVpcAssociationsResult,
  DescribeServiceLinkVirtualInterfacesRequest,
  DescribeServiceLinkVirtualInterfacesResult,
  DescribeSnapshotAttributeRequest,
  DescribeSnapshotAttributeResult,
  DescribeSnapshotsRequest,
  DescribeSnapshotsResult,
  DescribeSnapshotTierStatusRequest,
  DescribeSnapshotTierStatusResult,
  DescribeSpotDatafeedSubscriptionRequest,
  DescribeSpotDatafeedSubscriptionResult,
  DescribeSpotFleetInstancesRequest,
  DescribeSpotFleetInstancesResponse,
  DescribeSpotFleetRequestHistoryRequest,
  DescribeSpotFleetRequestHistoryResponse,
  DescribeSpotFleetRequestsRequest,
  DescribeSpotFleetRequestsResponse,
  DescribeSpotInstanceRequestsRequest,
  DescribeSpotInstanceRequestsResult,
  DescribeSpotPriceHistoryRequest,
  DescribeSpotPriceHistoryResult,
  DescribeStaleSecurityGroupsRequest,
  DescribeStaleSecurityGroupsResult,
  DescribeStoreImageTasksRequest,
  DescribeStoreImageTasksResult,
  DescribeSubnetsRequest,
  DescribeSubnetsResult,
  DescribeTagsRequest,
  DescribeTagsResult,
  DescribeTrafficMirrorFilterRulesRequest,
  DescribeTrafficMirrorFilterRulesResult,
  DescribeTrafficMirrorFiltersRequest,
  DescribeTrafficMirrorFiltersResult,
  DescribeTrafficMirrorSessionsRequest,
  DescribeTrafficMirrorSessionsResult,
  DescribeTrafficMirrorTargetsRequest,
  DescribeTrafficMirrorTargetsResult,
  DescribeTransitGatewayAttachmentsRequest,
  DescribeTransitGatewayAttachmentsResult,
  DescribeTransitGatewayConnectPeersRequest,
  DescribeTransitGatewayConnectPeersResult,
  DescribeTransitGatewayConnectsRequest,
  DescribeTransitGatewayConnectsResult,
  DescribeTransitGatewayMeteringPoliciesRequest,
  DescribeTransitGatewayMeteringPoliciesResult,
  DescribeTransitGatewayMulticastDomainsRequest,
  DescribeTransitGatewayMulticastDomainsResult,
  DescribeTransitGatewayNetworkFunctionAttachmentsRequest,
  DescribeTransitGatewayNetworkFunctionAttachmentsResult,
  DescribeTransitGatewayPeeringAttachmentsRequest,
  DescribeTransitGatewayPeeringAttachmentsResult,
  DescribeTransitGatewayPolicyTablesRequest,
  DescribeTransitGatewayPolicyTablesResult,
  DescribeTransitGatewayRouteTableAnnouncementsRequest,
  DescribeTransitGatewayRouteTableAnnouncementsResult,
  DescribeTransitGatewayRouteTablesRequest,
  DescribeTransitGatewayRouteTablesResult,
  DescribeTransitGatewaysRequest,
  DescribeTransitGatewaysResult,
  DescribeTransitGatewayVpcAttachmentsRequest,
  DescribeTransitGatewayVpcAttachmentsResult,
  DescribeTrunkInterfaceAssociationsRequest,
  DescribeTrunkInterfaceAssociationsResult,
  DescribeVerifiedAccessEndpointsRequest,
  DescribeVerifiedAccessEndpointsResult,
  DescribeVerifiedAccessGroupsRequest,
  DescribeVerifiedAccessGroupsResult,
  DescribeVerifiedAccessInstanceLoggingConfigurationsRequest,
  DescribeVerifiedAccessInstanceLoggingConfigurationsResult,
  DescribeVerifiedAccessInstancesRequest,
  DescribeVerifiedAccessInstancesResult,
  DescribeVerifiedAccessTrustProvidersRequest,
  DescribeVerifiedAccessTrustProvidersResult,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult,
  DescribeVirtualEdgeNetworkGatewayRoutesRequest,
  DescribeVirtualEdgeNetworkGatewayRoutesResult,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibResult,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibResult,
  DescribeVirtualEdgeNetworkGatewayRouteTablesRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTablesResult,
  DescribeVirtualEdgeNetworkGatewaysRequest,
  DescribeVirtualEdgeNetworkGatewaysResult,
  DescribeVirtualEdgeNetworkRouteServerPeersRequest,
  DescribeVirtualEdgeNetworkRouteServerPeersResult,
  DescribeVolumeAttributeRequest,
  DescribeVolumeAttributeResult,
  DescribeVolumeStatusRequest,
  DescribeVolumeStatusResult,
  DescribeVolumesModificationsRequest,
  DescribeVolumesModificationsResult,
  DescribeVolumesRequest,
  DescribeVolumesResult,
  DescribeVpcAttributeRequest,
  DescribeVpcAttributeResult,
  DescribeVpcBlockPublicAccessExclusionsRequest,
  DescribeVpcBlockPublicAccessExclusionsResult,
  DescribeVpcBlockPublicAccessOptionsRequest,
  DescribeVpcBlockPublicAccessOptionsResult,
  DescribeVpcClassicLinkDnsSupportRequest,
  DescribeVpcClassicLinkDnsSupportResult,
  DescribeVpcClassicLinkRequest,
  DescribeVpcClassicLinkResult,
  DescribeVpcEncryptionControlsRequest,
  DescribeVpcEncryptionControlsResult,
  DescribeVpcEndpointAssociationsRequest,
  DescribeVpcEndpointAssociationsResult,
  DescribeVpcEndpointConnectionNotificationsRequest,
  DescribeVpcEndpointConnectionNotificationsResult,
  DescribeVpcEndpointConnectionsRequest,
  DescribeVpcEndpointConnectionsResult,
  DescribeVpcEndpointServiceConfigurationsRequest,
  DescribeVpcEndpointServiceConfigurationsResult,
  DescribeVpcEndpointServicePermissionsRequest,
  DescribeVpcEndpointServicePermissionsResult,
  DescribeVpcEndpointServicesRequest,
  DescribeVpcEndpointServicesResult,
  DescribeVpcEndpointsRequest,
  DescribeVpcEndpointsResult,
  DescribeVpcPeeringConnectionsRequest,
  DescribeVpcPeeringConnectionsResult,
  DescribeVpcsRequest,
  DescribeVpcsResult,
  DescribeVpnConcentratorsRequest,
  DescribeVpnConcentratorsResult,
  DescribeVpnConnectionsRequest,
  DescribeVpnConnectionsResult,
  DescribeVpnGatewaysRequest,
  DescribeVpnGatewaysResult,
  DetachClassicLinkVpcRequest,
  DetachClassicLinkVpcResult,
  DetachImageWatermarkRequest,
  DetachImageWatermarkResult,
  DetachInternetGatewayRequest,
  DetachNetworkInterfaceRequest,
  DetachVerifiedAccessTrustProviderRequest,
  DetachVerifiedAccessTrustProviderResult,
  DetachVolumeRequest,
  DetachVpnGatewayRequest,
  DisableAddressTransferRequest,
  DisableAddressTransferResult,
  DisableAllowedImagesSettingsRequest,
  DisableAllowedImagesSettingsResult,
  DisableApplicationStatusCheckSuppressionRequest,
  DisableApplicationStatusCheckSuppressionResult,
  DisableAwsNetworkPerformanceMetricSubscriptionRequest,
  DisableAwsNetworkPerformanceMetricSubscriptionResult,
  DisableAwsOrganizationsFeatureRequest,
  DisableAwsOrganizationsFeatureResult,
  DisableAwsOrganizationsManagementRequest,
  DisableAwsOrganizationsManagementResult,
  DisableCapacityManagerRequest,
  DisableCapacityManagerResult,
  DisableEbsEncryptionByDefaultRequest,
  DisableEbsEncryptionByDefaultResult,
  DisableFastLaunchRequest,
  DisableFastLaunchResult,
  DisableFastSnapshotRestoresRequest,
  DisableFastSnapshotRestoresResult,
  DisableImageBlockPublicAccessRequest,
  DisableImageBlockPublicAccessResult,
  DisableImageDeprecationRequest,
  DisableImageDeprecationResult,
  DisableImageDeregistrationProtectionRequest,
  DisableImageDeregistrationProtectionResult,
  DisableImageRequest,
  DisableImageResult,
  DisableInstanceSqlHaStandbyDetectionsRequest,
  DisableInstanceSqlHaStandbyDetectionsResult,
  DisableIpamOrganizationAdminAccountRequest,
  DisableIpamOrganizationAdminAccountResult,
  DisableIpamPolicyRequest,
  DisableIpamPolicyResult,
  DisableRouteServerPropagationRequest,
  DisableRouteServerPropagationResult,
  DisableSerialConsoleAccessRequest,
  DisableSerialConsoleAccessResult,
  DisableSnapshotBlockPublicAccessRequest,
  DisableSnapshotBlockPublicAccessResult,
  DisableTransitGatewayRouteTablePropagationRequest,
  DisableTransitGatewayRouteTablePropagationResult,
  DisableVgwRoutePropagationRequest,
  DisableVpcClassicLinkDnsSupportRequest,
  DisableVpcClassicLinkDnsSupportResult,
  DisableVpcClassicLinkRequest,
  DisableVpcClassicLinkResult,
  DisassociateAddressRequest,
  DisassociateApplicationStatusCheckRequest,
  DisassociateApplicationStatusCheckResult,
  DisassociateCapacityReservationBillingOwnerRequest,
  DisassociateCapacityReservationBillingOwnerResult,
  DisassociateClientVpnTargetNetworkRequest,
  DisassociateClientVpnTargetNetworkResult,
  DisassociateEnclaveCertificateIamRoleRequest,
  DisassociateEnclaveCertificateIamRoleResult,
  DisassociateIamInstanceProfileRequest,
  DisassociateIamInstanceProfileResult,
  DisassociateInstanceEventWindowRequest,
  DisassociateInstanceEventWindowResult,
  DisassociateIpamByoasnRequest,
  DisassociateIpamByoasnResult,
  DisassociateIpamResourceDiscoveryRequest,
  DisassociateIpamResourceDiscoveryResult,
  DisassociateKmsKeyIdRequest,
  DisassociateKmsKeyIdResult,
  DisassociateNatGatewayAddressRequest,
  DisassociateNatGatewayAddressResult,
  DisassociateNetworkingFlexCostAllocationPolicyRequest,
  DisassociateNetworkingFlexCostAllocationPolicyResult,
  DisassociateRouteServerRequest,
  DisassociateRouteServerResult,
  DisassociateRouteTableRequest,
  DisassociateSecurityGroupVpcRequest,
  DisassociateSecurityGroupVpcResult,
  DisassociateSubnetCidrBlockRequest,
  DisassociateSubnetCidrBlockResult,
  DisassociateTransitGatewayMulticastDomainRequest,
  DisassociateTransitGatewayMulticastDomainResult,
  DisassociateTransitGatewayPolicyTableRequest,
  DisassociateTransitGatewayPolicyTableResult,
  DisassociateTransitGatewayRouteTableRequest,
  DisassociateTransitGatewayRouteTableResult,
  DisassociateTrunkInterfaceRequest,
  DisassociateTrunkInterfaceResult,
  DisassociateVpcCidrBlockRequest,
  DisassociateVpcCidrBlockResult,
  EnableAddressTransferRequest,
  EnableAddressTransferResult,
  EnableAllowedImagesSettingsRequest,
  EnableAllowedImagesSettingsResult,
  EnableApplicationStatusCheckSuppressionRequest,
  EnableApplicationStatusCheckSuppressionResult,
  EnableAwsNetworkPerformanceMetricSubscriptionRequest,
  EnableAwsNetworkPerformanceMetricSubscriptionResult,
  EnableAwsOrganizationsFeatureRequest,
  EnableAwsOrganizationsFeatureResult,
  EnableAwsOrganizationsManagementRequest,
  EnableAwsOrganizationsManagementResult,
  EnableCapacityManagerRequest,
  EnableCapacityManagerResult,
  EnableEbsEncryptionByDefaultRequest,
  EnableEbsEncryptionByDefaultResult,
  EnableFastLaunchRequest,
  EnableFastLaunchResult,
  EnableFastSnapshotRestoresRequest,
  EnableFastSnapshotRestoresResult,
  EnableImageBlockPublicAccessRequest,
  EnableImageBlockPublicAccessResult,
  EnableImageDeprecationRequest,
  EnableImageDeprecationResult,
  EnableImageDeregistrationProtectionRequest,
  EnableImageDeregistrationProtectionResult,
  EnableImageRequest,
  EnableImageResult,
  EnableInstanceSqlHaStandbyDetectionsRequest,
  EnableInstanceSqlHaStandbyDetectionsResult,
  EnableIpamInternetRegistryAssociationRequest,
  EnableIpamInternetRegistryAssociationResult,
  EnableIpamOrganizationAdminAccountRequest,
  EnableIpamOrganizationAdminAccountResult,
  EnableIpamPolicyRequest,
  EnableIpamPolicyResult,
  EnableReachabilityAnalyzerOrganizationSharingRequest,
  EnableReachabilityAnalyzerOrganizationSharingResult,
  EnableRouteServerPropagationRequest,
  EnableRouteServerPropagationResult,
  EnableSerialConsoleAccessRequest,
  EnableSerialConsoleAccessResult,
  EnableSnapshotBlockPublicAccessRequest,
  EnableSnapshotBlockPublicAccessResult,
  EnableTransitGatewayRouteTablePropagationRequest,
  EnableTransitGatewayRouteTablePropagationResult,
  EnableVgwRoutePropagationRequest,
  EnableVolumeIORequest,
  EnableVpcClassicLinkDnsSupportRequest,
  EnableVpcClassicLinkDnsSupportResult,
  EnableVpcClassicLinkRequest,
  EnableVpcClassicLinkResult,
  ExportClientVpnClientCertificateRevocationListRequest,
  ExportClientVpnClientCertificateRevocationListResult,
  ExportClientVpnClientConfigurationRequest,
  ExportClientVpnClientConfigurationResult,
  ExportImageRequest,
  ExportImageResult,
  ExportTransitGatewayRoutesRequest,
  ExportTransitGatewayRoutesResult,
  ExportVerifiedAccessInstanceClientConfigurationRequest,
  ExportVerifiedAccessInstanceClientConfigurationResult,
  FailoverVolumesRequest,
  FailoverVolumesResult,
  GetActiveVpnTunnelStatusRequest,
  GetActiveVpnTunnelStatusResult,
  GetAllowedImagesSettingsRequest,
  GetAllowedImagesSettingsResult,
  GetAssociatedEnclaveCertificateIamRolesRequest,
  GetAssociatedEnclaveCertificateIamRolesResult,
  GetAssociatedIpv6PoolCidrsRequest,
  GetAssociatedIpv6PoolCidrsResult,
  GetAwsNetworkPerformanceDataRequest,
  GetAwsNetworkPerformanceDataResult,
  GetAwsOrganizationsFeatureStateRequest,
  GetAwsOrganizationsFeatureStateResult,
  GetCapacityManagerAttributesRequest,
  GetCapacityManagerAttributesResult,
  GetCapacityManagerMetricDataRequest,
  GetCapacityManagerMetricDataResult,
  GetCapacityManagerMetricDimensionsRequest,
  GetCapacityManagerMetricDimensionsResult,
  GetCapacityManagerMonitoredTagKeysRequest,
  GetCapacityManagerMonitoredTagKeysResult,
  GetCapacityManagerSupportabilityScoresRequest,
  GetCapacityManagerSupportabilityScoresResult,
  GetCapacityReservationUsageRequest,
  GetCapacityReservationUsageResult,
  GetClientVpnEndpointAuthorizationPolicyRequest,
  GetClientVpnEndpointAuthorizationPolicyResult,
  GetCoipPoolUsageRequest,
  GetCoipPoolUsageResult,
  GetConsoleOutputRequest,
  GetConsoleOutputResult,
  GetConsoleScreenshotRequest,
  GetConsoleScreenshotResult,
  GetDeclarativePoliciesReportSummaryRequest,
  GetDeclarativePoliciesReportSummaryResult,
  GetDefaultCreditSpecificationRequest,
  GetDefaultCreditSpecificationResult,
  GetEbsDefaultKmsKeyIdRequest,
  GetEbsDefaultKmsKeyIdResult,
  GetEbsEncryptionByDefaultRequest,
  GetEbsEncryptionByDefaultResult,
  GetEnabledIpamPolicyRequest,
  GetEnabledIpamPolicyResult,
  GetFlowLogsIntegrationTemplateRequest,
  GetFlowLogsIntegrationTemplateResult,
  GetGroupsForCapacityReservationRequest,
  GetGroupsForCapacityReservationResult,
  GetHostReservationPurchasePreviewRequest,
  GetHostReservationPurchasePreviewResult,
  GetImageAncestryRequest,
  GetImageAncestryResult,
  GetImageBlockPublicAccessStateRequest,
  GetImageBlockPublicAccessStateResult,
  GetImageFindingsRequest,
  GetImageFindingsResult,
  GetInstanceMetadataDefaultsRequest,
  GetInstanceMetadataDefaultsResult,
  GetInstanceTpmEkPubRequest,
  GetInstanceTpmEkPubResult,
  GetInstanceTypesFromInstanceRequirementsRequest,
  GetInstanceTypesFromInstanceRequirementsResult,
  GetInstanceUefiDataRequest,
  GetInstanceUefiDataResult,
  GetIpamAddressHistoryRequest,
  GetIpamAddressHistoryResult,
  GetIpamDiscoveredAccountsRequest,
  GetIpamDiscoveredAccountsResult,
  GetIpamDiscoveredPublicAddressesRequest,
  GetIpamDiscoveredPublicAddressesResult,
  GetIpamDiscoveredResourceCidrsRequest,
  GetIpamDiscoveredResourceCidrsResult,
  GetIpamDiscoveredRoutesRequest,
  GetIpamDiscoveredRoutesResult,
  GetIpamInternetRegistryAssociationAsnsRequest,
  GetIpamInternetRegistryAssociationAsnsResult,
  GetIpamInternetRegistryAssociationCidrsRequest,
  GetIpamInternetRegistryAssociationCidrsResult,
  GetIpamPolicyAllocationRulesRequest,
  GetIpamPolicyAllocationRulesResult,
  GetIpamPolicyOrganizationTargetsRequest,
  GetIpamPolicyOrganizationTargetsResult,
  GetIpamPoolAllocationsRequest,
  GetIpamPoolAllocationsResult,
  GetIpamPoolCidrsRequest,
  GetIpamPoolCidrsResult,
  GetIpamPrefixListResolverRulesRequest,
  GetIpamPrefixListResolverRulesResult,
  GetIpamPrefixListResolverVersionEntriesRequest,
  GetIpamPrefixListResolverVersionEntriesResult,
  GetIpamPrefixListResolverVersionsRequest,
  GetIpamPrefixListResolverVersionsResult,
  GetIpamResourceCidrsRequest,
  GetIpamResourceCidrsResult,
  GetIpamRouteOriginAuthorizationsRequest,
  GetIpamRouteOriginAuthorizationsResult,
  GetIpamRouteProtectionFindingsRequest,
  GetIpamRouteProtectionFindingsResult,
  GetIpamRoutingPolicyRegistrationDeltasRequest,
  GetIpamRoutingPolicyRegistrationDeltasResult,
  GetIpamRoutingPolicyRegistrationsRequest,
  GetIpamRoutingPolicyRegistrationsResult,
  GetLaunchTemplateDataRequest,
  GetLaunchTemplateDataResult,
  GetManagedPrefixListAssociationsRequest,
  GetManagedPrefixListAssociationsResult,
  GetManagedPrefixListEntriesRequest,
  GetManagedPrefixListEntriesResult,
  GetManagedResourceVisibilityRequest,
  GetManagedResourceVisibilityResult,
  GetNetworkInsightsAccessScopeAnalysisFindingsRequest,
  GetNetworkInsightsAccessScopeAnalysisFindingsResult,
  GetNetworkInsightsAccessScopeContentRequest,
  GetNetworkInsightsAccessScopeContentResult,
  GetNetworkingFlexCostAllocationPolicyVersionsRequest,
  GetNetworkingFlexCostAllocationPolicyVersionsResult,
  GetPasswordDataRequest,
  GetPasswordDataResult,
  GetReservedInstancesExchangeQuoteRequest,
  GetReservedInstancesExchangeQuoteResult,
  GetRouteServerAssociationsRequest,
  GetRouteServerAssociationsResult,
  GetRouteServerPropagationsRequest,
  GetRouteServerPropagationsResult,
  GetRouteServerRoutingDatabaseRequest,
  GetRouteServerRoutingDatabaseResult,
  GetSecurityGroupsForVpcRequest,
  GetSecurityGroupsForVpcResult,
  GetSerialConsoleAccessStatusRequest,
  GetSerialConsoleAccessStatusResult,
  GetSnapshotBlockPublicAccessStateRequest,
  GetSnapshotBlockPublicAccessStateResult,
  GetSpotPlacementScoresRequest,
  GetSpotPlacementScoresResult,
  GetSubnetCidrReservationsRequest,
  GetSubnetCidrReservationsResult,
  GetTransitGatewayAttachmentNatConfigurationRequest,
  GetTransitGatewayAttachmentNatConfigurationResult,
  GetTransitGatewayAttachmentPropagationsRequest,
  GetTransitGatewayAttachmentPropagationsResult,
  GetTransitGatewayMeteringPolicyEntriesRequest,
  GetTransitGatewayMeteringPolicyEntriesResult,
  GetTransitGatewayMulticastDomainAssociationsRequest,
  GetTransitGatewayMulticastDomainAssociationsResult,
  GetTransitGatewayPolicyTableAssociationsRequest,
  GetTransitGatewayPolicyTableAssociationsResult,
  GetTransitGatewayPolicyTableEntriesRequest,
  GetTransitGatewayPolicyTableEntriesResult,
  GetTransitGatewayPrefixListReferencesRequest,
  GetTransitGatewayPrefixListReferencesResult,
  GetTransitGatewayRouteTableAssociationsRequest,
  GetTransitGatewayRouteTableAssociationsResult,
  GetTransitGatewayRouteTablePropagationsRequest,
  GetTransitGatewayRouteTablePropagationsResult,
  GetVerifiedAccessEndpointPolicyRequest,
  GetVerifiedAccessEndpointPolicyResult,
  GetVerifiedAccessEndpointTargetsRequest,
  GetVerifiedAccessEndpointTargetsResult,
  GetVerifiedAccessGroupPolicyRequest,
  GetVerifiedAccessGroupPolicyResult,
  GetVpcResourcesBlockingEncryptionEnforcementRequest,
  GetVpcResourcesBlockingEncryptionEnforcementResult,
  GetVpnConnectionDeviceSampleConfigurationRequest,
  GetVpnConnectionDeviceSampleConfigurationResult,
  GetVpnConnectionDeviceTypesRequest,
  GetVpnConnectionDeviceTypesResult,
  GetVpnTunnelReplacementStatusRequest,
  GetVpnTunnelReplacementStatusResult,
  ImageAttribute,
  ImportClientVpnClientCertificateRevocationListRequest,
  ImportClientVpnClientCertificateRevocationListResult,
  ImportImageRequest,
  ImportImageResult,
  ImportInstanceRequest,
  ImportInstanceResult,
  ImportKeyPairRequest,
  ImportKeyPairResult,
  ImportSnapshotRequest,
  ImportSnapshotResult,
  ImportVolumeRequest,
  ImportVolumeResult,
  InstanceAttribute,
  KeyPair,
  ListImagesInRecycleBinRequest,
  ListImagesInRecycleBinResult,
  ListSnapshotsInRecycleBinRequest,
  ListSnapshotsInRecycleBinResult,
  ListVolumesInRecycleBinRequest,
  ListVolumesInRecycleBinResult,
  LockSnapshotRequest,
  LockSnapshotResult,
  ModifyAccountVpcEncryptionControlRequest,
  ModifyAccountVpcEncryptionControlResult,
  ModifyAddressAttributeRequest,
  ModifyAddressAttributeResult,
  ModifyApplicationStatusCheckRequest,
  ModifyApplicationStatusCheckResult,
  ModifyAvailabilityZoneGroupRequest,
  ModifyAvailabilityZoneGroupResult,
  ModifyCapacityReservationFleetRequest,
  ModifyCapacityReservationFleetResult,
  ModifyCapacityReservationRequest,
  ModifyCapacityReservationResult,
  ModifyClientVpnEndpointAuthorizationPolicyRequest,
  ModifyClientVpnEndpointAuthorizationPolicyResult,
  ModifyClientVpnEndpointRequest,
  ModifyClientVpnEndpointResult,
  ModifyDefaultCreditSpecificationRequest,
  ModifyDefaultCreditSpecificationResult,
  ModifyEbsDefaultKmsKeyIdRequest,
  ModifyEbsDefaultKmsKeyIdResult,
  ModifyFleetRequest,
  ModifyFleetResult,
  ModifyFpgaImageAttributeRequest,
  ModifyFpgaImageAttributeResult,
  ModifyHostsRequest,
  ModifyHostsResult,
  ModifyIdentityIdFormatRequest,
  ModifyIdFormatRequest,
  ModifyImageAttributeRequest,
  ModifyInstanceAttributeRequest,
  ModifyInstanceCapacityReservationAttributesRequest,
  ModifyInstanceCapacityReservationAttributesResult,
  ModifyInstanceConnectEndpointRequest,
  ModifyInstanceConnectEndpointResult,
  ModifyInstanceCpuOptionsRequest,
  ModifyInstanceCpuOptionsResult,
  ModifyInstanceCreditSpecificationRequest,
  ModifyInstanceCreditSpecificationResult,
  ModifyInstanceEventStartTimeRequest,
  ModifyInstanceEventStartTimeResult,
  ModifyInstanceEventWindowRequest,
  ModifyInstanceEventWindowResult,
  ModifyInstanceMaintenanceOptionsRequest,
  ModifyInstanceMaintenanceOptionsResult,
  ModifyInstanceMetadataDefaultsRequest,
  ModifyInstanceMetadataDefaultsResult,
  ModifyInstanceMetadataOptionsRequest,
  ModifyInstanceMetadataOptionsResult,
  ModifyInstanceNetworkPerformanceRequest,
  ModifyInstanceNetworkPerformanceResult,
  ModifyInstancePlacementRequest,
  ModifyInstancePlacementResult,
  ModifyIpamPolicyAllocationRulesRequest,
  ModifyIpamPolicyAllocationRulesResult,
  ModifyIpamPoolAllocationRequest,
  ModifyIpamPoolAllocationResult,
  ModifyIpamPoolRequest,
  ModifyIpamPoolResult,
  ModifyIpamPrefixListResolverRequest,
  ModifyIpamPrefixListResolverResult,
  ModifyIpamPrefixListResolverTargetRequest,
  ModifyIpamPrefixListResolverTargetResult,
  ModifyIpamRequest,
  ModifyIpamResourceCidrRequest,
  ModifyIpamResourceCidrResult,
  ModifyIpamResourceDiscoveryRequest,
  ModifyIpamResourceDiscoveryResult,
  ModifyIpamResult,
  ModifyIpamRoutingPolicyRegistrationRequest,
  ModifyIpamRoutingPolicyRegistrationResult,
  ModifyIpamScopeRequest,
  ModifyIpamScopeResult,
  ModifyLaunchTemplateRequest,
  ModifyLaunchTemplateResult,
  ModifyLocalGatewayRouteRequest,
  ModifyLocalGatewayRouteResult,
  ModifyManagedPrefixListRequest,
  ModifyManagedPrefixListResult,
  ModifyManagedResourceVisibilityRequest,
  ModifyManagedResourceVisibilityResult,
  ModifyMetricCategoryRequest,
  ModifyMetricCategoryResult,
  ModifyNetworkInterfaceAttributeRequest,
  ModifyNetworkingFlexCostAllocationPolicyRequest,
  ModifyNetworkingFlexCostAllocationPolicyResult,
  ModifyPrivateDnsNameOptionsRequest,
  ModifyPrivateDnsNameOptionsResult,
  ModifyPublicIpDnsNameOptionsRequest,
  ModifyPublicIpDnsNameOptionsResult,
  ModifyReservedInstancesRequest,
  ModifyReservedInstancesResult,
  ModifyRouteServerRequest,
  ModifyRouteServerResult,
  ModifySecurityGroupAttributeRequest,
  ModifySecurityGroupAttributeResult,
  ModifySecurityGroupRulesRequest,
  ModifySecurityGroupRulesResult,
  ModifySnapshotAttributeRequest,
  ModifySnapshotTierRequest,
  ModifySnapshotTierResult,
  ModifySpotFleetRequestRequest,
  ModifySpotFleetRequestResponse,
  ModifySubnetAttributeRequest,
  ModifyTrafficMirrorFilterNetworkServicesRequest,
  ModifyTrafficMirrorFilterNetworkServicesResult,
  ModifyTrafficMirrorFilterRuleRequest,
  ModifyTrafficMirrorFilterRuleResult,
  ModifyTrafficMirrorSessionRequest,
  ModifyTrafficMirrorSessionResult,
  ModifyTransitGatewayAttachmentNatConfigurationRequest,
  ModifyTransitGatewayAttachmentNatConfigurationResult,
  ModifyTransitGatewayMeteringPolicyRequest,
  ModifyTransitGatewayMeteringPolicyResult,
  ModifyTransitGatewayNetworkFunctionAttachmentRequest,
  ModifyTransitGatewayNetworkFunctionAttachmentResult,
  ModifyTransitGatewayPeeringAttachmentRequest,
  ModifyTransitGatewayPeeringAttachmentResult,
  ModifyTransitGatewayPolicyTableEntryRequest,
  ModifyTransitGatewayPolicyTableEntryResult,
  ModifyTransitGatewayPrefixListReferenceRequest,
  ModifyTransitGatewayPrefixListReferenceResult,
  ModifyTransitGatewayRequest,
  ModifyTransitGatewayResult,
  ModifyTransitGatewayVpcAttachmentRequest,
  ModifyTransitGatewayVpcAttachmentResult,
  ModifyVerifiedAccessEndpointPolicyRequest,
  ModifyVerifiedAccessEndpointPolicyResult,
  ModifyVerifiedAccessEndpointRequest,
  ModifyVerifiedAccessEndpointResult,
  ModifyVerifiedAccessGroupPolicyRequest,
  ModifyVerifiedAccessGroupPolicyResult,
  ModifyVerifiedAccessGroupRequest,
  ModifyVerifiedAccessGroupResult,
  ModifyVerifiedAccessInstanceLoggingConfigurationRequest,
  ModifyVerifiedAccessInstanceLoggingConfigurationResult,
  ModifyVerifiedAccessInstanceRequest,
  ModifyVerifiedAccessInstanceResult,
  ModifyVerifiedAccessTrustProviderRequest,
  ModifyVerifiedAccessTrustProviderResult,
  ModifyVolumeAttributeRequest,
  ModifyVolumeRequest,
  ModifyVolumeResult,
  ModifyVpcAttributeRequest,
  ModifyVpcBlockPublicAccessExclusionRequest,
  ModifyVpcBlockPublicAccessExclusionResult,
  ModifyVpcBlockPublicAccessOptionsRequest,
  ModifyVpcBlockPublicAccessOptionsResult,
  ModifyVpcEncryptionControlRequest,
  ModifyVpcEncryptionControlResult,
  ModifyVpcEndpointConnectionNotificationRequest,
  ModifyVpcEndpointConnectionNotificationResult,
  ModifyVpcEndpointPayerResponsibilityRequest,
  ModifyVpcEndpointPayerResponsibilityResult,
  ModifyVpcEndpointRequest,
  ModifyVpcEndpointResult,
  ModifyVpcEndpointServiceConfigurationRequest,
  ModifyVpcEndpointServiceConfigurationResult,
  ModifyVpcEndpointServicePayerResponsibilityRequest,
  ModifyVpcEndpointServicePayerResponsibilityResult,
  ModifyVpcEndpointServicePermissionsRequest,
  ModifyVpcEndpointServicePermissionsResult,
  ModifyVpcPeeringConnectionOptionsRequest,
  ModifyVpcPeeringConnectionOptionsResult,
  ModifyVpcTenancyRequest,
  ModifyVpcTenancyResult,
  ModifyVpnConnectionOptionsRequest,
  ModifyVpnConnectionOptionsResult,
  ModifyVpnConnectionRequest,
  ModifyVpnConnectionResult,
  ModifyVpnTunnelCertificateRequest,
  ModifyVpnTunnelCertificateResult,
  ModifyVpnTunnelOptionsRequest,
  ModifyVpnTunnelOptionsResult,
  MonitorInstancesRequest,
  MonitorInstancesResult,
  MoveAddressToVpcRequest,
  MoveAddressToVpcResult,
  MoveByoipCidrToIpamRequest,
  MoveByoipCidrToIpamResult,
  MoveCapacityReservationInstancesRequest,
  MoveCapacityReservationInstancesResult,
  ProvisionByoipCidrRequest,
  ProvisionByoipCidrResult,
  ProvisionIpamByoasnRequest,
  ProvisionIpamByoasnResult,
  ProvisionIpamPoolCidrRequest,
  ProvisionIpamPoolCidrResult,
  ProvisionPublicIpv4PoolCidrRequest,
  ProvisionPublicIpv4PoolCidrResult,
  PurchaseCapacityBlockExtensionRequest,
  PurchaseCapacityBlockExtensionResult,
  PurchaseCapacityBlockRequest,
  PurchaseCapacityBlockResult,
  PurchaseHostReservationRequest,
  PurchaseHostReservationResult,
  PurchaseReservedInstancesOfferingRequest,
  PurchaseReservedInstancesOfferingResult,
  PurchaseScheduledInstancesRequest,
  PurchaseScheduledInstancesResult,
  RebootInstancesRequest,
  RegisterImageRequest,
  RegisterImageResult,
  RegisterInstanceEventNotificationAttributesRequest,
  RegisterInstanceEventNotificationAttributesResult,
  RegisterTransitGatewayMulticastGroupMembersRequest,
  RegisterTransitGatewayMulticastGroupMembersResult,
  RegisterTransitGatewayMulticastGroupSourcesRequest,
  RegisterTransitGatewayMulticastGroupSourcesResult,
  RejectCapacityReservationBillingOwnershipRequest,
  RejectCapacityReservationBillingOwnershipResult,
  RejectTransitGatewayClientVpnAttachmentRequest,
  RejectTransitGatewayClientVpnAttachmentResult,
  RejectTransitGatewayMulticastDomainAssociationsRequest,
  RejectTransitGatewayMulticastDomainAssociationsResult,
  RejectTransitGatewayPeeringAttachmentRequest,
  RejectTransitGatewayPeeringAttachmentResult,
  RejectTransitGatewaySseConnectAttachmentRequest,
  RejectTransitGatewaySseConnectAttachmentResult,
  RejectTransitGatewayVpcAttachmentRequest,
  RejectTransitGatewayVpcAttachmentResult,
  RejectVpcEndpointConnectionsRequest,
  RejectVpcEndpointConnectionsResult,
  RejectVpcPeeringConnectionRequest,
  RejectVpcPeeringConnectionResult,
  ReleaseAddressRequest,
  ReleaseHostsRequest,
  ReleaseHostsResult,
  ReleaseIpamPoolAllocationRequest,
  ReleaseIpamPoolAllocationResult,
  ReplaceIamInstanceProfileAssociationRequest,
  ReplaceIamInstanceProfileAssociationResult,
  ReplaceImageCriteriaInAllowedImagesSettingsRequest,
  ReplaceImageCriteriaInAllowedImagesSettingsResult,
  ReplaceImageInstanceTypeSpecificationRequest,
  ReplaceImageInstanceTypeSpecificationResult,
  ReplaceNetworkAclAssociationRequest,
  ReplaceNetworkAclAssociationResult,
  ReplaceNetworkAclEntryRequest,
  ReplaceRouteRequest,
  ReplaceRouteTableAssociationRequest,
  ReplaceRouteTableAssociationResult,
  ReplaceTransitGatewayRouteRequest,
  ReplaceTransitGatewayRouteResult,
  ReplaceVpnTunnelRequest,
  ReplaceVpnTunnelResult,
  ReportInstanceStatusRequest,
  RequestSpotFleetRequest,
  RequestSpotFleetResponse,
  RequestSpotInstancesRequest,
  RequestSpotInstancesResult,
  Reservation1,
  ResetAddressAttributeRequest,
  ResetAddressAttributeResult,
  ResetEbsDefaultKmsKeyIdRequest,
  ResetEbsDefaultKmsKeyIdResult,
  ResetFpgaImageAttributeRequest,
  ResetFpgaImageAttributeResult,
  ResetImageAttributeRequest,
  ResetInstanceAttributeRequest,
  ResetNetworkInterfaceAttributeRequest,
  ResetSecurityGroupAttributeRequest,
  ResetSecurityGroupAttributeResult,
  ResetSnapshotAttributeRequest,
  RestoreAddressToClassicRequest,
  RestoreAddressToClassicResult,
  RestoreImageFromRecycleBinRequest,
  RestoreImageFromRecycleBinResult,
  RestoreManagedPrefixListVersionRequest,
  RestoreManagedPrefixListVersionResult,
  RestoreSnapshotFromRecycleBinRequest,
  RestoreSnapshotFromRecycleBinResult,
  RestoreSnapshotTierRequest,
  RestoreSnapshotTierResult,
  RestoreVolumeFromRecycleBinRequest,
  RestoreVolumeFromRecycleBinResult,
  RevokeClientVpnIngressRequest,
  RevokeClientVpnIngressResult,
  RevokeSecurityGroupEgressRequest,
  RevokeSecurityGroupEgressResult,
  RevokeSecurityGroupIngressRequest,
  RevokeSecurityGroupIngressResult,
  RunInstancesRequest,
  RunScheduledInstancesRequest,
  RunScheduledInstancesResult,
  SearchLocalGatewayRoutesRequest,
  SearchLocalGatewayRoutesResult,
  SearchTransitGatewayMulticastGroupsRequest,
  SearchTransitGatewayMulticastGroupsResult,
  SearchTransitGatewayRoutesRequest,
  SearchTransitGatewayRoutesResult,
  SendDiagnosticInterruptRequest,
  Snapshot1,
  StartDeclarativePoliciesReportRequest,
  StartDeclarativePoliciesReportResult,
  StartInstancesRequest,
  StartInstancesResult,
  StartNetworkInsightsAccessScopeAnalysisRequest,
  StartNetworkInsightsAccessScopeAnalysisResult,
  StartNetworkInsightsAnalysisRequest,
  StartNetworkInsightsAnalysisResult,
  StartVpcEndpointServicePrivateDnsVerificationRequest,
  StartVpcEndpointServicePrivateDnsVerificationResult,
  StopInstancesRequest,
  StopInstancesResult,
  TerminateClientVpnConnectionsRequest,
  TerminateClientVpnConnectionsResult,
  TerminateInstancesRequest,
  TerminateInstancesResult,
  UnassignIpv6AddressesRequest,
  UnassignIpv6AddressesResult,
  UnassignPrivateIpAddressesRequest,
  UnassignPrivateNatGatewayAddressRequest,
  UnassignPrivateNatGatewayAddressResult,
  UnlockSnapshotRequest,
  UnlockSnapshotResult,
  UnmonitorInstancesRequest,
  UnmonitorInstancesResult,
  UpdateCapacityManagerMonitoredTagKeysRequest,
  UpdateCapacityManagerMonitoredTagKeysResult,
  UpdateCapacityManagerOrganizationsAccessRequest,
  UpdateCapacityManagerOrganizationsAccessResult,
  UpdateInterruptibleCapacityReservationAllocationRequest,
  UpdateInterruptibleCapacityReservationAllocationResult,
  UpdateSecurityGroupRuleDescriptionsEgressRequest,
  UpdateSecurityGroupRuleDescriptionsEgressResult,
  UpdateSecurityGroupRuleDescriptionsIngressRequest,
  UpdateSecurityGroupRuleDescriptionsIngressResult,
  ValidateSecurityGroupQuotasForInterfaceRequest,
  ValidateSecurityGroupQuotasForInterfaceResult,
  Volume1,
  VolumeAttachment1,
  WithdrawByoipCidrRequest,
  WithdrawByoipCidrResult,
} from "./schemas.js";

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
    input: AcceptAddressTransferRequest,
    output: AcceptAddressTransferResult,
    errors: [],
  } as const);

const acceptCapacityReservationBillingOwnershipOperation = () =>
  queryOperation({
    name: "AcceptCapacityReservationBillingOwnership",
    input: AcceptCapacityReservationBillingOwnershipRequest,
    output: AcceptCapacityReservationBillingOwnershipResult,
    errors: [],
  } as const);

const acceptReservedInstancesExchangeQuoteOperation = () =>
  queryOperation({
    name: "AcceptReservedInstancesExchangeQuote",
    input: AcceptReservedInstancesExchangeQuoteRequest,
    output: AcceptReservedInstancesExchangeQuoteResult,
    errors: [],
  } as const);

const acceptTransitGatewayClientVpnAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayClientVpnAttachment",
    input: AcceptTransitGatewayClientVpnAttachmentRequest,
    output: AcceptTransitGatewayClientVpnAttachmentResult,
    errors: [],
  } as const);

const acceptTransitGatewayMulticastDomainAssociationsOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayMulticastDomainAssociations",
    input: AcceptTransitGatewayMulticastDomainAssociationsRequest,
    output: AcceptTransitGatewayMulticastDomainAssociationsResult,
    errors: [],
  } as const);

const acceptTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayPeeringAttachment",
    input: AcceptTransitGatewayPeeringAttachmentRequest,
    output: AcceptTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const acceptTransitGatewaySseConnectAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewaySseConnectAttachment",
    input: AcceptTransitGatewaySseConnectAttachmentRequest,
    output: AcceptTransitGatewaySseConnectAttachmentResult,
    errors: [],
  } as const);

const acceptTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "AcceptTransitGatewayVpcAttachment",
    input: AcceptTransitGatewayVpcAttachmentRequest,
    output: AcceptTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const acceptVpcEndpointConnectionsOperation = () =>
  queryOperation({
    name: "AcceptVpcEndpointConnections",
    input: AcceptVpcEndpointConnectionsRequest,
    output: AcceptVpcEndpointConnectionsResult,
    errors: [],
  } as const);

const acceptVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "AcceptVpcPeeringConnection",
    input: AcceptVpcPeeringConnectionRequest,
    output: AcceptVpcPeeringConnectionResult,
    errors: [],
  } as const);

const advertiseByoipCidrOperation = () =>
  queryOperation({
    name: "AdvertiseByoipCidr",
    input: AdvertiseByoipCidrRequest,
    output: AdvertiseByoipCidrResult,
    errors: [],
  } as const);

const allocateAddressOperation = () =>
  queryOperation({
    name: "AllocateAddress",
    input: AllocateAddressRequest,
    output: AllocateAddressResult,
    errors: [],
  } as const);

const allocateHostsOperation = () =>
  queryOperation({
    name: "AllocateHosts",
    input: AllocateHostsRequest,
    output: AllocateHostsResult,
    errors: [],
  } as const);

const allocateIpamPoolCidrOperation = () =>
  queryOperation({
    name: "AllocateIpamPoolCidr",
    idempotencyTokens: ["ClientToken"],
    input: AllocateIpamPoolCidrRequest,
    output: AllocateIpamPoolCidrResult,
    errors: [],
  } as const);

const applySecurityGroupsToClientVpnTargetNetworkOperation = () =>
  queryOperation({
    name: "ApplySecurityGroupsToClientVpnTargetNetwork",
    input: ApplySecurityGroupsToClientVpnTargetNetworkRequest,
    output: ApplySecurityGroupsToClientVpnTargetNetworkResult,
    errors: [],
  } as const);

const assignIpv6AddressesOperation = () =>
  queryOperation({
    name: "AssignIpv6Addresses",
    input: AssignIpv6AddressesRequest,
    output: AssignIpv6AddressesResult,
    errors: [],
  } as const);

const assignPrivateIpAddressesOperation = () =>
  queryOperation({
    name: "AssignPrivateIpAddresses",
    input: AssignPrivateIpAddressesRequest,
    output: AssignPrivateIpAddressesResult,
    errors: [],
  } as const);

const assignPrivateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "AssignPrivateNatGatewayAddress",
    input: AssignPrivateNatGatewayAddressRequest,
    output: AssignPrivateNatGatewayAddressResult,
    errors: [],
  } as const);

const associateAddressOperation = () =>
  queryOperation({
    name: "AssociateAddress",
    input: AssociateAddressRequest,
    output: AssociateAddressResult,
    errors: [],
  } as const);

const associateApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "AssociateApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: AssociateApplicationStatusCheckRequest,
    output: AssociateApplicationStatusCheckResult,
    errors: [],
  } as const);

const associateCapacityReservationBillingOwnerOperation = () =>
  queryOperation({
    name: "AssociateCapacityReservationBillingOwner",
    input: AssociateCapacityReservationBillingOwnerRequest,
    output: AssociateCapacityReservationBillingOwnerResult,
    errors: [],
  } as const);

const associateClientVpnTargetNetworkOperation = () =>
  queryOperation({
    name: "AssociateClientVpnTargetNetwork",
    idempotencyTokens: ["ClientToken"],
    input: AssociateClientVpnTargetNetworkRequest,
    output: AssociateClientVpnTargetNetworkResult,
    errors: [],
  } as const);

const associateDhcpOptionsOperation = () =>
  queryOperation({
    name: "AssociateDhcpOptions",
    input: AssociateDhcpOptionsRequest,
    output: Void,
    errors: [],
  } as const);

const associateEnclaveCertificateIamRoleOperation = () =>
  queryOperation({
    name: "AssociateEnclaveCertificateIamRole",
    input: AssociateEnclaveCertificateIamRoleRequest,
    output: AssociateEnclaveCertificateIamRoleResult,
    errors: [],
  } as const);

const associateIamInstanceProfileOperation = () =>
  queryOperation({
    name: "AssociateIamInstanceProfile",
    input: AssociateIamInstanceProfileRequest,
    output: AssociateIamInstanceProfileResult,
    errors: [],
  } as const);

const associateInstanceEventWindowOperation = () =>
  queryOperation({
    name: "AssociateInstanceEventWindow",
    input: AssociateInstanceEventWindowRequest,
    output: AssociateInstanceEventWindowResult,
    errors: [],
  } as const);

const associateIpamByoasnOperation = () =>
  queryOperation({
    name: "AssociateIpamByoasn",
    input: AssociateIpamByoasnRequest,
    output: AssociateIpamByoasnResult,
    errors: [],
  } as const);

const associateIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "AssociateIpamResourceDiscovery",
    idempotencyTokens: ["ClientToken"],
    input: AssociateIpamResourceDiscoveryRequest,
    output: AssociateIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const associateKmsKeyIdOperation = () =>
  queryOperation({
    name: "AssociateKmsKeyId",
    input: AssociateKmsKeyIdRequest,
    output: AssociateKmsKeyIdResult,
    errors: [],
  } as const);

const associateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "AssociateNatGatewayAddress",
    input: AssociateNatGatewayAddressRequest,
    output: AssociateNatGatewayAddressResult,
    errors: [],
  } as const);

const associateNetworkingFlexCostAllocationPolicyOperation = () =>
  queryOperation({
    name: "AssociateNetworkingFlexCostAllocationPolicy",
    idempotencyTokens: ["ClientToken"],
    input: AssociateNetworkingFlexCostAllocationPolicyRequest,
    output: AssociateNetworkingFlexCostAllocationPolicyResult,
    errors: [],
  } as const);

const associateRouteServerOperation = () =>
  queryOperation({
    name: "AssociateRouteServer",
    input: AssociateRouteServerRequest,
    output: AssociateRouteServerResult,
    errors: [],
  } as const);

const associateRouteTableOperation = () =>
  queryOperation({
    name: "AssociateRouteTable",
    input: AssociateRouteTableRequest,
    output: AssociateRouteTableResult,
    errors: [],
  } as const);

const associateSecurityGroupVpcOperation = () =>
  queryOperation({
    name: "AssociateSecurityGroupVpc",
    input: AssociateSecurityGroupVpcRequest,
    output: AssociateSecurityGroupVpcResult,
    errors: [],
  } as const);

const associateSubnetCidrBlockOperation = () =>
  queryOperation({
    name: "AssociateSubnetCidrBlock",
    input: AssociateSubnetCidrBlockRequest,
    output: AssociateSubnetCidrBlockResult,
    errors: [],
  } as const);

const associateTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "AssociateTransitGatewayMulticastDomain",
    input: AssociateTransitGatewayMulticastDomainRequest,
    output: AssociateTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const associateTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "AssociateTransitGatewayPolicyTable",
    input: AssociateTransitGatewayPolicyTableRequest,
    output: AssociateTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const associateTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "AssociateTransitGatewayRouteTable",
    input: AssociateTransitGatewayRouteTableRequest,
    output: AssociateTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const associateTrunkInterfaceOperation = () =>
  queryOperation({
    name: "AssociateTrunkInterface",
    idempotencyTokens: ["ClientToken"],
    input: AssociateTrunkInterfaceRequest,
    output: AssociateTrunkInterfaceResult,
    errors: [],
  } as const);

const associateVpcCidrBlockOperation = () =>
  queryOperation({
    name: "AssociateVpcCidrBlock",
    input: AssociateVpcCidrBlockRequest,
    output: AssociateVpcCidrBlockResult,
    errors: [],
  } as const);

const attachClassicLinkVpcOperation = () =>
  queryOperation({
    name: "AttachClassicLinkVpc",
    input: AttachClassicLinkVpcRequest,
    output: AttachClassicLinkVpcResult,
    errors: [],
  } as const);

const attachImageWatermarkOperation = () =>
  queryOperation({
    name: "AttachImageWatermark",
    input: AttachImageWatermarkRequest,
    output: AttachImageWatermarkResult,
    errors: [],
  } as const);

const attachInternetGatewayOperation = () =>
  queryOperation({
    name: "AttachInternetGateway",
    input: AttachInternetGatewayRequest,
    output: Void,
    errors: [],
  } as const);

const attachNetworkInterfaceOperation = () =>
  queryOperation({
    name: "AttachNetworkInterface",
    input: AttachNetworkInterfaceRequest,
    output: AttachNetworkInterfaceResult,
    errors: [],
  } as const);

const attachVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "AttachVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: AttachVerifiedAccessTrustProviderRequest,
    output: AttachVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const attachVolumeOperation = () =>
  queryOperation({
    name: "AttachVolume",
    input: AttachVolumeRequest,
    output: VolumeAttachment1,
    errors: [],
  } as const);

const attachVpnGatewayOperation = () =>
  queryOperation({
    name: "AttachVpnGateway",
    input: AttachVpnGatewayRequest,
    output: AttachVpnGatewayResult,
    errors: [],
  } as const);

const authorizeClientVpnIngressOperation = () =>
  queryOperation({
    name: "AuthorizeClientVpnIngress",
    idempotencyTokens: ["ClientToken"],
    input: AuthorizeClientVpnIngressRequest,
    output: AuthorizeClientVpnIngressResult,
    errors: [],
  } as const);

const authorizeSecurityGroupEgressOperation = () =>
  queryOperation({
    name: "AuthorizeSecurityGroupEgress",
    input: AuthorizeSecurityGroupEgressRequest,
    output: AuthorizeSecurityGroupEgressResult,
    errors: [],
  } as const);

const authorizeSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "AuthorizeSecurityGroupIngress",
    input: AuthorizeSecurityGroupIngressRequest,
    output: AuthorizeSecurityGroupIngressResult,
    errors: [],
  } as const);

const batchModifyIpamRoutingPolicyRegistrationsOperation = () =>
  queryOperation({
    name: "BatchModifyIpamRoutingPolicyRegistrations",
    idempotencyTokens: ["ClientToken"],
    input: BatchModifyIpamRoutingPolicyRegistrationsRequest,
    output: BatchModifyIpamRoutingPolicyRegistrationsResult,
    errors: [],
  } as const);

const bundleInstanceOperation = () =>
  queryOperation({
    name: "BundleInstance",
    input: BundleInstanceRequest,
    output: BundleInstanceResult,
    errors: [],
  } as const);

const cancelBundleTaskOperation = () =>
  queryOperation({
    name: "CancelBundleTask",
    input: CancelBundleTaskRequest,
    output: CancelBundleTaskResult,
    errors: [],
  } as const);

const cancelCapacityReservationOperation = () =>
  queryOperation({
    name: "CancelCapacityReservation",
    input: CancelCapacityReservationRequest,
    output: CancelCapacityReservationResult,
    errors: [],
  } as const);

const cancelCapacityReservationFleetsOperation = () =>
  queryOperation({
    name: "CancelCapacityReservationFleets",
    input: CancelCapacityReservationFleetsRequest,
    output: CancelCapacityReservationFleetsResult,
    errors: [],
  } as const);

const cancelConversionTaskOperation = () =>
  queryOperation({
    name: "CancelConversionTask",
    input: CancelConversionRequest,
    output: Void,
    errors: [],
  } as const);

const cancelDeclarativePoliciesReportOperation = () =>
  queryOperation({
    name: "CancelDeclarativePoliciesReport",
    input: CancelDeclarativePoliciesReportRequest,
    output: CancelDeclarativePoliciesReportResult,
    errors: [],
  } as const);

const cancelExportTaskOperation = () =>
  queryOperation({
    name: "CancelExportTask",
    input: CancelExportTaskRequest,
    output: Void,
    errors: [],
  } as const);

const cancelImageLaunchPermissionOperation = () =>
  queryOperation({
    name: "CancelImageLaunchPermission",
    input: CancelImageLaunchPermissionRequest,
    output: CancelImageLaunchPermissionResult,
    errors: [],
  } as const);

const cancelImportTaskOperation = () =>
  queryOperation({
    name: "CancelImportTask",
    input: CancelImportTaskRequest,
    output: CancelImportTaskResult,
    errors: [],
  } as const);

const cancelReservedInstancesListingOperation = () =>
  queryOperation({
    name: "CancelReservedInstancesListing",
    input: CancelReservedInstancesListingRequest,
    output: CancelReservedInstancesListingResult,
    errors: [],
  } as const);

const cancelSpotFleetRequestsOperation = () =>
  queryOperation({
    name: "CancelSpotFleetRequests",
    input: CancelSpotFleetRequestsRequest,
    output: CancelSpotFleetRequestsResponse,
    errors: [],
  } as const);

const cancelSpotInstanceRequestsOperation = () =>
  queryOperation({
    name: "CancelSpotInstanceRequests",
    input: CancelSpotInstanceRequestsRequest,
    output: CancelSpotInstanceRequestsResult,
    errors: [],
  } as const);

const confirmProductInstanceOperation = () =>
  queryOperation({
    name: "ConfirmProductInstance",
    input: ConfirmProductInstanceRequest,
    output: ConfirmProductInstanceResult,
    errors: [],
  } as const);

const copyFpgaImageOperation = () =>
  queryOperation({
    name: "CopyFpgaImage",
    input: CopyFpgaImageRequest,
    output: CopyFpgaImageResult,
    errors: [],
  } as const);

const copyImageOperation = () =>
  queryOperation({
    name: "CopyImage",
    idempotencyTokens: ["ClientToken"],
    input: CopyImageRequest,
    output: CopyImageResult,
    errors: [],
  } as const);

const copySnapshotOperation = () =>
  queryOperation({
    name: "CopySnapshot",
    input: CopySnapshotRequest,
    output: CopySnapshotResult,
    errors: [],
  } as const);

const copyVolumesOperation = () =>
  queryOperation({
    name: "CopyVolumes",
    idempotencyTokens: ["ClientToken"],
    input: CopyVolumesRequest,
    output: CopyVolumesResult,
    errors: [],
  } as const);

const createApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "CreateApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: CreateApplicationStatusCheckRequest,
    output: CreateApplicationStatusCheckResult,
    errors: [],
  } as const);

const createCapacityManagerDataExportOperation = () =>
  queryOperation({
    name: "CreateCapacityManagerDataExport",
    idempotencyTokens: ["ClientToken"],
    input: CreateCapacityManagerDataExportRequest,
    output: CreateCapacityManagerDataExportResult,
    errors: [],
  } as const);

const createCapacityReservationOperation = () =>
  queryOperation({
    name: "CreateCapacityReservation",
    input: CreateCapacityReservationRequest,
    output: CreateCapacityReservationResult,
    errors: [],
  } as const);

const createCapacityReservationBySplittingOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationBySplitting",
    idempotencyTokens: ["ClientToken"],
    input: CreateCapacityReservationBySplittingRequest,
    output: CreateCapacityReservationBySplittingResult,
    errors: [],
  } as const);

const createCapacityReservationCancellationQuoteOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationCancellationQuote",
    idempotencyTokens: ["ClientToken"],
    input: CreateCapacityReservationCancellationQuoteRequest,
    output: CreateCapacityReservationCancellationQuoteResult,
    errors: [],
  } as const);

const createCapacityReservationDateChangeQuoteOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationDateChangeQuote",
    idempotencyTokens: ["ClientToken"],
    input: CreateCapacityReservationDateChangeQuoteRequest,
    output: CreateCapacityReservationDateChangeQuoteResult,
    errors: [],
  } as const);

const createCapacityReservationFleetOperation = () =>
  queryOperation({
    name: "CreateCapacityReservationFleet",
    idempotencyTokens: ["ClientToken"],
    input: CreateCapacityReservationFleetRequest,
    output: CreateCapacityReservationFleetResult,
    errors: [],
  } as const);

const createCarrierGatewayOperation = () =>
  queryOperation({
    name: "CreateCarrierGateway",
    idempotencyTokens: ["ClientToken"],
    input: CreateCarrierGatewayRequest,
    output: CreateCarrierGatewayResult,
    errors: [],
  } as const);

const createClientVpnEndpointOperation = () =>
  queryOperation({
    name: "CreateClientVpnEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: CreateClientVpnEndpointRequest,
    output: CreateClientVpnEndpointResult,
    errors: [],
  } as const);

const createClientVpnRouteOperation = () =>
  queryOperation({
    name: "CreateClientVpnRoute",
    idempotencyTokens: ["ClientToken"],
    input: CreateClientVpnRouteRequest,
    output: CreateClientVpnRouteResult,
    errors: [],
  } as const);

const createCoipCidrOperation = () =>
  queryOperation({
    name: "CreateCoipCidr",
    input: CreateCoipCidrRequest,
    output: CreateCoipCidrResult,
    errors: [],
  } as const);

const createCoipPoolOperation = () =>
  queryOperation({
    name: "CreateCoipPool",
    input: CreateCoipPoolRequest,
    output: CreateCoipPoolResult,
    errors: [],
  } as const);

const createCustomerGatewayOperation = () =>
  queryOperation({
    name: "CreateCustomerGateway",
    input: CreateCustomerGatewayRequest,
    output: CreateCustomerGatewayResult,
    errors: [],
  } as const);

const createDefaultSubnetOperation = () =>
  queryOperation({
    name: "CreateDefaultSubnet",
    input: CreateDefaultSubnetRequest,
    output: CreateDefaultSubnetResult,
    errors: [],
  } as const);

const createDefaultVpcOperation = () =>
  queryOperation({
    name: "CreateDefaultVpc",
    input: CreateDefaultVpcRequest,
    output: CreateDefaultVpcResult,
    errors: [],
  } as const);

const createDelegateMacVolumeOwnershipTaskOperation = () =>
  queryOperation({
    name: "CreateDelegateMacVolumeOwnershipTask",
    idempotencyTokens: ["ClientToken"],
    input: CreateDelegateMacVolumeOwnershipTaskRequest,
    output: CreateDelegateMacVolumeOwnershipTaskResult,
    errors: [],
  } as const);

const createDhcpOptionsOperation = () =>
  queryOperation({
    name: "CreateDhcpOptions",
    input: CreateDhcpOptionsRequest,
    output: CreateDhcpOptionsResult,
    errors: [],
  } as const);

const createEgressOnlyInternetGatewayOperation = () =>
  queryOperation({
    name: "CreateEgressOnlyInternetGateway",
    input: CreateEgressOnlyInternetGatewayRequest,
    output: CreateEgressOnlyInternetGatewayResult,
    errors: [],
  } as const);

const createFleetOperation = () =>
  queryOperation({
    name: "CreateFleet",
    idempotencyTokens: ["ClientToken"],
    input: CreateFleetRequest,
    output: CreateFleetResult,
    errors: [],
  } as const);

const createFlowLogsOperation = () =>
  queryOperation({
    name: "CreateFlowLogs",
    input: CreateFlowLogsRequest,
    output: CreateFlowLogsResult,
    errors: [],
  } as const);

const createFpgaImageOperation = () =>
  queryOperation({
    name: "CreateFpgaImage",
    input: CreateFpgaImageRequest,
    output: CreateFpgaImageResult,
    errors: [],
  } as const);

const createImageOperation = () =>
  queryOperation({
    name: "CreateImage",
    input: CreateImageRequest,
    output: CreateImageResult,
    errors: [],
  } as const);

const createImageUsageReportOperation = () =>
  queryOperation({
    name: "CreateImageUsageReport",
    idempotencyTokens: ["ClientToken"],
    input: CreateImageUsageReportRequest,
    output: CreateImageUsageReportResult,
    errors: [],
  } as const);

const createInstanceConnectEndpointOperation = () =>
  queryOperation({
    name: "CreateInstanceConnectEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: CreateInstanceConnectEndpointRequest,
    output: CreateInstanceConnectEndpointResult,
    errors: [],
  } as const);

const createInstanceEventWindowOperation = () =>
  queryOperation({
    name: "CreateInstanceEventWindow",
    input: CreateInstanceEventWindowRequest,
    output: CreateInstanceEventWindowResult,
    errors: [],
  } as const);

const createInstanceExportTaskOperation = () =>
  queryOperation({
    name: "CreateInstanceExportTask",
    input: CreateInstanceExportTaskRequest,
    output: CreateInstanceExportTaskResult,
    errors: [],
  } as const);

const createInternetGatewayOperation = () =>
  queryOperation({
    name: "CreateInternetGateway",
    input: CreateInternetGatewayRequest,
    output: CreateInternetGatewayResult,
    errors: [],
  } as const);

const createInterruptibleCapacityReservationAllocationOperation = () =>
  queryOperation({
    name: "CreateInterruptibleCapacityReservationAllocation",
    idempotencyTokens: ["ClientToken"],
    input: CreateInterruptibleCapacityReservationAllocationRequest,
    output: CreateInterruptibleCapacityReservationAllocationResult,
    errors: [],
  } as const);

const createIpamOperation = () =>
  queryOperation({
    name: "CreateIpam",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamRequest,
    output: CreateIpamResult,
    errors: [],
  } as const);

const createIpamExternalResourceVerificationTokenOperation = () =>
  queryOperation({
    name: "CreateIpamExternalResourceVerificationToken",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamExternalResourceVerificationTokenRequest,
    output: CreateIpamExternalResourceVerificationTokenResult,
    errors: [],
  } as const);

const createIpamInternetRegistryAssociationOperation = () =>
  queryOperation({
    name: "CreateIpamInternetRegistryAssociation",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamInternetRegistryAssociationRequest,
    output: CreateIpamInternetRegistryAssociationResult,
    errors: [],
  } as const);

const createIpamPolicyOperation = () =>
  queryOperation({
    name: "CreateIpamPolicy",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamPolicyRequest,
    output: CreateIpamPolicyResult,
    errors: [],
  } as const);

const createIpamPoolOperation = () =>
  queryOperation({
    name: "CreateIpamPool",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamPoolRequest,
    output: CreateIpamPoolResult,
    errors: [],
  } as const);

const createIpamPrefixListResolverOperation = () =>
  queryOperation({
    name: "CreateIpamPrefixListResolver",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamPrefixListResolverRequest,
    output: CreateIpamPrefixListResolverResult,
    errors: [],
  } as const);

const createIpamPrefixListResolverTargetOperation = () =>
  queryOperation({
    name: "CreateIpamPrefixListResolverTarget",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamPrefixListResolverTargetRequest,
    output: CreateIpamPrefixListResolverTargetResult,
    errors: [],
  } as const);

const createIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "CreateIpamResourceDiscovery",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamResourceDiscoveryRequest,
    output: CreateIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const createIpamRoutingPolicyRegistrationOperation = () =>
  queryOperation({
    name: "CreateIpamRoutingPolicyRegistration",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamRoutingPolicyRegistrationRequest,
    output: CreateIpamRoutingPolicyRegistrationResult,
    errors: [],
  } as const);

const createIpamScopeOperation = () =>
  queryOperation({
    name: "CreateIpamScope",
    idempotencyTokens: ["ClientToken"],
    input: CreateIpamScopeRequest,
    output: CreateIpamScopeResult,
    errors: [],
  } as const);

const createKeyPairOperation = () =>
  queryOperation({
    name: "CreateKeyPair",
    input: CreateKeyPairRequest,
    output: KeyPair,
    errors: [],
  } as const);

const createLaunchTemplateOperation = () =>
  queryOperation({
    name: "CreateLaunchTemplate",
    idempotencyTokens: ["ClientToken"],
    input: CreateLaunchTemplateRequest,
    output: CreateLaunchTemplateResult,
    errors: [],
  } as const);

const createLaunchTemplateVersionOperation = () =>
  queryOperation({
    name: "CreateLaunchTemplateVersion",
    idempotencyTokens: ["ClientToken"],
    input: CreateLaunchTemplateVersionRequest,
    output: CreateLaunchTemplateVersionResult,
    errors: [],
  } as const);

const createLocalGatewayRouteOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayRoute",
    input: CreateLocalGatewayRouteRequest,
    output: CreateLocalGatewayRouteResult,
    errors: [],
  } as const);

const createLocalGatewayRouteTableOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayRouteTable",
    input: CreateLocalGatewayRouteTableRequest,
    output: CreateLocalGatewayRouteTableResult,
    errors: [],
  } as const);

const createLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation =
  () =>
    queryOperation({
      name: "CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation",
      input:
        CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
      output:
        CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult,
      errors: [],
    } as const);

const createLocalGatewayRouteTableVpcAssociationOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayRouteTableVpcAssociation",
    input: CreateLocalGatewayRouteTableVpcAssociationRequest,
    output: CreateLocalGatewayRouteTableVpcAssociationResult,
    errors: [],
  } as const);

const createLocalGatewayVirtualInterfaceOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayVirtualInterface",
    input: CreateLocalGatewayVirtualInterfaceRequest,
    output: CreateLocalGatewayVirtualInterfaceResult,
    errors: [],
  } as const);

const createLocalGatewayVirtualInterfaceGroupOperation = () =>
  queryOperation({
    name: "CreateLocalGatewayVirtualInterfaceGroup",
    input: CreateLocalGatewayVirtualInterfaceGroupRequest,
    output: CreateLocalGatewayVirtualInterfaceGroupResult,
    errors: [],
  } as const);

const createMacSystemIntegrityProtectionModificationTaskOperation = () =>
  queryOperation({
    name: "CreateMacSystemIntegrityProtectionModificationTask",
    idempotencyTokens: ["ClientToken"],
    input: CreateMacSystemIntegrityProtectionModificationTaskRequest,
    output: CreateMacSystemIntegrityProtectionModificationTaskResult,
    errors: [],
  } as const);

const createManagedPrefixListOperation = () =>
  queryOperation({
    name: "CreateManagedPrefixList",
    idempotencyTokens: ["ClientToken"],
    input: CreateManagedPrefixListRequest,
    output: CreateManagedPrefixListResult,
    errors: [],
  } as const);

const createMetricCategoryOperation = () =>
  queryOperation({
    name: "CreateMetricCategory",
    idempotencyTokens: ["ClientToken"],
    input: CreateMetricCategoryRequest,
    output: CreateMetricCategoryResult,
    errors: [],
  } as const);

const createNatGatewayOperation = () =>
  queryOperation({
    name: "CreateNatGateway",
    idempotencyTokens: ["ClientToken"],
    input: CreateNatGatewayRequest,
    output: CreateNatGatewayResult,
    errors: [],
  } as const);

const createNetworkAclOperation = () =>
  queryOperation({
    name: "CreateNetworkAcl",
    idempotencyTokens: ["ClientToken"],
    input: CreateNetworkAclRequest,
    output: CreateNetworkAclResult,
    errors: [],
  } as const);

const createNetworkAclEntryOperation = () =>
  queryOperation({
    name: "CreateNetworkAclEntry",
    input: CreateNetworkAclEntryRequest,
    output: Void,
    errors: [],
  } as const);

const createNetworkInsightsAccessScopeOperation = () =>
  queryOperation({
    name: "CreateNetworkInsightsAccessScope",
    idempotencyTokens: ["ClientToken"],
    input: CreateNetworkInsightsAccessScopeRequest,
    output: CreateNetworkInsightsAccessScopeResult,
    errors: [],
  } as const);

const createNetworkInsightsPathOperation = () =>
  queryOperation({
    name: "CreateNetworkInsightsPath",
    idempotencyTokens: ["ClientToken"],
    input: CreateNetworkInsightsPathRequest,
    output: CreateNetworkInsightsPathResult,
    errors: [],
  } as const);

const createNetworkInterfaceOperation = () =>
  queryOperation({
    name: "CreateNetworkInterface",
    idempotencyTokens: ["ClientToken"],
    input: CreateNetworkInterfaceRequest,
    output: CreateNetworkInterfaceResult,
    errors: [],
  } as const);

const createNetworkInterfacePermissionOperation = () =>
  queryOperation({
    name: "CreateNetworkInterfacePermission",
    input: CreateNetworkInterfacePermissionRequest,
    output: CreateNetworkInterfacePermissionResult,
    errors: [],
  } as const);

const createNetworkingFlexCostAllocationPolicyOperation = () =>
  queryOperation({
    name: "CreateNetworkingFlexCostAllocationPolicy",
    idempotencyTokens: ["ClientToken"],
    input: CreateNetworkingFlexCostAllocationPolicyRequest,
    output: CreateNetworkingFlexCostAllocationPolicyResult,
    errors: [],
  } as const);

const createPlacementGroupOperation = () =>
  queryOperation({
    name: "CreatePlacementGroup",
    input: CreatePlacementGroupRequest,
    output: CreatePlacementGroupResult,
    errors: [],
  } as const);

const createPublicIpv4PoolOperation = () =>
  queryOperation({
    name: "CreatePublicIpv4Pool",
    input: CreatePublicIpv4PoolRequest,
    output: CreatePublicIpv4PoolResult,
    errors: [],
  } as const);

const createReplaceRootVolumeTaskOperation = () =>
  queryOperation({
    name: "CreateReplaceRootVolumeTask",
    idempotencyTokens: ["ClientToken"],
    input: CreateReplaceRootVolumeTaskRequest,
    output: CreateReplaceRootVolumeTaskResult,
    errors: [],
  } as const);

const createReservedInstancesListingOperation = () =>
  queryOperation({
    name: "CreateReservedInstancesListing",
    input: CreateReservedInstancesListingRequest,
    output: CreateReservedInstancesListingResult,
    errors: [],
  } as const);

const createRestoreImageTaskOperation = () =>
  queryOperation({
    name: "CreateRestoreImageTask",
    input: CreateRestoreImageTaskRequest,
    output: CreateRestoreImageTaskResult,
    errors: [],
  } as const);

const createRouteOperation = () =>
  queryOperation({
    name: "CreateRoute",
    input: CreateRouteRequest,
    output: CreateRouteResult,
    errors: [],
  } as const);

const createRouteServerOperation = () =>
  queryOperation({
    name: "CreateRouteServer",
    idempotencyTokens: ["ClientToken"],
    input: CreateRouteServerRequest,
    output: CreateRouteServerResult,
    errors: [],
  } as const);

const createRouteServerEndpointOperation = () =>
  queryOperation({
    name: "CreateRouteServerEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: CreateRouteServerEndpointRequest,
    output: CreateRouteServerEndpointResult,
    errors: [],
  } as const);

const createRouteServerPeerOperation = () =>
  queryOperation({
    name: "CreateRouteServerPeer",
    input: CreateRouteServerPeerRequest,
    output: CreateRouteServerPeerResult,
    errors: [],
  } as const);

const createRouteTableOperation = () =>
  queryOperation({
    name: "CreateRouteTable",
    idempotencyTokens: ["ClientToken"],
    input: CreateRouteTableRequest,
    output: CreateRouteTableResult,
    errors: [],
  } as const);

const createSecondaryNetworkOperation = () =>
  queryOperation({
    name: "CreateSecondaryNetwork",
    idempotencyTokens: ["ClientToken"],
    input: CreateSecondaryNetworkRequest,
    output: CreateSecondaryNetworkResult,
    errors: [],
  } as const);

const createSecondaryNetworkAclOperation = () =>
  queryOperation({
    name: "CreateSecondaryNetworkAcl",
    idempotencyTokens: ["ClientToken"],
    input: CreateSecondaryNetworkAclRequest,
    output: CreateSecondaryNetworkAclResult,
    errors: [],
  } as const);

const createSecondaryNetworkAclAssociationOperation = () =>
  queryOperation({
    name: "CreateSecondaryNetworkAclAssociation",
    idempotencyTokens: ["ClientToken"],
    input: CreateSecondaryNetworkAclAssociationRequest,
    output: CreateSecondaryNetworkAclAssociationResult,
    errors: [],
  } as const);

const createSecondaryNetworkAclEntriesOperation = () =>
  queryOperation({
    name: "CreateSecondaryNetworkAclEntries",
    input: CreateSecondaryNetworkAclEntriesRequest,
    output: CreateSecondaryNetworkAclEntriesResult,
    errors: [],
  } as const);

const createSecondarySubnetOperation = () =>
  queryOperation({
    name: "CreateSecondarySubnet",
    idempotencyTokens: ["ClientToken"],
    input: CreateSecondarySubnetRequest,
    output: CreateSecondarySubnetResult,
    errors: [],
  } as const);

const createSecurityGroupOperation = () =>
  queryOperation({
    name: "CreateSecurityGroup",
    input: CreateSecurityGroupRequest,
    output: CreateSecurityGroupResult,
    errors: [],
  } as const);

const createSnapshotOperation = () =>
  queryOperation({
    name: "CreateSnapshot",
    input: CreateSnapshotRequest,
    output: Snapshot1,
    errors: [],
  } as const);

const createSnapshotsOperation = () =>
  queryOperation({
    name: "CreateSnapshots",
    input: CreateSnapshotsRequest,
    output: CreateSnapshotsResult,
    errors: [],
  } as const);

const createSpotDatafeedSubscriptionOperation = () =>
  queryOperation({
    name: "CreateSpotDatafeedSubscription",
    input: CreateSpotDatafeedSubscriptionRequest,
    output: CreateSpotDatafeedSubscriptionResult,
    errors: [],
  } as const);

const createStoreImageTaskOperation = () =>
  queryOperation({
    name: "CreateStoreImageTask",
    input: CreateStoreImageTaskRequest,
    output: CreateStoreImageTaskResult,
    errors: [],
  } as const);

const createSubnetOperation = () =>
  queryOperation({
    name: "CreateSubnet",
    input: CreateSubnetRequest,
    output: CreateSubnetResult,
    errors: [],
  } as const);

const createSubnetCidrReservationOperation = () =>
  queryOperation({
    name: "CreateSubnetCidrReservation",
    input: CreateSubnetCidrReservationRequest,
    output: CreateSubnetCidrReservationResult,
    errors: [],
  } as const);

const createTagsOperation = () =>
  queryOperation({
    name: "CreateTags",
    input: CreateTagsRequest,
    output: Void,
    errors: [],
  } as const);

const createTrafficMirrorFilterOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorFilter",
    idempotencyTokens: ["ClientToken"],
    input: CreateTrafficMirrorFilterRequest,
    output: CreateTrafficMirrorFilterResult,
    errors: [],
  } as const);

const createTrafficMirrorFilterRuleOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorFilterRule",
    idempotencyTokens: ["ClientToken"],
    input: CreateTrafficMirrorFilterRuleRequest,
    output: CreateTrafficMirrorFilterRuleResult,
    errors: [],
  } as const);

const createTrafficMirrorSessionOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorSession",
    idempotencyTokens: ["ClientToken"],
    input: CreateTrafficMirrorSessionRequest,
    output: CreateTrafficMirrorSessionResult,
    errors: [],
  } as const);

const createTrafficMirrorTargetOperation = () =>
  queryOperation({
    name: "CreateTrafficMirrorTarget",
    idempotencyTokens: ["ClientToken"],
    input: CreateTrafficMirrorTargetRequest,
    output: CreateTrafficMirrorTargetResult,
    errors: [],
  } as const);

const createTransitGatewayOperation = () =>
  queryOperation({
    name: "CreateTransitGateway",
    input: CreateTransitGatewayRequest,
    output: CreateTransitGatewayResult,
    errors: [],
  } as const);

const createTransitGatewayConnectOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayConnect",
    input: CreateTransitGatewayConnectRequest,
    output: CreateTransitGatewayConnectResult,
    errors: [],
  } as const);

const createTransitGatewayConnectPeerOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayConnectPeer",
    input: CreateTransitGatewayConnectPeerRequest,
    output: CreateTransitGatewayConnectPeerResult,
    errors: [],
  } as const);

const createTransitGatewayMeteringPolicyOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayMeteringPolicy",
    input: CreateTransitGatewayMeteringPolicyRequest,
    output: CreateTransitGatewayMeteringPolicyResult,
    errors: [],
  } as const);

const createTransitGatewayMeteringPolicyEntryOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayMeteringPolicyEntry",
    input: CreateTransitGatewayMeteringPolicyEntryRequest,
    output: CreateTransitGatewayMeteringPolicyEntryResult,
    errors: [],
  } as const);

const createTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayMulticastDomain",
    input: CreateTransitGatewayMulticastDomainRequest,
    output: CreateTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const createTransitGatewayNetworkFunctionAttachmentOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayNetworkFunctionAttachment",
    input: CreateTransitGatewayNetworkFunctionAttachmentRequest,
    output: CreateTransitGatewayNetworkFunctionAttachmentResult,
    errors: [],
  } as const);

const createTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPeeringAttachment",
    input: CreateTransitGatewayPeeringAttachmentRequest,
    output: CreateTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const createTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPolicyTable",
    input: CreateTransitGatewayPolicyTableRequest,
    output: CreateTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const createTransitGatewayPolicyTableEntryOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPolicyTableEntry",
    input: CreateTransitGatewayPolicyTableEntryRequest,
    output: CreateTransitGatewayPolicyTableEntryResult,
    errors: [],
  } as const);

const createTransitGatewayPrefixListReferenceOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayPrefixListReference",
    input: CreateTransitGatewayPrefixListReferenceRequest,
    output: CreateTransitGatewayPrefixListReferenceResult,
    errors: [],
  } as const);

const createTransitGatewayRouteOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayRoute",
    input: CreateTransitGatewayRouteRequest,
    output: CreateTransitGatewayRouteResult,
    errors: [],
  } as const);

const createTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayRouteTable",
    input: CreateTransitGatewayRouteTableRequest,
    output: CreateTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const createTransitGatewayRouteTableAnnouncementOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayRouteTableAnnouncement",
    input: CreateTransitGatewayRouteTableAnnouncementRequest,
    output: CreateTransitGatewayRouteTableAnnouncementResult,
    errors: [],
  } as const);

const createTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "CreateTransitGatewayVpcAttachment",
    input: CreateTransitGatewayVpcAttachmentRequest,
    output: CreateTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const createVerifiedAccessEndpointOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: CreateVerifiedAccessEndpointRequest,
    output: CreateVerifiedAccessEndpointResult,
    errors: [],
  } as const);

const createVerifiedAccessGroupOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessGroup",
    idempotencyTokens: ["ClientToken"],
    input: CreateVerifiedAccessGroupRequest,
    output: CreateVerifiedAccessGroupResult,
    errors: [],
  } as const);

const createVerifiedAccessInstanceOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessInstance",
    idempotencyTokens: ["ClientToken"],
    input: CreateVerifiedAccessInstanceRequest,
    output: CreateVerifiedAccessInstanceResult,
    errors: [],
  } as const);

const createVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "CreateVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: CreateVerifiedAccessTrustProviderRequest,
    output: CreateVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const createVirtualEdgeNetworkGatewayOperation = () =>
  queryOperation({
    name: "CreateVirtualEdgeNetworkGateway",
    idempotencyTokens: ["ClientToken"],
    input: CreateVirtualEdgeNetworkGatewayRequest,
    output: CreateVirtualEdgeNetworkGatewayResult,
    errors: [],
  } as const);

const createVirtualEdgeNetworkGatewayAllowedAdvertisementOperation = () =>
  queryOperation({
    name: "CreateVirtualEdgeNetworkGatewayAllowedAdvertisement",
    input: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest,
    output: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult,
    errors: [],
  } as const);

const createVirtualEdgeNetworkGatewayRouteTableOperation = () =>
  queryOperation({
    name: "CreateVirtualEdgeNetworkGatewayRouteTable",
    idempotencyTokens: ["ClientToken"],
    input: CreateVirtualEdgeNetworkGatewayRouteTableRequest,
    output: CreateVirtualEdgeNetworkGatewayRouteTableResult,
    errors: [],
  } as const);

const createVirtualEdgeNetworkGatewayRouteTableAssociationOperation = () =>
  queryOperation({
    name: "CreateVirtualEdgeNetworkGatewayRouteTableAssociation",
    idempotencyTokens: ["ClientToken"],
    input: CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest,
    output: CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult,
    errors: [],
  } as const);

const createVirtualEdgeNetworkGatewayRoutesOperation = () =>
  queryOperation({
    name: "CreateVirtualEdgeNetworkGatewayRoutes",
    input: CreateVirtualEdgeNetworkGatewayRoutesRequest,
    output: CreateVirtualEdgeNetworkGatewayRoutesResult,
    errors: [],
  } as const);

const createVirtualEdgeNetworkRouteServerPeerOperation = () =>
  queryOperation({
    name: "CreateVirtualEdgeNetworkRouteServerPeer",
    idempotencyTokens: ["ClientToken"],
    input: CreateVirtualEdgeNetworkRouteServerPeerRequest,
    output: CreateVirtualEdgeNetworkRouteServerPeerResult,
    errors: [],
  } as const);

const createVolumeOperation = () =>
  queryOperation({
    name: "CreateVolume",
    idempotencyTokens: ["ClientToken"],
    input: CreateVolumeRequest,
    output: Volume1,
    errors: [],
  } as const);

const createVpcOperation = () =>
  queryOperation({
    name: "CreateVpc",
    input: CreateVpcRequest,
    output: CreateVpcResult,
    errors: [],
  } as const);

const createVpcBlockPublicAccessExclusionOperation = () =>
  queryOperation({
    name: "CreateVpcBlockPublicAccessExclusion",
    input: CreateVpcBlockPublicAccessExclusionRequest,
    output: CreateVpcBlockPublicAccessExclusionResult,
    errors: [],
  } as const);

const createVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "CreateVpcEncryptionControl",
    input: CreateVpcEncryptionControlRequest,
    output: CreateVpcEncryptionControlResult,
    errors: [],
  } as const);

const createVpcEndpointOperation = () =>
  queryOperation({
    name: "CreateVpcEndpoint",
    input: CreateVpcEndpointRequest,
    output: CreateVpcEndpointResult,
    errors: [],
  } as const);

const createVpcEndpointConnectionNotificationOperation = () =>
  queryOperation({
    name: "CreateVpcEndpointConnectionNotification",
    input: CreateVpcEndpointConnectionNotificationRequest,
    output: CreateVpcEndpointConnectionNotificationResult,
    errors: [],
  } as const);

const createVpcEndpointServiceConfigurationOperation = () =>
  queryOperation({
    name: "CreateVpcEndpointServiceConfiguration",
    input: CreateVpcEndpointServiceConfigurationRequest,
    output: CreateVpcEndpointServiceConfigurationResult,
    errors: [],
  } as const);

const createVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "CreateVpcPeeringConnection",
    input: CreateVpcPeeringConnectionRequest,
    output: CreateVpcPeeringConnectionResult,
    errors: [],
  } as const);

const createVpnConcentratorOperation = () =>
  queryOperation({
    name: "CreateVpnConcentrator",
    input: CreateVpnConcentratorRequest,
    output: CreateVpnConcentratorResult,
    errors: [],
  } as const);

const createVpnConnectionOperation = () =>
  queryOperation({
    name: "CreateVpnConnection",
    input: CreateVpnConnectionRequest,
    output: CreateVpnConnectionResult,
    errors: [],
  } as const);

const createVpnConnectionRouteOperation = () =>
  queryOperation({
    name: "CreateVpnConnectionRoute",
    input: CreateVpnConnectionRouteRequest,
    output: Void,
    errors: [],
  } as const);

const createVpnGatewayOperation = () =>
  queryOperation({
    name: "CreateVpnGateway",
    input: CreateVpnGatewayRequest,
    output: CreateVpnGatewayResult,
    errors: [],
  } as const);

const deleteApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "DeleteApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: DeleteApplicationStatusCheckRequest,
    output: DeleteApplicationStatusCheckResult,
    errors: [],
  } as const);

const deleteCapacityManagerDataExportOperation = () =>
  queryOperation({
    name: "DeleteCapacityManagerDataExport",
    input: DeleteCapacityManagerDataExportRequest,
    output: DeleteCapacityManagerDataExportResult,
    errors: [],
  } as const);

const deleteCarrierGatewayOperation = () =>
  queryOperation({
    name: "DeleteCarrierGateway",
    input: DeleteCarrierGatewayRequest,
    output: DeleteCarrierGatewayResult,
    errors: [],
  } as const);

const deleteClientVpnEndpointOperation = () =>
  queryOperation({
    name: "DeleteClientVpnEndpoint",
    input: DeleteClientVpnEndpointRequest,
    output: DeleteClientVpnEndpointResult,
    errors: [],
  } as const);

const deleteClientVpnEndpointAuthorizationPolicyOperation = () =>
  queryOperation({
    name: "DeleteClientVpnEndpointAuthorizationPolicy",
    input: DeleteClientVpnEndpointAuthorizationPolicyRequest,
    output: DeleteClientVpnEndpointAuthorizationPolicyResult,
    errors: [],
  } as const);

const deleteClientVpnRouteOperation = () =>
  queryOperation({
    name: "DeleteClientVpnRoute",
    input: DeleteClientVpnRouteRequest,
    output: DeleteClientVpnRouteResult,
    errors: [],
  } as const);

const deleteCoipCidrOperation = () =>
  queryOperation({
    name: "DeleteCoipCidr",
    input: DeleteCoipCidrRequest,
    output: DeleteCoipCidrResult,
    errors: [],
  } as const);

const deleteCoipPoolOperation = () =>
  queryOperation({
    name: "DeleteCoipPool",
    input: DeleteCoipPoolRequest,
    output: DeleteCoipPoolResult,
    errors: [],
  } as const);

const deleteCustomerGatewayOperation = () =>
  queryOperation({
    name: "DeleteCustomerGateway",
    input: DeleteCustomerGatewayRequest,
    output: Void,
    errors: [],
  } as const);

const deleteDhcpOptionsOperation = () =>
  queryOperation({
    name: "DeleteDhcpOptions",
    input: DeleteDhcpOptionsRequest,
    output: Void,
    errors: [],
  } as const);

const deleteEgressOnlyInternetGatewayOperation = () =>
  queryOperation({
    name: "DeleteEgressOnlyInternetGateway",
    input: DeleteEgressOnlyInternetGatewayRequest,
    output: DeleteEgressOnlyInternetGatewayResult,
    errors: [],
  } as const);

const deleteFleetsOperation = () =>
  queryOperation({
    name: "DeleteFleets",
    input: DeleteFleetsRequest,
    output: DeleteFleetsResult,
    errors: [],
  } as const);

const deleteFlowLogsOperation = () =>
  queryOperation({
    name: "DeleteFlowLogs",
    input: DeleteFlowLogsRequest,
    output: DeleteFlowLogsResult,
    errors: [],
  } as const);

const deleteFpgaImageOperation = () =>
  queryOperation({
    name: "DeleteFpgaImage",
    input: DeleteFpgaImageRequest,
    output: DeleteFpgaImageResult,
    errors: [],
  } as const);

const deleteImageUsageReportOperation = () =>
  queryOperation({
    name: "DeleteImageUsageReport",
    input: DeleteImageUsageReportRequest,
    output: DeleteImageUsageReportResult,
    errors: [],
  } as const);

const deleteInstanceConnectEndpointOperation = () =>
  queryOperation({
    name: "DeleteInstanceConnectEndpoint",
    input: DeleteInstanceConnectEndpointRequest,
    output: DeleteInstanceConnectEndpointResult,
    errors: [],
  } as const);

const deleteInstanceEventWindowOperation = () =>
  queryOperation({
    name: "DeleteInstanceEventWindow",
    input: DeleteInstanceEventWindowRequest,
    output: DeleteInstanceEventWindowResult,
    errors: [],
  } as const);

const deleteInternetGatewayOperation = () =>
  queryOperation({
    name: "DeleteInternetGateway",
    input: DeleteInternetGatewayRequest,
    output: Void,
    errors: [],
  } as const);

const deleteIpamOperation = () =>
  queryOperation({
    name: "DeleteIpam",
    input: DeleteIpamRequest,
    output: DeleteIpamResult,
    errors: [],
  } as const);

const deleteIpamExternalResourceVerificationTokenOperation = () =>
  queryOperation({
    name: "DeleteIpamExternalResourceVerificationToken",
    input: DeleteIpamExternalResourceVerificationTokenRequest,
    output: DeleteIpamExternalResourceVerificationTokenResult,
    errors: [],
  } as const);

const deleteIpamInternetRegistryAssociationOperation = () =>
  queryOperation({
    name: "DeleteIpamInternetRegistryAssociation",
    input: DeleteIpamInternetRegistryAssociationRequest,
    output: DeleteIpamInternetRegistryAssociationResult,
    errors: [],
  } as const);

const deleteIpamPolicyOperation = () =>
  queryOperation({
    name: "DeleteIpamPolicy",
    input: DeleteIpamPolicyRequest,
    output: DeleteIpamPolicyResult,
    errors: [],
  } as const);

const deleteIpamPoolOperation = () =>
  queryOperation({
    name: "DeleteIpamPool",
    input: DeleteIpamPoolRequest,
    output: DeleteIpamPoolResult,
    errors: [],
  } as const);

const deleteIpamPrefixListResolverOperation = () =>
  queryOperation({
    name: "DeleteIpamPrefixListResolver",
    input: DeleteIpamPrefixListResolverRequest,
    output: DeleteIpamPrefixListResolverResult,
    errors: [],
  } as const);

const deleteIpamPrefixListResolverTargetOperation = () =>
  queryOperation({
    name: "DeleteIpamPrefixListResolverTarget",
    input: DeleteIpamPrefixListResolverTargetRequest,
    output: DeleteIpamPrefixListResolverTargetResult,
    errors: [],
  } as const);

const deleteIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "DeleteIpamResourceDiscovery",
    input: DeleteIpamResourceDiscoveryRequest,
    output: DeleteIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const deleteIpamRoutingPolicyRegistrationOperation = () =>
  queryOperation({
    name: "DeleteIpamRoutingPolicyRegistration",
    idempotencyTokens: ["ClientToken"],
    input: DeleteIpamRoutingPolicyRegistrationRequest,
    output: DeleteIpamRoutingPolicyRegistrationResult,
    errors: [],
  } as const);

const deleteIpamScopeOperation = () =>
  queryOperation({
    name: "DeleteIpamScope",
    input: DeleteIpamScopeRequest,
    output: DeleteIpamScopeResult,
    errors: [],
  } as const);

const deleteKeyPairOperation = () =>
  queryOperation({
    name: "DeleteKeyPair",
    input: DeleteKeyPairRequest,
    output: DeleteKeyPairResult,
    errors: [],
  } as const);

const deleteLaunchTemplateOperation = () =>
  queryOperation({
    name: "DeleteLaunchTemplate",
    input: DeleteLaunchTemplateRequest,
    output: DeleteLaunchTemplateResult,
    errors: [],
  } as const);

const deleteLaunchTemplateVersionsOperation = () =>
  queryOperation({
    name: "DeleteLaunchTemplateVersions",
    input: DeleteLaunchTemplateVersionsRequest,
    output: DeleteLaunchTemplateVersionsResult,
    errors: [],
  } as const);

const deleteLocalGatewayRouteOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayRoute",
    input: DeleteLocalGatewayRouteRequest,
    output: DeleteLocalGatewayRouteResult,
    errors: [],
  } as const);

const deleteLocalGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayRouteTable",
    input: DeleteLocalGatewayRouteTableRequest,
    output: DeleteLocalGatewayRouteTableResult,
    errors: [],
  } as const);

const deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation =
  () =>
    queryOperation({
      name: "DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation",
      input:
        DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
      output:
        DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult,
      errors: [],
    } as const);

const deleteLocalGatewayRouteTableVpcAssociationOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayRouteTableVpcAssociation",
    input: DeleteLocalGatewayRouteTableVpcAssociationRequest,
    output: DeleteLocalGatewayRouteTableVpcAssociationResult,
    errors: [],
  } as const);

const deleteLocalGatewayVirtualInterfaceOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayVirtualInterface",
    input: DeleteLocalGatewayVirtualInterfaceRequest,
    output: DeleteLocalGatewayVirtualInterfaceResult,
    errors: [],
  } as const);

const deleteLocalGatewayVirtualInterfaceGroupOperation = () =>
  queryOperation({
    name: "DeleteLocalGatewayVirtualInterfaceGroup",
    input: DeleteLocalGatewayVirtualInterfaceGroupRequest,
    output: DeleteLocalGatewayVirtualInterfaceGroupResult,
    errors: [],
  } as const);

const deleteManagedPrefixListOperation = () =>
  queryOperation({
    name: "DeleteManagedPrefixList",
    input: DeleteManagedPrefixListRequest,
    output: DeleteManagedPrefixListResult,
    errors: [],
  } as const);

const deleteMetricCategoryOperation = () =>
  queryOperation({
    name: "DeleteMetricCategory",
    input: DeleteMetricCategoryRequest,
    output: DeleteMetricCategoryResult,
    errors: [],
  } as const);

const deleteNatGatewayOperation = () =>
  queryOperation({
    name: "DeleteNatGateway",
    input: DeleteNatGatewayRequest,
    output: DeleteNatGatewayResult,
    errors: [],
  } as const);

const deleteNetworkAclOperation = () =>
  queryOperation({
    name: "DeleteNetworkAcl",
    input: DeleteNetworkAclRequest,
    output: Void,
    errors: [],
  } as const);

const deleteNetworkAclEntryOperation = () =>
  queryOperation({
    name: "DeleteNetworkAclEntry",
    input: DeleteNetworkAclEntryRequest,
    output: Void,
    errors: [],
  } as const);

const deleteNetworkInsightsAccessScopeOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsAccessScope",
    input: DeleteNetworkInsightsAccessScopeRequest,
    output: DeleteNetworkInsightsAccessScopeResult,
    errors: [],
  } as const);

const deleteNetworkInsightsAccessScopeAnalysisOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsAccessScopeAnalysis",
    input: DeleteNetworkInsightsAccessScopeAnalysisRequest,
    output: DeleteNetworkInsightsAccessScopeAnalysisResult,
    errors: [],
  } as const);

const deleteNetworkInsightsAnalysisOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsAnalysis",
    input: DeleteNetworkInsightsAnalysisRequest,
    output: DeleteNetworkInsightsAnalysisResult,
    errors: [],
  } as const);

const deleteNetworkInsightsPathOperation = () =>
  queryOperation({
    name: "DeleteNetworkInsightsPath",
    input: DeleteNetworkInsightsPathRequest,
    output: DeleteNetworkInsightsPathResult,
    errors: [],
  } as const);

const deleteNetworkInterfaceOperation = () =>
  queryOperation({
    name: "DeleteNetworkInterface",
    input: DeleteNetworkInterfaceRequest,
    output: Void,
    errors: [],
  } as const);

const deleteNetworkInterfacePermissionOperation = () =>
  queryOperation({
    name: "DeleteNetworkInterfacePermission",
    input: DeleteNetworkInterfacePermissionRequest,
    output: DeleteNetworkInterfacePermissionResult,
    errors: [],
  } as const);

const deleteNetworkingFlexCostAllocationPoliciesOperation = () =>
  queryOperation({
    name: "DeleteNetworkingFlexCostAllocationPolicies",
    input: DeleteNetworkingFlexCostAllocationPoliciesRequest,
    output: DeleteNetworkingFlexCostAllocationPoliciesResult,
    errors: [],
  } as const);

const deletePlacementGroupOperation = () =>
  queryOperation({
    name: "DeletePlacementGroup",
    input: DeletePlacementGroupRequest,
    output: Void,
    errors: [],
  } as const);

const deletePublicIpv4PoolOperation = () =>
  queryOperation({
    name: "DeletePublicIpv4Pool",
    input: DeletePublicIpv4PoolRequest,
    output: DeletePublicIpv4PoolResult,
    errors: [],
  } as const);

const deleteQueuedReservedInstancesOperation = () =>
  queryOperation({
    name: "DeleteQueuedReservedInstances",
    input: DeleteQueuedReservedInstancesRequest,
    output: DeleteQueuedReservedInstancesResult,
    errors: [],
  } as const);

const deleteRouteOperation = () =>
  queryOperation({
    name: "DeleteRoute",
    input: DeleteRouteRequest,
    output: Void,
    errors: [],
  } as const);

const deleteRouteServerOperation = () =>
  queryOperation({
    name: "DeleteRouteServer",
    input: DeleteRouteServerRequest,
    output: DeleteRouteServerResult,
    errors: [],
  } as const);

const deleteRouteServerEndpointOperation = () =>
  queryOperation({
    name: "DeleteRouteServerEndpoint",
    input: DeleteRouteServerEndpointRequest,
    output: DeleteRouteServerEndpointResult,
    errors: [],
  } as const);

const deleteRouteServerPeerOperation = () =>
  queryOperation({
    name: "DeleteRouteServerPeer",
    input: DeleteRouteServerPeerRequest,
    output: DeleteRouteServerPeerResult,
    errors: [],
  } as const);

const deleteRouteTableOperation = () =>
  queryOperation({
    name: "DeleteRouteTable",
    input: DeleteRouteTableRequest,
    output: Void,
    errors: [],
  } as const);

const deleteSecondaryNetworkOperation = () =>
  queryOperation({
    name: "DeleteSecondaryNetwork",
    idempotencyTokens: ["ClientToken"],
    input: DeleteSecondaryNetworkRequest,
    output: DeleteSecondaryNetworkResult,
    errors: [],
  } as const);

const deleteSecondaryNetworkAclOperation = () =>
  queryOperation({
    name: "DeleteSecondaryNetworkAcl",
    idempotencyTokens: ["ClientToken"],
    input: DeleteSecondaryNetworkAclRequest,
    output: DeleteSecondaryNetworkAclResult,
    errors: [],
  } as const);

const deleteSecondaryNetworkAclAssociationOperation = () =>
  queryOperation({
    name: "DeleteSecondaryNetworkAclAssociation",
    idempotencyTokens: ["ClientToken"],
    input: DeleteSecondaryNetworkAclAssociationRequest,
    output: DeleteSecondaryNetworkAclAssociationResult,
    errors: [],
  } as const);

const deleteSecondaryNetworkAclEntriesOperation = () =>
  queryOperation({
    name: "DeleteSecondaryNetworkAclEntries",
    input: DeleteSecondaryNetworkAclEntriesRequest,
    output: DeleteSecondaryNetworkAclEntriesResult,
    errors: [],
  } as const);

const deleteSecondarySubnetOperation = () =>
  queryOperation({
    name: "DeleteSecondarySubnet",
    idempotencyTokens: ["ClientToken"],
    input: DeleteSecondarySubnetRequest,
    output: DeleteSecondarySubnetResult,
    errors: [],
  } as const);

const deleteSecurityGroupOperation = () =>
  queryOperation({
    name: "DeleteSecurityGroup",
    input: DeleteSecurityGroupRequest,
    output: DeleteSecurityGroupResult,
    errors: [],
  } as const);

const deleteSnapshotOperation = () =>
  queryOperation({
    name: "DeleteSnapshot",
    input: DeleteSnapshotRequest,
    output: Void,
    errors: [],
  } as const);

const deleteSpotDatafeedSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteSpotDatafeedSubscription",
    input: DeleteSpotDatafeedSubscriptionRequest,
    output: Void,
    errors: [],
  } as const);

const deleteSubnetOperation = () =>
  queryOperation({
    name: "DeleteSubnet",
    input: DeleteSubnetRequest,
    output: Void,
    errors: [],
  } as const);

const deleteSubnetCidrReservationOperation = () =>
  queryOperation({
    name: "DeleteSubnetCidrReservation",
    input: DeleteSubnetCidrReservationRequest,
    output: DeleteSubnetCidrReservationResult,
    errors: [],
  } as const);

const deleteTagsOperation = () =>
  queryOperation({
    name: "DeleteTags",
    input: DeleteTagsRequest,
    output: Void,
    errors: [],
  } as const);

const deleteTrafficMirrorFilterOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorFilter",
    input: DeleteTrafficMirrorFilterRequest,
    output: DeleteTrafficMirrorFilterResult,
    errors: [],
  } as const);

const deleteTrafficMirrorFilterRuleOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorFilterRule",
    input: DeleteTrafficMirrorFilterRuleRequest,
    output: DeleteTrafficMirrorFilterRuleResult,
    errors: [],
  } as const);

const deleteTrafficMirrorSessionOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorSession",
    input: DeleteTrafficMirrorSessionRequest,
    output: DeleteTrafficMirrorSessionResult,
    errors: [],
  } as const);

const deleteTrafficMirrorTargetOperation = () =>
  queryOperation({
    name: "DeleteTrafficMirrorTarget",
    input: DeleteTrafficMirrorTargetRequest,
    output: DeleteTrafficMirrorTargetResult,
    errors: [],
  } as const);

const deleteTransitGatewayOperation = () =>
  queryOperation({
    name: "DeleteTransitGateway",
    input: DeleteTransitGatewayRequest,
    output: DeleteTransitGatewayResult,
    errors: [],
  } as const);

const deleteTransitGatewayClientVpnAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayClientVpnAttachment",
    input: DeleteTransitGatewayClientVpnAttachmentRequest,
    output: DeleteTransitGatewayClientVpnAttachmentResult,
    errors: [],
  } as const);

const deleteTransitGatewayConnectOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayConnect",
    input: DeleteTransitGatewayConnectRequest,
    output: DeleteTransitGatewayConnectResult,
    errors: [],
  } as const);

const deleteTransitGatewayConnectPeerOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayConnectPeer",
    input: DeleteTransitGatewayConnectPeerRequest,
    output: DeleteTransitGatewayConnectPeerResult,
    errors: [],
  } as const);

const deleteTransitGatewayMeteringPolicyOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayMeteringPolicy",
    input: DeleteTransitGatewayMeteringPolicyRequest,
    output: DeleteTransitGatewayMeteringPolicyResult,
    errors: [],
  } as const);

const deleteTransitGatewayMeteringPolicyEntryOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayMeteringPolicyEntry",
    input: DeleteTransitGatewayMeteringPolicyEntryRequest,
    output: DeleteTransitGatewayMeteringPolicyEntryResult,
    errors: [],
  } as const);

const deleteTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayMulticastDomain",
    input: DeleteTransitGatewayMulticastDomainRequest,
    output: DeleteTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const deleteTransitGatewayNetworkFunctionAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayNetworkFunctionAttachment",
    input: DeleteTransitGatewayNetworkFunctionAttachmentRequest,
    output: DeleteTransitGatewayNetworkFunctionAttachmentResult,
    errors: [],
  } as const);

const deleteTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPeeringAttachment",
    input: DeleteTransitGatewayPeeringAttachmentRequest,
    output: DeleteTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const deleteTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPolicyTable",
    input: DeleteTransitGatewayPolicyTableRequest,
    output: DeleteTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const deleteTransitGatewayPolicyTableEntryOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPolicyTableEntry",
    input: DeleteTransitGatewayPolicyTableEntryRequest,
    output: DeleteTransitGatewayPolicyTableEntryResult,
    errors: [],
  } as const);

const deleteTransitGatewayPrefixListReferenceOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayPrefixListReference",
    input: DeleteTransitGatewayPrefixListReferenceRequest,
    output: DeleteTransitGatewayPrefixListReferenceResult,
    errors: [],
  } as const);

const deleteTransitGatewayRouteOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayRoute",
    input: DeleteTransitGatewayRouteRequest,
    output: DeleteTransitGatewayRouteResult,
    errors: [],
  } as const);

const deleteTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayRouteTable",
    input: DeleteTransitGatewayRouteTableRequest,
    output: DeleteTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const deleteTransitGatewayRouteTableAnnouncementOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayRouteTableAnnouncement",
    input: DeleteTransitGatewayRouteTableAnnouncementRequest,
    output: DeleteTransitGatewayRouteTableAnnouncementResult,
    errors: [],
  } as const);

const deleteTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "DeleteTransitGatewayVpcAttachment",
    input: DeleteTransitGatewayVpcAttachmentRequest,
    output: DeleteTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const deleteVerifiedAccessEndpointOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVerifiedAccessEndpointRequest,
    output: DeleteVerifiedAccessEndpointResult,
    errors: [],
  } as const);

const deleteVerifiedAccessGroupOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessGroup",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVerifiedAccessGroupRequest,
    output: DeleteVerifiedAccessGroupResult,
    errors: [],
  } as const);

const deleteVerifiedAccessInstanceOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessInstance",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVerifiedAccessInstanceRequest,
    output: DeleteVerifiedAccessInstanceResult,
    errors: [],
  } as const);

const deleteVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "DeleteVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVerifiedAccessTrustProviderRequest,
    output: DeleteVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const deleteVirtualEdgeNetworkGatewayOperation = () =>
  queryOperation({
    name: "DeleteVirtualEdgeNetworkGateway",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVirtualEdgeNetworkGatewayRequest,
    output: DeleteVirtualEdgeNetworkGatewayResult,
    errors: [],
  } as const);

const deleteVirtualEdgeNetworkGatewayAllowedAdvertisementOperation = () =>
  queryOperation({
    name: "DeleteVirtualEdgeNetworkGatewayAllowedAdvertisement",
    input: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest,
    output: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult,
    errors: [],
  } as const);

const deleteVirtualEdgeNetworkGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DeleteVirtualEdgeNetworkGatewayRouteTable",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVirtualEdgeNetworkGatewayRouteTableRequest,
    output: DeleteVirtualEdgeNetworkGatewayRouteTableResult,
    errors: [],
  } as const);

const deleteVirtualEdgeNetworkGatewayRouteTableAssociationOperation = () =>
  queryOperation({
    name: "DeleteVirtualEdgeNetworkGatewayRouteTableAssociation",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest,
    output: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult,
    errors: [],
  } as const);

const deleteVirtualEdgeNetworkGatewayRoutesOperation = () =>
  queryOperation({
    name: "DeleteVirtualEdgeNetworkGatewayRoutes",
    input: DeleteVirtualEdgeNetworkGatewayRoutesRequest,
    output: DeleteVirtualEdgeNetworkGatewayRoutesResult,
    errors: [],
  } as const);

const deleteVirtualEdgeNetworkRouteServerPeerOperation = () =>
  queryOperation({
    name: "DeleteVirtualEdgeNetworkRouteServerPeer",
    idempotencyTokens: ["ClientToken"],
    input: DeleteVirtualEdgeNetworkRouteServerPeerRequest,
    output: DeleteVirtualEdgeNetworkRouteServerPeerResult,
    errors: [],
  } as const);

const deleteVolumeOperation = () =>
  queryOperation({
    name: "DeleteVolume",
    input: DeleteVolumeRequest,
    output: Void,
    errors: [],
  } as const);

const deleteVpcOperation = () =>
  queryOperation({
    name: "DeleteVpc",
    input: DeleteVpcRequest,
    output: Void,
    errors: [],
  } as const);

const deleteVpcBlockPublicAccessExclusionOperation = () =>
  queryOperation({
    name: "DeleteVpcBlockPublicAccessExclusion",
    input: DeleteVpcBlockPublicAccessExclusionRequest,
    output: DeleteVpcBlockPublicAccessExclusionResult,
    errors: [],
  } as const);

const deleteVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "DeleteVpcEncryptionControl",
    input: DeleteVpcEncryptionControlRequest,
    output: DeleteVpcEncryptionControlResult,
    errors: [],
  } as const);

const deleteVpcEndpointConnectionNotificationsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpointConnectionNotifications",
    input: DeleteVpcEndpointConnectionNotificationsRequest,
    output: DeleteVpcEndpointConnectionNotificationsResult,
    errors: [],
  } as const);

const deleteVpcEndpointServiceConfigurationsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpointServiceConfigurations",
    input: DeleteVpcEndpointServiceConfigurationsRequest,
    output: DeleteVpcEndpointServiceConfigurationsResult,
    errors: [],
  } as const);

const deleteVpcEndpointsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpoints",
    input: DeleteVpcEndpointsRequest,
    output: DeleteVpcEndpointsResult,
    errors: [],
  } as const);

const deleteVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "DeleteVpcPeeringConnection",
    input: DeleteVpcPeeringConnectionRequest,
    output: DeleteVpcPeeringConnectionResult,
    errors: [],
  } as const);

const deleteVpnConcentratorOperation = () =>
  queryOperation({
    name: "DeleteVpnConcentrator",
    input: DeleteVpnConcentratorRequest,
    output: DeleteVpnConcentratorResult,
    errors: [],
  } as const);

const deleteVpnConnectionOperation = () =>
  queryOperation({
    name: "DeleteVpnConnection",
    input: DeleteVpnConnectionRequest,
    output: Void,
    errors: [],
  } as const);

const deleteVpnConnectionRouteOperation = () =>
  queryOperation({
    name: "DeleteVpnConnectionRoute",
    input: DeleteVpnConnectionRouteRequest,
    output: Void,
    errors: [],
  } as const);

const deleteVpnGatewayOperation = () =>
  queryOperation({
    name: "DeleteVpnGateway",
    input: DeleteVpnGatewayRequest,
    output: Void,
    errors: [],
  } as const);

const deprovisionByoipCidrOperation = () =>
  queryOperation({
    name: "DeprovisionByoipCidr",
    input: DeprovisionByoipCidrRequest,
    output: DeprovisionByoipCidrResult,
    errors: [],
  } as const);

const deprovisionIpamByoasnOperation = () =>
  queryOperation({
    name: "DeprovisionIpamByoasn",
    input: DeprovisionIpamByoasnRequest,
    output: DeprovisionIpamByoasnResult,
    errors: [],
  } as const);

const deprovisionIpamPoolCidrOperation = () =>
  queryOperation({
    name: "DeprovisionIpamPoolCidr",
    input: DeprovisionIpamPoolCidrRequest,
    output: DeprovisionIpamPoolCidrResult,
    errors: [],
  } as const);

const deprovisionPublicIpv4PoolCidrOperation = () =>
  queryOperation({
    name: "DeprovisionPublicIpv4PoolCidr",
    input: DeprovisionPublicIpv4PoolCidrRequest,
    output: DeprovisionPublicIpv4PoolCidrResult,
    errors: [],
  } as const);

const deregisterImageOperation = () =>
  queryOperation({
    name: "DeregisterImage",
    input: DeregisterImageRequest,
    output: DeregisterImageResult,
    errors: [],
  } as const);

const deregisterInstanceEventNotificationAttributesOperation = () =>
  queryOperation({
    name: "DeregisterInstanceEventNotificationAttributes",
    input: DeregisterInstanceEventNotificationAttributesRequest,
    output: DeregisterInstanceEventNotificationAttributesResult,
    errors: [],
  } as const);

const deregisterTransitGatewayMulticastGroupMembersOperation = () =>
  queryOperation({
    name: "DeregisterTransitGatewayMulticastGroupMembers",
    input: DeregisterTransitGatewayMulticastGroupMembersRequest,
    output: DeregisterTransitGatewayMulticastGroupMembersResult,
    errors: [],
  } as const);

const deregisterTransitGatewayMulticastGroupSourcesOperation = () =>
  queryOperation({
    name: "DeregisterTransitGatewayMulticastGroupSources",
    input: DeregisterTransitGatewayMulticastGroupSourcesRequest,
    output: DeregisterTransitGatewayMulticastGroupSourcesResult,
    errors: [],
  } as const);

const describeAccountAttributesOperation = () =>
  queryOperation({
    name: "DescribeAccountAttributes",
    input: DescribeAccountAttributesRequest,
    output: DescribeAccountAttributesResult,
    errors: [],
  } as const);

const describeAccountVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "DescribeAccountVpcEncryptionControl",
    input: DescribeAccountVpcEncryptionControlRequest,
    output: DescribeAccountVpcEncryptionControlResult,
    errors: [],
  } as const);

const describeAddressTransfersOperation = () =>
  queryOperation({
    name: "DescribeAddressTransfers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeAddressTransfersRequest,
    output: DescribeAddressTransfersResult,
    errors: [],
  } as const);

const describeAddressesOperation = () =>
  queryOperation({
    name: "DescribeAddresses",
    input: DescribeAddressesRequest,
    output: DescribeAddressesResult,
    errors: [],
  } as const);

const describeAddressesAttributeOperation = () =>
  queryOperation({
    name: "DescribeAddressesAttribute",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeAddressesAttributeRequest,
    output: DescribeAddressesAttributeResult,
    errors: [],
  } as const);

const describeAggregateIdFormatOperation = () =>
  queryOperation({
    name: "DescribeAggregateIdFormat",
    input: DescribeAggregateIdFormatRequest,
    output: DescribeAggregateIdFormatResult,
    errors: [],
  } as const);

const describeApplicationStatusOperation = () =>
  queryOperation({
    name: "DescribeApplicationStatus",
    input: DescribeApplicationStatusRequest,
    output: DescribeApplicationStatusResult,
    errors: [],
  } as const);

const describeApplicationStatusCheckAssociationsOperation = () =>
  queryOperation({
    name: "DescribeApplicationStatusCheckAssociations",
    input: DescribeApplicationStatusCheckAssociationsRequest,
    output: DescribeApplicationStatusCheckAssociationsResult,
    errors: [],
  } as const);

const describeApplicationStatusChecksOperation = () =>
  queryOperation({
    name: "DescribeApplicationStatusChecks",
    input: DescribeApplicationStatusChecksRequest,
    output: DescribeApplicationStatusChecksResult,
    errors: [],
  } as const);

const describeAvailabilityZonesOperation = () =>
  queryOperation({
    name: "DescribeAvailabilityZones",
    input: DescribeAvailabilityZonesRequest,
    output: DescribeAvailabilityZonesResult,
    errors: [],
  } as const);

const describeAwsNetworkPerformanceMetricSubscriptionsOperation = () =>
  queryOperation({
    name: "DescribeAwsNetworkPerformanceMetricSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeAwsNetworkPerformanceMetricSubscriptionsRequest,
    output: DescribeAwsNetworkPerformanceMetricSubscriptionsResult,
    errors: [],
  } as const);

const describeBundleTasksOperation = () =>
  queryOperation({
    name: "DescribeBundleTasks",
    input: DescribeBundleTasksRequest,
    output: DescribeBundleTasksResult,
    errors: [],
  } as const);

const describeByoipCidrsOperation = () =>
  queryOperation({
    name: "DescribeByoipCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeByoipCidrsRequest,
    output: DescribeByoipCidrsResult,
    errors: [],
  } as const);

const describeCapacityBlockExtensionHistoryOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockExtensionHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityBlockExtensionHistoryRequest,
    output: DescribeCapacityBlockExtensionHistoryResult,
    errors: [],
  } as const);

const describeCapacityBlockExtensionOfferingsOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockExtensionOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityBlockExtensionOfferingsRequest,
    output: DescribeCapacityBlockExtensionOfferingsResult,
    errors: [],
  } as const);

const describeCapacityBlockOfferingsOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityBlockOfferingsRequest,
    output: DescribeCapacityBlockOfferingsResult,
    errors: [],
  } as const);

const describeCapacityBlockStatusOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlockStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityBlockStatusRequest,
    output: DescribeCapacityBlockStatusResult,
    errors: [],
  } as const);

const describeCapacityBlocksOperation = () =>
  queryOperation({
    name: "DescribeCapacityBlocks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityBlocksRequest,
    output: DescribeCapacityBlocksResult,
    errors: [],
  } as const);

const describeCapacityManagerDataExportsOperation = () =>
  queryOperation({
    name: "DescribeCapacityManagerDataExports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityManagerDataExportsRequest,
    output: DescribeCapacityManagerDataExportsResult,
    errors: [],
  } as const);

const describeCapacityReservationBillingRequestsOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationBillingRequests",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityReservationBillingRequestsRequest,
    output: DescribeCapacityReservationBillingRequestsResult,
    errors: [],
  } as const);

const describeCapacityReservationCancellationQuotesOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationCancellationQuotes",
    input: DescribeCapacityReservationCancellationQuotesRequest,
    output: DescribeCapacityReservationCancellationQuotesResult,
    errors: [],
  } as const);

const describeCapacityReservationDateChangeQuotesOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationDateChangeQuotes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityReservationDateChangeQuotesRequest,
    output: DescribeCapacityReservationDateChangeQuotesResult,
    errors: [],
  } as const);

const describeCapacityReservationFleetsOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationFleets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityReservationFleetsRequest,
    output: DescribeCapacityReservationFleetsResult,
    errors: [],
  } as const);

const describeCapacityReservationTopologyOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservationTopology",
    input: DescribeCapacityReservationTopologyRequest,
    output: DescribeCapacityReservationTopologyResult,
    errors: [],
  } as const);

const describeCapacityReservationsOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCapacityReservationsRequest,
    output: DescribeCapacityReservationsResult,
    errors: [],
  } as const);

const describeCarrierGatewaysOperation = () =>
  queryOperation({
    name: "DescribeCarrierGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCarrierGatewaysRequest,
    output: DescribeCarrierGatewaysResult,
    errors: [],
  } as const);

const describeClassicLinkInstancesOperation = () =>
  queryOperation({
    name: "DescribeClassicLinkInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeClassicLinkInstancesRequest,
    output: DescribeClassicLinkInstancesResult,
    errors: [],
  } as const);

const describeClientVpnAuthorizationRulesOperation = () =>
  queryOperation({
    name: "DescribeClientVpnAuthorizationRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeClientVpnAuthorizationRulesRequest,
    output: DescribeClientVpnAuthorizationRulesResult,
    errors: [],
  } as const);

const describeClientVpnConnectionsOperation = () =>
  queryOperation({
    name: "DescribeClientVpnConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeClientVpnConnectionsRequest,
    output: DescribeClientVpnConnectionsResult,
    errors: [],
  } as const);

const describeClientVpnEndpointsOperation = () =>
  queryOperation({
    name: "DescribeClientVpnEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeClientVpnEndpointsRequest,
    output: DescribeClientVpnEndpointsResult,
    errors: [],
  } as const);

const describeClientVpnRoutesOperation = () =>
  queryOperation({
    name: "DescribeClientVpnRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeClientVpnRoutesRequest,
    output: DescribeClientVpnRoutesResult,
    errors: [],
  } as const);

const describeClientVpnTargetNetworksOperation = () =>
  queryOperation({
    name: "DescribeClientVpnTargetNetworks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeClientVpnTargetNetworksRequest,
    output: DescribeClientVpnTargetNetworksResult,
    errors: [],
  } as const);

const describeCoipPoolsOperation = () =>
  queryOperation({
    name: "DescribeCoipPools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeCoipPoolsRequest,
    output: DescribeCoipPoolsResult,
    errors: [],
  } as const);

const describeConversionTasksOperation = () =>
  queryOperation({
    name: "DescribeConversionTasks",
    input: DescribeConversionTasksRequest,
    output: DescribeConversionTasksResult,
    errors: [],
  } as const);

const describeCustomerGatewaysOperation = () =>
  queryOperation({
    name: "DescribeCustomerGateways",
    input: DescribeCustomerGatewaysRequest,
    output: DescribeCustomerGatewaysResult,
    errors: [],
  } as const);

const describeDeclarativePoliciesReportsOperation = () =>
  queryOperation({
    name: "DescribeDeclarativePoliciesReports",
    input: DescribeDeclarativePoliciesReportsRequest,
    output: DescribeDeclarativePoliciesReportsResult,
    errors: [],
  } as const);

const describeDhcpOptionsOperation = () =>
  queryOperation({
    name: "DescribeDhcpOptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeDhcpOptionsRequest,
    output: DescribeDhcpOptionsResult,
    errors: [],
  } as const);

const describeEgressOnlyInternetGatewaysOperation = () =>
  queryOperation({
    name: "DescribeEgressOnlyInternetGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeEgressOnlyInternetGatewaysRequest,
    output: DescribeEgressOnlyInternetGatewaysResult,
    errors: [],
  } as const);

const describeElasticGpusOperation = () =>
  queryOperation({
    name: "DescribeElasticGpus",
    input: DescribeElasticGpusRequest,
    output: DescribeElasticGpusResult,
    errors: [],
  } as const);

const describeExportImageTasksOperation = () =>
  queryOperation({
    name: "DescribeExportImageTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeExportImageTasksRequest,
    output: DescribeExportImageTasksResult,
    errors: [],
  } as const);

const describeExportTasksOperation = () =>
  queryOperation({
    name: "DescribeExportTasks",
    input: DescribeExportTasksRequest,
    output: DescribeExportTasksResult,
    errors: [],
  } as const);

const describeFastLaunchImagesOperation = () =>
  queryOperation({
    name: "DescribeFastLaunchImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeFastLaunchImagesRequest,
    output: DescribeFastLaunchImagesResult,
    errors: [],
  } as const);

const describeFastSnapshotRestoresOperation = () =>
  queryOperation({
    name: "DescribeFastSnapshotRestores",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeFastSnapshotRestoresRequest,
    output: DescribeFastSnapshotRestoresResult,
    errors: [],
  } as const);

const describeFleetHistoryOperation = () =>
  queryOperation({
    name: "DescribeFleetHistory",
    input: DescribeFleetHistoryRequest,
    output: DescribeFleetHistoryResult,
    errors: [],
  } as const);

const describeFleetInstancesOperation = () =>
  queryOperation({
    name: "DescribeFleetInstances",
    input: DescribeFleetInstancesRequest,
    output: DescribeFleetInstancesResult,
    errors: [],
  } as const);

const describeFleetsOperation = () =>
  queryOperation({
    name: "DescribeFleets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeFleetsRequest,
    output: DescribeFleetsResult,
    errors: [],
  } as const);

const describeFlowLogsOperation = () =>
  queryOperation({
    name: "DescribeFlowLogs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeFlowLogsRequest,
    output: DescribeFlowLogsResult,
    errors: [],
  } as const);

const describeFpgaImageAttributeOperation = () =>
  queryOperation({
    name: "DescribeFpgaImageAttribute",
    input: DescribeFpgaImageAttributeRequest,
    output: DescribeFpgaImageAttributeResult,
    errors: [],
  } as const);

const describeFpgaImagesOperation = () =>
  queryOperation({
    name: "DescribeFpgaImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeFpgaImagesRequest,
    output: DescribeFpgaImagesResult,
    errors: [],
  } as const);

const describeHostReservationOfferingsOperation = () =>
  queryOperation({
    name: "DescribeHostReservationOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeHostReservationOfferingsRequest,
    output: DescribeHostReservationOfferingsResult,
    errors: [],
  } as const);

const describeHostReservationsOperation = () =>
  queryOperation({
    name: "DescribeHostReservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeHostReservationsRequest,
    output: DescribeHostReservationsResult,
    errors: [],
  } as const);

const describeHostsOperation = () =>
  queryOperation({
    name: "DescribeHosts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeHostsRequest,
    output: DescribeHostsResult,
    errors: [],
  } as const);

const describeIamInstanceProfileAssociationsOperation = () =>
  queryOperation({
    name: "DescribeIamInstanceProfileAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIamInstanceProfileAssociationsRequest,
    output: DescribeIamInstanceProfileAssociationsResult,
    errors: [],
  } as const);

const describeIdFormatOperation = () =>
  queryOperation({
    name: "DescribeIdFormat",
    input: DescribeIdFormatRequest,
    output: DescribeIdFormatResult,
    errors: [],
  } as const);

const describeIdentityIdFormatOperation = () =>
  queryOperation({
    name: "DescribeIdentityIdFormat",
    input: DescribeIdentityIdFormatRequest,
    output: DescribeIdentityIdFormatResult,
    errors: [],
  } as const);

const describeImageAttributeOperation = () =>
  queryOperation({
    name: "DescribeImageAttribute",
    input: DescribeImageAttributeRequest,
    output: ImageAttribute,
    errors: [],
  } as const);

const describeImageReferencesOperation = () =>
  queryOperation({
    name: "DescribeImageReferences",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeImageReferencesRequest,
    output: DescribeImageReferencesResult,
    errors: [],
  } as const);

const describeImageUsageReportEntriesOperation = () =>
  queryOperation({
    name: "DescribeImageUsageReportEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeImageUsageReportEntriesRequest,
    output: DescribeImageUsageReportEntriesResult,
    errors: [],
  } as const);

const describeImageUsageReportsOperation = () =>
  queryOperation({
    name: "DescribeImageUsageReports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeImageUsageReportsRequest,
    output: DescribeImageUsageReportsResult,
    errors: [],
  } as const);

const describeImagesOperation = () =>
  queryOperation({
    name: "DescribeImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeImagesRequest,
    output: DescribeImagesResult,
    errors: [],
  } as const);

const describeImportImageTasksOperation = () =>
  queryOperation({
    name: "DescribeImportImageTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeImportImageTasksRequest,
    output: DescribeImportImageTasksResult,
    errors: [],
  } as const);

const describeImportSnapshotTasksOperation = () =>
  queryOperation({
    name: "DescribeImportSnapshotTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeImportSnapshotTasksRequest,
    output: DescribeImportSnapshotTasksResult,
    errors: [],
  } as const);

const describeInstanceAttributeOperation = () =>
  queryOperation({
    name: "DescribeInstanceAttribute",
    input: DescribeInstanceAttributeRequest,
    output: InstanceAttribute,
    errors: [],
  } as const);

const describeInstanceConnectEndpointsOperation = () =>
  queryOperation({
    name: "DescribeInstanceConnectEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceConnectEndpointsRequest,
    output: DescribeInstanceConnectEndpointsResult,
    errors: [],
  } as const);

const describeInstanceCreditSpecificationsOperation = () =>
  queryOperation({
    name: "DescribeInstanceCreditSpecifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceCreditSpecificationsRequest,
    output: DescribeInstanceCreditSpecificationsResult,
    errors: [],
  } as const);

const describeInstanceEventNotificationAttributesOperation = () =>
  queryOperation({
    name: "DescribeInstanceEventNotificationAttributes",
    input: DescribeInstanceEventNotificationAttributesRequest,
    output: DescribeInstanceEventNotificationAttributesResult,
    errors: [],
  } as const);

const describeInstanceEventWindowsOperation = () =>
  queryOperation({
    name: "DescribeInstanceEventWindows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceEventWindowsRequest,
    output: DescribeInstanceEventWindowsResult,
    errors: [],
  } as const);

const describeInstanceImageMetadataOperation = () =>
  queryOperation({
    name: "DescribeInstanceImageMetadata",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceImageMetadataRequest,
    output: DescribeInstanceImageMetadataResult,
    errors: [],
  } as const);

const describeInstanceSqlHaHistoryStatesOperation = () =>
  queryOperation({
    name: "DescribeInstanceSqlHaHistoryStates",
    input: DescribeInstanceSqlHaHistoryStatesRequest,
    output: DescribeInstanceSqlHaHistoryStatesResult,
    errors: [],
  } as const);

const describeInstanceSqlHaStatesOperation = () =>
  queryOperation({
    name: "DescribeInstanceSqlHaStates",
    input: DescribeInstanceSqlHaStatesRequest,
    output: DescribeInstanceSqlHaStatesResult,
    errors: [],
  } as const);

const describeInstanceStatusOperation = () =>
  queryOperation({
    name: "DescribeInstanceStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceStatusRequest,
    output: DescribeInstanceStatusResult,
    errors: [],
  } as const);

const describeInstanceTopologyOperation = () =>
  queryOperation({
    name: "DescribeInstanceTopology",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceTopologyRequest,
    output: DescribeInstanceTopologyResult,
    errors: [],
  } as const);

const describeInstanceTypeOfferingsOperation = () =>
  queryOperation({
    name: "DescribeInstanceTypeOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceTypeOfferingsRequest,
    output: DescribeInstanceTypeOfferingsResult,
    errors: [],
  } as const);

const describeInstanceTypesOperation = () =>
  queryOperation({
    name: "DescribeInstanceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstanceTypesRequest,
    output: DescribeInstanceTypesResult,
    errors: [],
  } as const);

const describeInstancesOperation = () =>
  queryOperation({
    name: "DescribeInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInstancesRequest,
    output: DescribeInstancesResult,
    errors: [],
  } as const);

const describeInternetGatewaysOperation = () =>
  queryOperation({
    name: "DescribeInternetGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeInternetGatewaysRequest,
    output: DescribeInternetGatewaysResult,
    errors: [],
  } as const);

const describeIpamByoasnOperation = () =>
  queryOperation({
    name: "DescribeIpamByoasn",
    input: DescribeIpamByoasnRequest,
    output: DescribeIpamByoasnResult,
    errors: [],
  } as const);

const describeIpamExternalResourceVerificationTokensOperation = () =>
  queryOperation({
    name: "DescribeIpamExternalResourceVerificationTokens",
    input: DescribeIpamExternalResourceVerificationTokensRequest,
    output: DescribeIpamExternalResourceVerificationTokensResult,
    errors: [],
  } as const);

const describeIpamInternetRegistryAssociationsOperation = () =>
  queryOperation({
    name: "DescribeIpamInternetRegistryAssociations",
    input: DescribeIpamInternetRegistryAssociationsRequest,
    output: DescribeIpamInternetRegistryAssociationsResult,
    errors: [],
  } as const);

const describeIpamPoliciesOperation = () =>
  queryOperation({
    name: "DescribeIpamPolicies",
    input: DescribeIpamPoliciesRequest,
    output: DescribeIpamPoliciesResult,
    errors: [],
  } as const);

const describeIpamPoolAllocationsOperation = () =>
  queryOperation({
    name: "DescribeIpamPoolAllocations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamPoolAllocationsRequest,
    output: DescribeIpamPoolAllocationsResult,
    errors: [],
  } as const);

const describeIpamPoolsOperation = () =>
  queryOperation({
    name: "DescribeIpamPools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamPoolsRequest,
    output: DescribeIpamPoolsResult,
    errors: [],
  } as const);

const describeIpamPrefixListResolverTargetsOperation = () =>
  queryOperation({
    name: "DescribeIpamPrefixListResolverTargets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamPrefixListResolverTargetsRequest,
    output: DescribeIpamPrefixListResolverTargetsResult,
    errors: [],
  } as const);

const describeIpamPrefixListResolversOperation = () =>
  queryOperation({
    name: "DescribeIpamPrefixListResolvers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamPrefixListResolversRequest,
    output: DescribeIpamPrefixListResolversResult,
    errors: [],
  } as const);

const describeIpamResourceDiscoveriesOperation = () =>
  queryOperation({
    name: "DescribeIpamResourceDiscoveries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamResourceDiscoveriesRequest,
    output: DescribeIpamResourceDiscoveriesResult,
    errors: [],
  } as const);

const describeIpamResourceDiscoveryAssociationsOperation = () =>
  queryOperation({
    name: "DescribeIpamResourceDiscoveryAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamResourceDiscoveryAssociationsRequest,
    output: DescribeIpamResourceDiscoveryAssociationsResult,
    errors: [],
  } as const);

const describeIpamScopesOperation = () =>
  queryOperation({
    name: "DescribeIpamScopes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamScopesRequest,
    output: DescribeIpamScopesResult,
    errors: [],
  } as const);

const describeIpamsOperation = () =>
  queryOperation({
    name: "DescribeIpams",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpamsRequest,
    output: DescribeIpamsResult,
    errors: [],
  } as const);

const describeIpv6PoolsOperation = () =>
  queryOperation({
    name: "DescribeIpv6Pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeIpv6PoolsRequest,
    output: DescribeIpv6PoolsResult,
    errors: [],
  } as const);

const describeKeyPairsOperation = () =>
  queryOperation({
    name: "DescribeKeyPairs",
    input: DescribeKeyPairsRequest,
    output: DescribeKeyPairsResult,
    errors: [],
  } as const);

const describeLaunchTemplateVersionsOperation = () =>
  queryOperation({
    name: "DescribeLaunchTemplateVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLaunchTemplateVersionsRequest,
    output: DescribeLaunchTemplateVersionsResult,
    errors: [],
  } as const);

const describeLaunchTemplatesOperation = () =>
  queryOperation({
    name: "DescribeLaunchTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLaunchTemplatesRequest,
    output: DescribeLaunchTemplatesResult,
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
        DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest,
      output:
        DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult,
      errors: [],
    } as const);

const describeLocalGatewayRouteTableVpcAssociationsOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayRouteTableVpcAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLocalGatewayRouteTableVpcAssociationsRequest,
    output: DescribeLocalGatewayRouteTableVpcAssociationsResult,
    errors: [],
  } as const);

const describeLocalGatewayRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLocalGatewayRouteTablesRequest,
    output: DescribeLocalGatewayRouteTablesResult,
    errors: [],
  } as const);

const describeLocalGatewayVirtualInterfaceGroupsOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayVirtualInterfaceGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLocalGatewayVirtualInterfaceGroupsRequest,
    output: DescribeLocalGatewayVirtualInterfaceGroupsResult,
    errors: [],
  } as const);

const describeLocalGatewayVirtualInterfacesOperation = () =>
  queryOperation({
    name: "DescribeLocalGatewayVirtualInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLocalGatewayVirtualInterfacesRequest,
    output: DescribeLocalGatewayVirtualInterfacesResult,
    errors: [],
  } as const);

const describeLocalGatewaysOperation = () =>
  queryOperation({
    name: "DescribeLocalGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeLocalGatewaysRequest,
    output: DescribeLocalGatewaysResult,
    errors: [],
  } as const);

const describeLockedSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeLockedSnapshots",
    input: DescribeLockedSnapshotsRequest,
    output: DescribeLockedSnapshotsResult,
    errors: [],
  } as const);

const describeMacHostsOperation = () =>
  queryOperation({
    name: "DescribeMacHosts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeMacHostsRequest,
    output: DescribeMacHostsResult,
    errors: [],
  } as const);

const describeMacModificationTasksOperation = () =>
  queryOperation({
    name: "DescribeMacModificationTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeMacModificationTasksRequest,
    output: DescribeMacModificationTasksResult,
    errors: [],
  } as const);

const describeManagedPrefixListsOperation = () =>
  queryOperation({
    name: "DescribeManagedPrefixLists",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeManagedPrefixListsRequest,
    output: DescribeManagedPrefixListsResult,
    errors: [],
  } as const);

const describeMetricCategoriesOperation = () =>
  queryOperation({
    name: "DescribeMetricCategories",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeMetricCategoriesRequest,
    output: DescribeMetricCategoriesResult,
    errors: [],
  } as const);

const describeMovingAddressesOperation = () =>
  queryOperation({
    name: "DescribeMovingAddresses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeMovingAddressesRequest,
    output: DescribeMovingAddressesResult,
    errors: [],
  } as const);

const describeNatGatewaysOperation = () =>
  queryOperation({
    name: "DescribeNatGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNatGatewaysRequest,
    output: DescribeNatGatewaysResult,
    errors: [],
  } as const);

const describeNetworkAclsOperation = () =>
  queryOperation({
    name: "DescribeNetworkAcls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkAclsRequest,
    output: DescribeNetworkAclsResult,
    errors: [],
  } as const);

const describeNetworkInsightsAccessScopeAnalysesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsAccessScopeAnalyses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkInsightsAccessScopeAnalysesRequest,
    output: DescribeNetworkInsightsAccessScopeAnalysesResult,
    errors: [],
  } as const);

const describeNetworkInsightsAccessScopesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsAccessScopes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkInsightsAccessScopesRequest,
    output: DescribeNetworkInsightsAccessScopesResult,
    errors: [],
  } as const);

const describeNetworkInsightsAnalysesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsAnalyses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkInsightsAnalysesRequest,
    output: DescribeNetworkInsightsAnalysesResult,
    errors: [],
  } as const);

const describeNetworkInsightsPathsOperation = () =>
  queryOperation({
    name: "DescribeNetworkInsightsPaths",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkInsightsPathsRequest,
    output: DescribeNetworkInsightsPathsResult,
    errors: [],
  } as const);

const describeNetworkInterfaceAttributeOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfaceAttribute",
    input: DescribeNetworkInterfaceAttributeRequest,
    output: DescribeNetworkInterfaceAttributeResult,
    errors: [],
  } as const);

const describeNetworkInterfacePermissionsOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfacePermissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkInterfacePermissionsRequest,
    output: DescribeNetworkInterfacePermissionsResult,
    errors: [],
  } as const);

const describeNetworkInterfacesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkInterfacesRequest,
    output: DescribeNetworkInterfacesResult,
    errors: [],
  } as const);

const describeNetworkingFlexCostAllocationPoliciesOperation = () =>
  queryOperation({
    name: "DescribeNetworkingFlexCostAllocationPolicies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkingFlexCostAllocationPoliciesRequest,
    output: DescribeNetworkingFlexCostAllocationPoliciesResult,
    errors: [],
  } as const);

const describeNetworkingFlexCostAllocationPolicyAssociationsOperation = () =>
  queryOperation({
    name: "DescribeNetworkingFlexCostAllocationPolicyAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeNetworkingFlexCostAllocationPolicyAssociationsRequest,
    output: DescribeNetworkingFlexCostAllocationPolicyAssociationsResult,
    errors: [],
  } as const);

const describeOutpostLagsOperation = () =>
  queryOperation({
    name: "DescribeOutpostLags",
    input: DescribeOutpostLagsRequest,
    output: DescribeOutpostLagsResult,
    errors: [],
  } as const);

const describePlacementGroupsOperation = () =>
  queryOperation({
    name: "DescribePlacementGroups",
    input: DescribePlacementGroupsRequest,
    output: DescribePlacementGroupsResult,
    errors: [],
  } as const);

const describePrefixListsOperation = () =>
  queryOperation({
    name: "DescribePrefixLists",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribePrefixListsRequest,
    output: DescribePrefixListsResult,
    errors: [],
  } as const);

const describePrincipalIdFormatOperation = () =>
  queryOperation({
    name: "DescribePrincipalIdFormat",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribePrincipalIdFormatRequest,
    output: DescribePrincipalIdFormatResult,
    errors: [],
  } as const);

const describePublicIpv4PoolsOperation = () =>
  queryOperation({
    name: "DescribePublicIpv4Pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribePublicIpv4PoolsRequest,
    output: DescribePublicIpv4PoolsResult,
    errors: [],
  } as const);

const describeRegionsOperation = () =>
  queryOperation({
    name: "DescribeRegions",
    input: DescribeRegionsRequest,
    output: DescribeRegionsResult,
    errors: [],
  } as const);

const describeReplaceRootVolumeTasksOperation = () =>
  queryOperation({
    name: "DescribeReplaceRootVolumeTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeReplaceRootVolumeTasksRequest,
    output: DescribeReplaceRootVolumeTasksResult,
    errors: [],
  } as const);

const describeReservedInstancesOperation = () =>
  queryOperation({
    name: "DescribeReservedInstances",
    input: DescribeReservedInstancesRequest,
    output: DescribeReservedInstancesResult,
    errors: [],
  } as const);

const describeReservedInstancesListingsOperation = () =>
  queryOperation({
    name: "DescribeReservedInstancesListings",
    input: DescribeReservedInstancesListingsRequest,
    output: DescribeReservedInstancesListingsResult,
    errors: [],
  } as const);

const describeReservedInstancesModificationsOperation = () =>
  queryOperation({
    name: "DescribeReservedInstancesModifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeReservedInstancesModificationsRequest,
    output: DescribeReservedInstancesModificationsResult,
    errors: [],
  } as const);

const describeReservedInstancesOfferingsOperation = () =>
  queryOperation({
    name: "DescribeReservedInstancesOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeReservedInstancesOfferingsRequest,
    output: DescribeReservedInstancesOfferingsResult,
    errors: [],
  } as const);

const describeRouteServerEndpointsOperation = () =>
  queryOperation({
    name: "DescribeRouteServerEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeRouteServerEndpointsRequest,
    output: DescribeRouteServerEndpointsResult,
    errors: [],
  } as const);

const describeRouteServerPeersOperation = () =>
  queryOperation({
    name: "DescribeRouteServerPeers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeRouteServerPeersRequest,
    output: DescribeRouteServerPeersResult,
    errors: [],
  } as const);

const describeRouteServersOperation = () =>
  queryOperation({
    name: "DescribeRouteServers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeRouteServersRequest,
    output: DescribeRouteServersResult,
    errors: [],
  } as const);

const describeRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeRouteTablesRequest,
    output: DescribeRouteTablesResult,
    errors: [],
  } as const);

const describeScheduledInstanceAvailabilityOperation = () =>
  queryOperation({
    name: "DescribeScheduledInstanceAvailability",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeScheduledInstanceAvailabilityRequest,
    output: DescribeScheduledInstanceAvailabilityResult,
    errors: [],
  } as const);

const describeScheduledInstancesOperation = () =>
  queryOperation({
    name: "DescribeScheduledInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeScheduledInstancesRequest,
    output: DescribeScheduledInstancesResult,
    errors: [],
  } as const);

const describeSecondaryInterfacesOperation = () =>
  queryOperation({
    name: "DescribeSecondaryInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecondaryInterfacesRequest,
    output: DescribeSecondaryInterfacesResult,
    errors: [],
  } as const);

const describeSecondaryNetworkAclAssociationsOperation = () =>
  queryOperation({
    name: "DescribeSecondaryNetworkAclAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecondaryNetworkAclAssociationsRequest,
    output: DescribeSecondaryNetworkAclAssociationsResult,
    errors: [],
  } as const);

const describeSecondaryNetworkAclEntriesOperation = () =>
  queryOperation({
    name: "DescribeSecondaryNetworkAclEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecondaryNetworkAclEntriesRequest,
    output: DescribeSecondaryNetworkAclEntriesResult,
    errors: [],
  } as const);

const describeSecondaryNetworkAclsOperation = () =>
  queryOperation({
    name: "DescribeSecondaryNetworkAcls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecondaryNetworkAclsRequest,
    output: DescribeSecondaryNetworkAclsResult,
    errors: [],
  } as const);

const describeSecondaryNetworksOperation = () =>
  queryOperation({
    name: "DescribeSecondaryNetworks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecondaryNetworksRequest,
    output: DescribeSecondaryNetworksResult,
    errors: [],
  } as const);

const describeSecondarySubnetsOperation = () =>
  queryOperation({
    name: "DescribeSecondarySubnets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecondarySubnetsRequest,
    output: DescribeSecondarySubnetsResult,
    errors: [],
  } as const);

const describeSecurityGroupReferencesOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroupReferences",
    input: DescribeSecurityGroupReferencesRequest,
    output: DescribeSecurityGroupReferencesResult,
    errors: [],
  } as const);

const describeSecurityGroupRulesOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroupRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecurityGroupRulesRequest,
    output: DescribeSecurityGroupRulesResult,
    errors: [],
  } as const);

const describeSecurityGroupVpcAssociationsOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroupVpcAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecurityGroupVpcAssociationsRequest,
    output: DescribeSecurityGroupVpcAssociationsResult,
    errors: [],
  } as const);

const describeSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSecurityGroupsRequest,
    output: DescribeSecurityGroupsResult,
    errors: [],
  } as const);

const describeServiceLinkVirtualInterfacesOperation = () =>
  queryOperation({
    name: "DescribeServiceLinkVirtualInterfaces",
    input: DescribeServiceLinkVirtualInterfacesRequest,
    output: DescribeServiceLinkVirtualInterfacesResult,
    errors: [],
  } as const);

const describeSnapshotAttributeOperation = () =>
  queryOperation({
    name: "DescribeSnapshotAttribute",
    input: DescribeSnapshotAttributeRequest,
    output: DescribeSnapshotAttributeResult,
    errors: [],
  } as const);

const describeSnapshotTierStatusOperation = () =>
  queryOperation({
    name: "DescribeSnapshotTierStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSnapshotTierStatusRequest,
    output: DescribeSnapshotTierStatusResult,
    errors: [],
  } as const);

const describeSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeSnapshots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSnapshotsRequest,
    output: DescribeSnapshotsResult,
    errors: [],
  } as const);

const describeSpotDatafeedSubscriptionOperation = () =>
  queryOperation({
    name: "DescribeSpotDatafeedSubscription",
    input: DescribeSpotDatafeedSubscriptionRequest,
    output: DescribeSpotDatafeedSubscriptionResult,
    errors: [],
  } as const);

const describeSpotFleetInstancesOperation = () =>
  queryOperation({
    name: "DescribeSpotFleetInstances",
    input: DescribeSpotFleetInstancesRequest,
    output: DescribeSpotFleetInstancesResponse,
    errors: [],
  } as const);

const describeSpotFleetRequestHistoryOperation = () =>
  queryOperation({
    name: "DescribeSpotFleetRequestHistory",
    input: DescribeSpotFleetRequestHistoryRequest,
    output: DescribeSpotFleetRequestHistoryResponse,
    errors: [],
  } as const);

const describeSpotFleetRequestsOperation = () =>
  queryOperation({
    name: "DescribeSpotFleetRequests",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSpotFleetRequestsRequest,
    output: DescribeSpotFleetRequestsResponse,
    errors: [],
  } as const);

const describeSpotInstanceRequestsOperation = () =>
  queryOperation({
    name: "DescribeSpotInstanceRequests",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSpotInstanceRequestsRequest,
    output: DescribeSpotInstanceRequestsResult,
    errors: [],
  } as const);

const describeSpotPriceHistoryOperation = () =>
  queryOperation({
    name: "DescribeSpotPriceHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSpotPriceHistoryRequest,
    output: DescribeSpotPriceHistoryResult,
    errors: [],
  } as const);

const describeStaleSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeStaleSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeStaleSecurityGroupsRequest,
    output: DescribeStaleSecurityGroupsResult,
    errors: [],
  } as const);

const describeStoreImageTasksOperation = () =>
  queryOperation({
    name: "DescribeStoreImageTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeStoreImageTasksRequest,
    output: DescribeStoreImageTasksResult,
    errors: [],
  } as const);

const describeSubnetsOperation = () =>
  queryOperation({
    name: "DescribeSubnets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeSubnetsRequest,
    output: DescribeSubnetsResult,
    errors: [],
  } as const);

const describeTagsOperation = () =>
  queryOperation({
    name: "DescribeTags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTagsRequest,
    output: DescribeTagsResult,
    errors: [],
  } as const);

const describeTrafficMirrorFilterRulesOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorFilterRules",
    input: DescribeTrafficMirrorFilterRulesRequest,
    output: DescribeTrafficMirrorFilterRulesResult,
    errors: [],
  } as const);

const describeTrafficMirrorFiltersOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorFilters",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTrafficMirrorFiltersRequest,
    output: DescribeTrafficMirrorFiltersResult,
    errors: [],
  } as const);

const describeTrafficMirrorSessionsOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorSessions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTrafficMirrorSessionsRequest,
    output: DescribeTrafficMirrorSessionsResult,
    errors: [],
  } as const);

const describeTrafficMirrorTargetsOperation = () =>
  queryOperation({
    name: "DescribeTrafficMirrorTargets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTrafficMirrorTargetsRequest,
    output: DescribeTrafficMirrorTargetsResult,
    errors: [],
  } as const);

const describeTransitGatewayAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayAttachmentsRequest,
    output: DescribeTransitGatewayAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewayConnectPeersOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayConnectPeers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayConnectPeersRequest,
    output: DescribeTransitGatewayConnectPeersResult,
    errors: [],
  } as const);

const describeTransitGatewayConnectsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayConnects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayConnectsRequest,
    output: DescribeTransitGatewayConnectsResult,
    errors: [],
  } as const);

const describeTransitGatewayMeteringPoliciesOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayMeteringPolicies",
    input: DescribeTransitGatewayMeteringPoliciesRequest,
    output: DescribeTransitGatewayMeteringPoliciesResult,
    errors: [],
  } as const);

const describeTransitGatewayMulticastDomainsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayMulticastDomains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayMulticastDomainsRequest,
    output: DescribeTransitGatewayMulticastDomainsResult,
    errors: [],
  } as const);

const describeTransitGatewayNetworkFunctionAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayNetworkFunctionAttachments",
    input: DescribeTransitGatewayNetworkFunctionAttachmentsRequest,
    output: DescribeTransitGatewayNetworkFunctionAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewayPeeringAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayPeeringAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayPeeringAttachmentsRequest,
    output: DescribeTransitGatewayPeeringAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewayPolicyTablesOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayPolicyTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayPolicyTablesRequest,
    output: DescribeTransitGatewayPolicyTablesResult,
    errors: [],
  } as const);

const describeTransitGatewayRouteTableAnnouncementsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayRouteTableAnnouncements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayRouteTableAnnouncementsRequest,
    output: DescribeTransitGatewayRouteTableAnnouncementsResult,
    errors: [],
  } as const);

const describeTransitGatewayRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayRouteTablesRequest,
    output: DescribeTransitGatewayRouteTablesResult,
    errors: [],
  } as const);

const describeTransitGatewayVpcAttachmentsOperation = () =>
  queryOperation({
    name: "DescribeTransitGatewayVpcAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewayVpcAttachmentsRequest,
    output: DescribeTransitGatewayVpcAttachmentsResult,
    errors: [],
  } as const);

const describeTransitGatewaysOperation = () =>
  queryOperation({
    name: "DescribeTransitGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTransitGatewaysRequest,
    output: DescribeTransitGatewaysResult,
    errors: [],
  } as const);

const describeTrunkInterfaceAssociationsOperation = () =>
  queryOperation({
    name: "DescribeTrunkInterfaceAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeTrunkInterfaceAssociationsRequest,
    output: DescribeTrunkInterfaceAssociationsResult,
    errors: [],
  } as const);

const describeVerifiedAccessEndpointsOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVerifiedAccessEndpointsRequest,
    output: DescribeVerifiedAccessEndpointsResult,
    errors: [],
  } as const);

const describeVerifiedAccessGroupsOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVerifiedAccessGroupsRequest,
    output: DescribeVerifiedAccessGroupsResult,
    errors: [],
  } as const);

const describeVerifiedAccessInstanceLoggingConfigurationsOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessInstanceLoggingConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVerifiedAccessInstanceLoggingConfigurationsRequest,
    output: DescribeVerifiedAccessInstanceLoggingConfigurationsResult,
    errors: [],
  } as const);

const describeVerifiedAccessInstancesOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVerifiedAccessInstancesRequest,
    output: DescribeVerifiedAccessInstancesResult,
    errors: [],
  } as const);

const describeVerifiedAccessTrustProvidersOperation = () =>
  queryOperation({
    name: "DescribeVerifiedAccessTrustProviders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVerifiedAccessTrustProvidersRequest,
    output: DescribeVerifiedAccessTrustProvidersResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewayAllowedAdvertisementsOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGatewayAllowedAdvertisements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest,
    output: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewayRouteTableAssociationsOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGatewayRouteTableAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest,
    output: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewayRouteTableFibOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGatewayRouteTableFib",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest,
    output: DescribeVirtualEdgeNetworkGatewayRouteTableFibResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewayRouteTableRibOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGatewayRouteTableRib",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest,
    output: DescribeVirtualEdgeNetworkGatewayRouteTableRibResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewayRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGatewayRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewayRouteTablesRequest,
    output: DescribeVirtualEdgeNetworkGatewayRouteTablesResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewayRoutesOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGatewayRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewayRoutesRequest,
    output: DescribeVirtualEdgeNetworkGatewayRoutesResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkGatewaysOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkGatewaysRequest,
    output: DescribeVirtualEdgeNetworkGatewaysResult,
    errors: [],
  } as const);

const describeVirtualEdgeNetworkRouteServerPeersOperation = () =>
  queryOperation({
    name: "DescribeVirtualEdgeNetworkRouteServerPeers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVirtualEdgeNetworkRouteServerPeersRequest,
    output: DescribeVirtualEdgeNetworkRouteServerPeersResult,
    errors: [],
  } as const);

const describeVolumeAttributeOperation = () =>
  queryOperation({
    name: "DescribeVolumeAttribute",
    input: DescribeVolumeAttributeRequest,
    output: DescribeVolumeAttributeResult,
    errors: [],
  } as const);

const describeVolumeStatusOperation = () =>
  queryOperation({
    name: "DescribeVolumeStatus",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVolumeStatusRequest,
    output: DescribeVolumeStatusResult,
    errors: [],
  } as const);

const describeVolumesOperation = () =>
  queryOperation({
    name: "DescribeVolumes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVolumesRequest,
    output: DescribeVolumesResult,
    errors: [],
  } as const);

const describeVolumesModificationsOperation = () =>
  queryOperation({
    name: "DescribeVolumesModifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVolumesModificationsRequest,
    output: DescribeVolumesModificationsResult,
    errors: [],
  } as const);

const describeVpcAttributeOperation = () =>
  queryOperation({
    name: "DescribeVpcAttribute",
    input: DescribeVpcAttributeRequest,
    output: DescribeVpcAttributeResult,
    errors: [],
  } as const);

const describeVpcBlockPublicAccessExclusionsOperation = () =>
  queryOperation({
    name: "DescribeVpcBlockPublicAccessExclusions",
    input: DescribeVpcBlockPublicAccessExclusionsRequest,
    output: DescribeVpcBlockPublicAccessExclusionsResult,
    errors: [],
  } as const);

const describeVpcBlockPublicAccessOptionsOperation = () =>
  queryOperation({
    name: "DescribeVpcBlockPublicAccessOptions",
    input: DescribeVpcBlockPublicAccessOptionsRequest,
    output: DescribeVpcBlockPublicAccessOptionsResult,
    errors: [],
  } as const);

const describeVpcClassicLinkOperation = () =>
  queryOperation({
    name: "DescribeVpcClassicLink",
    input: DescribeVpcClassicLinkRequest,
    output: DescribeVpcClassicLinkResult,
    errors: [],
  } as const);

const describeVpcClassicLinkDnsSupportOperation = () =>
  queryOperation({
    name: "DescribeVpcClassicLinkDnsSupport",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcClassicLinkDnsSupportRequest,
    output: DescribeVpcClassicLinkDnsSupportResult,
    errors: [],
  } as const);

const describeVpcEncryptionControlsOperation = () =>
  queryOperation({
    name: "DescribeVpcEncryptionControls",
    input: DescribeVpcEncryptionControlsRequest,
    output: DescribeVpcEncryptionControlsResult,
    errors: [],
  } as const);

const describeVpcEndpointAssociationsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointAssociations",
    input: DescribeVpcEndpointAssociationsRequest,
    output: DescribeVpcEndpointAssociationsResult,
    errors: [],
  } as const);

const describeVpcEndpointConnectionNotificationsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointConnectionNotifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcEndpointConnectionNotificationsRequest,
    output: DescribeVpcEndpointConnectionNotificationsResult,
    errors: [],
  } as const);

const describeVpcEndpointConnectionsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcEndpointConnectionsRequest,
    output: DescribeVpcEndpointConnectionsResult,
    errors: [],
  } as const);

const describeVpcEndpointServiceConfigurationsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointServiceConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcEndpointServiceConfigurationsRequest,
    output: DescribeVpcEndpointServiceConfigurationsResult,
    errors: [],
  } as const);

const describeVpcEndpointServicePermissionsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointServicePermissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcEndpointServicePermissionsRequest,
    output: DescribeVpcEndpointServicePermissionsResult,
    errors: [],
  } as const);

const describeVpcEndpointServicesOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpointServices",
    input: DescribeVpcEndpointServicesRequest,
    output: DescribeVpcEndpointServicesResult,
    errors: [],
  } as const);

const describeVpcEndpointsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcEndpointsRequest,
    output: DescribeVpcEndpointsResult,
    errors: [],
  } as const);

const describeVpcPeeringConnectionsOperation = () =>
  queryOperation({
    name: "DescribeVpcPeeringConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcPeeringConnectionsRequest,
    output: DescribeVpcPeeringConnectionsResult,
    errors: [],
  } as const);

const describeVpcsOperation = () =>
  queryOperation({
    name: "DescribeVpcs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpcsRequest,
    output: DescribeVpcsResult,
    errors: [],
  } as const);

const describeVpnConcentratorsOperation = () =>
  queryOperation({
    name: "DescribeVpnConcentrators",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeVpnConcentratorsRequest,
    output: DescribeVpnConcentratorsResult,
    errors: [],
  } as const);

const describeVpnConnectionsOperation = () =>
  queryOperation({
    name: "DescribeVpnConnections",
    input: DescribeVpnConnectionsRequest,
    output: DescribeVpnConnectionsResult,
    errors: [],
  } as const);

const describeVpnGatewaysOperation = () =>
  queryOperation({
    name: "DescribeVpnGateways",
    input: DescribeVpnGatewaysRequest,
    output: DescribeVpnGatewaysResult,
    errors: [],
  } as const);

const detachClassicLinkVpcOperation = () =>
  queryOperation({
    name: "DetachClassicLinkVpc",
    input: DetachClassicLinkVpcRequest,
    output: DetachClassicLinkVpcResult,
    errors: [],
  } as const);

const detachImageWatermarkOperation = () =>
  queryOperation({
    name: "DetachImageWatermark",
    input: DetachImageWatermarkRequest,
    output: DetachImageWatermarkResult,
    errors: [],
  } as const);

const detachInternetGatewayOperation = () =>
  queryOperation({
    name: "DetachInternetGateway",
    input: DetachInternetGatewayRequest,
    output: Void,
    errors: [],
  } as const);

const detachNetworkInterfaceOperation = () =>
  queryOperation({
    name: "DetachNetworkInterface",
    input: DetachNetworkInterfaceRequest,
    output: Void,
    errors: [],
  } as const);

const detachVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "DetachVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: DetachVerifiedAccessTrustProviderRequest,
    output: DetachVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const detachVolumeOperation = () =>
  queryOperation({
    name: "DetachVolume",
    input: DetachVolumeRequest,
    output: VolumeAttachment1,
    errors: [],
  } as const);

const detachVpnGatewayOperation = () =>
  queryOperation({
    name: "DetachVpnGateway",
    input: DetachVpnGatewayRequest,
    output: Void,
    errors: [],
  } as const);

const disableAddressTransferOperation = () =>
  queryOperation({
    name: "DisableAddressTransfer",
    input: DisableAddressTransferRequest,
    output: DisableAddressTransferResult,
    errors: [],
  } as const);

const disableAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "DisableAllowedImagesSettings",
    input: DisableAllowedImagesSettingsRequest,
    output: DisableAllowedImagesSettingsResult,
    errors: [],
  } as const);

const disableApplicationStatusCheckSuppressionOperation = () =>
  queryOperation({
    name: "DisableApplicationStatusCheckSuppression",
    idempotencyTokens: ["ClientToken"],
    input: DisableApplicationStatusCheckSuppressionRequest,
    output: DisableApplicationStatusCheckSuppressionResult,
    errors: [],
  } as const);

const disableAwsNetworkPerformanceMetricSubscriptionOperation = () =>
  queryOperation({
    name: "DisableAwsNetworkPerformanceMetricSubscription",
    input: DisableAwsNetworkPerformanceMetricSubscriptionRequest,
    output: DisableAwsNetworkPerformanceMetricSubscriptionResult,
    errors: [],
  } as const);

const disableAwsOrganizationsFeatureOperation = () =>
  queryOperation({
    name: "DisableAwsOrganizationsFeature",
    input: DisableAwsOrganizationsFeatureRequest,
    output: DisableAwsOrganizationsFeatureResult,
    errors: [],
  } as const);

const disableAwsOrganizationsManagementOperation = () =>
  queryOperation({
    name: "DisableAwsOrganizationsManagement",
    input: DisableAwsOrganizationsManagementRequest,
    output: DisableAwsOrganizationsManagementResult,
    errors: [],
  } as const);

const disableCapacityManagerOperation = () =>
  queryOperation({
    name: "DisableCapacityManager",
    idempotencyTokens: ["ClientToken"],
    input: DisableCapacityManagerRequest,
    output: DisableCapacityManagerResult,
    errors: [],
  } as const);

const disableEbsEncryptionByDefaultOperation = () =>
  queryOperation({
    name: "DisableEbsEncryptionByDefault",
    input: DisableEbsEncryptionByDefaultRequest,
    output: DisableEbsEncryptionByDefaultResult,
    errors: [],
  } as const);

const disableFastLaunchOperation = () =>
  queryOperation({
    name: "DisableFastLaunch",
    input: DisableFastLaunchRequest,
    output: DisableFastLaunchResult,
    errors: [],
  } as const);

const disableFastSnapshotRestoresOperation = () =>
  queryOperation({
    name: "DisableFastSnapshotRestores",
    input: DisableFastSnapshotRestoresRequest,
    output: DisableFastSnapshotRestoresResult,
    errors: [],
  } as const);

const disableImageOperation = () =>
  queryOperation({
    name: "DisableImage",
    input: DisableImageRequest,
    output: DisableImageResult,
    errors: [],
  } as const);

const disableImageBlockPublicAccessOperation = () =>
  queryOperation({
    name: "DisableImageBlockPublicAccess",
    input: DisableImageBlockPublicAccessRequest,
    output: DisableImageBlockPublicAccessResult,
    errors: [],
  } as const);

const disableImageDeprecationOperation = () =>
  queryOperation({
    name: "DisableImageDeprecation",
    input: DisableImageDeprecationRequest,
    output: DisableImageDeprecationResult,
    errors: [],
  } as const);

const disableImageDeregistrationProtectionOperation = () =>
  queryOperation({
    name: "DisableImageDeregistrationProtection",
    input: DisableImageDeregistrationProtectionRequest,
    output: DisableImageDeregistrationProtectionResult,
    errors: [],
  } as const);

const disableInstanceSqlHaStandbyDetectionsOperation = () =>
  queryOperation({
    name: "DisableInstanceSqlHaStandbyDetections",
    input: DisableInstanceSqlHaStandbyDetectionsRequest,
    output: DisableInstanceSqlHaStandbyDetectionsResult,
    errors: [],
  } as const);

const disableIpamOrganizationAdminAccountOperation = () =>
  queryOperation({
    name: "DisableIpamOrganizationAdminAccount",
    input: DisableIpamOrganizationAdminAccountRequest,
    output: DisableIpamOrganizationAdminAccountResult,
    errors: [],
  } as const);

const disableIpamPolicyOperation = () =>
  queryOperation({
    name: "DisableIpamPolicy",
    input: DisableIpamPolicyRequest,
    output: DisableIpamPolicyResult,
    errors: [],
  } as const);

const disableRouteServerPropagationOperation = () =>
  queryOperation({
    name: "DisableRouteServerPropagation",
    input: DisableRouteServerPropagationRequest,
    output: DisableRouteServerPropagationResult,
    errors: [],
  } as const);

const disableSerialConsoleAccessOperation = () =>
  queryOperation({
    name: "DisableSerialConsoleAccess",
    input: DisableSerialConsoleAccessRequest,
    output: DisableSerialConsoleAccessResult,
    errors: [],
  } as const);

const disableSnapshotBlockPublicAccessOperation = () =>
  queryOperation({
    name: "DisableSnapshotBlockPublicAccess",
    input: DisableSnapshotBlockPublicAccessRequest,
    output: DisableSnapshotBlockPublicAccessResult,
    errors: [],
  } as const);

const disableTransitGatewayRouteTablePropagationOperation = () =>
  queryOperation({
    name: "DisableTransitGatewayRouteTablePropagation",
    input: DisableTransitGatewayRouteTablePropagationRequest,
    output: DisableTransitGatewayRouteTablePropagationResult,
    errors: [],
  } as const);

const disableVgwRoutePropagationOperation = () =>
  queryOperation({
    name: "DisableVgwRoutePropagation",
    input: DisableVgwRoutePropagationRequest,
    output: Void,
    errors: [],
  } as const);

const disableVpcClassicLinkOperation = () =>
  queryOperation({
    name: "DisableVpcClassicLink",
    input: DisableVpcClassicLinkRequest,
    output: DisableVpcClassicLinkResult,
    errors: [],
  } as const);

const disableVpcClassicLinkDnsSupportOperation = () =>
  queryOperation({
    name: "DisableVpcClassicLinkDnsSupport",
    input: DisableVpcClassicLinkDnsSupportRequest,
    output: DisableVpcClassicLinkDnsSupportResult,
    errors: [],
  } as const);

const disassociateAddressOperation = () =>
  queryOperation({
    name: "DisassociateAddress",
    input: DisassociateAddressRequest,
    output: Void,
    errors: [],
  } as const);

const disassociateApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "DisassociateApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: DisassociateApplicationStatusCheckRequest,
    output: DisassociateApplicationStatusCheckResult,
    errors: [],
  } as const);

const disassociateCapacityReservationBillingOwnerOperation = () =>
  queryOperation({
    name: "DisassociateCapacityReservationBillingOwner",
    input: DisassociateCapacityReservationBillingOwnerRequest,
    output: DisassociateCapacityReservationBillingOwnerResult,
    errors: [],
  } as const);

const disassociateClientVpnTargetNetworkOperation = () =>
  queryOperation({
    name: "DisassociateClientVpnTargetNetwork",
    input: DisassociateClientVpnTargetNetworkRequest,
    output: DisassociateClientVpnTargetNetworkResult,
    errors: [],
  } as const);

const disassociateEnclaveCertificateIamRoleOperation = () =>
  queryOperation({
    name: "DisassociateEnclaveCertificateIamRole",
    input: DisassociateEnclaveCertificateIamRoleRequest,
    output: DisassociateEnclaveCertificateIamRoleResult,
    errors: [],
  } as const);

const disassociateIamInstanceProfileOperation = () =>
  queryOperation({
    name: "DisassociateIamInstanceProfile",
    input: DisassociateIamInstanceProfileRequest,
    output: DisassociateIamInstanceProfileResult,
    errors: [],
  } as const);

const disassociateInstanceEventWindowOperation = () =>
  queryOperation({
    name: "DisassociateInstanceEventWindow",
    input: DisassociateInstanceEventWindowRequest,
    output: DisassociateInstanceEventWindowResult,
    errors: [],
  } as const);

const disassociateIpamByoasnOperation = () =>
  queryOperation({
    name: "DisassociateIpamByoasn",
    input: DisassociateIpamByoasnRequest,
    output: DisassociateIpamByoasnResult,
    errors: [],
  } as const);

const disassociateIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "DisassociateIpamResourceDiscovery",
    input: DisassociateIpamResourceDiscoveryRequest,
    output: DisassociateIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const disassociateKmsKeyIdOperation = () =>
  queryOperation({
    name: "DisassociateKmsKeyId",
    input: DisassociateKmsKeyIdRequest,
    output: DisassociateKmsKeyIdResult,
    errors: [],
  } as const);

const disassociateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "DisassociateNatGatewayAddress",
    input: DisassociateNatGatewayAddressRequest,
    output: DisassociateNatGatewayAddressResult,
    errors: [],
  } as const);

const disassociateNetworkingFlexCostAllocationPolicyOperation = () =>
  queryOperation({
    name: "DisassociateNetworkingFlexCostAllocationPolicy",
    input: DisassociateNetworkingFlexCostAllocationPolicyRequest,
    output: DisassociateNetworkingFlexCostAllocationPolicyResult,
    errors: [],
  } as const);

const disassociateRouteServerOperation = () =>
  queryOperation({
    name: "DisassociateRouteServer",
    input: DisassociateRouteServerRequest,
    output: DisassociateRouteServerResult,
    errors: [],
  } as const);

const disassociateRouteTableOperation = () =>
  queryOperation({
    name: "DisassociateRouteTable",
    input: DisassociateRouteTableRequest,
    output: Void,
    errors: [],
  } as const);

const disassociateSecurityGroupVpcOperation = () =>
  queryOperation({
    name: "DisassociateSecurityGroupVpc",
    input: DisassociateSecurityGroupVpcRequest,
    output: DisassociateSecurityGroupVpcResult,
    errors: [],
  } as const);

const disassociateSubnetCidrBlockOperation = () =>
  queryOperation({
    name: "DisassociateSubnetCidrBlock",
    input: DisassociateSubnetCidrBlockRequest,
    output: DisassociateSubnetCidrBlockResult,
    errors: [],
  } as const);

const disassociateTransitGatewayMulticastDomainOperation = () =>
  queryOperation({
    name: "DisassociateTransitGatewayMulticastDomain",
    input: DisassociateTransitGatewayMulticastDomainRequest,
    output: DisassociateTransitGatewayMulticastDomainResult,
    errors: [],
  } as const);

const disassociateTransitGatewayPolicyTableOperation = () =>
  queryOperation({
    name: "DisassociateTransitGatewayPolicyTable",
    input: DisassociateTransitGatewayPolicyTableRequest,
    output: DisassociateTransitGatewayPolicyTableResult,
    errors: [],
  } as const);

const disassociateTransitGatewayRouteTableOperation = () =>
  queryOperation({
    name: "DisassociateTransitGatewayRouteTable",
    input: DisassociateTransitGatewayRouteTableRequest,
    output: DisassociateTransitGatewayRouteTableResult,
    errors: [],
  } as const);

const disassociateTrunkInterfaceOperation = () =>
  queryOperation({
    name: "DisassociateTrunkInterface",
    idempotencyTokens: ["ClientToken"],
    input: DisassociateTrunkInterfaceRequest,
    output: DisassociateTrunkInterfaceResult,
    errors: [],
  } as const);

const disassociateVpcCidrBlockOperation = () =>
  queryOperation({
    name: "DisassociateVpcCidrBlock",
    input: DisassociateVpcCidrBlockRequest,
    output: DisassociateVpcCidrBlockResult,
    errors: [],
  } as const);

const enableAddressTransferOperation = () =>
  queryOperation({
    name: "EnableAddressTransfer",
    input: EnableAddressTransferRequest,
    output: EnableAddressTransferResult,
    errors: [],
  } as const);

const enableAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "EnableAllowedImagesSettings",
    input: EnableAllowedImagesSettingsRequest,
    output: EnableAllowedImagesSettingsResult,
    errors: [],
  } as const);

const enableApplicationStatusCheckSuppressionOperation = () =>
  queryOperation({
    name: "EnableApplicationStatusCheckSuppression",
    idempotencyTokens: ["ClientToken"],
    input: EnableApplicationStatusCheckSuppressionRequest,
    output: EnableApplicationStatusCheckSuppressionResult,
    errors: [],
  } as const);

const enableAwsNetworkPerformanceMetricSubscriptionOperation = () =>
  queryOperation({
    name: "EnableAwsNetworkPerformanceMetricSubscription",
    input: EnableAwsNetworkPerformanceMetricSubscriptionRequest,
    output: EnableAwsNetworkPerformanceMetricSubscriptionResult,
    errors: [],
  } as const);

const enableAwsOrganizationsFeatureOperation = () =>
  queryOperation({
    name: "EnableAwsOrganizationsFeature",
    input: EnableAwsOrganizationsFeatureRequest,
    output: EnableAwsOrganizationsFeatureResult,
    errors: [],
  } as const);

const enableAwsOrganizationsManagementOperation = () =>
  queryOperation({
    name: "EnableAwsOrganizationsManagement",
    input: EnableAwsOrganizationsManagementRequest,
    output: EnableAwsOrganizationsManagementResult,
    errors: [],
  } as const);

const enableCapacityManagerOperation = () =>
  queryOperation({
    name: "EnableCapacityManager",
    idempotencyTokens: ["ClientToken"],
    input: EnableCapacityManagerRequest,
    output: EnableCapacityManagerResult,
    errors: [],
  } as const);

const enableEbsEncryptionByDefaultOperation = () =>
  queryOperation({
    name: "EnableEbsEncryptionByDefault",
    input: EnableEbsEncryptionByDefaultRequest,
    output: EnableEbsEncryptionByDefaultResult,
    errors: [],
  } as const);

const enableFastLaunchOperation = () =>
  queryOperation({
    name: "EnableFastLaunch",
    input: EnableFastLaunchRequest,
    output: EnableFastLaunchResult,
    errors: [],
  } as const);

const enableFastSnapshotRestoresOperation = () =>
  queryOperation({
    name: "EnableFastSnapshotRestores",
    input: EnableFastSnapshotRestoresRequest,
    output: EnableFastSnapshotRestoresResult,
    errors: [],
  } as const);

const enableImageOperation = () =>
  queryOperation({
    name: "EnableImage",
    input: EnableImageRequest,
    output: EnableImageResult,
    errors: [],
  } as const);

const enableImageBlockPublicAccessOperation = () =>
  queryOperation({
    name: "EnableImageBlockPublicAccess",
    input: EnableImageBlockPublicAccessRequest,
    output: EnableImageBlockPublicAccessResult,
    errors: [],
  } as const);

const enableImageDeprecationOperation = () =>
  queryOperation({
    name: "EnableImageDeprecation",
    input: EnableImageDeprecationRequest,
    output: EnableImageDeprecationResult,
    errors: [],
  } as const);

const enableImageDeregistrationProtectionOperation = () =>
  queryOperation({
    name: "EnableImageDeregistrationProtection",
    input: EnableImageDeregistrationProtectionRequest,
    output: EnableImageDeregistrationProtectionResult,
    errors: [],
  } as const);

const enableInstanceSqlHaStandbyDetectionsOperation = () =>
  queryOperation({
    name: "EnableInstanceSqlHaStandbyDetections",
    input: EnableInstanceSqlHaStandbyDetectionsRequest,
    output: EnableInstanceSqlHaStandbyDetectionsResult,
    errors: [],
  } as const);

const enableIpamInternetRegistryAssociationOperation = () =>
  queryOperation({
    name: "EnableIpamInternetRegistryAssociation",
    idempotencyTokens: ["ClientToken"],
    input: EnableIpamInternetRegistryAssociationRequest,
    output: EnableIpamInternetRegistryAssociationResult,
    errors: [],
  } as const);

const enableIpamOrganizationAdminAccountOperation = () =>
  queryOperation({
    name: "EnableIpamOrganizationAdminAccount",
    input: EnableIpamOrganizationAdminAccountRequest,
    output: EnableIpamOrganizationAdminAccountResult,
    errors: [],
  } as const);

const enableIpamPolicyOperation = () =>
  queryOperation({
    name: "EnableIpamPolicy",
    input: EnableIpamPolicyRequest,
    output: EnableIpamPolicyResult,
    errors: [],
  } as const);

const enableReachabilityAnalyzerOrganizationSharingOperation = () =>
  queryOperation({
    name: "EnableReachabilityAnalyzerOrganizationSharing",
    input: EnableReachabilityAnalyzerOrganizationSharingRequest,
    output: EnableReachabilityAnalyzerOrganizationSharingResult,
    errors: [],
  } as const);

const enableRouteServerPropagationOperation = () =>
  queryOperation({
    name: "EnableRouteServerPropagation",
    input: EnableRouteServerPropagationRequest,
    output: EnableRouteServerPropagationResult,
    errors: [],
  } as const);

const enableSerialConsoleAccessOperation = () =>
  queryOperation({
    name: "EnableSerialConsoleAccess",
    input: EnableSerialConsoleAccessRequest,
    output: EnableSerialConsoleAccessResult,
    errors: [],
  } as const);

const enableSnapshotBlockPublicAccessOperation = () =>
  queryOperation({
    name: "EnableSnapshotBlockPublicAccess",
    input: EnableSnapshotBlockPublicAccessRequest,
    output: EnableSnapshotBlockPublicAccessResult,
    errors: [],
  } as const);

const enableTransitGatewayRouteTablePropagationOperation = () =>
  queryOperation({
    name: "EnableTransitGatewayRouteTablePropagation",
    input: EnableTransitGatewayRouteTablePropagationRequest,
    output: EnableTransitGatewayRouteTablePropagationResult,
    errors: [],
  } as const);

const enableVgwRoutePropagationOperation = () =>
  queryOperation({
    name: "EnableVgwRoutePropagation",
    input: EnableVgwRoutePropagationRequest,
    output: Void,
    errors: [],
  } as const);

const enableVolumeIOOperation = () =>
  queryOperation({
    name: "EnableVolumeIO",
    input: EnableVolumeIORequest,
    output: Void,
    errors: [],
  } as const);

const enableVpcClassicLinkOperation = () =>
  queryOperation({
    name: "EnableVpcClassicLink",
    input: EnableVpcClassicLinkRequest,
    output: EnableVpcClassicLinkResult,
    errors: [],
  } as const);

const enableVpcClassicLinkDnsSupportOperation = () =>
  queryOperation({
    name: "EnableVpcClassicLinkDnsSupport",
    input: EnableVpcClassicLinkDnsSupportRequest,
    output: EnableVpcClassicLinkDnsSupportResult,
    errors: [],
  } as const);

const exportClientVpnClientCertificateRevocationListOperation = () =>
  queryOperation({
    name: "ExportClientVpnClientCertificateRevocationList",
    input: ExportClientVpnClientCertificateRevocationListRequest,
    output: ExportClientVpnClientCertificateRevocationListResult,
    errors: [],
  } as const);

const exportClientVpnClientConfigurationOperation = () =>
  queryOperation({
    name: "ExportClientVpnClientConfiguration",
    input: ExportClientVpnClientConfigurationRequest,
    output: ExportClientVpnClientConfigurationResult,
    errors: [],
  } as const);

const exportImageOperation = () =>
  queryOperation({
    name: "ExportImage",
    idempotencyTokens: ["ClientToken"],
    input: ExportImageRequest,
    output: ExportImageResult,
    errors: [],
  } as const);

const exportTransitGatewayRoutesOperation = () =>
  queryOperation({
    name: "ExportTransitGatewayRoutes",
    input: ExportTransitGatewayRoutesRequest,
    output: ExportTransitGatewayRoutesResult,
    errors: [],
  } as const);

const exportVerifiedAccessInstanceClientConfigurationOperation = () =>
  queryOperation({
    name: "ExportVerifiedAccessInstanceClientConfiguration",
    input: ExportVerifiedAccessInstanceClientConfigurationRequest,
    output: ExportVerifiedAccessInstanceClientConfigurationResult,
    errors: [],
  } as const);

const failoverVolumesOperation = () =>
  queryOperation({
    name: "FailoverVolumes",
    input: FailoverVolumesRequest,
    output: FailoverVolumesResult,
    errors: [],
  } as const);

const getActiveVpnTunnelStatusOperation = () =>
  queryOperation({
    name: "GetActiveVpnTunnelStatus",
    input: GetActiveVpnTunnelStatusRequest,
    output: GetActiveVpnTunnelStatusResult,
    errors: [],
  } as const);

const getAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "GetAllowedImagesSettings",
    input: GetAllowedImagesSettingsRequest,
    output: GetAllowedImagesSettingsResult,
    errors: [],
  } as const);

const getAssociatedEnclaveCertificateIamRolesOperation = () =>
  queryOperation({
    name: "GetAssociatedEnclaveCertificateIamRoles",
    input: GetAssociatedEnclaveCertificateIamRolesRequest,
    output: GetAssociatedEnclaveCertificateIamRolesResult,
    errors: [],
  } as const);

const getAssociatedIpv6PoolCidrsOperation = () =>
  queryOperation({
    name: "GetAssociatedIpv6PoolCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetAssociatedIpv6PoolCidrsRequest,
    output: GetAssociatedIpv6PoolCidrsResult,
    errors: [],
  } as const);

const getAwsNetworkPerformanceDataOperation = () =>
  queryOperation({
    name: "GetAwsNetworkPerformanceData",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetAwsNetworkPerformanceDataRequest,
    output: GetAwsNetworkPerformanceDataResult,
    errors: [],
  } as const);

const getAwsOrganizationsFeatureStateOperation = () =>
  queryOperation({
    name: "GetAwsOrganizationsFeatureState",
    input: GetAwsOrganizationsFeatureStateRequest,
    output: GetAwsOrganizationsFeatureStateResult,
    errors: [],
  } as const);

const getCapacityManagerAttributesOperation = () =>
  queryOperation({
    name: "GetCapacityManagerAttributes",
    input: GetCapacityManagerAttributesRequest,
    output: GetCapacityManagerAttributesResult,
    errors: [],
  } as const);

const getCapacityManagerMetricDataOperation = () =>
  queryOperation({
    name: "GetCapacityManagerMetricData",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetCapacityManagerMetricDataRequest,
    output: GetCapacityManagerMetricDataResult,
    errors: [],
  } as const);

const getCapacityManagerMetricDimensionsOperation = () =>
  queryOperation({
    name: "GetCapacityManagerMetricDimensions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetCapacityManagerMetricDimensionsRequest,
    output: GetCapacityManagerMetricDimensionsResult,
    errors: [],
  } as const);

const getCapacityManagerMonitoredTagKeysOperation = () =>
  queryOperation({
    name: "GetCapacityManagerMonitoredTagKeys",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetCapacityManagerMonitoredTagKeysRequest,
    output: GetCapacityManagerMonitoredTagKeysResult,
    errors: [],
  } as const);

const getCapacityManagerSupportabilityScoresOperation = () =>
  queryOperation({
    name: "GetCapacityManagerSupportabilityScores",
    input: GetCapacityManagerSupportabilityScoresRequest,
    output: GetCapacityManagerSupportabilityScoresResult,
    errors: [],
  } as const);

const getCapacityReservationUsageOperation = () =>
  queryOperation({
    name: "GetCapacityReservationUsage",
    input: GetCapacityReservationUsageRequest,
    output: GetCapacityReservationUsageResult,
    errors: [],
  } as const);

const getClientVpnEndpointAuthorizationPolicyOperation = () =>
  queryOperation({
    name: "GetClientVpnEndpointAuthorizationPolicy",
    input: GetClientVpnEndpointAuthorizationPolicyRequest,
    output: GetClientVpnEndpointAuthorizationPolicyResult,
    errors: [],
  } as const);

const getCoipPoolUsageOperation = () =>
  queryOperation({
    name: "GetCoipPoolUsage",
    input: GetCoipPoolUsageRequest,
    output: GetCoipPoolUsageResult,
    errors: [],
  } as const);

const getConsoleOutputOperation = () =>
  queryOperation({
    name: "GetConsoleOutput",
    input: GetConsoleOutputRequest,
    output: GetConsoleOutputResult,
    errors: [],
  } as const);

const getConsoleScreenshotOperation = () =>
  queryOperation({
    name: "GetConsoleScreenshot",
    input: GetConsoleScreenshotRequest,
    output: GetConsoleScreenshotResult,
    errors: [],
  } as const);

const getDeclarativePoliciesReportSummaryOperation = () =>
  queryOperation({
    name: "GetDeclarativePoliciesReportSummary",
    input: GetDeclarativePoliciesReportSummaryRequest,
    output: GetDeclarativePoliciesReportSummaryResult,
    errors: [],
  } as const);

const getDefaultCreditSpecificationOperation = () =>
  queryOperation({
    name: "GetDefaultCreditSpecification",
    input: GetDefaultCreditSpecificationRequest,
    output: GetDefaultCreditSpecificationResult,
    errors: [],
  } as const);

const getEbsDefaultKmsKeyIdOperation = () =>
  queryOperation({
    name: "GetEbsDefaultKmsKeyId",
    input: GetEbsDefaultKmsKeyIdRequest,
    output: GetEbsDefaultKmsKeyIdResult,
    errors: [],
  } as const);

const getEbsEncryptionByDefaultOperation = () =>
  queryOperation({
    name: "GetEbsEncryptionByDefault",
    input: GetEbsEncryptionByDefaultRequest,
    output: GetEbsEncryptionByDefaultResult,
    errors: [],
  } as const);

const getEnabledIpamPolicyOperation = () =>
  queryOperation({
    name: "GetEnabledIpamPolicy",
    input: GetEnabledIpamPolicyRequest,
    output: GetEnabledIpamPolicyResult,
    errors: [],
  } as const);

const getFlowLogsIntegrationTemplateOperation = () =>
  queryOperation({
    name: "GetFlowLogsIntegrationTemplate",
    input: GetFlowLogsIntegrationTemplateRequest,
    output: GetFlowLogsIntegrationTemplateResult,
    errors: [],
  } as const);

const getGroupsForCapacityReservationOperation = () =>
  queryOperation({
    name: "GetGroupsForCapacityReservation",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetGroupsForCapacityReservationRequest,
    output: GetGroupsForCapacityReservationResult,
    errors: [],
  } as const);

const getHostReservationPurchasePreviewOperation = () =>
  queryOperation({
    name: "GetHostReservationPurchasePreview",
    input: GetHostReservationPurchasePreviewRequest,
    output: GetHostReservationPurchasePreviewResult,
    errors: [],
  } as const);

const getImageAncestryOperation = () =>
  queryOperation({
    name: "GetImageAncestry",
    input: GetImageAncestryRequest,
    output: GetImageAncestryResult,
    errors: [],
  } as const);

const getImageBlockPublicAccessStateOperation = () =>
  queryOperation({
    name: "GetImageBlockPublicAccessState",
    input: GetImageBlockPublicAccessStateRequest,
    output: GetImageBlockPublicAccessStateResult,
    errors: [],
  } as const);

const getImageFindingsOperation = () =>
  queryOperation({
    name: "GetImageFindings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetImageFindingsRequest,
    output: GetImageFindingsResult,
    errors: [],
  } as const);

const getInstanceMetadataDefaultsOperation = () =>
  queryOperation({
    name: "GetInstanceMetadataDefaults",
    input: GetInstanceMetadataDefaultsRequest,
    output: GetInstanceMetadataDefaultsResult,
    errors: [],
  } as const);

const getInstanceTpmEkPubOperation = () =>
  queryOperation({
    name: "GetInstanceTpmEkPub",
    input: GetInstanceTpmEkPubRequest,
    output: GetInstanceTpmEkPubResult,
    errors: [],
  } as const);

const getInstanceTypesFromInstanceRequirementsOperation = () =>
  queryOperation({
    name: "GetInstanceTypesFromInstanceRequirements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetInstanceTypesFromInstanceRequirementsRequest,
    output: GetInstanceTypesFromInstanceRequirementsResult,
    errors: [],
  } as const);

const getInstanceUefiDataOperation = () =>
  queryOperation({
    name: "GetInstanceUefiData",
    input: GetInstanceUefiDataRequest,
    output: GetInstanceUefiDataResult,
    errors: [],
  } as const);

const getIpamAddressHistoryOperation = () =>
  queryOperation({
    name: "GetIpamAddressHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamAddressHistoryRequest,
    output: GetIpamAddressHistoryResult,
    errors: [],
  } as const);

const getIpamDiscoveredAccountsOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredAccounts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamDiscoveredAccountsRequest,
    output: GetIpamDiscoveredAccountsResult,
    errors: [],
  } as const);

const getIpamDiscoveredPublicAddressesOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredPublicAddresses",
    input: GetIpamDiscoveredPublicAddressesRequest,
    output: GetIpamDiscoveredPublicAddressesResult,
    errors: [],
  } as const);

const getIpamDiscoveredResourceCidrsOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredResourceCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamDiscoveredResourceCidrsRequest,
    output: GetIpamDiscoveredResourceCidrsResult,
    errors: [],
  } as const);

const getIpamDiscoveredRoutesOperation = () =>
  queryOperation({
    name: "GetIpamDiscoveredRoutes",
    input: GetIpamDiscoveredRoutesRequest,
    output: GetIpamDiscoveredRoutesResult,
    errors: [],
  } as const);

const getIpamInternetRegistryAssociationAsnsOperation = () =>
  queryOperation({
    name: "GetIpamInternetRegistryAssociationAsns",
    input: GetIpamInternetRegistryAssociationAsnsRequest,
    output: GetIpamInternetRegistryAssociationAsnsResult,
    errors: [],
  } as const);

const getIpamInternetRegistryAssociationCidrsOperation = () =>
  queryOperation({
    name: "GetIpamInternetRegistryAssociationCidrs",
    input: GetIpamInternetRegistryAssociationCidrsRequest,
    output: GetIpamInternetRegistryAssociationCidrsResult,
    errors: [],
  } as const);

const getIpamPolicyAllocationRulesOperation = () =>
  queryOperation({
    name: "GetIpamPolicyAllocationRules",
    input: GetIpamPolicyAllocationRulesRequest,
    output: GetIpamPolicyAllocationRulesResult,
    errors: [],
  } as const);

const getIpamPolicyOrganizationTargetsOperation = () =>
  queryOperation({
    name: "GetIpamPolicyOrganizationTargets",
    input: GetIpamPolicyOrganizationTargetsRequest,
    output: GetIpamPolicyOrganizationTargetsResult,
    errors: [],
  } as const);

const getIpamPoolAllocationsOperation = () =>
  queryOperation({
    name: "GetIpamPoolAllocations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamPoolAllocationsRequest,
    output: GetIpamPoolAllocationsResult,
    errors: [],
  } as const);

const getIpamPoolCidrsOperation = () =>
  queryOperation({
    name: "GetIpamPoolCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamPoolCidrsRequest,
    output: GetIpamPoolCidrsResult,
    errors: [],
  } as const);

const getIpamPrefixListResolverRulesOperation = () =>
  queryOperation({
    name: "GetIpamPrefixListResolverRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamPrefixListResolverRulesRequest,
    output: GetIpamPrefixListResolverRulesResult,
    errors: [],
  } as const);

const getIpamPrefixListResolverVersionEntriesOperation = () =>
  queryOperation({
    name: "GetIpamPrefixListResolverVersionEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamPrefixListResolverVersionEntriesRequest,
    output: GetIpamPrefixListResolverVersionEntriesResult,
    errors: [],
  } as const);

const getIpamPrefixListResolverVersionsOperation = () =>
  queryOperation({
    name: "GetIpamPrefixListResolverVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamPrefixListResolverVersionsRequest,
    output: GetIpamPrefixListResolverVersionsResult,
    errors: [],
  } as const);

const getIpamResourceCidrsOperation = () =>
  queryOperation({
    name: "GetIpamResourceCidrs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetIpamResourceCidrsRequest,
    output: GetIpamResourceCidrsResult,
    errors: [],
  } as const);

const getIpamRouteOriginAuthorizationsOperation = () =>
  queryOperation({
    name: "GetIpamRouteOriginAuthorizations",
    input: GetIpamRouteOriginAuthorizationsRequest,
    output: GetIpamRouteOriginAuthorizationsResult,
    errors: [],
  } as const);

const getIpamRouteProtectionFindingsOperation = () =>
  queryOperation({
    name: "GetIpamRouteProtectionFindings",
    input: GetIpamRouteProtectionFindingsRequest,
    output: GetIpamRouteProtectionFindingsResult,
    errors: [],
  } as const);

const getIpamRoutingPolicyRegistrationDeltasOperation = () =>
  queryOperation({
    name: "GetIpamRoutingPolicyRegistrationDeltas",
    input: GetIpamRoutingPolicyRegistrationDeltasRequest,
    output: GetIpamRoutingPolicyRegistrationDeltasResult,
    errors: [],
  } as const);

const getIpamRoutingPolicyRegistrationsOperation = () =>
  queryOperation({
    name: "GetIpamRoutingPolicyRegistrations",
    input: GetIpamRoutingPolicyRegistrationsRequest,
    output: GetIpamRoutingPolicyRegistrationsResult,
    errors: [],
  } as const);

const getLaunchTemplateDataOperation = () =>
  queryOperation({
    name: "GetLaunchTemplateData",
    input: GetLaunchTemplateDataRequest,
    output: GetLaunchTemplateDataResult,
    errors: [],
  } as const);

const getManagedPrefixListAssociationsOperation = () =>
  queryOperation({
    name: "GetManagedPrefixListAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetManagedPrefixListAssociationsRequest,
    output: GetManagedPrefixListAssociationsResult,
    errors: [],
  } as const);

const getManagedPrefixListEntriesOperation = () =>
  queryOperation({
    name: "GetManagedPrefixListEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetManagedPrefixListEntriesRequest,
    output: GetManagedPrefixListEntriesResult,
    errors: [],
  } as const);

const getManagedResourceVisibilityOperation = () =>
  queryOperation({
    name: "GetManagedResourceVisibility",
    input: GetManagedResourceVisibilityRequest,
    output: GetManagedResourceVisibilityResult,
    errors: [],
  } as const);

const getNetworkInsightsAccessScopeAnalysisFindingsOperation = () =>
  queryOperation({
    name: "GetNetworkInsightsAccessScopeAnalysisFindings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetNetworkInsightsAccessScopeAnalysisFindingsRequest,
    output: GetNetworkInsightsAccessScopeAnalysisFindingsResult,
    errors: [],
  } as const);

const getNetworkInsightsAccessScopeContentOperation = () =>
  queryOperation({
    name: "GetNetworkInsightsAccessScopeContent",
    input: GetNetworkInsightsAccessScopeContentRequest,
    output: GetNetworkInsightsAccessScopeContentResult,
    errors: [],
  } as const);

const getNetworkingFlexCostAllocationPolicyVersionsOperation = () =>
  queryOperation({
    name: "GetNetworkingFlexCostAllocationPolicyVersions",
    input: GetNetworkingFlexCostAllocationPolicyVersionsRequest,
    output: GetNetworkingFlexCostAllocationPolicyVersionsResult,
    errors: [],
  } as const);

const getPasswordDataOperation = () =>
  queryOperation({
    name: "GetPasswordData",
    input: GetPasswordDataRequest,
    output: GetPasswordDataResult,
    errors: [],
  } as const);

const getReservedInstancesExchangeQuoteOperation = () =>
  queryOperation({
    name: "GetReservedInstancesExchangeQuote",
    input: GetReservedInstancesExchangeQuoteRequest,
    output: GetReservedInstancesExchangeQuoteResult,
    errors: [],
  } as const);

const getRouteServerAssociationsOperation = () =>
  queryOperation({
    name: "GetRouteServerAssociations",
    input: GetRouteServerAssociationsRequest,
    output: GetRouteServerAssociationsResult,
    errors: [],
  } as const);

const getRouteServerPropagationsOperation = () =>
  queryOperation({
    name: "GetRouteServerPropagations",
    input: GetRouteServerPropagationsRequest,
    output: GetRouteServerPropagationsResult,
    errors: [],
  } as const);

const getRouteServerRoutingDatabaseOperation = () =>
  queryOperation({
    name: "GetRouteServerRoutingDatabase",
    input: GetRouteServerRoutingDatabaseRequest,
    output: GetRouteServerRoutingDatabaseResult,
    errors: [],
  } as const);

const getSecurityGroupsForVpcOperation = () =>
  queryOperation({
    name: "GetSecurityGroupsForVpc",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetSecurityGroupsForVpcRequest,
    output: GetSecurityGroupsForVpcResult,
    errors: [],
  } as const);

const getSerialConsoleAccessStatusOperation = () =>
  queryOperation({
    name: "GetSerialConsoleAccessStatus",
    input: GetSerialConsoleAccessStatusRequest,
    output: GetSerialConsoleAccessStatusResult,
    errors: [],
  } as const);

const getSnapshotBlockPublicAccessStateOperation = () =>
  queryOperation({
    name: "GetSnapshotBlockPublicAccessState",
    input: GetSnapshotBlockPublicAccessStateRequest,
    output: GetSnapshotBlockPublicAccessStateResult,
    errors: [],
  } as const);

const getSpotPlacementScoresOperation = () =>
  queryOperation({
    name: "GetSpotPlacementScores",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetSpotPlacementScoresRequest,
    output: GetSpotPlacementScoresResult,
    errors: [],
  } as const);

const getSubnetCidrReservationsOperation = () =>
  queryOperation({
    name: "GetSubnetCidrReservations",
    input: GetSubnetCidrReservationsRequest,
    output: GetSubnetCidrReservationsResult,
    errors: [],
  } as const);

const getTransitGatewayAttachmentNatConfigurationOperation = () =>
  queryOperation({
    name: "GetTransitGatewayAttachmentNatConfiguration",
    input: GetTransitGatewayAttachmentNatConfigurationRequest,
    output: GetTransitGatewayAttachmentNatConfigurationResult,
    errors: [],
  } as const);

const getTransitGatewayAttachmentPropagationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayAttachmentPropagations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayAttachmentPropagationsRequest,
    output: GetTransitGatewayAttachmentPropagationsResult,
    errors: [],
  } as const);

const getTransitGatewayMeteringPolicyEntriesOperation = () =>
  queryOperation({
    name: "GetTransitGatewayMeteringPolicyEntries",
    input: GetTransitGatewayMeteringPolicyEntriesRequest,
    output: GetTransitGatewayMeteringPolicyEntriesResult,
    errors: [],
  } as const);

const getTransitGatewayMulticastDomainAssociationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayMulticastDomainAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayMulticastDomainAssociationsRequest,
    output: GetTransitGatewayMulticastDomainAssociationsResult,
    errors: [],
  } as const);

const getTransitGatewayPolicyTableAssociationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayPolicyTableAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayPolicyTableAssociationsRequest,
    output: GetTransitGatewayPolicyTableAssociationsResult,
    errors: [],
  } as const);

const getTransitGatewayPolicyTableEntriesOperation = () =>
  queryOperation({
    name: "GetTransitGatewayPolicyTableEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayPolicyTableEntriesRequest,
    output: GetTransitGatewayPolicyTableEntriesResult,
    errors: [],
  } as const);

const getTransitGatewayPrefixListReferencesOperation = () =>
  queryOperation({
    name: "GetTransitGatewayPrefixListReferences",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayPrefixListReferencesRequest,
    output: GetTransitGatewayPrefixListReferencesResult,
    errors: [],
  } as const);

const getTransitGatewayRouteTableAssociationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayRouteTableAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayRouteTableAssociationsRequest,
    output: GetTransitGatewayRouteTableAssociationsResult,
    errors: [],
  } as const);

const getTransitGatewayRouteTablePropagationsOperation = () =>
  queryOperation({
    name: "GetTransitGatewayRouteTablePropagations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetTransitGatewayRouteTablePropagationsRequest,
    output: GetTransitGatewayRouteTablePropagationsResult,
    errors: [],
  } as const);

const getVerifiedAccessEndpointPolicyOperation = () =>
  queryOperation({
    name: "GetVerifiedAccessEndpointPolicy",
    input: GetVerifiedAccessEndpointPolicyRequest,
    output: GetVerifiedAccessEndpointPolicyResult,
    errors: [],
  } as const);

const getVerifiedAccessEndpointTargetsOperation = () =>
  queryOperation({
    name: "GetVerifiedAccessEndpointTargets",
    input: GetVerifiedAccessEndpointTargetsRequest,
    output: GetVerifiedAccessEndpointTargetsResult,
    errors: [],
  } as const);

const getVerifiedAccessGroupPolicyOperation = () =>
  queryOperation({
    name: "GetVerifiedAccessGroupPolicy",
    input: GetVerifiedAccessGroupPolicyRequest,
    output: GetVerifiedAccessGroupPolicyResult,
    errors: [],
  } as const);

const getVpcResourcesBlockingEncryptionEnforcementOperation = () =>
  queryOperation({
    name: "GetVpcResourcesBlockingEncryptionEnforcement",
    input: GetVpcResourcesBlockingEncryptionEnforcementRequest,
    output: GetVpcResourcesBlockingEncryptionEnforcementResult,
    errors: [],
  } as const);

const getVpnConnectionDeviceSampleConfigurationOperation = () =>
  queryOperation({
    name: "GetVpnConnectionDeviceSampleConfiguration",
    input: GetVpnConnectionDeviceSampleConfigurationRequest,
    output: GetVpnConnectionDeviceSampleConfigurationResult,
    errors: [],
  } as const);

const getVpnConnectionDeviceTypesOperation = () =>
  queryOperation({
    name: "GetVpnConnectionDeviceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: GetVpnConnectionDeviceTypesRequest,
    output: GetVpnConnectionDeviceTypesResult,
    errors: [],
  } as const);

const getVpnTunnelReplacementStatusOperation = () =>
  queryOperation({
    name: "GetVpnTunnelReplacementStatus",
    input: GetVpnTunnelReplacementStatusRequest,
    output: GetVpnTunnelReplacementStatusResult,
    errors: [],
  } as const);

const importClientVpnClientCertificateRevocationListOperation = () =>
  queryOperation({
    name: "ImportClientVpnClientCertificateRevocationList",
    input: ImportClientVpnClientCertificateRevocationListRequest,
    output: ImportClientVpnClientCertificateRevocationListResult,
    errors: [],
  } as const);

const importImageOperation = () =>
  queryOperation({
    name: "ImportImage",
    input: ImportImageRequest,
    output: ImportImageResult,
    errors: [],
  } as const);

const importInstanceOperation = () =>
  queryOperation({
    name: "ImportInstance",
    input: ImportInstanceRequest,
    output: ImportInstanceResult,
    errors: [],
  } as const);

const importKeyPairOperation = () =>
  queryOperation({
    name: "ImportKeyPair",
    input: ImportKeyPairRequest,
    output: ImportKeyPairResult,
    errors: [],
  } as const);

const importSnapshotOperation = () =>
  queryOperation({
    name: "ImportSnapshot",
    input: ImportSnapshotRequest,
    output: ImportSnapshotResult,
    errors: [],
  } as const);

const importVolumeOperation = () =>
  queryOperation({
    name: "ImportVolume",
    input: ImportVolumeRequest,
    output: ImportVolumeResult,
    errors: [],
  } as const);

const listImagesInRecycleBinOperation = () =>
  queryOperation({
    name: "ListImagesInRecycleBin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListImagesInRecycleBinRequest,
    output: ListImagesInRecycleBinResult,
    errors: [],
  } as const);

const listSnapshotsInRecycleBinOperation = () =>
  queryOperation({
    name: "ListSnapshotsInRecycleBin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListSnapshotsInRecycleBinRequest,
    output: ListSnapshotsInRecycleBinResult,
    errors: [],
  } as const);

const listVolumesInRecycleBinOperation = () =>
  queryOperation({
    name: "ListVolumesInRecycleBin",
    input: ListVolumesInRecycleBinRequest,
    output: ListVolumesInRecycleBinResult,
    errors: [],
  } as const);

const lockSnapshotOperation = () =>
  queryOperation({
    name: "LockSnapshot",
    input: LockSnapshotRequest,
    output: LockSnapshotResult,
    errors: [],
  } as const);

const modifyAccountVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "ModifyAccountVpcEncryptionControl",
    input: ModifyAccountVpcEncryptionControlRequest,
    output: ModifyAccountVpcEncryptionControlResult,
    errors: [],
  } as const);

const modifyAddressAttributeOperation = () =>
  queryOperation({
    name: "ModifyAddressAttribute",
    input: ModifyAddressAttributeRequest,
    output: ModifyAddressAttributeResult,
    errors: [],
  } as const);

const modifyApplicationStatusCheckOperation = () =>
  queryOperation({
    name: "ModifyApplicationStatusCheck",
    idempotencyTokens: ["ClientToken"],
    input: ModifyApplicationStatusCheckRequest,
    output: ModifyApplicationStatusCheckResult,
    errors: [],
  } as const);

const modifyAvailabilityZoneGroupOperation = () =>
  queryOperation({
    name: "ModifyAvailabilityZoneGroup",
    input: ModifyAvailabilityZoneGroupRequest,
    output: ModifyAvailabilityZoneGroupResult,
    errors: [],
  } as const);

const modifyCapacityReservationOperation = () =>
  queryOperation({
    name: "ModifyCapacityReservation",
    input: ModifyCapacityReservationRequest,
    output: ModifyCapacityReservationResult,
    errors: [],
  } as const);

const modifyCapacityReservationFleetOperation = () =>
  queryOperation({
    name: "ModifyCapacityReservationFleet",
    input: ModifyCapacityReservationFleetRequest,
    output: ModifyCapacityReservationFleetResult,
    errors: [],
  } as const);

const modifyClientVpnEndpointOperation = () =>
  queryOperation({
    name: "ModifyClientVpnEndpoint",
    input: ModifyClientVpnEndpointRequest,
    output: ModifyClientVpnEndpointResult,
    errors: [],
  } as const);

const modifyClientVpnEndpointAuthorizationPolicyOperation = () =>
  queryOperation({
    name: "ModifyClientVpnEndpointAuthorizationPolicy",
    idempotencyTokens: ["ClientToken"],
    input: ModifyClientVpnEndpointAuthorizationPolicyRequest,
    output: ModifyClientVpnEndpointAuthorizationPolicyResult,
    errors: [],
  } as const);

const modifyDefaultCreditSpecificationOperation = () =>
  queryOperation({
    name: "ModifyDefaultCreditSpecification",
    input: ModifyDefaultCreditSpecificationRequest,
    output: ModifyDefaultCreditSpecificationResult,
    errors: [],
  } as const);

const modifyEbsDefaultKmsKeyIdOperation = () =>
  queryOperation({
    name: "ModifyEbsDefaultKmsKeyId",
    input: ModifyEbsDefaultKmsKeyIdRequest,
    output: ModifyEbsDefaultKmsKeyIdResult,
    errors: [],
  } as const);

const modifyFleetOperation = () =>
  queryOperation({
    name: "ModifyFleet",
    input: ModifyFleetRequest,
    output: ModifyFleetResult,
    errors: [],
  } as const);

const modifyFpgaImageAttributeOperation = () =>
  queryOperation({
    name: "ModifyFpgaImageAttribute",
    input: ModifyFpgaImageAttributeRequest,
    output: ModifyFpgaImageAttributeResult,
    errors: [],
  } as const);

const modifyHostsOperation = () =>
  queryOperation({
    name: "ModifyHosts",
    input: ModifyHostsRequest,
    output: ModifyHostsResult,
    errors: [],
  } as const);

const modifyIdFormatOperation = () =>
  queryOperation({
    name: "ModifyIdFormat",
    input: ModifyIdFormatRequest,
    output: Void,
    errors: [],
  } as const);

const modifyIdentityIdFormatOperation = () =>
  queryOperation({
    name: "ModifyIdentityIdFormat",
    input: ModifyIdentityIdFormatRequest,
    output: Void,
    errors: [],
  } as const);

const modifyImageAttributeOperation = () =>
  queryOperation({
    name: "ModifyImageAttribute",
    input: ModifyImageAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifyInstanceAttributeOperation = () =>
  queryOperation({
    name: "ModifyInstanceAttribute",
    input: ModifyInstanceAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifyInstanceCapacityReservationAttributesOperation = () =>
  queryOperation({
    name: "ModifyInstanceCapacityReservationAttributes",
    input: ModifyInstanceCapacityReservationAttributesRequest,
    output: ModifyInstanceCapacityReservationAttributesResult,
    errors: [],
  } as const);

const modifyInstanceConnectEndpointOperation = () =>
  queryOperation({
    name: "ModifyInstanceConnectEndpoint",
    input: ModifyInstanceConnectEndpointRequest,
    output: ModifyInstanceConnectEndpointResult,
    errors: [],
  } as const);

const modifyInstanceCpuOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceCpuOptions",
    input: ModifyInstanceCpuOptionsRequest,
    output: ModifyInstanceCpuOptionsResult,
    errors: [],
  } as const);

const modifyInstanceCreditSpecificationOperation = () =>
  queryOperation({
    name: "ModifyInstanceCreditSpecification",
    input: ModifyInstanceCreditSpecificationRequest,
    output: ModifyInstanceCreditSpecificationResult,
    errors: [],
  } as const);

const modifyInstanceEventStartTimeOperation = () =>
  queryOperation({
    name: "ModifyInstanceEventStartTime",
    input: ModifyInstanceEventStartTimeRequest,
    output: ModifyInstanceEventStartTimeResult,
    errors: [],
  } as const);

const modifyInstanceEventWindowOperation = () =>
  queryOperation({
    name: "ModifyInstanceEventWindow",
    input: ModifyInstanceEventWindowRequest,
    output: ModifyInstanceEventWindowResult,
    errors: [],
  } as const);

const modifyInstanceMaintenanceOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceMaintenanceOptions",
    input: ModifyInstanceMaintenanceOptionsRequest,
    output: ModifyInstanceMaintenanceOptionsResult,
    errors: [],
  } as const);

const modifyInstanceMetadataDefaultsOperation = () =>
  queryOperation({
    name: "ModifyInstanceMetadataDefaults",
    input: ModifyInstanceMetadataDefaultsRequest,
    output: ModifyInstanceMetadataDefaultsResult,
    errors: [],
  } as const);

const modifyInstanceMetadataOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceMetadataOptions",
    input: ModifyInstanceMetadataOptionsRequest,
    output: ModifyInstanceMetadataOptionsResult,
    errors: [],
  } as const);

const modifyInstanceNetworkPerformanceOptionsOperation = () =>
  queryOperation({
    name: "ModifyInstanceNetworkPerformanceOptions",
    input: ModifyInstanceNetworkPerformanceRequest,
    output: ModifyInstanceNetworkPerformanceResult,
    errors: [],
  } as const);

const modifyInstancePlacementOperation = () =>
  queryOperation({
    name: "ModifyInstancePlacement",
    input: ModifyInstancePlacementRequest,
    output: ModifyInstancePlacementResult,
    errors: [],
  } as const);

const modifyIpamOperation = () =>
  queryOperation({
    name: "ModifyIpam",
    input: ModifyIpamRequest,
    output: ModifyIpamResult,
    errors: [],
  } as const);

const modifyIpamPolicyAllocationRulesOperation = () =>
  queryOperation({
    name: "ModifyIpamPolicyAllocationRules",
    input: ModifyIpamPolicyAllocationRulesRequest,
    output: ModifyIpamPolicyAllocationRulesResult,
    errors: [],
  } as const);

const modifyIpamPoolOperation = () =>
  queryOperation({
    name: "ModifyIpamPool",
    input: ModifyIpamPoolRequest,
    output: ModifyIpamPoolResult,
    errors: [],
  } as const);

const modifyIpamPoolAllocationOperation = () =>
  queryOperation({
    name: "ModifyIpamPoolAllocation",
    input: ModifyIpamPoolAllocationRequest,
    output: ModifyIpamPoolAllocationResult,
    errors: [],
  } as const);

const modifyIpamPrefixListResolverOperation = () =>
  queryOperation({
    name: "ModifyIpamPrefixListResolver",
    input: ModifyIpamPrefixListResolverRequest,
    output: ModifyIpamPrefixListResolverResult,
    errors: [],
  } as const);

const modifyIpamPrefixListResolverTargetOperation = () =>
  queryOperation({
    name: "ModifyIpamPrefixListResolverTarget",
    idempotencyTokens: ["ClientToken"],
    input: ModifyIpamPrefixListResolverTargetRequest,
    output: ModifyIpamPrefixListResolverTargetResult,
    errors: [],
  } as const);

const modifyIpamResourceCidrOperation = () =>
  queryOperation({
    name: "ModifyIpamResourceCidr",
    input: ModifyIpamResourceCidrRequest,
    output: ModifyIpamResourceCidrResult,
    errors: [],
  } as const);

const modifyIpamResourceDiscoveryOperation = () =>
  queryOperation({
    name: "ModifyIpamResourceDiscovery",
    input: ModifyIpamResourceDiscoveryRequest,
    output: ModifyIpamResourceDiscoveryResult,
    errors: [],
  } as const);

const modifyIpamRoutingPolicyRegistrationOperation = () =>
  queryOperation({
    name: "ModifyIpamRoutingPolicyRegistration",
    idempotencyTokens: ["ClientToken"],
    input: ModifyIpamRoutingPolicyRegistrationRequest,
    output: ModifyIpamRoutingPolicyRegistrationResult,
    errors: [],
  } as const);

const modifyIpamScopeOperation = () =>
  queryOperation({
    name: "ModifyIpamScope",
    input: ModifyIpamScopeRequest,
    output: ModifyIpamScopeResult,
    errors: [],
  } as const);

const modifyLaunchTemplateOperation = () =>
  queryOperation({
    name: "ModifyLaunchTemplate",
    idempotencyTokens: ["ClientToken"],
    input: ModifyLaunchTemplateRequest,
    output: ModifyLaunchTemplateResult,
    errors: [],
  } as const);

const modifyLocalGatewayRouteOperation = () =>
  queryOperation({
    name: "ModifyLocalGatewayRoute",
    input: ModifyLocalGatewayRouteRequest,
    output: ModifyLocalGatewayRouteResult,
    errors: [],
  } as const);

const modifyManagedPrefixListOperation = () =>
  queryOperation({
    name: "ModifyManagedPrefixList",
    input: ModifyManagedPrefixListRequest,
    output: ModifyManagedPrefixListResult,
    errors: [],
  } as const);

const modifyManagedResourceVisibilityOperation = () =>
  queryOperation({
    name: "ModifyManagedResourceVisibility",
    input: ModifyManagedResourceVisibilityRequest,
    output: ModifyManagedResourceVisibilityResult,
    errors: [],
  } as const);

const modifyMetricCategoryOperation = () =>
  queryOperation({
    name: "ModifyMetricCategory",
    input: ModifyMetricCategoryRequest,
    output: ModifyMetricCategoryResult,
    errors: [],
  } as const);

const modifyNetworkInterfaceAttributeOperation = () =>
  queryOperation({
    name: "ModifyNetworkInterfaceAttribute",
    input: ModifyNetworkInterfaceAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifyNetworkingFlexCostAllocationPolicyOperation = () =>
  queryOperation({
    name: "ModifyNetworkingFlexCostAllocationPolicy",
    idempotencyTokens: ["ClientToken"],
    input: ModifyNetworkingFlexCostAllocationPolicyRequest,
    output: ModifyNetworkingFlexCostAllocationPolicyResult,
    errors: [],
  } as const);

const modifyPrivateDnsNameOptionsOperation = () =>
  queryOperation({
    name: "ModifyPrivateDnsNameOptions",
    input: ModifyPrivateDnsNameOptionsRequest,
    output: ModifyPrivateDnsNameOptionsResult,
    errors: [],
  } as const);

const modifyPublicIpDnsNameOptionsOperation = () =>
  queryOperation({
    name: "ModifyPublicIpDnsNameOptions",
    input: ModifyPublicIpDnsNameOptionsRequest,
    output: ModifyPublicIpDnsNameOptionsResult,
    errors: [],
  } as const);

const modifyReservedInstancesOperation = () =>
  queryOperation({
    name: "ModifyReservedInstances",
    input: ModifyReservedInstancesRequest,
    output: ModifyReservedInstancesResult,
    errors: [],
  } as const);

const modifyRouteServerOperation = () =>
  queryOperation({
    name: "ModifyRouteServer",
    input: ModifyRouteServerRequest,
    output: ModifyRouteServerResult,
    errors: [],
  } as const);

const modifySecurityGroupAttributeOperation = () =>
  queryOperation({
    name: "ModifySecurityGroupAttribute",
    input: ModifySecurityGroupAttributeRequest,
    output: ModifySecurityGroupAttributeResult,
    errors: [],
  } as const);

const modifySecurityGroupRulesOperation = () =>
  queryOperation({
    name: "ModifySecurityGroupRules",
    input: ModifySecurityGroupRulesRequest,
    output: ModifySecurityGroupRulesResult,
    errors: [],
  } as const);

const modifySnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifySnapshotAttribute",
    input: ModifySnapshotAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifySnapshotTierOperation = () =>
  queryOperation({
    name: "ModifySnapshotTier",
    input: ModifySnapshotTierRequest,
    output: ModifySnapshotTierResult,
    errors: [],
  } as const);

const modifySpotFleetRequestOperation = () =>
  queryOperation({
    name: "ModifySpotFleetRequest",
    input: ModifySpotFleetRequestRequest,
    output: ModifySpotFleetRequestResponse,
    errors: [],
  } as const);

const modifySubnetAttributeOperation = () =>
  queryOperation({
    name: "ModifySubnetAttribute",
    input: ModifySubnetAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifyTrafficMirrorFilterNetworkServicesOperation = () =>
  queryOperation({
    name: "ModifyTrafficMirrorFilterNetworkServices",
    input: ModifyTrafficMirrorFilterNetworkServicesRequest,
    output: ModifyTrafficMirrorFilterNetworkServicesResult,
    errors: [],
  } as const);

const modifyTrafficMirrorFilterRuleOperation = () =>
  queryOperation({
    name: "ModifyTrafficMirrorFilterRule",
    input: ModifyTrafficMirrorFilterRuleRequest,
    output: ModifyTrafficMirrorFilterRuleResult,
    errors: [],
  } as const);

const modifyTrafficMirrorSessionOperation = () =>
  queryOperation({
    name: "ModifyTrafficMirrorSession",
    input: ModifyTrafficMirrorSessionRequest,
    output: ModifyTrafficMirrorSessionResult,
    errors: [],
  } as const);

const modifyTransitGatewayOperation = () =>
  queryOperation({
    name: "ModifyTransitGateway",
    input: ModifyTransitGatewayRequest,
    output: ModifyTransitGatewayResult,
    errors: [],
  } as const);

const modifyTransitGatewayAttachmentNatConfigurationOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayAttachmentNatConfiguration",
    input: ModifyTransitGatewayAttachmentNatConfigurationRequest,
    output: ModifyTransitGatewayAttachmentNatConfigurationResult,
    errors: [],
  } as const);

const modifyTransitGatewayMeteringPolicyOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayMeteringPolicy",
    input: ModifyTransitGatewayMeteringPolicyRequest,
    output: ModifyTransitGatewayMeteringPolicyResult,
    errors: [],
  } as const);

const modifyTransitGatewayNetworkFunctionAttachmentOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayNetworkFunctionAttachment",
    input: ModifyTransitGatewayNetworkFunctionAttachmentRequest,
    output: ModifyTransitGatewayNetworkFunctionAttachmentResult,
    errors: [],
  } as const);

const modifyTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayPeeringAttachment",
    input: ModifyTransitGatewayPeeringAttachmentRequest,
    output: ModifyTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const modifyTransitGatewayPolicyTableEntryOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayPolicyTableEntry",
    input: ModifyTransitGatewayPolicyTableEntryRequest,
    output: ModifyTransitGatewayPolicyTableEntryResult,
    errors: [],
  } as const);

const modifyTransitGatewayPrefixListReferenceOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayPrefixListReference",
    input: ModifyTransitGatewayPrefixListReferenceRequest,
    output: ModifyTransitGatewayPrefixListReferenceResult,
    errors: [],
  } as const);

const modifyTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "ModifyTransitGatewayVpcAttachment",
    input: ModifyTransitGatewayVpcAttachmentRequest,
    output: ModifyTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const modifyVerifiedAccessEndpointOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessEndpoint",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessEndpointRequest,
    output: ModifyVerifiedAccessEndpointResult,
    errors: [],
  } as const);

const modifyVerifiedAccessEndpointPolicyOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessEndpointPolicy",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessEndpointPolicyRequest,
    output: ModifyVerifiedAccessEndpointPolicyResult,
    errors: [],
  } as const);

const modifyVerifiedAccessGroupOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessGroup",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessGroupRequest,
    output: ModifyVerifiedAccessGroupResult,
    errors: [],
  } as const);

const modifyVerifiedAccessGroupPolicyOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessGroupPolicy",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessGroupPolicyRequest,
    output: ModifyVerifiedAccessGroupPolicyResult,
    errors: [],
  } as const);

const modifyVerifiedAccessInstanceOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessInstance",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessInstanceRequest,
    output: ModifyVerifiedAccessInstanceResult,
    errors: [],
  } as const);

const modifyVerifiedAccessInstanceLoggingConfigurationOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessInstanceLoggingConfiguration",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessInstanceLoggingConfigurationRequest,
    output: ModifyVerifiedAccessInstanceLoggingConfigurationResult,
    errors: [],
  } as const);

const modifyVerifiedAccessTrustProviderOperation = () =>
  queryOperation({
    name: "ModifyVerifiedAccessTrustProvider",
    idempotencyTokens: ["ClientToken"],
    input: ModifyVerifiedAccessTrustProviderRequest,
    output: ModifyVerifiedAccessTrustProviderResult,
    errors: [],
  } as const);

const modifyVolumeOperation = () =>
  queryOperation({
    name: "ModifyVolume",
    input: ModifyVolumeRequest,
    output: ModifyVolumeResult,
    errors: [],
  } as const);

const modifyVolumeAttributeOperation = () =>
  queryOperation({
    name: "ModifyVolumeAttribute",
    input: ModifyVolumeAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifyVpcAttributeOperation = () =>
  queryOperation({
    name: "ModifyVpcAttribute",
    input: ModifyVpcAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const modifyVpcBlockPublicAccessExclusionOperation = () =>
  queryOperation({
    name: "ModifyVpcBlockPublicAccessExclusion",
    input: ModifyVpcBlockPublicAccessExclusionRequest,
    output: ModifyVpcBlockPublicAccessExclusionResult,
    errors: [],
  } as const);

const modifyVpcBlockPublicAccessOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpcBlockPublicAccessOptions",
    input: ModifyVpcBlockPublicAccessOptionsRequest,
    output: ModifyVpcBlockPublicAccessOptionsResult,
    errors: [],
  } as const);

const modifyVpcEncryptionControlOperation = () =>
  queryOperation({
    name: "ModifyVpcEncryptionControl",
    input: ModifyVpcEncryptionControlRequest,
    output: ModifyVpcEncryptionControlResult,
    errors: [],
  } as const);

const modifyVpcEndpointOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpoint",
    input: ModifyVpcEndpointRequest,
    output: ModifyVpcEndpointResult,
    errors: [],
  } as const);

const modifyVpcEndpointConnectionNotificationOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointConnectionNotification",
    input: ModifyVpcEndpointConnectionNotificationRequest,
    output: ModifyVpcEndpointConnectionNotificationResult,
    errors: [],
  } as const);

const modifyVpcEndpointPayerResponsibilityOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointPayerResponsibility",
    input: ModifyVpcEndpointPayerResponsibilityRequest,
    output: ModifyVpcEndpointPayerResponsibilityResult,
    errors: [],
  } as const);

const modifyVpcEndpointServiceConfigurationOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointServiceConfiguration",
    input: ModifyVpcEndpointServiceConfigurationRequest,
    output: ModifyVpcEndpointServiceConfigurationResult,
    errors: [],
  } as const);

const modifyVpcEndpointServicePayerResponsibilityOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointServicePayerResponsibility",
    input: ModifyVpcEndpointServicePayerResponsibilityRequest,
    output: ModifyVpcEndpointServicePayerResponsibilityResult,
    errors: [],
  } as const);

const modifyVpcEndpointServicePermissionsOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpointServicePermissions",
    input: ModifyVpcEndpointServicePermissionsRequest,
    output: ModifyVpcEndpointServicePermissionsResult,
    errors: [],
  } as const);

const modifyVpcPeeringConnectionOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpcPeeringConnectionOptions",
    input: ModifyVpcPeeringConnectionOptionsRequest,
    output: ModifyVpcPeeringConnectionOptionsResult,
    errors: [],
  } as const);

const modifyVpcTenancyOperation = () =>
  queryOperation({
    name: "ModifyVpcTenancy",
    input: ModifyVpcTenancyRequest,
    output: ModifyVpcTenancyResult,
    errors: [],
  } as const);

const modifyVpnConnectionOperation = () =>
  queryOperation({
    name: "ModifyVpnConnection",
    input: ModifyVpnConnectionRequest,
    output: ModifyVpnConnectionResult,
    errors: [],
  } as const);

const modifyVpnConnectionOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpnConnectionOptions",
    input: ModifyVpnConnectionOptionsRequest,
    output: ModifyVpnConnectionOptionsResult,
    errors: [],
  } as const);

const modifyVpnTunnelCertificateOperation = () =>
  queryOperation({
    name: "ModifyVpnTunnelCertificate",
    input: ModifyVpnTunnelCertificateRequest,
    output: ModifyVpnTunnelCertificateResult,
    errors: [],
  } as const);

const modifyVpnTunnelOptionsOperation = () =>
  queryOperation({
    name: "ModifyVpnTunnelOptions",
    input: ModifyVpnTunnelOptionsRequest,
    output: ModifyVpnTunnelOptionsResult,
    errors: [],
  } as const);

const monitorInstancesOperation = () =>
  queryOperation({
    name: "MonitorInstances",
    input: MonitorInstancesRequest,
    output: MonitorInstancesResult,
    errors: [],
  } as const);

const moveAddressToVpcOperation = () =>
  queryOperation({
    name: "MoveAddressToVpc",
    input: MoveAddressToVpcRequest,
    output: MoveAddressToVpcResult,
    errors: [],
  } as const);

const moveByoipCidrToIpamOperation = () =>
  queryOperation({
    name: "MoveByoipCidrToIpam",
    input: MoveByoipCidrToIpamRequest,
    output: MoveByoipCidrToIpamResult,
    errors: [],
  } as const);

const moveCapacityReservationInstancesOperation = () =>
  queryOperation({
    name: "MoveCapacityReservationInstances",
    idempotencyTokens: ["ClientToken"],
    input: MoveCapacityReservationInstancesRequest,
    output: MoveCapacityReservationInstancesResult,
    errors: [],
  } as const);

const provisionByoipCidrOperation = () =>
  queryOperation({
    name: "ProvisionByoipCidr",
    input: ProvisionByoipCidrRequest,
    output: ProvisionByoipCidrResult,
    errors: [],
  } as const);

const provisionIpamByoasnOperation = () =>
  queryOperation({
    name: "ProvisionIpamByoasn",
    input: ProvisionIpamByoasnRequest,
    output: ProvisionIpamByoasnResult,
    errors: [],
  } as const);

const provisionIpamPoolCidrOperation = () =>
  queryOperation({
    name: "ProvisionIpamPoolCidr",
    idempotencyTokens: ["ClientToken"],
    input: ProvisionIpamPoolCidrRequest,
    output: ProvisionIpamPoolCidrResult,
    errors: [],
  } as const);

const provisionPublicIpv4PoolCidrOperation = () =>
  queryOperation({
    name: "ProvisionPublicIpv4PoolCidr",
    input: ProvisionPublicIpv4PoolCidrRequest,
    output: ProvisionPublicIpv4PoolCidrResult,
    errors: [],
  } as const);

const purchaseCapacityBlockOperation = () =>
  queryOperation({
    name: "PurchaseCapacityBlock",
    input: PurchaseCapacityBlockRequest,
    output: PurchaseCapacityBlockResult,
    errors: [],
  } as const);

const purchaseCapacityBlockExtensionOperation = () =>
  queryOperation({
    name: "PurchaseCapacityBlockExtension",
    input: PurchaseCapacityBlockExtensionRequest,
    output: PurchaseCapacityBlockExtensionResult,
    errors: [],
  } as const);

const purchaseHostReservationOperation = () =>
  queryOperation({
    name: "PurchaseHostReservation",
    input: PurchaseHostReservationRequest,
    output: PurchaseHostReservationResult,
    errors: [],
  } as const);

const purchaseReservedInstancesOfferingOperation = () =>
  queryOperation({
    name: "PurchaseReservedInstancesOffering",
    input: PurchaseReservedInstancesOfferingRequest,
    output: PurchaseReservedInstancesOfferingResult,
    errors: [],
  } as const);

const purchaseScheduledInstancesOperation = () =>
  queryOperation({
    name: "PurchaseScheduledInstances",
    idempotencyTokens: ["ClientToken"],
    input: PurchaseScheduledInstancesRequest,
    output: PurchaseScheduledInstancesResult,
    errors: [],
  } as const);

const rebootInstancesOperation = () =>
  queryOperation({
    name: "RebootInstances",
    input: RebootInstancesRequest,
    output: Void,
    errors: [],
  } as const);

const registerImageOperation = () =>
  queryOperation({
    name: "RegisterImage",
    input: RegisterImageRequest,
    output: RegisterImageResult,
    errors: [],
  } as const);

const registerInstanceEventNotificationAttributesOperation = () =>
  queryOperation({
    name: "RegisterInstanceEventNotificationAttributes",
    input: RegisterInstanceEventNotificationAttributesRequest,
    output: RegisterInstanceEventNotificationAttributesResult,
    errors: [],
  } as const);

const registerTransitGatewayMulticastGroupMembersOperation = () =>
  queryOperation({
    name: "RegisterTransitGatewayMulticastGroupMembers",
    input: RegisterTransitGatewayMulticastGroupMembersRequest,
    output: RegisterTransitGatewayMulticastGroupMembersResult,
    errors: [],
  } as const);

const registerTransitGatewayMulticastGroupSourcesOperation = () =>
  queryOperation({
    name: "RegisterTransitGatewayMulticastGroupSources",
    input: RegisterTransitGatewayMulticastGroupSourcesRequest,
    output: RegisterTransitGatewayMulticastGroupSourcesResult,
    errors: [],
  } as const);

const rejectCapacityReservationBillingOwnershipOperation = () =>
  queryOperation({
    name: "RejectCapacityReservationBillingOwnership",
    input: RejectCapacityReservationBillingOwnershipRequest,
    output: RejectCapacityReservationBillingOwnershipResult,
    errors: [],
  } as const);

const rejectTransitGatewayClientVpnAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayClientVpnAttachment",
    input: RejectTransitGatewayClientVpnAttachmentRequest,
    output: RejectTransitGatewayClientVpnAttachmentResult,
    errors: [],
  } as const);

const rejectTransitGatewayMulticastDomainAssociationsOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayMulticastDomainAssociations",
    input: RejectTransitGatewayMulticastDomainAssociationsRequest,
    output: RejectTransitGatewayMulticastDomainAssociationsResult,
    errors: [],
  } as const);

const rejectTransitGatewayPeeringAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayPeeringAttachment",
    input: RejectTransitGatewayPeeringAttachmentRequest,
    output: RejectTransitGatewayPeeringAttachmentResult,
    errors: [],
  } as const);

const rejectTransitGatewaySseConnectAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewaySseConnectAttachment",
    input: RejectTransitGatewaySseConnectAttachmentRequest,
    output: RejectTransitGatewaySseConnectAttachmentResult,
    errors: [],
  } as const);

const rejectTransitGatewayVpcAttachmentOperation = () =>
  queryOperation({
    name: "RejectTransitGatewayVpcAttachment",
    input: RejectTransitGatewayVpcAttachmentRequest,
    output: RejectTransitGatewayVpcAttachmentResult,
    errors: [],
  } as const);

const rejectVpcEndpointConnectionsOperation = () =>
  queryOperation({
    name: "RejectVpcEndpointConnections",
    input: RejectVpcEndpointConnectionsRequest,
    output: RejectVpcEndpointConnectionsResult,
    errors: [],
  } as const);

const rejectVpcPeeringConnectionOperation = () =>
  queryOperation({
    name: "RejectVpcPeeringConnection",
    input: RejectVpcPeeringConnectionRequest,
    output: RejectVpcPeeringConnectionResult,
    errors: [],
  } as const);

const releaseAddressOperation = () =>
  queryOperation({
    name: "ReleaseAddress",
    input: ReleaseAddressRequest,
    output: Void,
    errors: [],
  } as const);

const releaseHostsOperation = () =>
  queryOperation({
    name: "ReleaseHosts",
    input: ReleaseHostsRequest,
    output: ReleaseHostsResult,
    errors: [],
  } as const);

const releaseIpamPoolAllocationOperation = () =>
  queryOperation({
    name: "ReleaseIpamPoolAllocation",
    input: ReleaseIpamPoolAllocationRequest,
    output: ReleaseIpamPoolAllocationResult,
    errors: [],
  } as const);

const replaceIamInstanceProfileAssociationOperation = () =>
  queryOperation({
    name: "ReplaceIamInstanceProfileAssociation",
    input: ReplaceIamInstanceProfileAssociationRequest,
    output: ReplaceIamInstanceProfileAssociationResult,
    errors: [],
  } as const);

const replaceImageCriteriaInAllowedImagesSettingsOperation = () =>
  queryOperation({
    name: "ReplaceImageCriteriaInAllowedImagesSettings",
    input: ReplaceImageCriteriaInAllowedImagesSettingsRequest,
    output: ReplaceImageCriteriaInAllowedImagesSettingsResult,
    errors: [],
  } as const);

const replaceImageInstanceTypeSpecificationOperation = () =>
  queryOperation({
    name: "ReplaceImageInstanceTypeSpecification",
    input: ReplaceImageInstanceTypeSpecificationRequest,
    output: ReplaceImageInstanceTypeSpecificationResult,
    errors: [],
  } as const);

const replaceNetworkAclAssociationOperation = () =>
  queryOperation({
    name: "ReplaceNetworkAclAssociation",
    input: ReplaceNetworkAclAssociationRequest,
    output: ReplaceNetworkAclAssociationResult,
    errors: [],
  } as const);

const replaceNetworkAclEntryOperation = () =>
  queryOperation({
    name: "ReplaceNetworkAclEntry",
    input: ReplaceNetworkAclEntryRequest,
    output: Void,
    errors: [],
  } as const);

const replaceRouteOperation = () =>
  queryOperation({
    name: "ReplaceRoute",
    input: ReplaceRouteRequest,
    output: Void,
    errors: [],
  } as const);

const replaceRouteTableAssociationOperation = () =>
  queryOperation({
    name: "ReplaceRouteTableAssociation",
    input: ReplaceRouteTableAssociationRequest,
    output: ReplaceRouteTableAssociationResult,
    errors: [],
  } as const);

const replaceTransitGatewayRouteOperation = () =>
  queryOperation({
    name: "ReplaceTransitGatewayRoute",
    input: ReplaceTransitGatewayRouteRequest,
    output: ReplaceTransitGatewayRouteResult,
    errors: [],
  } as const);

const replaceVpnTunnelOperation = () =>
  queryOperation({
    name: "ReplaceVpnTunnel",
    input: ReplaceVpnTunnelRequest,
    output: ReplaceVpnTunnelResult,
    errors: [],
  } as const);

const reportInstanceStatusOperation = () =>
  queryOperation({
    name: "ReportInstanceStatus",
    input: ReportInstanceStatusRequest,
    output: Void,
    errors: [],
  } as const);

const requestSpotFleetOperation = () =>
  queryOperation({
    name: "RequestSpotFleet",
    input: RequestSpotFleetRequest,
    output: RequestSpotFleetResponse,
    errors: [],
  } as const);

const requestSpotInstancesOperation = () =>
  queryOperation({
    name: "RequestSpotInstances",
    input: RequestSpotInstancesRequest,
    output: RequestSpotInstancesResult,
    errors: [],
  } as const);

const resetAddressAttributeOperation = () =>
  queryOperation({
    name: "ResetAddressAttribute",
    input: ResetAddressAttributeRequest,
    output: ResetAddressAttributeResult,
    errors: [],
  } as const);

const resetEbsDefaultKmsKeyIdOperation = () =>
  queryOperation({
    name: "ResetEbsDefaultKmsKeyId",
    input: ResetEbsDefaultKmsKeyIdRequest,
    output: ResetEbsDefaultKmsKeyIdResult,
    errors: [],
  } as const);

const resetFpgaImageAttributeOperation = () =>
  queryOperation({
    name: "ResetFpgaImageAttribute",
    input: ResetFpgaImageAttributeRequest,
    output: ResetFpgaImageAttributeResult,
    errors: [],
  } as const);

const resetImageAttributeOperation = () =>
  queryOperation({
    name: "ResetImageAttribute",
    input: ResetImageAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const resetInstanceAttributeOperation = () =>
  queryOperation({
    name: "ResetInstanceAttribute",
    input: ResetInstanceAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const resetNetworkInterfaceAttributeOperation = () =>
  queryOperation({
    name: "ResetNetworkInterfaceAttribute",
    input: ResetNetworkInterfaceAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const resetSecurityGroupAttributeOperation = () =>
  queryOperation({
    name: "ResetSecurityGroupAttribute",
    input: ResetSecurityGroupAttributeRequest,
    output: ResetSecurityGroupAttributeResult,
    errors: [],
  } as const);

const resetSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ResetSnapshotAttribute",
    input: ResetSnapshotAttributeRequest,
    output: Void,
    errors: [],
  } as const);

const restoreAddressToClassicOperation = () =>
  queryOperation({
    name: "RestoreAddressToClassic",
    input: RestoreAddressToClassicRequest,
    output: RestoreAddressToClassicResult,
    errors: [],
  } as const);

const restoreImageFromRecycleBinOperation = () =>
  queryOperation({
    name: "RestoreImageFromRecycleBin",
    input: RestoreImageFromRecycleBinRequest,
    output: RestoreImageFromRecycleBinResult,
    errors: [],
  } as const);

const restoreManagedPrefixListVersionOperation = () =>
  queryOperation({
    name: "RestoreManagedPrefixListVersion",
    input: RestoreManagedPrefixListVersionRequest,
    output: RestoreManagedPrefixListVersionResult,
    errors: [],
  } as const);

const restoreSnapshotFromRecycleBinOperation = () =>
  queryOperation({
    name: "RestoreSnapshotFromRecycleBin",
    input: RestoreSnapshotFromRecycleBinRequest,
    output: RestoreSnapshotFromRecycleBinResult,
    errors: [],
  } as const);

const restoreSnapshotTierOperation = () =>
  queryOperation({
    name: "RestoreSnapshotTier",
    input: RestoreSnapshotTierRequest,
    output: RestoreSnapshotTierResult,
    errors: [],
  } as const);

const restoreVolumeFromRecycleBinOperation = () =>
  queryOperation({
    name: "RestoreVolumeFromRecycleBin",
    input: RestoreVolumeFromRecycleBinRequest,
    output: RestoreVolumeFromRecycleBinResult,
    errors: [],
  } as const);

const revokeClientVpnIngressOperation = () =>
  queryOperation({
    name: "RevokeClientVpnIngress",
    input: RevokeClientVpnIngressRequest,
    output: RevokeClientVpnIngressResult,
    errors: [],
  } as const);

const revokeSecurityGroupEgressOperation = () =>
  queryOperation({
    name: "RevokeSecurityGroupEgress",
    input: RevokeSecurityGroupEgressRequest,
    output: RevokeSecurityGroupEgressResult,
    errors: [],
  } as const);

const revokeSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "RevokeSecurityGroupIngress",
    input: RevokeSecurityGroupIngressRequest,
    output: RevokeSecurityGroupIngressResult,
    errors: [],
  } as const);

const runInstancesOperation = () =>
  queryOperation({
    name: "RunInstances",
    idempotencyTokens: ["ClientToken"],
    input: RunInstancesRequest,
    output: Reservation1,
    errors: [],
  } as const);

const runScheduledInstancesOperation = () =>
  queryOperation({
    name: "RunScheduledInstances",
    idempotencyTokens: ["ClientToken"],
    input: RunScheduledInstancesRequest,
    output: RunScheduledInstancesResult,
    errors: [],
  } as const);

const searchLocalGatewayRoutesOperation = () =>
  queryOperation({
    name: "SearchLocalGatewayRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: SearchLocalGatewayRoutesRequest,
    output: SearchLocalGatewayRoutesResult,
    errors: [],
  } as const);

const searchTransitGatewayMulticastGroupsOperation = () =>
  queryOperation({
    name: "SearchTransitGatewayMulticastGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: SearchTransitGatewayMulticastGroupsRequest,
    output: SearchTransitGatewayMulticastGroupsResult,
    errors: [],
  } as const);

const searchTransitGatewayRoutesOperation = () =>
  queryOperation({
    name: "SearchTransitGatewayRoutes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: SearchTransitGatewayRoutesRequest,
    output: SearchTransitGatewayRoutesResult,
    errors: [],
  } as const);

const sendDiagnosticInterruptOperation = () =>
  queryOperation({
    name: "SendDiagnosticInterrupt",
    input: SendDiagnosticInterruptRequest,
    output: Void,
    errors: [],
  } as const);

const startDeclarativePoliciesReportOperation = () =>
  queryOperation({
    name: "StartDeclarativePoliciesReport",
    input: StartDeclarativePoliciesReportRequest,
    output: StartDeclarativePoliciesReportResult,
    errors: [],
  } as const);

const startInstancesOperation = () =>
  queryOperation({
    name: "StartInstances",
    input: StartInstancesRequest,
    output: StartInstancesResult,
    errors: [],
  } as const);

const startNetworkInsightsAccessScopeAnalysisOperation = () =>
  queryOperation({
    name: "StartNetworkInsightsAccessScopeAnalysis",
    idempotencyTokens: ["ClientToken"],
    input: StartNetworkInsightsAccessScopeAnalysisRequest,
    output: StartNetworkInsightsAccessScopeAnalysisResult,
    errors: [],
  } as const);

const startNetworkInsightsAnalysisOperation = () =>
  queryOperation({
    name: "StartNetworkInsightsAnalysis",
    idempotencyTokens: ["ClientToken"],
    input: StartNetworkInsightsAnalysisRequest,
    output: StartNetworkInsightsAnalysisResult,
    errors: [],
  } as const);

const startVpcEndpointServicePrivateDnsVerificationOperation = () =>
  queryOperation({
    name: "StartVpcEndpointServicePrivateDnsVerification",
    input: StartVpcEndpointServicePrivateDnsVerificationRequest,
    output: StartVpcEndpointServicePrivateDnsVerificationResult,
    errors: [],
  } as const);

const stopInstancesOperation = () =>
  queryOperation({
    name: "StopInstances",
    input: StopInstancesRequest,
    output: StopInstancesResult,
    errors: [],
  } as const);

const terminateClientVpnConnectionsOperation = () =>
  queryOperation({
    name: "TerminateClientVpnConnections",
    input: TerminateClientVpnConnectionsRequest,
    output: TerminateClientVpnConnectionsResult,
    errors: [],
  } as const);

const terminateInstancesOperation = () =>
  queryOperation({
    name: "TerminateInstances",
    input: TerminateInstancesRequest,
    output: TerminateInstancesResult,
    errors: [],
  } as const);

const unassignIpv6AddressesOperation = () =>
  queryOperation({
    name: "UnassignIpv6Addresses",
    input: UnassignIpv6AddressesRequest,
    output: UnassignIpv6AddressesResult,
    errors: [],
  } as const);

const unassignPrivateIpAddressesOperation = () =>
  queryOperation({
    name: "UnassignPrivateIpAddresses",
    input: UnassignPrivateIpAddressesRequest,
    output: Void,
    errors: [],
  } as const);

const unassignPrivateNatGatewayAddressOperation = () =>
  queryOperation({
    name: "UnassignPrivateNatGatewayAddress",
    input: UnassignPrivateNatGatewayAddressRequest,
    output: UnassignPrivateNatGatewayAddressResult,
    errors: [],
  } as const);

const unlockSnapshotOperation = () =>
  queryOperation({
    name: "UnlockSnapshot",
    input: UnlockSnapshotRequest,
    output: UnlockSnapshotResult,
    errors: [],
  } as const);

const unmonitorInstancesOperation = () =>
  queryOperation({
    name: "UnmonitorInstances",
    input: UnmonitorInstancesRequest,
    output: UnmonitorInstancesResult,
    errors: [],
  } as const);

const updateCapacityManagerMonitoredTagKeysOperation = () =>
  queryOperation({
    name: "UpdateCapacityManagerMonitoredTagKeys",
    idempotencyTokens: ["ClientToken"],
    input: UpdateCapacityManagerMonitoredTagKeysRequest,
    output: UpdateCapacityManagerMonitoredTagKeysResult,
    errors: [],
  } as const);

const updateCapacityManagerOrganizationsAccessOperation = () =>
  queryOperation({
    name: "UpdateCapacityManagerOrganizationsAccess",
    idempotencyTokens: ["ClientToken"],
    input: UpdateCapacityManagerOrganizationsAccessRequest,
    output: UpdateCapacityManagerOrganizationsAccessResult,
    errors: [],
  } as const);

const updateInterruptibleCapacityReservationAllocationOperation = () =>
  queryOperation({
    name: "UpdateInterruptibleCapacityReservationAllocation",
    input: UpdateInterruptibleCapacityReservationAllocationRequest,
    output: UpdateInterruptibleCapacityReservationAllocationResult,
    errors: [],
  } as const);

const updateSecurityGroupRuleDescriptionsEgressOperation = () =>
  queryOperation({
    name: "UpdateSecurityGroupRuleDescriptionsEgress",
    input: UpdateSecurityGroupRuleDescriptionsEgressRequest,
    output: UpdateSecurityGroupRuleDescriptionsEgressResult,
    errors: [],
  } as const);

const updateSecurityGroupRuleDescriptionsIngressOperation = () =>
  queryOperation({
    name: "UpdateSecurityGroupRuleDescriptionsIngress",
    input: UpdateSecurityGroupRuleDescriptionsIngressRequest,
    output: UpdateSecurityGroupRuleDescriptionsIngressResult,
    errors: [],
  } as const);

const validateSecurityGroupQuotasForInterfaceOperation = () =>
  queryOperation({
    name: "ValidateSecurityGroupQuotasForInterface",
    input: ValidateSecurityGroupQuotasForInterfaceRequest,
    output: ValidateSecurityGroupQuotasForInterfaceResult,
    errors: [],
  } as const);

const withdrawByoipCidrOperation = () =>
  queryOperation({
    name: "WithdrawByoipCidr",
    input: WithdrawByoipCidrRequest,
    output: WithdrawByoipCidrResult,
    errors: [],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  ec2Service.version,
  "ec2Query",
);

/** Accepts an Elastic IP address transfer. For more information, see Accept a transferred Elastic IP address in the Amazon VPC User Guide. */
export const makeAcceptAddressTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptAddressTransferOperation()),
  );

/** Accepts a request to assign billing of the available capacity of a shared Capacity Reservation to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeAcceptCapacityReservationBillingOwnership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptCapacityReservationBillingOwnershipOperation(),
    ),
  );

/** Accepts the Convertible Reserved Instance exchange quote described in the GetReservedInstancesExchangeQuote call. */
export const makeAcceptReservedInstancesExchangeQuote = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptReservedInstancesExchangeQuoteOperation(),
    ),
  );

/** Accepts a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway owner must accept the attachment request before the Client VPN endpoint can route traffic through the Transit Gateway. */
export const makeAcceptTransitGatewayClientVpnAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewayClientVpnAttachmentOperation(),
    ),
  );

/** Accepts a request to associate subnets with a transit gateway multicast domain. */
export const makeAcceptTransitGatewayMulticastDomainAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewayMulticastDomainAssociationsOperation(),
    ),
  );

/** Accepts a transit gateway peering attachment request. The peering attachment must be in the pendingAcceptance state. */
export const makeAcceptTransitGatewayPeeringAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Accepts an SSE Connect attachment to a transit gateway. To use this operation, you must have ownership of the transit gateway and must have shared it with the SSE Connect owner using Amazon Web Services Resource Access Manager (Amazon Web Services RAM). */
export const makeAcceptTransitGatewaySseConnectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      acceptTransitGatewaySseConnectAttachmentOperation(),
    ),
  );

/** Accepts a request to attach a VPC to a transit gateway. */
export const makeAcceptTransitGatewayVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptTransitGatewayVpcAttachmentOperation()),
  );

/** Accepts connection requests to your VPC endpoint service. */
export const makeAcceptVpcEndpointConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptVpcEndpointConnectionsOperation()),
  );

/** Accept a VPC peering connection request. To accept a request, the VPC peering connection must be in the pending-acceptance state, and you must be the owner of the peer VPC. Use DescribeVpcPeeringConnections to view your outstanding VPC peering connection requests. */
export const makeAcceptVpcPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(acceptVpcPeeringConnectionOperation()),
  );

/** Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). */
export const makeAdvertiseByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(advertiseByoipCidrOperation()),
  );

/** Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account. */
export const makeAllocateAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateAddressOperation()),
  );

/** Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate. */
export const makeAllocateHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateHostsOperation()),
  );

/** Allocate a CIDR from an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. */
export const makeAllocateIpamPoolCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateIpamPoolCidrOperation()),
  );

/** Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups. */
export const makeApplySecurityGroupsToClientVpnTargetNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      applySecurityGroupsToClientVpnTargetNetworkOperation(),
    ),
  );

/** Assigns the specified IPv6 addresses to the specified network interface. You can specify specific IPv6 addresses, or you can specify the number of IPv6 addresses to be automatically assigned from the subnet's IPv6 CIDR block range. You can assign as many IPv6 addresses to a network interface as you can assign private IPv4 addresses, and the limit varies by instance type. */
export const makeAssignIpv6Addresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(assignIpv6AddressesOperation()),
  );

/** Assigns the specified secondary private IP addresses to the specified network interface. */
export const makeAssignPrivateIpAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(assignPrivateIpAddressesOperation()),
  );

/** Assigns private IPv4 addresses to a private NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
export const makeAssignPrivateNatGatewayAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(assignPrivateNatGatewayAddressOperation()),
  );

/** Associates an Elastic IP address, or carrier IP address (for instances that are in subnets in Wavelength Zones) with an instance or a network interface. Before you can use an Elastic IP address, you must allocate it to your account. */
export const makeAssociateAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateAddressOperation()),
  );

/** Associates an application status check with instances or tags. Once you create an association, health monitoring automatically begins for the specified instances or for instances that match the specified tags. The following rules apply: */
export const makeAssociateApplicationStatusCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateApplicationStatusCheckOperation()),
  );

/** Initiates a request to assign billing of the unused capacity of a shared Capacity Reservation to a consumer account that is consolidated under the same Amazon Web Services organizations payer account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeAssociateCapacityReservationBillingOwner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateCapacityReservationBillingOwnerOperation(),
    ),
  );

/** Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy. */
export const makeAssociateClientVpnTargetNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateClientVpnTargetNetworkOperation()),
  );

/** Associates a set of DHCP options (that you've previously created) with the specified VPC, or associates no DHCP options with the VPC. Success means AWS accepted the request. */
export const makeAssociateDhcpOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateDhcpOptionsOperation()),
  );

/** Associates an Identity and Access Management (IAM) role with an Certificate Manager (ACM) certificate. This enables the certificate to be used by the ACM for Nitro Enclaves application inside an enclave. For more information, see Certificate Manager for Nitro Enclaves in the Amazon Web Services Nitro Enclaves User Guide. */
export const makeAssociateEnclaveCertificateIamRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateEnclaveCertificateIamRoleOperation(),
    ),
  );

/** Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance. */
export const makeAssociateIamInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateIamInstanceProfileOperation()),
  );

/** Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window. */
export const makeAssociateInstanceEventWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateInstanceEventWindowOperation()),
  );

/** Associates your Autonomous System Number (ASN) with a BYOIP CIDR that you own in the same Amazon Web Services Region. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeAssociateIpamByoasn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateIpamByoasnOperation()),
  );

/** Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeAssociateIpamResourceDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateIpamResourceDiscoveryOperation()),
  );

/** Associates an additional KMS key with an encrypted Amazon EBS snapshot. With the associated key, you have a second, independent way to access the snapshot's data, in addition to the key the snapshot is already encrypted under. Associating a key doesn't re-encrypt the snapshot or grant access to its original key. */
export const makeAssociateKmsKeyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateKmsKeyIdOperation()),
  );

/** Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
export const makeAssociateNatGatewayAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateNatGatewayAddressOperation()),
  );

/** Associates a flex cost allocation policy with one or more network resources. You can associate the policy directly with specific resources by resource ID, or you can associate it with a scope of resources in an account, Amazon VPC, or subnet. */
export const makeAssociateNetworkingFlexCostAllocationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateNetworkingFlexCostAllocationPolicyOperation(),
    ),
  );

/** Associates a route server with a VPC to enable dynamic route updates. */
export const makeAssociateRouteServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateRouteServerOperation()),
  );

/** Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets. */
export const makeAssociateRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateRouteTableOperation()),
  );

/** Associates a security group with another VPC in the same Region. This enables you to use the same security group with network interfaces and instances in the specified VPC. */
export const makeAssociateSecurityGroupVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateSecurityGroupVpcOperation()),
  );

/** Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. */
export const makeAssociateSubnetCidrBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateSubnetCidrBlockOperation()),
  );

/** Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain. */
export const makeAssociateTransitGatewayMulticastDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Associates the specified transit gateway attachment with a transit gateway policy table. */
export const makeAssociateTransitGatewayPolicyTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      associateTransitGatewayPolicyTableOperation(),
    ),
  );

/** Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment. */
export const makeAssociateTransitGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateTransitGatewayRouteTableOperation()),
  );

/** Associates a branch network interface with a trunk network interface. */
export const makeAssociateTrunkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateTrunkInterfaceOperation()),
  );

/** Associates a CIDR block with your VPC. You can associate a secondary IPv4 CIDR block, an Amazon-provided IPv6 CIDR block, or an IPv6 CIDR block from an IPv6 address pool that you provisioned through bring your own IP addresses (BYOIP). */
export const makeAssociateVpcCidrBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateVpcCidrBlockOperation()),
  );

/** This action is deprecated. */
export const makeAttachClassicLinkVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachClassicLinkVpcOperation()),
  );

/** Attaches a watermark to a non-public AMI. The watermark is a structured identifier that automatically propagates to all derivative images created through CreateImage, and CopyImage. */
export const makeAttachImageWatermark = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachImageWatermarkOperation()),
  );

/** Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information, see Internet gateways in the Amazon VPC User Guide. Success means AWS accepted the request. */
export const makeAttachInternetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachInternetGatewayOperation()),
  );

/** Attaches a network interface to an instance. */
export const makeAttachNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachNetworkInterfaceOperation()),
  );

/** Attaches the specified Amazon Web Services Verified Access trust provider to the specified Amazon Web Services Verified Access instance. */
export const makeAttachVerifiedAccessTrustProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVerifiedAccessTrustProviderOperation()),
  );

/** Attaches an Amazon EBS volume to a running or stopped instance, and exposes it to the instance with the specified device name. */
export const makeAttachVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVolumeOperation()),
  );

/** Attaches an available virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time. */
export const makeAttachVpnGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVpnGatewayOperation()),
  );

/** Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks. */
export const makeAuthorizeClientVpnIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(authorizeClientVpnIngressOperation()),
  );

/** Adds the specified outbound (egress) rules to a security group. */
export const makeAuthorizeSecurityGroupEgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(authorizeSecurityGroupEgressOperation()),
  );

/** Adds the specified inbound (ingress) rules to a security group. */
export const makeAuthorizeSecurityGroupIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(authorizeSecurityGroupIngressOperation()),
  );

/** Modifies multiple routing policy registrations in a single operation. You can create, update, or delete Route Origin Authorizations (ROAs) in batch. */
export const makeBatchModifyIpamRoutingPolicyRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      batchModifyIpamRoutingPolicyRegistrationsOperation(),
    ),
  );

/** Bundles an Amazon instance store-backed Windows instance. */
export const makeBundleInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(bundleInstanceOperation()),
  );

/** Cancels a bundling operation for an instance store-backed Windows instance. */
export const makeCancelBundleTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelBundleTaskOperation()),
  );

/** Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the Capacity Reservation's state to cancelled. */
export const makeCancelCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelCapacityReservationOperation()),
  );

/** Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens: */
export const makeCancelCapacityReservationFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelCapacityReservationFleetsOperation()),
  );

/** Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception. Success means AWS accepted the request. */
export const makeCancelConversionTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelConversionTaskOperation()),
  );

/** Cancels the generation of an account status report. */
export const makeCancelDeclarativePoliciesReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelDeclarativePoliciesReportOperation()),
  );

/** Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error. Success means AWS accepted the request. */
export const makeCancelExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelExportTaskOperation()),
  );

/** Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see Cancel having an AMI shared with your Amazon Web Services account in the Amazon EC2 User Guide. */
export const makeCancelImageLaunchPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelImageLaunchPermissionOperation()),
  );

/** Cancels an in-process import virtual machine or import snapshot task. */
export const makeCancelImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelImportTaskOperation()),
  );

/** Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace. */
export const makeCancelReservedInstancesListing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelReservedInstancesListingOperation()),
  );

/** Cancels the specified Spot Fleet requests. */
export const makeCancelSpotFleetRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelSpotFleetRequestsOperation()),
  );

/** Cancels one or more Spot Instance requests. */
export const makeCancelSpotInstanceRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(cancelSpotInstanceRequestsOperation()),
  );

/** Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support. */
export const makeConfirmProductInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(confirmProductInstanceOperation()),
  );

/** Copies the specified Amazon FPGA Image (AFI) to the current Region. */
export const makeCopyFpgaImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copyFpgaImageOperation()),
  );

/** Initiates an AMI copy operation. You must specify the source AMI ID and both the source and destination locations. The copy operation must be initiated in the destination Region. */
export const makeCopyImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copyImageOperation()),
  );

/** Creates an exact copy of an Amazon EBS snapshot. */
export const makeCopySnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copySnapshotOperation()),
  );

/** Creates a crash-consistent, point-in-time copy of an existing Amazon EBS volume within the same Availability Zone. The volume copy can be attached to an Amazon EC2 instance once it reaches the available state. For more information, see Copy an Amazon EBS volume. */
export const makeCopyVolumes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(copyVolumesOperation()),
  );

/** Creates an application status check for monitoring the health of applications running on your instances. You can configure the protocol, port, path, and thresholds for the health check. The following rules apply: */
export const makeCreateApplicationStatusCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createApplicationStatusCheckOperation()),
  );

/** Creates a new data export configuration for EC2 Capacity Manager. This allows you to automatically export capacity usage data to an S3 bucket on a scheduled basis. The exported data includes metrics for On-Demand, Spot, and Capacity Reservations usage across your organization. */
export const makeCreateCapacityManagerDataExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCapacityManagerDataExportOperation()),
  );

/** Creates a new Capacity Reservation with the specified attributes. Capacity Reservations enable you to reserve capacity for your Amazon EC2 instances in a specific Availability Zone for any duration. */
export const makeCreateCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCapacityReservationOperation()),
  );

/** Create a new Capacity Reservation by splitting the capacity of the source Capacity Reservation. The new Capacity Reservation will have the same attributes as the source Capacity Reservation except for tags. The source Capacity Reservation must be active and owned by your Amazon Web Services account. */
export const makeCreateCapacityReservationBySplitting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createCapacityReservationBySplittingOperation(),
    ),
  );

/** Generates a cancellation quote for a future-dated Capacity Reservation that is within its commitment duration. The quote includes the cancellation terms and a quote ID that you can pass to the CancelCapacityReservation action. Cancellation quotes are valid for 24 hours. */
export const makeCreateCapacityReservationCancellationQuote = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createCapacityReservationCancellationQuoteOperation(),
    ),
  );

/** Generates a quote for changing the start date of a future-dated Capacity Reservation that has not yet been delivered. The quote includes the new start date, the resulting commitment end date, and a quote ID. Pass the quote ID to ModifyCapacityReservation to apply the change. */
export const makeCreateCapacityReservationDateChangeQuote = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createCapacityReservationDateChangeQuoteOperation(),
    ),
  );

/** Creates a Capacity Reservation Fleet. For more information, see Create a Capacity Reservation Fleet in the Amazon EC2 User Guide. */
export const makeCreateCapacityReservationFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCapacityReservationFleetOperation()),
  );

/** Creates a carrier gateway. For more information about carrier gateways, see Carrier gateways in the Amazon Web Services Wavelength Developer Guide. */
export const makeCreateCarrierGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCarrierGatewayOperation()),
  );

/** Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated. */
export const makeCreateClientVpnEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createClientVpnEndpointOperation()),
  );

/** Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks. */
export const makeCreateClientVpnRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createClientVpnRouteOperation()),
  );

/** Creates a range of customer-owned IP addresses. */
export const makeCreateCoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCoipCidrOperation()),
  );

/** Creates a pool of customer-owned IP (CoIP) addresses. */
export const makeCreateCoipPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCoipPoolOperation()),
  );

/** Provides information to Amazon Web Services about your customer gateway device. The customer gateway device is the appliance at your end of the VPN connection. You must provide the IP address of the customer gateway device’s external interface. The IP address must be static and can be behind a device performing network address translation (NAT). */
export const makeCreateCustomerGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createCustomerGatewayOperation()),
  );

/** Creates a default subnet with a size /20 IPv4 CIDR block in the specified Availability Zone in your default VPC. You can have only one default subnet per Availability Zone. For more information, see Create a default subnet in the Amazon VPC User Guide. */
export const makeCreateDefaultSubnet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createDefaultSubnetOperation()),
  );

/** Creates a default VPC with a size /16 IPv4 CIDR block and a default subnet in each Availability Zone. For more information about the components of a default VPC, see Default VPCs in the Amazon VPC User Guide. You cannot specify the components of the default VPC yourself. */
export const makeCreateDefaultVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createDefaultVpcOperation()),
  );

/** Delegates ownership of the Amazon EBS root volume for an Apple silicon Mac instance to an administrative user. */
export const makeCreateDelegateMacVolumeOwnershipTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createDelegateMacVolumeOwnershipTaskOperation(),
    ),
  );

/** Creates a custom set of DHCP options. After you create a DHCP option set, you associate it with a VPC. After you associate a DHCP option set with a VPC, all existing and newly launched instances in the VPC use this set of DHCP options. */
export const makeCreateDhcpOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createDhcpOptionsOperation()),
  );

/** [IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance. */
export const makeCreateEgressOnlyInternetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createEgressOnlyInternetGatewayOperation()),
  );

/** Creates an EC2 Fleet that contains the configuration information for On-Demand Instances and Spot Instances. Instances are launched immediately if there is available capacity. */
export const makeCreateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createFleetOperation()),
  );

/** Creates one or more flow logs to capture information about IP traffic for a specific network interface, subnet, or VPC. */
export const makeCreateFlowLogs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createFlowLogsOperation()),
  );

/** Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP). */
export const makeCreateFpgaImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createFpgaImageOperation()),
  );

/** Creates an Amazon EBS-backed AMI from an Amazon EBS-backed instance that is either running or stopped. */
export const makeCreateImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createImageOperation()),
  );

/** Creates a report that shows how your image is used across other Amazon Web Services accounts. The report provides visibility into which accounts are using the specified image, and how many resources (EC2 instances, EC2 launch templates, Image Builder image recipes, or Image Builder container recipes) are referencing it. */
export const makeCreateImageUsageReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createImageUsageReportOperation()),
  );

/** Creates an EC2 Instance Connect Endpoint. */
export const makeCreateInstanceConnectEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInstanceConnectEndpointOperation()),
  );

/** Creates an event window in which scheduled events for the associated Amazon EC2 instances can run. */
export const makeCreateInstanceEventWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInstanceEventWindowOperation()),
  );

/** Exports a running or stopped instance to an Amazon S3 bucket. */
export const makeCreateInstanceExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInstanceExportTaskOperation()),
  );

/** Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using AttachInternetGateway. */
export const makeCreateInternetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInternetGatewayOperation()),
  );

/** Creates an interruptible Capacity Reservation by specifying the number of unused instances you want to allocate from your source reservation. This helps you make unused capacity available for other workloads within your account while maintaining control to reclaim it. */
export const makeCreateInterruptibleCapacityReservationAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createInterruptibleCapacityReservationAllocationOperation(),
    ),
  );

/** Create an IPAM. Amazon VPC IP Address Manager (IPAM) is a VPC feature that you can use to automate your IP address management workflows including assigning, tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and accounts throughout your Amazon Web Services Organization. */
export const makeCreateIpam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamOperation()),
  );

/** Create a verification token. */
export const makeCreateIpamExternalResourceVerificationToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamExternalResourceVerificationTokenOperation(),
    ),
  );

/** Creates an association between an IPAM and a Regional Internet Registry (RIR) for Resource Public Key Infrastructure (RPKI) management. You can use this association to create Route Origin Authorizations (ROAs) for IP address prefixes registered with the internet registry. Your IPAM must be in the Advanced tier to use this feature. */
export const makeCreateIpamInternetRegistryAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamInternetRegistryAssociationOperation(),
    ),
  );

/** Creates an IPAM policy. */
export const makeCreateIpamPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamPolicyOperation()),
  );

/** Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each. */
export const makeCreateIpamPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamPoolOperation()),
  );

/** Creates an IPAM prefix list resolver. */
export const makeCreateIpamPrefixListResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamPrefixListResolverOperation()),
  );

/** Creates an IPAM prefix list resolver target. */
export const makeCreateIpamPrefixListResolverTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamPrefixListResolverTargetOperation(),
    ),
  );

/** Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeCreateIpamResourceDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamResourceDiscoveryOperation()),
  );

/** Creates a routing policy registration and publishes Route Origin Authorizations (ROAs) to the RPKI for the specified CIDR prefix and ASNs. */
export const makeCreateIpamRoutingPolicyRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createIpamRoutingPolicyRegistrationOperation(),
    ),
  );

/** Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict. */
export const makeCreateIpamScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createIpamScopeOperation()),
  );

/** Creates an ED25519 or 2048-bit RSA key pair with the specified name and in the specified format. Amazon EC2 stores the public key and displays the private key for you to save to a file. The private key is returned as an unencrypted PEM encoded PKCS#1 private key or an unencrypted PPK formatted private key for use with PuTTY. If a key with the specified name already exists, Amazon EC2 returns an error. */
export const makeCreateKeyPair = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createKeyPairOperation()),
  );

/** Creates a launch template. */
export const makeCreateLaunchTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLaunchTemplateOperation()),
  );

/** Creates a new version of a launch template. You must specify an existing launch template, either by name or ID. You can determine whether the new version inherits parameters from a source version, and add or overwrite parameters as needed. */
export const makeCreateLaunchTemplateVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLaunchTemplateVersionOperation()),
  );

/** Creates a static route for the specified local gateway route table. You must specify one of the following targets: */
export const makeCreateLocalGatewayRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLocalGatewayRouteOperation()),
  );

/** Creates a local gateway route table. */
export const makeCreateLocalGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createLocalGatewayRouteTableOperation()),
  );

/** Creates a local gateway route table virtual interface group association. */
export const makeCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  () =>
    map(AwsOperationClient, (aws) =>
      aws.bindOperation(ec2Service)(
        createLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation(),
      ),
    );

/** Associates the specified VPC with the specified local gateway route table. */
export const makeCreateLocalGatewayRouteTableVpcAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createLocalGatewayRouteTableVpcAssociationOperation(),
    ),
  );

/** Create a virtual interface for a local gateway. */
export const makeCreateLocalGatewayVirtualInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createLocalGatewayVirtualInterfaceOperation(),
    ),
  );

/** Create a local gateway virtual interface group. */
export const makeCreateLocalGatewayVirtualInterfaceGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createLocalGatewayVirtualInterfaceGroupOperation(),
    ),
  );

/** Creates a System Integrity Protection (SIP) modification task to configure the SIP settings for an x86 Mac instance or Apple silicon Mac instance. For more information, see Configure SIP for Amazon EC2 instances in the Amazon EC2 User Guide. */
export const makeCreateMacSystemIntegrityProtectionModificationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createMacSystemIntegrityProtectionModificationTaskOperation(),
    ),
  );

/** Creates a managed prefix list. You can specify entries for the prefix list. Each entry consists of a CIDR block and an optional description. */
export const makeCreateManagedPrefixList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createManagedPrefixListOperation()),
  );

/** Creates a metric category. A metric category is a set of additional metrics that you can associate with an instance that has detailed monitoring enabled. */
export const makeCreateMetricCategory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createMetricCategoryOperation()),
  );

/** Creates a NAT gateway in the specified subnet. This action creates a network interface in the specified subnet with a private IP address from the IP address range of the subnet. You can create either a public NAT gateway or a private NAT gateway. */
export const makeCreateNatGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNatGatewayOperation()),
  );

/** Creates a network ACL in a VPC. Network ACLs provide an optional layer of security (in addition to security groups) for the instances in your VPC. */
export const makeCreateNetworkAcl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkAclOperation()),
  );

/** Creates an entry (a rule) in a network ACL with the specified rule number. Each network ACL has a set of numbered ingress rules and a separate set of numbered egress rules. When determining whether a packet should be allowed in or out of a subnet associated with the ACL, we process the entries in the ACL according to the rule numbers, in ascending order. Each network ACL has a set of ingress rules and a separate set of egress rules. Success means AWS accepted the request. */
export const makeCreateNetworkAclEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkAclEntryOperation()),
  );

/** Creates a Network Access Scope. */
export const makeCreateNetworkInsightsAccessScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInsightsAccessScopeOperation()),
  );

/** Creates a path to analyze for reachability. */
export const makeCreateNetworkInsightsPath = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInsightsPathOperation()),
  );

/** Creates a network interface in the specified subnet. */
export const makeCreateNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInterfaceOperation()),
  );

/** Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account. */
export const makeCreateNetworkInterfacePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNetworkInterfacePermissionOperation()),
  );

/** Creates a flex cost allocation policy for Networking Flexible Cost Allocation (FCA), a feature of Amazon Virtual Private Cloud (Amazon VPC). The policy allocates the charges of a shared networking resource at the reporting granularity that you specify. You can create a policy for one of the following resource types: NAT gateways, Amazon VPC peering connections, or EC2 instances. Policies can allocate data transfer charges for all three types, and data processing charges for NAT gateways. */
export const makeCreateNetworkingFlexCostAllocationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createNetworkingFlexCostAllocationPolicyOperation(),
    ),
  );

/** Creates a placement group in which to launch instances. The strategy of the placement group determines how the instances are organized within the group. */
export const makeCreatePlacementGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createPlacementGroupOperation()),
  );

/** Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status of pool creation, use DescribePublicIpv4Pools. */
export const makeCreatePublicIpv4Pool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createPublicIpv4PoolOperation()),
  );

/** Replaces the EBS-backed root volume for a running instance with a new volume that is restored to the original root volume's launch state, that is restored to a specific snapshot taken from the original root volume, that is restored from an AMI that has the same key characteristics as that of the instance, or that is replaced by a specified volume. */
export const makeCreateReplaceRootVolumeTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createReplaceRootVolumeTaskOperation()),
  );

/** Creates a listing for Amazon EC2 Standard Reserved Instances to be sold in the Reserved Instance Marketplace. You can submit one Standard Reserved Instance listing at a time. To get a list of your Standard Reserved Instances, you can use the DescribeReservedInstances operation. */
export const makeCreateReservedInstancesListing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createReservedInstancesListingOperation()),
  );

/** Starts a task that restores an AMI from an Amazon S3 object that was previously created by using CreateStoreImageTask. */
export const makeCreateRestoreImageTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRestoreImageTaskOperation()),
  );

/** Creates a route in a route table within a VPC. */
export const makeCreateRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteOperation()),
  );

/** Creates a new route server to manage dynamic routing in a VPC. */
export const makeCreateRouteServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteServerOperation()),
  );

/** Creates a new endpoint for a route server in a specified subnet. */
export const makeCreateRouteServerEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteServerEndpointOperation()),
  );

/** Creates a new BGP peer for a specified route server endpoint. */
export const makeCreateRouteServerPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteServerPeerOperation()),
  );

/** Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet. */
export const makeCreateRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteTableOperation()),
  );

/** Creates a secondary network. */
export const makeCreateSecondaryNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecondaryNetworkOperation()),
  );

/** Creates a secondary network ACL in a secondary network. */
export const makeCreateSecondaryNetworkAcl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecondaryNetworkAclOperation()),
  );

/** Associates a secondary network ACL with a secondary subnet. The secondary network ACL and the secondary subnet must belong to the same secondary network. The address family of the secondary network ACL must match the address family of the secondary subnet's CIDR block. This operation is supported only for secondary subnets in virtual-edge secondary networks. */
export const makeCreateSecondaryNetworkAclAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createSecondaryNetworkAclAssociationOperation(),
    ),
  );

/** Creates one or more entries in a secondary network ACL. */
export const makeCreateSecondaryNetworkAclEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecondaryNetworkAclEntriesOperation()),
  );

/** Creates a secondary subnet in a secondary network. */
export const makeCreateSecondarySubnet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecondarySubnetOperation()),
  );

/** Creates a security group. */
export const makeCreateSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSecurityGroupOperation()),
  );

/** Creates a snapshot of an EBS volume and stores it in Amazon S3. You can use snapshots for backups, to make copies of EBS volumes, and to save data before shutting down an instance. */
export const makeCreateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSnapshotOperation()),
  );

/** Creates crash-consistent snapshots of multiple EBS volumes attached to an Amazon EC2 instance. Volumes are chosen by specifying an instance. Each volume attached to the specified instance will produce one snapshot that is crash-consistent across the instance. You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set. */
export const makeCreateSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSnapshotsOperation()),
  );

/** Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see Spot Instance data feed in the Amazon EC2 User Guide. */
export const makeCreateSpotDatafeedSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSpotDatafeedSubscriptionOperation()),
  );

/** Stores an AMI as a single object in an Amazon S3 bucket. */
export const makeCreateStoreImageTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createStoreImageTaskOperation()),
  );

/** Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify both an IPv4 CIDR block and an IPv6 CIDR block. */
export const makeCreateSubnet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSubnetOperation()),
  );

/** Creates a subnet CIDR reservation. For more information, see Subnet CIDR reservations in the Amazon VPC User Guide and Manage prefixes for your network interfaces in the Amazon EC2 User Guide. */
export const makeCreateSubnetCidrReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSubnetCidrReservationOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTagsOperation()),
  );

/** Creates a Traffic Mirror filter. */
export const makeCreateTrafficMirrorFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorFilterOperation()),
  );

/** Creates a Traffic Mirror filter rule. */
export const makeCreateTrafficMirrorFilterRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorFilterRuleOperation()),
  );

/** Creates a Traffic Mirror session. */
export const makeCreateTrafficMirrorSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorSessionOperation()),
  );

/** Creates a target for your Traffic Mirror session. */
export const makeCreateTrafficMirrorTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTrafficMirrorTargetOperation()),
  );

/** Creates a transit gateway. */
export const makeCreateTransitGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayOperation()),
  );

/** Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance. */
export const makeCreateTransitGatewayConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayConnectOperation()),
  );

/** Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance. */
export const makeCreateTransitGatewayConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayConnectPeerOperation()),
  );

/** Creates a metering policy for a transit gateway to track and measure network traffic. */
export const makeCreateTransitGatewayMeteringPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayMeteringPolicyOperation(),
    ),
  );

/** Creates an entry in a transit gateway metering policy to define traffic measurement rules. */
export const makeCreateTransitGatewayMeteringPolicyEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayMeteringPolicyEntryOperation(),
    ),
  );

/** Creates a multicast domain using the specified transit gateway. */
export const makeCreateTransitGatewayMulticastDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Creates a network function attachment that connects the specified transit gateway to a Gateway Load Balancer endpoint service. Traffic that you route to the attachment is sent to the network function appliances behind the endpoint service. To use this operation, you must be the owner of the transit gateway. */
export const makeCreateTransitGatewayNetworkFunctionAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayNetworkFunctionAttachmentOperation(),
    ),
  );

/** Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account. */
export const makeCreateTransitGatewayPeeringAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Creates a transit gateway policy table. */
export const makeCreateTransitGatewayPolicyTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayPolicyTableOperation()),
  );

/** Creates an entry in a transit gateway policy table to route matching traffic to a specified route table. */
export const makeCreateTransitGatewayPolicyTableEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayPolicyTableEntryOperation(),
    ),
  );

/** Creates a reference (route) to a prefix list in a specified transit gateway route table. */
export const makeCreateTransitGatewayPrefixListReference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayPrefixListReferenceOperation(),
    ),
  );

/** Creates a static route for the specified transit gateway route table. */
export const makeCreateTransitGatewayRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayRouteOperation()),
  );

/** Creates a route table for the specified transit gateway. */
export const makeCreateTransitGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayRouteTableOperation()),
  );

/** Advertises a new transit gateway route table. */
export const makeCreateTransitGatewayRouteTableAnnouncement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createTransitGatewayRouteTableAnnouncementOperation(),
    ),
  );

/** Attaches the specified VPC to the specified transit gateway. */
export const makeCreateTransitGatewayVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTransitGatewayVpcAttachmentOperation()),
  );

/** An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy. */
export const makeCreateVerifiedAccessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessEndpointOperation()),
  );

/** An Amazon Web Services Verified Access group is a collection of Amazon Web Services Verified Access endpoints who's associated applications have similar security requirements. Each instance within a Verified Access group shares an Verified Access policy. For example, you can group all Verified Access instances associated with "sales" applications together and use one common Verified Access policy. */
export const makeCreateVerifiedAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessGroupOperation()),
  );

/** An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met. */
export const makeCreateVerifiedAccessInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessInstanceOperation()),
  );

/** A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider is evaluated by Verified Access before allowing or denying the application request. */
export const makeCreateVerifiedAccessTrustProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVerifiedAccessTrustProviderOperation()),
  );

/** Creates a virtual edge network gateway in a secondary network. */
export const makeCreateVirtualEdgeNetworkGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVirtualEdgeNetworkGatewayOperation()),
  );

/** Creates an allowed advertisement for a virtual edge network gateway. */
export const makeCreateVirtualEdgeNetworkGatewayAllowedAdvertisement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVirtualEdgeNetworkGatewayAllowedAdvertisementOperation(),
    ),
  );

/** Creates a route table for a virtual edge network gateway. */
export const makeCreateVirtualEdgeNetworkGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVirtualEdgeNetworkGatewayRouteTableOperation(),
    ),
  );

/** Associates a virtual edge network gateway route table with a secondary subnet. */
export const makeCreateVirtualEdgeNetworkGatewayRouteTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVirtualEdgeNetworkGatewayRouteTableAssociationOperation(),
    ),
  );

/** Creates one or more static routes in a virtual edge network gateway route table. */
export const makeCreateVirtualEdgeNetworkGatewayRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVirtualEdgeNetworkGatewayRoutesOperation(),
    ),
  );

/** Creates a virtual edge network route server peer in a secondary subnet. */
export const makeCreateVirtualEdgeNetworkRouteServerPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVirtualEdgeNetworkRouteServerPeerOperation(),
    ),
  );

/** Creates an EBS volume that can be attached to an instance in the same Availability Zone. */
export const makeCreateVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVolumeOperation()),
  );

/** Creates a VPC with the specified CIDR blocks. */
export const makeCreateVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcOperation()),
  );

/** Create a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeCreateVpcBlockPublicAccessExclusion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVpcBlockPublicAccessExclusionOperation(),
    ),
  );

/** Creates a VPC Encryption Control configuration for a specified VPC. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements for standards like HIPAA, FedRAMP, and PCI DSS. */
export const makeCreateVpcEncryptionControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcEncryptionControlOperation()),
  );

/** Creates a VPC endpoint. A VPC endpoint provides a private connection between the specified VPC and the specified endpoint service. You can use an endpoint service provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the Amazon Web Services PrivateLink User Guide. */
export const makeCreateVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcEndpointOperation()),
  );

/** Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. */
export const makeCreateVpcEndpointConnectionNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVpcEndpointConnectionNotificationOperation(),
    ),
  );

/** Creates a VPC endpoint service to which service consumers (Amazon Web Services accounts, users, and IAM roles) can connect. */
export const makeCreateVpcEndpointServiceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      createVpcEndpointServiceConfigurationOperation(),
    ),
  );

/** Requests a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. The accepter VPC can belong to another Amazon Web Services account and can be in a different Region to the requester VPC. The requester VPC and accepter VPC cannot have overlapping CIDR blocks. */
export const makeCreateVpcPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcPeeringConnectionOperation()),
  );

/** Creates a VPN concentrator that aggregates multiple VPN connections to a transit gateway. */
export const makeCreateVpnConcentrator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnConcentratorOperation()),
  );

/** Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is ipsec.1. */
export const makeCreateVpnConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnConnectionOperation()),
  );

/** Creates a static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway. Success means AWS accepted the request. */
export const makeCreateVpnConnectionRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnConnectionRouteOperation()),
  );

/** Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself. */
export const makeCreateVpnGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpnGatewayOperation()),
  );

/** Deletes an application status check. The following rules apply: */
export const makeDeleteApplicationStatusCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteApplicationStatusCheckOperation()),
  );

/** Deletes an existing Capacity Manager data export configuration. This stops future scheduled exports but does not delete previously exported files from S3. */
export const makeDeleteCapacityManagerDataExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCapacityManagerDataExportOperation()),
  );

/** Deletes a carrier gateway. */
export const makeDeleteCarrierGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCarrierGatewayOperation()),
  );

/** Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint. */
export const makeDeleteClientVpnEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteClientVpnEndpointOperation()),
  );

/** Deletes the authorization policy for a Client VPN endpoint. */
export const makeDeleteClientVpnEndpointAuthorizationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteClientVpnEndpointAuthorizationPolicyOperation(),
    ),
  );

/** Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the CreateClientVpnRoute action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint. */
export const makeDeleteClientVpnRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteClientVpnRouteOperation()),
  );

/** Deletes a range of customer-owned IP addresses. */
export const makeDeleteCoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCoipCidrOperation()),
  );

/** Deletes a pool of customer-owned IP (CoIP) addresses. */
export const makeDeleteCoipPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCoipPoolOperation()),
  );

/** Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway. Success means AWS accepted the request. */
export const makeDeleteCustomerGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteCustomerGatewayOperation()),
  );

/** Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC. Success means AWS accepted the request. */
export const makeDeleteDhcpOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteDhcpOptionsOperation()),
  );

/** Deletes an egress-only internet gateway. */
export const makeDeleteEgressOnlyInternetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteEgressOnlyInternetGatewayOperation()),
  );

/** Deletes the specified EC2 Fleet request. */
export const makeDeleteFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteFleetsOperation()),
  );

/** Deletes one or more flow logs. */
export const makeDeleteFlowLogs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteFlowLogsOperation()),
  );

/** Deletes the specified Amazon FPGA Image (AFI). */
export const makeDeleteFpgaImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteFpgaImageOperation()),
  );

/** Deletes the specified image usage report. */
export const makeDeleteImageUsageReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteImageUsageReportOperation()),
  );

/** Deletes the specified EC2 Instance Connect Endpoint. */
export const makeDeleteInstanceConnectEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInstanceConnectEndpointOperation()),
  );

/** Deletes the specified event window. */
export const makeDeleteInstanceEventWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInstanceEventWindowOperation()),
  );

/** Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it. Success means AWS accepted the request. */
export const makeDeleteInternetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInternetGatewayOperation()),
  );

/** Delete an IPAM. Deleting an IPAM removes all monitored data associated with the IPAM including the historical data for CIDRs. */
export const makeDeleteIpam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamOperation()),
  );

/** Delete a verification token. */
export const makeDeleteIpamExternalResourceVerificationToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamExternalResourceVerificationTokenOperation(),
    ),
  );

/** Deletes an IPAM internet registry association. Before deleting, you must remove all routing policy registrations associated with the internet registry. */
export const makeDeleteIpamInternetRegistryAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamInternetRegistryAssociationOperation(),
    ),
  );

/** Deletes an IPAM policy. */
export const makeDeleteIpamPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamPolicyOperation()),
  );

/** Delete an IPAM pool. */
export const makeDeleteIpamPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamPoolOperation()),
  );

/** Deletes an IPAM prefix list resolver. Before deleting a resolver, you must first delete all resolver targets associated with it. */
export const makeDeleteIpamPrefixListResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamPrefixListResolverOperation()),
  );

/** Deletes an IPAM prefix list resolver target. This removes the association between the resolver and the managed prefix list, stopping automatic CIDR synchronization. */
export const makeDeleteIpamPrefixListResolverTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamPrefixListResolverTargetOperation(),
    ),
  );

/** Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeDeleteIpamResourceDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamResourceDiscoveryOperation()),
  );

/** Deletes a routing policy registration for a specified CIDR prefix. */
export const makeDeleteIpamRoutingPolicyRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteIpamRoutingPolicyRegistrationOperation(),
    ),
  );

/** Delete the scope for an IPAM. You cannot delete the default scopes. */
export const makeDeleteIpamScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteIpamScopeOperation()),
  );

/** Deletes the specified key pair, by removing the public key from Amazon EC2. */
export const makeDeleteKeyPair = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteKeyPairOperation()),
  );

/** Deletes a launch template. Deleting a launch template deletes all of its versions. */
export const makeDeleteLaunchTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLaunchTemplateOperation()),
  );

/** Deletes one or more versions of a launch template. */
export const makeDeleteLaunchTemplateVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLaunchTemplateVersionsOperation()),
  );

/** Deletes the specified route from the specified local gateway route table. */
export const makeDeleteLocalGatewayRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLocalGatewayRouteOperation()),
  );

/** Deletes a local gateway route table. */
export const makeDeleteLocalGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteLocalGatewayRouteTableOperation()),
  );

/** Deletes a local gateway route table virtual interface group association. */
export const makeDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  () =>
    map(AwsOperationClient, (aws) =>
      aws.bindOperation(ec2Service)(
        deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationOperation(),
      ),
    );

/** Deletes the specified association between a VPC and local gateway route table. */
export const makeDeleteLocalGatewayRouteTableVpcAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteLocalGatewayRouteTableVpcAssociationOperation(),
    ),
  );

/** Deletes the specified local gateway virtual interface. */
export const makeDeleteLocalGatewayVirtualInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteLocalGatewayVirtualInterfaceOperation(),
    ),
  );

/** Delete the specified local gateway interface group. */
export const makeDeleteLocalGatewayVirtualInterfaceGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteLocalGatewayVirtualInterfaceGroupOperation(),
    ),
  );

/** Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources. */
export const makeDeleteManagedPrefixList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteManagedPrefixListOperation()),
  );

/** Deletes the specified metric category. Associations between the metric category and your instances are removed asynchronously. */
export const makeDeleteMetricCategory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteMetricCategoryOperation()),
  );

/** Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables. */
export const makeDeleteNatGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNatGatewayOperation()),
  );

/** Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL. Success means AWS accepted the request. */
export const makeDeleteNetworkAcl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkAclOperation()),
  );

/** Deletes the specified ingress or egress entry (rule) from the specified network ACL. Success means AWS accepted the request. */
export const makeDeleteNetworkAclEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkAclEntryOperation()),
  );

/** Deletes the specified Network Access Scope. */
export const makeDeleteNetworkInsightsAccessScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInsightsAccessScopeOperation()),
  );

/** Deletes the specified Network Access Scope analysis. */
export const makeDeleteNetworkInsightsAccessScopeAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteNetworkInsightsAccessScopeAnalysisOperation(),
    ),
  );

/** Deletes the specified network insights analysis. */
export const makeDeleteNetworkInsightsAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInsightsAnalysisOperation()),
  );

/** Deletes the specified path. */
export const makeDeleteNetworkInsightsPath = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInsightsPathOperation()),
  );

/** Deletes the specified network interface. You must detach the network interface before you can delete it. Success means AWS accepted the request. */
export const makeDeleteNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInterfaceOperation()),
  );

/** Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment. */
export const makeDeleteNetworkInterfacePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNetworkInterfacePermissionOperation()),
  );

/** Deletes one or more flex cost allocation policies. */
export const makeDeleteNetworkingFlexCostAllocationPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteNetworkingFlexCostAllocationPoliciesOperation(),
    ),
  );

/** Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. You cannot delete a placement group that is a parent of a cluster placement group. Delete the cluster placement groups first. For more information, see Placement groups in the Amazon EC2 User Guide. Success means AWS accepted the request. */
export const makeDeletePlacementGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deletePlacementGroupOperation()),
  );

/** Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. */
export const makeDeletePublicIpv4Pool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deletePublicIpv4PoolOperation()),
  );

/** Deletes the queued purchases for the specified Reserved Instances. */
export const makeDeleteQueuedReservedInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteQueuedReservedInstancesOperation()),
  );

/** Deletes the specified route from the specified route table. Success means AWS accepted the request. */
export const makeDeleteRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteOperation()),
  );

/** Deletes the specified route server. */
export const makeDeleteRouteServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteServerOperation()),
  );

/** Deletes the specified route server endpoint. */
export const makeDeleteRouteServerEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteServerEndpointOperation()),
  );

/** Deletes the specified BGP peer from a route server. */
export const makeDeleteRouteServerPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteServerPeerOperation()),
  );

/** Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table. Success means AWS accepted the request. */
export const makeDeleteRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteTableOperation()),
  );

/** Deletes a secondary network. You must delete all secondary subnets, virtual edge network gateways, and secondary network ACLs in the secondary network before you can delete the secondary network. */
export const makeDeleteSecondaryNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecondaryNetworkOperation()),
  );

/** Deletes a secondary network ACL. You must delete all associations for the secondary network ACL before you can delete it. You don't need to delete its entries first. */
export const makeDeleteSecondaryNetworkAcl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecondaryNetworkAclOperation()),
  );

/** Deletes an association between a secondary network ACL and a secondary subnet. */
export const makeDeleteSecondaryNetworkAclAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteSecondaryNetworkAclAssociationOperation(),
    ),
  );

/** Deletes one or more entries from a secondary network ACL. */
export const makeDeleteSecondaryNetworkAclEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecondaryNetworkAclEntriesOperation()),
  );

/** Deletes a secondary subnet. A secondary subnet must not contain any secondary interfaces prior to deletion. */
export const makeDeleteSecondarySubnet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecondarySubnetOperation()),
  );

/** Deletes a security group. */
export const makeDeleteSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSecurityGroupOperation()),
  );

/** Deletes the specified snapshot. Success means AWS accepted the request. */
export const makeDeleteSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSnapshotOperation()),
  );

/** Deletes the data feed for Spot Instances. Success means AWS accepted the request. */
export const makeDeleteSpotDatafeedSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSpotDatafeedSubscriptionOperation()),
  );

/** Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet. Success means AWS accepted the request. */
export const makeDeleteSubnet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSubnetOperation()),
  );

/** Deletes a subnet CIDR reservation. */
export const makeDeleteSubnetCidrReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSubnetCidrReservationOperation()),
  );

/** Deletes the specified set of tags from the specified set of resources. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTagsOperation()),
  );

/** Deletes the specified Traffic Mirror filter. */
export const makeDeleteTrafficMirrorFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorFilterOperation()),
  );

/** Deletes the specified Traffic Mirror rule. */
export const makeDeleteTrafficMirrorFilterRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorFilterRuleOperation()),
  );

/** Deletes the specified Traffic Mirror session. */
export const makeDeleteTrafficMirrorSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorSessionOperation()),
  );

/** Deletes the specified Traffic Mirror target. */
export const makeDeleteTrafficMirrorTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTrafficMirrorTargetOperation()),
  );

/** Deletes the specified transit gateway. */
export const makeDeleteTransitGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayOperation()),
  );

/** Deletes a Transit Gateway attachment for a Client VPN endpoint. The Transit Gateway owner can delete the attachment to remove the association between the Client VPN endpoint and the Transit Gateway. */
export const makeDeleteTransitGatewayClientVpnAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayClientVpnAttachmentOperation(),
    ),
  );

/** Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment. */
export const makeDeleteTransitGatewayConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayConnectOperation()),
  );

/** Deletes the specified Connect peer. */
export const makeDeleteTransitGatewayConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayConnectPeerOperation()),
  );

/** Deletes a transit gateway metering policy. */
export const makeDeleteTransitGatewayMeteringPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayMeteringPolicyOperation(),
    ),
  );

/** Deletes an entry from a transit gateway metering policy. */
export const makeDeleteTransitGatewayMeteringPolicyEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayMeteringPolicyEntryOperation(),
    ),
  );

/** Deletes the specified transit gateway multicast domain. */
export const makeDeleteTransitGatewayMulticastDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Deletes the specified network function attachment. The attachment must be in the available or pendingAcceptance state. */
export const makeDeleteTransitGatewayNetworkFunctionAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayNetworkFunctionAttachmentOperation(),
    ),
  );

/** Deletes a transit gateway peering attachment. */
export const makeDeleteTransitGatewayPeeringAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Deletes the specified transit gateway policy table. */
export const makeDeleteTransitGatewayPolicyTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayPolicyTableOperation()),
  );

/** Deletes the specified transit gateway policy table entry. */
export const makeDeleteTransitGatewayPolicyTableEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayPolicyTableEntryOperation(),
    ),
  );

/** Deletes a reference (route) to a prefix list in a specified transit gateway route table. */
export const makeDeleteTransitGatewayPrefixListReference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayPrefixListReferenceOperation(),
    ),
  );

/** Deletes the specified route from the specified transit gateway route table. */
export const makeDeleteTransitGatewayRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayRouteOperation()),
  );

/** Deletes the specified transit gateway route table. Before you can delete a transit gateway route table, you must disassociate all attachments from it by using DisassociateTransitGatewayRouteTable and wait for the disassociations to complete. You can't delete a transit gateway route table that is the default association route table or default propagation route table for the transit gateway. To change the default route tables, use ModifyTransitGateway. */
export const makeDeleteTransitGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayRouteTableOperation()),
  );

/** Advertises to the transit gateway that a transit gateway route table is deleted. */
export const makeDeleteTransitGatewayRouteTableAnnouncement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteTransitGatewayRouteTableAnnouncementOperation(),
    ),
  );

/** Deletes the specified VPC attachment. */
export const makeDeleteTransitGatewayVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTransitGatewayVpcAttachmentOperation()),
  );

/** Delete an Amazon Web Services Verified Access endpoint. */
export const makeDeleteVerifiedAccessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessEndpointOperation()),
  );

/** Delete an Amazon Web Services Verified Access group. */
export const makeDeleteVerifiedAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessGroupOperation()),
  );

/** Delete an Amazon Web Services Verified Access instance. */
export const makeDeleteVerifiedAccessInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessInstanceOperation()),
  );

/** Delete an Amazon Web Services Verified Access trust provider. */
export const makeDeleteVerifiedAccessTrustProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVerifiedAccessTrustProviderOperation()),
  );

/** Deletes a virtual edge network gateway. A virtual edge network gateway must not have any route tables or allowed advertisements prior to deletion. */
export const makeDeleteVirtualEdgeNetworkGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVirtualEdgeNetworkGatewayOperation()),
  );

/** Deletes an allowed advertisement from a virtual edge network gateway. */
export const makeDeleteVirtualEdgeNetworkGatewayAllowedAdvertisement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVirtualEdgeNetworkGatewayAllowedAdvertisementOperation(),
    ),
  );

/** Deletes a virtual edge network gateway route table. A route table must not have any route table associations prior to deletion. You don't need to delete the routes in the route table first. */
export const makeDeleteVirtualEdgeNetworkGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVirtualEdgeNetworkGatewayRouteTableOperation(),
    ),
  );

/** Deletes an association between a virtual edge network gateway route table and a secondary subnet. */
export const makeDeleteVirtualEdgeNetworkGatewayRouteTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVirtualEdgeNetworkGatewayRouteTableAssociationOperation(),
    ),
  );

/** Deletes one or more static routes from a virtual edge network gateway route table. */
export const makeDeleteVirtualEdgeNetworkGatewayRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVirtualEdgeNetworkGatewayRoutesOperation(),
    ),
  );

/** Deletes a virtual edge network route server peer. */
export const makeDeleteVirtualEdgeNetworkRouteServerPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVirtualEdgeNetworkRouteServerPeerOperation(),
    ),
  );

/** Deletes the specified EBS volume. The volume must be in the available state (not attached to an instance). Success means AWS accepted the request. */
export const makeDeleteVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVolumeOperation()),
  );

/** Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on. When you delete the VPC, it deletes the default security group, network ACL, and route table for the VPC. Success means AWS accepted the request. */
export const makeDeleteVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcOperation()),
  );

/** Delete a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeDeleteVpcBlockPublicAccessExclusion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVpcBlockPublicAccessExclusionOperation(),
    ),
  );

/** Deletes a VPC Encryption Control configuration. This removes the encryption policy enforcement from the specified VPC. */
export const makeDeleteVpcEncryptionControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcEncryptionControlOperation()),
  );

/** Deletes the specified VPC endpoint connection notifications. */
export const makeDeleteVpcEndpointConnectionNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVpcEndpointConnectionNotificationsOperation(),
    ),
  );

/** Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any Available or PendingAcceptance interface endpoint connections that are attached to the service. */
export const makeDeleteVpcEndpointServiceConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deleteVpcEndpointServiceConfigurationsOperation(),
    ),
  );

/** Deletes the specified VPC endpoints. */
export const makeDeleteVpcEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcEndpointsOperation()),
  );

/** Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the active state. The owner of the requester VPC can delete a VPC peering connection in the pending-acceptance state. You cannot delete a VPC peering connection that's in the failed or rejected state. */
export const makeDeleteVpcPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcPeeringConnectionOperation()),
  );

/** Deletes the specified VPN concentrator. */
export const makeDeleteVpnConcentrator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnConcentratorOperation()),
  );

/** Deletes the specified VPN connection. Success means AWS accepted the request. */
export const makeDeleteVpnConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnConnectionOperation()),
  );

/** Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway. Success means AWS accepted the request. */
export const makeDeleteVpnConnectionRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnConnectionRouteOperation()),
  );

/** Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network. Success means AWS accepted the request. */
export const makeDeleteVpnGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpnGatewayOperation()),
  );

/** Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. */
export const makeDeprovisionByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionByoipCidrOperation()),
  );

/** Deprovisions your Autonomous System Number (ASN) from your Amazon Web Services account. This action can only be called after any BYOIP CIDR associations are removed from your Amazon Web Services account with DisassociateIpamByoasn. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeDeprovisionIpamByoasn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionIpamByoasnOperation()),
  );

/** Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see Deprovision pool CIDRs in the Amazon VPC IPAM User Guide. */
export const makeDeprovisionIpamPoolCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionIpamPoolCidrOperation()),
  );

/** Deprovision a CIDR from a public IPv4 pool. */
export const makeDeprovisionPublicIpv4PoolCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deprovisionPublicIpv4PoolCidrOperation()),
  );

/** Deregisters the specified AMI. A deregistered AMI can't be used to launch new instances. */
export const makeDeregisterImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deregisterImageOperation()),
  );

/** Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region. */
export const makeDeregisterInstanceEventNotificationAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deregisterInstanceEventNotificationAttributesOperation(),
    ),
  );

/** Deregisters the specified members (network interfaces) from the transit gateway multicast group. */
export const makeDeregisterTransitGatewayMulticastGroupMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deregisterTransitGatewayMulticastGroupMembersOperation(),
    ),
  );

/** Deregisters the specified sources (network interfaces) from the transit gateway multicast group. */
export const makeDeregisterTransitGatewayMulticastGroupSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      deregisterTransitGatewayMulticastGroupSourcesOperation(),
    ),
  );

/** Describes attributes of your Amazon Web Services account. The following are the supported account attributes: */
export const makeDescribeAccountAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAccountAttributesOperation()),
  );

/** Describes the account-level VPC Encryption Control configuration for your account. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements. */
export const makeDescribeAccountVpcEncryptionControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeAccountVpcEncryptionControlOperation(),
    ),
  );

/** Describes an Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. This call returns one page. Use describeAddressTransfersPages to read subsequent pages. */
export const makeDescribeAddressTransfers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressTransfersOperation()),
  );

/** Describes the specified Elastic IP addresses or all of your Elastic IP addresses. */
export const makeDescribeAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressesOperation()),
  );

/** Describes the attributes of the specified Elastic IP addresses. For requirements, see Using reverse DNS for email applications. This call returns one page. Use describeAddressesAttributePages to read subsequent pages. */
export const makeDescribeAddressesAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressesAttributeOperation()),
  );

/** Describes the longer ID format settings for all resource types in a specific Region. This request is useful for performing a quick audit to determine whether a specific Region is fully opted in for longer IDs (17-character IDs). */
export const makeDescribeAggregateIdFormat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAggregateIdFormatOperation()),
  );

/** Describes the aggregated application health status for the specified instances. The following rules apply: */
export const makeDescribeApplicationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeApplicationStatusOperation()),
  );

/** Describes the associations for one or more application status checks. For more information, see Application status checks. To avoid timeouts and retrieve complete results, use the pagination parameters. */
export const makeDescribeApplicationStatusCheckAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeApplicationStatusCheckAssociationsOperation(),
    ),
  );

/** Describes application status checks, including configuration details such as protocol, port, path, thresholds, and associations. Results are paginated. Use the NextToken parameter to retrieve additional results. The following rules apply: */
export const makeDescribeApplicationStatusChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeApplicationStatusChecksOperation()),
  );

/** Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you. */
export const makeDescribeAvailabilityZones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAvailabilityZonesOperation()),
  );

/** Describes the current Infrastructure Performance metric subscriptions. This call returns one page. Use describeAwsNetworkPerformanceMetricSubscriptionsPages to read subsequent pages. */
export const makeDescribeAwsNetworkPerformanceMetricSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeAwsNetworkPerformanceMetricSubscriptionsOperation(),
    ),
  );

/** Describes the specified bundle tasks or all of your bundle tasks. */
export const makeDescribeBundleTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeBundleTasksOperation()),
  );

/** Describes the IP address ranges that were provisioned for use with Amazon Web Services resources through through bring your own IP addresses (BYOIP). This call returns one page. Use describeByoipCidrsPages to read subsequent pages. */
export const makeDescribeByoipCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeByoipCidrsOperation()),
  );

/** Describes the events for the specified Capacity Block extension during the specified time. This call returns one page. Use describeCapacityBlockExtensionHistoryPages to read subsequent pages. */
export const makeDescribeCapacityBlockExtensionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityBlockExtensionHistoryOperation(),
    ),
  );

/** Describes Capacity Block extension offerings available for purchase in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityBlockExtensionOfferingsPages to read subsequent pages. */
export const makeDescribeCapacityBlockExtensionOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityBlockExtensionOfferingsOperation(),
    ),
  );

/** Describes Capacity Block offerings available for purchase in the Amazon Web Services Region that you're currently using. With Capacity Blocks, you can purchase a specific GPU instance type or EC2 UltraServer for a period of time. This call returns one page. Use describeCapacityBlockOfferingsPages to read subsequent pages. */
export const makeDescribeCapacityBlockOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityBlockOfferingsOperation()),
  );

/** Describes the availability of capacity for the specified Capacity blocks, or all of your Capacity Blocks. This call returns one page. Use describeCapacityBlockStatusPages to read subsequent pages. */
export const makeDescribeCapacityBlockStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityBlockStatusOperation()),
  );

/** Describes details about Capacity Blocks in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityBlocksPages to read subsequent pages. */
export const makeDescribeCapacityBlocks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityBlocksOperation()),
  );

/** Describes one or more Capacity Manager data export configurations. Returns information about export settings, delivery status, and recent export activity. This call returns one page. Use describeCapacityManagerDataExportsPages to read subsequent pages. */
export const makeDescribeCapacityManagerDataExports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityManagerDataExportsOperation(),
    ),
  );

/** Describes a request to assign the billing of the unused capacity of a Capacity Reservation. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. This call returns one page. Use describeCapacityReservationBillingRequestsPages to read subsequent pages. */
export const makeDescribeCapacityReservationBillingRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationBillingRequestsOperation(),
    ),
  );

/** Describes one or more Capacity Reservation cancellation quotes. The results describe only the quotes that you have previously generated by using the CreateCapacityReservationCancellationQuote action. */
export const makeDescribeCapacityReservationCancellationQuotes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationCancellationQuotesOperation(),
    ),
  );

/** Describes one or more Capacity Reservation date change quotes that you generated by using the CreateCapacityReservationDateChangeQuote operation. This call returns one page. Use describeCapacityReservationDateChangeQuotesPages to read subsequent pages. */
export const makeDescribeCapacityReservationDateChangeQuotes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationDateChangeQuotesOperation(),
    ),
  );

/** Describes one or more Capacity Reservation Fleets. This call returns one page. Use describeCapacityReservationFleetsPages to read subsequent pages. */
export const makeDescribeCapacityReservationFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityReservationFleetsOperation()),
  );

/** Describes a tree-based hierarchy that represents the physical host placement of your pending or active Capacity Reservations within an Availability Zone or Local Zone. You can use this information to determine the relative proximity of your capacity within the Amazon Web Services network before it is launched and use this information to allocate capacity together to support your tightly coupled workloads. */
export const makeDescribeCapacityReservationTopology = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeCapacityReservationTopologyOperation(),
    ),
  );

/** Describes one or more of your Capacity Reservations. The results describe only the Capacity Reservations in the Amazon Web Services Region that you're currently using. This call returns one page. Use describeCapacityReservationsPages to read subsequent pages. */
export const makeDescribeCapacityReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCapacityReservationsOperation()),
  );

/** Describes one or more of your carrier gateways. This call returns one page. Use describeCarrierGatewaysPages to read subsequent pages. */
export const makeDescribeCarrierGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCarrierGatewaysOperation()),
  );

/** This action is deprecated. This call returns one page. Use describeClassicLinkInstancesPages to read subsequent pages. */
export const makeDescribeClassicLinkInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClassicLinkInstancesOperation()),
  );

/** Describes the authorization rules for a specified Client VPN endpoint. This call returns one page. Use describeClientVpnAuthorizationRulesPages to read subsequent pages. */
export const makeDescribeClientVpnAuthorizationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeClientVpnAuthorizationRulesOperation(),
    ),
  );

/** Describes active client connections and connections that have been terminated within the last 60 minutes for the specified Client VPN endpoint. This call returns one page. Use describeClientVpnConnectionsPages to read subsequent pages. */
export const makeDescribeClientVpnConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnConnectionsOperation()),
  );

/** Describes one or more Client VPN endpoints in the account. This call returns one page. Use describeClientVpnEndpointsPages to read subsequent pages. */
export const makeDescribeClientVpnEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnEndpointsOperation()),
  );

/** Describes the routes for the specified Client VPN endpoint. This call returns one page. Use describeClientVpnRoutesPages to read subsequent pages. */
export const makeDescribeClientVpnRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnRoutesOperation()),
  );

/** Describes the target networks associated with the specified Client VPN endpoint. This call returns one page. Use describeClientVpnTargetNetworksPages to read subsequent pages. */
export const makeDescribeClientVpnTargetNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeClientVpnTargetNetworksOperation()),
  );

/** Describes the specified customer-owned address pools or all of your customer-owned address pools. This call returns one page. Use describeCoipPoolsPages to read subsequent pages. */
export const makeDescribeCoipPools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCoipPoolsOperation()),
  );

/** Describes the specified conversion tasks or all your conversion tasks. For more information, see the VM Import/Export User Guide. */
export const makeDescribeConversionTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeConversionTasksOperation()),
  );

/** Describes one or more of your VPN customer gateways. */
export const makeDescribeCustomerGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeCustomerGatewaysOperation()),
  );

/** Describes the metadata of an account status report, including the status of the report. */
export const makeDescribeDeclarativePoliciesReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeDeclarativePoliciesReportsOperation(),
    ),
  );

/** Describes your DHCP option sets. The default is to describe all your DHCP option sets. Alternatively, you can specify specific DHCP option set IDs or filter the results to include only the DHCP option sets that match specific criteria. This call returns one page. Use describeDhcpOptionsPages to read subsequent pages. */
export const makeDescribeDhcpOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeDhcpOptionsOperation()),
  );

/** Describes your egress-only internet gateways. The default is to describe all your egress-only internet gateways. Alternatively, you can specify specific egress-only internet gateway IDs or filter the results to include only the egress-only internet gateways that match specific criteria. This call returns one page. Use describeEgressOnlyInternetGatewaysPages to read subsequent pages. */
export const makeDescribeEgressOnlyInternetGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeEgressOnlyInternetGatewaysOperation(),
    ),
  );

/** Amazon Elastic Graphics reached end of life on January 8, 2024. */
export const makeDescribeElasticGpus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeElasticGpusOperation()),
  );

/** Describes the specified export image tasks or all of your export image tasks. This call returns one page. Use describeExportImageTasksPages to read subsequent pages. */
export const makeDescribeExportImageTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeExportImageTasksOperation()),
  );

/** Describes the specified export instance tasks or all of your export instance tasks. */
export const makeDescribeExportTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeExportTasksOperation()),
  );

/** Describe details for Windows AMIs that are configured for Windows fast launch. This call returns one page. Use describeFastLaunchImagesPages to read subsequent pages. */
export const makeDescribeFastLaunchImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFastLaunchImagesOperation()),
  );

/** Describes the state of fast snapshot restores for your snapshots. This call returns one page. Use describeFastSnapshotRestoresPages to read subsequent pages. */
export const makeDescribeFastSnapshotRestores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFastSnapshotRestoresOperation()),
  );

/** Describes the events for the specified EC2 Fleet during the specified time. */
export const makeDescribeFleetHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFleetHistoryOperation()),
  );

/** Describes the running instances for the specified EC2 Fleet. */
export const makeDescribeFleetInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFleetInstancesOperation()),
  );

/** Describes the specified EC2 Fleet or all of your EC2 Fleets. This call returns one page. Use describeFleetsPages to read subsequent pages. */
export const makeDescribeFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFleetsOperation()),
  );

/** Describes one or more flow logs. This call returns one page. Use describeFlowLogsPages to read subsequent pages. */
export const makeDescribeFlowLogs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFlowLogsOperation()),
  );

/** Describes the specified attribute of the specified Amazon FPGA Image (AFI). */
export const makeDescribeFpgaImageAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFpgaImageAttributeOperation()),
  );

/** Describes the Amazon FPGA Images (AFIs) available to you. These include public AFIs, private AFIs that you own, and AFIs owned by other Amazon Web Services accounts for which you have load permissions. This call returns one page. Use describeFpgaImagesPages to read subsequent pages. */
export const makeDescribeFpgaImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeFpgaImagesOperation()),
  );

/** Describes the Dedicated Host reservations that are available to purchase. This call returns one page. Use describeHostReservationOfferingsPages to read subsequent pages. */
export const makeDescribeHostReservationOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeHostReservationOfferingsOperation()),
  );

/** Describes reservations that are associated with Dedicated Hosts in your account. This call returns one page. Use describeHostReservationsPages to read subsequent pages. */
export const makeDescribeHostReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeHostReservationsOperation()),
  );

/** Describes the specified Dedicated Hosts or all your Dedicated Hosts. This call returns one page. Use describeHostsPages to read subsequent pages. */
export const makeDescribeHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeHostsOperation()),
  );

/** Describes your IAM instance profile associations. This call returns one page. Use describeIamInstanceProfileAssociationsPages to read subsequent pages. */
export const makeDescribeIamInstanceProfileAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIamInstanceProfileAssociationsOperation(),
    ),
  );

/** Describes the ID format settings for your resources on a per-Region basis, for example, to view which resource types are enabled for longer IDs. This request only returns information about resource types whose ID formats can be modified; it does not return information about other resource types. */
export const makeDescribeIdFormat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIdFormatOperation()),
  );

/** Describes the ID format settings for resources for the specified IAM user, IAM role, or root user. For example, you can view the resource types that are enabled for longer IDs. This request only returns information about resource types whose ID formats can be modified; it does not return information about other resource types. For more information, see Resource IDs in the Amazon Elastic Compute Cloud User Guide. */
export const makeDescribeIdentityIdFormat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIdentityIdFormatOperation()),
  );

/** Describes the specified attribute of the specified AMI. You can specify only one attribute at a time. */
export const makeDescribeImageAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageAttributeOperation()),
  );

/** Describes your Amazon Web Services resources that are referencing the specified images. This call returns one page. Use describeImageReferencesPages to read subsequent pages. */
export const makeDescribeImageReferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageReferencesOperation()),
  );

/** Describes the entries in image usage reports, showing how your images are used across other Amazon Web Services accounts. This call returns one page. Use describeImageUsageReportEntriesPages to read subsequent pages. */
export const makeDescribeImageUsageReportEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageUsageReportEntriesOperation()),
  );

/** Describes the configuration and status of image usage reports, filtered by report IDs or image IDs. This call returns one page. Use describeImageUsageReportsPages to read subsequent pages. */
export const makeDescribeImageUsageReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImageUsageReportsOperation()),
  );

/** Describes the specified images (AMIs, AKIs, and ARIs) available to you or all of the images available to you. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImagesOperation()),
  );

/** Displays details about an import virtual machine or import snapshot tasks that are already created. This call returns one page. Use describeImportImageTasksPages to read subsequent pages. */
export const makeDescribeImportImageTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImportImageTasksOperation()),
  );

/** Describes your import snapshot tasks. This call returns one page. Use describeImportSnapshotTasksPages to read subsequent pages. */
export const makeDescribeImportSnapshotTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeImportSnapshotTasksOperation()),
  );

/** Describes the specified attribute of the specified instance. You can specify only one attribute at a time. Available attributes include SQL license exemption configuration for instances registered with the SQL LE service. */
export const makeDescribeInstanceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceAttributeOperation()),
  );

/** Describes the specified EC2 Instance Connect Endpoints or all EC2 Instance Connect Endpoints. This call returns one page. Use describeInstanceConnectEndpointsPages to read subsequent pages. */
export const makeDescribeInstanceConnectEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceConnectEndpointsOperation()),
  );

/** Describes the credit option for CPU usage of the specified burstable performance instances. The credit options are standard and unlimited. This call returns one page. Use describeInstanceCreditSpecificationsPages to read subsequent pages. */
export const makeDescribeInstanceCreditSpecifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeInstanceCreditSpecificationsOperation(),
    ),
  );

/** Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region. */
export const makeDescribeInstanceEventNotificationAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeInstanceEventNotificationAttributesOperation(),
    ),
  );

/** Describes the specified event windows or all event windows. This call returns one page. Use describeInstanceEventWindowsPages to read subsequent pages. */
export const makeDescribeInstanceEventWindows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceEventWindowsOperation()),
  );

/** Describes the AMI that was used to launch an instance, even if the AMI is deprecated, deregistered, made private (no longer public or shared with your account), or not allowed. This call returns one page. Use describeInstanceImageMetadataPages to read subsequent pages. */
export const makeDescribeInstanceImageMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceImageMetadataOperation()),
  );

/** Describes the historical SQL Server High Availability states for Amazon EC2 instances that are enabled for Amazon EC2 High Availability for SQL Server monitoring. */
export const makeDescribeInstanceSqlHaHistoryStates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeInstanceSqlHaHistoryStatesOperation(),
    ),
  );

/** Describes the SQL Server High Availability states for Amazon EC2 instances that are enabled for Amazon EC2 High Availability for SQL Server monitoring. */
export const makeDescribeInstanceSqlHaStates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceSqlHaStatesOperation()),
  );

/** Describes the status of the specified instances or all of your instances. By default, only running instances are described, unless you specifically indicate to return the status of all instances. This call returns one page. Use describeInstanceStatusPages to read subsequent pages. */
export const makeDescribeInstanceStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceStatusOperation()),
  );

/** Describes a tree-based hierarchy that represents the physical host placement of your EC2 instances within an Availability Zone or Local Zone. You can use this information to determine the relative proximity of your EC2 instances within the Amazon Web Services network to support your tightly coupled workloads. This call returns one page. Use describeInstanceTopologyPages to read subsequent pages. */
export const makeDescribeInstanceTopology = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceTopologyOperation()),
  );

/** Lists the instance types that are offered for the specified location. If no location is specified, the default is to list the instance types that are offered in the current Region. This call returns one page. Use describeInstanceTypeOfferingsPages to read subsequent pages. */
export const makeDescribeInstanceTypeOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceTypeOfferingsOperation()),
  );

/** Describes the specified instance types. By default, all instance types for the current Region are described. Alternatively, you can filter the results. To include instance types that are not supported in the current Region, set IncludeUnsupportedInRegion to true. This call returns one page. Use describeInstanceTypesPages to read subsequent pages. */
export const makeDescribeInstanceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstanceTypesOperation()),
  );

/** Describes the specified instances or all instances. This call returns one page. Use describeInstancesPages to read subsequent pages. */
export const makeDescribeInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInstancesOperation()),
  );

/** Describes your internet gateways. The default is to describe all your internet gateways. Alternatively, you can specify specific internet gateway IDs or filter the results to include only the internet gateways that match specific criteria. This call returns one page. Use describeInternetGatewaysPages to read subsequent pages. */
export const makeDescribeInternetGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInternetGatewaysOperation()),
  );

/** Describes your Autonomous System Numbers (ASNs), their provisioning statuses, and the BYOIP CIDRs with which they are associated. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeDescribeIpamByoasn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamByoasnOperation()),
  );

/** Describe verification tokens. */
export const makeDescribeIpamExternalResourceVerificationTokens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamExternalResourceVerificationTokensOperation(),
    ),
  );

/** Describes one or more IPAM internet registry associations. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeDescribeIpamInternetRegistryAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamInternetRegistryAssociationsOperation(),
    ),
  );

/** Describes one or more IPAM policies. */
export const makeDescribeIpamPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPoliciesOperation()),
  );

/** Describes IPAM pool allocations. You can describe all allocations owned by you across all pools, or you can describe specific allocations by ID. This call returns one page. Use describeIpamPoolAllocationsPages to read subsequent pages. */
export const makeDescribeIpamPoolAllocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPoolAllocationsOperation()),
  );

/** Get information about your IPAM pools. This call returns one page. Use describeIpamPoolsPages to read subsequent pages. */
export const makeDescribeIpamPools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPoolsOperation()),
  );

/** Describes one or more IPAM prefix list resolver Targets. Use this operation to view the configuration and status of resolver targets. This call returns one page. Use describeIpamPrefixListResolverTargetsPages to read subsequent pages. */
export const makeDescribeIpamPrefixListResolverTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamPrefixListResolverTargetsOperation(),
    ),
  );

/** Describes one or more IPAM prefix list resolvers. Use this operation to view the configuration, status, and properties of your resolvers. This call returns one page. Use describeIpamPrefixListResolversPages to read subsequent pages. */
export const makeDescribeIpamPrefixListResolvers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamPrefixListResolversOperation()),
  );

/** Describes IPAM resource discoveries. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. This call returns one page. Use describeIpamResourceDiscoveriesPages to read subsequent pages. */
export const makeDescribeIpamResourceDiscoveries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamResourceDiscoveriesOperation()),
  );

/** Describes resource discovery association with an Amazon VPC IPAM. An associated resource discovery is a resource discovery that has been associated with an IPAM.. This call returns one page. Use describeIpamResourceDiscoveryAssociationsPages to read subsequent pages. */
export const makeDescribeIpamResourceDiscoveryAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeIpamResourceDiscoveryAssociationsOperation(),
    ),
  );

/** Get information about your IPAM scopes. This call returns one page. Use describeIpamScopesPages to read subsequent pages. */
export const makeDescribeIpamScopes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamScopesOperation()),
  );

/** Get information about your IPAM pools. This call returns one page. Use describeIpamsPages to read subsequent pages. */
export const makeDescribeIpams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpamsOperation()),
  );

/** Describes your IPv6 address pools. This call returns one page. Use describeIpv6PoolsPages to read subsequent pages. */
export const makeDescribeIpv6Pools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeIpv6PoolsOperation()),
  );

/** Describes the specified key pairs or all of your key pairs. */
export const makeDescribeKeyPairs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeKeyPairsOperation()),
  );

/** Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account. This call returns one page. Use describeLaunchTemplateVersionsPages to read subsequent pages. */
export const makeDescribeLaunchTemplateVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLaunchTemplateVersionsOperation()),
  );

/** Describes one or more launch templates. This call returns one page. Use describeLaunchTemplatesPages to read subsequent pages. */
export const makeDescribeLaunchTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLaunchTemplatesOperation()),
  );

/** Describes the associations between virtual interface groups and local gateway route tables. This call returns one page. Use describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsPages to read subsequent pages. */
export const makeDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations =
  () =>
    map(AwsOperationClient, (aws) =>
      aws.bindOperation(ec2Service)(
        describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsOperation(),
      ),
    );

/** Describes the specified associations between VPCs and local gateway route tables. This call returns one page. Use describeLocalGatewayRouteTableVpcAssociationsPages to read subsequent pages. */
export const makeDescribeLocalGatewayRouteTableVpcAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeLocalGatewayRouteTableVpcAssociationsOperation(),
    ),
  );

/** Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results. This call returns one page. Use describeLocalGatewayRouteTablesPages to read subsequent pages. */
export const makeDescribeLocalGatewayRouteTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLocalGatewayRouteTablesOperation()),
  );

/** Describes the specified local gateway virtual interface groups. This call returns one page. Use describeLocalGatewayVirtualInterfaceGroupsPages to read subsequent pages. */
export const makeDescribeLocalGatewayVirtualInterfaceGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeLocalGatewayVirtualInterfaceGroupsOperation(),
    ),
  );

/** Describes the specified local gateway virtual interfaces. This call returns one page. Use describeLocalGatewayVirtualInterfacesPages to read subsequent pages. */
export const makeDescribeLocalGatewayVirtualInterfaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeLocalGatewayVirtualInterfacesOperation(),
    ),
  );

/** Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results. This call returns one page. Use describeLocalGatewaysPages to read subsequent pages. */
export const makeDescribeLocalGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLocalGatewaysOperation()),
  );

/** Describes the lock status for a snapshot. */
export const makeDescribeLockedSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeLockedSnapshotsOperation()),
  );

/** Describes the specified EC2 Mac Dedicated Host or all of your EC2 Mac Dedicated Hosts. This call returns one page. Use describeMacHostsPages to read subsequent pages. */
export const makeDescribeMacHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMacHostsOperation()),
  );

/** Describes a System Integrity Protection (SIP) modification task or volume ownership delegation task for an Amazon EC2 Mac instance. For more information, see Configure SIP for Amazon EC2 instances in the Amazon EC2 User Guide. This call returns one page. Use describeMacModificationTasksPages to read subsequent pages. */
export const makeDescribeMacModificationTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMacModificationTasksOperation()),
  );

/** Describes your managed prefix lists and any Amazon Web Services-managed prefix lists. This call returns one page. Use describeManagedPrefixListsPages to read subsequent pages. */
export const makeDescribeManagedPrefixLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeManagedPrefixListsOperation()),
  );

/** Describes the specified metric categories, or all of your metric categories. This call returns one page. Use describeMetricCategoriesPages to read subsequent pages. */
export const makeDescribeMetricCategories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMetricCategoriesOperation()),
  );

/** This action is deprecated. This call returns one page. Use describeMovingAddressesPages to read subsequent pages. */
export const makeDescribeMovingAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeMovingAddressesOperation()),
  );

/** Describes your NAT gateways. The default is to describe all your NAT gateways. Alternatively, you can specify specific NAT gateway IDs or filter the results to include only the NAT gateways that match specific criteria. This call returns one page. Use describeNatGatewaysPages to read subsequent pages. */
export const makeDescribeNatGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNatGatewaysOperation()),
  );

/** Describes your network ACLs. The default is to describe all your network ACLs. Alternatively, you can specify specific network ACL IDs or filter the results to include only the network ACLs that match specific criteria. This call returns one page. Use describeNetworkAclsPages to read subsequent pages. */
export const makeDescribeNetworkAcls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkAclsOperation()),
  );

/** Describes the specified Network Access Scope analyses. This call returns one page. Use describeNetworkInsightsAccessScopeAnalysesPages to read subsequent pages. */
export const makeDescribeNetworkInsightsAccessScopeAnalyses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkInsightsAccessScopeAnalysesOperation(),
    ),
  );

/** Describes the specified Network Access Scopes. This call returns one page. Use describeNetworkInsightsAccessScopesPages to read subsequent pages. */
export const makeDescribeNetworkInsightsAccessScopes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkInsightsAccessScopesOperation(),
    ),
  );

/** Describes one or more of your network insights analyses. This call returns one page. Use describeNetworkInsightsAnalysesPages to read subsequent pages. */
export const makeDescribeNetworkInsightsAnalyses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInsightsAnalysesOperation()),
  );

/** Describes one or more of your paths. This call returns one page. Use describeNetworkInsightsPathsPages to read subsequent pages. */
export const makeDescribeNetworkInsightsPaths = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInsightsPathsOperation()),
  );

/** Describes a network interface attribute. You can specify only one attribute at a time. */
export const makeDescribeNetworkInterfaceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInterfaceAttributeOperation()),
  );

/** Describes the permissions for your network interfaces. This call returns one page. Use describeNetworkInterfacePermissionsPages to read subsequent pages. */
export const makeDescribeNetworkInterfacePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkInterfacePermissionsOperation(),
    ),
  );

/** Describes the specified network interfaces or all your network interfaces. This call returns one page. Use describeNetworkInterfacesPages to read subsequent pages. */
export const makeDescribeNetworkInterfaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInterfacesOperation()),
  );

/** Describes one or more of your flex cost allocation policies. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use describeNetworkingFlexCostAllocationPoliciesPages to read subsequent pages. */
export const makeDescribeNetworkingFlexCostAllocationPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkingFlexCostAllocationPoliciesOperation(),
    ),
  );

/** Describes the associations between your flex cost allocation policies and network resources. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use describeNetworkingFlexCostAllocationPolicyAssociationsPages to read subsequent pages. */
export const makeDescribeNetworkingFlexCostAllocationPolicyAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeNetworkingFlexCostAllocationPolicyAssociationsOperation(),
    ),
  );

/** Describes the Outposts link aggregation groups (LAGs). */
export const makeDescribeOutpostLags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeOutpostLagsOperation()),
  );

/** Describes the specified placement groups or all of your placement groups. */
export const makeDescribePlacementGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePlacementGroupsOperation()),
  );

/** Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service. This call returns one page. Use describePrefixListsPages to read subsequent pages. */
export const makeDescribePrefixLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePrefixListsOperation()),
  );

/** Describes the ID format settings for the root user and all IAM roles and IAM users that have explicitly specified a longer ID (17-character ID) preference. This call returns one page. Use describePrincipalIdFormatPages to read subsequent pages. */
export const makeDescribePrincipalIdFormat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePrincipalIdFormatOperation()),
  );

/** Describes the specified IPv4 address pools. This call returns one page. Use describePublicIpv4PoolsPages to read subsequent pages. */
export const makeDescribePublicIpv4Pools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describePublicIpv4PoolsOperation()),
  );

/** Describes the Regions that are enabled for your account, or all Regions. */
export const makeDescribeRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRegionsOperation()),
  );

/** Describes a root volume replacement task. For more information, see Replace a root volume in the Amazon EC2 User Guide. This call returns one page. Use describeReplaceRootVolumeTasksPages to read subsequent pages. */
export const makeDescribeReplaceRootVolumeTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeReplaceRootVolumeTasksOperation()),
  );

/** Describes one or more of the Reserved Instances that you purchased. */
export const makeDescribeReservedInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeReservedInstancesOperation()),
  );

/** Describes your account's Reserved Instance listings in the Reserved Instance Marketplace. */
export const makeDescribeReservedInstancesListings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeReservedInstancesListingsOperation()),
  );

/** Describes the modifications made to your Reserved Instances. If no parameter is specified, information about all your Reserved Instances modification requests is returned. If a modification ID is specified, only information about the specific modification is returned. This call returns one page. Use describeReservedInstancesModificationsPages to read subsequent pages. */
export const makeDescribeReservedInstancesModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeReservedInstancesModificationsOperation(),
    ),
  );

/** Describes Reserved Instance offerings that are available for purchase. With Reserved Instances, you purchase the right to launch instances for a period of time. During that time period, you do not receive insufficient capacity errors, and you pay a lower usage rate than the rate charged for On-Demand instances for the actual time used. This call returns one page. Use describeReservedInstancesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedInstancesOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeReservedInstancesOfferingsOperation(),
    ),
  );

/** Describes one or more route server endpoints. This call returns one page. Use describeRouteServerEndpointsPages to read subsequent pages. */
export const makeDescribeRouteServerEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteServerEndpointsOperation()),
  );

/** Describes one or more route server peers. This call returns one page. Use describeRouteServerPeersPages to read subsequent pages. */
export const makeDescribeRouteServerPeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteServerPeersOperation()),
  );

/** Describes one or more route servers. This call returns one page. Use describeRouteServersPages to read subsequent pages. */
export const makeDescribeRouteServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteServersOperation()),
  );

/** Describes your route tables. The default is to describe all your route tables. Alternatively, you can specify specific route table IDs or filter the results to include only the route tables that match specific criteria. This call returns one page. Use describeRouteTablesPages to read subsequent pages. */
export const makeDescribeRouteTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteTablesOperation()),
  );

/** Finds available schedules that meet the specified criteria. This call returns one page. Use describeScheduledInstanceAvailabilityPages to read subsequent pages. */
export const makeDescribeScheduledInstanceAvailability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeScheduledInstanceAvailabilityOperation(),
    ),
  );

/** Describes the specified Scheduled Instances or all your Scheduled Instances. This call returns one page. Use describeScheduledInstancesPages to read subsequent pages. */
export const makeDescribeScheduledInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeScheduledInstancesOperation()),
  );

/** Describes one or more of your secondary interfaces. This call returns one page. Use describeSecondaryInterfacesPages to read subsequent pages. */
export const makeDescribeSecondaryInterfaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondaryInterfacesOperation()),
  );

/** Describes one or more secondary network ACL associations. This call returns one page. Use describeSecondaryNetworkAclAssociationsPages to read subsequent pages. */
export const makeDescribeSecondaryNetworkAclAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeSecondaryNetworkAclAssociationsOperation(),
    ),
  );

/** Describes the entries in your secondary network ACLs. This call returns one page. Use describeSecondaryNetworkAclEntriesPages to read subsequent pages. */
export const makeDescribeSecondaryNetworkAclEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeSecondaryNetworkAclEntriesOperation(),
    ),
  );

/** Describes one or more secondary network ACLs. This call returns one page. Use describeSecondaryNetworkAclsPages to read subsequent pages. */
export const makeDescribeSecondaryNetworkAcls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondaryNetworkAclsOperation()),
  );

/** Describes one or more secondary networks. This call returns one page. Use describeSecondaryNetworksPages to read subsequent pages. */
export const makeDescribeSecondaryNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondaryNetworksOperation()),
  );

/** Describes one or more of your secondary subnets. This call returns one page. Use describeSecondarySubnetsPages to read subsequent pages. */
export const makeDescribeSecondarySubnets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecondarySubnetsOperation()),
  );

/** Describes the VPCs on the other side of a VPC peering or Transit Gateway connection that are referencing the security groups you've specified in this request. */
export const makeDescribeSecurityGroupReferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupReferencesOperation()),
  );

/** Describes one or more of your security group rules. This call returns one page. Use describeSecurityGroupRulesPages to read subsequent pages. */
export const makeDescribeSecurityGroupRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupRulesOperation()),
  );

/** Describes security group VPC associations made with AssociateSecurityGroupVpc. This call returns one page. Use describeSecurityGroupVpcAssociationsPages to read subsequent pages. */
export const makeDescribeSecurityGroupVpcAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeSecurityGroupVpcAssociationsOperation(),
    ),
  );

/** Describes the specified security groups or all of your security groups. This call returns one page. Use describeSecurityGroupsPages to read subsequent pages. */
export const makeDescribeSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupsOperation()),
  );

/** Describes the Outpost service link virtual interfaces. */
export const makeDescribeServiceLinkVirtualInterfaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeServiceLinkVirtualInterfacesOperation(),
    ),
  );

/** Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time. */
export const makeDescribeSnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSnapshotAttributeOperation()),
  );

/** Describes the storage tier status of one or more Amazon EBS snapshots. This call returns one page. Use describeSnapshotTierStatusPages to read subsequent pages. */
export const makeDescribeSnapshotTierStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSnapshotTierStatusOperation()),
  );

/** Describes the specified EBS snapshots available to you or all of the EBS snapshots available to you. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSnapshotsOperation()),
  );

/** Describes the data feed for Spot Instances. For more information, see Spot Instance data feed in the Amazon EC2 User Guide. */
export const makeDescribeSpotDatafeedSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotDatafeedSubscriptionOperation()),
  );

/** Describes the running instances for the specified Spot Fleet. */
export const makeDescribeSpotFleetInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotFleetInstancesOperation()),
  );

/** Describes the events for the specified Spot Fleet request during the specified time. */
export const makeDescribeSpotFleetRequestHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotFleetRequestHistoryOperation()),
  );

/** Describes your Spot Fleet requests. This call returns one page. Use describeSpotFleetRequestsPages to read subsequent pages. */
export const makeDescribeSpotFleetRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotFleetRequestsOperation()),
  );

/** Describes the specified Spot Instance requests. This call returns one page. Use describeSpotInstanceRequestsPages to read subsequent pages. */
export const makeDescribeSpotInstanceRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotInstanceRequestsOperation()),
  );

/** Describes the Spot price history. For more information, see Spot Instance pricing history in the Amazon EC2 User Guide. This call returns one page. Use describeSpotPriceHistoryPages to read subsequent pages. */
export const makeDescribeSpotPriceHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSpotPriceHistoryOperation()),
  );

/** Describes the stale security group rules for security groups referenced across a VPC peering connection, transit gateway connection, or with a security group VPC association. Rules are stale when they reference a deleted security group. Rules can also be stale if they reference a security group in a peer VPC for which the VPC peering connection has been deleted, across a transit gateway where the transit gateway has been deleted (or the transit gateway security group referencing feature has been disabled), or if a security group VPC association has been disassociated. This call returns one page. Use describeStaleSecurityGroupsPages to read subsequent pages. */
export const makeDescribeStaleSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeStaleSecurityGroupsOperation()),
  );

/** Describes the progress of the AMI store tasks. You can describe the store tasks for specified AMIs. If you don't specify the AMIs, you get a paginated list of store tasks from the last 31 days. This call returns one page. Use describeStoreImageTasksPages to read subsequent pages. */
export const makeDescribeStoreImageTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeStoreImageTasksOperation()),
  );

/** Describes your subnets. The default is to describe all your subnets. Alternatively, you can specify specific subnet IDs or filter the results to include only the subnets that match specific criteria. This call returns one page. Use describeSubnetsPages to read subsequent pages. */
export const makeDescribeSubnets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSubnetsOperation()),
  );

/** Describes the specified tags for your EC2 resources. This call returns one page. Use describeTagsPages to read subsequent pages. */
export const makeDescribeTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTagsOperation()),
  );

/** Describe traffic mirror filters that determine the traffic that is mirrored. */
export const makeDescribeTrafficMirrorFilterRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorFilterRulesOperation()),
  );

/** Describes one or more Traffic Mirror filters. This call returns one page. Use describeTrafficMirrorFiltersPages to read subsequent pages. */
export const makeDescribeTrafficMirrorFilters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorFiltersOperation()),
  );

/** Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are described. Alternatively, you can filter the results. This call returns one page. Use describeTrafficMirrorSessionsPages to read subsequent pages. */
export const makeDescribeTrafficMirrorSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorSessionsOperation()),
  );

/** Information about one or more Traffic Mirror targets. This call returns one page. Use describeTrafficMirrorTargetsPages to read subsequent pages. */
export const makeDescribeTrafficMirrorTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTrafficMirrorTargetsOperation()),
  );

/** Describes one or more attachments between resources and transit gateways. By default, all attachments are described. Alternatively, you can filter the results by attachment ID, attachment state, resource ID, or resource owner. This call returns one page. Use describeTransitGatewayAttachmentsPages to read subsequent pages. */
export const makeDescribeTransitGatewayAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewayAttachmentsOperation()),
  );

/** Describes one or more Connect peers. This call returns one page. Use describeTransitGatewayConnectPeersPages to read subsequent pages. */
export const makeDescribeTransitGatewayConnectPeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayConnectPeersOperation(),
    ),
  );

/** Describes one or more Connect attachments. This call returns one page. Use describeTransitGatewayConnectsPages to read subsequent pages. */
export const makeDescribeTransitGatewayConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewayConnectsOperation()),
  );

/** Describes one or more transit gateway metering policies. */
export const makeDescribeTransitGatewayMeteringPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayMeteringPoliciesOperation(),
    ),
  );

/** Describes one or more transit gateway multicast domains. This call returns one page. Use describeTransitGatewayMulticastDomainsPages to read subsequent pages. */
export const makeDescribeTransitGatewayMulticastDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayMulticastDomainsOperation(),
    ),
  );

/** Describes one or more network function attachments. You can describe attachments that you own or that are attached to a transit gateway that you own. */
export const makeDescribeTransitGatewayNetworkFunctionAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayNetworkFunctionAttachmentsOperation(),
    ),
  );

/** Describes your transit gateway peering attachments. This call returns one page. Use describeTransitGatewayPeeringAttachmentsPages to read subsequent pages. */
export const makeDescribeTransitGatewayPeeringAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayPeeringAttachmentsOperation(),
    ),
  );

/** Describes one or more transit gateway route policy tables. This call returns one page. Use describeTransitGatewayPolicyTablesPages to read subsequent pages. */
export const makeDescribeTransitGatewayPolicyTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayPolicyTablesOperation(),
    ),
  );

/** Describes one or more transit gateway route table advertisements. This call returns one page. Use describeTransitGatewayRouteTableAnnouncementsPages to read subsequent pages. */
export const makeDescribeTransitGatewayRouteTableAnnouncements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayRouteTableAnnouncementsOperation(),
    ),
  );

/** Describes one or more transit gateway route tables. By default, all transit gateway route tables are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewayRouteTablesPages to read subsequent pages. */
export const makeDescribeTransitGatewayRouteTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewayRouteTablesOperation()),
  );

/** Describes one or more VPC attachments. By default, all VPC attachments are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewayVpcAttachmentsPages to read subsequent pages. */
export const makeDescribeTransitGatewayVpcAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTransitGatewayVpcAttachmentsOperation(),
    ),
  );

/** Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results. This call returns one page. Use describeTransitGatewaysPages to read subsequent pages. */
export const makeDescribeTransitGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeTransitGatewaysOperation()),
  );

/** Describes one or more network interface trunk associations. This call returns one page. Use describeTrunkInterfaceAssociationsPages to read subsequent pages. */
export const makeDescribeTrunkInterfaceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeTrunkInterfaceAssociationsOperation(),
    ),
  );

/** Describes the specified Amazon Web Services Verified Access endpoints. This call returns one page. Use describeVerifiedAccessEndpointsPages to read subsequent pages. */
export const makeDescribeVerifiedAccessEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVerifiedAccessEndpointsOperation()),
  );

/** Describes the specified Verified Access groups. This call returns one page. Use describeVerifiedAccessGroupsPages to read subsequent pages. */
export const makeDescribeVerifiedAccessGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVerifiedAccessGroupsOperation()),
  );

/** Describes the specified Amazon Web Services Verified Access instances. This call returns one page. Use describeVerifiedAccessInstanceLoggingConfigurationsPages to read subsequent pages. */
export const makeDescribeVerifiedAccessInstanceLoggingConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVerifiedAccessInstanceLoggingConfigurationsOperation(),
    ),
  );

/** Describes the specified Amazon Web Services Verified Access instances. This call returns one page. Use describeVerifiedAccessInstancesPages to read subsequent pages. */
export const makeDescribeVerifiedAccessInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVerifiedAccessInstancesOperation()),
  );

/** Describes the specified Amazon Web Services Verified Access trust providers. This call returns one page. Use describeVerifiedAccessTrustProvidersPages to read subsequent pages. */
export const makeDescribeVerifiedAccessTrustProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVerifiedAccessTrustProvidersOperation(),
    ),
  );

/** Describes the allowed advertisements for your virtual edge network gateways. This call returns one page. Use describeVirtualEdgeNetworkGatewayAllowedAdvertisementsPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGatewayAllowedAdvertisements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewayAllowedAdvertisementsOperation(),
    ),
  );

/** Describes one or more virtual edge network gateway route table associations. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTableAssociationsPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGatewayRouteTableAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewayRouteTableAssociationsOperation(),
    ),
  );

/** Describes the forwarding information base (FIB) of a virtual edge network gateway route table. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTableFibPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGatewayRouteTableFib = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewayRouteTableFibOperation(),
    ),
  );

/** Describes the routing information base (RIB) of a virtual edge network gateway route table. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTableRibPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGatewayRouteTableRib = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewayRouteTableRibOperation(),
    ),
  );

/** Describes one or more virtual edge network gateway route tables. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTablesPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGatewayRouteTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewayRouteTablesOperation(),
    ),
  );

/** Describes the static routes in your virtual edge network gateway route tables. This call returns one page. Use describeVirtualEdgeNetworkGatewayRoutesPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGatewayRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewayRoutesOperation(),
    ),
  );

/** Describes one or more virtual edge network gateways. This call returns one page. Use describeVirtualEdgeNetworkGatewaysPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkGatewaysOperation(),
    ),
  );

/** Describes one or more virtual edge network route server peers. This call returns one page. Use describeVirtualEdgeNetworkRouteServerPeersPages to read subsequent pages. */
export const makeDescribeVirtualEdgeNetworkRouteServerPeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVirtualEdgeNetworkRouteServerPeersOperation(),
    ),
  );

/** Describes the specified attribute of the specified volume. You can specify only one attribute at a time. */
export const makeDescribeVolumeAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumeAttributeOperation()),
  );

/** Describes the status of the specified volumes. Volume status provides the result of the checks performed on your volumes to determine events that can impair the performance of your volumes. The performance of a volume can be affected if an issue occurs on the volume's underlying host. If the volume's underlying host experiences a power outage or system issue, after the system is restored, there could be data inconsistencies on the volume. Volume events notify you if this occurs. Volume actions notify you if any action needs to be taken in response to the event. This call returns one page. Use describeVolumeStatusPages to read subsequent pages. */
export const makeDescribeVolumeStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumeStatusOperation()),
  );

/** Describes the specified EBS volumes or all of your EBS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
export const makeDescribeVolumes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumesOperation()),
  );

/** Describes the most recent volume modification request for the specified EBS volumes. This call returns one page. Use describeVolumesModificationsPages to read subsequent pages. */
export const makeDescribeVolumesModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVolumesModificationsOperation()),
  );

/** Describes the specified attribute of the specified VPC. You can specify only one attribute at a time. */
export const makeDescribeVpcAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcAttributeOperation()),
  );

/** Describe VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeDescribeVpcBlockPublicAccessExclusions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcBlockPublicAccessExclusionsOperation(),
    ),
  );

/** Describe VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeDescribeVpcBlockPublicAccessOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcBlockPublicAccessOptionsOperation(),
    ),
  );

/** This action is deprecated. */
export const makeDescribeVpcClassicLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcClassicLinkOperation()),
  );

/** This action is deprecated. This call returns one page. Use describeVpcClassicLinkDnsSupportPages to read subsequent pages. */
export const makeDescribeVpcClassicLinkDnsSupport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcClassicLinkDnsSupportOperation()),
  );

/** Describes one or more VPC Encryption Control configurations. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements You can filter the results to return information about specific encryption controls or VPCs. */
export const makeDescribeVpcEncryptionControls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEncryptionControlsOperation()),
  );

/** Describes the VPC resources, VPC endpoint services, Amazon Lattice services, or service networks associated with the VPC endpoint. */
export const makeDescribeVpcEndpointAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointAssociationsOperation()),
  );

/** Describes the connection notifications for VPC endpoints and VPC endpoint services. This call returns one page. Use describeVpcEndpointConnectionNotificationsPages to read subsequent pages. */
export const makeDescribeVpcEndpointConnectionNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcEndpointConnectionNotificationsOperation(),
    ),
  );

/** Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance. This call returns one page. Use describeVpcEndpointConnectionsPages to read subsequent pages. */
export const makeDescribeVpcEndpointConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointConnectionsOperation()),
  );

/** Describes the VPC endpoint service configurations in your account (your services). This call returns one page. Use describeVpcEndpointServiceConfigurationsPages to read subsequent pages. */
export const makeDescribeVpcEndpointServiceConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcEndpointServiceConfigurationsOperation(),
    ),
  );

/** Describes the principals (service consumers) that are permitted to discover your VPC endpoint service. Principal ARNs with path components aren't supported. This call returns one page. Use describeVpcEndpointServicePermissionsPages to read subsequent pages. */
export const makeDescribeVpcEndpointServicePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      describeVpcEndpointServicePermissionsOperation(),
    ),
  );

/** Describes available services to which you can create a VPC endpoint. */
export const makeDescribeVpcEndpointServices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointServicesOperation()),
  );

/** Describes your VPC endpoints. The default is to describe all your VPC endpoints. Alternatively, you can specify specific VPC endpoint IDs or filter the results to include only the VPC endpoints that match specific criteria. This call returns one page. Use describeVpcEndpointsPages to read subsequent pages. */
export const makeDescribeVpcEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointsOperation()),
  );

/** Describes your VPC peering connections. The default is to describe all your VPC peering connections. Alternatively, you can specify specific VPC peering connection IDs or filter the results to include only the VPC peering connections that match specific criteria. This call returns one page. Use describeVpcPeeringConnectionsPages to read subsequent pages. */
export const makeDescribeVpcPeeringConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcPeeringConnectionsOperation()),
  );

/** Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify specific VPC IDs or filter the results to include only the VPCs that match specific criteria. This call returns one page. Use describeVpcsPages to read subsequent pages. */
export const makeDescribeVpcs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcsOperation()),
  );

/** Describes one or more of your VPN concentrators. This call returns one page. Use describeVpnConcentratorsPages to read subsequent pages. */
export const makeDescribeVpnConcentrators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnConcentratorsOperation()),
  );

/** Describes one or more of your VPN connections. */
export const makeDescribeVpnConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnConnectionsOperation()),
  );

/** Describes one or more of your virtual private gateways. */
export const makeDescribeVpnGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnGatewaysOperation()),
  );

/** This action is deprecated. */
export const makeDetachClassicLinkVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachClassicLinkVpcOperation()),
  );

/** Removes a watermark from the specified AMI. This is an idempotent operation. It succeeds even if the watermark does not exist on the image. */
export const makeDetachImageWatermark = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachImageWatermarkOperation()),
  );

/** Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses. Success means AWS accepted the request. */
export const makeDetachInternetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachInternetGatewayOperation()),
  );

/** Detaches a network interface from an instance. Success means AWS accepted the request. */
export const makeDetachNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachNetworkInterfaceOperation()),
  );

/** Detaches the specified Amazon Web Services Verified Access trust provider from the specified Amazon Web Services Verified Access instance. */
export const makeDetachVerifiedAccessTrustProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVerifiedAccessTrustProviderOperation()),
  );

/** Detaches an EBS volume from an instance. Make sure to unmount any file systems on the device within your operating system before detaching the volume. Failure to do so can result in the volume becoming stuck in the busy state while detaching. If this happens, detachment can be delayed indefinitely until you unmount the volume, force detachment, reboot the instance, or all three. If an EBS volume is the root device of an instance, it can't be detached while the instance is running. To detach the root volume, stop the instance first. */
export const makeDetachVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVolumeOperation()),
  );

/** Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described). Success means AWS accepted the request. */
export const makeDetachVpnGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVpnGatewayOperation()),
  );

/** Disables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. */
export const makeDisableAddressTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableAddressTransferOperation()),
  );

/** Disables Allowed AMIs for your account in the specified Amazon Web Services Region. When set to disabled, the image criteria in your Allowed AMIs settings do not apply, and no restrictions are placed on AMI discoverability or usage. Users in your account can launch instances using any public AMI or AMI shared with your account. */
export const makeDisableAllowedImagesSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableAllowedImagesSettingsOperation()),
  );

/** Disables suppression of application status checks for the specified instances. After suppression is disabled, health check results resume affecting the instance-level application status. You can specify a maximum of 100 instance IDs for each request. */
export const makeDisableApplicationStatusCheckSuppression = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableApplicationStatusCheckSuppressionOperation(),
    ),
  );

/** Disables Infrastructure Performance metric subscriptions. */
export const makeDisableAwsNetworkPerformanceMetricSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableAwsNetworkPerformanceMetricSubscriptionOperation(),
    ),
  );

/** Disables the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account or the delegated administrator for Amazon EC2. */
export const makeDisableAwsOrganizationsFeature = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableAwsOrganizationsFeatureOperation()),
  );

/** Disables the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account. You must first disable every feature of the integration with DisableAwsOrganizationsFeature. While any feature is enabled, this operation returns OperationNotPermitted. */
export const makeDisableAwsOrganizationsManagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableAwsOrganizationsManagementOperation()),
  );

/** Disables EC2 Capacity Manager for your account. This stops data ingestion and removes access to capacity analytics and optimization recommendations. Previously collected data is retained but no new data will be processed. */
export const makeDisableCapacityManager = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableCapacityManagerOperation()),
  );

/** Disables EBS encryption by default for your account in the current Region. */
export const makeDisableEbsEncryptionByDefault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableEbsEncryptionByDefaultOperation()),
  );

/** Discontinue Windows fast launch for a Windows AMI, and clean up existing pre-provisioned snapshots. After you disable Windows fast launch, the AMI uses the standard launch process for each new instance. Amazon EC2 must remove all pre-provisioned snapshots before you can enable Windows fast launch again. */
export const makeDisableFastLaunch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableFastLaunchOperation()),
  );

/** Disables fast snapshot restores for the specified snapshots in the specified Availability Zones. */
export const makeDisableFastSnapshotRestores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableFastSnapshotRestoresOperation()),
  );

/** Sets the AMI state to disabled and removes all launch permissions from the AMI. A disabled AMI can't be used for instance launches. */
export const makeDisableImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableImageOperation()),
  );

/** Disables block public access for AMIs at the account level in the specified Amazon Web Services Region. This removes the block public access restriction from your account. With the restriction removed, you can publicly share your AMIs in the specified Amazon Web Services Region. */
export const makeDisableImageBlockPublicAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableImageBlockPublicAccessOperation()),
  );

/** Cancels the deprecation of the specified AMI. */
export const makeDisableImageDeprecation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableImageDeprecationOperation()),
  );

/** Disables deregistration protection for an AMI. When deregistration protection is disabled, the AMI can be deregistered. */
export const makeDisableImageDeregistrationProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableImageDeregistrationProtectionOperation(),
    ),
  );

/** Disable Amazon EC2 instances running in an SQL Server High Availability cluster from SQL Server High Availability instance standby detection monitoring. Once disabled, Amazon Web Services no longer monitors the metadata for the instances to determine whether they are active or standby nodes in the SQL Server High Availability cluster. */
export const makeDisableInstanceSqlHaStandbyDetections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableInstanceSqlHaStandbyDetectionsOperation(),
    ),
  );

/** Disable the IPAM account. For more information, see Enable integration with Organizations in the Amazon VPC IPAM User Guide. */
export const makeDisableIpamOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableIpamOrganizationAdminAccountOperation(),
    ),
  );

/** Disables an IPAM policy. */
export const makeDisableIpamPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableIpamPolicyOperation()),
  );

/** Disables route propagation from a route server to a specified route table. */
export const makeDisableRouteServerPropagation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableRouteServerPropagationOperation()),
  );

/** Disables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
export const makeDisableSerialConsoleAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableSerialConsoleAccessOperation()),
  );

/** Disables the block public access for snapshots setting at the account level for the specified Amazon Web Services Region. After you disable block public access for snapshots in a Region, users can publicly share snapshots in that Region. */
export const makeDisableSnapshotBlockPublicAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableSnapshotBlockPublicAccessOperation()),
  );

/** Disables the specified resource attachment from propagating routes to the specified propagation route table. */
export const makeDisableTransitGatewayRouteTablePropagation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disableTransitGatewayRouteTablePropagationOperation(),
    ),
  );

/** Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC. Success means AWS accepted the request. */
export const makeDisableVgwRoutePropagation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableVgwRoutePropagationOperation()),
  );

/** This action is deprecated. */
export const makeDisableVpcClassicLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableVpcClassicLinkOperation()),
  );

/** This action is deprecated. */
export const makeDisableVpcClassicLinkDnsSupport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disableVpcClassicLinkDnsSupportOperation()),
  );

/** Disassociates an Elastic IP address from the instance or network interface it's associated with. Success means AWS accepted the request. */
export const makeDisassociateAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateAddressOperation()),
  );

/** Disassociates an application status check from instances or tags. After disassociation, health monitoring stops for the affected instances. The following rules apply: */
export const makeDisassociateApplicationStatusCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateApplicationStatusCheckOperation(),
    ),
  );

/** Cancels a pending request to assign billing of the unused capacity of a Capacity Reservation to a consumer account, or revokes a request that has already been accepted. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeDisassociateCapacityReservationBillingOwner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateCapacityReservationBillingOwnerOperation(),
    ),
  );

/** Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens: */
export const makeDisassociateClientVpnTargetNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateClientVpnTargetNetworkOperation(),
    ),
  );

/** Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate. */
export const makeDisassociateEnclaveCertificateIamRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateEnclaveCertificateIamRoleOperation(),
    ),
  );

/** Disassociates an IAM instance profile from a running or stopped instance. */
export const makeDisassociateIamInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateIamInstanceProfileOperation()),
  );

/** Disassociates one or more targets from an event window. */
export const makeDisassociateInstanceEventWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateInstanceEventWindowOperation()),
  );

/** Remove the association between your Autonomous System Number (ASN) and your BYOIP CIDR. You may want to use this action to disassociate an ASN from a CIDR or if you want to swap ASNs. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeDisassociateIpamByoasn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateIpamByoasnOperation()),
  );

/** Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeDisassociateIpamResourceDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateIpamResourceDiscoveryOperation()),
  );

/** Removes an associated KMS key from an Amazon EBS snapshot. After you disassociate the key, it can no longer be used to access the snapshot's data. The snapshot's original encryption key is unaffected. */
export const makeDisassociateKmsKeyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateKmsKeyIdOperation()),
  );

/** Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot disassociate your primary EIP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
export const makeDisassociateNatGatewayAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateNatGatewayAddressOperation()),
  );

/** Disassociates a flex cost allocation policy from one or more network resources. */
export const makeDisassociateNetworkingFlexCostAllocationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateNetworkingFlexCostAllocationPolicyOperation(),
    ),
  );

/** Disassociates a route server from a VPC. */
export const makeDisassociateRouteServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateRouteServerOperation()),
  );

/** Disassociates a subnet or gateway from a route table. Success means AWS accepted the request. */
export const makeDisassociateRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateRouteTableOperation()),
  );

/** Disassociates a security group from a VPC. You cannot disassociate the security group if any Elastic network interfaces in the associated VPC are still associated with the security group. Note that the disassociation is asynchronous and you can check the status of the request with DescribeSecurityGroupVpcAssociations. */
export const makeDisassociateSecurityGroupVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateSecurityGroupVpcOperation()),
  );

/** Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
export const makeDisassociateSubnetCidrBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateSubnetCidrBlockOperation()),
  );

/** Disassociates the specified subnets from the transit gateway multicast domain. */
export const makeDisassociateTransitGatewayMulticastDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateTransitGatewayMulticastDomainOperation(),
    ),
  );

/** Removes the association between an an attachment and a policy table. */
export const makeDisassociateTransitGatewayPolicyTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateTransitGatewayPolicyTableOperation(),
    ),
  );

/** Disassociates a resource attachment from a transit gateway route table. */
export const makeDisassociateTransitGatewayRouteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      disassociateTransitGatewayRouteTableOperation(),
    ),
  );

/** Removes an association between a branch network interface with a trunk network interface. */
export const makeDisassociateTrunkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateTrunkInterfaceOperation()),
  );

/** Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using DescribeVpcs. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
export const makeDisassociateVpcCidrBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateVpcCidrBlockOperation()),
  );

/** Enables Elastic IP address transfer. For more information, see Transfer Elastic IP addresses in the Amazon VPC User Guide. */
export const makeEnableAddressTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableAddressTransferOperation()),
  );

/** Enables Allowed AMIs for your account in the specified Amazon Web Services Region. Two values are accepted: */
export const makeEnableAllowedImagesSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableAllowedImagesSettingsOperation()),
  );

/** Suppresses application status checks for the specified instances. While suppressed, health checks continue to run but do not affect the instance-level application status. The following rules apply: */
export const makeEnableApplicationStatusCheckSuppression = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableApplicationStatusCheckSuppressionOperation(),
    ),
  );

/** Enables Infrastructure Performance subscriptions. */
export const makeEnableAwsNetworkPerformanceMetricSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableAwsNetworkPerformanceMetricSubscriptionOperation(),
    ),
  );

/** Enables the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Feature enablement is per Region, so enable the feature in each Region where you want it to apply. Call this operation from the management account or the delegated administrator for Amazon EC2. You must first turn on the integration with EnableAwsOrganizationsManagement. */
export const makeEnableAwsOrganizationsFeature = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableAwsOrganizationsFeatureOperation()),
  );

/** Enables the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account, after you enable trusted access for the service principal organizations.ec2.amazonaws.com in Amazon Web Services Organizations. */
export const makeEnableAwsOrganizationsManagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableAwsOrganizationsManagementOperation()),
  );

/** Enables EC2 Capacity Manager for your account. This starts data ingestion for your EC2 capacity usage across On-Demand, Spot, and Capacity Reservations. Initial data processing may take several hours to complete. */
export const makeEnableCapacityManager = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableCapacityManagerOperation()),
  );

/** Enables EBS encryption by default for your account in the current Region. */
export const makeEnableEbsEncryptionByDefault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableEbsEncryptionByDefaultOperation()),
  );

/** When you enable Windows fast launch for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency. */
export const makeEnableFastLaunch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableFastLaunchOperation()),
  );

/** Enables fast snapshot restores for the specified snapshots in the specified Availability Zones. */
export const makeEnableFastSnapshotRestores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableFastSnapshotRestoresOperation()),
  );

/** Re-enables a disabled AMI. The re-enabled AMI is marked as available and can be used for instance launches, appears in describe operations, and can be shared. Amazon Web Services accounts, organizations, and Organizational Units that lost access to the AMI when it was disabled do not regain access automatically. Once the AMI is available, it can be shared with them again. */
export const makeEnableImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableImageOperation()),
  );

/** Enables block public access for AMIs at the account level in the specified Amazon Web Services Region. This prevents the public sharing of your AMIs. However, if you already have public AMIs, they will remain publicly available. */
export const makeEnableImageBlockPublicAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableImageBlockPublicAccessOperation()),
  );

/** Enables deprecation of the specified AMI at the specified date and time. */
export const makeEnableImageDeprecation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableImageDeprecationOperation()),
  );

/** Enables deregistration protection for an AMI. When deregistration protection is enabled, the AMI can't be deregistered. */
export const makeEnableImageDeregistrationProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableImageDeregistrationProtectionOperation(),
    ),
  );

/** Enable Amazon EC2 instances running in an SQL Server High Availability cluster for SQL Server High Availability instance standby detection monitoring. Once enabled, Amazon Web Services monitors the metadata for the instances to determine whether they are active or standby nodes in the SQL Server High Availability cluster. If the instances are determined to be standby failover nodes, Amazon Web Services automatically applies SQL Server licensing fee waiver for those instances. */
export const makeEnableInstanceSqlHaStandbyDetections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableInstanceSqlHaStandbyDetectionsOperation(),
    ),
  );

/** Enables Resource Public Key Infrastructure (RPKI) on an existing IPAM internet registry association by providing BGP Public Key Infrastructure (BPKI) certificate details. After enabling, you can create Route Origin Authorizations (ROAs) for prefixes registered with the internet registry. */
export const makeEnableIpamInternetRegistryAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableIpamInternetRegistryAssociationOperation(),
    ),
  );

/** Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see Enable integration with Organizations in the Amazon VPC IPAM User Guide. */
export const makeEnableIpamOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableIpamOrganizationAdminAccountOperation(),
    ),
  );

/** Enables an IPAM policy. */
export const makeEnableIpamPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableIpamPolicyOperation()),
  );

/** Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization. */
export const makeEnableReachabilityAnalyzerOrganizationSharing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableReachabilityAnalyzerOrganizationSharingOperation(),
    ),
  );

/** Defines which route tables the route server can update with routes. */
export const makeEnableRouteServerPropagation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableRouteServerPropagationOperation()),
  );

/** Enables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
export const makeEnableSerialConsoleAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableSerialConsoleAccessOperation()),
  );

/** Enables or modifies the block public access for snapshots setting at the account level for the specified Amazon Web Services Region. After you enable block public access for snapshots in a Region, users can no longer request public sharing for snapshots in that Region. Snapshots that are already publicly shared are either treated as private or they remain publicly shared, depending on the State that you specify. */
export const makeEnableSnapshotBlockPublicAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableSnapshotBlockPublicAccessOperation()),
  );

/** Enables the specified attachment to propagate routes to the specified propagation route table. */
export const makeEnableTransitGatewayRouteTablePropagation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      enableTransitGatewayRouteTablePropagationOperation(),
    ),
  );

/** Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC. Success means AWS accepted the request. */
export const makeEnableVgwRoutePropagation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVgwRoutePropagationOperation()),
  );

/** Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent. Success means AWS accepted the request. */
export const makeEnableVolumeIO = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVolumeIOOperation()),
  );

/** This action is deprecated. */
export const makeEnableVpcClassicLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVpcClassicLinkOperation()),
  );

/** This action is deprecated. */
export const makeEnableVpcClassicLinkDnsSupport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(enableVpcClassicLinkDnsSupportOperation()),
  );

/** Downloads the client certificate revocation list for the specified Client VPN endpoint. */
export const makeExportClientVpnClientCertificateRevocationList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      exportClientVpnClientCertificateRevocationListOperation(),
    ),
  );

/** Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint. */
export const makeExportClientVpnClientConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      exportClientVpnClientConfigurationOperation(),
    ),
  );

/** Exports an Amazon Machine Image (AMI) to a VM file. For more information, see Exporting a VM directly from an Amazon Machine Image (AMI) in the VM Import/Export User Guide. */
export const makeExportImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(exportImageOperation()),
  );

/** Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range. */
export const makeExportTransitGatewayRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(exportTransitGatewayRoutesOperation()),
  );

/** Exports the client configuration for a Verified Access instance. */
export const makeExportVerifiedAccessInstanceClientConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      exportVerifiedAccessInstanceClientConfigurationOperation(),
    ),
  );

/** Initiates a failover for a single Multi-Availability Zone (Multi-AZ) EBS volume, or fails over all Multi-AZ volumes that are attached to an instance and have their active replica in the instance's Availability Zone. During a failover, EBS promotes the standby replica to the active replica. After the failover, the volume's active and standby Availability Zones are swapped. */
export const makeFailoverVolumes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(failoverVolumesOperation()),
  );

/** Returns the currently negotiated security parameters for an active VPN tunnel, including IKE version, DH groups, encryption algorithms, and integrity algorithms. */
export const makeGetActiveVpnTunnelStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getActiveVpnTunnelStatusOperation()),
  );

/** Gets the current state of the Allowed AMIs setting and the list of Allowed AMIs criteria at the account level in the specified Region. */
export const makeGetAllowedImagesSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAllowedImagesSettingsOperation()),
  );

/** Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key. */
export const makeGetAssociatedEnclaveCertificateIamRoles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getAssociatedEnclaveCertificateIamRolesOperation(),
    ),
  );

/** Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool. This call returns one page. Use getAssociatedIpv6PoolCidrsPages to read subsequent pages. */
export const makeGetAssociatedIpv6PoolCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAssociatedIpv6PoolCidrsOperation()),
  );

/** Gets network performance data. This call returns one page. Use getAwsNetworkPerformanceDataPages to read subsequent pages. */
export const makeGetAwsNetworkPerformanceData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAwsNetworkPerformanceDataOperation()),
  );

/** Gets the state of the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account or the delegated administrator for Amazon EC2. */
export const makeGetAwsOrganizationsFeatureState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getAwsOrganizationsFeatureStateOperation()),
  );

/** Retrieves the current configuration and status of EC2 Capacity Manager for your account, including enablement status, Organizations access settings, and data ingestion status. */
export const makeGetCapacityManagerAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCapacityManagerAttributesOperation()),
  );

/** Retrieves capacity usage metrics for your EC2 resources. Returns time-series data for metrics like unused capacity, utilization rates, and costs across On-Demand, Spot, and Capacity Reservations. Data can be grouped and filtered by various dimensions such as region, account, and instance family. This call returns one page. Use getCapacityManagerMetricDataPages to read subsequent pages. */
export const makeGetCapacityManagerMetricData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCapacityManagerMetricDataOperation()),
  );

/** Retrieves the available dimension values for capacity metrics within a specified time range. This is useful for discovering what accounts, regions, instance families, and other dimensions have data available for filtering and grouping. This call returns one page. Use getCapacityManagerMetricDimensionsPages to read subsequent pages. */
export const makeGetCapacityManagerMetricDimensions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getCapacityManagerMetricDimensionsOperation(),
    ),
  );

/** Retrieves the tag keys that are currently being monitored by EC2 Capacity Manager. Monitored tag keys are included as dimensions in capacity metric data, enabling you to group and filter metrics by tag values. This call returns one page. Use getCapacityManagerMonitoredTagKeysPages to read subsequent pages. */
export const makeGetCapacityManagerMonitoredTagKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getCapacityManagerMonitoredTagKeysOperation(),
    ),
  );

/** Scores how well each instance type and Availability Zone combination can support a capacity request, based on current Amazon EC2 capacity. The response includes a score for each combination and an aggregate score for all combinations in the request. This action doesn't launch or reserve instances, and a score doesn't guarantee that a later launch will succeed. */
export const makeGetCapacityManagerSupportabilityScores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getCapacityManagerSupportabilityScoresOperation(),
    ),
  );

/** Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage. */
export const makeGetCapacityReservationUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCapacityReservationUsageOperation()),
  );

/** Describes the authorization policy for a Client VPN endpoint. */
export const makeGetClientVpnEndpointAuthorizationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getClientVpnEndpointAuthorizationPolicyOperation(),
    ),
  );

/** Describes the allocations from the specified customer-owned address pool. */
export const makeGetCoipPoolUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getCoipPoolUsageOperation()),
  );

/** Gets the console output for the specified instance. For Linux instances, the instance console output displays the exact console output that would normally be displayed on a physical monitor attached to a computer. For Windows instances, the instance console output includes the last three system event log errors. */
export const makeGetConsoleOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getConsoleOutputOperation()),
  );

/** Retrieve a JPG-format screenshot of a running instance to help with troubleshooting. */
export const makeGetConsoleScreenshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getConsoleScreenshotOperation()),
  );

/** Retrieves a summary of the account status report. */
export const makeGetDeclarativePoliciesReportSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getDeclarativePoliciesReportSummaryOperation(),
    ),
  );

/** Describes the default credit option for CPU usage of a burstable performance instance family. */
export const makeGetDefaultCreditSpecification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getDefaultCreditSpecificationOperation()),
  );

/** Describes the default KMS key for EBS encryption by default for your account in this Region. */
export const makeGetEbsDefaultKmsKeyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getEbsDefaultKmsKeyIdOperation()),
  );

/** Describes whether EBS encryption by default is enabled for your account in the current Region. */
export const makeGetEbsEncryptionByDefault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getEbsEncryptionByDefaultOperation()),
  );

/** Gets the enabled IPAM policy. */
export const makeGetEnabledIpamPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getEnabledIpamPolicyOperation()),
  );

/** Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following: */
export const makeGetFlowLogsIntegrationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getFlowLogsIntegrationTemplateOperation()),
  );

/** Lists the resource groups to which a Capacity Reservation has been added. This call returns one page. Use getGroupsForCapacityReservationPages to read subsequent pages. */
export const makeGetGroupsForCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getGroupsForCapacityReservationOperation()),
  );

/** Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. */
export const makeGetHostReservationPurchasePreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getHostReservationPurchasePreviewOperation()),
  );

/** Retrieves the ancestry chain of the specified AMI, tracing its lineage back to the root AMI. For more information, see AMI ancestry in Amazon EC2 User Guide. */
export const makeGetImageAncestry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getImageAncestryOperation()),
  );

/** Gets the current state of block public access for AMIs at the account level in the specified Amazon Web Services Region. */
export const makeGetImageBlockPublicAccessState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getImageBlockPublicAccessStateOperation()),
  );

/** Describes the Amazon Inspector vulnerability findings for the specified AMI. This call returns one page. Use getImageFindingsPages to read subsequent pages. */
export const makeGetImageFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getImageFindingsOperation()),
  );

/** Gets the default instance metadata service (IMDS) settings that are set at the account level in the specified Amazon Web Services Region. */
export const makeGetInstanceMetadataDefaults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getInstanceMetadataDefaultsOperation()),
  );

/** Gets the public endorsement key associated with the Nitro Trusted Platform Module (NitroTPM) for the specified instance. */
export const makeGetInstanceTpmEkPub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getInstanceTpmEkPubOperation()),
  );

/** Returns a list of instance types with the specified instance attributes. You can use the response to preview the instance types without launching instances. Note that the response does not consider capacity. This call returns one page. Use getInstanceTypesFromInstanceRequirementsPages to read subsequent pages. */
export const makeGetInstanceTypesFromInstanceRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getInstanceTypesFromInstanceRequirementsOperation(),
    ),
  );

/** A binary representation of the UEFI variable store. Only non-volatile variables are stored. This is a base64 encoded and zlib compressed binary value that must be properly encoded. */
export const makeGetInstanceUefiData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getInstanceUefiDataOperation()),
  );

/** Retrieve historical information about a CIDR within an IPAM scope. For more information, see View the history of IP addresses in the Amazon VPC IPAM User Guide. This call returns one page. Use getIpamAddressHistoryPages to read subsequent pages. */
export const makeGetIpamAddressHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamAddressHistoryOperation()),
  );

/** Gets IPAM discovered accounts. A discovered account is an Amazon Web Services account that is monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services Organizations, all accounts in the organization are discovered accounts. Only the IPAM account can get all discovered accounts in the organization. This call returns one page. Use getIpamDiscoveredAccountsPages to read subsequent pages. */
export const makeGetIpamDiscoveredAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredAccountsOperation()),
  );

/** Gets the public IP addresses that have been discovered by IPAM. */
export const makeGetIpamDiscoveredPublicAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredPublicAddressesOperation()),
  );

/** Returns the resource CIDRs that are monitored as part of a resource discovery. A discovered resource is a resource CIDR monitored under a resource discovery. The following resources can be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses. This call returns one page. Use getIpamDiscoveredResourceCidrsPages to read subsequent pages. */
export const makeGetIpamDiscoveredResourceCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredResourceCidrsOperation()),
  );

/** Retrieves Border Gateway Protocol (BGP) routes discovered by IPAM resource discovery for a specified Region. Use this operation to view the Bring Your Own IP (BYOIP) address ranges that are currently advertised through BGP. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamDiscoveredRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamDiscoveredRoutesOperation()),
  );

/** Retrieves Autonomous System Numbers (ASNs) registered with an internet registry for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamInternetRegistryAssociationAsns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamInternetRegistryAssociationAsnsOperation(),
    ),
  );

/** Retrieves IP address CIDRs registered with an internet registry for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamInternetRegistryAssociationCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamInternetRegistryAssociationCidrsOperation(),
    ),
  );

/** Gets the allocation rules for an IPAM policy. */
export const makeGetIpamPolicyAllocationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPolicyAllocationRulesOperation()),
  );

/** Gets the Amazon Web Services Organizations targets for an IPAM policy. */
export const makeGetIpamPolicyOrganizationTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPolicyOrganizationTargetsOperation()),
  );

/** Get a list of all the CIDR allocations in an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. This call returns one page. Use getIpamPoolAllocationsPages to read subsequent pages. */
export const makeGetIpamPoolAllocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPoolAllocationsOperation()),
  );

/** Get the CIDRs provisioned to an IPAM pool. This call returns one page. Use getIpamPoolCidrsPages to read subsequent pages. */
export const makeGetIpamPoolCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPoolCidrsOperation()),
  );

/** Retrieves the CIDR selection rules for an IPAM prefix list resolver. Use this operation to view the business logic that determines which CIDRs are selected for synchronization with prefix lists. This call returns one page. Use getIpamPrefixListResolverRulesPages to read subsequent pages. */
export const makeGetIpamPrefixListResolverRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPrefixListResolverRulesOperation()),
  );

/** Retrieves the CIDR entries for a specific version of an IPAM prefix list resolver. This shows the actual CIDRs that were selected and synchronized at a particular point in time. This call returns one page. Use getIpamPrefixListResolverVersionEntriesPages to read subsequent pages. */
export const makeGetIpamPrefixListResolverVersionEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamPrefixListResolverVersionEntriesOperation(),
    ),
  );

/** Retrieves version information for an IPAM prefix list resolver. This call returns one page. Use getIpamPrefixListResolverVersionsPages to read subsequent pages. */
export const makeGetIpamPrefixListResolverVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamPrefixListResolverVersionsOperation()),
  );

/** Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. This call returns one page. Use getIpamResourceCidrsPages to read subsequent pages. */
export const makeGetIpamResourceCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamResourceCidrsOperation()),
  );

/** Retrieves the current Route Origin Authorizations (ROAs) published to the RPKI for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRouteOriginAuthorizations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamRouteOriginAuthorizationsOperation()),
  );

/** Retrieves route protection findings for an IPAM. Route protection findings show the Resource Public Key Infrastructure (RPKI) validation status of your Bring Your Own IP (BYOIP) routes. Findings identify routes that have valid, invalid, or unknown validation states. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRouteProtectionFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamRouteProtectionFindingsOperation()),
  );

/** Retrieves the history of routing policy registration changes for an IPAM internet registry association. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRoutingPolicyRegistrationDeltas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getIpamRoutingPolicyRegistrationDeltasOperation(),
    ),
  );

/** Retrieves routing policy registrations for an IPAM internet registry association. Each registration represents a Route Origin Authorization (ROA) that has been created or is pending publication to the RPKI. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeGetIpamRoutingPolicyRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getIpamRoutingPolicyRegistrationsOperation()),
  );

/** Retrieves the configuration data of the specified instance. You can use this data to create a launch template. */
export const makeGetLaunchTemplateData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getLaunchTemplateDataOperation()),
  );

/** Gets information about the resources that are associated with the specified managed prefix list. This call returns one page. Use getManagedPrefixListAssociationsPages to read subsequent pages. */
export const makeGetManagedPrefixListAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getManagedPrefixListAssociationsOperation()),
  );

/** Gets information about the entries for a specified managed prefix list. This call returns one page. Use getManagedPrefixListEntriesPages to read subsequent pages. */
export const makeGetManagedPrefixListEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getManagedPrefixListEntriesOperation()),
  );

/** Retrieves the managed resource visibility configuration for the account. The response indicates whether managed resources are hidden or visible by default. */
export const makeGetManagedResourceVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getManagedResourceVisibilityOperation()),
  );

/** Gets the findings for the specified Network Access Scope analysis. This call returns one page. Use getNetworkInsightsAccessScopeAnalysisFindingsPages to read subsequent pages. */
export const makeGetNetworkInsightsAccessScopeAnalysisFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getNetworkInsightsAccessScopeAnalysisFindingsOperation(),
    ),
  );

/** Gets the content for the specified Network Access Scope. */
export const makeGetNetworkInsightsAccessScopeContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getNetworkInsightsAccessScopeContentOperation(),
    ),
  );

/** Retrieves the versions of a flex cost allocation policy. */
export const makeGetNetworkingFlexCostAllocationPolicyVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getNetworkingFlexCostAllocationPolicyVersionsOperation(),
    ),
  );

/** Retrieves the encrypted administrator password for a running Windows instance. */
export const makeGetPasswordData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getPasswordDataOperation()),
  );

/** Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use AcceptReservedInstancesExchangeQuote to perform the exchange. */
export const makeGetReservedInstancesExchangeQuote = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getReservedInstancesExchangeQuoteOperation()),
  );

/** Gets information about the associations for the specified route server. */
export const makeGetRouteServerAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getRouteServerAssociationsOperation()),
  );

/** Gets information about the route propagations for the specified route server. */
export const makeGetRouteServerPropagations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getRouteServerPropagationsOperation()),
  );

/** Gets the routing database for the specified route server. The Routing Information Base (RIB) serves as a database that stores all the routing information and network topology data collected by a router or routing system, such as routes learned from BGP peers. The RIB is constantly updated as new routing information is received or existing routes change. This ensures that the route server always has the most current view of the network topology and can make optimal routing decisions. */
export const makeGetRouteServerRoutingDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getRouteServerRoutingDatabaseOperation()),
  );

/** Gets security groups that can be associated by the Amazon Web Services account making the request with network interfaces in the specified VPC. This call returns one page. Use getSecurityGroupsForVpcPages to read subsequent pages. */
export const makeGetSecurityGroupsForVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSecurityGroupsForVpcOperation()),
  );

/** Retrieves the access status of your account to the EC2 serial console of all instances. By default, access to the EC2 serial console is disabled for your account. For more information, see Manage account access to the EC2 serial console in the Amazon EC2 User Guide. */
export const makeGetSerialConsoleAccessStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSerialConsoleAccessStatusOperation()),
  );

/** Gets the current state of block public access for snapshots setting for the account and Region. */
export const makeGetSnapshotBlockPublicAccessState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSnapshotBlockPublicAccessStateOperation()),
  );

/** Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements. This call returns one page. Use getSpotPlacementScoresPages to read subsequent pages. */
export const makeGetSpotPlacementScores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSpotPlacementScoresOperation()),
  );

/** Gets information about the subnet CIDR reservations. */
export const makeGetSubnetCidrReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getSubnetCidrReservationsOperation()),
  );

/** Describes the NAT configuration for the specified transit gateway attachment. Only the owner of the transit gateway can describe the NAT configuration. */
export const makeGetTransitGatewayAttachmentNatConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayAttachmentNatConfigurationOperation(),
    ),
  );

/** Lists the route tables to which the specified resource attachment propagates routes. This call returns one page. Use getTransitGatewayAttachmentPropagationsPages to read subsequent pages. */
export const makeGetTransitGatewayAttachmentPropagations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayAttachmentPropagationsOperation(),
    ),
  );

/** Retrieves the entries for a transit gateway metering policy. */
export const makeGetTransitGatewayMeteringPolicyEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayMeteringPolicyEntriesOperation(),
    ),
  );

/** Gets information about the associations for the transit gateway multicast domain. This call returns one page. Use getTransitGatewayMulticastDomainAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayMulticastDomainAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayMulticastDomainAssociationsOperation(),
    ),
  );

/** Gets a list of the transit gateway policy table associations. This call returns one page. Use getTransitGatewayPolicyTableAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayPolicyTableAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayPolicyTableAssociationsOperation(),
    ),
  );

/** Returns a list of transit gateway policy table entries. This call returns one page. Use getTransitGatewayPolicyTableEntriesPages to read subsequent pages. */
export const makeGetTransitGatewayPolicyTableEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayPolicyTableEntriesOperation(),
    ),
  );

/** Gets information about the prefix list references in a specified transit gateway route table. This call returns one page. Use getTransitGatewayPrefixListReferencesPages to read subsequent pages. */
export const makeGetTransitGatewayPrefixListReferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayPrefixListReferencesOperation(),
    ),
  );

/** Gets information about the associations for the specified transit gateway route table. This call returns one page. Use getTransitGatewayRouteTableAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayRouteTableAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayRouteTableAssociationsOperation(),
    ),
  );

/** Gets information about the route table propagations for the specified transit gateway route table. This call returns one page. Use getTransitGatewayRouteTablePropagationsPages to read subsequent pages. */
export const makeGetTransitGatewayRouteTablePropagations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getTransitGatewayRouteTablePropagationsOperation(),
    ),
  );

/** Get the Verified Access policy associated with the endpoint. */
export const makeGetVerifiedAccessEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVerifiedAccessEndpointPolicyOperation()),
  );

/** Gets the targets for the specified network CIDR endpoint for Verified Access. */
export const makeGetVerifiedAccessEndpointTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVerifiedAccessEndpointTargetsOperation()),
  );

/** Shows the contents of the Verified Access policy associated with the group. */
export const makeGetVerifiedAccessGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVerifiedAccessGroupPolicyOperation()),
  );

/** Gets information about resources in a VPC that are blocking encryption enforcement. */
export const makeGetVpcResourcesBlockingEncryptionEnforcement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getVpcResourcesBlockingEncryptionEnforcementOperation(),
    ),
  );

/** Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection. */
export const makeGetVpnConnectionDeviceSampleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      getVpnConnectionDeviceSampleConfigurationOperation(),
    ),
  );

/** Obtain a list of customer gateway devices for which sample configuration files can be provided. The request has no additional parameters. You can also see the list of device types with sample configuration files available under Your customer gateway device in the Amazon Web Services Site-to-Site VPN User Guide. This call returns one page. Use getVpnConnectionDeviceTypesPages to read subsequent pages. */
export const makeGetVpnConnectionDeviceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVpnConnectionDeviceTypesOperation()),
  );

/** Get details of available tunnel endpoint maintenance. */
export const makeGetVpnTunnelReplacementStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(getVpnTunnelReplacementStatusOperation()),
  );

/** Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list. */
export const makeImportClientVpnClientCertificateRevocationList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      importClientVpnClientCertificateRevocationListOperation(),
    ),
  );

/** To import your virtual machines (VMs) with a console-based experience, you can use the Import virtual machine images to Amazon Web Services template in the Migration Hub Orchestrator console. For more information, see the Migration Hub Orchestrator User Guide . */
export const makeImportImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importImageOperation()),
  );

/** We recommend that you use the ImportImage API instead. For more information, see Importing a VM as an image using VM Import/Export in the VM Import/Export User Guide. */
export const makeImportInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importInstanceOperation()),
  );

/** Imports the public key from an RSA or ED25519 key pair that you created using a third-party tool. You give Amazon Web Services only the public key. The private key is never transferred between you and Amazon Web Services. */
export const makeImportKeyPair = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importKeyPairOperation()),
  );

/** Imports a disk into an EBS snapshot. */
export const makeImportSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importSnapshotOperation()),
  );

/** This API action supports only single-volume VMs. To import multi-volume VMs, use ImportImage instead. To import a disk to a snapshot, use ImportSnapshot instead. */
export const makeImportVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(importVolumeOperation()),
  );

/** Lists one or more AMIs that are currently in the Recycle Bin. For more information, see Recycle Bin in the Amazon EC2 User Guide. This call returns one page. Use listImagesInRecycleBinPages to read subsequent pages. */
export const makeListImagesInRecycleBin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(listImagesInRecycleBinOperation()),
  );

/** Lists one or more snapshots that are currently in the Recycle Bin. This call returns one page. Use listSnapshotsInRecycleBinPages to read subsequent pages. */
export const makeListSnapshotsInRecycleBin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(listSnapshotsInRecycleBinOperation()),
  );

/** Lists one or more volumes that are currently in the Recycle Bin. */
export const makeListVolumesInRecycleBin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(listVolumesInRecycleBinOperation()),
  );

/** Locks an Amazon EBS snapshot in either governance or compliance mode to protect it against accidental or malicious deletions for a specific duration. A locked snapshot can't be deleted. */
export const makeLockSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(lockSnapshotOperation()),
  );

/** Modifies the account-level VPC Encryption Control configuration. This sets the encryption control mode and resource exclusions that apply to the VPCs in your account. VPC Encryption Control enables you to enforce encryption for all data in transit within and between VPCs to meet compliance requirements. */
export const makeModifyAccountVpcEncryptionControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyAccountVpcEncryptionControlOperation()),
  );

/** Modifies an attribute of the specified Elastic IP address. For requirements, see Using reverse DNS for email applications. */
export const makeModifyAddressAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyAddressAttributeOperation()),
  );

/** Modifies an existing application status check. You can update the protocol, port, path, thresholds, and other configuration settings. The following rules apply: */
export const makeModifyApplicationStatusCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyApplicationStatusCheckOperation()),
  );

/** Changes the opt-in status of the specified zone group for your account. */
export const makeModifyAvailabilityZoneGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyAvailabilityZoneGroupOperation()),
  );

/** Modifies a Capacity Reservation's capacity, instance eligibility, and the conditions under which it is to be released. You can't modify a Capacity Reservation's instance type, EBS optimization, platform, instance store settings, Availability Zone, or tenancy. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes. For more information, see Modify an active Capacity Reservation. */
export const makeModifyCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyCapacityReservationOperation()),
  );

/** Modifies a Capacity Reservation Fleet. */
export const makeModifyCapacityReservationFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyCapacityReservationFleetOperation()),
  );

/** Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections. */
export const makeModifyClientVpnEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyClientVpnEndpointOperation()),
  );

/** Creates or updates the authorization policy for a Client VPN endpoint. A Client VPN endpoint can have one authorization policy. If a policy already exists for the endpoint, the values that you specify replace the corresponding values in the existing policy, and values that you do not specify remain unchanged. */
export const makeModifyClientVpnEndpointAuthorizationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyClientVpnEndpointAuthorizationPolicyOperation(),
    ),
  );

/** Modifies the default credit option for CPU usage of burstable performance instances. The default credit option is set at the account level per Amazon Web Services Region, and is specified per instance family. All new burstable performance instances in the account launch using the default credit option. */
export const makeModifyDefaultCreditSpecification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyDefaultCreditSpecificationOperation()),
  );

/** Changes the default KMS key for EBS encryption by default for your account in this Region. */
export const makeModifyEbsDefaultKmsKeyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyEbsDefaultKmsKeyIdOperation()),
  );

/** Modifies the specified EC2 Fleet. */
export const makeModifyFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyFleetOperation()),
  );

/** Modifies the specified attribute of the specified Amazon FPGA Image (AFI). */
export const makeModifyFpgaImageAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyFpgaImageAttributeOperation()),
  );

/** Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of host but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled. */
export const makeModifyHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyHostsOperation()),
  );

/** Modifies the ID format for the specified resource on a per-Region basis. You can specify that resources should receive longer IDs (17-character IDs) when they are created. Success means AWS accepted the request. */
export const makeModifyIdFormat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIdFormatOperation()),
  );

/** Modifies the ID format of a resource for a specified IAM user, IAM role, or the root user for an account; or all IAM users, IAM roles, and the root user for an account. You can specify that resources should receive longer IDs (17-character IDs) when they are created. Success means AWS accepted the request. */
export const makeModifyIdentityIdFormat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIdentityIdFormatOperation()),
  );

/** Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time. Success means AWS accepted the request. */
export const makeModifyImageAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyImageAttributeOperation()),
  );

/** Modifies the specified attribute of the specified instance. You can specify only one attribute at a time. Success means AWS accepted the request. */
export const makeModifyInstanceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceAttributeOperation()),
  );

/** Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any open Capacity Reservation with matching attributes, run in On-Demand Instance capacity, or only run in a Capacity Reservation. */
export const makeModifyInstanceCapacityReservationAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyInstanceCapacityReservationAttributesOperation(),
    ),
  );

/** Modifies the specified EC2 Instance Connect Endpoint. */
export const makeModifyInstanceConnectEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceConnectEndpointOperation()),
  );

/** By default, all vCPUs for the instance type are active when you launch an instance. When you configure the number of active vCPUs for the instance, it can help you save on licensing costs and optimize performance. The base cost of the instance remains unchanged. */
export const makeModifyInstanceCpuOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceCpuOptionsOperation()),
  );

/** Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are standard and unlimited. */
export const makeModifyInstanceCreditSpecification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceCreditSpecificationOperation()),
  );

/** Modifies the start time for a scheduled Amazon EC2 instance event. */
export const makeModifyInstanceEventStartTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceEventStartTimeOperation()),
  );

/** Modifies the specified event window. */
export const makeModifyInstanceEventWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceEventWindowOperation()),
  );

/** Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see Simplified automatic recovery. */
export const makeModifyInstanceMaintenanceOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceMaintenanceOptionsOperation()),
  );

/** Modifies the default instance metadata service (IMDS) settings at the account level in the specified Amazon Web Services Region. */
export const makeModifyInstanceMetadataDefaults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceMetadataDefaultsOperation()),
  );

/** Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see Instance metadata and user data in the Amazon EC2 User Guide. */
export const makeModifyInstanceMetadataOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstanceMetadataOptionsOperation()),
  );

/** Change the configuration of the network performance options for an existing instance. */
export const makeModifyInstanceNetworkPerformanceOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyInstanceNetworkPerformanceOptionsOperation(),
    ),
  );

/** Modifies the placement attributes for a specified instance. You can do the following: */
export const makeModifyInstancePlacement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyInstancePlacementOperation()),
  );

/** Modify the configurations of an IPAM. */
export const makeModifyIpam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamOperation()),
  );

/** Modifies the allocation rules in an IPAM policy. */
export const makeModifyIpamPolicyAllocationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPolicyAllocationRulesOperation()),
  );

/** Modify the configurations of an IPAM pool. */
export const makeModifyIpamPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPoolOperation()),
  );

/** Modifies the description of an IPAM pool allocation. For more information, see Modify an IPAM pool allocation in the Amazon VPC IPAM User Guide. */
export const makeModifyIpamPoolAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPoolAllocationOperation()),
  );

/** Modifies an IPAM prefix list resolver. You can update the description and CIDR selection rules. Changes to rules will trigger re-evaluation and potential updates to associated prefix lists. */
export const makeModifyIpamPrefixListResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamPrefixListResolverOperation()),
  );

/** Modifies an IPAM prefix list resolver target. You can update version tracking settings and the desired version of the target prefix list. */
export const makeModifyIpamPrefixListResolverTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyIpamPrefixListResolverTargetOperation(),
    ),
  );

/** Modify a resource CIDR. You can use this action to transfer resource CIDRs between scopes and ignore resource CIDRs that you do not want to manage. If set to false, the resource will not be tracked for overlap, it cannot be auto-imported into a pool, and it will be removed from any pool it has an allocation in. */
export const makeModifyIpamResourceCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamResourceCidrOperation()),
  );

/** Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account. */
export const makeModifyIpamResourceDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamResourceDiscoveryOperation()),
  );

/** Modifies an existing routing policy registration. You can update the authorized ASNs, maximum prefix length, and other properties of a Route Origin Authorization (ROA). */
export const makeModifyIpamRoutingPolicyRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyIpamRoutingPolicyRegistrationOperation(),
    ),
  );

/** Modify an IPAM scope. */
export const makeModifyIpamScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyIpamScopeOperation()),
  );

/** Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified. */
export const makeModifyLaunchTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyLaunchTemplateOperation()),
  );

/** Modifies the specified local gateway route. */
export const makeModifyLocalGatewayRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyLocalGatewayRouteOperation()),
  );

/** Modifies the specified managed prefix list. */
export const makeModifyManagedPrefixList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyManagedPrefixListOperation()),
  );

/** Modifies the managed resource visibility configuration for the account. Use this operation to control whether managed resources are hidden or visible by default. Visibility settings are account-wide and affect all IAM principals uniformly. Hidden resources remain fully operational and billable. */
export const makeModifyManagedResourceVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyManagedResourceVisibilityOperation()),
  );

/** Modifies the metrics in the specified metric category. The metrics that you specify replace the existing metrics. */
export const makeModifyMetricCategory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyMetricCategoryOperation()),
  );

/** Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance. Success means AWS accepted the request. */
export const makeModifyNetworkInterfaceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyNetworkInterfaceAttributeOperation()),
  );

/** Modifies a flex cost allocation policy. Changing a policy document or ShowBackEnabled creates a new version of the policy. Changing only the description doesn't create a new version. */
export const makeModifyNetworkingFlexCostAllocationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyNetworkingFlexCostAllocationPolicyOperation(),
    ),
  );

/** Modifies the options for instance hostnames for the specified instance. */
export const makeModifyPrivateDnsNameOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyPrivateDnsNameOptionsOperation()),
  );

/** Modify public hostname options for a network interface. For more information, see EC2 instance hostnames, DNS names, and domains in the Amazon EC2 User Guide. */
export const makeModifyPublicIpDnsNameOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyPublicIpDnsNameOptionsOperation()),
  );

/** Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type. */
export const makeModifyReservedInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyReservedInstancesOperation()),
  );

/** Modifies the configuration of an existing route server. */
export const makeModifyRouteServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyRouteServerOperation()),
  );

/** Modifies an attribute of the specified security group. To modify the maximum number of inbound or outbound rules, specify MaxRules. If you don't specify an attribute, the request fails. Use MaxRules to set a limit for one security group that differs from your quota for inbound or outbound rules per security group. The value applies separately to IPv4 inbound, IPv4 outbound, IPv6 inbound, and IPv6 outbound rules. */
export const makeModifySecurityGroupAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySecurityGroupAttributeOperation()),
  );

/** Modifies the rules of a security group. */
export const makeModifySecurityGroupRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySecurityGroupRulesOperation()),
  );

/** Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot's list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation. Success means AWS accepted the request. */
export const makeModifySnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySnapshotAttributeOperation()),
  );

/** Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see Archive Amazon EBS snapshots in the Amazon EBS User Guide. */
export const makeModifySnapshotTier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySnapshotTierOperation()),
  );

/** Modifies the specified Spot Fleet request. */
export const makeModifySpotFleetRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySpotFleetRequestOperation()),
  );

/** Modifies a subnet attribute. You can only modify one attribute at a time. Success means AWS accepted the request. */
export const makeModifySubnetAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySubnetAttributeOperation()),
  );

/** Allows or restricts mirroring network services. */
export const makeModifyTrafficMirrorFilterNetworkServices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTrafficMirrorFilterNetworkServicesOperation(),
    ),
  );

/** Modifies the specified Traffic Mirror rule. */
export const makeModifyTrafficMirrorFilterRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTrafficMirrorFilterRuleOperation()),
  );

/** Modifies a Traffic Mirror session. */
export const makeModifyTrafficMirrorSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTrafficMirrorSessionOperation()),
  );

/** Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified. */
export const makeModifyTransitGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTransitGatewayOperation()),
  );

/** Modifies the NAT configuration for the specified transit gateway attachment. Use this operation to do the following: */
export const makeModifyTransitGatewayAttachmentNatConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayAttachmentNatConfigurationOperation(),
    ),
  );

/** Modifies a transit gateway metering policy. */
export const makeModifyTransitGatewayMeteringPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayMeteringPolicyOperation(),
    ),
  );

/** Adds Availability Zones to or removes Availability Zones from the specified network function attachment. The attachment must be in the available state. You must specify at least one Availability Zone to add or remove, and the attachment must keep at least one Availability Zone. */
export const makeModifyTransitGatewayNetworkFunctionAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayNetworkFunctionAttachmentOperation(),
    ),
  );

/** Modifies the options for a transit gateway peering attachment. The peering attachment must be in the available state. */
export const makeModifyTransitGatewayPeeringAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Modifies the specified transit gateway policy table entry. */
export const makeModifyTransitGatewayPolicyTableEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayPolicyTableEntryOperation(),
    ),
  );

/** Modifies a reference (route) to a prefix list in a specified transit gateway route table. */
export const makeModifyTransitGatewayPrefixListReference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyTransitGatewayPrefixListReferenceOperation(),
    ),
  );

/** Modifies the specified VPC attachment. */
export const makeModifyTransitGatewayVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyTransitGatewayVpcAttachmentOperation()),
  );

/** Modifies the configuration of the specified Amazon Web Services Verified Access endpoint. */
export const makeModifyVerifiedAccessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessEndpointOperation()),
  );

/** Modifies the specified Amazon Web Services Verified Access endpoint policy. */
export const makeModifyVerifiedAccessEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVerifiedAccessEndpointPolicyOperation(),
    ),
  );

/** Modifies the specified Amazon Web Services Verified Access group configuration. */
export const makeModifyVerifiedAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessGroupOperation()),
  );

/** Modifies the specified Amazon Web Services Verified Access group policy. */
export const makeModifyVerifiedAccessGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessGroupPolicyOperation()),
  );

/** Modifies the configuration of the specified Amazon Web Services Verified Access instance. */
export const makeModifyVerifiedAccessInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessInstanceOperation()),
  );

/** Modifies the logging configuration for the specified Amazon Web Services Verified Access instance. */
export const makeModifyVerifiedAccessInstanceLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVerifiedAccessInstanceLoggingConfigurationOperation(),
    ),
  );

/** Modifies the configuration of the specified Amazon Web Services Verified Access trust provider. */
export const makeModifyVerifiedAccessTrustProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVerifiedAccessTrustProviderOperation()),
  );

/** You can modify several parameters of an existing EBS volume, including volume size, volume type, and IOPS capacity. If your EBS volume is attached to a current-generation EC2 instance type, you might be able to apply these changes without stopping the instance or detaching the volume from it. For more information about modifying EBS volumes, see Amazon EBS Elastic Volumes in the Amazon EBS User Guide. */
export const makeModifyVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVolumeOperation()),
  );

/** Modifies a volume attribute. Success means AWS accepted the request. */
export const makeModifyVolumeAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVolumeAttributeOperation()),
  );

/** Modifies the specified attribute of the specified VPC. Success means AWS accepted the request. */
export const makeModifyVpcAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcAttributeOperation()),
  );

/** Modify VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even when BPA is not enabled on the account to ensure that there is no traffic disruption to the exclusions when VPC BPA is turned on. */
export const makeModifyVpcBlockPublicAccessExclusion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcBlockPublicAccessExclusionOperation(),
    ),
  );

/** Modify VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to block resources in VPCs and subnets that you own in a Region from reaching or being reached from the internet through internet gateways and egress-only internet gateways. To learn more about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide. */
export const makeModifyVpcBlockPublicAccessOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcBlockPublicAccessOptionsOperation()),
  );

/** Modifies the encryption control configuration for a VPC. You can update the encryption mode and exclusion settings for various gateway types and peering connections. */
export const makeModifyVpcEncryptionControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcEncryptionControlOperation()),
  );

/** Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the Amazon Web Services PrivateLink Guide. */
export const makeModifyVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcEndpointOperation()),
  );

/** Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. */
export const makeModifyVpcEndpointConnectionNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointConnectionNotificationOperation(),
    ),
  );

/** Modifies the billing account for VPC endpoint usage/charges. */
export const makeModifyVpcEndpointPayerResponsibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointPayerResponsibilityOperation(),
    ),
  );

/** Modifies the attributes of the specified VPC endpoint service configuration. */
export const makeModifyVpcEndpointServiceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointServiceConfigurationOperation(),
    ),
  );

/** Modifies the payer responsibility for your VPC endpoint service. */
export const makeModifyVpcEndpointServicePayerResponsibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointServicePayerResponsibilityOperation(),
    ),
  );

/** Modifies the permissions for your VPC endpoint service. You can add or remove permissions for service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your endpoint service. Principal ARNs with path components aren't supported. */
export const makeModifyVpcEndpointServicePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      modifyVpcEndpointServicePermissionsOperation(),
    ),
  );

/** Modifies the VPC peering connection options on one side of a VPC peering connection. */
export const makeModifyVpcPeeringConnectionOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcPeeringConnectionOptionsOperation()),
  );

/** Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to dedicated. */
export const makeModifyVpcTenancy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcTenancyOperation()),
  );

/** Modifies the customer gateway or the target gateway of an Amazon Web Services Site-to-Site VPN connection. To modify the target gateway, the following migration options are available: */
export const makeModifyVpnConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnConnectionOperation()),
  );

/** Modifies the connection options for your Site-to-Site VPN connection. */
export const makeModifyVpnConnectionOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnConnectionOptionsOperation()),
  );

/** Modifies the VPN tunnel endpoint certificate. */
export const makeModifyVpnTunnelCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnTunnelCertificateOperation()),
  );

/** Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see Site-to-Site VPN tunnel options for your Site-to-Site VPN connection in the Amazon Web Services Site-to-Site VPN User Guide. */
export const makeModifyVpnTunnelOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpnTunnelOptionsOperation()),
  );

/** Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled. For more information, see Monitor your instances using CloudWatch in the Amazon EC2 User Guide. */
export const makeMonitorInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(monitorInstancesOperation()),
  );

/** This action is deprecated. */
export const makeMoveAddressToVpc = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(moveAddressToVpcOperation()),
  );

/** Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool. */
export const makeMoveByoipCidrToIpam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(moveByoipCidrToIpamOperation()),
  );

/** Move available capacity from a source Capacity Reservation to a destination Capacity Reservation. The source Capacity Reservation and the destination Capacity Reservation must be active, owned by your Amazon Web Services account, and share the following: */
export const makeMoveCapacityReservationInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(moveCapacityReservationInstancesOperation()),
  );

/** Provisions an IPv4 or IPv6 address range for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised. */
export const makeProvisionByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionByoipCidrOperation()),
  );

/** Provisions your Autonomous System Number (ASN) for use in your Amazon Web Services account. This action requires authorization context for Amazon to bring the ASN to an Amazon Web Services account. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide. */
export const makeProvisionIpamByoasn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionIpamByoasnOperation()),
  );

/** Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it. */
export const makeProvisionIpamPoolCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionIpamPoolCidrOperation()),
  );

/** Provision a CIDR to a public IPv4 pool. */
export const makeProvisionPublicIpv4PoolCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(provisionPublicIpv4PoolCidrOperation()),
  );

/** Purchase the Capacity Block for use with your account. With Capacity Blocks you ensure GPU capacity is available for machine learning (ML) workloads. You must specify the ID of the Capacity Block offering you are purchasing. */
export const makePurchaseCapacityBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseCapacityBlockOperation()),
  );

/** Purchase the Capacity Block extension for use with your account. You must specify the ID of the Capacity Block extension offering you are purchasing. */
export const makePurchaseCapacityBlockExtension = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseCapacityBlockExtensionOperation()),
  );

/** Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account. */
export const makePurchaseHostReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseHostReservationOperation()),
  );

/** Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing. */
export const makePurchaseReservedInstancesOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseReservedInstancesOfferingOperation()),
  );

/** You can no longer purchase Scheduled Instances. */
export const makePurchaseScheduledInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(purchaseScheduledInstancesOperation()),
  );

/** Requests a reboot of the specified instances. This operation is asynchronous; it only queues a request to reboot the specified instances. The operation succeeds if the instances are valid and belong to you. Requests to reboot terminated instances are ignored. Success means AWS accepted the request. */
export const makeRebootInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rebootInstancesOperation()),
  );

/** Registers an AMI. When you're creating an instance-store backed AMI, registering the AMI is the final step in the creation process. For more information about creating AMIs, see Create an AMI from a snapshot and Create an instance-store backed AMI in the Amazon EC2 User Guide. */
export const makeRegisterImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(registerImageOperation()),
  );

/** Registers a set of tag keys to include in scheduled event notifications for your resources. */
export const makeRegisterInstanceEventNotificationAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      registerInstanceEventNotificationAttributesOperation(),
    ),
  );

/** Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For more information, see Multicast on transit gateways in the Amazon Web Services Transit Gateways Guide. */
export const makeRegisterTransitGatewayMulticastGroupMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      registerTransitGatewayMulticastGroupMembersOperation(),
    ),
  );

/** Registers sources (network interfaces) with the specified transit gateway multicast group. */
export const makeRegisterTransitGatewayMulticastGroupSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      registerTransitGatewayMulticastGroupSourcesOperation(),
    ),
  );

/** Rejects a request to assign billing of the available capacity of a shared Capacity Reservation to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity Reservations. */
export const makeRejectCapacityReservationBillingOwnership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectCapacityReservationBillingOwnershipOperation(),
    ),
  );

/** Rejects a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway owner can reject the attachment request to prevent the Client VPN endpoint from routing traffic through the Transit Gateway. */
export const makeRejectTransitGatewayClientVpnAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewayClientVpnAttachmentOperation(),
    ),
  );

/** Rejects a request to associate cross-account subnets with a transit gateway multicast domain. */
export const makeRejectTransitGatewayMulticastDomainAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewayMulticastDomainAssociationsOperation(),
    ),
  );

/** Rejects a transit gateway peering attachment request. */
export const makeRejectTransitGatewayPeeringAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewayPeeringAttachmentOperation(),
    ),
  );

/** Rejects an SSE Connect attachment to a transit gateway. To use this operation, you must have ownership of the transit gateway and must have shared it with the SSE Connect owner using Amazon Web Services Resource Access Manager (Amazon Web Services RAM). */
export const makeRejectTransitGatewaySseConnectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      rejectTransitGatewaySseConnectAttachmentOperation(),
    ),
  );

/** Rejects a request to attach a VPC to a transit gateway. */
export const makeRejectTransitGatewayVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rejectTransitGatewayVpcAttachmentOperation()),
  );

/** Rejects VPC endpoint connection requests to your VPC endpoint service. */
export const makeRejectVpcEndpointConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rejectVpcEndpointConnectionsOperation()),
  );

/** Rejects a VPC peering connection request. The VPC peering connection must be in the pending-acceptance state. Use the DescribeVpcPeeringConnections request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use DeleteVpcPeeringConnection. */
export const makeRejectVpcPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(rejectVpcPeeringConnectionOperation()),
  );

/** Releases the specified Elastic IP address. Success means AWS accepted the request. */
export const makeReleaseAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseAddressOperation()),
  );

/** When you no longer want to use an On-Demand Dedicated Host it can be released. On-Demand billing is stopped and the host goes into released state. The host ID of Dedicated Hosts that have been released can no longer be specified in another request, for example, to modify the host. You must stop or terminate all instances on a host before it can be released. */
export const makeReleaseHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseHostsOperation()),
  );

/** Release an allocation within an IPAM pool. The Region you use should be the IPAM pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for allocations. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using ModifyIpamResourceCidr. For more information, see Release an allocation in the Amazon VPC IPAM User Guide. */
export const makeReleaseIpamPoolAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseIpamPoolAllocationOperation()),
  );

/** Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first. */
export const makeReplaceIamInstanceProfileAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      replaceIamInstanceProfileAssociationOperation(),
    ),
  );

/** Sets or replaces the criteria for Allowed AMIs. */
export const makeReplaceImageCriteriaInAllowedImagesSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      replaceImageCriteriaInAllowedImagesSettingsOperation(),
    ),
  );

/** Replaces or removes the instance type specification for an AMI. The instance type specification defines which instance types are compatible with the AMI. */
export const makeReplaceImageInstanceTypeSpecification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      replaceImageInstanceTypeSpecificationOperation(),
    ),
  );

/** Changes which network ACL a subnet is associated with. By default when you create a subnet, it's automatically associated with the default network ACL. For more information, see Network ACLs in the Amazon VPC User Guide. */
export const makeReplaceNetworkAclAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceNetworkAclAssociationOperation()),
  );

/** Replaces an entry (rule) in a network ACL. For more information, see Network ACLs in the Amazon VPC User Guide. Success means AWS accepted the request. */
export const makeReplaceNetworkAclEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceNetworkAclEntryOperation()),
  );

/** Replaces an existing route within a route table in a VPC. Success means AWS accepted the request. */
export const makeReplaceRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceRouteOperation()),
  );

/** Changes the route table associated with a given subnet, internet gateway, or virtual private gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the new route table. For more information about route tables, see Route tables in the Amazon VPC User Guide. */
export const makeReplaceRouteTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceRouteTableAssociationOperation()),
  );

/** Replaces the specified route in the specified transit gateway route table. */
export const makeReplaceTransitGatewayRoute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceTransitGatewayRouteOperation()),
  );

/** Trigger replacement of specified VPN tunnel. */
export const makeReplaceVpnTunnel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceVpnTunnelOperation()),
  );

/** Submits feedback about the status of an instance. The instance must be in the running state. If your experience with the instance differs from the instance status returned by DescribeInstanceStatus, use ReportInstanceStatus to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks. Success means AWS accepted the request. */
export const makeReportInstanceStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(reportInstanceStatusOperation()),
  );

/** Creates a Spot Fleet request. */
export const makeRequestSpotFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(requestSpotFleetOperation()),
  );

/** Creates a Spot Instance request. */
export const makeRequestSpotInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(requestSpotInstancesOperation()),
  );

/** Resets the attribute of the specified IP address. For requirements, see Using reverse DNS for email applications. */
export const makeResetAddressAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetAddressAttributeOperation()),
  );

/** Resets the default KMS key for EBS encryption for your account in this Region to the Amazon Web Services managed KMS key for EBS. */
export const makeResetEbsDefaultKmsKeyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetEbsDefaultKmsKeyIdOperation()),
  );

/** Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute. */
export const makeResetFpgaImageAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetFpgaImageAttributeOperation()),
  );

/** Resets an attribute of an AMI to its default value. Success means AWS accepted the request. */
export const makeResetImageAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetImageAttributeOperation()),
  );

/** Resets an attribute of an instance to its default value. To reset the kernel or ramdisk, the instance must be in a stopped state. To reset the sourceDestCheck, the instance can be either running or stopped. Success means AWS accepted the request. */
export const makeResetInstanceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetInstanceAttributeOperation()),
  );

/** Resets a network interface attribute. You can specify only one attribute at a time. Success means AWS accepted the request. */
export const makeResetNetworkInterfaceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetNetworkInterfaceAttributeOperation()),
  );

/** Resets an attribute of the specified security group to its default value. To reset MaxRules and use your account-level quota for inbound or outbound rules per security group, specify maxRules for Attribute. */
export const makeResetSecurityGroupAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetSecurityGroupAttributeOperation()),
  );

/** Resets permission settings for the specified snapshot. Success means AWS accepted the request. */
export const makeResetSnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(resetSnapshotAttributeOperation()),
  );

/** This action is deprecated. */
export const makeRestoreAddressToClassic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreAddressToClassicOperation()),
  );

/** Restores an AMI from the Recycle Bin. For more information, see Recover deleted Amazon EBS snapshots and EBS-back AMIs with Recycle Bin in the Amazon EC2 User Guide. */
export const makeRestoreImageFromRecycleBin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreImageFromRecycleBinOperation()),
  );

/** Restores the entries from a previous version of a managed prefix list to a new version of the prefix list. */
export const makeRestoreManagedPrefixListVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreManagedPrefixListVersionOperation()),
  );

/** Restores a snapshot from the Recycle Bin. For more information, see Restore snapshots from the Recycle Bin in the Amazon EBS User Guide. */
export const makeRestoreSnapshotFromRecycleBin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreSnapshotFromRecycleBinOperation()),
  );

/** Restores an archived Amazon EBS snapshot for use temporarily or permanently, or modifies the restore period or restore type for a snapshot that was previously temporarily restored. */
export const makeRestoreSnapshotTier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreSnapshotTierOperation()),
  );

/** Restores a volume from the Recycle Bin. For more information, see Restore volumes from the Recycle Bin in the Amazon EBS User Guide. */
export const makeRestoreVolumeFromRecycleBin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(restoreVolumeFromRecycleBinOperation()),
  );

/** Removes an ingress authorization rule from a Client VPN endpoint. */
export const makeRevokeClientVpnIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(revokeClientVpnIngressOperation()),
  );

/** Removes the specified outbound (egress) rules from the specified security group. */
export const makeRevokeSecurityGroupEgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(revokeSecurityGroupEgressOperation()),
  );

/** Removes the specified inbound (ingress) rules from a security group. */
export const makeRevokeSecurityGroupIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(revokeSecurityGroupIngressOperation()),
  );

/** Launches the specified number of instances using an AMI for which you have permissions. */
export const makeRunInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(runInstancesOperation()),
  );

/** Launches the specified Scheduled Instances. */
export const makeRunScheduledInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(runScheduledInstancesOperation()),
  );

/** Searches for routes in the specified local gateway route table. This call returns one page. Use searchLocalGatewayRoutesPages to read subsequent pages. */
export const makeSearchLocalGatewayRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(searchLocalGatewayRoutesOperation()),
  );

/** Searches one or more transit gateway multicast groups and returns the group membership information. This call returns one page. Use searchTransitGatewayMulticastGroupsPages to read subsequent pages. */
export const makeSearchTransitGatewayMulticastGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      searchTransitGatewayMulticastGroupsOperation(),
    ),
  );

/** Searches for routes in the specified transit gateway route table. This call returns one page. Use searchTransitGatewayRoutesPages to read subsequent pages. */
export const makeSearchTransitGatewayRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(searchTransitGatewayRoutesOperation()),
  );

/** Sends a diagnostic interrupt to the specified Amazon EC2 instance to trigger a kernel panic (on Linux instances), or a blue screen/stop error (on Windows instances). For instances based on Intel and AMD processors, the interrupt is received as a non-maskable interrupt (NMI). Success means AWS accepted the request. */
export const makeSendDiagnosticInterrupt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(sendDiagnosticInterruptOperation()),
  );

/** Generates an account status report. The report is generated asynchronously, and can take several hours to complete. */
export const makeStartDeclarativePoliciesReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(startDeclarativePoliciesReportOperation()),
  );

/** Starts an Amazon EBS-backed instance that you've previously stopped. */
export const makeStartInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(startInstancesOperation()),
  );

/** Starts analyzing the specified Network Access Scope. */
export const makeStartNetworkInsightsAccessScopeAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      startNetworkInsightsAccessScopeAnalysisOperation(),
    ),
  );

/** Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path. */
export const makeStartNetworkInsightsAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(startNetworkInsightsAnalysisOperation()),
  );

/** Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service. */
export const makeStartVpcEndpointServicePrivateDnsVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      startVpcEndpointServicePrivateDnsVerificationOperation(),
    ),
  );

/** Stops an Amazon EBS-backed instance. You can restart your instance at any time using the StartInstances API. For more information, see Stop and start Amazon EC2 instances in the Amazon EC2 User Guide. */
export const makeStopInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(stopInstancesOperation()),
  );

/** Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user. */
export const makeTerminateClientVpnConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(terminateClientVpnConnectionsOperation()),
  );

/** Terminates (deletes) the specified instances. This operation is idempotent; if you terminate an instance more than once, each call succeeds. */
export const makeTerminateInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(terminateInstancesOperation()),
  );

/** Unassigns the specified IPv6 addresses or Prefix Delegation prefixes from a network interface. */
export const makeUnassignIpv6Addresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unassignIpv6AddressesOperation()),
  );

/** Unassigns the specified secondary private IP addresses or IPv4 Prefix Delegation prefixes from a network interface. Success means AWS accepted the request. */
export const makeUnassignPrivateIpAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unassignPrivateIpAddressesOperation()),
  );

/** Unassigns secondary private IPv4 addresses from a private NAT gateway. You cannot unassign your primary private IP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
export const makeUnassignPrivateNatGatewayAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unassignPrivateNatGatewayAddressOperation()),
  );

/** Unlocks a snapshot that is locked in governance mode or that is locked in compliance mode but still in the cooling-off period. You can't unlock a snapshot that is locked in compliance mode after the cooling-off period has expired. */
export const makeUnlockSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unlockSnapshotOperation()),
  );

/** Disables detailed monitoring for a running instance. For more information, see Monitoring your instances and volumes in the Amazon EC2 User Guide. */
export const makeUnmonitorInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(unmonitorInstancesOperation()),
  );

/** Activates or deactivates tag keys for monitoring by EC2 Capacity Manager. Activated tag keys are included as dimensions in capacity metric data, enabling you to group and filter metrics by tag values. */
export const makeUpdateCapacityManagerMonitoredTagKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateCapacityManagerMonitoredTagKeysOperation(),
    ),
  );

/** Updates the Organizations access setting for EC2 Capacity Manager. This controls whether Capacity Manager can aggregate data from all accounts in your Amazon Web Services Organization or only from the current account. */
export const makeUpdateCapacityManagerOrganizationsAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateCapacityManagerOrganizationsAccessOperation(),
    ),
  );

/** Modifies the number of instances allocated to an interruptible reservation, allowing you to add more capacity or reclaim capacity to your source Capacity Reservation. */
export const makeUpdateInterruptibleCapacityReservationAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateInterruptibleCapacityReservationAllocationOperation(),
    ),
  );

/** Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request. */
export const makeUpdateSecurityGroupRuleDescriptionsEgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateSecurityGroupRuleDescriptionsEgressOperation(),
    ),
  );

/** Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request. */
export const makeUpdateSecurityGroupRuleDescriptionsIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      updateSecurityGroupRuleDescriptionsIngressOperation(),
    ),
  );

/** Validates whether the specified security groups can be associated with a single network interface. The operation checks Amazon Virtual Private Cloud (Amazon VPC) quotas. It checks inbound or outbound rules per security group and security groups per network interface. Only authorized Amazon Web Services services can call this operation. */
export const makeValidateSecurityGroupQuotasForInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(
      validateSecurityGroupQuotasForInterfaceOperation(),
    ),
  );

/** Stops advertising an address range that is provisioned as an address pool. */
export const makeWithdrawByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(withdrawByoipCidrOperation()),
  );

const bindEC2Operations = (aws: Success<typeof AwsClient>) => {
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
    /** Accepts an SSE Connect attachment to a transit gateway. To use this operation, you must have ownership of the transit gateway and must have shared it with the SSE Connect owner using Amazon Web Services Resource Access Manager (Amazon Web Services RAM). */
    acceptTransitGatewaySseConnectAttachment: bindOperation(
      acceptTransitGatewaySseConnectAttachmentOperation(),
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
    /** Associates an additional KMS key with an encrypted Amazon EBS snapshot. With the associated key, you have a second, independent way to access the snapshot's data, in addition to the key the snapshot is already encrypted under. Associating a key doesn't re-encrypt the snapshot or grant access to its original key. */
    associateKmsKeyId: bindOperation(associateKmsKeyIdOperation()),
    /** Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway. For more information, see Work with NAT gateways in the Amazon VPC User Guide. */
    associateNatGatewayAddress: bindOperation(
      associateNatGatewayAddressOperation(),
    ),
    /** Associates a flex cost allocation policy with one or more network resources. You can associate the policy directly with specific resources by resource ID, or you can associate it with a scope of resources in an account, Amazon VPC, or subnet. */
    associateNetworkingFlexCostAllocationPolicy: bindOperation(
      associateNetworkingFlexCostAllocationPolicyOperation(),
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
  };
};

const bindEC2ClientGroup2 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
    /** Copies the specified Amazon FPGA Image (AFI) to the current Region. */
    copyFpgaImage: bindOperation(copyFpgaImageOperation()),
    /** Initiates an AMI copy operation. You must specify the source AMI ID and both the source and destination locations. The copy operation must be initiated in the destination Region. */
    copyImage: bindOperation(copyImageOperation()),
    /** Creates an exact copy of an Amazon EBS snapshot. */
    copySnapshot: bindOperation(copySnapshotOperation()),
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
    /** Creates a report that shows how your image is used across other Amazon Web Services accounts. The report provides visibility into which accounts are using the specified image, and how many resources (EC2 instances, EC2 launch templates, Image Builder image recipes, or Image Builder container recipes) are referencing it. */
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
    /** Creates a metric category. A metric category is a set of additional metrics that you can associate with an instance that has detailed monitoring enabled. */
    createMetricCategory: bindOperation(createMetricCategoryOperation()),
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
    /** Creates a flex cost allocation policy for Networking Flexible Cost Allocation (FCA), a feature of Amazon Virtual Private Cloud (Amazon VPC). The policy allocates the charges of a shared networking resource at the reporting granularity that you specify. You can create a policy for one of the following resource types: NAT gateways, Amazon VPC peering connections, or EC2 instances. Policies can allocate data transfer charges for all three types, and data processing charges for NAT gateways. */
    createNetworkingFlexCostAllocationPolicy: bindOperation(
      createNetworkingFlexCostAllocationPolicyOperation(),
    ),
    /** Creates a placement group in which to launch instances. The strategy of the placement group determines how the instances are organized within the group. */
    createPlacementGroup: bindOperation(createPlacementGroupOperation()),
    /** Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status of pool creation, use DescribePublicIpv4Pools. */
    createPublicIpv4Pool: bindOperation(createPublicIpv4PoolOperation()),
  };
};

const bindEC2ClientGroup3 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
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
    /** Creates a secondary network ACL in a secondary network. */
    createSecondaryNetworkAcl: bindOperation(
      createSecondaryNetworkAclOperation(),
    ),
    /** Associates a secondary network ACL with a secondary subnet. The secondary network ACL and the secondary subnet must belong to the same secondary network. The address family of the secondary network ACL must match the address family of the secondary subnet's CIDR block. This operation is supported only for secondary subnets in virtual-edge secondary networks. */
    createSecondaryNetworkAclAssociation: bindOperation(
      createSecondaryNetworkAclAssociationOperation(),
    ),
    /** Creates one or more entries in a secondary network ACL. */
    createSecondaryNetworkAclEntries: bindOperation(
      createSecondaryNetworkAclEntriesOperation(),
    ),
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
    /** Creates a network function attachment that connects the specified transit gateway to a Gateway Load Balancer endpoint service. Traffic that you route to the attachment is sent to the network function appliances behind the endpoint service. To use this operation, you must be the owner of the transit gateway. */
    createTransitGatewayNetworkFunctionAttachment: bindOperation(
      createTransitGatewayNetworkFunctionAttachmentOperation(),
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
    /** Creates a virtual edge network gateway in a secondary network. */
    createVirtualEdgeNetworkGateway: bindOperation(
      createVirtualEdgeNetworkGatewayOperation(),
    ),
    /** Creates an allowed advertisement for a virtual edge network gateway. */
    createVirtualEdgeNetworkGatewayAllowedAdvertisement: bindOperation(
      createVirtualEdgeNetworkGatewayAllowedAdvertisementOperation(),
    ),
    /** Creates a route table for a virtual edge network gateway. */
    createVirtualEdgeNetworkGatewayRouteTable: bindOperation(
      createVirtualEdgeNetworkGatewayRouteTableOperation(),
    ),
    /** Associates a virtual edge network gateway route table with a secondary subnet. */
    createVirtualEdgeNetworkGatewayRouteTableAssociation: bindOperation(
      createVirtualEdgeNetworkGatewayRouteTableAssociationOperation(),
    ),
    /** Creates one or more static routes in a virtual edge network gateway route table. */
    createVirtualEdgeNetworkGatewayRoutes: bindOperation(
      createVirtualEdgeNetworkGatewayRoutesOperation(),
    ),
    /** Creates a virtual edge network route server peer in a secondary subnet. */
    createVirtualEdgeNetworkRouteServerPeer: bindOperation(
      createVirtualEdgeNetworkRouteServerPeerOperation(),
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
  };
};

const bindEC2ClientGroup4 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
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
    /** Deletes the specified metric category. Associations between the metric category and your instances are removed asynchronously. */
    deleteMetricCategory: bindOperation(deleteMetricCategoryOperation()),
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
    /** Deletes one or more flex cost allocation policies. */
    deleteNetworkingFlexCostAllocationPolicies: bindOperation(
      deleteNetworkingFlexCostAllocationPoliciesOperation(),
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
    /** Deletes a secondary network. You must delete all secondary subnets, virtual edge network gateways, and secondary network ACLs in the secondary network before you can delete the secondary network. */
    deleteSecondaryNetwork: bindOperation(deleteSecondaryNetworkOperation()),
    /** Deletes a secondary network ACL. You must delete all associations for the secondary network ACL before you can delete it. You don't need to delete its entries first. */
    deleteSecondaryNetworkAcl: bindOperation(
      deleteSecondaryNetworkAclOperation(),
    ),
    /** Deletes an association between a secondary network ACL and a secondary subnet. */
    deleteSecondaryNetworkAclAssociation: bindOperation(
      deleteSecondaryNetworkAclAssociationOperation(),
    ),
    /** Deletes one or more entries from a secondary network ACL. */
    deleteSecondaryNetworkAclEntries: bindOperation(
      deleteSecondaryNetworkAclEntriesOperation(),
    ),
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
  return {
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
    /** Deletes the specified network function attachment. The attachment must be in the available or pendingAcceptance state. */
    deleteTransitGatewayNetworkFunctionAttachment: bindOperation(
      deleteTransitGatewayNetworkFunctionAttachmentOperation(),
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
    /** Deletes a virtual edge network gateway. A virtual edge network gateway must not have any route tables or allowed advertisements prior to deletion. */
    deleteVirtualEdgeNetworkGateway: bindOperation(
      deleteVirtualEdgeNetworkGatewayOperation(),
    ),
    /** Deletes an allowed advertisement from a virtual edge network gateway. */
    deleteVirtualEdgeNetworkGatewayAllowedAdvertisement: bindOperation(
      deleteVirtualEdgeNetworkGatewayAllowedAdvertisementOperation(),
    ),
    /** Deletes a virtual edge network gateway route table. A route table must not have any route table associations prior to deletion. You don't need to delete the routes in the route table first. */
    deleteVirtualEdgeNetworkGatewayRouteTable: bindOperation(
      deleteVirtualEdgeNetworkGatewayRouteTableOperation(),
    ),
    /** Deletes an association between a virtual edge network gateway route table and a secondary subnet. */
    deleteVirtualEdgeNetworkGatewayRouteTableAssociation: bindOperation(
      deleteVirtualEdgeNetworkGatewayRouteTableAssociationOperation(),
    ),
    /** Deletes one or more static routes from a virtual edge network gateway route table. */
    deleteVirtualEdgeNetworkGatewayRoutes: bindOperation(
      deleteVirtualEdgeNetworkGatewayRoutesOperation(),
    ),
    /** Deletes a virtual edge network route server peer. */
    deleteVirtualEdgeNetworkRouteServerPeer: bindOperation(
      deleteVirtualEdgeNetworkRouteServerPeerOperation(),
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
  };
};

const bindEC2ClientGroup6 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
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
  return {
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
  };
};

const bindEC2ClientGroup7 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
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
  const describeMetricCategoriesOperationDefinition =
    describeMetricCategoriesOperation();
  const describeMovingAddressesOperationDefinition =
    describeMovingAddressesOperation();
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
  const describeNetworkingFlexCostAllocationPoliciesOperationDefinition =
    describeNetworkingFlexCostAllocationPoliciesOperation();
  const describeNetworkingFlexCostAllocationPolicyAssociationsOperationDefinition =
    describeNetworkingFlexCostAllocationPolicyAssociationsOperation();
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
  const describeSecondaryNetworkAclAssociationsOperationDefinition =
    describeSecondaryNetworkAclAssociationsOperation();
  const describeSecondaryNetworkAclEntriesOperationDefinition =
    describeSecondaryNetworkAclEntriesOperation();
  const describeSecondaryNetworkAclsOperationDefinition =
    describeSecondaryNetworkAclsOperation();
  const describeSecondaryNetworksOperationDefinition =
    describeSecondaryNetworksOperation();
  const describeSecondarySubnetsOperationDefinition =
    describeSecondarySubnetsOperation();
  const describeSecurityGroupRulesOperationDefinition =
    describeSecurityGroupRulesOperation();
  return {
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
    /** Describes the specified metric categories, or all of your metric categories. This call returns one page. Use describeMetricCategoriesPages to read subsequent pages. */
    describeMetricCategories: bindOperation(
      describeMetricCategoriesOperationDefinition,
    ),
    /** This action is deprecated. This call returns one page. Use describeMovingAddressesPages to read subsequent pages. */
    describeMovingAddresses: bindOperation(
      describeMovingAddressesOperationDefinition,
    ),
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
    /** Describes one or more of your flex cost allocation policies. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use describeNetworkingFlexCostAllocationPoliciesPages to read subsequent pages. */
    describeNetworkingFlexCostAllocationPolicies: bindOperation(
      describeNetworkingFlexCostAllocationPoliciesOperationDefinition,
    ),
    /** Describes the associations between your flex cost allocation policies and network resources. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use describeNetworkingFlexCostAllocationPolicyAssociationsPages to read subsequent pages. */
    describeNetworkingFlexCostAllocationPolicyAssociations: bindOperation(
      describeNetworkingFlexCostAllocationPolicyAssociationsOperationDefinition,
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
    /** Describes one or more secondary network ACL associations. This call returns one page. Use describeSecondaryNetworkAclAssociationsPages to read subsequent pages. */
    describeSecondaryNetworkAclAssociations: bindOperation(
      describeSecondaryNetworkAclAssociationsOperationDefinition,
    ),
    /** Describes the entries in your secondary network ACLs. This call returns one page. Use describeSecondaryNetworkAclEntriesPages to read subsequent pages. */
    describeSecondaryNetworkAclEntries: bindOperation(
      describeSecondaryNetworkAclEntriesOperationDefinition,
    ),
    /** Describes one or more secondary network ACLs. This call returns one page. Use describeSecondaryNetworkAclsPages to read subsequent pages. */
    describeSecondaryNetworkAcls: bindOperation(
      describeSecondaryNetworkAclsOperationDefinition,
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
    describeMetricCategoriesPages: bindOperationPages(
      describeMetricCategoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMovingAddressesPages: bindOperationPages(
      describeMovingAddressesOperationDefinition,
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
    describeNetworkingFlexCostAllocationPoliciesPages: bindOperationPages(
      describeNetworkingFlexCostAllocationPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkingFlexCostAllocationPolicyAssociationsPages:
      bindOperationPages(
        describeNetworkingFlexCostAllocationPolicyAssociationsOperationDefinition,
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
    describeSecondaryNetworkAclAssociationsPages: bindOperationPages(
      describeSecondaryNetworkAclAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecondaryNetworkAclEntriesPages: bindOperationPages(
      describeSecondaryNetworkAclEntriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecondaryNetworkAclsPages: bindOperationPages(
      describeSecondaryNetworkAclsOperationDefinition,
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
  };
};

const bindEC2ClientGroup8 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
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
  const describeVerifiedAccessGroupsOperationDefinition =
    describeVerifiedAccessGroupsOperation();
  const describeVerifiedAccessInstanceLoggingConfigurationsOperationDefinition =
    describeVerifiedAccessInstanceLoggingConfigurationsOperation();
  const describeVerifiedAccessInstancesOperationDefinition =
    describeVerifiedAccessInstancesOperation();
  const describeVerifiedAccessTrustProvidersOperationDefinition =
    describeVerifiedAccessTrustProvidersOperation();
  const describeVirtualEdgeNetworkGatewayAllowedAdvertisementsOperationDefinition =
    describeVirtualEdgeNetworkGatewayAllowedAdvertisementsOperation();
  const describeVirtualEdgeNetworkGatewayRouteTableAssociationsOperationDefinition =
    describeVirtualEdgeNetworkGatewayRouteTableAssociationsOperation();
  const describeVirtualEdgeNetworkGatewayRouteTableFibOperationDefinition =
    describeVirtualEdgeNetworkGatewayRouteTableFibOperation();
  const describeVirtualEdgeNetworkGatewayRouteTableRibOperationDefinition =
    describeVirtualEdgeNetworkGatewayRouteTableRibOperation();
  const describeVirtualEdgeNetworkGatewayRouteTablesOperationDefinition =
    describeVirtualEdgeNetworkGatewayRouteTablesOperation();
  const describeVirtualEdgeNetworkGatewayRoutesOperationDefinition =
    describeVirtualEdgeNetworkGatewayRoutesOperation();
  const describeVirtualEdgeNetworkGatewaysOperationDefinition =
    describeVirtualEdgeNetworkGatewaysOperation();
  const describeVirtualEdgeNetworkRouteServerPeersOperationDefinition =
    describeVirtualEdgeNetworkRouteServerPeersOperation();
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
  return {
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
    /** Describes one or more network function attachments. You can describe attachments that you own or that are attached to a transit gateway that you own. */
    describeTransitGatewayNetworkFunctionAttachments: bindOperation(
      describeTransitGatewayNetworkFunctionAttachmentsOperation(),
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
    /** Describes the allowed advertisements for your virtual edge network gateways. This call returns one page. Use describeVirtualEdgeNetworkGatewayAllowedAdvertisementsPages to read subsequent pages. */
    describeVirtualEdgeNetworkGatewayAllowedAdvertisements: bindOperation(
      describeVirtualEdgeNetworkGatewayAllowedAdvertisementsOperationDefinition,
    ),
    /** Describes one or more virtual edge network gateway route table associations. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTableAssociationsPages to read subsequent pages. */
    describeVirtualEdgeNetworkGatewayRouteTableAssociations: bindOperation(
      describeVirtualEdgeNetworkGatewayRouteTableAssociationsOperationDefinition,
    ),
    /** Describes the forwarding information base (FIB) of a virtual edge network gateway route table. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTableFibPages to read subsequent pages. */
    describeVirtualEdgeNetworkGatewayRouteTableFib: bindOperation(
      describeVirtualEdgeNetworkGatewayRouteTableFibOperationDefinition,
    ),
    /** Describes the routing information base (RIB) of a virtual edge network gateway route table. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTableRibPages to read subsequent pages. */
    describeVirtualEdgeNetworkGatewayRouteTableRib: bindOperation(
      describeVirtualEdgeNetworkGatewayRouteTableRibOperationDefinition,
    ),
    /** Describes one or more virtual edge network gateway route tables. This call returns one page. Use describeVirtualEdgeNetworkGatewayRouteTablesPages to read subsequent pages. */
    describeVirtualEdgeNetworkGatewayRouteTables: bindOperation(
      describeVirtualEdgeNetworkGatewayRouteTablesOperationDefinition,
    ),
    /** Describes the static routes in your virtual edge network gateway route tables. This call returns one page. Use describeVirtualEdgeNetworkGatewayRoutesPages to read subsequent pages. */
    describeVirtualEdgeNetworkGatewayRoutes: bindOperation(
      describeVirtualEdgeNetworkGatewayRoutesOperationDefinition,
    ),
    /** Describes one or more virtual edge network gateways. This call returns one page. Use describeVirtualEdgeNetworkGatewaysPages to read subsequent pages. */
    describeVirtualEdgeNetworkGateways: bindOperation(
      describeVirtualEdgeNetworkGatewaysOperationDefinition,
    ),
    /** Describes one or more virtual edge network route server peers. This call returns one page. Use describeVirtualEdgeNetworkRouteServerPeersPages to read subsequent pages. */
    describeVirtualEdgeNetworkRouteServerPeers: bindOperation(
      describeVirtualEdgeNetworkRouteServerPeersOperationDefinition,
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
    describeVirtualEdgeNetworkGatewayAllowedAdvertisementsPages:
      bindOperationPages(
        describeVirtualEdgeNetworkGatewayAllowedAdvertisementsOperationDefinition,
      ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkGatewayRouteTableAssociationsPages:
      bindOperationPages(
        describeVirtualEdgeNetworkGatewayRouteTableAssociationsOperationDefinition,
      ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkGatewayRouteTableFibPages: bindOperationPages(
      describeVirtualEdgeNetworkGatewayRouteTableFibOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkGatewayRouteTableRibPages: bindOperationPages(
      describeVirtualEdgeNetworkGatewayRouteTableRibOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkGatewayRouteTablesPages: bindOperationPages(
      describeVirtualEdgeNetworkGatewayRouteTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkGatewayRoutesPages: bindOperationPages(
      describeVirtualEdgeNetworkGatewayRoutesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkGatewaysPages: bindOperationPages(
      describeVirtualEdgeNetworkGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVirtualEdgeNetworkRouteServerPeersPages: bindOperationPages(
      describeVirtualEdgeNetworkRouteServerPeersOperationDefinition,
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
  };
};

const bindEC2ClientGroup9 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
  const describeVpcsOperationDefinition = describeVpcsOperation();
  const describeVpnConcentratorsOperationDefinition =
    describeVpnConcentratorsOperation();
  return {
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
    /** Disables the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account or the delegated administrator for Amazon EC2. */
    disableAwsOrganizationsFeature: bindOperation(
      disableAwsOrganizationsFeatureOperation(),
    ),
    /** Disables the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account. You must first disable every feature of the integration with DisableAwsOrganizationsFeature. While any feature is enabled, this operation returns OperationNotPermitted. */
    disableAwsOrganizationsManagement: bindOperation(
      disableAwsOrganizationsManagementOperation(),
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
    /** Removes an associated KMS key from an Amazon EBS snapshot. After you disassociate the key, it can no longer be used to access the snapshot's data. The snapshot's original encryption key is unaffected. */
    disassociateKmsKeyId: bindOperation(disassociateKmsKeyIdOperation()),
    /** Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot disassociate your primary EIP. For more information, see Edit secondary IP address associations in the Amazon VPC User Guide. */
    disassociateNatGatewayAddress: bindOperation(
      disassociateNatGatewayAddressOperation(),
    ),
    /** Disassociates a flex cost allocation policy from one or more network resources. */
    disassociateNetworkingFlexCostAllocationPolicy: bindOperation(
      disassociateNetworkingFlexCostAllocationPolicyOperation(),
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
    /** Enables the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Feature enablement is per Region, so enable the feature in each Region where you want it to apply. Call this operation from the management account or the delegated administrator for Amazon EC2. You must first turn on the integration with EnableAwsOrganizationsManagement. */
    enableAwsOrganizationsFeature: bindOperation(
      enableAwsOrganizationsFeatureOperation(),
    ),
    /** Enables the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account, after you enable trusted access for the service principal organizations.ec2.amazonaws.com in Amazon Web Services Organizations. */
    enableAwsOrganizationsManagement: bindOperation(
      enableAwsOrganizationsManagementOperation(),
    ),
    /** Enables EC2 Capacity Manager for your account. This starts data ingestion for your EC2 capacity usage across On-Demand, Spot, and Capacity Reservations. Initial data processing may take several hours to complete. */
    enableCapacityManager: bindOperation(enableCapacityManagerOperation()),
    /** Enables EBS encryption by default for your account in the current Region. */
    enableEbsEncryptionByDefault: bindOperation(
      enableEbsEncryptionByDefaultOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcsPages: bindOperationPages(describeVpcsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpnConcentratorsPages: bindOperationPages(
      describeVpnConcentratorsOperationDefinition,
    ),
  };
};

const bindEC2ClientGroup10 = ({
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
  const getImageFindingsOperationDefinition = getImageFindingsOperation();
  const getInstanceTypesFromInstanceRequirementsOperationDefinition =
    getInstanceTypesFromInstanceRequirementsOperation();
  const getIpamAddressHistoryOperationDefinition =
    getIpamAddressHistoryOperation();
  const getIpamDiscoveredAccountsOperationDefinition =
    getIpamDiscoveredAccountsOperation();
  const getIpamDiscoveredResourceCidrsOperationDefinition =
    getIpamDiscoveredResourceCidrsOperation();
  return {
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
    /** Initiates a failover for a single Multi-Availability Zone (Multi-AZ) EBS volume, or fails over all Multi-AZ volumes that are attached to an instance and have their active replica in the instance's Availability Zone. During a failover, EBS promotes the standby replica to the active replica. After the failover, the volume's active and standby Availability Zones are swapped. */
    failoverVolumes: bindOperation(failoverVolumesOperation()),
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
    /** Gets the state of the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services Region. Call this operation from the management account or the delegated administrator for Amazon EC2. */
    getAwsOrganizationsFeatureState: bindOperation(
      getAwsOrganizationsFeatureStateOperation(),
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
  };
};

const bindEC2ClientGroup11 = ({
  bindOperation,
  bindOperationPages,
}: ReturnType<typeof bindEC2Operations>) => {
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
  const listSnapshotsInRecycleBinOperationDefinition =
    listSnapshotsInRecycleBinOperation();
  return {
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
    /** Retrieves the versions of a flex cost allocation policy. */
    getNetworkingFlexCostAllocationPolicyVersions: bindOperation(
      getNetworkingFlexCostAllocationPolicyVersionsOperation(),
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
    /** Modifies the metrics in the specified metric category. The metrics that you specify replace the existing metrics. */
    modifyMetricCategory: bindOperation(modifyMetricCategoryOperation()),
    /** Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance. Success means AWS accepted the request. */
    modifyNetworkInterfaceAttribute: bindOperation(
      modifyNetworkInterfaceAttributeOperation(),
    ),
    /** Modifies a flex cost allocation policy. Changing a policy document or ShowBackEnabled creates a new version of the policy. Changing only the description doesn't create a new version. */
    modifyNetworkingFlexCostAllocationPolicy: bindOperation(
      modifyNetworkingFlexCostAllocationPolicyOperation(),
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
    /** Modifies an attribute of the specified security group. To modify the maximum number of inbound or outbound rules, specify MaxRules. If you don't specify an attribute, the request fails. Use MaxRules to set a limit for one security group that differs from your quota for inbound or outbound rules per security group. The value applies separately to IPv4 inbound, IPv4 outbound, IPv6 inbound, and IPv6 outbound rules. */
    modifySecurityGroupAttribute: bindOperation(
      modifySecurityGroupAttributeOperation(),
    ),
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
    /** Adds Availability Zones to or removes Availability Zones from the specified network function attachment. The attachment must be in the available state. You must specify at least one Availability Zone to add or remove, and the attachment must keep at least one Availability Zone. */
    modifyTransitGatewayNetworkFunctionAttachment: bindOperation(
      modifyTransitGatewayNetworkFunctionAttachmentOperation(),
    ),
    /** Modifies the options for a transit gateway peering attachment. The peering attachment must be in the available state. */
    modifyTransitGatewayPeeringAttachment: bindOperation(
      modifyTransitGatewayPeeringAttachmentOperation(),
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
  };
};

const bindEC2ClientGroup13 = ({
  bindOperation,
}: ReturnType<typeof bindEC2Operations>) => {
  return {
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
    /** Rejects an SSE Connect attachment to a transit gateway. To use this operation, you must have ownership of the transit gateway and must have shared it with the SSE Connect owner using Amazon Web Services Resource Access Manager (Amazon Web Services RAM). */
    rejectTransitGatewaySseConnectAttachment: bindOperation(
      rejectTransitGatewaySseConnectAttachmentOperation(),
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
  };
};

const bindEC2ClientGroup14 = ({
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
    /** Resets an attribute of the specified security group to its default value. To reset MaxRules and use your account-level quota for inbound or outbound rules per security group, specify maxRules for Attribute. */
    resetSecurityGroupAttribute: bindOperation(
      resetSecurityGroupAttributeOperation(),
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
  ReturnType<typeof bindEC2ClientGroup13> &
  ReturnType<typeof bindEC2ClientGroup14>;

/** The makeEC2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEC2Client = /* @__PURE__ */ map(
  AwsClient,
  (aws): EC2Client => {
    const binders = bindEC2Operations(aws);
    return assign(
      assign(
        assign(
          assign(
            assign(
              assign(
                assign(
                  assign(
                    assign(
                      assign(
                        assign(
                          assign(
                            assign(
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
      ),
      bindEC2ClientGroup14(binders),
    );
  },
);
