import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AcceptAttachmentRequest,
  AcceptAttachmentResponseContent,
  AccessDeniedException,
  AssociateConnectPeerRequest,
  AssociateConnectPeerResponseContent,
  AssociateContextStoreRequest,
  AssociateContextStoreResponseContent,
  AssociateCustomerGatewayRequest,
  AssociateCustomerGatewayResponseContent,
  AssociateLinkRequest,
  AssociateLinkResponseContent,
  AssociateNetworkScopePrincipalRequest,
  AssociateNetworkScopePrincipalResponseContent,
  AssociateTransitGatewayConnectPeerRequest,
  AssociateTransitGatewayConnectPeerResponseContent,
  ConflictException,
  CoreNetworkPolicyException,
  CreateConnectAttachmentRequest,
  CreateConnectAttachmentResponseContent,
  CreateConnectionRequest,
  CreateConnectionResponseContent,
  CreateConnectPeerRequest,
  CreateConnectPeerResponseContent,
  CreateContextStoreRequest,
  CreateContextStoreResponseContent,
  CreateCoreNetworkPrefixListAssociationRequest,
  CreateCoreNetworkPrefixListAssociationResponseContent,
  CreateCoreNetworkRequest,
  CreateCoreNetworkResponseContent,
  CreateDeviceRequest,
  CreateDeviceResponseContent,
  CreateDirectConnectGatewayAttachmentRequest,
  CreateDirectConnectGatewayAttachmentResponseContent,
  CreateGlobalNetworkRequest,
  CreateGlobalNetworkResponseContent,
  CreateLinkRequest,
  CreateLinkResponseContent,
  CreateNetworkScopeRequest,
  CreateNetworkScopeResponseContent,
  CreateSiteRequest,
  CreateSiteResponseContent,
  CreateSiteToSiteVpnAttachmentRequest,
  CreateSiteToSiteVpnAttachmentResponseContent,
  CreateSseConnectAttachmentRequest,
  CreateSseConnectAttachmentResponseContent,
  CreateSseConnectRequest,
  CreateSseConnectResponseContent,
  CreateSseConnectTransitGatewayAttachmentRequest,
  CreateSseConnectTransitGatewayAttachmentResponseContent,
  CreateTransitGatewayPeeringRequest,
  CreateTransitGatewayPeeringResponseContent,
  CreateTransitGatewayRouteTableAttachmentRequest,
  CreateTransitGatewayRouteTableAttachmentResponseContent,
  CreateVpcAttachmentRequest,
  CreateVpcAttachmentResponseContent,
  DeleteAttachmentRequest,
  DeleteAttachmentResponseContent,
  DeleteConnectionRequest,
  DeleteConnectionResponseContent,
  DeleteConnectPeerRequest,
  DeleteConnectPeerResponseContent,
  DeleteContextStoreRequest,
  DeleteContextStoreResponseContent,
  DeleteCoreNetworkPolicyVersionRequest,
  DeleteCoreNetworkPolicyVersionResponseContent,
  DeleteCoreNetworkPrefixListAssociationRequest,
  DeleteCoreNetworkPrefixListAssociationResponseContent,
  DeleteCoreNetworkRequest,
  DeleteCoreNetworkResponseContent,
  DeleteDeviceRequest,
  DeleteDeviceResponseContent,
  DeleteGlobalNetworkRequest,
  DeleteGlobalNetworkResponseContent,
  DeleteLinkRequest,
  DeleteLinkResponseContent,
  DeleteNetworkScopeRequest,
  DeleteNetworkScopeResponseContent,
  DeletePeeringRequest,
  DeletePeeringResponseContent,
  DeleteResourcePolicyRequest,
  DeleteSiteRequest,
  DeleteSiteResponseContent,
  DeleteSseConnectRequest,
  DeleteSseConnectResponseContent,
  DeleteSseConnectTransitGatewayAttachmentRequest,
  DeleteSseConnectTransitGatewayAttachmentResponseContent,
  DeregisterTransitGatewayRequest,
  DeregisterTransitGatewayResponseContent,
  DescribeGlobalNetworksRequest,
  DescribeGlobalNetworksResponseContent,
  DisassociateConnectPeerRequest,
  DisassociateConnectPeerResponseContent,
  DisassociateContextStoreRequest,
  DisassociateContextStoreResponseContent,
  DisassociateCustomerGatewayRequest,
  DisassociateCustomerGatewayResponseContent,
  DisassociateLinkRequest,
  DisassociateLinkResponseContent,
  DisassociateNetworkScopePrincipalRequest,
  DisassociateNetworkScopePrincipalResponseContent,
  DisassociateTransitGatewayConnectPeerRequest,
  DisassociateTransitGatewayConnectPeerResponseContent,
  DryRunOperation,
  ExecuteCoreNetworkChangeSetRequest,
  GetConnectAttachmentRequest,
  GetConnectAttachmentResponseContent,
  GetConnectionsRequest,
  GetConnectionsResponseContent,
  GetConnectPeerAssociationsRequest,
  GetConnectPeerAssociationsResponseContent,
  GetConnectPeerRequest,
  GetConnectPeerResponseContent,
  GetContextStoreAssociationRequest,
  GetContextStoreAssociationResponseContent,
  GetContextStoreRequest,
  GetContextStoreResponseContent,
  GetContextVersionRequest,
  GetContextVersionResponseContent,
  GetCoreNetworkChangeEventsRequest,
  GetCoreNetworkChangeEventsResponseContent,
  GetCoreNetworkChangeSetRequest,
  GetCoreNetworkChangeSetResponseContent,
  GetCoreNetworkPolicyRequest,
  GetCoreNetworkPolicyResponseContent,
  GetCoreNetworkRequest,
  GetCoreNetworkResponseContent,
  GetCustomerGatewayAssociationsRequest,
  GetCustomerGatewayAssociationsResponseContent,
  GetDevicesRequest,
  GetDevicesResponseContent,
  GetDirectConnectGatewayAttachmentRequest,
  GetDirectConnectGatewayAttachmentResponseContent,
  GetLinkAssociationsRequest,
  GetLinkAssociationsResponseContent,
  GetLinksRequest,
  GetLinksResponseContent,
  GetNetworkResourceCountsRequest,
  GetNetworkResourceCountsResponseContent,
  GetNetworkResourceRelationshipsRequest,
  GetNetworkResourceRelationshipsResponseContent,
  GetNetworkResourcesRequest,
  GetNetworkResourcesResponseContent,
  GetNetworkRoutesRequest,
  GetNetworkRoutesResponseContent,
  GetNetworkScopeRequest,
  GetNetworkScopeResponseContent,
  GetNetworkTelemetryRequest,
  GetNetworkTelemetryResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetRouteAnalysisRequest,
  GetRouteAnalysisResponseContent,
  GetSitesRequest,
  GetSitesResponseContent,
  GetSiteToSiteVpnAttachmentRequest,
  GetSiteToSiteVpnAttachmentResponseContent,
  GetSseConnectAttachmentRequest,
  GetSseConnectAttachmentResponseContent,
  GetSseConnectRequest,
  GetSseConnectResponseContent,
  GetSseConnectRoutesRequest,
  GetSseConnectRoutesResponseContent,
  GetSseConnectTransitGatewayAttachmentRequest,
  GetSseConnectTransitGatewayAttachmentResponseContent,
  GetTransitGatewayConnectPeerAssociationsRequest,
  GetTransitGatewayConnectPeerAssociationsResponseContent,
  GetTransitGatewayPeeringRequest,
  GetTransitGatewayPeeringResponseContent,
  GetTransitGatewayRegistrationsRequest,
  GetTransitGatewayRegistrationsResponseContent,
  GetTransitGatewayRouteTableAttachmentRequest,
  GetTransitGatewayRouteTableAttachmentResponseContent,
  GetVpcAttachmentRequest,
  GetVpcAttachmentResponseContent,
  InternalServerException,
  ListAttachmentNatConfigurationsRequest,
  ListAttachmentNatConfigurationsResponseContent,
  ListAttachmentRoutingPolicyAssociationsRequest,
  ListAttachmentRoutingPolicyAssociationsResponseContent,
  ListAttachmentsRequest,
  ListAttachmentsResponseContent,
  ListConnectPeersRequest,
  ListConnectPeersResponseContent,
  ListContextChangesRequest,
  ListContextChangesResponseContent,
  ListContextStoreAssociationsRequest,
  ListContextStoreAssociationsResponseContent,
  ListContextStoresRequest,
  ListContextStoresResponseContent,
  ListContextsRequest,
  ListContextsResponseContent,
  ListCoreNetworkDryRunRoutesRequest,
  ListCoreNetworkDryRunRoutesResponseContent,
  ListCoreNetworkPolicyVersionsRequest,
  ListCoreNetworkPolicyVersionsResponseContent,
  ListCoreNetworkPrefixListAssociationsRequest,
  ListCoreNetworkPrefixListAssociationsResponseContent,
  ListCoreNetworkRoutingInformationRequest,
  ListCoreNetworkRoutingInformationResponseContent,
  ListCoreNetworksRequest,
  ListCoreNetworksResponseContent,
  ListNetworkScopePrincipalsRequest,
  ListNetworkScopePrincipalsResponseContent,
  ListNetworkScopesRequest,
  ListNetworkScopesResponseContent,
  ListOrganizationServiceAccessStatusRequest,
  ListOrganizationServiceAccessStatusResponseContent,
  ListPeeringsRequest,
  ListPeeringsResponseContent,
  ListSSERegionsRequest,
  ListSSERegionsResponseContent,
  ListSseConnectsRequest,
  ListSseConnectsResponseContent,
  ListSseConnectTransitGatewayAttachmentsRequest,
  ListSseConnectTransitGatewayAttachmentsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutAttachmentRoutingPolicyLabelRequest,
  PutAttachmentRoutingPolicyLabelResponseContent,
  PutCoreNetworkPolicyRequest,
  PutCoreNetworkPolicyResponseContent,
  PutResourcePolicyRequest,
  RegisterTransitGatewayRequest,
  RegisterTransitGatewayResponseContent,
  RejectAttachmentRequest,
  RejectAttachmentResponseContent,
  RemoveAttachmentRoutingPolicyLabelRequest,
  RemoveAttachmentRoutingPolicyLabelResponseContent,
  ResourceNotFoundException,
  RestoreCoreNetworkPolicyVersionRequest,
  RestoreCoreNetworkPolicyVersionResponseContent,
  ServiceQuotaExceededException,
  StartCoreNetworkPolicyDryRunRequest,
  StartCoreNetworkPolicyDryRunResponseContent,
  StartOrganizationServiceAccessUpdateRequest,
  StartOrganizationServiceAccessUpdateResponseContent,
  StartRouteAnalysisRequest,
  StartRouteAnalysisResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAttachmentNatConfigurationRequest,
  UpdateAttachmentNatConfigurationResponseContent,
  UpdateConnectionRequest,
  UpdateConnectionResponseContent,
  UpdateContextStoreRequest,
  UpdateContextStoreResponseContent,
  UpdateCoreNetworkRequest,
  UpdateCoreNetworkResponseContent,
  UpdateDeviceRequest,
  UpdateDeviceResponseContent,
  UpdateDirectConnectGatewayAttachmentRequest,
  UpdateDirectConnectGatewayAttachmentResponseContent,
  UpdateGlobalNetworkRequest,
  UpdateGlobalNetworkResponseContent,
  UpdateLinkRequest,
  UpdateLinkResponseContent,
  UpdateNetworkResourceMetadataRequest,
  UpdateNetworkResourceMetadataResponseContent,
  UpdateNetworkScopeRequest,
  UpdateNetworkScopeResponseContent,
  UpdateSiteRequest,
  UpdateSiteResponseContent,
  UpdateSseConnectRequest,
  UpdateSseConnectResponseContent,
  UpdateVpcAttachmentRequest,
  UpdateVpcAttachmentResponseContent,
  ValidationException,
} from "./schemas.js";

