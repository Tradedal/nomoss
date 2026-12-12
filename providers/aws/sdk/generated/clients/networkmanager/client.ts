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
  AcceptAttachmentRequest as Schemas_AcceptAttachmentRequest,
  AcceptAttachmentResponseContent as Schemas_AcceptAttachmentResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateConnectPeerRequest as Schemas_AssociateConnectPeerRequest,
  AssociateConnectPeerResponseContent as Schemas_AssociateConnectPeerResponseContent,
  AssociateCustomerGatewayRequest as Schemas_AssociateCustomerGatewayRequest,
  AssociateCustomerGatewayResponseContent as Schemas_AssociateCustomerGatewayResponseContent,
  AssociateLinkRequest as Schemas_AssociateLinkRequest,
  AssociateLinkResponseContent as Schemas_AssociateLinkResponseContent,
  AssociateTransitGatewayConnectPeerRequest as Schemas_AssociateTransitGatewayConnectPeerRequest,
  AssociateTransitGatewayConnectPeerResponseContent as Schemas_AssociateTransitGatewayConnectPeerResponseContent,
  ConflictException as Schemas_ConflictException,
  CoreNetworkPolicyException as Schemas_CoreNetworkPolicyException,
  CreateConnectAttachmentRequest as Schemas_CreateConnectAttachmentRequest,
  CreateConnectAttachmentResponseContent as Schemas_CreateConnectAttachmentResponseContent,
  CreateConnectionRequest as Schemas_CreateConnectionRequest,
  CreateConnectionResponseContent as Schemas_CreateConnectionResponseContent,
  CreateConnectPeerRequest as Schemas_CreateConnectPeerRequest,
  CreateConnectPeerResponseContent as Schemas_CreateConnectPeerResponseContent,
  CreateCoreNetworkPrefixListAssociationRequest as Schemas_CreateCoreNetworkPrefixListAssociationRequest,
  CreateCoreNetworkPrefixListAssociationResponseContent as Schemas_CreateCoreNetworkPrefixListAssociationResponseContent,
  CreateCoreNetworkRequest as Schemas_CreateCoreNetworkRequest,
  CreateCoreNetworkResponseContent as Schemas_CreateCoreNetworkResponseContent,
  CreateDeviceRequest as Schemas_CreateDeviceRequest,
  CreateDeviceResponseContent as Schemas_CreateDeviceResponseContent,
  CreateDirectConnectGatewayAttachmentRequest as Schemas_CreateDirectConnectGatewayAttachmentRequest,
  CreateDirectConnectGatewayAttachmentResponseContent as Schemas_CreateDirectConnectGatewayAttachmentResponseContent,
  CreateGlobalNetworkRequest as Schemas_CreateGlobalNetworkRequest,
  CreateGlobalNetworkResponseContent as Schemas_CreateGlobalNetworkResponseContent,
  CreateLinkRequest as Schemas_CreateLinkRequest,
  CreateLinkResponseContent as Schemas_CreateLinkResponseContent,
  CreateSiteRequest as Schemas_CreateSiteRequest,
  CreateSiteResponseContent as Schemas_CreateSiteResponseContent,
  CreateSiteToSiteVpnAttachmentRequest as Schemas_CreateSiteToSiteVpnAttachmentRequest,
  CreateSiteToSiteVpnAttachmentResponseContent as Schemas_CreateSiteToSiteVpnAttachmentResponseContent,
  CreateTransitGatewayPeeringRequest as Schemas_CreateTransitGatewayPeeringRequest,
  CreateTransitGatewayPeeringResponseContent as Schemas_CreateTransitGatewayPeeringResponseContent,
  CreateTransitGatewayRouteTableAttachmentRequest as Schemas_CreateTransitGatewayRouteTableAttachmentRequest,
  CreateTransitGatewayRouteTableAttachmentResponseContent as Schemas_CreateTransitGatewayRouteTableAttachmentResponseContent,
  CreateVpcAttachmentRequest as Schemas_CreateVpcAttachmentRequest,
  CreateVpcAttachmentResponseContent as Schemas_CreateVpcAttachmentResponseContent,
  DeleteAttachmentRequest as Schemas_DeleteAttachmentRequest,
  DeleteAttachmentResponseContent as Schemas_DeleteAttachmentResponseContent,
  DeleteConnectionRequest as Schemas_DeleteConnectionRequest,
  DeleteConnectionResponseContent as Schemas_DeleteConnectionResponseContent,
  DeleteConnectPeerRequest as Schemas_DeleteConnectPeerRequest,
  DeleteConnectPeerResponseContent as Schemas_DeleteConnectPeerResponseContent,
  DeleteCoreNetworkPolicyVersionRequest as Schemas_DeleteCoreNetworkPolicyVersionRequest,
  DeleteCoreNetworkPolicyVersionResponseContent as Schemas_DeleteCoreNetworkPolicyVersionResponseContent,
  DeleteCoreNetworkPrefixListAssociationRequest as Schemas_DeleteCoreNetworkPrefixListAssociationRequest,
  DeleteCoreNetworkPrefixListAssociationResponseContent as Schemas_DeleteCoreNetworkPrefixListAssociationResponseContent,
  DeleteCoreNetworkRequest as Schemas_DeleteCoreNetworkRequest,
  DeleteCoreNetworkResponseContent as Schemas_DeleteCoreNetworkResponseContent,
  DeleteDeviceRequest as Schemas_DeleteDeviceRequest,
  DeleteDeviceResponseContent as Schemas_DeleteDeviceResponseContent,
  DeleteGlobalNetworkRequest as Schemas_DeleteGlobalNetworkRequest,
  DeleteGlobalNetworkResponseContent as Schemas_DeleteGlobalNetworkResponseContent,
  DeleteLinkRequest as Schemas_DeleteLinkRequest,
  DeleteLinkResponseContent as Schemas_DeleteLinkResponseContent,
  DeletePeeringRequest as Schemas_DeletePeeringRequest,
  DeletePeeringResponseContent as Schemas_DeletePeeringResponseContent,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteSiteRequest as Schemas_DeleteSiteRequest,
  DeleteSiteResponseContent as Schemas_DeleteSiteResponseContent,
  DeregisterTransitGatewayRequest as Schemas_DeregisterTransitGatewayRequest,
  DeregisterTransitGatewayResponseContent as Schemas_DeregisterTransitGatewayResponseContent,
  DescribeGlobalNetworksRequest as Schemas_DescribeGlobalNetworksRequest,
  DescribeGlobalNetworksResponseContent as Schemas_DescribeGlobalNetworksResponseContent,
  DisassociateConnectPeerRequest as Schemas_DisassociateConnectPeerRequest,
  DisassociateConnectPeerResponseContent as Schemas_DisassociateConnectPeerResponseContent,
  DisassociateCustomerGatewayRequest as Schemas_DisassociateCustomerGatewayRequest,
  DisassociateCustomerGatewayResponseContent as Schemas_DisassociateCustomerGatewayResponseContent,
  DisassociateLinkRequest as Schemas_DisassociateLinkRequest,
  DisassociateLinkResponseContent as Schemas_DisassociateLinkResponseContent,
  DisassociateTransitGatewayConnectPeerRequest as Schemas_DisassociateTransitGatewayConnectPeerRequest,
  DisassociateTransitGatewayConnectPeerResponseContent as Schemas_DisassociateTransitGatewayConnectPeerResponseContent,
  ExecuteCoreNetworkChangeSetRequest as Schemas_ExecuteCoreNetworkChangeSetRequest,
  GetConnectAttachmentRequest as Schemas_GetConnectAttachmentRequest,
  GetConnectAttachmentResponseContent as Schemas_GetConnectAttachmentResponseContent,
  GetConnectionsRequest as Schemas_GetConnectionsRequest,
  GetConnectionsResponseContent as Schemas_GetConnectionsResponseContent,
  GetConnectPeerAssociationsRequest as Schemas_GetConnectPeerAssociationsRequest,
  GetConnectPeerAssociationsResponseContent as Schemas_GetConnectPeerAssociationsResponseContent,
  GetConnectPeerRequest as Schemas_GetConnectPeerRequest,
  GetConnectPeerResponseContent as Schemas_GetConnectPeerResponseContent,
  GetCoreNetworkChangeEventsRequest as Schemas_GetCoreNetworkChangeEventsRequest,
  GetCoreNetworkChangeEventsResponseContent as Schemas_GetCoreNetworkChangeEventsResponseContent,
  GetCoreNetworkChangeSetRequest as Schemas_GetCoreNetworkChangeSetRequest,
  GetCoreNetworkChangeSetResponseContent as Schemas_GetCoreNetworkChangeSetResponseContent,
  GetCoreNetworkPolicyRequest as Schemas_GetCoreNetworkPolicyRequest,
  GetCoreNetworkPolicyResponseContent as Schemas_GetCoreNetworkPolicyResponseContent,
  GetCoreNetworkRequest as Schemas_GetCoreNetworkRequest,
  GetCoreNetworkResponseContent as Schemas_GetCoreNetworkResponseContent,
  GetCustomerGatewayAssociationsRequest as Schemas_GetCustomerGatewayAssociationsRequest,
  GetCustomerGatewayAssociationsResponseContent as Schemas_GetCustomerGatewayAssociationsResponseContent,
  GetDevicesRequest as Schemas_GetDevicesRequest,
  GetDevicesResponseContent as Schemas_GetDevicesResponseContent,
  GetDirectConnectGatewayAttachmentRequest as Schemas_GetDirectConnectGatewayAttachmentRequest,
  GetDirectConnectGatewayAttachmentResponseContent as Schemas_GetDirectConnectGatewayAttachmentResponseContent,
  GetLinkAssociationsRequest as Schemas_GetLinkAssociationsRequest,
  GetLinkAssociationsResponseContent as Schemas_GetLinkAssociationsResponseContent,
  GetLinksRequest as Schemas_GetLinksRequest,
  GetLinksResponseContent as Schemas_GetLinksResponseContent,
  GetNetworkResourceCountsRequest as Schemas_GetNetworkResourceCountsRequest,
  GetNetworkResourceCountsResponseContent as Schemas_GetNetworkResourceCountsResponseContent,
  GetNetworkResourceRelationshipsRequest as Schemas_GetNetworkResourceRelationshipsRequest,
  GetNetworkResourceRelationshipsResponseContent as Schemas_GetNetworkResourceRelationshipsResponseContent,
  GetNetworkResourcesRequest as Schemas_GetNetworkResourcesRequest,
  GetNetworkResourcesResponseContent as Schemas_GetNetworkResourcesResponseContent,
  GetNetworkRoutesRequest as Schemas_GetNetworkRoutesRequest,
  GetNetworkRoutesResponseContent as Schemas_GetNetworkRoutesResponseContent,
  GetNetworkTelemetryRequest as Schemas_GetNetworkTelemetryRequest,
  GetNetworkTelemetryResponseContent as Schemas_GetNetworkTelemetryResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetRouteAnalysisRequest as Schemas_GetRouteAnalysisRequest,
  GetRouteAnalysisResponseContent as Schemas_GetRouteAnalysisResponseContent,
  GetSitesRequest as Schemas_GetSitesRequest,
  GetSitesResponseContent as Schemas_GetSitesResponseContent,
  GetSiteToSiteVpnAttachmentRequest as Schemas_GetSiteToSiteVpnAttachmentRequest,
  GetSiteToSiteVpnAttachmentResponseContent as Schemas_GetSiteToSiteVpnAttachmentResponseContent,
  GetTransitGatewayConnectPeerAssociationsRequest as Schemas_GetTransitGatewayConnectPeerAssociationsRequest,
  GetTransitGatewayConnectPeerAssociationsResponseContent as Schemas_GetTransitGatewayConnectPeerAssociationsResponseContent,
  GetTransitGatewayPeeringRequest as Schemas_GetTransitGatewayPeeringRequest,
  GetTransitGatewayPeeringResponseContent as Schemas_GetTransitGatewayPeeringResponseContent,
  GetTransitGatewayRegistrationsRequest as Schemas_GetTransitGatewayRegistrationsRequest,
  GetTransitGatewayRegistrationsResponseContent as Schemas_GetTransitGatewayRegistrationsResponseContent,
  GetTransitGatewayRouteTableAttachmentRequest as Schemas_GetTransitGatewayRouteTableAttachmentRequest,
  GetTransitGatewayRouteTableAttachmentResponseContent as Schemas_GetTransitGatewayRouteTableAttachmentResponseContent,
  GetVpcAttachmentRequest as Schemas_GetVpcAttachmentRequest,
  GetVpcAttachmentResponseContent as Schemas_GetVpcAttachmentResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAttachmentNatConfigurationsRequest as Schemas_ListAttachmentNatConfigurationsRequest,
  ListAttachmentNatConfigurationsResponseContent as Schemas_ListAttachmentNatConfigurationsResponseContent,
  ListAttachmentRoutingPolicyAssociationsRequest as Schemas_ListAttachmentRoutingPolicyAssociationsRequest,
  ListAttachmentRoutingPolicyAssociationsResponseContent as Schemas_ListAttachmentRoutingPolicyAssociationsResponseContent,
  ListAttachmentsRequest as Schemas_ListAttachmentsRequest,
  ListAttachmentsResponseContent as Schemas_ListAttachmentsResponseContent,
  ListConnectPeersRequest as Schemas_ListConnectPeersRequest,
  ListConnectPeersResponseContent as Schemas_ListConnectPeersResponseContent,
  ListCoreNetworkPolicyVersionsRequest as Schemas_ListCoreNetworkPolicyVersionsRequest,
  ListCoreNetworkPolicyVersionsResponseContent as Schemas_ListCoreNetworkPolicyVersionsResponseContent,
  ListCoreNetworkPrefixListAssociationsRequest as Schemas_ListCoreNetworkPrefixListAssociationsRequest,
  ListCoreNetworkPrefixListAssociationsResponseContent as Schemas_ListCoreNetworkPrefixListAssociationsResponseContent,
  ListCoreNetworkRoutingInformationRequest as Schemas_ListCoreNetworkRoutingInformationRequest,
  ListCoreNetworkRoutingInformationResponseContent as Schemas_ListCoreNetworkRoutingInformationResponseContent,
  ListCoreNetworksRequest as Schemas_ListCoreNetworksRequest,
  ListCoreNetworksResponseContent as Schemas_ListCoreNetworksResponseContent,
  ListOrganizationServiceAccessStatusRequest as Schemas_ListOrganizationServiceAccessStatusRequest,
  ListOrganizationServiceAccessStatusResponseContent as Schemas_ListOrganizationServiceAccessStatusResponseContent,
  ListPeeringsRequest as Schemas_ListPeeringsRequest,
  ListPeeringsResponseContent as Schemas_ListPeeringsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutAttachmentRoutingPolicyLabelRequest as Schemas_PutAttachmentRoutingPolicyLabelRequest,
  PutAttachmentRoutingPolicyLabelResponseContent as Schemas_PutAttachmentRoutingPolicyLabelResponseContent,
  PutCoreNetworkPolicyRequest as Schemas_PutCoreNetworkPolicyRequest,
  PutCoreNetworkPolicyResponseContent as Schemas_PutCoreNetworkPolicyResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  RegisterTransitGatewayRequest as Schemas_RegisterTransitGatewayRequest,
  RegisterTransitGatewayResponseContent as Schemas_RegisterTransitGatewayResponseContent,
  RejectAttachmentRequest as Schemas_RejectAttachmentRequest,
  RejectAttachmentResponseContent as Schemas_RejectAttachmentResponseContent,
  RemoveAttachmentRoutingPolicyLabelRequest as Schemas_RemoveAttachmentRoutingPolicyLabelRequest,
  RemoveAttachmentRoutingPolicyLabelResponseContent as Schemas_RemoveAttachmentRoutingPolicyLabelResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreCoreNetworkPolicyVersionRequest as Schemas_RestoreCoreNetworkPolicyVersionRequest,
  RestoreCoreNetworkPolicyVersionResponseContent as Schemas_RestoreCoreNetworkPolicyVersionResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartOrganizationServiceAccessUpdateRequest as Schemas_StartOrganizationServiceAccessUpdateRequest,
  StartOrganizationServiceAccessUpdateResponseContent as Schemas_StartOrganizationServiceAccessUpdateResponseContent,
  StartRouteAnalysisRequest as Schemas_StartRouteAnalysisRequest,
  StartRouteAnalysisResponseContent as Schemas_StartRouteAnalysisResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAttachmentNatConfigurationRequest as Schemas_UpdateAttachmentNatConfigurationRequest,
  UpdateAttachmentNatConfigurationResponseContent as Schemas_UpdateAttachmentNatConfigurationResponseContent,
  UpdateConnectionRequest as Schemas_UpdateConnectionRequest,
  UpdateConnectionResponseContent as Schemas_UpdateConnectionResponseContent,
  UpdateCoreNetworkRequest as Schemas_UpdateCoreNetworkRequest,
  UpdateCoreNetworkResponseContent as Schemas_UpdateCoreNetworkResponseContent,
  UpdateDeviceRequest as Schemas_UpdateDeviceRequest,
  UpdateDeviceResponseContent as Schemas_UpdateDeviceResponseContent,
  UpdateDirectConnectGatewayAttachmentRequest as Schemas_UpdateDirectConnectGatewayAttachmentRequest,
  UpdateDirectConnectGatewayAttachmentResponseContent as Schemas_UpdateDirectConnectGatewayAttachmentResponseContent,
  UpdateGlobalNetworkRequest as Schemas_UpdateGlobalNetworkRequest,
  UpdateGlobalNetworkResponseContent as Schemas_UpdateGlobalNetworkResponseContent,
  UpdateLinkRequest as Schemas_UpdateLinkRequest,
  UpdateLinkResponseContent as Schemas_UpdateLinkResponseContent,
  UpdateNetworkResourceMetadataRequest as Schemas_UpdateNetworkResourceMetadataRequest,
  UpdateNetworkResourceMetadataResponseContent as Schemas_UpdateNetworkResourceMetadataResponseContent,
  UpdateSiteRequest as Schemas_UpdateSiteRequest,
  UpdateSiteResponseContent as Schemas_UpdateSiteResponseContent,
  UpdateVpcAttachmentRequest as Schemas_UpdateVpcAttachmentRequest,
  UpdateVpcAttachmentResponseContent as Schemas_UpdateVpcAttachmentResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const networkManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.networkmanager#NetworkManager",
  version: "2019-07-05",
  protocol: "restJson1",
  signingName: "networkmanager",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://networkmanager.us-west-2.amazonaws.com",
        signingRegion: "us-west-2",
      },
      {
        locations: ["us-west-2", "us-gov-west-1"],
        url: "https://networkmanager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://networkmanager.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmanager.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://networkmanager.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://networkmanager.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmanager.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmanager.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://networkmanager.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmanager.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://networkmanager.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmanager.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://networkmanager-fips.us-west-2.amazonaws.com",
        signingRegion: "us-west-2",
      },
      {
        locations: ["us-west-2"],
        url: "https://networkmanager-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://networkmanager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://networkmanager.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmanager-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://networkmanager-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://networkmanager-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmanager-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmanager-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://networkmanager-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmanager-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://networkmanager-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmanager-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://networkmanager.us-west-2.api.aws",
        signingRegion: "us-west-2",
      },
      {
        locations: ["us-west-2", "us-gov-west-1"],
        url: "https://networkmanager.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://networkmanager.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmanager.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://networkmanager.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://networkmanager.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmanager.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmanager.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://networkmanager.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmanager.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://networkmanager.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmanager.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://networkmanager-fips.us-west-2.api.aws",
        signingRegion: "us-west-2",
      },
      {
        locations: ["us-west-2"],
        url: "https://networkmanager-fips.{region}.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://networkmanager.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://networkmanager.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmanager-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://networkmanager-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://networkmanager-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmanager-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmanager-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://networkmanager-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmanager-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://networkmanager-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmanager-fips.{region}.api.amazonwebservices.eu",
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

const networkManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const networkManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const networkManagerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const networkManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const networkManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const networkManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const networkManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const networkManagerErrorCoreNetworkPolicyException = {
  name: "CoreNetworkPolicyException",
  retryable: null,
  schema: Schemas_CoreNetworkPolicyException,
};

const acceptAttachmentOperation = () =>
  ({
    name: "AcceptAttachment",
    method: "POST",
    path: "/attachments/:AttachmentId/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_AcceptAttachmentRequest,
    output: Schemas_AcceptAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const associateConnectPeerOperation = () =>
  ({
    name: "AssociateConnectPeer",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/connect-peer-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateConnectPeerRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_AssociateConnectPeerRequest.mapFields(
        FxStruct_pick(["DeviceId", "ConnectPeerId", "LinkId"]),
      ),
    },
    input: Schemas_AssociateConnectPeerRequest,
    output: Schemas_AssociateConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const associateCustomerGatewayOperation = () =>
  ({
    name: "AssociateCustomerGateway",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/customer-gateway-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateCustomerGatewayRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_AssociateCustomerGatewayRequest.mapFields(
        FxStruct_pick(["DeviceId", "CustomerGatewayArn", "LinkId"]),
      ),
    },
    input: Schemas_AssociateCustomerGatewayRequest,
    output: Schemas_AssociateCustomerGatewayResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const associateLinkOperation = () =>
  ({
    name: "AssociateLink",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/link-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateLinkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_AssociateLinkRequest.mapFields(
        FxStruct_pick(["DeviceId", "LinkId"]),
      ),
    },
    input: Schemas_AssociateLinkRequest,
    output: Schemas_AssociateLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const associateTransitGatewayConnectPeerOperation = () =>
  ({
    name: "AssociateTransitGatewayConnectPeer",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/transit-gateway-connect-peer-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateTransitGatewayConnectPeerRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_AssociateTransitGatewayConnectPeerRequest.mapFields(
        FxStruct_pick(["DeviceId", "TransitGatewayConnectPeerArn", "LinkId"]),
      ),
    },
    input: Schemas_AssociateTransitGatewayConnectPeerRequest,
    output: Schemas_AssociateTransitGatewayConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createConnectAttachmentOperation = () =>
  ({
    name: "CreateConnectAttachment",
    method: "POST",
    path: "/connect-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectAttachmentRequest.mapFields(
        FxStruct_pick([
          "TransportAttachmentId",
          "Options",
          "CoreNetworkId",
          "NatGatewaySupport",
          "NatGatewayRules",
          "RoutingPolicyLabel",
          "ClientToken",
          "Tags",
          "EdgeLocation",
        ]),
      ),
    },
    input: Schemas_CreateConnectAttachmentRequest,
    output: Schemas_CreateConnectAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createConnectPeerOperation = () =>
  ({
    name: "CreateConnectPeer",
    method: "POST",
    path: "/connect-peers",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectPeerRequest.mapFields(
        FxStruct_pick([
          "ConnectAttachmentId",
          "PeerAddress",
          "SubnetArn",
          "CoreNetworkAddress",
          "BgpOptions",
          "InsideCidrBlocks",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateConnectPeerRequest,
    output: Schemas_CreateConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/connections",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateConnectionRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_CreateConnectionRequest.mapFields(
        FxStruct_pick([
          "ConnectedDeviceId",
          "ConnectedLinkId",
          "Description",
          "DeviceId",
          "LinkId",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateConnectionRequest,
    output: Schemas_CreateConnectionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createCoreNetworkOperation = () =>
  ({
    name: "CreateCoreNetwork",
    method: "POST",
    path: "/core-networks",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCoreNetworkRequest.mapFields(
        FxStruct_pick([
          "GlobalNetworkId",
          "Description",
          "PolicyDocument",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateCoreNetworkRequest,
    output: Schemas_CreateCoreNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorCoreNetworkPolicyException,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createCoreNetworkPrefixListAssociationOperation = () =>
  ({
    name: "CreateCoreNetworkPrefixListAssociation",
    method: "POST",
    path: "/prefix-list",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCoreNetworkPrefixListAssociationRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "PrefixListArn",
          "PrefixListAlias",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_CreateCoreNetworkPrefixListAssociationRequest,
    output: Schemas_CreateCoreNetworkPrefixListAssociationResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createDeviceOperation = () =>
  ({
    name: "CreateDevice",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/devices",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDeviceRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_CreateDeviceRequest.mapFields(
        FxStruct_pick([
          "AWSLocation",
          "Type",
          "SiteId",
          "Description",
          "SerialNumber",
          "Model",
          "Vendor",
          "Tags",
          "Location",
        ]),
      ),
    },
    input: Schemas_CreateDeviceRequest,
    output: Schemas_CreateDeviceResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createDirectConnectGatewayAttachmentOperation = () =>
  ({
    name: "CreateDirectConnectGatewayAttachment",
    method: "POST",
    path: "/direct-connect-gateway-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDirectConnectGatewayAttachmentRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "NatGatewaySupport",
          "NatGatewayRules",
          "EdgeLocations",
          "DirectConnectGatewayArn",
          "RoutingPolicyLabel",
          "ClientToken",
          "Tags",
          "NatSystemRouteSupport",
        ]),
      ),
    },
    input: Schemas_CreateDirectConnectGatewayAttachmentRequest,
    output: Schemas_CreateDirectConnectGatewayAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createGlobalNetworkOperation = () =>
  ({
    name: "CreateGlobalNetwork",
    method: "POST",
    path: "/global-networks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateGlobalNetworkRequest.mapFields(
        FxStruct_pick(["Description", "Tags"]),
      ),
    },
    input: Schemas_CreateGlobalNetworkRequest,
    output: Schemas_CreateGlobalNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createLinkOperation = () =>
  ({
    name: "CreateLink",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/links",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLinkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_CreateLinkRequest.mapFields(
        FxStruct_pick([
          "Type",
          "SiteId",
          "Description",
          "Bandwidth",
          "Tags",
          "Provider",
        ]),
      ),
    },
    input: Schemas_CreateLinkRequest,
    output: Schemas_CreateLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createSiteOperation = () =>
  ({
    name: "CreateSite",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/sites",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSiteRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_CreateSiteRequest.mapFields(
        FxStruct_pick(["Description", "Tags", "Location"]),
      ),
    },
    input: Schemas_CreateSiteRequest,
    output: Schemas_CreateSiteResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createSiteToSiteVpnAttachmentOperation = () =>
  ({
    name: "CreateSiteToSiteVpnAttachment",
    method: "POST",
    path: "/site-to-site-vpn-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSiteToSiteVpnAttachmentRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "NatGatewaySupport",
          "NatGatewayRules",
          "VpnConnectionArn",
          "RoutingPolicyLabel",
          "ClientToken",
          "Tags",
          "NatSystemRouteSupport",
        ]),
      ),
    },
    input: Schemas_CreateSiteToSiteVpnAttachmentRequest,
    output: Schemas_CreateSiteToSiteVpnAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createTransitGatewayPeeringOperation = () =>
  ({
    name: "CreateTransitGatewayPeering",
    method: "POST",
    path: "/transit-gateway-peerings",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTransitGatewayPeeringRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "TransitGatewayArn",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateTransitGatewayPeeringRequest,
    output: Schemas_CreateTransitGatewayPeeringResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createTransitGatewayRouteTableAttachmentOperation = () =>
  ({
    name: "CreateTransitGatewayRouteTableAttachment",
    method: "POST",
    path: "/transit-gateway-route-table-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_CreateTransitGatewayRouteTableAttachmentRequest.mapFields(
          FxStruct_pick([
            "TransitGatewayRouteTableArn",
            "PeeringId",
            "RoutingPolicyLabel",
            "ClientToken",
            "Tags",
          ]),
        ),
    },
    input: Schemas_CreateTransitGatewayRouteTableAttachmentRequest,
    output: Schemas_CreateTransitGatewayRouteTableAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createVpcAttachmentOperation = () =>
  ({
    name: "CreateVpcAttachment",
    method: "POST",
    path: "/vpc-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateVpcAttachmentRequest.mapFields(
        FxStruct_pick([
          "SubnetArns",
          "Options",
          "CoreNetworkId",
          "NatGatewaySupport",
          "NatGatewayRules",
          "RoutingPolicyLabel",
          "ClientToken",
          "VpcArn",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateVpcAttachmentRequest,
    output: Schemas_CreateVpcAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteAttachmentOperation = () =>
  ({
    name: "DeleteAttachment",
    method: "DELETE",
    path: "/attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_DeleteAttachmentRequest,
    output: Schemas_DeleteAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteConnectPeerOperation = () =>
  ({
    name: "DeleteConnectPeer",
    method: "DELETE",
    path: "/connect-peers/:ConnectPeerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectPeerRequest.mapFields(
        FxStruct_pick(["ConnectPeerId"]),
      ),
    },
    input: Schemas_DeleteConnectPeerRequest,
    output: Schemas_DeleteConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId", "GlobalNetworkId"]),
      ),
    },
    input: Schemas_DeleteConnectionRequest,
    output: Schemas_DeleteConnectionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteCoreNetworkOperation = () =>
  ({
    name: "DeleteCoreNetwork",
    method: "DELETE",
    path: "/core-networks/:CoreNetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCoreNetworkRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
    },
    input: Schemas_DeleteCoreNetworkRequest,
    output: Schemas_DeleteCoreNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteCoreNetworkPolicyVersionOperation = () =>
  ({
    name: "DeleteCoreNetworkPolicyVersion",
    method: "DELETE",
    path: "/core-networks/:CoreNetworkId/core-network-policy-versions/:PolicyVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCoreNetworkPolicyVersionRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
    },
    input: Schemas_DeleteCoreNetworkPolicyVersionRequest,
    output: Schemas_DeleteCoreNetworkPolicyVersionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteCoreNetworkPrefixListAssociationOperation = () =>
  ({
    name: "DeleteCoreNetworkPrefixListAssociation",
    method: "DELETE",
    path: "/prefix-list/:PrefixListArn/core-network/:CoreNetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCoreNetworkPrefixListAssociationRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "PrefixListArn"]),
      ),
    },
    input: Schemas_DeleteCoreNetworkPrefixListAssociationRequest,
    output: Schemas_DeleteCoreNetworkPrefixListAssociationResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteDeviceOperation = () =>
  ({
    name: "DeleteDevice",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/devices/:DeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDeviceRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "DeviceId"]),
      ),
    },
    input: Schemas_DeleteDeviceRequest,
    output: Schemas_DeleteDeviceResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteGlobalNetworkOperation = () =>
  ({
    name: "DeleteGlobalNetwork",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGlobalNetworkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
    },
    input: Schemas_DeleteGlobalNetworkRequest,
    output: Schemas_DeleteGlobalNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteLinkOperation = () =>
  ({
    name: "DeleteLink",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/links/:LinkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLinkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "LinkId"]),
      ),
    },
    input: Schemas_DeleteLinkRequest,
    output: Schemas_DeleteLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deletePeeringOperation = () =>
  ({
    name: "DeletePeering",
    method: "DELETE",
    path: "/peerings/:PeeringId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePeeringRequest.mapFields(
        FxStruct_pick(["PeeringId"]),
      ),
    },
    input: Schemas_DeletePeeringRequest,
    output: Schemas_DeletePeeringResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/resource-policy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteSiteOperation = () =>
  ({
    name: "DeleteSite",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/sites/:SiteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSiteRequest.mapFields(
        FxStruct_pick(["SiteId", "GlobalNetworkId"]),
      ),
    },
    input: Schemas_DeleteSiteRequest,
    output: Schemas_DeleteSiteResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deregisterTransitGatewayOperation = () =>
  ({
    name: "DeregisterTransitGateway",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/transit-gateway-registrations/:TransitGatewayArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterTransitGatewayRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "TransitGatewayArn"]),
      ),
    },
    input: Schemas_DeregisterTransitGatewayRequest,
    output: Schemas_DeregisterTransitGatewayResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const describeGlobalNetworksOperation = () =>
  ({
    name: "DescribeGlobalNetworks",
    method: "GET",
    path: "/global-networks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeGlobalNetworksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "GlobalNetworkIds"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          GlobalNetworkIds: "globalNetworkIds",
        }),
      ),
    },
    input: Schemas_DescribeGlobalNetworksRequest,
    output: Schemas_DescribeGlobalNetworksResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const disassociateConnectPeerOperation = () =>
  ({
    name: "DisassociateConnectPeer",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/connect-peer-associations/:ConnectPeerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateConnectPeerRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "ConnectPeerId"]),
      ),
    },
    input: Schemas_DisassociateConnectPeerRequest,
    output: Schemas_DisassociateConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const disassociateCustomerGatewayOperation = () =>
  ({
    name: "DisassociateCustomerGateway",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/customer-gateway-associations/:CustomerGatewayArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateCustomerGatewayRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "CustomerGatewayArn"]),
      ),
    },
    input: Schemas_DisassociateCustomerGatewayRequest,
    output: Schemas_DisassociateCustomerGatewayResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const disassociateLinkOperation = () =>
  ({
    name: "DisassociateLink",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/link-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateLinkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_DisassociateLinkRequest.mapFields(
        FxStruct_pick(["DeviceId", "LinkId"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeviceId: "deviceId",
          LinkId: "linkId",
        }),
      ),
    },
    input: Schemas_DisassociateLinkRequest,
    output: Schemas_DisassociateLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const disassociateTransitGatewayConnectPeerOperation = () =>
  ({
    name: "DisassociateTransitGatewayConnectPeer",
    method: "DELETE",
    path: "/global-networks/:GlobalNetworkId/transit-gateway-connect-peer-associations/:TransitGatewayConnectPeerArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateTransitGatewayConnectPeerRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "TransitGatewayConnectPeerArn"]),
      ),
    },
    input: Schemas_DisassociateTransitGatewayConnectPeerRequest,
    output: Schemas_DisassociateTransitGatewayConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const executeCoreNetworkChangeSetOperation = () =>
  ({
    name: "ExecuteCoreNetworkChangeSet",
    method: "POST",
    path: "/core-networks/:CoreNetworkId/core-network-change-sets/:PolicyVersionId/execute",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExecuteCoreNetworkChangeSetRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
    },
    input: Schemas_ExecuteCoreNetworkChangeSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getConnectAttachmentOperation = () =>
  ({
    name: "GetConnectAttachment",
    method: "GET",
    path: "/connect-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_GetConnectAttachmentRequest,
    output: Schemas_GetConnectAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getConnectPeerOperation = () =>
  ({
    name: "GetConnectPeer",
    method: "GET",
    path: "/connect-peers/:ConnectPeerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectPeerRequest.mapFields(
        FxStruct_pick(["ConnectPeerId"]),
      ),
    },
    input: Schemas_GetConnectPeerRequest,
    output: Schemas_GetConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getConnectPeerAssociationsOperation = () =>
  ({
    name: "GetConnectPeerAssociations",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/connect-peer-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectPeerAssociationsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetConnectPeerAssociationsRequest.mapFields(
        FxStruct_pick(["ConnectPeerIds", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectPeerIds: "connectPeerIds",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetConnectPeerAssociationsRequest,
    output: Schemas_GetConnectPeerAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getConnectionsOperation = () =>
  ({
    name: "GetConnections",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/connections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectionsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetConnectionsRequest.mapFields(
        FxStruct_pick(["NextToken", "DeviceId", "MaxResults", "ConnectionIds"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          DeviceId: "deviceId",
          MaxResults: "maxResults",
          ConnectionIds: "connectionIds",
        }),
      ),
    },
    input: Schemas_GetConnectionsRequest,
    output: Schemas_GetConnectionsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getCoreNetworkOperation = () =>
  ({
    name: "GetCoreNetwork",
    method: "GET",
    path: "/core-networks/:CoreNetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreNetworkRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
    },
    input: Schemas_GetCoreNetworkRequest,
    output: Schemas_GetCoreNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getCoreNetworkChangeEventsOperation = () =>
  ({
    name: "GetCoreNetworkChangeEvents",
    method: "GET",
    path: "/core-networks/:CoreNetworkId/core-network-change-events/:PolicyVersionId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreNetworkChangeEventsRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
      query: Schemas_GetCoreNetworkChangeEventsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetCoreNetworkChangeEventsRequest,
    output: Schemas_GetCoreNetworkChangeEventsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getCoreNetworkChangeSetOperation = () =>
  ({
    name: "GetCoreNetworkChangeSet",
    method: "GET",
    path: "/core-networks/:CoreNetworkId/core-network-change-sets/:PolicyVersionId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreNetworkChangeSetRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
      query: Schemas_GetCoreNetworkChangeSetRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetCoreNetworkChangeSetRequest,
    output: Schemas_GetCoreNetworkChangeSetResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getCoreNetworkPolicyOperation = () =>
  ({
    name: "GetCoreNetworkPolicy",
    method: "GET",
    path: "/core-networks/:CoreNetworkId/core-network-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreNetworkPolicyRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      query: Schemas_GetCoreNetworkPolicyRequest.mapFields(
        FxStruct_pick(["Alias", "PolicyVersionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          Alias: "alias",
          PolicyVersionId: "policyVersionId",
        }),
      ),
    },
    input: Schemas_GetCoreNetworkPolicyRequest,
    output: Schemas_GetCoreNetworkPolicyResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getCustomerGatewayAssociationsOperation = () =>
  ({
    name: "GetCustomerGatewayAssociations",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/customer-gateway-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomerGatewayAssociationsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetCustomerGatewayAssociationsRequest.mapFields(
        FxStruct_pick(["CustomerGatewayArns", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          CustomerGatewayArns: "customerGatewayArns",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetCustomerGatewayAssociationsRequest,
    output: Schemas_GetCustomerGatewayAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getDevicesOperation = () =>
  ({
    name: "GetDevices",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/devices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDevicesRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetDevicesRequest.mapFields(
        FxStruct_pick(["DeviceIds", "SiteId", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeviceIds: "deviceIds",
          SiteId: "siteId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetDevicesRequest,
    output: Schemas_GetDevicesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getDirectConnectGatewayAttachmentOperation = () =>
  ({
    name: "GetDirectConnectGatewayAttachment",
    method: "GET",
    path: "/direct-connect-gateway-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDirectConnectGatewayAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_GetDirectConnectGatewayAttachmentRequest,
    output: Schemas_GetDirectConnectGatewayAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getLinkAssociationsOperation = () =>
  ({
    name: "GetLinkAssociations",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/link-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLinkAssociationsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetLinkAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "DeviceId", "MaxResults", "LinkId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          DeviceId: "deviceId",
          MaxResults: "maxResults",
          LinkId: "linkId",
        }),
      ),
    },
    input: Schemas_GetLinkAssociationsRequest,
    output: Schemas_GetLinkAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getLinksOperation = () =>
  ({
    name: "GetLinks",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/links",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLinksRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetLinksRequest.mapFields(
        FxStruct_pick([
          "SiteId",
          "Type",
          "NextToken",
          "MaxResults",
          "LinkIds",
          "Provider",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SiteId: "siteId",
          Type: "type",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          LinkIds: "linkIds",
          Provider: "provider",
        }),
      ),
    },
    input: Schemas_GetLinksRequest,
    output: Schemas_GetLinksResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getNetworkResourceCountsOperation = () =>
  ({
    name: "GetNetworkResourceCounts",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/network-resource-count",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkResourceCountsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetNetworkResourceCountsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetNetworkResourceCountsRequest,
    output: Schemas_GetNetworkResourceCountsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getNetworkResourceRelationshipsOperation = () =>
  ({
    name: "GetNetworkResourceRelationships",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/network-resource-relationships",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkResourceRelationshipsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetNetworkResourceRelationshipsRequest.mapFields(
        FxStruct_pick([
          "ResourceArn",
          "CoreNetworkId",
          "AccountId",
          "RegisteredGatewayArn",
          "AwsRegion",
          "NextToken",
          "MaxResults",
          "ResourceType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
          CoreNetworkId: "coreNetworkId",
          AccountId: "accountId",
          RegisteredGatewayArn: "registeredGatewayArn",
          AwsRegion: "awsRegion",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetNetworkResourceRelationshipsRequest,
    output: Schemas_GetNetworkResourceRelationshipsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getNetworkResourcesOperation = () =>
  ({
    name: "GetNetworkResources",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/network-resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkResourcesRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetNetworkResourcesRequest.mapFields(
        FxStruct_pick([
          "ResourceArn",
          "CoreNetworkId",
          "AccountId",
          "RegisteredGatewayArn",
          "AwsRegion",
          "NextToken",
          "MaxResults",
          "ResourceType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
          CoreNetworkId: "coreNetworkId",
          AccountId: "accountId",
          RegisteredGatewayArn: "registeredGatewayArn",
          AwsRegion: "awsRegion",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetNetworkResourcesRequest,
    output: Schemas_GetNetworkResourcesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getNetworkRoutesOperation = () =>
  ({
    name: "GetNetworkRoutes",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/network-routes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkRoutesRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_GetNetworkRoutesRequest.mapFields(
        FxStruct_pick([
          "States",
          "ExactCidrMatches",
          "Types",
          "SubnetOfMatches",
          "PrefixListIds",
          "SupernetOfMatches",
          "NextToken",
          "LongestPrefixMatches",
          "MaxResults",
          "RouteTableIdentifier",
          "DestinationFilters",
        ]),
      ),
    },
    input: Schemas_GetNetworkRoutesRequest,
    output: Schemas_GetNetworkRoutesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getNetworkTelemetryOperation = () =>
  ({
    name: "GetNetworkTelemetry",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/network-telemetry",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkTelemetryRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetNetworkTelemetryRequest.mapFields(
        FxStruct_pick([
          "ResourceArn",
          "CoreNetworkId",
          "AccountId",
          "RegisteredGatewayArn",
          "AwsRegion",
          "NextToken",
          "MaxResults",
          "ResourceType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
          CoreNetworkId: "coreNetworkId",
          AccountId: "accountId",
          RegisteredGatewayArn: "registeredGatewayArn",
          AwsRegion: "awsRegion",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_GetNetworkTelemetryRequest,
    output: Schemas_GetNetworkTelemetryResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resource-policy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getRouteAnalysisOperation = () =>
  ({
    name: "GetRouteAnalysis",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/route-analyses/:RouteAnalysisId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouteAnalysisRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "RouteAnalysisId"]),
      ),
    },
    input: Schemas_GetRouteAnalysisRequest,
    output: Schemas_GetRouteAnalysisResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getSiteToSiteVpnAttachmentOperation = () =>
  ({
    name: "GetSiteToSiteVpnAttachment",
    method: "GET",
    path: "/site-to-site-vpn-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSiteToSiteVpnAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_GetSiteToSiteVpnAttachmentRequest,
    output: Schemas_GetSiteToSiteVpnAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getSitesOperation = () =>
  ({
    name: "GetSites",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/sites",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSitesRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetSitesRequest.mapFields(
        FxStruct_pick(["SiteIds", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          SiteIds: "siteIds",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetSitesRequest,
    output: Schemas_GetSitesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getTransitGatewayConnectPeerAssociationsOperation = () =>
  ({
    name: "GetTransitGatewayConnectPeerAssociations",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/transit-gateway-connect-peer-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTransitGatewayConnectPeerAssociationsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetTransitGatewayConnectPeerAssociationsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "TransitGatewayConnectPeerArns",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TransitGatewayConnectPeerArns: "transitGatewayConnectPeerArns",
        }),
      ),
    },
    input: Schemas_GetTransitGatewayConnectPeerAssociationsRequest,
    output: Schemas_GetTransitGatewayConnectPeerAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getTransitGatewayPeeringOperation = () =>
  ({
    name: "GetTransitGatewayPeering",
    method: "GET",
    path: "/transit-gateway-peerings/:PeeringId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTransitGatewayPeeringRequest.mapFields(
        FxStruct_pick(["PeeringId"]),
      ),
    },
    input: Schemas_GetTransitGatewayPeeringRequest,
    output: Schemas_GetTransitGatewayPeeringResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getTransitGatewayRegistrationsOperation = () =>
  ({
    name: "GetTransitGatewayRegistrations",
    method: "GET",
    path: "/global-networks/:GlobalNetworkId/transit-gateway-registrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTransitGatewayRegistrationsRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      query: Schemas_GetTransitGatewayRegistrationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TransitGatewayArns"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TransitGatewayArns: "transitGatewayArns",
        }),
      ),
    },
    input: Schemas_GetTransitGatewayRegistrationsRequest,
    output: Schemas_GetTransitGatewayRegistrationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getTransitGatewayRouteTableAttachmentOperation = () =>
  ({
    name: "GetTransitGatewayRouteTableAttachment",
    method: "GET",
    path: "/transit-gateway-route-table-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTransitGatewayRouteTableAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_GetTransitGatewayRouteTableAttachmentRequest,
    output: Schemas_GetTransitGatewayRouteTableAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getVpcAttachmentOperation = () =>
  ({
    name: "GetVpcAttachment",
    method: "GET",
    path: "/vpc-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVpcAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_GetVpcAttachmentRequest,
    output: Schemas_GetVpcAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listAttachmentNatConfigurationsOperation = () =>
  ({
    name: "ListAttachmentNatConfigurations",
    method: "POST",
    path: "/nat-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAttachmentNatConfigurationsRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "Filters",
          "NextToken",
          "MaxResults",
          "AttachmentId",
        ]),
      ),
    },
    input: Schemas_ListAttachmentNatConfigurationsRequest,
    output: Schemas_ListAttachmentNatConfigurationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listAttachmentRoutingPolicyAssociationsOperation = () =>
  ({
    name: "ListAttachmentRoutingPolicyAssociations",
    method: "GET",
    path: "/routing-policy-label/core-network/:CoreNetworkId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAttachmentRoutingPolicyAssociationsRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      query: Schemas_ListAttachmentRoutingPolicyAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "AttachmentId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          AttachmentId: "attachmentId",
        }),
      ),
    },
    input: Schemas_ListAttachmentRoutingPolicyAssociationsRequest,
    output: Schemas_ListAttachmentRoutingPolicyAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listAttachmentsOperation = () =>
  ({
    name: "ListAttachments",
    method: "GET",
    path: "/attachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAttachmentsRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "AttachmentType",
          "NextToken",
          "State",
          "MaxResults",
          "EdgeLocation",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          CoreNetworkId: "coreNetworkId",
          AttachmentType: "attachmentType",
          NextToken: "nextToken",
          State: "state",
          MaxResults: "maxResults",
          EdgeLocation: "edgeLocation",
        }),
      ),
    },
    input: Schemas_ListAttachmentsRequest,
    output: Schemas_ListAttachmentsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listConnectPeersOperation = () =>
  ({
    name: "ListConnectPeers",
    method: "GET",
    path: "/connect-peers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectPeersRequest.mapFields(
        FxStruct_pick([
          "ConnectAttachmentId",
          "CoreNetworkId",
          "NextToken",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectAttachmentId: "connectAttachmentId",
          CoreNetworkId: "coreNetworkId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListConnectPeersRequest,
    output: Schemas_ListConnectPeersResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listCoreNetworkPolicyVersionsOperation = () =>
  ({
    name: "ListCoreNetworkPolicyVersions",
    method: "GET",
    path: "/core-networks/:CoreNetworkId/core-network-policy-versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCoreNetworkPolicyVersionsRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      query: Schemas_ListCoreNetworkPolicyVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCoreNetworkPolicyVersionsRequest,
    output: Schemas_ListCoreNetworkPolicyVersionsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listCoreNetworkPrefixListAssociationsOperation = () =>
  ({
    name: "ListCoreNetworkPrefixListAssociations",
    method: "GET",
    path: "/prefix-list/core-network/:CoreNetworkId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCoreNetworkPrefixListAssociationsRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      query: Schemas_ListCoreNetworkPrefixListAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "PrefixListArn", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          PrefixListArn: "prefixListArn",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCoreNetworkPrefixListAssociationsRequest,
    output: Schemas_ListCoreNetworkPrefixListAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listCoreNetworkRoutingInformationOperation = () =>
  ({
    name: "ListCoreNetworkRoutingInformation",
    method: "POST",
    path: "/core-networks/:CoreNetworkId/core-network-routing-information",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCoreNetworkRoutingInformationRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      query: Schemas_ListCoreNetworkRoutingInformationRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListCoreNetworkRoutingInformationRequest.mapFields(
        FxStruct_pick([
          "SupernetOfMatches",
          "SegmentName",
          "MedMatches",
          "LongestPrefixMatches",
          "LocalPreferenceMatches",
          "NextHopFilters",
          "CommunityMatches",
          "SubnetOfMatches",
          "ExactPrefixMatches",
          "ExactAsPathMatches",
          "EdgeLocation",
        ]),
      ),
    },
    input: Schemas_ListCoreNetworkRoutingInformationRequest,
    output: Schemas_ListCoreNetworkRoutingInformationResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listCoreNetworksOperation = () =>
  ({
    name: "ListCoreNetworks",
    method: "GET",
    path: "/core-networks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCoreNetworksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCoreNetworksRequest,
    output: Schemas_ListCoreNetworksResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listOrganizationServiceAccessStatusOperation = () =>
  ({
    name: "ListOrganizationServiceAccessStatus",
    method: "GET",
    path: "/organizations/service-access",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrganizationServiceAccessStatusRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListOrganizationServiceAccessStatusRequest,
    output: Schemas_ListOrganizationServiceAccessStatusResponseContent,
    errors: [],
  }) as const;

const listPeeringsOperation = () =>
  ({
    name: "ListPeerings",
    method: "GET",
    path: "/peerings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPeeringsRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "PeeringType",
          "NextToken",
          "State",
          "MaxResults",
          "EdgeLocation",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          CoreNetworkId: "coreNetworkId",
          PeeringType: "peeringType",
          NextToken: "nextToken",
          State: "state",
          MaxResults: "maxResults",
          EdgeLocation: "edgeLocation",
        }),
      ),
    },
    input: Schemas_ListPeeringsRequest,
    output: Schemas_ListPeeringsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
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
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const putAttachmentRoutingPolicyLabelOperation = () =>
  ({
    name: "PutAttachmentRoutingPolicyLabel",
    method: "POST",
    path: "/routing-policy-label",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAttachmentRoutingPolicyLabelRequest.mapFields(
        FxStruct_pick([
          "CoreNetworkId",
          "RoutingPolicyLabel",
          "ClientToken",
          "AttachmentId",
        ]),
      ),
    },
    input: Schemas_PutAttachmentRoutingPolicyLabelRequest,
    output: Schemas_PutAttachmentRoutingPolicyLabelResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const putCoreNetworkPolicyOperation = () =>
  ({
    name: "PutCoreNetworkPolicy",
    method: "POST",
    path: "/core-networks/:CoreNetworkId/core-network-policy",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutCoreNetworkPolicyRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      payload: Schemas_PutCoreNetworkPolicyRequest.mapFields(
        FxStruct_pick([
          "Description",
          "LatestVersionId",
          "PolicyDocument",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_PutCoreNetworkPolicyRequest,
    output: Schemas_PutCoreNetworkPolicyResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorCoreNetworkPolicyException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/resource-policy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["PolicyDocument"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const registerTransitGatewayOperation = () =>
  ({
    name: "RegisterTransitGateway",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/transit-gateway-registrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterTransitGatewayRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_RegisterTransitGatewayRequest.mapFields(
        FxStruct_pick(["TransitGatewayArn"]),
      ),
    },
    input: Schemas_RegisterTransitGatewayRequest,
    output: Schemas_RegisterTransitGatewayResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const rejectAttachmentOperation = () =>
  ({
    name: "RejectAttachment",
    method: "POST",
    path: "/attachments/:AttachmentId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
    },
    input: Schemas_RejectAttachmentRequest,
    output: Schemas_RejectAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const removeAttachmentRoutingPolicyLabelOperation = () =>
  ({
    name: "RemoveAttachmentRoutingPolicyLabel",
    method: "DELETE",
    path: "/routing-policy-label/core-network/:CoreNetworkId/attachment/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveAttachmentRoutingPolicyLabelRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "AttachmentId"]),
      ),
    },
    input: Schemas_RemoveAttachmentRoutingPolicyLabelRequest,
    output: Schemas_RemoveAttachmentRoutingPolicyLabelResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const restoreCoreNetworkPolicyVersionOperation = () =>
  ({
    name: "RestoreCoreNetworkPolicyVersion",
    method: "POST",
    path: "/core-networks/:CoreNetworkId/core-network-policy-versions/:PolicyVersionId/restore",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RestoreCoreNetworkPolicyVersionRequest.mapFields(
        FxStruct_pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
    },
    input: Schemas_RestoreCoreNetworkPolicyVersionRequest,
    output: Schemas_RestoreCoreNetworkPolicyVersionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const startOrganizationServiceAccessUpdateOperation = () =>
  ({
    name: "StartOrganizationServiceAccessUpdate",
    method: "POST",
    path: "/organizations/service-access",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartOrganizationServiceAccessUpdateRequest.mapFields(
        FxStruct_pick(["Action"]),
      ),
    },
    input: Schemas_StartOrganizationServiceAccessUpdateRequest,
    output: Schemas_StartOrganizationServiceAccessUpdateResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const startRouteAnalysisOperation = () =>
  ({
    name: "StartRouteAnalysis",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/route-analyses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartRouteAnalysisRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_StartRouteAnalysisRequest.mapFields(
        FxStruct_pick([
          "IncludeReturnPath",
          "Destination",
          "Source",
          "UseMiddleboxes",
        ]),
      ),
    },
    input: Schemas_StartRouteAnalysisRequest,
    output: Schemas_StartRouteAnalysisResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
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
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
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
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateAttachmentNatConfigurationOperation = () =>
  ({
    name: "UpdateAttachmentNatConfiguration",
    method: "PATCH",
    path: "/attachments/:AttachmentId/nat-configuration",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAttachmentNatConfigurationRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
      payload: Schemas_UpdateAttachmentNatConfigurationRequest.mapFields(
        FxStruct_pick([
          "NatGatewaySupport",
          "NatGatewayRules",
          "ClientToken",
          "NatSystemRouteSupport",
        ]),
      ),
    },
    input: Schemas_UpdateAttachmentNatConfigurationRequest,
    output: Schemas_UpdateAttachmentNatConfigurationResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "PATCH",
    path: "/global-networks/:GlobalNetworkId/connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId", "GlobalNetworkId"]),
      ),
      payload: Schemas_UpdateConnectionRequest.mapFields(
        FxStruct_pick(["ConnectedLinkId", "Description", "LinkId"]),
      ),
    },
    input: Schemas_UpdateConnectionRequest,
    output: Schemas_UpdateConnectionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateCoreNetworkOperation = () =>
  ({
    name: "UpdateCoreNetwork",
    method: "PATCH",
    path: "/core-networks/:CoreNetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCoreNetworkRequest.mapFields(
        FxStruct_pick(["CoreNetworkId"]),
      ),
      payload: Schemas_UpdateCoreNetworkRequest.mapFields(
        FxStruct_pick(["Description"]),
      ),
    },
    input: Schemas_UpdateCoreNetworkRequest,
    output: Schemas_UpdateCoreNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateDeviceOperation = () =>
  ({
    name: "UpdateDevice",
    method: "PATCH",
    path: "/global-networks/:GlobalNetworkId/devices/:DeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDeviceRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "DeviceId"]),
      ),
      payload: Schemas_UpdateDeviceRequest.mapFields(
        FxStruct_pick([
          "AWSLocation",
          "Type",
          "SiteId",
          "Description",
          "SerialNumber",
          "Model",
          "Vendor",
          "Location",
        ]),
      ),
    },
    input: Schemas_UpdateDeviceRequest,
    output: Schemas_UpdateDeviceResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateDirectConnectGatewayAttachmentOperation = () =>
  ({
    name: "UpdateDirectConnectGatewayAttachment",
    method: "PATCH",
    path: "/direct-connect-gateway-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDirectConnectGatewayAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
      payload: Schemas_UpdateDirectConnectGatewayAttachmentRequest.mapFields(
        FxStruct_pick(["EdgeLocations"]),
      ),
    },
    input: Schemas_UpdateDirectConnectGatewayAttachmentRequest,
    output: Schemas_UpdateDirectConnectGatewayAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateGlobalNetworkOperation = () =>
  ({
    name: "UpdateGlobalNetwork",
    method: "PATCH",
    path: "/global-networks/:GlobalNetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGlobalNetworkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId"]),
      ),
      payload: Schemas_UpdateGlobalNetworkRequest.mapFields(
        FxStruct_pick(["Description"]),
      ),
    },
    input: Schemas_UpdateGlobalNetworkRequest,
    output: Schemas_UpdateGlobalNetworkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateLinkOperation = () =>
  ({
    name: "UpdateLink",
    method: "PATCH",
    path: "/global-networks/:GlobalNetworkId/links/:LinkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLinkRequest.mapFields(
        FxStruct_pick(["GlobalNetworkId", "LinkId"]),
      ),
      payload: Schemas_UpdateLinkRequest.mapFields(
        FxStruct_pick(["Type", "Description", "Bandwidth", "Provider"]),
      ),
    },
    input: Schemas_UpdateLinkRequest,
    output: Schemas_UpdateLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateNetworkResourceMetadataOperation = () =>
  ({
    name: "UpdateNetworkResourceMetadata",
    method: "PATCH",
    path: "/global-networks/:GlobalNetworkId/network-resources/:ResourceArn/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNetworkResourceMetadataRequest.mapFields(
        FxStruct_pick(["ResourceArn", "GlobalNetworkId"]),
      ),
      payload: Schemas_UpdateNetworkResourceMetadataRequest.mapFields(
        FxStruct_pick(["Metadata"]),
      ),
    },
    input: Schemas_UpdateNetworkResourceMetadataRequest,
    output: Schemas_UpdateNetworkResourceMetadataResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateSiteOperation = () =>
  ({
    name: "UpdateSite",
    method: "PATCH",
    path: "/global-networks/:GlobalNetworkId/sites/:SiteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSiteRequest.mapFields(
        FxStruct_pick(["SiteId", "GlobalNetworkId"]),
      ),
      payload: Schemas_UpdateSiteRequest.mapFields(
        FxStruct_pick(["Description", "Location"]),
      ),
    },
    input: Schemas_UpdateSiteRequest,
    output: Schemas_UpdateSiteResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateVpcAttachmentOperation = () =>
  ({
    name: "UpdateVpcAttachment",
    method: "PATCH",
    path: "/vpc-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVpcAttachmentRequest.mapFields(
        FxStruct_pick(["AttachmentId"]),
      ),
      payload: Schemas_UpdateVpcAttachmentRequest.mapFields(
        FxStruct_pick(["RemoveSubnetArns", "Options", "AddSubnetArns"]),
      ),
    },
    input: Schemas_UpdateVpcAttachmentRequest,
    output: Schemas_UpdateVpcAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

/** Accepts a core network attachment request. */
export const makeAcceptAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(acceptAttachmentOperation()),
  );

/** Associates a core network Connect peer with a device and optionally, with a link. */
export const makeAssociateConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(associateConnectPeerOperation()),
  );

/** Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. */
export const makeAssociateCustomerGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      associateCustomerGatewayOperation(),
    ),
  );

/** Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site. */
export const makeAssociateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(associateLinkOperation()),
  );

/** Associates a transit gateway Connect peer with a device, and optionally, with a link. If you specify a link, it must be associated with the specified device. */
export const makeAssociateTransitGatewayConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      associateTransitGatewayConnectPeerOperation(),
    ),
  );

/** Creates a core network Connect attachment from a specified core network attachment. */
export const makeCreateConnectAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createConnectAttachmentOperation(),
    ),
  );

/** Creates a core network Connect peer for a specified core network connect attachment between a core network and an appliance. The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6). */
export const makeCreateConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createConnectPeerOperation()),
  );

/** Creates a connection between two devices. The devices can be a physical or virtual appliance that connects to a third-party appliance in a VPC, or a physical appliance that connects to another physical appliance in an on-premises network. */
export const makeCreateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createConnectionOperation()),
  );

/** Creates a core network as part of your global network, and optionally, with a core network policy. */
export const makeCreateCoreNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createCoreNetworkOperation()),
  );

/** Creates an association between a core network and a prefix list for routing control. */
export const makeCreateCoreNetworkPrefixListAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createCoreNetworkPrefixListAssociationOperation(),
    ),
  );

/** Creates a new device in a global network. If you specify both a site ID and a location, the location of the site is used for visualization in the Network Manager console. */
export const makeCreateDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createDeviceOperation()),
  );

/** Creates an Amazon Web Services Direct Connect gateway attachment */
export const makeCreateDirectConnectGatewayAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createDirectConnectGatewayAttachmentOperation(),
    ),
  );

/** Creates a new, empty global network. */
export const makeCreateGlobalNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createGlobalNetworkOperation()),
  );

/** Creates a new link for a specified site. */
export const makeCreateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createLinkOperation()),
  );

/** Creates a new site in a global network. */
export const makeCreateSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createSiteOperation()),
  );

/** Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network. */
export const makeCreateSiteToSiteVpnAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createSiteToSiteVpnAttachmentOperation(),
    ),
  );

/** Creates a transit gateway peering connection. */
export const makeCreateTransitGatewayPeering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createTransitGatewayPeeringOperation(),
    ),
  );

/** Creates a transit gateway route table attachment. */
export const makeCreateTransitGatewayRouteTableAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createTransitGatewayRouteTableAttachmentOperation(),
    ),
  );

/** Creates a VPC attachment on an edge location of a core network. */
export const makeCreateVpcAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createVpcAttachmentOperation()),
  );

/** Deletes an attachment. Supports all attachment types. */
export const makeDeleteAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteAttachmentOperation()),
  );

/** Deletes a Connect peer. */
export const makeDeleteConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteConnectPeerOperation()),
  );

/** Deletes the specified connection in your global network. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteConnectionOperation()),
  );

/** Deletes a core network along with all core network policies. This can only be done if there are no attachments on a core network. */
export const makeDeleteCoreNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteCoreNetworkOperation()),
  );

/** Deletes a policy version from a core network. You can't delete the current LIVE policy. */
export const makeDeleteCoreNetworkPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deleteCoreNetworkPolicyVersionOperation(),
    ),
  );

/** Deletes an association between a core network and a prefix list. */
export const makeDeleteCoreNetworkPrefixListAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deleteCoreNetworkPrefixListAssociationOperation(),
    ),
  );

/** Deletes an existing device. You must first disassociate the device from any links and customer gateways. */
export const makeDeleteDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteDeviceOperation()),
  );

/** Deletes an existing global network. You must first delete all global network objects (devices, links, and sites), deregister all transit gateways, and delete any core networks. */
export const makeDeleteGlobalNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteGlobalNetworkOperation()),
  );

/** Deletes an existing link. You must first disassociate the link from any devices and customer gateways. */
export const makeDeleteLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteLinkOperation()),
  );

/** Deletes an existing peering connection. */
export const makeDeletePeering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deletePeeringOperation()),
  );

/** Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteResourcePolicyOperation()),
  );

/** Deletes an existing site. The site cannot be associated with any device or link. */
export const makeDeleteSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteSiteOperation()),
  );

/** Deregisters a transit gateway from your global network. This action does not delete your transit gateway, or modify any of its attachments. This action removes any customer gateway associations. */
export const makeDeregisterTransitGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deregisterTransitGatewayOperation(),
    ),
  );

/** Describes one or more global networks. By default, all global networks are described. To describe the objects in your global network, you must use the appropriate Get* action. For example, to list the transit gateways in your global network, use GetTransitGatewayRegistrations. This call returns one page. Use describeGlobalNetworksPages to read subsequent pages. */
export const makeDescribeGlobalNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(describeGlobalNetworksOperation()),
  );

/** Disassociates a core network Connect peer from a device and a link. */
export const makeDisassociateConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateConnectPeerOperation(),
    ),
  );

/** Disassociates a customer gateway from a device and a link. */
export const makeDisassociateCustomerGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateCustomerGatewayOperation(),
    ),
  );

/** Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link. */
export const makeDisassociateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(disassociateLinkOperation()),
  );

/** Disassociates a transit gateway Connect peer from a device and link. */
export const makeDisassociateTransitGatewayConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateTransitGatewayConnectPeerOperation(),
    ),
  );

/** Executes a change set on your core network. Deploys changes globally based on the policy submitted.. Success means AWS accepted the request. */
export const makeExecuteCoreNetworkChangeSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      executeCoreNetworkChangeSetOperation(),
    ),
  );

/** Returns information about a core network Connect attachment. */
export const makeGetConnectAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getConnectAttachmentOperation()),
  );

/** Returns information about a core network Connect peer. */
export const makeGetConnectPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getConnectPeerOperation()),
  );

/** Returns information about a core network Connect peer associations. This call returns one page. Use getConnectPeerAssociationsPages to read subsequent pages. */
export const makeGetConnectPeerAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getConnectPeerAssociationsOperation(),
    ),
  );

/** Gets information about one or more of your connections in a global network. This call returns one page. Use getConnectionsPages to read subsequent pages. */
export const makeGetConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getConnectionsOperation()),
  );

/** Returns information about the LIVE policy for a core network. */
export const makeGetCoreNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getCoreNetworkOperation()),
  );

/** Returns information about a core network change event. This call returns one page. Use getCoreNetworkChangeEventsPages to read subsequent pages. */
export const makeGetCoreNetworkChangeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getCoreNetworkChangeEventsOperation(),
    ),
  );

/** Returns a change set between the LIVE core network policy and a submitted policy. This call returns one page. Use getCoreNetworkChangeSetPages to read subsequent pages. */
export const makeGetCoreNetworkChangeSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getCoreNetworkChangeSetOperation(),
    ),
  );

/** Returns details about a core network policy. You can get details about your current live policy or any previous policy version. */
export const makeGetCoreNetworkPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getCoreNetworkPolicyOperation()),
  );

/** Gets the association information for customer gateways that are associated with devices and links in your global network. This call returns one page. Use getCustomerGatewayAssociationsPages to read subsequent pages. */
export const makeGetCustomerGatewayAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getCustomerGatewayAssociationsOperation(),
    ),
  );

/** Gets information about one or more of your devices in a global network. This call returns one page. Use getDevicesPages to read subsequent pages. */
export const makeGetDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getDevicesOperation()),
  );