export const networkManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.networkmanager#NetworkManager",
  version: "2019-07-05",
  protocol: "restJson1",
  signingName: "networkmanager",
  routes: [
    {
      operations: [
        "AcceptAttachment",
        "AssociateConnectPeer",
        "AssociateContextStore",
        "AssociateCustomerGateway",
        "AssociateLink",
        "AssociateTransitGatewayConnectPeer",
        "CreateConnectAttachment",
        "CreateConnection",
        "CreateConnectPeer",
        "CreateContextStore",
        "CreateCoreNetwork",
        "CreateCoreNetworkPrefixListAssociation",
        "CreateDevice",
        "CreateDirectConnectGatewayAttachment",
        "CreateGlobalNetwork",
        "CreateLink",
        "CreateSite",
        "CreateSiteToSiteVpnAttachment",
        "CreateSseConnect",
        "CreateSseConnectAttachment",
        "CreateSseConnectTransitGatewayAttachment",
        "CreateTransitGatewayPeering",
        "CreateTransitGatewayRouteTableAttachment",
        "CreateVpcAttachment",
        "DeleteAttachment",
        "DeleteConnection",
        "DeleteConnectPeer",
        "DeleteContextStore",
        "DeleteCoreNetwork",
        "DeleteCoreNetworkPolicyVersion",
        "DeleteCoreNetworkPrefixListAssociation",
        "DeleteDevice",
        "DeleteGlobalNetwork",
        "DeleteLink",
        "DeletePeering",
        "DeleteResourcePolicy",
        "DeleteSite",
        "DeleteSseConnect",
        "DeleteSseConnectTransitGatewayAttachment",
        "DeregisterTransitGateway",
        "DescribeGlobalNetworks",
        "DisassociateConnectPeer",
        "DisassociateContextStore",
        "DisassociateCustomerGateway",
        "DisassociateLink",
        "DisassociateTransitGatewayConnectPeer",
        "ExecuteCoreNetworkChangeSet",
        "GetConnectAttachment",
        "GetConnections",
        "GetConnectPeer",
        "GetConnectPeerAssociations",
        "GetContextStore",
        "GetContextStoreAssociation",
        "GetContextVersion",
        "GetCoreNetwork",
        "GetCoreNetworkChangeEvents",
        "GetCoreNetworkChangeSet",
        "GetCoreNetworkPolicy",
        "GetCustomerGatewayAssociations",
        "GetDevices",
        "GetDirectConnectGatewayAttachment",
        "GetLinkAssociations",
        "GetLinks",
        "GetNetworkResourceCounts",
        "GetNetworkResourceRelationships",
        "GetNetworkResources",
        "GetNetworkRoutes",
        "GetNetworkTelemetry",
        "GetResourcePolicy",
        "GetRouteAnalysis",
        "GetSites",
        "GetSiteToSiteVpnAttachment",
        "GetSseConnect",
        "GetSseConnectAttachment",
        "GetSseConnectRoutes",
        "GetSseConnectTransitGatewayAttachment",
        "GetTransitGatewayConnectPeerAssociations",
        "GetTransitGatewayPeering",
        "GetTransitGatewayRegistrations",
        "GetTransitGatewayRouteTableAttachment",
        "GetVpcAttachment",
        "ListAttachmentNatConfigurations",
        "ListAttachmentRoutingPolicyAssociations",
        "ListAttachments",
        "ListConnectPeers",
        "ListContextChanges",
        "ListContexts",
        "ListContextStoreAssociations",
        "ListContextStores",
        "ListCoreNetworkDryRunRoutes",
        "ListCoreNetworkPolicyVersions",
        "ListCoreNetworkPrefixListAssociations",
        "ListCoreNetworkRoutingInformation",
        "ListCoreNetworks",
        "ListOrganizationServiceAccessStatus",
        "ListPeerings",
        "ListSseConnects",
        "ListSseConnectTransitGatewayAttachments",
        "ListSSERegions",
        "PutAttachmentRoutingPolicyLabel",
        "PutCoreNetworkPolicy",
        "PutResourcePolicy",
        "RegisterTransitGateway",
        "RejectAttachment",
        "RemoveAttachmentRoutingPolicyLabel",
        "RestoreCoreNetworkPolicyVersion",
        "StartCoreNetworkPolicyDryRun",
        "StartOrganizationServiceAccessUpdate",
        "StartRouteAnalysis",
        "UpdateAttachmentNatConfiguration",
        "UpdateConnection",
        "UpdateContextStore",
        "UpdateCoreNetwork",
        "UpdateDevice",
        "UpdateDirectConnectGatewayAttachment",
        "UpdateGlobalNetwork",
        "UpdateLink",
        "UpdateNetworkResourceMetadata",
        "UpdateSite",
        "UpdateSseConnect",
        "UpdateVpcAttachment",
        "ListTagsForResource",
        "TagResource",
        "UntagResource",
      ],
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
    },
    {
      operations: [
        "AssociateNetworkScopePrincipal",
        "CreateNetworkScope",
        "DeleteNetworkScope",
        "DisassociateNetworkScopePrincipal",
        "GetNetworkScope",
        "ListNetworkScopePrincipals",
        "ListNetworkScopes",
        "UpdateNetworkScope",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://networkmanager.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://networkmanager.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://networkmanager.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://networkmanager.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://networkmanager.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://networkmanager.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://networkmanager-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://networkmanager-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://networkmanager-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://networkmanager-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://networkmanager-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://networkmanager-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://networkmanager.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://networkmanager.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://networkmanager.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://networkmanager.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://networkmanager.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://networkmanager.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://networkmanager-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://networkmanager-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://networkmanager-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://networkmanager-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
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
    },
  ],
};

const networkManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const networkManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const networkManagerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const networkManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const networkManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const networkManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const networkManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const networkManagerErrorCoreNetworkPolicyException = {
  name: "CoreNetworkPolicyException",
  retryable: null,
  schema: CoreNetworkPolicyException,
};

const networkManagerErrorDryRunOperation = {
  name: "DryRunOperation",
  retryable: null,
  schema: DryRunOperation,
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
      params: AcceptAttachmentRequest.mapFields(pick(["AttachmentId"])),
    },
    input: AcceptAttachmentRequest,
    output: AcceptAttachmentResponseContent,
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
      params: AssociateConnectPeerRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: AssociateConnectPeerRequest.mapFields(
        pick(["DeviceId", "ConnectPeerId", "LinkId"]),
      ),
    },
    input: AssociateConnectPeerRequest,
    output: AssociateConnectPeerResponseContent,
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

const associateContextStoreOperation = () =>
  ({
    name: "AssociateContextStore",
    method: "POST",
    path: "/context-stores/:ContextStoreId/associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateContextStoreRequest.mapFields(pick(["ContextStoreId"])),
      payload: AssociateContextStoreRequest.mapFields(
        pick(["TransitGatewayArn"]),
      ),
    },
    input: AssociateContextStoreRequest,
    output: AssociateContextStoreResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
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
      params: AssociateCustomerGatewayRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      payload: AssociateCustomerGatewayRequest.mapFields(
        pick(["DeviceId", "CustomerGatewayArn", "LinkId"]),
      ),
    },
    input: AssociateCustomerGatewayRequest,
    output: AssociateCustomerGatewayResponseContent,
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
      params: AssociateLinkRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: AssociateLinkRequest.mapFields(pick(["DeviceId", "LinkId"])),
    },
    input: AssociateLinkRequest,
    output: AssociateLinkResponseContent,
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