/** Returns information about a specific Amazon Web Services Direct Connect gateway attachment. */
export const makeGetDirectConnectGatewayAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getDirectConnectGatewayAttachmentOperation(),
    ),
  );

/** Gets the link associations for a device or a link. Either the device ID or the link ID must be specified. This call returns one page. Use getLinkAssociationsPages to read subsequent pages. */
export const makeGetLinkAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getLinkAssociationsOperation()),
  );

/** Gets information about one or more links in a specified global network. This call returns one page. Use getLinksPages to read subsequent pages. */
export const makeGetLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getLinksOperation()),
  );

/** Gets the count of network resources, by resource type, for the specified global network. This call returns one page. Use getNetworkResourceCountsPages to read subsequent pages. */
export const makeGetNetworkResourceCounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getNetworkResourceCountsOperation(),
    ),
  );

/** Gets the network resource relationships for the specified global network. This call returns one page. Use getNetworkResourceRelationshipsPages to read subsequent pages. */
export const makeGetNetworkResourceRelationships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getNetworkResourceRelationshipsOperation(),
    ),
  );

/** Describes the network resources for the specified global network. This call returns one page. Use getNetworkResourcesPages to read subsequent pages. */
export const makeGetNetworkResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkResourcesOperation()),
  );

/** Gets the network routes of the specified global network. This call returns one page. Use getNetworkRoutesPages to read subsequent pages. */
export const makeGetNetworkRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkRoutesOperation()),
  );

/** Gets the network telemetry of the specified global network. This call returns one page. Use getNetworkTelemetryPages to read subsequent pages. */
export const makeGetNetworkTelemetry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkTelemetryOperation()),
  );

/** Returns information about a resource policy. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getResourcePolicyOperation()),
  );

/** Gets information about the specified route analysis. */
export const makeGetRouteAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getRouteAnalysisOperation()),
  );

/** Returns information about a site-to-site VPN attachment. */
export const makeGetSiteToSiteVpnAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getSiteToSiteVpnAttachmentOperation(),
    ),
  );

/** Gets information about one or more of your sites in a global network. This call returns one page. Use getSitesPages to read subsequent pages. */
export const makeGetSites = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getSitesOperation()),
  );

/** Gets information about one or more of your transit gateway Connect peer associations in a global network. This call returns one page. Use getTransitGatewayConnectPeerAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayConnectPeerAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayConnectPeerAssociationsOperation(),
    ),
  );

/** Returns information about a transit gateway peer. */
export const makeGetTransitGatewayPeering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayPeeringOperation(),
    ),
  );

/** Gets information about the transit gateway registrations in a specified global network. This call returns one page. Use getTransitGatewayRegistrationsPages to read subsequent pages. */
export const makeGetTransitGatewayRegistrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayRegistrationsOperation(),
    ),
  );