const associateNetworkScopePrincipalOperation = () =>
  ({
    name: "AssociateNetworkScopePrincipal",
    method: "POST",
    path: "/network-scopes/:NetworkScopeId/principals",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateNetworkScopePrincipalRequest.mapFields(
        pick(["NetworkScopeId"]),
      ),
      payload: AssociateNetworkScopePrincipalRequest.mapFields(
        pick(["Principal"]),
      ),
    },
    input: AssociateNetworkScopePrincipalRequest,
    output: AssociateNetworkScopePrincipalResponseContent,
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
      params: AssociateTransitGatewayConnectPeerRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      payload: AssociateTransitGatewayConnectPeerRequest.mapFields(
        pick(["DeviceId", "TransitGatewayConnectPeerArn", "LinkId"]),
      ),
    },
    input: AssociateTransitGatewayConnectPeerRequest,
    output: AssociateTransitGatewayConnectPeerResponseContent,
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
      payload: CreateConnectAttachmentRequest.mapFields(
        pick([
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
    input: CreateConnectAttachmentRequest,
    output: CreateConnectAttachmentResponseContent,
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
      payload: CreateConnectPeerRequest.mapFields(
        pick([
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
    input: CreateConnectPeerRequest,
    output: CreateConnectPeerResponseContent,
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
      params: CreateConnectionRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: CreateConnectionRequest.mapFields(
        pick([
          "ConnectedDeviceId",
          "ConnectedLinkId",
          "Description",
          "DeviceId",
          "LinkId",
          "Tags",
        ]),
      ),
    },
    input: CreateConnectionRequest,
    output: CreateConnectionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createContextStoreOperation = () =>
  ({
    name: "CreateContextStore",
    method: "POST",
    path: "/global-networks/:GlobalNetworkId/context-stores",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContextStoreRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: CreateContextStoreRequest.mapFields(
        pick(["Description", "ClientToken", "Tags"]),
      ),
    },
    input: CreateContextStoreRequest,
    output: CreateContextStoreResponseContent,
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
      payload: CreateCoreNetworkRequest.mapFields(
        pick([
          "GlobalNetworkId",
          "Description",
          "PolicyDocument",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateCoreNetworkRequest,
    output: CreateCoreNetworkResponseContent,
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
      payload: CreateCoreNetworkPrefixListAssociationRequest.mapFields(
        pick([
          "CoreNetworkId",
          "PrefixListArn",
          "PrefixListAlias",
          "ClientToken",
        ]),
      ),
    },
    input: CreateCoreNetworkPrefixListAssociationRequest,
    output: CreateCoreNetworkPrefixListAssociationResponseContent,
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
      params: CreateDeviceRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: CreateDeviceRequest.mapFields(
        pick([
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
    input: CreateDeviceRequest,
    output: CreateDeviceResponseContent,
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
      payload: CreateDirectConnectGatewayAttachmentRequest.mapFields(
        pick([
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
    input: CreateDirectConnectGatewayAttachmentRequest,
    output: CreateDirectConnectGatewayAttachmentResponseContent,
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
      payload: CreateGlobalNetworkRequest.mapFields(
        pick(["Description", "Tags"]),
      ),
    },
    input: CreateGlobalNetworkRequest,
    output: CreateGlobalNetworkResponseContent,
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
      params: CreateLinkRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: CreateLinkRequest.mapFields(
        pick([
          "Type",
          "SiteId",
          "Description",
          "Bandwidth",
          "Tags",
          "Provider",
        ]),
      ),
    },
    input: CreateLinkRequest,
    output: CreateLinkResponseContent,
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

const createNetworkScopeOperation = () =>
  ({
    name: "CreateNetworkScope",
    method: "POST",
    path: "/network-scopes",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateNetworkScopeRequest.mapFields(
        pick([
          "AccessMode",
          "ClientToken",
          "NetworkScopeRegions",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateNetworkScopeRequest,
    output: CreateNetworkScopeResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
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
      params: CreateSiteRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: CreateSiteRequest.mapFields(
        pick(["Description", "Tags", "Location"]),
      ),
    },
    input: CreateSiteRequest,
    output: CreateSiteResponseContent,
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
      payload: CreateSiteToSiteVpnAttachmentRequest.mapFields(
        pick([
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
    input: CreateSiteToSiteVpnAttachmentRequest,
    output: CreateSiteToSiteVpnAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createSseConnectOperation = () =>
  ({
    name: "CreateSseConnect",
    method: "POST",
    path: "/sse-connects",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSseConnectRequest.mapFields(
        pick([
          "SseLicenseModel",
          "Description",
          "SseRegions",
          "DryRun",
          "ClientToken",
          "SseVendor",
          "Tags",
        ]),
      ),
    },
    input: CreateSseConnectRequest,
    output: CreateSseConnectResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorDryRunOperation,
      networkManagerErrorInternalServerException,
      networkManagerErrorServiceQuotaExceededException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createSseConnectAttachmentOperation = () =>
  ({
    name: "CreateSseConnectAttachment",
    method: "POST",
    path: "/sse-connect-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSseConnectAttachmentRequest.mapFields(
        pick(["SseConnectArn", "CoreNetworkId", "ClientToken", "Tags"]),
      ),
    },
    input: CreateSseConnectAttachmentRequest,
    output: CreateSseConnectAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const createSseConnectTransitGatewayAttachmentOperation = () =>
  ({
    name: "CreateSseConnectTransitGatewayAttachment",
    method: "POST",
    path: "/sse-connect-tgw-attachments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSseConnectTransitGatewayAttachmentRequest.mapFields(
        pick([
          "DryRun",
          "TransitGatewayArn",
          "SseConnectId",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateSseConnectTransitGatewayAttachmentRequest,
    output: CreateSseConnectTransitGatewayAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorDryRunOperation,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorServiceQuotaExceededException,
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
      payload: CreateTransitGatewayPeeringRequest.mapFields(
        pick(["CoreNetworkId", "TransitGatewayArn", "ClientToken", "Tags"]),
      ),
    },
    input: CreateTransitGatewayPeeringRequest,
    output: CreateTransitGatewayPeeringResponseContent,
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
      payload: CreateTransitGatewayRouteTableAttachmentRequest.mapFields(
        pick([
          "TransitGatewayRouteTableArn",
          "PeeringId",
          "RoutingPolicyLabel",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateTransitGatewayRouteTableAttachmentRequest,
    output: CreateTransitGatewayRouteTableAttachmentResponseContent,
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
      payload: CreateVpcAttachmentRequest.mapFields(
        pick([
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
    input: CreateVpcAttachmentRequest,
    output: CreateVpcAttachmentResponseContent,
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
      params: DeleteAttachmentRequest.mapFields(pick(["AttachmentId"])),
    },
    input: DeleteAttachmentRequest,
    output: DeleteAttachmentResponseContent,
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
      params: DeleteConnectPeerRequest.mapFields(pick(["ConnectPeerId"])),
    },
    input: DeleteConnectPeerRequest,
    output: DeleteConnectPeerResponseContent,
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
      params: DeleteConnectionRequest.mapFields(
        pick(["ConnectionId", "GlobalNetworkId"]),
      ),
    },
    input: DeleteConnectionRequest,
    output: DeleteConnectionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteContextStoreOperation = () =>
  ({
    name: "DeleteContextStore",
    method: "DELETE",
    path: "/context-stores/:ContextStoreId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContextStoreRequest.mapFields(pick(["ContextStoreId"])),
    },
    input: DeleteContextStoreRequest,
    output: DeleteContextStoreResponseContent,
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
      params: DeleteCoreNetworkRequest.mapFields(pick(["CoreNetworkId"])),
    },
    input: DeleteCoreNetworkRequest,
    output: DeleteCoreNetworkResponseContent,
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
      params: DeleteCoreNetworkPolicyVersionRequest.mapFields(
        pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
    },
    input: DeleteCoreNetworkPolicyVersionRequest,
    output: DeleteCoreNetworkPolicyVersionResponseContent,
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
      params: DeleteCoreNetworkPrefixListAssociationRequest.mapFields(
        pick(["CoreNetworkId", "PrefixListArn"]),
      ),
    },
    input: DeleteCoreNetworkPrefixListAssociationRequest,
    output: DeleteCoreNetworkPrefixListAssociationResponseContent,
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
      params: DeleteDeviceRequest.mapFields(
        pick(["GlobalNetworkId", "DeviceId"]),
      ),
    },
    input: DeleteDeviceRequest,
    output: DeleteDeviceResponseContent,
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
      params: DeleteGlobalNetworkRequest.mapFields(pick(["GlobalNetworkId"])),
    },
    input: DeleteGlobalNetworkRequest,
    output: DeleteGlobalNetworkResponseContent,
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
      params: DeleteLinkRequest.mapFields(pick(["GlobalNetworkId", "LinkId"])),
    },
    input: DeleteLinkRequest,
    output: DeleteLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteNetworkScopeOperation = () =>
  ({
    name: "DeleteNetworkScope",
    method: "DELETE",
    path: "/network-scopes/:NetworkScopeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNetworkScopeRequest.mapFields(pick(["NetworkScopeId"])),
    },
    input: DeleteNetworkScopeRequest,
    output: DeleteNetworkScopeResponseContent,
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
      params: DeletePeeringRequest.mapFields(pick(["PeeringId"])),
    },
    input: DeletePeeringRequest,
    output: DeletePeeringResponseContent,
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
      params: DeleteResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
    },
    input: DeleteResourcePolicyRequest,
    output: Empty(200),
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
      params: DeleteSiteRequest.mapFields(pick(["SiteId", "GlobalNetworkId"])),
    },
    input: DeleteSiteRequest,
    output: DeleteSiteResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteSseConnectOperation = () =>
  ({
    name: "DeleteSseConnect",
    method: "DELETE",
    path: "/sse-connects/:SseConnectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSseConnectRequest.mapFields(pick(["SseConnectId"])),
      query: DeleteSseConnectRequest.mapFields(pick(["DryRun"])).pipe(
        encodeKeys({
          DryRun: "dryRun",
        }),
      ),
    },
    input: DeleteSseConnectRequest,
    output: DeleteSseConnectResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorDryRunOperation,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const deleteSseConnectTransitGatewayAttachmentOperation = () =>
  ({
    name: "DeleteSseConnectTransitGatewayAttachment",
    method: "DELETE",
    path: "/sse-connect-tgw-attachments/:SseConnectTransitGatewayAttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSseConnectTransitGatewayAttachmentRequest.mapFields(
        pick(["SseConnectTransitGatewayAttachmentId"]),
      ),
      query: DeleteSseConnectTransitGatewayAttachmentRequest.mapFields(
        pick(["DryRun"]),
      ).pipe(
        encodeKeys({
          DryRun: "dryRun",
        }),
      ),
    },
    input: DeleteSseConnectTransitGatewayAttachmentRequest,
    output: DeleteSseConnectTransitGatewayAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorDryRunOperation,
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
      params: DeregisterTransitGatewayRequest.mapFields(
        pick(["GlobalNetworkId", "TransitGatewayArn"]),
      ),
    },
    input: DeregisterTransitGatewayRequest,
    output: DeregisterTransitGatewayResponseContent,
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
      query: DescribeGlobalNetworksRequest.mapFields(
        pick(["NextToken", "MaxResults", "GlobalNetworkIds"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          GlobalNetworkIds: "globalNetworkIds",
        }),
      ),
    },
    input: DescribeGlobalNetworksRequest,
    output: DescribeGlobalNetworksResponseContent,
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
      params: DisassociateConnectPeerRequest.mapFields(
        pick(["GlobalNetworkId", "ConnectPeerId"]),
      ),
    },
    input: DisassociateConnectPeerRequest,
    output: DisassociateConnectPeerResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const disassociateContextStoreOperation = () =>
  ({
    name: "DisassociateContextStore",
    method: "DELETE",
    path: "/context-stores/:ContextStoreId/associations/:TransitGatewayArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateContextStoreRequest.mapFields(
        pick(["TransitGatewayArn", "ContextStoreId"]),
      ),
    },
    input: DisassociateContextStoreRequest,
    output: DisassociateContextStoreResponseContent,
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
      params: DisassociateCustomerGatewayRequest.mapFields(
        pick(["GlobalNetworkId", "CustomerGatewayArn"]),
      ),
    },
    input: DisassociateCustomerGatewayRequest,
    output: DisassociateCustomerGatewayResponseContent,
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
      params: DisassociateLinkRequest.mapFields(pick(["GlobalNetworkId"])),
      query: DisassociateLinkRequest.mapFields(
        pick(["DeviceId", "LinkId"]),
      ).pipe(
        encodeKeys({
          DeviceId: "deviceId",
          LinkId: "linkId",
        }),
      ),
    },
    input: DisassociateLinkRequest,
    output: DisassociateLinkResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const disassociateNetworkScopePrincipalOperation = () =>
  ({
    name: "DisassociateNetworkScopePrincipal",
    method: "DELETE",
    path: "/network-scopes/:NetworkScopeId/principals/:Principal",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateNetworkScopePrincipalRequest.mapFields(
        pick(["NetworkScopeId", "Principal"]),
      ),
    },
    input: DisassociateNetworkScopePrincipalRequest,
    output: DisassociateNetworkScopePrincipalResponseContent,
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
      params: DisassociateTransitGatewayConnectPeerRequest.mapFields(
        pick(["GlobalNetworkId", "TransitGatewayConnectPeerArn"]),
      ),
    },
    input: DisassociateTransitGatewayConnectPeerRequest,
    output: DisassociateTransitGatewayConnectPeerResponseContent,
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
      params: ExecuteCoreNetworkChangeSetRequest.mapFields(
        pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
    },
    input: ExecuteCoreNetworkChangeSetRequest,
    output: Empty(200),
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
      params: GetConnectAttachmentRequest.mapFields(pick(["AttachmentId"])),
    },
    input: GetConnectAttachmentRequest,
    output: GetConnectAttachmentResponseContent,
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
      params: GetConnectPeerRequest.mapFields(pick(["ConnectPeerId"])),
    },
    input: GetConnectPeerRequest,
    output: GetConnectPeerResponseContent,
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
      params: GetConnectPeerAssociationsRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      query: GetConnectPeerAssociationsRequest.mapFields(
        pick(["ConnectPeerIds", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          ConnectPeerIds: "connectPeerIds",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetConnectPeerAssociationsRequest,
    output: GetConnectPeerAssociationsResponseContent,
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
      params: GetConnectionsRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetConnectionsRequest.mapFields(
        pick(["NextToken", "DeviceId", "MaxResults", "ConnectionIds"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          DeviceId: "deviceId",
          MaxResults: "maxResults",
          ConnectionIds: "connectionIds",
        }),
      ),
    },
    input: GetConnectionsRequest,
    output: GetConnectionsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getContextStoreOperation = () =>
  ({
    name: "GetContextStore",
    method: "GET",
    path: "/context-stores/:ContextStoreId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetContextStoreRequest.mapFields(pick(["ContextStoreId"])),
    },
    input: GetContextStoreRequest,
    output: GetContextStoreResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getContextStoreAssociationOperation = () =>
  ({
    name: "GetContextStoreAssociation",
    method: "GET",
    path: "/context-stores/:ContextStoreId/associations/:TransitGatewayArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetContextStoreAssociationRequest.mapFields(
        pick(["TransitGatewayArn", "ContextStoreId"]),
      ),
    },
    input: GetContextStoreAssociationRequest,
    output: GetContextStoreAssociationResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getContextVersionOperation = () =>
  ({
    name: "GetContextVersion",
    method: "GET",
    path: "/context-stores/:ContextStoreId/context-version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetContextVersionRequest.mapFields(pick(["ContextStoreId"])),
    },
    input: GetContextVersionRequest,
    output: GetContextVersionResponseContent,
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
      params: GetCoreNetworkRequest.mapFields(pick(["CoreNetworkId"])),
    },
    input: GetCoreNetworkRequest,
    output: GetCoreNetworkResponseContent,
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
      params: GetCoreNetworkChangeEventsRequest.mapFields(
        pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
      query: GetCoreNetworkChangeEventsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetCoreNetworkChangeEventsRequest,
    output: GetCoreNetworkChangeEventsResponseContent,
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
      params: GetCoreNetworkChangeSetRequest.mapFields(
        pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
      query: GetCoreNetworkChangeSetRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetCoreNetworkChangeSetRequest,
    output: GetCoreNetworkChangeSetResponseContent,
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
      params: GetCoreNetworkPolicyRequest.mapFields(pick(["CoreNetworkId"])),
      query: GetCoreNetworkPolicyRequest.mapFields(
        pick(["Alias", "PolicyVersionId"]),
      ).pipe(
        encodeKeys({
          Alias: "alias",
          PolicyVersionId: "policyVersionId",
        }),
      ),
    },
    input: GetCoreNetworkPolicyRequest,
    output: GetCoreNetworkPolicyResponseContent,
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
      params: GetCustomerGatewayAssociationsRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      query: GetCustomerGatewayAssociationsRequest.mapFields(
        pick(["CustomerGatewayArns", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          CustomerGatewayArns: "customerGatewayArns",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetCustomerGatewayAssociationsRequest,
    output: GetCustomerGatewayAssociationsResponseContent,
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
      params: GetDevicesRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetDevicesRequest.mapFields(
        pick(["DeviceIds", "SiteId", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          DeviceIds: "deviceIds",
          SiteId: "siteId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetDevicesRequest,
    output: GetDevicesResponseContent,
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
      params: GetDirectConnectGatewayAttachmentRequest.mapFields(
        pick(["AttachmentId"]),
      ),
    },
    input: GetDirectConnectGatewayAttachmentRequest,
    output: GetDirectConnectGatewayAttachmentResponseContent,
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
      params: GetLinkAssociationsRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetLinkAssociationsRequest.mapFields(
        pick(["NextToken", "DeviceId", "MaxResults", "LinkId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          DeviceId: "deviceId",
          MaxResults: "maxResults",
          LinkId: "linkId",
        }),
      ),
    },
    input: GetLinkAssociationsRequest,
    output: GetLinkAssociationsResponseContent,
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
      params: GetLinksRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetLinksRequest.mapFields(
        pick([
          "SiteId",
          "Type",
          "NextToken",
          "MaxResults",
          "LinkIds",
          "Provider",
        ]),
      ).pipe(
        encodeKeys({
          SiteId: "siteId",
          Type: "type",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          LinkIds: "linkIds",
          Provider: "provider",
        }),
      ),
    },
    input: GetLinksRequest,
    output: GetLinksResponseContent,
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
      params: GetNetworkResourceCountsRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      query: GetNetworkResourceCountsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: GetNetworkResourceCountsRequest,
    output: GetNetworkResourceCountsResponseContent,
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
      params: GetNetworkResourceRelationshipsRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      query: GetNetworkResourceRelationshipsRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: GetNetworkResourceRelationshipsRequest,
    output: GetNetworkResourceRelationshipsResponseContent,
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
      params: GetNetworkResourcesRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetNetworkResourcesRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: GetNetworkResourcesRequest,
    output: GetNetworkResourcesResponseContent,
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
      params: GetNetworkRoutesRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: GetNetworkRoutesRequest.mapFields(
        pick([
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
    input: GetNetworkRoutesRequest,
    output: GetNetworkRoutesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getNetworkScopeOperation = () =>
  ({
    name: "GetNetworkScope",
    method: "GET",
    path: "/network-scopes/:NetworkScopeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetNetworkScopeRequest.mapFields(pick(["NetworkScopeId"])),
    },
    input: GetNetworkScopeRequest,
    output: GetNetworkScopeResponseContent,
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
      params: GetNetworkTelemetryRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetNetworkTelemetryRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: GetNetworkTelemetryRequest,
    output: GetNetworkTelemetryResponseContent,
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
      params: GetResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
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
      params: GetRouteAnalysisRequest.mapFields(
        pick(["GlobalNetworkId", "RouteAnalysisId"]),
      ),
    },
    input: GetRouteAnalysisRequest,
    output: GetRouteAnalysisResponseContent,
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
      params: GetSiteToSiteVpnAttachmentRequest.mapFields(
        pick(["AttachmentId"]),
      ),
    },
    input: GetSiteToSiteVpnAttachmentRequest,
    output: GetSiteToSiteVpnAttachmentResponseContent,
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
      params: GetSitesRequest.mapFields(pick(["GlobalNetworkId"])),
      query: GetSitesRequest.mapFields(
        pick(["SiteIds", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          SiteIds: "siteIds",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetSitesRequest,
    output: GetSitesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getSseConnectOperation = () =>
  ({
    name: "GetSseConnect",
    method: "GET",
    path: "/sse-connects/:SseConnectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSseConnectRequest.mapFields(pick(["SseConnectId"])),
    },
    input: GetSseConnectRequest,
    output: GetSseConnectResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getSseConnectAttachmentOperation = () =>
  ({
    name: "GetSseConnectAttachment",
    method: "GET",
    path: "/sse-connect-attachments/:AttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSseConnectAttachmentRequest.mapFields(pick(["AttachmentId"])),
    },
    input: GetSseConnectAttachmentRequest,
    output: GetSseConnectAttachmentResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getSseConnectRoutesOperation = () =>
  ({
    name: "GetSseConnectRoutes",
    method: "POST",
    path: "/sse-connects/:SseConnectId/routes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSseConnectRoutesRequest.mapFields(pick(["SseConnectId"])),
      payload: GetSseConnectRoutesRequest.mapFields(
        pick([
          "ExactCidrMatches",
          "NextToken",
          "RegionName",
          "MaxResults",
          "DestinationFilters",
        ]),
      ),
    },
    input: GetSseConnectRoutesRequest,
    output: GetSseConnectRoutesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const getSseConnectTransitGatewayAttachmentOperation = () =>
  ({
    name: "GetSseConnectTransitGatewayAttachment",
    method: "GET",
    path: "/sse-connect-tgw-attachments/:SseConnectTransitGatewayAttachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSseConnectTransitGatewayAttachmentRequest.mapFields(
        pick(["SseConnectTransitGatewayAttachmentId"]),
      ),
    },
    input: GetSseConnectTransitGatewayAttachmentRequest,
    output: GetSseConnectTransitGatewayAttachmentResponseContent,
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
      params: GetTransitGatewayConnectPeerAssociationsRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      query: GetTransitGatewayConnectPeerAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "TransitGatewayConnectPeerArns"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TransitGatewayConnectPeerArns: "transitGatewayConnectPeerArns",
        }),
      ),
    },
    input: GetTransitGatewayConnectPeerAssociationsRequest,
    output: GetTransitGatewayConnectPeerAssociationsResponseContent,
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
      params: GetTransitGatewayPeeringRequest.mapFields(pick(["PeeringId"])),
    },
    input: GetTransitGatewayPeeringRequest,
    output: GetTransitGatewayPeeringResponseContent,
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
      params: GetTransitGatewayRegistrationsRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      query: GetTransitGatewayRegistrationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "TransitGatewayArns"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TransitGatewayArns: "transitGatewayArns",
        }),
      ),
    },
    input: GetTransitGatewayRegistrationsRequest,
    output: GetTransitGatewayRegistrationsResponseContent,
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
      params: GetTransitGatewayRouteTableAttachmentRequest.mapFields(
        pick(["AttachmentId"]),
      ),
    },
    input: GetTransitGatewayRouteTableAttachmentRequest,
    output: GetTransitGatewayRouteTableAttachmentResponseContent,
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
      params: GetVpcAttachmentRequest.mapFields(pick(["AttachmentId"])),
    },
    input: GetVpcAttachmentRequest,
    output: GetVpcAttachmentResponseContent,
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
      payload: ListAttachmentNatConfigurationsRequest.mapFields(
        pick([
          "CoreNetworkId",
          "Filters",
          "NextToken",
          "MaxResults",
          "AttachmentId",
        ]),
      ),
    },
    input: ListAttachmentNatConfigurationsRequest,
    output: ListAttachmentNatConfigurationsResponseContent,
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
      params: ListAttachmentRoutingPolicyAssociationsRequest.mapFields(
        pick(["CoreNetworkId"]),
      ),
      query: ListAttachmentRoutingPolicyAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "AttachmentId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          AttachmentId: "attachmentId",
        }),
      ),
    },
    input: ListAttachmentRoutingPolicyAssociationsRequest,
    output: ListAttachmentRoutingPolicyAssociationsResponseContent,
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
      query: ListAttachmentsRequest.mapFields(
        pick([
          "CoreNetworkId",
          "AttachmentType",
          "NextToken",
          "State",
          "MaxResults",
          "EdgeLocation",
        ]),
      ).pipe(
        encodeKeys({
          CoreNetworkId: "coreNetworkId",
          AttachmentType: "attachmentType",
          NextToken: "nextToken",
          State: "state",
          MaxResults: "maxResults",
          EdgeLocation: "edgeLocation",
        }),
      ),
    },
    input: ListAttachmentsRequest,
    output: ListAttachmentsResponseContent,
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
      query: ListConnectPeersRequest.mapFields(
        pick([
          "ConnectAttachmentId",
          "CoreNetworkId",
          "NextToken",
          "MaxResults",
        ]),
      ).pipe(
        encodeKeys({
          ConnectAttachmentId: "connectAttachmentId",
          CoreNetworkId: "coreNetworkId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListConnectPeersRequest,
    output: ListConnectPeersResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listContextChangesOperation = () =>
  ({
    name: "ListContextChanges",
    method: "GET",
    path: "/context-stores/:ContextStoreId/context-changes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContextChangesRequest.mapFields(pick(["ContextStoreId"])),
      query: ListContextChangesRequest.mapFields(
        pick(["NextToken", "MaxResults", "FromVersionId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          FromVersionId: "fromVersionId",
        }),
      ),
    },
    input: ListContextChangesRequest,
    output: ListContextChangesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listContextStoreAssociationsOperation = () =>
  ({
    name: "ListContextStoreAssociations",
    method: "GET",
    path: "/context-stores/:ContextStoreId/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContextStoreAssociationsRequest.mapFields(
        pick(["ContextStoreId"]),
      ),
      query: ListContextStoreAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContextStoreAssociationsRequest,
    output: ListContextStoreAssociationsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listContextStoresOperation = () =>
  ({
    name: "ListContextStores",
    method: "GET",
    path: "/context-stores",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListContextStoresRequest.mapFields(
        pick(["GlobalNetworkId", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          GlobalNetworkId: "globalNetworkId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContextStoresRequest,
    output: ListContextStoresResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listContextsOperation = () =>
  ({
    name: "ListContexts",
    method: "GET",
    path: "/context-stores/:ContextStoreId/contexts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContextsRequest.mapFields(pick(["ContextStoreId"])),
      query: ListContextsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContextsRequest,
    output: ListContextsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listCoreNetworkDryRunRoutesOperation = () =>
  ({
    name: "ListCoreNetworkDryRunRoutes",
    method: "POST",
    path: "/core-networks/:CoreNetworkId/core-network-dry-run-routes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCoreNetworkDryRunRoutesRequest.mapFields(
        pick(["CoreNetworkId"]),
      ),
      query: ListCoreNetworkDryRunRoutesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListCoreNetworkDryRunRoutesRequest.mapFields(
        pick([
          "Types",
          "SupernetOfMatches",
          "SegmentName",
          "LongestPrefixMatches",
          "IsOverlappingRoute",
          "NetworkFunctionGroupName",
          "DestinationFilters",
          "States",
          "ExactCidrMatches",
          "SubnetOfMatches",
          "PrefixListIds",
          "PolicyVersionId",
          "DryRunChangeStates",
          "EdgeLocation",
        ]),
      ),
    },
    input: ListCoreNetworkDryRunRoutesRequest,
    output: ListCoreNetworkDryRunRoutesResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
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
      params: ListCoreNetworkPolicyVersionsRequest.mapFields(
        pick(["CoreNetworkId"]),
      ),
      query: ListCoreNetworkPolicyVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListCoreNetworkPolicyVersionsRequest,
    output: ListCoreNetworkPolicyVersionsResponseContent,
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
      params: ListCoreNetworkPrefixListAssociationsRequest.mapFields(
        pick(["CoreNetworkId"]),
      ),
      query: ListCoreNetworkPrefixListAssociationsRequest.mapFields(
        pick(["NextToken", "PrefixListArn", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          PrefixListArn: "prefixListArn",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListCoreNetworkPrefixListAssociationsRequest,
    output: ListCoreNetworkPrefixListAssociationsResponseContent,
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
      params: ListCoreNetworkRoutingInformationRequest.mapFields(
        pick(["CoreNetworkId"]),
      ),
      query: ListCoreNetworkRoutingInformationRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListCoreNetworkRoutingInformationRequest.mapFields(
        pick([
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
    input: ListCoreNetworkRoutingInformationRequest,
    output: ListCoreNetworkRoutingInformationResponseContent,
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
      query: ListCoreNetworksRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListCoreNetworksRequest,
    output: ListCoreNetworksResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listNetworkScopePrincipalsOperation = () =>
  ({
    name: "ListNetworkScopePrincipals",
    method: "GET",
    path: "/network-scopes/:NetworkScopeId/principals",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNetworkScopePrincipalsRequest.mapFields(
        pick(["NetworkScopeId"]),
      ),
      query: ListNetworkScopePrincipalsRequest.mapFields(
        pick(["Principals", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Principals: "principals",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNetworkScopePrincipalsRequest,
    output: ListNetworkScopePrincipalsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listNetworkScopesOperation = () =>
  ({
    name: "ListNetworkScopes",
    method: "GET",
    path: "/network-scopes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListNetworkScopesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNetworkScopesRequest,
    output: ListNetworkScopesResponseContent,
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
      query: ListOrganizationServiceAccessStatusRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListOrganizationServiceAccessStatusRequest,
    output: ListOrganizationServiceAccessStatusResponseContent,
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
      query: ListPeeringsRequest.mapFields(
        pick([
          "CoreNetworkId",
          "PeeringType",
          "NextToken",
          "State",
          "MaxResults",
          "EdgeLocation",
        ]),
      ).pipe(
        encodeKeys({
          CoreNetworkId: "coreNetworkId",
          PeeringType: "peeringType",
          NextToken: "nextToken",
          State: "state",
          MaxResults: "maxResults",
          EdgeLocation: "edgeLocation",
        }),
      ),
    },
    input: ListPeeringsRequest,
    output: ListPeeringsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listSSERegionsOperation = () =>
  ({
    name: "ListSSERegions",
    method: "GET",
    path: "/sse-regions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSSERegionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "SseVendor"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          SseVendor: "sseVendor",
        }),
      ),
    },
    input: ListSSERegionsRequest,
    output: ListSSERegionsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listSseConnectTransitGatewayAttachmentsOperation = () =>
  ({
    name: "ListSseConnectTransitGatewayAttachments",
    method: "GET",
    path: "/sse-connect-tgw-attachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSseConnectTransitGatewayAttachmentsRequest.mapFields(
        pick(["NextToken", "MaxResults", "SseConnectId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          SseConnectId: "sseConnectId",
        }),
      ),
    },
    input: ListSseConnectTransitGatewayAttachmentsRequest,
    output: ListSseConnectTransitGatewayAttachmentsResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const listSseConnectsOperation = () =>
  ({
    name: "ListSseConnects",
    method: "GET",
    path: "/sse-connects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSseConnectsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSseConnectsRequest,
    output: ListSseConnectsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      payload: PutAttachmentRoutingPolicyLabelRequest.mapFields(
        pick([
          "CoreNetworkId",
          "RoutingPolicyLabel",
          "ClientToken",
          "AttachmentId",
        ]),
      ),
    },
    input: PutAttachmentRoutingPolicyLabelRequest,
    output: PutAttachmentRoutingPolicyLabelResponseContent,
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
      params: PutCoreNetworkPolicyRequest.mapFields(pick(["CoreNetworkId"])),
      payload: PutCoreNetworkPolicyRequest.mapFields(
        pick([
          "Description",
          "LatestVersionId",
          "PolicyDocument",
          "ClientToken",
        ]),
      ),
    },
    input: PutCoreNetworkPolicyRequest,
    output: PutCoreNetworkPolicyResponseContent,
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
      params: PutResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
      payload: PutResourcePolicyRequest.mapFields(pick(["PolicyDocument"])),
    },
    input: PutResourcePolicyRequest,
    output: Empty(200),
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
      params: RegisterTransitGatewayRequest.mapFields(
        pick(["GlobalNetworkId"]),
      ),
      payload: RegisterTransitGatewayRequest.mapFields(
        pick(["TransitGatewayArn"]),
      ),
    },
    input: RegisterTransitGatewayRequest,
    output: RegisterTransitGatewayResponseContent,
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
      params: RejectAttachmentRequest.mapFields(pick(["AttachmentId"])),
    },
    input: RejectAttachmentRequest,
    output: RejectAttachmentResponseContent,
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
      params: RemoveAttachmentRoutingPolicyLabelRequest.mapFields(
        pick(["CoreNetworkId", "AttachmentId"]),
      ),
    },
    input: RemoveAttachmentRoutingPolicyLabelRequest,
    output: RemoveAttachmentRoutingPolicyLabelResponseContent,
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
      params: RestoreCoreNetworkPolicyVersionRequest.mapFields(
        pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
    },
    input: RestoreCoreNetworkPolicyVersionRequest,
    output: RestoreCoreNetworkPolicyVersionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const startCoreNetworkPolicyDryRunOperation = () =>
  ({
    name: "StartCoreNetworkPolicyDryRun",
    method: "POST",
    path: "/core-networks/:CoreNetworkId/core-network-policy-versions/:PolicyVersionId/dry-run",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartCoreNetworkPolicyDryRunRequest.mapFields(
        pick(["CoreNetworkId", "PolicyVersionId"]),
      ),
      payload: StartCoreNetworkPolicyDryRunRequest.mapFields(
        pick(["ClientToken"]),
      ),
    },
    input: StartCoreNetworkPolicyDryRunRequest,
    output: StartCoreNetworkPolicyDryRunResponseContent,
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
      payload: StartOrganizationServiceAccessUpdateRequest.mapFields(
        pick(["Action"]),
      ),
    },
    input: StartOrganizationServiceAccessUpdateRequest,
    output: StartOrganizationServiceAccessUpdateResponseContent,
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
      params: StartRouteAnalysisRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: StartRouteAnalysisRequest.mapFields(
        pick(["IncludeReturnPath", "Destination", "Source", "UseMiddleboxes"]),
      ),
    },
    input: StartRouteAnalysisRequest,
    output: StartRouteAnalysisResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAttachmentNatConfigurationRequest.mapFields(
        pick(["AttachmentId"]),
      ),
      payload: UpdateAttachmentNatConfigurationRequest.mapFields(
        pick([
          "NatGatewaySupport",
          "NatGatewayRules",
          "ClientToken",
          "NatSystemRouteSupport",
        ]),
      ),
    },
    input: UpdateAttachmentNatConfigurationRequest,
    output: UpdateAttachmentNatConfigurationResponseContent,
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
      params: UpdateConnectionRequest.mapFields(
        pick(["ConnectionId", "GlobalNetworkId"]),
      ),
      payload: UpdateConnectionRequest.mapFields(
        pick(["ConnectedLinkId", "Description", "LinkId"]),
      ),
    },
    input: UpdateConnectionRequest,
    output: UpdateConnectionResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateContextStoreOperation = () =>
  ({
    name: "UpdateContextStore",
    method: "PATCH",
    path: "/context-stores/:ContextStoreId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContextStoreRequest.mapFields(pick(["ContextStoreId"])),
      payload: UpdateContextStoreRequest.mapFields(pick(["Description"])),
    },
    input: UpdateContextStoreRequest,
    output: UpdateContextStoreResponseContent,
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
      params: UpdateCoreNetworkRequest.mapFields(pick(["CoreNetworkId"])),
      payload: UpdateCoreNetworkRequest.mapFields(pick(["Description"])),
    },
    input: UpdateCoreNetworkRequest,
    output: UpdateCoreNetworkResponseContent,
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
      params: UpdateDeviceRequest.mapFields(
        pick(["GlobalNetworkId", "DeviceId"]),
      ),
      payload: UpdateDeviceRequest.mapFields(
        pick([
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
    input: UpdateDeviceRequest,
    output: UpdateDeviceResponseContent,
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
      params: UpdateDirectConnectGatewayAttachmentRequest.mapFields(
        pick(["AttachmentId"]),
      ),
      payload: UpdateDirectConnectGatewayAttachmentRequest.mapFields(
        pick(["EdgeLocations"]),
      ),
    },
    input: UpdateDirectConnectGatewayAttachmentRequest,
    output: UpdateDirectConnectGatewayAttachmentResponseContent,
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
      params: UpdateGlobalNetworkRequest.mapFields(pick(["GlobalNetworkId"])),
      payload: UpdateGlobalNetworkRequest.mapFields(pick(["Description"])),
    },
    input: UpdateGlobalNetworkRequest,
    output: UpdateGlobalNetworkResponseContent,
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
      params: UpdateLinkRequest.mapFields(pick(["GlobalNetworkId", "LinkId"])),
      payload: UpdateLinkRequest.mapFields(
        pick(["Type", "Description", "Bandwidth", "Provider"]),
      ),
    },
    input: UpdateLinkRequest,
    output: UpdateLinkResponseContent,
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
      params: UpdateNetworkResourceMetadataRequest.mapFields(
        pick(["ResourceArn", "GlobalNetworkId"]),
      ),
      payload: UpdateNetworkResourceMetadataRequest.mapFields(
        pick(["Metadata"]),
      ),
    },
    input: UpdateNetworkResourceMetadataRequest,
    output: UpdateNetworkResourceMetadataResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateNetworkScopeOperation = () =>
  ({
    name: "UpdateNetworkScope",
    method: "PATCH",
    path: "/network-scopes/:NetworkScopeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNetworkScopeRequest.mapFields(pick(["NetworkScopeId"])),
      payload: UpdateNetworkScopeRequest.mapFields(
        pick(["NetworkScopeRegions", "Name"]),
      ),
    },
    input: UpdateNetworkScopeRequest,
    output: UpdateNetworkScopeResponseContent,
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
      params: UpdateSiteRequest.mapFields(pick(["SiteId", "GlobalNetworkId"])),
      payload: UpdateSiteRequest.mapFields(pick(["Description", "Location"])),
    },
    input: UpdateSiteRequest,
    output: UpdateSiteResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorInternalServerException,
      networkManagerErrorResourceNotFoundException,
      networkManagerErrorThrottlingException,
      networkManagerErrorValidationException,
    ],
  }) as const;

const updateSseConnectOperation = () =>
  ({
    name: "UpdateSseConnect",
    method: "PATCH",
    path: "/sse-connects/:SseConnectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSseConnectRequest.mapFields(pick(["SseConnectId"])),
      payload: UpdateSseConnectRequest.mapFields(
        pick(["SseRegions", "Description", "DryRun"]),
      ),
    },
    input: UpdateSseConnectRequest,
    output: UpdateSseConnectResponseContent,
    errors: [
      networkManagerErrorAccessDeniedException,
      networkManagerErrorConflictException,
      networkManagerErrorDryRunOperation,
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
      params: UpdateVpcAttachmentRequest.mapFields(pick(["AttachmentId"])),
      payload: UpdateVpcAttachmentRequest.mapFields(
        pick(["RemoveSubnetArns", "Options", "AddSubnetArns"]),
      ),
    },
    input: UpdateVpcAttachmentRequest,
    output: UpdateVpcAttachmentResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(acceptAttachmentOperation()),
  );

/** Associates a core network Connect peer with a device and optionally, with a link. */
export const makeAssociateConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(associateConnectPeerOperation()),
  );

/** Associates a transit gateway with a context store. The transit gateway must be registered with the global network of the context store, and can't be associated with more than one context store. The context store must be in the AVAILABLE state. */
export const makeAssociateContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(associateContextStoreOperation()),
  );

/** Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. */
export const makeAssociateCustomerGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      associateCustomerGatewayOperation(),
    ),
  );

/** Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site. */
export const makeAssociateLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(associateLinkOperation()),
  );

/** Associates an AWS account with a network scope as a principal. The network scope must be in the AVAILABLE state, and the account can't already be a principal of the network scope in any state. To associate a principal again, disassociate it and wait until ListNetworkScopePrincipals no longer returns it. The principal is returned in a transitional state. To track it, call ListNetworkScopePrincipals. An association becomes ASSOCIATED or FAILED. A disassociated principal is removed and is no longer returned. */
export const makeAssociateNetworkScopePrincipal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      associateNetworkScopePrincipalOperation(),
    ),
  );

/** Associates a transit gateway Connect peer with a device, and optionally, with a link. If you specify a link, it must be associated with the specified device. */
export const makeAssociateTransitGatewayConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      associateTransitGatewayConnectPeerOperation(),
    ),
  );

/** Creates a core network Connect attachment from a specified core network attachment. */
export const makeCreateConnectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createConnectAttachmentOperation(),
    ),
  );

/** Creates a core network Connect peer for a specified core network connect attachment between a core network and an appliance. The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6). */
export const makeCreateConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createConnectPeerOperation()),
  );

/** Creates a connection between two devices. The devices can be a physical or virtual appliance that connects to a third-party appliance in a VPC, or a physical appliance that connects to another physical appliance in an on-premises network. */
export const makeCreateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createConnectionOperation()),
  );

/** Creates a context store in a global network. A context store maintains context entries, such as security groups, subnets, and attachments, for the resources connected to the transit gateways that you associate with it. */
export const makeCreateContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createContextStoreOperation()),
  );

/** Creates a core network as part of your global network, and optionally, with a core network policy. */
export const makeCreateCoreNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createCoreNetworkOperation()),
  );

/** Creates an association between a core network and a prefix list for routing control. */
export const makeCreateCoreNetworkPrefixListAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createCoreNetworkPrefixListAssociationOperation(),
    ),
  );

/** Creates a new device in a global network. If you specify both a site ID and a location, the location of the site is used for visualization in the Network Manager console. */
export const makeCreateDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createDeviceOperation()),
  );