/** Returns information about a transit gateway route table attachment. */
export const makeGetTransitGatewayRouteTableAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayRouteTableAttachmentOperation(),
    ),
  );

/** Returns information about a VPC attachment. */
export const makeGetVpcAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getVpcAttachmentOperation()),
  );

/** Returns the NAT configurations of core network attachments. You must specify either a core network ID or an attachment ID. Only the core network owner can list NAT configurations. This call returns one page. Use listAttachmentNatConfigurationsPages to read subsequent pages. */
export const makeListAttachmentNatConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listAttachmentNatConfigurationsOperation(),
    ),
  );

/** Lists the routing policy associations for attachments in a core network. This call returns one page. Use listAttachmentRoutingPolicyAssociationsPages to read subsequent pages. */
export const makeListAttachmentRoutingPolicyAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listAttachmentRoutingPolicyAssociationsOperation(),
    ),
  );

/** Returns a list of core network attachments. This call returns one page. Use listAttachmentsPages to read subsequent pages. */
export const makeListAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listAttachmentsOperation()),
  );

/** Returns a list of core network Connect peers. This call returns one page. Use listConnectPeersPages to read subsequent pages. */
export const makeListConnectPeers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listConnectPeersOperation()),
  );

/** Returns a list of core network policy versions. This call returns one page. Use listCoreNetworkPolicyVersionsPages to read subsequent pages. */
export const makeListCoreNetworkPolicyVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkPolicyVersionsOperation(),
    ),
  );

/** Lists the prefix list associations for a core network. This call returns one page. Use listCoreNetworkPrefixListAssociationsPages to read subsequent pages. */
export const makeListCoreNetworkPrefixListAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkPrefixListAssociationsOperation(),
    ),
  );

/** Lists routing information for a core network, including routes and their attributes. This call returns one page. Use listCoreNetworkRoutingInformationPages to read subsequent pages. */
export const makeListCoreNetworkRoutingInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkRoutingInformationOperation(),
    ),
  );

/** Returns a list of owned and shared core networks. This call returns one page. Use listCoreNetworksPages to read subsequent pages. */
export const makeListCoreNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listCoreNetworksOperation()),
  );

/** Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization. */
export const makeListOrganizationServiceAccessStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listOrganizationServiceAccessStatusOperation(),
    ),
  );

/** Lists the peerings for a core network. This call returns one page. Use listPeeringsPages to read subsequent pages. */
export const makeListPeerings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listPeeringsOperation()),
  );

/** Lists the tags for a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listTagsForResourceOperation()),
  );

/** Applies a routing policy label to an attachment for traffic routing decisions. */
export const makePutAttachmentRoutingPolicyLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      putAttachmentRoutingPolicyLabelOperation(),
    ),
  );

/** Creates a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and the submitted policy. */
export const makePutCoreNetworkPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(putCoreNetworkPolicyOperation()),
  );