/** Creates an Amazon Web Services Direct Connect gateway attachment */
export const makeCreateDirectConnectGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createDirectConnectGatewayAttachmentOperation(),
    ),
  );

/** Creates a new, empty global network. */
export const makeCreateGlobalNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createGlobalNetworkOperation()),
  );

/** Creates a new link for a specified site. */
export const makeCreateLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createLinkOperation()),
  );

/** Creates a network scope for AWS Ops Agent for networking. A network scope defines the AWS accounts and Regions that AWS Ops Agent for networking analyzes. */
export const makeCreateNetworkScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createNetworkScopeOperation()),
  );

/** Creates a new site in a global network. */
export const makeCreateSite = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createSiteOperation()),
  );

/** Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network. */
export const makeCreateSiteToSiteVpnAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createSiteToSiteVpnAttachmentOperation(),
    ),
  );

/** Creates an Amazon VPC SSE connect (SSE connect). An SSE connect sends traffic from your Amazon Web Services Transit Gateway or Amazon Web Services Cloud WAN network through a third-party Security Service Edge (SSE) provider for inspection, policy enforcement, and internet egress. */
export const makeCreateSseConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createSseConnectOperation()),
  );

/** Creates an attachment between an SSE connect and a Cloud WAN core network. A core network uses a single attachment to an SSE connect for all Regions, so you don't specify an edge location. The SSE connect must be in the AVAILABLE state. */
export const makeCreateSseConnectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createSseConnectAttachmentOperation(),
    ),
  );