/** Creates or updates a resource policy. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(putResourcePolicyOperation()),
  );

/** Registers a transit gateway in your global network. Not all Regions support transit gateways for global networks. For a list of the supported Regions, see Region Availability in the Amazon Web Services Transit Gateways for Global Networks User Guide. The transit gateway can be in any of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web Services account that owns the global network. You cannot register a transit gateway in more than one global network. */
export const makeRegisterTransitGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(registerTransitGatewayOperation()),
  );

/** Rejects a core network attachment request. */
export const makeRejectAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(rejectAttachmentOperation()),
  );

/** Removes a routing policy label from an attachment. */
export const makeRemoveAttachmentRoutingPolicyLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      removeAttachmentRoutingPolicyLabelOperation(),
    ),
  );

/** Restores a previous policy version as a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and restored policy. */
export const makeRestoreCoreNetworkPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      restoreCoreNetworkPolicyVersionOperation(),
    ),
  );

/** Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. */
export const makeStartOrganizationServiceAccessUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      startOrganizationServiceAccessUpdateOperation(),
    ),
  );

/** Starts analyzing the routing path between the specified source and destination. For more information, see Route Analyzer. */
export const makeStartRouteAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(startRouteAnalysisOperation()),
  );

/** Tags a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(tagResourceOperation()),
  );

/** Removes tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(untagResourceOperation()),
  );

/** Updates the NAT configuration of a core network attachment. You can enable or disable NAT gateway support, specify whether the core network installs system routes for the NAT CIDR blocks, and replace the NAT rules of the attachment. Specify at least one of NatGatewaySupport, NatSystemRouteSupport, or NatGatewayRules. */
export const makeUpdateAttachmentNatConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      updateAttachmentNatConfigurationOperation(),
    ),
  );

/** Updates the information for an existing connection. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateConnectionOperation()),
  );

/** Updates the description of a core network. */
export const makeUpdateCoreNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateCoreNetworkOperation()),
  );

/** Updates the details for an existing device. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateDeviceOperation()),
  );

/** Updates the edge locations associated with an Amazon Web Services Direct Connect gateway attachment. */
export const makeUpdateDirectConnectGatewayAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      updateDirectConnectGatewayAttachmentOperation(),
    ),
  );

/** Updates an existing global network. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateGlobalNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateGlobalNetworkOperation()),
  );

/** Updates the details for an existing link. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateLinkOperation()),
  );

/** Updates the resource metadata for the specified global network. */
export const makeUpdateNetworkResourceMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      updateNetworkResourceMetadataOperation(),
    ),
  );

/** Updates the information for an existing site. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateSiteOperation()),
  );

/** Updates a VPC attachment. */
export const makeUpdateVpcAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateVpcAttachmentOperation()),
  );