/** Creates an attachment between an SSE connect and a transit gateway. The attachment is in the Region of the transit gateway, which doesn't need to be one of the Regions of the SSE connect. The SSE connect must be in the AVAILABLE state. */
export const makeCreateSseConnectTransitGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createSseConnectTransitGatewayAttachmentOperation(),
    ),
  );

/** Creates a transit gateway peering connection. */
export const makeCreateTransitGatewayPeering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createTransitGatewayPeeringOperation(),
    ),
  );

/** Creates a transit gateway route table attachment. */
export const makeCreateTransitGatewayRouteTableAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      createTransitGatewayRouteTableAttachmentOperation(),
    ),
  );

/** Creates a VPC attachment on an edge location of a core network. */
export const makeCreateVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(createVpcAttachmentOperation()),
  );

/** Deletes an attachment. Supports all attachment types. */
export const makeDeleteAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteAttachmentOperation()),
  );

/** Deletes a Connect peer. */
export const makeDeleteConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteConnectPeerOperation()),
  );

/** Deletes the specified connection in your global network. */
export const makeDeleteConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteConnectionOperation()),
  );

/** Deletes a context store. The context store must be in the AVAILABLE state. You must disassociate all transit gateways from the context store before you can delete it. */
export const makeDeleteContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteContextStoreOperation()),
  );