/** The makeNetworkManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkManagerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(networkManagerService);
    const bindOperationPages = aws.bindOperationPages(networkManagerService);
    const describeGlobalNetworksOperationDefinition =
      describeGlobalNetworksOperation();
    const getConnectPeerAssociationsOperationDefinition =
      getConnectPeerAssociationsOperation();
    const getConnectionsOperationDefinition = getConnectionsOperation();
    const getCoreNetworkChangeEventsOperationDefinition =
      getCoreNetworkChangeEventsOperation();
    const getCoreNetworkChangeSetOperationDefinition =
      getCoreNetworkChangeSetOperation();
    const getCustomerGatewayAssociationsOperationDefinition =
      getCustomerGatewayAssociationsOperation();
    const getDevicesOperationDefinition = getDevicesOperation();
    const getLinkAssociationsOperationDefinition =
      getLinkAssociationsOperation();
    const getLinksOperationDefinition = getLinksOperation();
    const getNetworkResourceCountsOperationDefinition =
      getNetworkResourceCountsOperation();
    const getNetworkResourceRelationshipsOperationDefinition =
      getNetworkResourceRelationshipsOperation();
    const getNetworkResourcesOperationDefinition =
      getNetworkResourcesOperation();
    const getNetworkRoutesOperationDefinition = getNetworkRoutesOperation();
    const getNetworkTelemetryOperationDefinition =
      getNetworkTelemetryOperation();
    const getSitesOperationDefinition = getSitesOperation();
    const getTransitGatewayConnectPeerAssociationsOperationDefinition =
      getTransitGatewayConnectPeerAssociationsOperation();
    const getTransitGatewayRegistrationsOperationDefinition =
      getTransitGatewayRegistrationsOperation();
    const listAttachmentNatConfigurationsOperationDefinition =
      listAttachmentNatConfigurationsOperation();
    const listAttachmentRoutingPolicyAssociationsOperationDefinition =
      listAttachmentRoutingPolicyAssociationsOperation();
    const listAttachmentsOperationDefinition = listAttachmentsOperation();
    const listConnectPeersOperationDefinition = listConnectPeersOperation();
    const listCoreNetworkPolicyVersionsOperationDefinition =
      listCoreNetworkPolicyVersionsOperation();
    const listCoreNetworkPrefixListAssociationsOperationDefinition =
      listCoreNetworkPrefixListAssociationsOperation();
    const listCoreNetworkRoutingInformationOperationDefinition =
      listCoreNetworkRoutingInformationOperation();
    const listCoreNetworksOperationDefinition = listCoreNetworksOperation();
    const listPeeringsOperationDefinition = listPeeringsOperation();
    return {
      /** Accepts a core network attachment request. */
      acceptAttachment: bindOperation(acceptAttachmentOperation()),
      /** Associates a core network Connect peer with a device and optionally, with a link. */
      associateConnectPeer: bindOperation(associateConnectPeerOperation()),
      /** Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. */
      associateCustomerGateway: bindOperation(
        associateCustomerGatewayOperation(),
      ),
      /** Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site. */
      associateLink: bindOperation(associateLinkOperation()),
      /** Associates a transit gateway Connect peer with a device, and optionally, with a link. If you specify a link, it must be associated with the specified device. */
      associateTransitGatewayConnectPeer: bindOperation(
        associateTransitGatewayConnectPeerOperation(),
      ),
      /** Creates a core network Connect attachment from a specified core network attachment. */
      createConnectAttachment: bindOperation(
        createConnectAttachmentOperation(),
      ),
      /** Creates a core network Connect peer for a specified core network connect attachment between a core network and an appliance. The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6). */
      createConnectPeer: bindOperation(createConnectPeerOperation()),
      /** Creates a connection between two devices. The devices can be a physical or virtual appliance that connects to a third-party appliance in a VPC, or a physical appliance that connects to another physical appliance in an on-premises network. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Creates a core network as part of your global network, and optionally, with a core network policy. */
      createCoreNetwork: bindOperation(createCoreNetworkOperation()),
      /** Creates an association between a core network and a prefix list for routing control. */
      createCoreNetworkPrefixListAssociation: bindOperation(
        createCoreNetworkPrefixListAssociationOperation(),
      ),
      /** Creates a new device in a global network. If you specify both a site ID and a location, the location of the site is used for visualization in the Network Manager console. */
      createDevice: bindOperation(createDeviceOperation()),
      /** Creates an Amazon Web Services Direct Connect gateway attachment */
      createDirectConnectGatewayAttachment: bindOperation(
        createDirectConnectGatewayAttachmentOperation(),
      ),
      /** Creates a new, empty global network. */
      createGlobalNetwork: bindOperation(createGlobalNetworkOperation()),
      /** Creates a new link for a specified site. */
      createLink: bindOperation(createLinkOperation()),
      /** Creates a new site in a global network. */
      createSite: bindOperation(createSiteOperation()),
      /** Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network. */
      createSiteToSiteVpnAttachment: bindOperation(
        createSiteToSiteVpnAttachmentOperation(),
      ),
      /** Creates a transit gateway peering connection. */
      createTransitGatewayPeering: bindOperation(
        createTransitGatewayPeeringOperation(),
      ),
      /** Creates a transit gateway route table attachment. */
      createTransitGatewayRouteTableAttachment: bindOperation(
        createTransitGatewayRouteTableAttachmentOperation(),
      ),
      /** Creates a VPC attachment on an edge location of a core network. */
      createVpcAttachment: bindOperation(createVpcAttachmentOperation()),
      /** Deletes an attachment. Supports all attachment types. */
      deleteAttachment: bindOperation(deleteAttachmentOperation()),
      /** Deletes a Connect peer. */
      deleteConnectPeer: bindOperation(deleteConnectPeerOperation()),
      /** Deletes the specified connection in your global network. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Deletes a core network along with all core network policies. This can only be done if there are no attachments on a core network. */
      deleteCoreNetwork: bindOperation(deleteCoreNetworkOperation()),
      /** Deletes a policy version from a core network. You can't delete the current LIVE policy. */
      deleteCoreNetworkPolicyVersion: bindOperation(
        deleteCoreNetworkPolicyVersionOperation(),
      ),
      /** Deletes an association between a core network and a prefix list. */
      deleteCoreNetworkPrefixListAssociation: bindOperation(
        deleteCoreNetworkPrefixListAssociationOperation(),
      ),
      /** Deletes an existing device. You must first disassociate the device from any links and customer gateways. */
      deleteDevice: bindOperation(deleteDeviceOperation()),
      /** Deletes an existing global network. You must first delete all global network objects (devices, links, and sites), deregister all transit gateways, and delete any core networks. */
      deleteGlobalNetwork: bindOperation(deleteGlobalNetworkOperation()),
      /** Deletes an existing link. You must first disassociate the link from any devices and customer gateways. */
      deleteLink: bindOperation(deleteLinkOperation()),
      /** Deletes an existing peering connection. */
      deletePeering: bindOperation(deletePeeringOperation()),
      /** Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes an existing site. The site cannot be associated with any device or link. */
      deleteSite: bindOperation(deleteSiteOperation()),
      /** Deregisters a transit gateway from your global network. This action does not delete your transit gateway, or modify any of its attachments. This action removes any customer gateway associations. */
      deregisterTransitGateway: bindOperation(
        deregisterTransitGatewayOperation(),
      ),
      /** Describes one or more global networks. By default, all global networks are described. To describe the objects in your global network, you must use the appropriate Get* action. For example, to list the transit gateways in your global network, use GetTransitGatewayRegistrations. This call returns one page. Use describeGlobalNetworksPages to read subsequent pages. */
      describeGlobalNetworks: bindOperation(
        describeGlobalNetworksOperationDefinition,
      ),
      /** Disassociates a core network Connect peer from a device and a link. */
      disassociateConnectPeer: bindOperation(
        disassociateConnectPeerOperation(),
      ),
      /** Disassociates a customer gateway from a device and a link. */
      disassociateCustomerGateway: bindOperation(
        disassociateCustomerGatewayOperation(),
      ),
      /** Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link. */
      disassociateLink: bindOperation(disassociateLinkOperation()),
      /** Disassociates a transit gateway Connect peer from a device and link. */
      disassociateTransitGatewayConnectPeer: bindOperation(
        disassociateTransitGatewayConnectPeerOperation(),
      ),
      /** Executes a change set on your core network. Deploys changes globally based on the policy submitted.. Success means AWS accepted the request. */
      executeCoreNetworkChangeSet: bindOperation(
        executeCoreNetworkChangeSetOperation(),
      ),
      /** Returns information about a core network Connect attachment. */
      getConnectAttachment: bindOperation(getConnectAttachmentOperation()),
      /** Returns information about a core network Connect peer. */
      getConnectPeer: bindOperation(getConnectPeerOperation()),
      /** Returns information about a core network Connect peer associations. This call returns one page. Use getConnectPeerAssociationsPages to read subsequent pages. */
      getConnectPeerAssociations: bindOperation(
        getConnectPeerAssociationsOperationDefinition,
      ),
      /** Gets information about one or more of your connections in a global network. This call returns one page. Use getConnectionsPages to read subsequent pages. */
      getConnections: bindOperation(getConnectionsOperationDefinition),
      /** Returns information about the LIVE policy for a core network. */
      getCoreNetwork: bindOperation(getCoreNetworkOperation()),
      /** Returns information about a core network change event. This call returns one page. Use getCoreNetworkChangeEventsPages to read subsequent pages. */
      getCoreNetworkChangeEvents: bindOperation(
        getCoreNetworkChangeEventsOperationDefinition,
      ),
      /** Returns a change set between the LIVE core network policy and a submitted policy. This call returns one page. Use getCoreNetworkChangeSetPages to read subsequent pages. */
      getCoreNetworkChangeSet: bindOperation(
        getCoreNetworkChangeSetOperationDefinition,
      ),
      /** Returns details about a core network policy. You can get details about your current live policy or any previous policy version. */
      getCoreNetworkPolicy: bindOperation(getCoreNetworkPolicyOperation()),
      /** Gets the association information for customer gateways that are associated with devices and links in your global network. This call returns one page. Use getCustomerGatewayAssociationsPages to read subsequent pages. */
      getCustomerGatewayAssociations: bindOperation(
        getCustomerGatewayAssociationsOperationDefinition,
      ),
      /** Gets information about one or more of your devices in a global network. This call returns one page. Use getDevicesPages to read subsequent pages. */
      getDevices: bindOperation(getDevicesOperationDefinition),
      /** Returns information about a specific Amazon Web Services Direct Connect gateway attachment. */
      getDirectConnectGatewayAttachment: bindOperation(
        getDirectConnectGatewayAttachmentOperation(),
      ),
      /** Gets the link associations for a device or a link. Either the device ID or the link ID must be specified. This call returns one page. Use getLinkAssociationsPages to read subsequent pages. */
      getLinkAssociations: bindOperation(
        getLinkAssociationsOperationDefinition,
      ),
      /** Gets information about one or more links in a specified global network. This call returns one page. Use getLinksPages to read subsequent pages. */
      getLinks: bindOperation(getLinksOperationDefinition),
      /** Gets the count of network resources, by resource type, for the specified global network. This call returns one page. Use getNetworkResourceCountsPages to read subsequent pages. */
      getNetworkResourceCounts: bindOperation(
        getNetworkResourceCountsOperationDefinition,
      ),
      /** Gets the network resource relationships for the specified global network. This call returns one page. Use getNetworkResourceRelationshipsPages to read subsequent pages. */
      getNetworkResourceRelationships: bindOperation(
        getNetworkResourceRelationshipsOperationDefinition,
      ),
      /** Describes the network resources for the specified global network. This call returns one page. Use getNetworkResourcesPages to read subsequent pages. */
      getNetworkResources: bindOperation(
        getNetworkResourcesOperationDefinition,
      ),
      /** Gets the network routes of the specified global network. This call returns one page. Use getNetworkRoutesPages to read subsequent pages. */
      getNetworkRoutes: bindOperation(getNetworkRoutesOperationDefinition),
      /** Gets the network telemetry of the specified global network. This call returns one page. Use getNetworkTelemetryPages to read subsequent pages. */
      getNetworkTelemetry: bindOperation(
        getNetworkTelemetryOperationDefinition,
      ),
      /** Returns information about a resource policy. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Gets information about the specified route analysis. */
      getRouteAnalysis: bindOperation(getRouteAnalysisOperation()),
      /** Returns information about a site-to-site VPN attachment. */
      getSiteToSiteVpnAttachment: bindOperation(
        getSiteToSiteVpnAttachmentOperation(),
      ),
      /** Gets information about one or more of your sites in a global network. This call returns one page. Use getSitesPages to read subsequent pages. */
      getSites: bindOperation(getSitesOperationDefinition),
      /** Gets information about one or more of your transit gateway Connect peer associations in a global network. This call returns one page. Use getTransitGatewayConnectPeerAssociationsPages to read subsequent pages. */
      getTransitGatewayConnectPeerAssociations: bindOperation(
        getTransitGatewayConnectPeerAssociationsOperationDefinition,
      ),
      /** Returns information about a transit gateway peer. */
      getTransitGatewayPeering: bindOperation(
        getTransitGatewayPeeringOperation(),
      ),
      /** Gets information about the transit gateway registrations in a specified global network. This call returns one page. Use getTransitGatewayRegistrationsPages to read subsequent pages. */
      getTransitGatewayRegistrations: bindOperation(
        getTransitGatewayRegistrationsOperationDefinition,
      ),
      /** Returns information about a transit gateway route table attachment. */
      getTransitGatewayRouteTableAttachment: bindOperation(
        getTransitGatewayRouteTableAttachmentOperation(),
      ),
      /** Returns information about a VPC attachment. */
      getVpcAttachment: bindOperation(getVpcAttachmentOperation()),
      /** Returns the NAT configurations of core network attachments. You must specify either a core network ID or an attachment ID. Only the core network owner can list NAT configurations. This call returns one page. Use listAttachmentNatConfigurationsPages to read subsequent pages. */
      listAttachmentNatConfigurations: bindOperation(
        listAttachmentNatConfigurationsOperationDefinition,
      ),
      /** Lists the routing policy associations for attachments in a core network. This call returns one page. Use listAttachmentRoutingPolicyAssociationsPages to read subsequent pages. */
      listAttachmentRoutingPolicyAssociations: bindOperation(
        listAttachmentRoutingPolicyAssociationsOperationDefinition,
      ),
      /** Returns a list of core network attachments. This call returns one page. Use listAttachmentsPages to read subsequent pages. */
      listAttachments: bindOperation(listAttachmentsOperationDefinition),
      /** Returns a list of core network Connect peers. This call returns one page. Use listConnectPeersPages to read subsequent pages. */
      listConnectPeers: bindOperation(listConnectPeersOperationDefinition),
      /** Returns a list of core network policy versions. This call returns one page. Use listCoreNetworkPolicyVersionsPages to read subsequent pages. */
      listCoreNetworkPolicyVersions: bindOperation(
        listCoreNetworkPolicyVersionsOperationDefinition,
      ),
      /** Lists the prefix list associations for a core network. This call returns one page. Use listCoreNetworkPrefixListAssociationsPages to read subsequent pages. */
      listCoreNetworkPrefixListAssociations: bindOperation(
        listCoreNetworkPrefixListAssociationsOperationDefinition,
      ),
      /** Lists routing information for a core network, including routes and their attributes. This call returns one page. Use listCoreNetworkRoutingInformationPages to read subsequent pages. */
      listCoreNetworkRoutingInformation: bindOperation(
        listCoreNetworkRoutingInformationOperationDefinition,
      ),
      /** Returns a list of owned and shared core networks. This call returns one page. Use listCoreNetworksPages to read subsequent pages. */
      listCoreNetworks: bindOperation(listCoreNetworksOperationDefinition),
      /** Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization. */
      listOrganizationServiceAccessStatus: bindOperation(
        listOrganizationServiceAccessStatusOperation(),
      ),
      /** Lists the peerings for a core network. This call returns one page. Use listPeeringsPages to read subsequent pages. */
      listPeerings: bindOperation(listPeeringsOperationDefinition),
      /** Lists the tags for a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Applies a routing policy label to an attachment for traffic routing decisions. */
      putAttachmentRoutingPolicyLabel: bindOperation(
        putAttachmentRoutingPolicyLabelOperation(),
      ),
      /** Creates a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and the submitted policy. */
      putCoreNetworkPolicy: bindOperation(putCoreNetworkPolicyOperation()),
      /** Creates or updates a resource policy. Success means AWS accepted the request. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Registers a transit gateway in your global network. Not all Regions support transit gateways for global networks. For a list of the supported Regions, see Region Availability in the Amazon Web Services Transit Gateways for Global Networks User Guide. The transit gateway can be in any of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web Services account that owns the global network. You cannot register a transit gateway in more than one global network. */
      registerTransitGateway: bindOperation(registerTransitGatewayOperation()),
      /** Rejects a core network attachment request. */
      rejectAttachment: bindOperation(rejectAttachmentOperation()),
      /** Removes a routing policy label from an attachment. */
      removeAttachmentRoutingPolicyLabel: bindOperation(
        removeAttachmentRoutingPolicyLabelOperation(),
      ),
      /** Restores a previous policy version as a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and restored policy. */
      restoreCoreNetworkPolicyVersion: bindOperation(
        restoreCoreNetworkPolicyVersionOperation(),
      ),
      /** Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. */
      startOrganizationServiceAccessUpdate: bindOperation(
        startOrganizationServiceAccessUpdateOperation(),
      ),
      /** Starts analyzing the routing path between the specified source and destination. For more information, see Route Analyzer. */
      startRouteAnalysis: bindOperation(startRouteAnalysisOperation()),
      /** Tags a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the NAT configuration of a core network attachment. You can enable or disable NAT gateway support, specify whether the core network installs system routes for the NAT CIDR blocks, and replace the NAT rules of the attachment. Specify at least one of NatGatewaySupport, NatSystemRouteSupport, or NatGatewayRules. */
      updateAttachmentNatConfiguration: bindOperation(
        updateAttachmentNatConfigurationOperation(),
      ),
      /** Updates the information for an existing connection. To remove information for any of the parameters, specify an empty string. */
      updateConnection: bindOperation(updateConnectionOperation()),
      /** Updates the description of a core network. */
      updateCoreNetwork: bindOperation(updateCoreNetworkOperation()),
      /** Updates the details for an existing device. To remove information for any of the parameters, specify an empty string. */
      updateDevice: bindOperation(updateDeviceOperation()),
      /** Updates the edge locations associated with an Amazon Web Services Direct Connect gateway attachment. */
      updateDirectConnectGatewayAttachment: bindOperation(
        updateDirectConnectGatewayAttachmentOperation(),
      ),
      /** Updates an existing global network. To remove information for any of the parameters, specify an empty string. */
      updateGlobalNetwork: bindOperation(updateGlobalNetworkOperation()),
      /** Updates the details for an existing link. To remove information for any of the parameters, specify an empty string. */
      updateLink: bindOperation(updateLinkOperation()),
      /** Updates the resource metadata for the specified global network. */
      updateNetworkResourceMetadata: bindOperation(
        updateNetworkResourceMetadataOperation(),
      ),
      /** Updates the information for an existing site. To remove information for any of the parameters, specify an empty string. */
      updateSite: bindOperation(updateSiteOperation()),
      /** Updates a VPC attachment. */
      updateVpcAttachment: bindOperation(updateVpcAttachmentOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGlobalNetworksPages: bindOperationPages(
        describeGlobalNetworksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getConnectPeerAssociationsPages: bindOperationPages(
        getConnectPeerAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getConnectionsPages: bindOperationPages(
        getConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCoreNetworkChangeEventsPages: bindOperationPages(
        getCoreNetworkChangeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCoreNetworkChangeSetPages: bindOperationPages(
        getCoreNetworkChangeSetOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCustomerGatewayAssociationsPages: bindOperationPages(
        getCustomerGatewayAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDevicesPages: bindOperationPages(getDevicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getLinkAssociationsPages: bindOperationPages(
        getLinkAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getLinksPages: bindOperationPages(getLinksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getNetworkResourceCountsPages: bindOperationPages(
        getNetworkResourceCountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getNetworkResourceRelationshipsPages: bindOperationPages(
        getNetworkResourceRelationshipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getNetworkResourcesPages: bindOperationPages(
        getNetworkResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getNetworkRoutesPages: bindOperationPages(
        getNetworkRoutesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getNetworkTelemetryPages: bindOperationPages(
        getNetworkTelemetryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSitesPages: bindOperationPages(getSitesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTransitGatewayConnectPeerAssociationsPages: bindOperationPages(
        getTransitGatewayConnectPeerAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTransitGatewayRegistrationsPages: bindOperationPages(
        getTransitGatewayRegistrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttachmentNatConfigurationsPages: bindOperationPages(
        listAttachmentNatConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttachmentRoutingPolicyAssociationsPages: bindOperationPages(
        listAttachmentRoutingPolicyAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttachmentsPages: bindOperationPages(
        listAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectPeersPages: bindOperationPages(
        listConnectPeersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreNetworkPolicyVersionsPages: bindOperationPages(
        listCoreNetworkPolicyVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreNetworkPrefixListAssociationsPages: bindOperationPages(
        listCoreNetworkPrefixListAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreNetworkRoutingInformationPages: bindOperationPages(
        listCoreNetworkRoutingInformationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreNetworksPages: bindOperationPages(
        listCoreNetworksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPeeringsPages: bindOperationPages(listPeeringsOperationDefinition),
    };
  },
);