/** Deletes a core network along with all core network policies. This can only be done if there are no attachments on a core network. */
export const makeDeleteCoreNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteCoreNetworkOperation()),
  );

/** Deletes a policy version from a core network. You can't delete the current LIVE policy. */
export const makeDeleteCoreNetworkPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deleteCoreNetworkPolicyVersionOperation(),
    ),
  );

/** Deletes an association between a core network and a prefix list. */
export const makeDeleteCoreNetworkPrefixListAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deleteCoreNetworkPrefixListAssociationOperation(),
    ),
  );

/** Deletes an existing device. You must first disassociate the device from any links and customer gateways. */
export const makeDeleteDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteDeviceOperation()),
  );

/** Deletes an existing global network. You must first delete all global network objects (devices, links, and sites), deregister all transit gateways, and delete any core networks. */
export const makeDeleteGlobalNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteGlobalNetworkOperation()),
  );

/** Deletes an existing link. You must first disassociate the link from any devices and customer gateways. */
export const makeDeleteLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteLinkOperation()),
  );

/** Deletes a network scope. You can delete a network scope that is in the AVAILABLE, UPDATING, or FAILED state. The response returns the network scope in the DELETING state. GetNetworkScope and ListNetworkScopes return the network scope while it's being deleted and for 2 hours after it's deleted. This operation is idempotent: if the network scope is already DELETING, or it became DELETED less than 2 hours ago, the operation returns it unchanged. After that, the operation returns ResourceNotFoundException. */
export const makeDeleteNetworkScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteNetworkScopeOperation()),
  );

/** Deletes an existing peering connection. */
export const makeDeletePeering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deletePeeringOperation()),
  );

/** Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteResourcePolicyOperation()),
  );

/** Deletes an existing site. The site cannot be associated with any device or link. */
export const makeDeleteSite = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteSiteOperation()),
  );

/** Deletes an SSE connect. You must delete all attachments of the SSE connect before you delete it. Deleting an SSE connect doesn't cancel your subscription with the SSE provider. */
export const makeDeleteSseConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(deleteSseConnectOperation()),
  );

/** Deletes an SSE connect transit gateway attachment. Before you delete the attachment, update the transit gateway route tables that direct traffic to it. */
export const makeDeleteSseConnectTransitGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deleteSseConnectTransitGatewayAttachmentOperation(),
    ),
  );

/** Deregisters a transit gateway from your global network. This action does not delete your transit gateway, or modify any of its attachments. This action removes any customer gateway associations. */
export const makeDeregisterTransitGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      deregisterTransitGatewayOperation(),
    ),
  );

/** Describes one or more global networks. By default, all global networks are described. To describe the objects in your global network, you must use the appropriate Get* action. For example, to list the transit gateways in your global network, use GetTransitGatewayRegistrations. This call returns one page. Use describeGlobalNetworksPages to read subsequent pages. */
export const makeDescribeGlobalNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(describeGlobalNetworksOperation()),
  );

/** Disassociates a core network Connect peer from a device and a link. */
export const makeDisassociateConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateConnectPeerOperation(),
    ),
  );

/** Disassociates a transit gateway from a context store. The association must be in the ASSOCIATED or FAILED state. The association stays in the DISASSOCIATING state until the disassociation completes. */
export const makeDisassociateContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateContextStoreOperation(),
    ),
  );

/** Disassociates a customer gateway from a device and a link. */
export const makeDisassociateCustomerGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateCustomerGatewayOperation(),
    ),
  );

/** Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link. */
export const makeDisassociateLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(disassociateLinkOperation()),
  );

/** Disassociates a principal from a network scope. The network scope must be in the AVAILABLE state. This operation is idempotent: if the principal is already DISASSOCIATING, the operation returns it unchanged. When the removal is complete, the principal is deleted, and later requests return ResourceNotFoundException. The principal is returned in a transitional state. To track it, call ListNetworkScopePrincipals. An association becomes ASSOCIATED or FAILED. A disassociated principal is removed and is no longer returned. */
export const makeDisassociateNetworkScopePrincipal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateNetworkScopePrincipalOperation(),
    ),
  );

/** Disassociates a transit gateway Connect peer from a device and link. */
export const makeDisassociateTransitGatewayConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      disassociateTransitGatewayConnectPeerOperation(),
    ),
  );

/** Executes a change set on your core network. Deploys changes globally based on the policy submitted.. Success means AWS accepted the request. */
export const makeExecuteCoreNetworkChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      executeCoreNetworkChangeSetOperation(),
    ),
  );

/** Returns information about a core network Connect attachment. */
export const makeGetConnectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getConnectAttachmentOperation()),
  );

/** Returns information about a core network Connect peer. */
export const makeGetConnectPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getConnectPeerOperation()),
  );

/** Returns information about a core network Connect peer associations. This call returns one page. Use getConnectPeerAssociationsPages to read subsequent pages. */
export const makeGetConnectPeerAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getConnectPeerAssociationsOperation(),
    ),
  );

/** Gets information about one or more of your connections in a global network. This call returns one page. Use getConnectionsPages to read subsequent pages. */
export const makeGetConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getConnectionsOperation()),
  );

/** Returns information about a context store. */
export const makeGetContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getContextStoreOperation()),
  );

/** Returns information about the association between a context store and a transit gateway. */
export const makeGetContextStoreAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getContextStoreAssociationOperation(),
    ),
  );

/** Returns the current version of the context entries of a context store. The context store must be in the AVAILABLE state. */
export const makeGetContextVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getContextVersionOperation()),
  );

/** Returns information about the LIVE policy for a core network. */
export const makeGetCoreNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getCoreNetworkOperation()),
  );

/** Returns information about a core network change event. This call returns one page. Use getCoreNetworkChangeEventsPages to read subsequent pages. */
export const makeGetCoreNetworkChangeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getCoreNetworkChangeEventsOperation(),
    ),
  );

/** Returns a change set between the LIVE core network policy and a submitted policy. This call returns one page. Use getCoreNetworkChangeSetPages to read subsequent pages. */
export const makeGetCoreNetworkChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getCoreNetworkChangeSetOperation(),
    ),
  );

/** Returns details about a core network policy. You can get details about your current live policy or any previous policy version. */
export const makeGetCoreNetworkPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getCoreNetworkPolicyOperation()),
  );

/** Gets the association information for customer gateways that are associated with devices and links in your global network. This call returns one page. Use getCustomerGatewayAssociationsPages to read subsequent pages. */
export const makeGetCustomerGatewayAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getCustomerGatewayAssociationsOperation(),
    ),
  );

/** Gets information about one or more of your devices in a global network. This call returns one page. Use getDevicesPages to read subsequent pages. */
export const makeGetDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getDevicesOperation()),
  );

/** Returns information about a specific Amazon Web Services Direct Connect gateway attachment. */
export const makeGetDirectConnectGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getDirectConnectGatewayAttachmentOperation(),
    ),
  );

/** Gets the link associations for a device or a link. Either the device ID or the link ID must be specified. This call returns one page. Use getLinkAssociationsPages to read subsequent pages. */
export const makeGetLinkAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getLinkAssociationsOperation()),
  );

/** Gets information about one or more links in a specified global network. This call returns one page. Use getLinksPages to read subsequent pages. */
export const makeGetLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getLinksOperation()),
  );

/** Gets the count of network resources, by resource type, for the specified global network. This call returns one page. Use getNetworkResourceCountsPages to read subsequent pages. */
export const makeGetNetworkResourceCounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getNetworkResourceCountsOperation(),
    ),
  );

/** Gets the network resource relationships for the specified global network. This call returns one page. Use getNetworkResourceRelationshipsPages to read subsequent pages. */
export const makeGetNetworkResourceRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getNetworkResourceRelationshipsOperation(),
    ),
  );

/** Describes the network resources for the specified global network. This call returns one page. Use getNetworkResourcesPages to read subsequent pages. */
export const makeGetNetworkResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkResourcesOperation()),
  );

/** Gets the network routes of the specified global network. This call returns one page. Use getNetworkRoutesPages to read subsequent pages. */
export const makeGetNetworkRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkRoutesOperation()),
  );

/** Returns information about a network scope. */
export const makeGetNetworkScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkScopeOperation()),
  );

/** Gets the network telemetry of the specified global network. This call returns one page. Use getNetworkTelemetryPages to read subsequent pages. */
export const makeGetNetworkTelemetry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getNetworkTelemetryOperation()),
  );

/** Returns information about a resource policy. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getResourcePolicyOperation()),
  );

/** Gets information about the specified route analysis. */
export const makeGetRouteAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getRouteAnalysisOperation()),
  );

/** Returns information about a site-to-site VPN attachment. */
export const makeGetSiteToSiteVpnAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getSiteToSiteVpnAttachmentOperation(),
    ),
  );

/** Gets information about one or more of your sites in a global network. This call returns one page. Use getSitesPages to read subsequent pages. */
export const makeGetSites = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getSitesOperation()),
  );

/** Returns information about an SSE connect, including its state, link status, Regions, and peer health. */
export const makeGetSseConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getSseConnectOperation()),
  );

/** Returns information about an attachment between an SSE connect and a Cloud WAN core network. */
export const makeGetSseConnectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getSseConnectAttachmentOperation(),
    ),
  );

/** Lists the routes of an SSE connect in a Region. You can filter the routes by destination CIDR block or by route destination. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use getSseConnectRoutesPages to read subsequent pages. */
export const makeGetSseConnectRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getSseConnectRoutesOperation()),
  );

/** Returns information about an SSE connect transit gateway attachment, including the ID of the underlying transit gateway attachment. */
export const makeGetSseConnectTransitGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getSseConnectTransitGatewayAttachmentOperation(),
    ),
  );

/** Gets information about one or more of your transit gateway Connect peer associations in a global network. This call returns one page. Use getTransitGatewayConnectPeerAssociationsPages to read subsequent pages. */
export const makeGetTransitGatewayConnectPeerAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayConnectPeerAssociationsOperation(),
    ),
  );

/** Returns information about a transit gateway peer. */
export const makeGetTransitGatewayPeering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayPeeringOperation(),
    ),
  );

/** Gets information about the transit gateway registrations in a specified global network. This call returns one page. Use getTransitGatewayRegistrationsPages to read subsequent pages. */
export const makeGetTransitGatewayRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayRegistrationsOperation(),
    ),
  );

/** Returns information about a transit gateway route table attachment. */
export const makeGetTransitGatewayRouteTableAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      getTransitGatewayRouteTableAttachmentOperation(),
    ),
  );

/** Returns information about a VPC attachment. */
export const makeGetVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(getVpcAttachmentOperation()),
  );

/** Returns the NAT configurations of core network attachments. You must specify either a core network ID or an attachment ID. Only the core network owner can list NAT configurations. This call returns one page. Use listAttachmentNatConfigurationsPages to read subsequent pages. */
export const makeListAttachmentNatConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listAttachmentNatConfigurationsOperation(),
    ),
  );

/** Lists the routing policy associations for attachments in a core network. This call returns one page. Use listAttachmentRoutingPolicyAssociationsPages to read subsequent pages. */
export const makeListAttachmentRoutingPolicyAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listAttachmentRoutingPolicyAssociationsOperation(),
    ),
  );

/** Returns a list of core network attachments. This call returns one page. Use listAttachmentsPages to read subsequent pages. */
export const makeListAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listAttachmentsOperation()),
  );

/** Returns a list of core network Connect peers. This call returns one page. Use listConnectPeersPages to read subsequent pages. */
export const makeListConnectPeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listConnectPeersOperation()),
  );

/** Returns the context entries that were added to or removed from a context store after the specified version. The context store must be in the AVAILABLE state. This call returns one page. Use listContextChangesPages to read subsequent pages. */
export const makeListContextChanges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listContextChangesOperation()),
  );

/** Returns the transit gateway associations of a context store. This call returns one page. Use listContextStoreAssociationsPages to read subsequent pages. */
export const makeListContextStoreAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listContextStoreAssociationsOperation(),
    ),
  );

/** Returns the context stores in your account. You can optionally return only the context stores in a specific global network. This call returns one page. Use listContextStoresPages to read subsequent pages. */
export const makeListContextStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listContextStoresOperation()),
  );

/** Returns the context entries of a context store, and the version of the context entries. To get the context entries that were added or removed after this version, specify the returned VersionId in a ListContextChanges request. The context store must be in the AVAILABLE state. This call returns one page. Use listContextsPages to read subsequent pages. */
export const makeListContexts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listContextsOperation()),
  );

/** Returns the routes that a core network policy version produces in a segment or network function group at an edge location. Each route shows how it changes compared to the current routes of the core network. This call returns one page. Use listCoreNetworkDryRunRoutesPages to read subsequent pages. */
export const makeListCoreNetworkDryRunRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkDryRunRoutesOperation(),
    ),
  );

/** Returns a list of core network policy versions. This call returns one page. Use listCoreNetworkPolicyVersionsPages to read subsequent pages. */
export const makeListCoreNetworkPolicyVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkPolicyVersionsOperation(),
    ),
  );

/** Lists the prefix list associations for a core network. This call returns one page. Use listCoreNetworkPrefixListAssociationsPages to read subsequent pages. */
export const makeListCoreNetworkPrefixListAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkPrefixListAssociationsOperation(),
    ),
  );

/** Lists routing information for a core network, including routes and their attributes. This call returns one page. Use listCoreNetworkRoutingInformationPages to read subsequent pages. */
export const makeListCoreNetworkRoutingInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listCoreNetworkRoutingInformationOperation(),
    ),
  );

/** Returns a list of owned and shared core networks. This call returns one page. Use listCoreNetworksPages to read subsequent pages. */
export const makeListCoreNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listCoreNetworksOperation()),
  );

/** Lists the principals associated with a network scope. Results are paginated. To get the next page of results, use NextToken. This call returns one page. Use listNetworkScopePrincipalsPages to read subsequent pages. */
export const makeListNetworkScopePrincipals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listNetworkScopePrincipalsOperation(),
    ),
  );

/** Lists the network scopes owned by your AWS account in the current Region. Results are paginated. To get the next page of results, use NextToken. This call returns one page. Use listNetworkScopesPages to read subsequent pages. */
export const makeListNetworkScopes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listNetworkScopesOperation()),
  );

/** Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization. */
export const makeListOrganizationServiceAccessStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listOrganizationServiceAccessStatusOperation(),
    ),
  );

/** Lists the peerings for a core network. This call returns one page. Use listPeeringsPages to read subsequent pages. */
export const makeListPeerings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listPeeringsOperation()),
  );

/** Lists the Regions where an SSE provider is available. You can specify these Regions when you create or update an SSE connect. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listSSERegionsPages to read subsequent pages. */
export const makeListSSERegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listSSERegionsOperation()),
  );

/** Lists the SSE connect transit gateway attachments in your account. You can return only the attachments of a specific SSE connect. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listSseConnectTransitGatewayAttachmentsPages to read subsequent pages. */
export const makeListSseConnectTransitGatewayAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      listSseConnectTransitGatewayAttachmentsOperation(),
    ),
  );

/** Lists the SSE connects in your account. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listSseConnectsPages to read subsequent pages. */
export const makeListSseConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listSseConnectsOperation()),
  );

/** Lists the tags for a specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(listTagsForResourceOperation()),
  );

/** Applies a routing policy label to an attachment for traffic routing decisions. */
export const makePutAttachmentRoutingPolicyLabel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      putAttachmentRoutingPolicyLabelOperation(),
    ),
  );

/** Creates a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and the submitted policy. */
export const makePutCoreNetworkPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(putCoreNetworkPolicyOperation()),
  );

/** Creates or updates a resource policy. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(putResourcePolicyOperation()),
  );

/** Registers a transit gateway in your global network. Not all Regions support transit gateways for global networks. For a list of the supported Regions, see Region Availability in the Amazon Web Services Transit Gateways for Global Networks User Guide. The transit gateway can be in any of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web Services account that owns the global network. You cannot register a transit gateway in more than one global network. */
export const makeRegisterTransitGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(registerTransitGatewayOperation()),
  );

/** Rejects a core network attachment request. */
export const makeRejectAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(rejectAttachmentOperation()),
  );

/** Removes a routing policy label from an attachment. */
export const makeRemoveAttachmentRoutingPolicyLabel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      removeAttachmentRoutingPolicyLabelOperation(),
    ),
  );

/** Restores a previous policy version as a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and restored policy. */
export const makeRestoreCoreNetworkPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      restoreCoreNetworkPolicyVersionOperation(),
    ),
  );

/** Starts a dry run of a core network policy version. A dry run calculates the routes that the policy version produces, without applying the policy version to your core network. Use ListCoreNetworkDryRunRoutes to compare these routes to the current routes of your core network. */
export const makeStartCoreNetworkPolicyDryRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      startCoreNetworkPolicyDryRunOperation(),
    ),
  );

/** Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. */
export const makeStartOrganizationServiceAccessUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      startOrganizationServiceAccessUpdateOperation(),
    ),
  );

/** Starts analyzing the routing path between the specified source and destination. For more information, see Route Analyzer. */
export const makeStartRouteAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(startRouteAnalysisOperation()),
  );

/** Tags a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(tagResourceOperation()),
  );

/** Removes tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(untagResourceOperation()),
  );

/** Updates the NAT configuration of a core network attachment. You can enable or disable NAT gateway support, specify whether the core network installs system routes for the NAT CIDR blocks, and replace the NAT rules of the attachment. Specify at least one of NatGatewaySupport, NatSystemRouteSupport, or NatGatewayRules. */
export const makeUpdateAttachmentNatConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      updateAttachmentNatConfigurationOperation(),
    ),
  );

/** Updates the information for an existing connection. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateConnectionOperation()),
  );

/** Updates the description of a context store. The context store must be in the AVAILABLE state. */
export const makeUpdateContextStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateContextStoreOperation()),
  );

/** Updates the description of a core network. */
export const makeUpdateCoreNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateCoreNetworkOperation()),
  );

/** Updates the details for an existing device. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateDeviceOperation()),
  );

/** Updates the edge locations associated with an Amazon Web Services Direct Connect gateway attachment. */
export const makeUpdateDirectConnectGatewayAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      updateDirectConnectGatewayAttachmentOperation(),
    ),
  );

/** Updates an existing global network. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateGlobalNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateGlobalNetworkOperation()),
  );

/** Updates the details for an existing link. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateLinkOperation()),
  );

/** Updates the resource metadata for the specified global network. */
export const makeUpdateNetworkResourceMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(
      updateNetworkResourceMetadataOperation(),
    ),
  );

/** Updates the name or the Regions of a network scope. You must specify at least one of Name or NetworkScopeRegions. The network scope must be in the AVAILABLE state. You can't change the access mode of a network scope. */
export const makeUpdateNetworkScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateNetworkScopeOperation()),
  );

/** Updates the information for an existing site. To remove information for any of the parameters, specify an empty string. */
export const makeUpdateSite = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateSiteOperation()),
  );

/** Updates the description or the Regions of an SSE connect. Specify at least one of Description or SseRegions. You can't change the SSE provider. The SSE connect must be in the AVAILABLE state. */
export const makeUpdateSseConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateSseConnectOperation()),
  );

/** Updates a VPC attachment. */
export const makeUpdateVpcAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkManagerService)(updateVpcAttachmentOperation()),
  );

/** The makeNetworkManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkManagerClient = /* @__PURE__ */ map(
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
    const getSseConnectRoutesOperationDefinition =
      getSseConnectRoutesOperation();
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
    const listContextChangesOperationDefinition = listContextChangesOperation();
    const listContextStoreAssociationsOperationDefinition =
      listContextStoreAssociationsOperation();
    const listContextStoresOperationDefinition = listContextStoresOperation();
    const listContextsOperationDefinition = listContextsOperation();
    const listCoreNetworkDryRunRoutesOperationDefinition =
      listCoreNetworkDryRunRoutesOperation();
    const listCoreNetworkPolicyVersionsOperationDefinition =
      listCoreNetworkPolicyVersionsOperation();
    const listCoreNetworkPrefixListAssociationsOperationDefinition =
      listCoreNetworkPrefixListAssociationsOperation();
    const listCoreNetworkRoutingInformationOperationDefinition =
      listCoreNetworkRoutingInformationOperation();
    const listCoreNetworksOperationDefinition = listCoreNetworksOperation();
    const listNetworkScopePrincipalsOperationDefinition =
      listNetworkScopePrincipalsOperation();
    const listNetworkScopesOperationDefinition = listNetworkScopesOperation();
    const listPeeringsOperationDefinition = listPeeringsOperation();
    const listSSERegionsOperationDefinition = listSSERegionsOperation();
    const listSseConnectTransitGatewayAttachmentsOperationDefinition =
      listSseConnectTransitGatewayAttachmentsOperation();
    const listSseConnectsOperationDefinition = listSseConnectsOperation();
    return {
      /** Accepts a core network attachment request. */
      acceptAttachment: bindOperation(acceptAttachmentOperation()),
      /** Associates a core network Connect peer with a device and optionally, with a link. */
      associateConnectPeer: bindOperation(associateConnectPeerOperation()),
      /** Associates a transit gateway with a context store. The transit gateway must be registered with the global network of the context store, and can't be associated with more than one context store. The context store must be in the AVAILABLE state. */
      associateContextStore: bindOperation(associateContextStoreOperation()),
      /** Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. */
      associateCustomerGateway: bindOperation(
        associateCustomerGatewayOperation(),
      ),
      /** Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site. */
      associateLink: bindOperation(associateLinkOperation()),
      /** Associates an AWS account with a network scope as a principal. The network scope must be in the AVAILABLE state, and the account can't already be a principal of the network scope in any state. To associate a principal again, disassociate it and wait until ListNetworkScopePrincipals no longer returns it. The principal is returned in a transitional state. To track it, call ListNetworkScopePrincipals. An association becomes ASSOCIATED or FAILED. A disassociated principal is removed and is no longer returned. */
      associateNetworkScopePrincipal: bindOperation(
        associateNetworkScopePrincipalOperation(),
      ),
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
      /** Creates a context store in a global network. A context store maintains context entries, such as security groups, subnets, and attachments, for the resources connected to the transit gateways that you associate with it. */
      createContextStore: bindOperation(createContextStoreOperation()),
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
      /** Creates a network scope for AWS Ops Agent for networking. A network scope defines the AWS accounts and Regions that AWS Ops Agent for networking analyzes. */
      createNetworkScope: bindOperation(createNetworkScopeOperation()),
      /** Creates a new site in a global network. */
      createSite: bindOperation(createSiteOperation()),
      /** Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network. */
      createSiteToSiteVpnAttachment: bindOperation(
        createSiteToSiteVpnAttachmentOperation(),
      ),
      /** Creates an Amazon VPC SSE connect (SSE connect). An SSE connect sends traffic from your Amazon Web Services Transit Gateway or Amazon Web Services Cloud WAN network through a third-party Security Service Edge (SSE) provider for inspection, policy enforcement, and internet egress. */
      createSseConnect: bindOperation(createSseConnectOperation()),
      /** Creates an attachment between an SSE connect and a Cloud WAN core network. A core network uses a single attachment to an SSE connect for all Regions, so you don't specify an edge location. The SSE connect must be in the AVAILABLE state. */
      createSseConnectAttachment: bindOperation(
        createSseConnectAttachmentOperation(),
      ),
      /** Creates an attachment between an SSE connect and a transit gateway. The attachment is in the Region of the transit gateway, which doesn't need to be one of the Regions of the SSE connect. The SSE connect must be in the AVAILABLE state. */
      createSseConnectTransitGatewayAttachment: bindOperation(
        createSseConnectTransitGatewayAttachmentOperation(),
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
      /** Deletes a context store. The context store must be in the AVAILABLE state. You must disassociate all transit gateways from the context store before you can delete it. */
      deleteContextStore: bindOperation(deleteContextStoreOperation()),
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
      /** Deletes a network scope. You can delete a network scope that is in the AVAILABLE, UPDATING, or FAILED state. The response returns the network scope in the DELETING state. GetNetworkScope and ListNetworkScopes return the network scope while it's being deleted and for 2 hours after it's deleted. This operation is idempotent: if the network scope is already DELETING, or it became DELETED less than 2 hours ago, the operation returns it unchanged. After that, the operation returns ResourceNotFoundException. */
      deleteNetworkScope: bindOperation(deleteNetworkScopeOperation()),
      /** Deletes an existing peering connection. */
      deletePeering: bindOperation(deletePeeringOperation()),
      /** Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes an existing site. The site cannot be associated with any device or link. */
      deleteSite: bindOperation(deleteSiteOperation()),
      /** Deletes an SSE connect. You must delete all attachments of the SSE connect before you delete it. Deleting an SSE connect doesn't cancel your subscription with the SSE provider. */
      deleteSseConnect: bindOperation(deleteSseConnectOperation()),
      /** Deletes an SSE connect transit gateway attachment. Before you delete the attachment, update the transit gateway route tables that direct traffic to it. */
      deleteSseConnectTransitGatewayAttachment: bindOperation(
        deleteSseConnectTransitGatewayAttachmentOperation(),
      ),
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
      /** Disassociates a transit gateway from a context store. The association must be in the ASSOCIATED or FAILED state. The association stays in the DISASSOCIATING state until the disassociation completes. */
      disassociateContextStore: bindOperation(
        disassociateContextStoreOperation(),
      ),
      /** Disassociates a customer gateway from a device and a link. */
      disassociateCustomerGateway: bindOperation(
        disassociateCustomerGatewayOperation(),
      ),
      /** Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link. */
      disassociateLink: bindOperation(disassociateLinkOperation()),
      /** Disassociates a principal from a network scope. The network scope must be in the AVAILABLE state. This operation is idempotent: if the principal is already DISASSOCIATING, the operation returns it unchanged. When the removal is complete, the principal is deleted, and later requests return ResourceNotFoundException. The principal is returned in a transitional state. To track it, call ListNetworkScopePrincipals. An association becomes ASSOCIATED or FAILED. A disassociated principal is removed and is no longer returned. */
      disassociateNetworkScopePrincipal: bindOperation(
        disassociateNetworkScopePrincipalOperation(),
      ),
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
      /** Returns information about a context store. */
      getContextStore: bindOperation(getContextStoreOperation()),
      /** Returns information about the association between a context store and a transit gateway. */
      getContextStoreAssociation: bindOperation(
        getContextStoreAssociationOperation(),
      ),
      /** Returns the current version of the context entries of a context store. The context store must be in the AVAILABLE state. */
      getContextVersion: bindOperation(getContextVersionOperation()),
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
      /** Returns information about a network scope. */
      getNetworkScope: bindOperation(getNetworkScopeOperation()),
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
      /** Returns information about an SSE connect, including its state, link status, Regions, and peer health. */
      getSseConnect: bindOperation(getSseConnectOperation()),
      /** Returns information about an attachment between an SSE connect and a Cloud WAN core network. */
      getSseConnectAttachment: bindOperation(
        getSseConnectAttachmentOperation(),
      ),
      /** Lists the routes of an SSE connect in a Region. You can filter the routes by destination CIDR block or by route destination. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use getSseConnectRoutesPages to read subsequent pages. */
      getSseConnectRoutes: bindOperation(
        getSseConnectRoutesOperationDefinition,
      ),
      /** Returns information about an SSE connect transit gateway attachment, including the ID of the underlying transit gateway attachment. */
      getSseConnectTransitGatewayAttachment: bindOperation(
        getSseConnectTransitGatewayAttachmentOperation(),
      ),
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
      /** Returns the context entries that were added to or removed from a context store after the specified version. The context store must be in the AVAILABLE state. This call returns one page. Use listContextChangesPages to read subsequent pages. */
      listContextChanges: bindOperation(listContextChangesOperationDefinition),
      /** Returns the transit gateway associations of a context store. This call returns one page. Use listContextStoreAssociationsPages to read subsequent pages. */
      listContextStoreAssociations: bindOperation(
        listContextStoreAssociationsOperationDefinition,
      ),
      /** Returns the context stores in your account. You can optionally return only the context stores in a specific global network. This call returns one page. Use listContextStoresPages to read subsequent pages. */
      listContextStores: bindOperation(listContextStoresOperationDefinition),
      /** Returns the context entries of a context store, and the version of the context entries. To get the context entries that were added or removed after this version, specify the returned VersionId in a ListContextChanges request. The context store must be in the AVAILABLE state. This call returns one page. Use listContextsPages to read subsequent pages. */
      listContexts: bindOperation(listContextsOperationDefinition),
      /** Returns the routes that a core network policy version produces in a segment or network function group at an edge location. Each route shows how it changes compared to the current routes of the core network. This call returns one page. Use listCoreNetworkDryRunRoutesPages to read subsequent pages. */
      listCoreNetworkDryRunRoutes: bindOperation(
        listCoreNetworkDryRunRoutesOperationDefinition,
      ),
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
      /** Lists the principals associated with a network scope. Results are paginated. To get the next page of results, use NextToken. This call returns one page. Use listNetworkScopePrincipalsPages to read subsequent pages. */
      listNetworkScopePrincipals: bindOperation(
        listNetworkScopePrincipalsOperationDefinition,
      ),
      /** Lists the network scopes owned by your AWS account in the current Region. Results are paginated. To get the next page of results, use NextToken. This call returns one page. Use listNetworkScopesPages to read subsequent pages. */
      listNetworkScopes: bindOperation(listNetworkScopesOperationDefinition),
      /** Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization. */
      listOrganizationServiceAccessStatus: bindOperation(
        listOrganizationServiceAccessStatusOperation(),
      ),
      /** Lists the peerings for a core network. This call returns one page. Use listPeeringsPages to read subsequent pages. */
      listPeerings: bindOperation(listPeeringsOperationDefinition),
      /** Lists the Regions where an SSE provider is available. You can specify these Regions when you create or update an SSE connect. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listSSERegionsPages to read subsequent pages. */
      listSSERegions: bindOperation(listSSERegionsOperationDefinition),
      /** Lists the SSE connect transit gateway attachments in your account. You can return only the attachments of a specific SSE connect. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listSseConnectTransitGatewayAttachmentsPages to read subsequent pages. */
      listSseConnectTransitGatewayAttachments: bindOperation(
        listSseConnectTransitGatewayAttachmentsOperationDefinition,
      ),
      /** Lists the SSE connects in your account. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listSseConnectsPages to read subsequent pages. */
      listSseConnects: bindOperation(listSseConnectsOperationDefinition),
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
      /** Starts a dry run of a core network policy version. A dry run calculates the routes that the policy version produces, without applying the policy version to your core network. Use ListCoreNetworkDryRunRoutes to compare these routes to the current routes of your core network. */
      startCoreNetworkPolicyDryRun: bindOperation(
        startCoreNetworkPolicyDryRunOperation(),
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
      /** Updates the description of a context store. The context store must be in the AVAILABLE state. */
      updateContextStore: bindOperation(updateContextStoreOperation()),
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
      /** Updates the name or the Regions of a network scope. You must specify at least one of Name or NetworkScopeRegions. The network scope must be in the AVAILABLE state. You can't change the access mode of a network scope. */
      updateNetworkScope: bindOperation(updateNetworkScopeOperation()),
      /** Updates the information for an existing site. To remove information for any of the parameters, specify an empty string. */
      updateSite: bindOperation(updateSiteOperation()),
      /** Updates the description or the Regions of an SSE connect. Specify at least one of Description or SseRegions. You can't change the SSE provider. The SSE connect must be in the AVAILABLE state. */
      updateSseConnect: bindOperation(updateSseConnectOperation()),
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
      getSseConnectRoutesPages: bindOperationPages(
        getSseConnectRoutesOperationDefinition,
      ),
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
      listContextChangesPages: bindOperationPages(
        listContextChangesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContextStoreAssociationsPages: bindOperationPages(
        listContextStoreAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContextStoresPages: bindOperationPages(
        listContextStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContextsPages: bindOperationPages(listContextsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreNetworkDryRunRoutesPages: bindOperationPages(
        listCoreNetworkDryRunRoutesOperationDefinition,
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
      listNetworkScopePrincipalsPages: bindOperationPages(
        listNetworkScopePrincipalsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworkScopesPages: bindOperationPages(
        listNetworkScopesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPeeringsPages: bindOperationPages(listPeeringsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSSERegionsPages: bindOperationPages(
        listSSERegionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSseConnectTransitGatewayAttachmentsPages: bindOperationPages(
        listSseConnectTransitGatewayAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSseConnectsPages: bindOperationPages(
        listSseConnectsOperationDefinition,
      ),
    };
  },
);
