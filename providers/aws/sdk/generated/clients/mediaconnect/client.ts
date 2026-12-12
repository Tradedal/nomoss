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
  AddBridgeOutputsRequest as Schemas_AddBridgeOutputsRequest,
  AddBridgeOutputsResponseContent as Schemas_AddBridgeOutputsResponseContent,
  AddBridgeSourcesRequest as Schemas_AddBridgeSourcesRequest,
  AddBridgeSourcesResponseContent as Schemas_AddBridgeSourcesResponseContent,
  AddFlowMediaStreamsRequest as Schemas_AddFlowMediaStreamsRequest,
  AddFlowMediaStreamsResponseContent as Schemas_AddFlowMediaStreamsResponseContent,
  AddFlowOutputs420Exception as Schemas_AddFlowOutputs420Exception,
  AddFlowOutputsRequest as Schemas_AddFlowOutputsRequest,
  AddFlowOutputsResponseContent as Schemas_AddFlowOutputsResponseContent,
  AddFlowSourcesRequest as Schemas_AddFlowSourcesRequest,
  AddFlowSourcesResponseContent as Schemas_AddFlowSourcesResponseContent,
  AddFlowVpcInterfacesRequest as Schemas_AddFlowVpcInterfacesRequest,
  AddFlowVpcInterfacesResponseContent as Schemas_AddFlowVpcInterfacesResponseContent,
  BadRequestException as Schemas_BadRequestException,
  BatchGetDestinationEndpointRequest as Schemas_BatchGetDestinationEndpointRequest,
  BatchGetDestinationEndpointResponseContent as Schemas_BatchGetDestinationEndpointResponseContent,
  BatchGetRouterInputRequest as Schemas_BatchGetRouterInputRequest,
  BatchGetRouterInputResponseContent as Schemas_BatchGetRouterInputResponseContent,
  BatchGetRouterNetworkInterfaceRequest as Schemas_BatchGetRouterNetworkInterfaceRequest,
  BatchGetRouterNetworkInterfaceResponseContent as Schemas_BatchGetRouterNetworkInterfaceResponseContent,
  BatchGetRouterOutputRequest as Schemas_BatchGetRouterOutputRequest,
  BatchGetRouterOutputResponseContent as Schemas_BatchGetRouterOutputResponseContent,
  BatchGetSourceEndpointRequest as Schemas_BatchGetSourceEndpointRequest,
  BatchGetSourceEndpointResponseContent as Schemas_BatchGetSourceEndpointResponseContent,
  ConflictException as Schemas_ConflictException,
  ConnectEndpointsRequest as Schemas_ConnectEndpointsRequest,
  ConnectEndpointsResponseContent as Schemas_ConnectEndpointsResponseContent,
  CreateBridge420Exception as Schemas_CreateBridge420Exception,
  CreateBridgeRequest as Schemas_CreateBridgeRequest,
  CreateBridgeResponseContent as Schemas_CreateBridgeResponseContent,
  CreateFlow420Exception as Schemas_CreateFlow420Exception,
  CreateFlowRequest as Schemas_CreateFlowRequest,
  CreateFlowResponseContent as Schemas_CreateFlowResponseContent,
  CreateGateway420Exception as Schemas_CreateGateway420Exception,
  CreateGatewayRequest as Schemas_CreateGatewayRequest,
  CreateGatewayResponseContent as Schemas_CreateGatewayResponseContent,
  CreateRouterInputRequest as Schemas_CreateRouterInputRequest,
  CreateRouterInputResponseContent as Schemas_CreateRouterInputResponseContent,
  CreateRouterNetworkInterfaceRequest as Schemas_CreateRouterNetworkInterfaceRequest,
  CreateRouterNetworkInterfaceResponseContent as Schemas_CreateRouterNetworkInterfaceResponseContent,
  CreateRouterOutputRequest as Schemas_CreateRouterOutputRequest,
  CreateRouterOutputResponseContent as Schemas_CreateRouterOutputResponseContent,
  DeleteBridgeRequest as Schemas_DeleteBridgeRequest,
  DeleteBridgeResponseContent as Schemas_DeleteBridgeResponseContent,
  DeleteFlowRequest as Schemas_DeleteFlowRequest,
  DeleteFlowResponseContent as Schemas_DeleteFlowResponseContent,
  DeleteGatewayRequest as Schemas_DeleteGatewayRequest,
  DeleteGatewayResponseContent as Schemas_DeleteGatewayResponseContent,
  DeleteRouterInputRequest as Schemas_DeleteRouterInputRequest,
  DeleteRouterInputResponseContent as Schemas_DeleteRouterInputResponseContent,
  DeleteRouterNetworkInterfaceRequest as Schemas_DeleteRouterNetworkInterfaceRequest,
  DeleteRouterNetworkInterfaceResponseContent as Schemas_DeleteRouterNetworkInterfaceResponseContent,
  DeleteRouterOutputRequest as Schemas_DeleteRouterOutputRequest,
  DeleteRouterOutputResponseContent as Schemas_DeleteRouterOutputResponseContent,
  DeregisterDestinationEndpointRequest as Schemas_DeregisterDestinationEndpointRequest,
  DeregisterDestinationEndpointResponseContent as Schemas_DeregisterDestinationEndpointResponseContent,
  DeregisterGatewayInstanceRequest as Schemas_DeregisterGatewayInstanceRequest,
  DeregisterGatewayInstanceResponseContent as Schemas_DeregisterGatewayInstanceResponseContent,
  DeregisterSourceEndpointRequest as Schemas_DeregisterSourceEndpointRequest,
  DeregisterSourceEndpointResponseContent as Schemas_DeregisterSourceEndpointResponseContent,
  DescribeBridgeRequest as Schemas_DescribeBridgeRequest,
  DescribeBridgeResponseContent as Schemas_DescribeBridgeResponseContent,
  DescribeFlowRequest as Schemas_DescribeFlowRequest,
  DescribeFlowResponseContent as Schemas_DescribeFlowResponseContent,
  DescribeFlowSourceMetadataRequest as Schemas_DescribeFlowSourceMetadataRequest,
  DescribeFlowSourceMetadataResponseContent as Schemas_DescribeFlowSourceMetadataResponseContent,
  DescribeFlowSourceThumbnailRequest as Schemas_DescribeFlowSourceThumbnailRequest,
  DescribeFlowSourceThumbnailResponseContent as Schemas_DescribeFlowSourceThumbnailResponseContent,
  DescribeGatewayInstanceRequest as Schemas_DescribeGatewayInstanceRequest,
  DescribeGatewayInstanceResponseContent as Schemas_DescribeGatewayInstanceResponseContent,
  DescribeGatewayRequest as Schemas_DescribeGatewayRequest,
  DescribeGatewayResponseContent as Schemas_DescribeGatewayResponseContent,
  DescribeOfferingRequest as Schemas_DescribeOfferingRequest,
  DescribeOfferingResponseContent as Schemas_DescribeOfferingResponseContent,
  DescribeReservationRequest as Schemas_DescribeReservationRequest,
  DescribeReservationResponseContent as Schemas_DescribeReservationResponseContent,
  DestinationEndpointServiceQuotaExceededException as Schemas_DestinationEndpointServiceQuotaExceededException,
  DisconnectEndpointsRequest as Schemas_DisconnectEndpointsRequest,
  DisconnectEndpointsResponseContent as Schemas_DisconnectEndpointsResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  GetDestinationEndpointRequest as Schemas_GetDestinationEndpointRequest,
  GetDestinationEndpointResponseContent as Schemas_GetDestinationEndpointResponseContent,
  GetRouterInputRequest as Schemas_GetRouterInputRequest,
  GetRouterInputResponseContent as Schemas_GetRouterInputResponseContent,
  GetRouterInputSourceMetadataRequest as Schemas_GetRouterInputSourceMetadataRequest,
  GetRouterInputSourceMetadataResponseContent as Schemas_GetRouterInputSourceMetadataResponseContent,
  GetRouterInputThumbnailRequest as Schemas_GetRouterInputThumbnailRequest,
  GetRouterInputThumbnailResponseContent as Schemas_GetRouterInputThumbnailResponseContent,
  GetRouterNetworkInterfaceRequest as Schemas_GetRouterNetworkInterfaceRequest,
  GetRouterNetworkInterfaceResponseContent as Schemas_GetRouterNetworkInterfaceResponseContent,
  GetRouterOutputRequest as Schemas_GetRouterOutputRequest,
  GetRouterOutputResponseContent as Schemas_GetRouterOutputResponseContent,
  GetSourceEndpointRequest as Schemas_GetSourceEndpointRequest,
  GetSourceEndpointResponseContent as Schemas_GetSourceEndpointResponseContent,
  GrantFlowEntitlements420Exception as Schemas_GrantFlowEntitlements420Exception,
  GrantFlowEntitlementsRequest as Schemas_GrantFlowEntitlementsRequest,
  GrantFlowEntitlementsResponseContent as Schemas_GrantFlowEntitlementsResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListBridgesRequest as Schemas_ListBridgesRequest,
  ListBridgesResponseContent as Schemas_ListBridgesResponseContent,
  ListDestinationEndpointsRequest as Schemas_ListDestinationEndpointsRequest,
  ListDestinationEndpointsResponseContent as Schemas_ListDestinationEndpointsResponseContent,
  ListEntitlementsRequest as Schemas_ListEntitlementsRequest,
  ListEntitlementsResponseContent as Schemas_ListEntitlementsResponseContent,
  ListFlowsRequest as Schemas_ListFlowsRequest,
  ListFlowsResponseContent as Schemas_ListFlowsResponseContent,
  ListGatewayInstancesRequest as Schemas_ListGatewayInstancesRequest,
  ListGatewayInstancesResponseContent as Schemas_ListGatewayInstancesResponseContent,
  ListGatewaysRequest as Schemas_ListGatewaysRequest,
  ListGatewaysResponseContent as Schemas_ListGatewaysResponseContent,
  ListOfferingsRequest as Schemas_ListOfferingsRequest,
  ListOfferingsResponseContent as Schemas_ListOfferingsResponseContent,
  ListReservationsRequest as Schemas_ListReservationsRequest,
  ListReservationsResponseContent as Schemas_ListReservationsResponseContent,
  ListRouterInputsRequest as Schemas_ListRouterInputsRequest,
  ListRouterInputsResponseContent as Schemas_ListRouterInputsResponseContent,
  ListRouterNetworkInterfacesRequest as Schemas_ListRouterNetworkInterfacesRequest,
  ListRouterNetworkInterfacesResponseContent as Schemas_ListRouterNetworkInterfacesResponseContent,
  ListRouterOutputsRequest as Schemas_ListRouterOutputsRequest,
  ListRouterOutputsResponseContent as Schemas_ListRouterOutputsResponseContent,
  ListSourceEndpointsRequest as Schemas_ListSourceEndpointsRequest,
  ListSourceEndpointsResponseContent as Schemas_ListSourceEndpointsResponseContent,
  ListTagsForGlobalResourceRequest as Schemas_ListTagsForGlobalResourceRequest,
  ListTagsForGlobalResourceResponseContent as Schemas_ListTagsForGlobalResourceResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PurchaseOfferingRequest as Schemas_PurchaseOfferingRequest,
  PurchaseOfferingResponseContent as Schemas_PurchaseOfferingResponseContent,
  RegisterDestinationEndpointRequest as Schemas_RegisterDestinationEndpointRequest,
  RegisterDestinationEndpointResponseContent as Schemas_RegisterDestinationEndpointResponseContent,
  RegisterSourceEndpointRequest as Schemas_RegisterSourceEndpointRequest,
  RegisterSourceEndpointResponseContent as Schemas_RegisterSourceEndpointResponseContent,
  RemoveBridgeOutputRequest as Schemas_RemoveBridgeOutputRequest,
  RemoveBridgeOutputResponseContent as Schemas_RemoveBridgeOutputResponseContent,
  RemoveBridgeSourceRequest as Schemas_RemoveBridgeSourceRequest,
  RemoveBridgeSourceResponseContent as Schemas_RemoveBridgeSourceResponseContent,
  RemoveFlowMediaStreamRequest as Schemas_RemoveFlowMediaStreamRequest,
  RemoveFlowMediaStreamResponseContent as Schemas_RemoveFlowMediaStreamResponseContent,
  RemoveFlowOutputRequest as Schemas_RemoveFlowOutputRequest,
  RemoveFlowOutputResponseContent as Schemas_RemoveFlowOutputResponseContent,
  RemoveFlowSourceRequest as Schemas_RemoveFlowSourceRequest,
  RemoveFlowSourceResponseContent as Schemas_RemoveFlowSourceResponseContent,
  RemoveFlowVpcInterfaceRequest as Schemas_RemoveFlowVpcInterfaceRequest,
  RemoveFlowVpcInterfaceResponseContent as Schemas_RemoveFlowVpcInterfaceResponseContent,
  RestartRouterInputRequest as Schemas_RestartRouterInputRequest,
  RestartRouterInputResponseContent as Schemas_RestartRouterInputResponseContent,
  RestartRouterOutputRequest as Schemas_RestartRouterOutputRequest,
  RestartRouterOutputResponseContent as Schemas_RestartRouterOutputResponseContent,
  RevokeFlowEntitlementRequest as Schemas_RevokeFlowEntitlementRequest,
  RevokeFlowEntitlementResponseContent as Schemas_RevokeFlowEntitlementResponseContent,
  RouterInputServiceQuotaExceededException as Schemas_RouterInputServiceQuotaExceededException,
  RouterNetworkInterfaceServiceQuotaExceededException as Schemas_RouterNetworkInterfaceServiceQuotaExceededException,
  RouterOutputServiceQuotaExceededException as Schemas_RouterOutputServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  SourceEndpointServiceQuotaExceededException as Schemas_SourceEndpointServiceQuotaExceededException,
  StartFlowRequest as Schemas_StartFlowRequest,
  StartFlowResponseContent as Schemas_StartFlowResponseContent,
  StartRouterInputRequest as Schemas_StartRouterInputRequest,
  StartRouterInputResponseContent as Schemas_StartRouterInputResponseContent,
  StartRouterOutputRequest as Schemas_StartRouterOutputRequest,
  StartRouterOutputResponseContent as Schemas_StartRouterOutputResponseContent,
  StopFlowRequest as Schemas_StopFlowRequest,
  StopFlowResponseContent as Schemas_StopFlowResponseContent,
  StopRouterInputRequest as Schemas_StopRouterInputRequest,
  StopRouterInputResponseContent as Schemas_StopRouterInputResponseContent,
  StopRouterOutputRequest as Schemas_StopRouterOutputRequest,
  StopRouterOutputResponseContent as Schemas_StopRouterOutputResponseContent,
  TagGlobalResourceRequest as Schemas_TagGlobalResourceRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TakeRouterInputRequest as Schemas_TakeRouterInputRequest,
  TakeRouterInputResponseContent as Schemas_TakeRouterInputResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagGlobalResourceRequest as Schemas_UntagGlobalResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBridgeOutputRequest as Schemas_UpdateBridgeOutputRequest,
  UpdateBridgeOutputResponseContent as Schemas_UpdateBridgeOutputResponseContent,
  UpdateBridgeRequest as Schemas_UpdateBridgeRequest,
  UpdateBridgeResponseContent as Schemas_UpdateBridgeResponseContent,
  UpdateBridgeSourceRequest as Schemas_UpdateBridgeSourceRequest,
  UpdateBridgeSourceResponseContent as Schemas_UpdateBridgeSourceResponseContent,
  UpdateBridgeStateRequest as Schemas_UpdateBridgeStateRequest,
  UpdateBridgeStateResponseContent as Schemas_UpdateBridgeStateResponseContent,
  UpdateDestinationEndpointRequest as Schemas_UpdateDestinationEndpointRequest,
  UpdateDestinationEndpointResponseContent as Schemas_UpdateDestinationEndpointResponseContent,
  UpdateFlowEntitlementRequest as Schemas_UpdateFlowEntitlementRequest,
  UpdateFlowEntitlementResponseContent as Schemas_UpdateFlowEntitlementResponseContent,
  UpdateFlowMediaStreamRequest as Schemas_UpdateFlowMediaStreamRequest,
  UpdateFlowMediaStreamResponseContent as Schemas_UpdateFlowMediaStreamResponseContent,
  UpdateFlowOutputRequest as Schemas_UpdateFlowOutputRequest,
  UpdateFlowOutputResponseContent as Schemas_UpdateFlowOutputResponseContent,
  UpdateFlowRequest as Schemas_UpdateFlowRequest,
  UpdateFlowResponseContent as Schemas_UpdateFlowResponseContent,
  UpdateFlowSourceRequest as Schemas_UpdateFlowSourceRequest,
  UpdateFlowSourceResponseContent as Schemas_UpdateFlowSourceResponseContent,
  UpdateGatewayInstanceRequest as Schemas_UpdateGatewayInstanceRequest,
  UpdateGatewayInstanceResponseContent as Schemas_UpdateGatewayInstanceResponseContent,
  UpdateRouterInputRequest as Schemas_UpdateRouterInputRequest,
  UpdateRouterInputResponseContent as Schemas_UpdateRouterInputResponseContent,
  UpdateRouterNetworkInterfaceRequest as Schemas_UpdateRouterNetworkInterfaceRequest,
  UpdateRouterNetworkInterfaceResponseContent as Schemas_UpdateRouterNetworkInterfaceResponseContent,
  UpdateRouterOutputRequest as Schemas_UpdateRouterOutputRequest,
  UpdateRouterOutputResponseContent as Schemas_UpdateRouterOutputResponseContent,
  UpdateSourceEndpointRequest as Schemas_UpdateSourceEndpointRequest,
  UpdateSourceEndpointResponseContent as Schemas_UpdateSourceEndpointResponseContent,
} from "./schemas.js";

export const mediaConnectService: AwsServiceDefinition = {
  service: "com.amazonaws.mediaconnect#MediaConnect",
  version: "2018-11-14",
  protocol: "restJson1",
  signingName: "mediaconnect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconnect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconnect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconnect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconnect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconnect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconnect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconnect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconnect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconnect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconnect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconnect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconnect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconnect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconnect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconnect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconnect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconnect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconnect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconnect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconnect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconnect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconnect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconnect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconnect-fips.{region}.api.amazonwebservices.eu",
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

const mediaConnectErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const mediaConnectErrorConflictException = {
  name: "ConflictException",
  retryable: {},
  schema: Schemas_ConflictException,
};

const mediaConnectErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const mediaConnectErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: Schemas_InternalServerErrorException,
};

const mediaConnectErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const mediaConnectErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas_ServiceUnavailableException,
};

const mediaConnectErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {},
  schema: Schemas_TooManyRequestsException,
};

const mediaConnectErrorAddFlowOutputs420Exception = {
  name: "AddFlowOutputs420Exception",
  retryable: null,
  schema: Schemas_AddFlowOutputs420Exception,
};

const mediaConnectErrorCreateBridge420Exception = {
  name: "CreateBridge420Exception",
  retryable: null,
  schema: Schemas_CreateBridge420Exception,
};

const mediaConnectErrorCreateFlow420Exception = {
  name: "CreateFlow420Exception",
  retryable: null,
  schema: Schemas_CreateFlow420Exception,
};

const mediaConnectErrorCreateGateway420Exception = {
  name: "CreateGateway420Exception",
  retryable: null,
  schema: Schemas_CreateGateway420Exception,
};

const mediaConnectErrorRouterInputServiceQuotaExceededException = {
  name: "RouterInputServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_RouterInputServiceQuotaExceededException,
};

const mediaConnectErrorRouterNetworkInterfaceServiceQuotaExceededException = {
  name: "RouterNetworkInterfaceServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_RouterNetworkInterfaceServiceQuotaExceededException,
};

const mediaConnectErrorRouterOutputServiceQuotaExceededException = {
  name: "RouterOutputServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_RouterOutputServiceQuotaExceededException,
};

const mediaConnectErrorGrantFlowEntitlements420Exception = {
  name: "GrantFlowEntitlements420Exception",
  retryable: null,
  schema: Schemas_GrantFlowEntitlements420Exception,
};

const mediaConnectErrorDestinationEndpointServiceQuotaExceededException = {
  name: "DestinationEndpointServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_DestinationEndpointServiceQuotaExceededException,
};

const mediaConnectErrorSourceEndpointServiceQuotaExceededException = {
  name: "SourceEndpointServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_SourceEndpointServiceQuotaExceededException,
};

const addBridgeOutputsOperation = () =>
  ({
    name: "AddBridgeOutputs",
    method: "POST",
    path: "/v1/bridges/:BridgeArn/outputs",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_AddBridgeOutputsRequest.mapFields(
        FxStruct_pick(["BridgeArn"]),
      ),
      payload: Schemas_AddBridgeOutputsRequest.mapFields(
        FxStruct_pick(["outputs"]),
      ),
    },
    input: Schemas_AddBridgeOutputsRequest,
    output: Schemas_AddBridgeOutputsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const addBridgeSourcesOperation = () =>
  ({
    name: "AddBridgeSources",
    method: "POST",
    path: "/v1/bridges/:BridgeArn/sources",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_AddBridgeSourcesRequest.mapFields(
        FxStruct_pick(["BridgeArn"]),
      ),
      payload: Schemas_AddBridgeSourcesRequest.mapFields(
        FxStruct_pick(["sources"]),
      ),
    },
    input: Schemas_AddBridgeSourcesRequest,
    output: Schemas_AddBridgeSourcesResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const addFlowMediaStreamsOperation = () =>
  ({
    name: "AddFlowMediaStreams",
    method: "POST",
    path: "/v1/flows/:FlowArn/mediaStreams",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddFlowMediaStreamsRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
      payload: Schemas_AddFlowMediaStreamsRequest.mapFields(
        FxStruct_pick(["mediaStreams"]),
      ),
    },
    input: Schemas_AddFlowMediaStreamsRequest,
    output: Schemas_AddFlowMediaStreamsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const addFlowOutputsOperation = () =>
  ({
    name: "AddFlowOutputs",
    method: "POST",
    path: "/v1/flows/:FlowArn/outputs",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddFlowOutputsRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
      payload: Schemas_AddFlowOutputsRequest.mapFields(
        FxStruct_pick(["outputs"]),
      ),
    },
    input: Schemas_AddFlowOutputsRequest,
    output: Schemas_AddFlowOutputsResponseContent,
    errors: [
      mediaConnectErrorAddFlowOutputs420Exception,
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const addFlowSourcesOperation = () =>
  ({
    name: "AddFlowSources",
    method: "POST",
    path: "/v1/flows/:FlowArn/source",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddFlowSourcesRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
      payload: Schemas_AddFlowSourcesRequest.mapFields(
        FxStruct_pick(["sources"]),
      ),
    },
    input: Schemas_AddFlowSourcesRequest,
    output: Schemas_AddFlowSourcesResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const addFlowVpcInterfacesOperation = () =>
  ({
    name: "AddFlowVpcInterfaces",
    method: "POST",
    path: "/v1/flows/:FlowArn/vpcInterfaces",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddFlowVpcInterfacesRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
      payload: Schemas_AddFlowVpcInterfacesRequest.mapFields(
        FxStruct_pick(["vpcInterfaces"]),
      ),
    },
    input: Schemas_AddFlowVpcInterfacesRequest,
    output: Schemas_AddFlowVpcInterfacesResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const batchGetDestinationEndpointOperation = () =>
  ({
    name: "BatchGetDestinationEndpoint",
    method: "GET",
    path: "/v1/destinationEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_BatchGetDestinationEndpointRequest.mapFields(
        FxStruct_pick(["Arns"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: Schemas_BatchGetDestinationEndpointRequest,
    output: Schemas_BatchGetDestinationEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const batchGetRouterInputOperation = () =>
  ({
    name: "BatchGetRouterInput",
    method: "GET",
    path: "/v1/routerInputs",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_BatchGetRouterInputRequest.mapFields(
        FxStruct_pick(["Arns"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: Schemas_BatchGetRouterInputRequest,
    output: Schemas_BatchGetRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const batchGetRouterNetworkInterfaceOperation = () =>
  ({
    name: "BatchGetRouterNetworkInterface",
    method: "GET",
    path: "/v1/routerNetworkInterfaces",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_BatchGetRouterNetworkInterfaceRequest.mapFields(
        FxStruct_pick(["Arns"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: Schemas_BatchGetRouterNetworkInterfaceRequest,
    output: Schemas_BatchGetRouterNetworkInterfaceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const batchGetRouterOutputOperation = () =>
  ({
    name: "BatchGetRouterOutput",
    method: "GET",
    path: "/v1/routerOutputs",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_BatchGetRouterOutputRequest.mapFields(
        FxStruct_pick(["Arns"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: Schemas_BatchGetRouterOutputRequest,
    output: Schemas_BatchGetRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const batchGetSourceEndpointOperation = () =>
  ({
    name: "BatchGetSourceEndpoint",
    method: "GET",
    path: "/v1/sourceEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_BatchGetSourceEndpointRequest.mapFields(
        FxStruct_pick(["Arns"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: Schemas_BatchGetSourceEndpointRequest,
    output: Schemas_BatchGetSourceEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const connectEndpointsOperation = () =>
  ({
    name: "ConnectEndpoints",
    method: "PUT",
    path: "/v1/connectEndpoints/:DestinationEndpointArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_ConnectEndpointsRequest.mapFields(
        FxStruct_pick(["DestinationEndpointArn"]),
      ),
      payload: Schemas_ConnectEndpointsRequest.mapFields(
        FxStruct_pick(["sourceEndpointArn"]),
      ),
    },
    input: Schemas_ConnectEndpointsRequest,
    output: Schemas_ConnectEndpointsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const createBridgeOperation = () =>
  ({
    name: "CreateBridge",
    method: "POST",
    path: "/v1/bridges",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateBridgeRequest.mapFields(
        FxStruct_pick([
          "sourceFailoverConfig",
          "egressGatewayBridge",
          "ingressGatewayBridge",
          "outputs",
          "placementArn",
          "sources",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateBridgeRequest,
    output: Schemas_CreateBridgeResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorCreateBridge420Exception,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const createFlowOperation = () =>
  ({
    name: "CreateFlow",
    method: "POST",
    path: "/v1/flows",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateFlowRequest.mapFields(
        FxStruct_pick([
          "sourceFailoverConfig",
          "mediaStreams",
          "availabilityZone",
          "maintenance",
          "encodingConfig",
          "sources",
          "source",
          "name",
          "sourceMonitoringConfig",
          "vpcInterfaces",
          "flowTags",
          "entitlements",
          "ndiConfig",
          "outputs",
          "flowSize",
        ]),
      ),
    },
    input: Schemas_CreateFlowRequest,
    output: Schemas_CreateFlowResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorCreateFlow420Exception,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const createGatewayOperation = () =>
  ({
    name: "CreateGateway",
    method: "POST",
    path: "/v1/gateways",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateGatewayRequest.mapFields(
        FxStruct_pick(["networks", "egressCidrBlocks", "name"]),
      ),
    },
    input: Schemas_CreateGatewayRequest,
    output: Schemas_CreateGatewayResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorCreateGateway420Exception,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const createRouterInputOperation = () =>
  ({
    name: "CreateRouterInput",
    method: "POST",
    path: "/v1/routerInput",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRouterInputRequest.mapFields(
        FxStruct_pick([
          "routingScope",
          "contentQualityAnalysisConfiguration",
          "transitEncryption",
          "configuration",
          "tier",
          "regionName",
          "maximumBitrate",
          "availabilityZone",
          "maintenanceConfiguration",
          "clientToken",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateRouterInputRequest,
    output: Schemas_CreateRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorRouterInputServiceQuotaExceededException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const createRouterNetworkInterfaceOperation = () =>
  ({
    name: "CreateRouterNetworkInterface",
    method: "POST",
    path: "/v1/routerNetworkInterface",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRouterNetworkInterfaceRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "regionName",
          "clientToken",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateRouterNetworkInterfaceRequest,
    output: Schemas_CreateRouterNetworkInterfaceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorRouterNetworkInterfaceServiceQuotaExceededException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const createRouterOutputOperation = () =>
  ({
    name: "CreateRouterOutput",
    method: "POST",
    path: "/v1/routerOutput",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRouterOutputRequest.mapFields(
        FxStruct_pick([
          "routingScope",
          "configuration",
          "tier",
          "regionName",
          "maximumBitrate",
          "availabilityZone",
          "maintenanceConfiguration",
          "clientToken",
          "tags",
          "fabricConfiguration",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateRouterOutputRequest,
    output: Schemas_CreateRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorRouterOutputServiceQuotaExceededException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteBridgeOperation = () =>
  ({
    name: "DeleteBridge",
    method: "DELETE",
    path: "/v1/bridges/:BridgeArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBridgeRequest.mapFields(
        FxStruct_pick(["BridgeArn"]),
      ),
    },
    input: Schemas_DeleteBridgeRequest,
    output: Schemas_DeleteBridgeResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteFlowOperation = () =>
  ({
    name: "DeleteFlow",
    method: "DELETE",
    path: "/v1/flows/:FlowArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteFlowRequest.mapFields(FxStruct_pick(["FlowArn"])),
    },
    input: Schemas_DeleteFlowRequest,
    output: Schemas_DeleteFlowResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteGatewayOperation = () =>
  ({
    name: "DeleteGateway",
    method: "DELETE",
    path: "/v1/gateways/:GatewayArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGatewayRequest.mapFields(
        FxStruct_pick(["GatewayArn"]),
      ),
    },
    input: Schemas_DeleteGatewayRequest,
    output: Schemas_DeleteGatewayResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouterInputOperation = () =>
  ({
    name: "DeleteRouterInput",
    method: "DELETE",
    path: "/v1/routerInput/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRouterInputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteRouterInputRequest,
    output: Schemas_DeleteRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouterNetworkInterfaceOperation = () =>
  ({
    name: "DeleteRouterNetworkInterface",
    method: "DELETE",
    path: "/v1/routerNetworkInterface/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRouterNetworkInterfaceRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteRouterNetworkInterfaceRequest,
    output: Schemas_DeleteRouterNetworkInterfaceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouterOutputOperation = () =>
  ({
    name: "DeleteRouterOutput",
    method: "DELETE",
    path: "/v1/routerOutput/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRouterOutputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteRouterOutputRequest,
    output: Schemas_DeleteRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deregisterDestinationEndpointOperation = () =>
  ({
    name: "DeregisterDestinationEndpoint",
    method: "DELETE",
    path: "/v1/destinationEndpoint/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterDestinationEndpointRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeregisterDestinationEndpointRequest,
    output: Schemas_DeregisterDestinationEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deregisterGatewayInstanceOperation = () =>
  ({
    name: "DeregisterGatewayInstance",
    method: "DELETE",
    path: "/v1/gateway-instances/:GatewayInstanceArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeregisterGatewayInstanceRequest.mapFields(
        FxStruct_pick(["GatewayInstanceArn"]),
      ),
      query: Schemas_DeregisterGatewayInstanceRequest.mapFields(
        FxStruct_pick(["Force"]),
      ).pipe(
        FxSchema_encodeKeys({
          Force: "force",
        }),
      ),
    },
    input: Schemas_DeregisterGatewayInstanceRequest,
    output: Schemas_DeregisterGatewayInstanceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const deregisterSourceEndpointOperation = () =>
  ({
    name: "DeregisterSourceEndpoint",
    method: "DELETE",
    path: "/v1/sourceEndpoint/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterSourceEndpointRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeregisterSourceEndpointRequest,
    output: Schemas_DeregisterSourceEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeBridgeOperation = () =>
  ({
    name: "DescribeBridge",
    method: "GET",
    path: "/v1/bridges/:BridgeArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBridgeRequest.mapFields(
        FxStruct_pick(["BridgeArn"]),
      ),
    },
    input: Schemas_DescribeBridgeRequest,
    output: Schemas_DescribeBridgeResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeFlowOperation = () =>
  ({
    name: "DescribeFlow",
    method: "GET",
    path: "/v1/flows/:FlowArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeFlowRequest.mapFields(FxStruct_pick(["FlowArn"])),
    },
    input: Schemas_DescribeFlowRequest,
    output: Schemas_DescribeFlowResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeFlowSourceMetadataOperation = () =>
  ({
    name: "DescribeFlowSourceMetadata",
    method: "GET",
    path: "/v1/flows/:FlowArn/source-metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeFlowSourceMetadataRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
    },
    input: Schemas_DescribeFlowSourceMetadataRequest,
    output: Schemas_DescribeFlowSourceMetadataResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeFlowSourceThumbnailOperation = () =>
  ({
    name: "DescribeFlowSourceThumbnail",
    method: "GET",
    path: "/v1/flows/:FlowArn/source-thumbnail",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeFlowSourceThumbnailRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
    },
    input: Schemas_DescribeFlowSourceThumbnailRequest,
    output: Schemas_DescribeFlowSourceThumbnailResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeGatewayOperation = () =>
  ({
    name: "DescribeGateway",
    method: "GET",
    path: "/v1/gateways/:GatewayArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeGatewayRequest.mapFields(
        FxStruct_pick(["GatewayArn"]),
      ),
    },
    input: Schemas_DescribeGatewayRequest,
    output: Schemas_DescribeGatewayResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeGatewayInstanceOperation = () =>
  ({
    name: "DescribeGatewayInstance",
    method: "GET",
    path: "/v1/gateway-instances/:GatewayInstanceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeGatewayInstanceRequest.mapFields(
        FxStruct_pick(["GatewayInstanceArn"]),
      ),
    },
    input: Schemas_DescribeGatewayInstanceRequest,
    output: Schemas_DescribeGatewayInstanceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeOfferingOperation = () =>
  ({
    name: "DescribeOffering",
    method: "GET",
    path: "/v1/offerings/:OfferingArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeOfferingRequest.mapFields(
        FxStruct_pick(["OfferingArn"]),
      ),
    },
    input: Schemas_DescribeOfferingRequest,
    output: Schemas_DescribeOfferingResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const describeReservationOperation = () =>
  ({
    name: "DescribeReservation",
    method: "GET",
    path: "/v1/reservations/:ReservationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeReservationRequest.mapFields(
        FxStruct_pick(["ReservationArn"]),
      ),
    },
    input: Schemas_DescribeReservationRequest,
    output: Schemas_DescribeReservationResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const disconnectEndpointsOperation = () =>
  ({
    name: "DisconnectEndpoints",
    method: "PUT",
    path: "/v1/disconnectEndpoints/:DestinationEndpointArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DisconnectEndpointsRequest.mapFields(
        FxStruct_pick(["DestinationEndpointArn"]),
      ),
      payload: Schemas_DisconnectEndpointsRequest.mapFields(
        FxStruct_pick(["sourceEndpointArn"]),
      ),
    },
    input: Schemas_DisconnectEndpointsRequest,
    output: Schemas_DisconnectEndpointsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getDestinationEndpointOperation = () =>
  ({
    name: "GetDestinationEndpoint",
    method: "GET",
    path: "/v1/destinationEndpoint/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDestinationEndpointRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetDestinationEndpointRequest,
    output: Schemas_GetDestinationEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getRouterInputOperation = () =>
  ({
    name: "GetRouterInput",
    method: "GET",
    path: "/v1/routerInput/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouterInputRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_GetRouterInputRequest,
    output: Schemas_GetRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getRouterInputSourceMetadataOperation = () =>
  ({
    name: "GetRouterInputSourceMetadata",
    method: "GET",
    path: "/v1/routerInput/:Arn/source-metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouterInputSourceMetadataRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetRouterInputSourceMetadataRequest,
    output: Schemas_GetRouterInputSourceMetadataResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getRouterInputThumbnailOperation = () =>
  ({
    name: "GetRouterInputThumbnail",
    method: "GET",
    path: "/v1/routerInput/:Arn/thumbnail",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouterInputThumbnailRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetRouterInputThumbnailRequest,
    output: Schemas_GetRouterInputThumbnailResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getRouterNetworkInterfaceOperation = () =>
  ({
    name: "GetRouterNetworkInterface",
    method: "GET",
    path: "/v1/routerNetworkInterface/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouterNetworkInterfaceRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetRouterNetworkInterfaceRequest,
    output: Schemas_GetRouterNetworkInterfaceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getRouterOutputOperation = () =>
  ({
    name: "GetRouterOutput",
    method: "GET",
    path: "/v1/routerOutput/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouterOutputRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_GetRouterOutputRequest,
    output: Schemas_GetRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const getSourceEndpointOperation = () =>
  ({
    name: "GetSourceEndpoint",
    method: "GET",
    path: "/v1/sourceEndpoint/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSourceEndpointRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetSourceEndpointRequest,
    output: Schemas_GetSourceEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const grantFlowEntitlementsOperation = () =>
  ({
    name: "GrantFlowEntitlements",
    method: "POST",
    path: "/v1/flows/:FlowArn/entitlements",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GrantFlowEntitlementsRequest.mapFields(
        FxStruct_pick(["FlowArn"]),
      ),
      payload: Schemas_GrantFlowEntitlementsRequest.mapFields(
        FxStruct_pick(["entitlements"]),
      ),
    },
    input: Schemas_GrantFlowEntitlementsRequest,
    output: Schemas_GrantFlowEntitlementsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorGrantFlowEntitlements420Exception,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listBridgesOperation = () =>
  ({
    name: "ListBridges",
    method: "GET",
    path: "/v1/bridges",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBridgesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "FilterArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          FilterArn: "filterArn",
        }),
      ),
    },
    input: Schemas_ListBridgesRequest,
    output: Schemas_ListBridgesResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listDestinationEndpointsOperation = () =>
  ({
    name: "ListDestinationEndpoints",
    method: "POST",
    path: "/v1/destinationEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDestinationEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListDestinationEndpointsRequest.mapFields(
        FxStruct_pick(["filters"]),
      ),
    },
    input: Schemas_ListDestinationEndpointsRequest,
    output: Schemas_ListDestinationEndpointsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listEntitlementsOperation = () =>
  ({
    name: "ListEntitlements",
    method: "GET",
    path: "/v1/entitlements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEntitlementsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEntitlementsRequest,
    output: Schemas_ListEntitlementsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listFlowsOperation = () =>
  ({
    name: "ListFlows",
    method: "GET",
    path: "/v1/flows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFlowsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListFlowsRequest,
    output: Schemas_ListFlowsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listGatewayInstancesOperation = () =>
  ({
    name: "ListGatewayInstances",
    method: "GET",
    path: "/v1/gateway-instances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGatewayInstancesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "FilterArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          FilterArn: "filterArn",
        }),
      ),
    },
    input: Schemas_ListGatewayInstancesRequest,
    output: Schemas_ListGatewayInstancesResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listGatewaysOperation = () =>
  ({
    name: "ListGateways",
    method: "GET",
    path: "/v1/gateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGatewaysRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListGatewaysRequest,
    output: Schemas_ListGatewaysResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listOfferingsOperation = () =>
  ({
    name: "ListOfferings",
    method: "GET",
    path: "/v1/offerings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOfferingsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListOfferingsRequest,
    output: Schemas_ListOfferingsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listReservationsOperation = () =>
  ({
    name: "ListReservations",
    method: "GET",
    path: "/v1/reservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReservationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListReservationsRequest,
    output: Schemas_ListReservationsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listRouterInputsOperation = () =>
  ({
    name: "ListRouterInputs",
    method: "POST",
    path: "/v1/routerInputs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRouterInputsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListRouterInputsRequest.mapFields(
        FxStruct_pick(["filters"]),
      ),
    },
    input: Schemas_ListRouterInputsRequest,
    output: Schemas_ListRouterInputsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listRouterNetworkInterfacesOperation = () =>
  ({
    name: "ListRouterNetworkInterfaces",
    method: "POST",
    path: "/v1/routerNetworkInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRouterNetworkInterfacesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListRouterNetworkInterfacesRequest.mapFields(
        FxStruct_pick(["filters"]),
      ),
    },
    input: Schemas_ListRouterNetworkInterfacesRequest,
    output: Schemas_ListRouterNetworkInterfacesResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listRouterOutputsOperation = () =>
  ({
    name: "ListRouterOutputs",
    method: "POST",
    path: "/v1/routerOutputs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRouterOutputsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListRouterOutputsRequest.mapFields(
        FxStruct_pick(["filters"]),
      ),
    },
    input: Schemas_ListRouterOutputsRequest,
    output: Schemas_ListRouterOutputsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listSourceEndpointsOperation = () =>
  ({
    name: "ListSourceEndpoints",
    method: "POST",
    path: "/v1/sourceEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSourceEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListSourceEndpointsRequest.mapFields(
        FxStruct_pick(["filters"]),
      ),
    },
    input: Schemas_ListSourceEndpointsRequest,
    output: Schemas_ListSourceEndpointsResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForGlobalResourceOperation = () =>
  ({
    name: "ListTagsForGlobalResource",
    method: "GET",
    path: "/tags/global/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForGlobalResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForGlobalResourceRequest,
    output: Schemas_ListTagsForGlobalResourceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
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
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
    ],
  }) as const;

const purchaseOfferingOperation = () =>
  ({
    name: "PurchaseOffering",
    method: "POST",
    path: "/v1/offerings/:OfferingArn",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PurchaseOfferingRequest.mapFields(
        FxStruct_pick(["OfferingArn"]),
      ),
      payload: Schemas_PurchaseOfferingRequest.mapFields(
        FxStruct_pick(["start", "reservationName"]),
      ),
    },
    input: Schemas_PurchaseOfferingRequest,
    output: Schemas_PurchaseOfferingResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const registerDestinationEndpointOperation = () =>
  ({
    name: "RegisterDestinationEndpoint",
    method: "POST",
    path: "/v1/destinationEndpoint",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_RegisterDestinationEndpointRequest.mapFields(
        FxStruct_pick([
          "description",
          "configuration",
          "regionName",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_RegisterDestinationEndpointRequest,
    output: Schemas_RegisterDestinationEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorDestinationEndpointServiceQuotaExceededException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const registerSourceEndpointOperation = () =>
  ({
    name: "RegisterSourceEndpoint",
    method: "POST",
    path: "/v1/sourceEndpoint",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_RegisterSourceEndpointRequest.mapFields(
        FxStruct_pick([
          "description",
          "configuration",
          "regionName",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_RegisterSourceEndpointRequest,
    output: Schemas_RegisterSourceEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorSourceEndpointServiceQuotaExceededException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const removeBridgeOutputOperation = () =>
  ({
    name: "RemoveBridgeOutput",
    method: "DELETE",
    path: "/v1/bridges/:BridgeArn/outputs/:OutputName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RemoveBridgeOutputRequest.mapFields(
        FxStruct_pick(["BridgeArn", "OutputName"]),
      ),
    },
    input: Schemas_RemoveBridgeOutputRequest,
    output: Schemas_RemoveBridgeOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const removeBridgeSourceOperation = () =>
  ({
    name: "RemoveBridgeSource",
    method: "DELETE",
    path: "/v1/bridges/:BridgeArn/sources/:SourceName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RemoveBridgeSourceRequest.mapFields(
        FxStruct_pick(["BridgeArn", "SourceName"]),
      ),
    },
    input: Schemas_RemoveBridgeSourceRequest,
    output: Schemas_RemoveBridgeSourceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const removeFlowMediaStreamOperation = () =>
  ({
    name: "RemoveFlowMediaStream",
    method: "DELETE",
    path: "/v1/flows/:FlowArn/mediaStreams/:MediaStreamName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveFlowMediaStreamRequest.mapFields(
        FxStruct_pick(["MediaStreamName", "FlowArn"]),
      ),
    },
    input: Schemas_RemoveFlowMediaStreamRequest,
    output: Schemas_RemoveFlowMediaStreamResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const removeFlowOutputOperation = () =>
  ({
    name: "RemoveFlowOutput",
    method: "DELETE",
    path: "/v1/flows/:FlowArn/outputs/:OutputArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RemoveFlowOutputRequest.mapFields(
        FxStruct_pick(["OutputArn", "FlowArn"]),
      ),
    },
    input: Schemas_RemoveFlowOutputRequest,
    output: Schemas_RemoveFlowOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const removeFlowSourceOperation = () =>
  ({
    name: "RemoveFlowSource",
    method: "DELETE",
    path: "/v1/flows/:FlowArn/source/:SourceArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RemoveFlowSourceRequest.mapFields(
        FxStruct_pick(["SourceArn", "FlowArn"]),
      ),
    },
    input: Schemas_RemoveFlowSourceRequest,
    output: Schemas_RemoveFlowSourceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const removeFlowVpcInterfaceOperation = () =>
  ({
    name: "RemoveFlowVpcInterface",
    method: "DELETE",
    path: "/v1/flows/:FlowArn/vpcInterfaces/:VpcInterfaceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveFlowVpcInterfaceRequest.mapFields(
        FxStruct_pick(["VpcInterfaceName", "FlowArn"]),
      ),
    },
    input: Schemas_RemoveFlowVpcInterfaceRequest,
    output: Schemas_RemoveFlowVpcInterfaceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const restartRouterInputOperation = () =>
  ({
    name: "RestartRouterInput",
    method: "POST",
    path: "/v1/routerInput/restart/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RestartRouterInputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_RestartRouterInputRequest,
    output: Schemas_RestartRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const restartRouterOutputOperation = () =>
  ({
    name: "RestartRouterOutput",
    method: "POST",
    path: "/v1/routerOutput/restart/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RestartRouterOutputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_RestartRouterOutputRequest,
    output: Schemas_RestartRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const revokeFlowEntitlementOperation = () =>
  ({
    name: "RevokeFlowEntitlement",
    method: "DELETE",
    path: "/v1/flows/:FlowArn/entitlements/:EntitlementArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_RevokeFlowEntitlementRequest.mapFields(
        FxStruct_pick(["EntitlementArn", "FlowArn"]),
      ),
    },
    input: Schemas_RevokeFlowEntitlementRequest,
    output: Schemas_RevokeFlowEntitlementResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const startFlowOperation = () =>
  ({
    name: "StartFlow",
    method: "POST",
    path: "/v1/flows/start/:FlowArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartFlowRequest.mapFields(FxStruct_pick(["FlowArn"])),
    },
    input: Schemas_StartFlowRequest,
    output: Schemas_StartFlowResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const startRouterInputOperation = () =>
  ({
    name: "StartRouterInput",
    method: "POST",
    path: "/v1/routerInput/start/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartRouterInputRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_StartRouterInputRequest,
    output: Schemas_StartRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const startRouterOutputOperation = () =>
  ({
    name: "StartRouterOutput",
    method: "POST",
    path: "/v1/routerOutput/start/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartRouterOutputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_StartRouterOutputRequest,
    output: Schemas_StartRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const stopFlowOperation = () =>
  ({
    name: "StopFlow",
    method: "POST",
    path: "/v1/flows/stop/:FlowArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopFlowRequest.mapFields(FxStruct_pick(["FlowArn"])),
    },
    input: Schemas_StopFlowRequest,
    output: Schemas_StopFlowResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const stopRouterInputOperation = () =>
  ({
    name: "StopRouterInput",
    method: "POST",
    path: "/v1/routerInput/stop/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopRouterInputRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_StopRouterInputRequest,
    output: Schemas_StopRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const stopRouterOutputOperation = () =>
  ({
    name: "StopRouterOutput",
    method: "POST",
    path: "/v1/routerOutput/stop/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopRouterOutputRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_StopRouterOutputRequest,
    output: Schemas_StopRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const tagGlobalResourceOperation = () =>
  ({
    name: "TagGlobalResource",
    method: "POST",
    path: "/tags/global/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagGlobalResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagGlobalResourceRequest.mapFields(
        FxStruct_pick(["tags"]),
      ),
    },
    input: Schemas_TagGlobalResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
    ],
  }) as const;

const takeRouterInputOperation = () =>
  ({
    name: "TakeRouterInput",
    method: "PUT",
    path: "/v1/routerOutput/takeRouterInput/:RouterOutputArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_TakeRouterInputRequest.mapFields(
        FxStruct_pick(["RouterOutputArn"]),
      ),
      payload: Schemas_TakeRouterInputRequest.mapFields(
        FxStruct_pick(["routerInputArn"]),
      ),
    },
    input: Schemas_TakeRouterInputRequest,
    output: Schemas_TakeRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const untagGlobalResourceOperation = () =>
  ({
    name: "UntagGlobalResource",
    method: "DELETE",
    path: "/tags/global/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagGlobalResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagGlobalResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagGlobalResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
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
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
    ],
  }) as const;

const updateBridgeOperation = () =>
  ({
    name: "UpdateBridge",
    method: "PUT",
    path: "/v1/bridges/:BridgeArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBridgeRequest.mapFields(
        FxStruct_pick(["BridgeArn"]),
      ),
      payload: Schemas_UpdateBridgeRequest.mapFields(
        FxStruct_pick([
          "sourceFailoverConfig",
          "egressGatewayBridge",
          "ingressGatewayBridge",
        ]),
      ),
    },
    input: Schemas_UpdateBridgeRequest,
    output: Schemas_UpdateBridgeResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateBridgeOutputOperation = () =>
  ({
    name: "UpdateBridgeOutput",
    method: "PUT",
    path: "/v1/bridges/:BridgeArn/outputs/:OutputName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBridgeOutputRequest.mapFields(
        FxStruct_pick(["BridgeArn", "OutputName"]),
      ),
      payload: Schemas_UpdateBridgeOutputRequest.mapFields(
        FxStruct_pick(["networkOutput"]),
      ),
    },
    input: Schemas_UpdateBridgeOutputRequest,
    output: Schemas_UpdateBridgeOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateBridgeSourceOperation = () =>
  ({
    name: "UpdateBridgeSource",
    method: "PUT",
    path: "/v1/bridges/:BridgeArn/sources/:SourceName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBridgeSourceRequest.mapFields(
        FxStruct_pick(["BridgeArn", "SourceName"]),
      ),
      payload: Schemas_UpdateBridgeSourceRequest.mapFields(
        FxStruct_pick(["networkSource", "flowSource"]),
      ),
    },
    input: Schemas_UpdateBridgeSourceRequest,
    output: Schemas_UpdateBridgeSourceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateBridgeStateOperation = () =>
  ({
    name: "UpdateBridgeState",
    method: "PUT",
    path: "/v1/bridges/:BridgeArn/state",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBridgeStateRequest.mapFields(
        FxStruct_pick(["BridgeArn"]),
      ),
      payload: Schemas_UpdateBridgeStateRequest.mapFields(
        FxStruct_pick(["desiredState"]),
      ),
    },
    input: Schemas_UpdateBridgeStateRequest,
    output: Schemas_UpdateBridgeStateResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateDestinationEndpointOperation = () =>
  ({
    name: "UpdateDestinationEndpoint",
    method: "PUT",
    path: "/v1/destinationEndpoint/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateDestinationEndpointRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateDestinationEndpointRequest.mapFields(
        FxStruct_pick(["description", "configuration"]),
      ),
    },
    input: Schemas_UpdateDestinationEndpointRequest,
    output: Schemas_UpdateDestinationEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateFlowOperation = () =>
  ({
    name: "UpdateFlow",
    method: "PUT",
    path: "/v1/flows/:FlowArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateFlowRequest.mapFields(FxStruct_pick(["FlowArn"])),
      payload: Schemas_UpdateFlowRequest.mapFields(
        FxStruct_pick([
          "sourceMonitoringConfig",
          "sourceFailoverConfig",
          "ndiConfig",
          "maintenance",
          "encodingConfig",
          "flowSize",
        ]),
      ),
    },
    input: Schemas_UpdateFlowRequest,
    output: Schemas_UpdateFlowResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateFlowEntitlementOperation = () =>
  ({
    name: "UpdateFlowEntitlement",
    method: "PUT",
    path: "/v1/flows/:FlowArn/entitlements/:EntitlementArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateFlowEntitlementRequest.mapFields(
        FxStruct_pick(["EntitlementArn", "FlowArn"]),
      ),
      payload: Schemas_UpdateFlowEntitlementRequest.mapFields(
        FxStruct_pick([
          "description",
          "encryption",
          "subscribers",
          "entitlementStatus",
        ]),
      ),
    },
    input: Schemas_UpdateFlowEntitlementRequest,
    output: Schemas_UpdateFlowEntitlementResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateFlowMediaStreamOperation = () =>
  ({
    name: "UpdateFlowMediaStream",
    method: "PUT",
    path: "/v1/flows/:FlowArn/mediaStreams/:MediaStreamName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateFlowMediaStreamRequest.mapFields(
        FxStruct_pick(["MediaStreamName", "FlowArn"]),
      ),
      payload: Schemas_UpdateFlowMediaStreamRequest.mapFields(
        FxStruct_pick([
          "mediaStreamType",
          "description",
          "attributes",
          "clockRate",
          "videoFormat",
        ]),
      ),
    },
    input: Schemas_UpdateFlowMediaStreamRequest,
    output: Schemas_UpdateFlowMediaStreamResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateFlowOutputOperation = () =>
  ({
    name: "UpdateFlowOutput",
    method: "PUT",
    path: "/v1/flows/:FlowArn/outputs/:OutputArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateFlowOutputRequest.mapFields(
        FxStruct_pick(["OutputArn", "FlowArn"]),
      ),
      payload: Schemas_UpdateFlowOutputRequest.mapFields(
        FxStruct_pick([
          "destination",
          "smoothingLatency",
          "streamId",
          "description",
          "senderIpAddress",
          "ndiSpeedHqQuality",
          "port",
          "remoteId",
          "ndiAudioReferenceLevel",
          "mediaStreamOutputConfigurations",
          "encryption",
          "senderControlPort",
          "routerIntegrationState",
          "outputStatus",
          "vpcInterfaceAttachment",
          "ndiOutputTimecodeSource",
          "minLatency",
          "routerIntegrationTransitEncryption",
          "protocol",
          "ndiProgramName",
          "maxLatency",
          "cidrAllowList",
        ]),
      ),
    },
    input: Schemas_UpdateFlowOutputRequest,
    output: Schemas_UpdateFlowOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateFlowSourceOperation = () =>
  ({
    name: "UpdateFlowSource",
    method: "PUT",
    path: "/v1/flows/:FlowArn/source/:SourceArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateFlowSourceRequest.mapFields(
        FxStruct_pick(["SourceArn", "FlowArn"]),
      ),
      payload: Schemas_UpdateFlowSourceRequest.mapFields(
        FxStruct_pick([
          "maxSyncBuffer",
          "streamId",
          "description",
          "senderIpAddress",
          "routerIntegrationTransitDecryption",
          "mediaStreamSourceConfigurations",
          "ingestPort",
          "senderControlPort",
          "decryption",
          "routerIntegrationState",
          "gatewayBridgeSource",
          "sourceListenerAddress",
          "sourceListenerPort",
          "whitelistCidr",
          "ndiSourceSettings",
          "entitlementArn",
          "minLatency",
          "vpcInterfaceName",
          "maxBitrate",
          "protocol",
          "maxLatency",
        ]),
      ),
    },
    input: Schemas_UpdateFlowSourceRequest,
    output: Schemas_UpdateFlowSourceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateGatewayInstanceOperation = () =>
  ({
    name: "UpdateGatewayInstance",
    method: "PUT",
    path: "/v1/gateway-instances/:GatewayInstanceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGatewayInstanceRequest.mapFields(
        FxStruct_pick(["GatewayInstanceArn"]),
      ),
      payload: Schemas_UpdateGatewayInstanceRequest.mapFields(
        FxStruct_pick(["bridgePlacement"]),
      ),
    },
    input: Schemas_UpdateGatewayInstanceRequest,
    output: Schemas_UpdateGatewayInstanceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateRouterInputOperation = () =>
  ({
    name: "UpdateRouterInput",
    method: "PUT",
    path: "/v1/routerInput/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRouterInputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateRouterInputRequest.mapFields(
        FxStruct_pick([
          "routingScope",
          "contentQualityAnalysisConfiguration",
          "transitEncryption",
          "configuration",
          "tier",
          "maximumBitrate",
          "maintenanceConfiguration",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateRouterInputRequest,
    output: Schemas_UpdateRouterInputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateRouterNetworkInterfaceOperation = () =>
  ({
    name: "UpdateRouterNetworkInterface",
    method: "PUT",
    path: "/v1/routerNetworkInterface/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRouterNetworkInterfaceRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateRouterNetworkInterfaceRequest.mapFields(
        FxStruct_pick(["configuration", "name"]),
      ),
    },
    input: Schemas_UpdateRouterNetworkInterfaceRequest,
    output: Schemas_UpdateRouterNetworkInterfaceResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateRouterOutputOperation = () =>
  ({
    name: "UpdateRouterOutput",
    method: "PUT",
    path: "/v1/routerOutput/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRouterOutputRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateRouterOutputRequest.mapFields(
        FxStruct_pick([
          "routingScope",
          "configuration",
          "tier",
          "maximumBitrate",
          "maintenanceConfiguration",
          "fabricConfiguration",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateRouterOutputRequest,
    output: Schemas_UpdateRouterOutputResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

const updateSourceEndpointOperation = () =>
  ({
    name: "UpdateSourceEndpoint",
    method: "PUT",
    path: "/v1/sourceEndpoint/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateSourceEndpointRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateSourceEndpointRequest.mapFields(
        FxStruct_pick(["description", "configuration"]),
      ),
    },
    input: Schemas_UpdateSourceEndpointRequest,
    output: Schemas_UpdateSourceEndpointResponseContent,
    errors: [
      mediaConnectErrorBadRequestException,
      mediaConnectErrorConflictException,
      mediaConnectErrorForbiddenException,
      mediaConnectErrorInternalServerErrorException,
      mediaConnectErrorNotFoundException,
      mediaConnectErrorServiceUnavailableException,
      mediaConnectErrorTooManyRequestsException,
    ],
  }) as const;

/** Adds outputs to an existing bridge. */
export const makeAddBridgeOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addBridgeOutputsOperation()),
  );

/** Adds sources to an existing bridge. */
export const makeAddBridgeSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addBridgeSourcesOperation()),
  );

/** Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol. */
export const makeAddFlowMediaStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowMediaStreamsOperation()),
  );

/** Adds outputs to an existing flow. You can create up to 50 outputs per flow. */
export const makeAddFlowOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowOutputsOperation()),
  );

/** Adds sources to a flow. */
export const makeAddFlowSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowSourcesOperation()),
  );

/** Adds VPC interfaces to a flow. */
export const makeAddFlowVpcInterfaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowVpcInterfacesOperation()),
  );

/** Retrieves information about multiple destination endpoints in a single request. */
export const makeBatchGetDestinationEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      batchGetDestinationEndpointOperation(),
    ),
  );

/** Retrieves information about multiple router inputs in AWS Elemental MediaConnect. */
export const makeBatchGetRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(batchGetRouterInputOperation()),
  );

/** Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect. */
export const makeBatchGetRouterNetworkInterface = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      batchGetRouterNetworkInterfaceOperation(),
    ),
  );

/** Retrieves information about multiple router outputs in AWS Elemental MediaConnect. */
export const makeBatchGetRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(batchGetRouterOutputOperation()),
  );

/** Retrieves information about multiple source endpoints in a single request. */
export const makeBatchGetSourceEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(batchGetSourceEndpointOperation()),
  );

/** Connects a source endpoint to a destination endpoint. */
export const makeConnectEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(connectEndpointsOperation()),
  );

/** Creates a new bridge. The request must include one source. */
export const makeCreateBridge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createBridgeOperation()),
  );

/** Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50). */
export const makeCreateFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createFlowOperation()),
  );

/** Creates a new gateway. The request must include at least one network (up to four). */
export const makeCreateGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createGatewayOperation()),
  );

/** Creates a new router input in AWS Elemental MediaConnect. */
export const makeCreateRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createRouterInputOperation()),
  );

/** Creates a new router network interface in AWS Elemental MediaConnect. */
export const makeCreateRouterNetworkInterface = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      createRouterNetworkInterfaceOperation(),
    ),
  );

/** Creates a new router output in AWS Elemental MediaConnect. */
export const makeCreateRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createRouterOutputOperation()),
  );

/** Deletes a bridge. Before you can delete a bridge, you must stop the bridge. */
export const makeDeleteBridge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteBridgeOperation()),
  );

/** Deletes a flow. Before you can delete a flow, you must stop the flow. */
export const makeDeleteFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteFlowOperation()),
  );

/** Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges. */
export const makeDeleteGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteGatewayOperation()),
  );

/** Deletes a router input from AWS Elemental MediaConnect. */
export const makeDeleteRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteRouterInputOperation()),
  );

/** Deletes a router network interface from AWS Elemental MediaConnect. */
export const makeDeleteRouterNetworkInterface = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      deleteRouterNetworkInterfaceOperation(),
    ),
  );

/** Deletes a router output from AWS Elemental MediaConnect. */
export const makeDeleteRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteRouterOutputOperation()),
  );

/** Deregisters a destination endpoint from MediaConnect. */
export const makeDeregisterDestinationEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      deregisterDestinationEndpointOperation(),
    ),
  );

/** Deregisters an instance. Before you deregister an instance, all bridges running on the instance must be stopped. If you want to deregister an instance without stopping the bridges, you must use the --force option. */
export const makeDeregisterGatewayInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      deregisterGatewayInstanceOperation(),
    ),
  );

/** Deregisters a source endpoint from MediaConnect. */
export const makeDeregisterSourceEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deregisterSourceEndpointOperation()),
  );

/** Displays the details of a bridge. */
export const makeDescribeBridge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeBridgeOperation()),
  );

/** Displays the details of a flow. The response includes the flow Amazon Resource Name (ARN), name, and Availability Zone, as well as details about the source, outputs, and entitlements. */
export const makeDescribeFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeFlowOperation()),
  );

/** The DescribeFlowSourceMetadata API is used to view information about the flow's source transport stream and programs. This API displays status messages about the flow's source as well as details about the program's video, audio, and other data. */
export const makeDescribeFlowSourceMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      describeFlowSourceMetadataOperation(),
    ),
  );

/** Describes the thumbnail for the flow source. */
export const makeDescribeFlowSourceThumbnail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      describeFlowSourceThumbnailOperation(),
    ),
  );

/** Displays the details of a gateway. The response includes the gateway Amazon Resource Name (ARN), name, and CIDR blocks, as well as details about the networks. */
export const makeDescribeGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeGatewayOperation()),
  );

/** Displays the details of an instance. */
export const makeDescribeGatewayInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeGatewayInstanceOperation()),
  );

/** Displays the details of an offering. The response includes the offering description, duration, outbound bandwidth, price, and Amazon Resource Name (ARN). */
export const makeDescribeOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeOfferingOperation()),
  );

/** Displays the details of a reservation. The response includes the reservation name, state, start date and time, and the details of the offering that make up the rest of the reservation (such as price, duration, and outbound bandwidth). */
export const makeDescribeReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeReservationOperation()),
  );

/** Disconnects a source endpoint from a destination endpoint. */
export const makeDisconnectEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(disconnectEndpointsOperation()),
  );

/** Retrieves information about a destination endpoint. */
export const makeGetDestinationEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getDestinationEndpointOperation()),
  );

/** Retrieves information about a specific router input in AWS Elemental MediaConnect. */
export const makeGetRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getRouterInputOperation()),
  );

/** Retrieves detailed metadata information about a specific router input source, including stream details and connection state. */
export const makeGetRouterInputSourceMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      getRouterInputSourceMetadataOperation(),
    ),
  );

/** Retrieves the thumbnail for a router input in AWS Elemental MediaConnect. */
export const makeGetRouterInputThumbnail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getRouterInputThumbnailOperation()),
  );

/** Retrieves information about a specific router network interface in AWS Elemental MediaConnect. */
export const makeGetRouterNetworkInterface = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      getRouterNetworkInterfaceOperation(),
    ),
  );

/** Retrieves information about a specific router output in AWS Elemental MediaConnect. */
export const makeGetRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getRouterOutputOperation()),
  );

/** Retrieves information about a source endpoint. */
export const makeGetSourceEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getSourceEndpointOperation()),
  );

/** Grants entitlements to an existing flow. */
export const makeGrantFlowEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(grantFlowEntitlementsOperation()),
  );

/** Displays a list of bridges that are associated with this account and an optionally specified Amazon Resource Name (ARN). This request returns a paginated result. This call returns one page. Use listBridgesPages to read subsequent pages. */
export const makeListBridges = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listBridgesOperation()),
  );

/** Retrieves a list of the destination endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results. This call returns one page. Use listDestinationEndpointsPages to read subsequent pages. */
export const makeListDestinationEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listDestinationEndpointsOperation()),
  );

/** Displays a list of all entitlements that have been granted to this account. This request returns 20 results per page. This call returns one page. Use listEntitlementsPages to read subsequent pages. */
export const makeListEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listEntitlementsOperation()),
  );

/** Displays a list of flows that are associated with this account. This request returns a paginated result. This call returns one page. Use listFlowsPages to read subsequent pages. */
export const makeListFlows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listFlowsOperation()),
  );

/** Displays a list of instances associated with the Amazon Web Services account. This request returns a paginated result. You can use the filterArn property to display only the instances associated with the selected Gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewayInstancesPages to read subsequent pages. */
export const makeListGatewayInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listGatewayInstancesOperation()),
  );

/** Displays a list of gateways that are associated with this account. This request returns a paginated result. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listGatewaysOperation()),
  );

/** Displays a list of all offerings that are available to this account in the current Amazon Web Services Region. If you have an active reservation (which means you've purchased an offering that has already started and hasn't expired yet), your account isn't eligible for other offerings. This call returns one page. Use listOfferingsPages to read subsequent pages. */
export const makeListOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listOfferingsOperation()),
  );

/** Displays a list of all reservations that have been purchased by this account in the current Amazon Web Services Region. This list includes all reservations in all states (such as active and expired). This call returns one page. Use listReservationsPages to read subsequent pages. */
export const makeListReservations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listReservationsOperation()),
  );

/** Retrieves a list of router inputs in AWS Elemental MediaConnect. This call returns one page. Use listRouterInputsPages to read subsequent pages. */
export const makeListRouterInputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listRouterInputsOperation()),
  );

/** Retrieves a list of router network interfaces in AWS Elemental MediaConnect. This call returns one page. Use listRouterNetworkInterfacesPages to read subsequent pages. */
export const makeListRouterNetworkInterfaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      listRouterNetworkInterfacesOperation(),
    ),
  );

/** Retrieves a list of router outputs in AWS Elemental MediaConnect. This call returns one page. Use listRouterOutputsPages to read subsequent pages. */
export const makeListRouterOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listRouterOutputsOperation()),
  );

/** Retrieves a list of the source endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results. This call returns one page. Use listSourceEndpointsPages to read subsequent pages. */
export const makeListSourceEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listSourceEndpointsOperation()),
  );

/** Lists the tags associated with a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. */
export const makeListTagsForGlobalResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      listTagsForGlobalResourceOperation(),
    ),
  );

/** List all tags on a MediaConnect resource in the current region. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listTagsForResourceOperation()),
  );

/** Submits a request to purchase an offering. If you already have an active reservation, you can't purchase another offering. */
export const makePurchaseOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(purchaseOfferingOperation()),
  );

/** Registers a new destination endpoint in MediaConnect. */
export const makeRegisterDestinationEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      registerDestinationEndpointOperation(),
    ),
  );

/** Registers a new source endpoint in MediaConnect. */
export const makeRegisterSourceEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(registerSourceEndpointOperation()),
  );

/** Removes an output from a bridge. */
export const makeRemoveBridgeOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeBridgeOutputOperation()),
  );

/** Removes a source from a bridge. */
export const makeRemoveBridgeSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeBridgeSourceOperation()),
  );

/** Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output. */
export const makeRemoveFlowMediaStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowMediaStreamOperation()),
  );

/** Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output. */
export const makeRemoveFlowOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowOutputOperation()),
  );

/** Removes a source from an existing flow. This request can be made only if there is more than one source on the flow. */
export const makeRemoveFlowSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowSourceOperation()),
  );

/** Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface. */
export const makeRemoveFlowVpcInterface = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowVpcInterfaceOperation()),
  );

/** Restarts a router input. This operation can be used to recover from errors or refresh the input state. */
export const makeRestartRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(restartRouterInputOperation()),
  );

/** Restarts a router output. This operation can be used to recover from errors or refresh the output state. */
export const makeRestartRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(restartRouterOutputOperation()),
  );

/** Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed. */
export const makeRevokeFlowEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(revokeFlowEntitlementOperation()),
  );

/** Starts a flow. */
export const makeStartFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(startFlowOperation()),
  );

/** Starts a router input in AWS Elemental MediaConnect. */
export const makeStartRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(startRouterInputOperation()),
  );

/** Starts a router output in AWS Elemental MediaConnect. */
export const makeStartRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(startRouterOutputOperation()),
  );

/** Stops a flow. */
export const makeStopFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(stopFlowOperation()),
  );

/** Stops a router input in AWS Elemental MediaConnect. */
export const makeStopRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(stopRouterInputOperation()),
  );

/** Stops a router output in AWS Elemental MediaConnect. */
export const makeStopRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(stopRouterOutputOperation()),
  );

/** Adds tags to a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. Success means AWS accepted the request. */
export const makeTagGlobalResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(tagGlobalResourceOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(tagResourceOperation()),
  );

/** Associates a router input with a router output in AWS Elemental MediaConnect. */
export const makeTakeRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(takeRouterInputOperation()),
  );

/** Removes tags from a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. Success means AWS accepted the request. */
export const makeUntagGlobalResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(untagGlobalResourceOperation()),
  );

/** Deletes specified tags from a resource in the current region. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(untagResourceOperation()),
  );

/** Updates the bridge. */
export const makeUpdateBridge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeOperation()),
  );

/** Updates an existing bridge output. */
export const makeUpdateBridgeOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeOutputOperation()),
  );

/** Updates an existing bridge source. */
export const makeUpdateBridgeSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeSourceOperation()),
  );

/** Updates the bridge state. */
export const makeUpdateBridgeState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeStateOperation()),
  );

/** Updates the configuration of a destination endpoint. */
export const makeUpdateDestinationEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      updateDestinationEndpointOperation(),
    ),
  );

/** Updates an existing flow. */
export const makeUpdateFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowOperation()),
  );

/** Updates an entitlement. You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed. */
export const makeUpdateFlowEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowEntitlementOperation()),
  );

/** Updates an existing media stream. */
export const makeUpdateFlowMediaStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowMediaStreamOperation()),
  );

/** Updates an existing flow output. */
export const makeUpdateFlowOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowOutputOperation()),
  );

/** Updates the source of a flow. */
export const makeUpdateFlowSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowSourceOperation()),
  );

/** Updates an existing gateway instance. */
export const makeUpdateGatewayInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateGatewayInstanceOperation()),
  );

/** Updates the configuration of an existing router input in AWS Elemental MediaConnect. */
export const makeUpdateRouterInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateRouterInputOperation()),
  );

/** Updates the configuration of an existing router network interface in AWS Elemental MediaConnect. */
export const makeUpdateRouterNetworkInterface = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      updateRouterNetworkInterfaceOperation(),
    ),
  );

/** Updates the configuration of an existing router output in AWS Elemental MediaConnect. */
export const makeUpdateRouterOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateRouterOutputOperation()),
  );

/** Updates the configuration of a source endpoint. */
export const makeUpdateSourceEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateSourceEndpointOperation()),
  );

/** The makeMediaConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaConnectClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaConnectService);
    const bindOperationPages = aws.bindOperationPages(mediaConnectService);
    const listBridgesOperationDefinition = listBridgesOperation();
    const listDestinationEndpointsOperationDefinition =
      listDestinationEndpointsOperation();
    const listEntitlementsOperationDefinition = listEntitlementsOperation();
    const listFlowsOperationDefinition = listFlowsOperation();
    const listGatewayInstancesOperationDefinition =
      listGatewayInstancesOperation();
    const listGatewaysOperationDefinition = listGatewaysOperation();
    const listOfferingsOperationDefinition = listOfferingsOperation();
    const listReservationsOperationDefinition = listReservationsOperation();
    const listRouterInputsOperationDefinition = listRouterInputsOperation();
    const listRouterNetworkInterfacesOperationDefinition =
      listRouterNetworkInterfacesOperation();
    const listRouterOutputsOperationDefinition = listRouterOutputsOperation();
    const listSourceEndpointsOperationDefinition =
      listSourceEndpointsOperation();
    return {
      /** Adds outputs to an existing bridge. */
      addBridgeOutputs: bindOperation(addBridgeOutputsOperation()),
      /** Adds sources to an existing bridge. */
      addBridgeSources: bindOperation(addBridgeSourcesOperation()),
      /** Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol. */
      addFlowMediaStreams: bindOperation(addFlowMediaStreamsOperation()),
      /** Adds outputs to an existing flow. You can create up to 50 outputs per flow. */
      addFlowOutputs: bindOperation(addFlowOutputsOperation()),
      /** Adds sources to a flow. */
      addFlowSources: bindOperation(addFlowSourcesOperation()),
      /** Adds VPC interfaces to a flow. */
      addFlowVpcInterfaces: bindOperation(addFlowVpcInterfacesOperation()),
      /** Retrieves information about multiple destination endpoints in a single request. */
      batchGetDestinationEndpoint: bindOperation(
        batchGetDestinationEndpointOperation(),
      ),
      /** Retrieves information about multiple router inputs in AWS Elemental MediaConnect. */
      batchGetRouterInput: bindOperation(batchGetRouterInputOperation()),
      /** Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect. */
      batchGetRouterNetworkInterface: bindOperation(
        batchGetRouterNetworkInterfaceOperation(),
      ),
      /** Retrieves information about multiple router outputs in AWS Elemental MediaConnect. */
      batchGetRouterOutput: bindOperation(batchGetRouterOutputOperation()),
      /** Retrieves information about multiple source endpoints in a single request. */
      batchGetSourceEndpoint: bindOperation(batchGetSourceEndpointOperation()),
      /** Connects a source endpoint to a destination endpoint. */
      connectEndpoints: bindOperation(connectEndpointsOperation()),
      /** Creates a new bridge. The request must include one source. */
      createBridge: bindOperation(createBridgeOperation()),
      /** Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50). */
      createFlow: bindOperation(createFlowOperation()),
      /** Creates a new gateway. The request must include at least one network (up to four). */
      createGateway: bindOperation(createGatewayOperation()),
      /** Creates a new router input in AWS Elemental MediaConnect. */
      createRouterInput: bindOperation(createRouterInputOperation()),
      /** Creates a new router network interface in AWS Elemental MediaConnect. */
      createRouterNetworkInterface: bindOperation(
        createRouterNetworkInterfaceOperation(),
      ),
      /** Creates a new router output in AWS Elemental MediaConnect. */
      createRouterOutput: bindOperation(createRouterOutputOperation()),
      /** Deletes a bridge. Before you can delete a bridge, you must stop the bridge. */
      deleteBridge: bindOperation(deleteBridgeOperation()),
      /** Deletes a flow. Before you can delete a flow, you must stop the flow. */
      deleteFlow: bindOperation(deleteFlowOperation()),
      /** Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges. */
      deleteGateway: bindOperation(deleteGatewayOperation()),
      /** Deletes a router input from AWS Elemental MediaConnect. */
      deleteRouterInput: bindOperation(deleteRouterInputOperation()),
      /** Deletes a router network interface from AWS Elemental MediaConnect. */
      deleteRouterNetworkInterface: bindOperation(
        deleteRouterNetworkInterfaceOperation(),
      ),
      /** Deletes a router output from AWS Elemental MediaConnect. */
      deleteRouterOutput: bindOperation(deleteRouterOutputOperation()),
      /** Deregisters a destination endpoint from MediaConnect. */
      deregisterDestinationEndpoint: bindOperation(
        deregisterDestinationEndpointOperation(),
      ),
      /** Deregisters an instance. Before you deregister an instance, all bridges running on the instance must be stopped. If you want to deregister an instance without stopping the bridges, you must use the --force option. */
      deregisterGatewayInstance: bindOperation(
        deregisterGatewayInstanceOperation(),
      ),
      /** Deregisters a source endpoint from MediaConnect. */
      deregisterSourceEndpoint: bindOperation(
        deregisterSourceEndpointOperation(),
      ),
      /** Displays the details of a bridge. */
      describeBridge: bindOperation(describeBridgeOperation()),
      /** Displays the details of a flow. The response includes the flow Amazon Resource Name (ARN), name, and Availability Zone, as well as details about the source, outputs, and entitlements. */
      describeFlow: bindOperation(describeFlowOperation()),
      /** The DescribeFlowSourceMetadata API is used to view information about the flow's source transport stream and programs. This API displays status messages about the flow's source as well as details about the program's video, audio, and other data. */
      describeFlowSourceMetadata: bindOperation(
        describeFlowSourceMetadataOperation(),
      ),
      /** Describes the thumbnail for the flow source. */
      describeFlowSourceThumbnail: bindOperation(
        describeFlowSourceThumbnailOperation(),
      ),
      /** Displays the details of a gateway. The response includes the gateway Amazon Resource Name (ARN), name, and CIDR blocks, as well as details about the networks. */
      describeGateway: bindOperation(describeGatewayOperation()),
      /** Displays the details of an instance. */
      describeGatewayInstance: bindOperation(
        describeGatewayInstanceOperation(),
      ),
      /** Displays the details of an offering. The response includes the offering description, duration, outbound bandwidth, price, and Amazon Resource Name (ARN). */
      describeOffering: bindOperation(describeOfferingOperation()),
      /** Displays the details of a reservation. The response includes the reservation name, state, start date and time, and the details of the offering that make up the rest of the reservation (such as price, duration, and outbound bandwidth). */
      describeReservation: bindOperation(describeReservationOperation()),
      /** Disconnects a source endpoint from a destination endpoint. */
      disconnectEndpoints: bindOperation(disconnectEndpointsOperation()),
      /** Retrieves information about a destination endpoint. */
      getDestinationEndpoint: bindOperation(getDestinationEndpointOperation()),
      /** Retrieves information about a specific router input in AWS Elemental MediaConnect. */
      getRouterInput: bindOperation(getRouterInputOperation()),
      /** Retrieves detailed metadata information about a specific router input source, including stream details and connection state. */
      getRouterInputSourceMetadata: bindOperation(
        getRouterInputSourceMetadataOperation(),
      ),
      /** Retrieves the thumbnail for a router input in AWS Elemental MediaConnect. */
      getRouterInputThumbnail: bindOperation(
        getRouterInputThumbnailOperation(),
      ),
      /** Retrieves information about a specific router network interface in AWS Elemental MediaConnect. */
      getRouterNetworkInterface: bindOperation(
        getRouterNetworkInterfaceOperation(),
      ),
      /** Retrieves information about a specific router output in AWS Elemental MediaConnect. */
      getRouterOutput: bindOperation(getRouterOutputOperation()),
      /** Retrieves information about a source endpoint. */
      getSourceEndpoint: bindOperation(getSourceEndpointOperation()),
      /** Grants entitlements to an existing flow. */
      grantFlowEntitlements: bindOperation(grantFlowEntitlementsOperation()),
      /** Displays a list of bridges that are associated with this account and an optionally specified Amazon Resource Name (ARN). This request returns a paginated result. This call returns one page. Use listBridgesPages to read subsequent pages. */
      listBridges: bindOperation(listBridgesOperationDefinition),
      /** Retrieves a list of the destination endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results. This call returns one page. Use listDestinationEndpointsPages to read subsequent pages. */
      listDestinationEndpoints: bindOperation(
        listDestinationEndpointsOperationDefinition,
      ),
      /** Displays a list of all entitlements that have been granted to this account. This request returns 20 results per page. This call returns one page. Use listEntitlementsPages to read subsequent pages. */
      listEntitlements: bindOperation(listEntitlementsOperationDefinition),
      /** Displays a list of flows that are associated with this account. This request returns a paginated result. This call returns one page. Use listFlowsPages to read subsequent pages. */
      listFlows: bindOperation(listFlowsOperationDefinition),
      /** Displays a list of instances associated with the Amazon Web Services account. This request returns a paginated result. You can use the filterArn property to display only the instances associated with the selected Gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewayInstancesPages to read subsequent pages. */
      listGatewayInstances: bindOperation(
        listGatewayInstancesOperationDefinition,
      ),
      /** Displays a list of gateways that are associated with this account. This request returns a paginated result. This call returns one page. Use listGatewaysPages to read subsequent pages. */
      listGateways: bindOperation(listGatewaysOperationDefinition),
      /** Displays a list of all offerings that are available to this account in the current Amazon Web Services Region. If you have an active reservation (which means you've purchased an offering that has already started and hasn't expired yet), your account isn't eligible for other offerings. This call returns one page. Use listOfferingsPages to read subsequent pages. */
      listOfferings: bindOperation(listOfferingsOperationDefinition),
      /** Displays a list of all reservations that have been purchased by this account in the current Amazon Web Services Region. This list includes all reservations in all states (such as active and expired). This call returns one page. Use listReservationsPages to read subsequent pages. */
      listReservations: bindOperation(listReservationsOperationDefinition),
      /** Retrieves a list of router inputs in AWS Elemental MediaConnect. This call returns one page. Use listRouterInputsPages to read subsequent pages. */
      listRouterInputs: bindOperation(listRouterInputsOperationDefinition),
      /** Retrieves a list of router network interfaces in AWS Elemental MediaConnect. This call returns one page. Use listRouterNetworkInterfacesPages to read subsequent pages. */
      listRouterNetworkInterfaces: bindOperation(
        listRouterNetworkInterfacesOperationDefinition,
      ),
      /** Retrieves a list of router outputs in AWS Elemental MediaConnect. This call returns one page. Use listRouterOutputsPages to read subsequent pages. */
      listRouterOutputs: bindOperation(listRouterOutputsOperationDefinition),
      /** Retrieves a list of the source endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results. This call returns one page. Use listSourceEndpointsPages to read subsequent pages. */
      listSourceEndpoints: bindOperation(
        listSourceEndpointsOperationDefinition,
      ),
      /** Lists the tags associated with a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. */
      listTagsForGlobalResource: bindOperation(
        listTagsForGlobalResourceOperation(),
      ),
      /** List all tags on a MediaConnect resource in the current region. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Submits a request to purchase an offering. If you already have an active reservation, you can't purchase another offering. */
      purchaseOffering: bindOperation(purchaseOfferingOperation()),
      /** Registers a new destination endpoint in MediaConnect. */
      registerDestinationEndpoint: bindOperation(
        registerDestinationEndpointOperation(),
      ),
      /** Registers a new source endpoint in MediaConnect. */
      registerSourceEndpoint: bindOperation(registerSourceEndpointOperation()),
      /** Removes an output from a bridge. */
      removeBridgeOutput: bindOperation(removeBridgeOutputOperation()),
      /** Removes a source from a bridge. */
      removeBridgeSource: bindOperation(removeBridgeSourceOperation()),
      /** Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output. */
      removeFlowMediaStream: bindOperation(removeFlowMediaStreamOperation()),
      /** Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output. */
      removeFlowOutput: bindOperation(removeFlowOutputOperation()),
      /** Removes a source from an existing flow. This request can be made only if there is more than one source on the flow. */
      removeFlowSource: bindOperation(removeFlowSourceOperation()),
      /** Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface. */
      removeFlowVpcInterface: bindOperation(removeFlowVpcInterfaceOperation()),
      /** Restarts a router input. This operation can be used to recover from errors or refresh the input state. */
      restartRouterInput: bindOperation(restartRouterInputOperation()),
      /** Restarts a router output. This operation can be used to recover from errors or refresh the output state. */
      restartRouterOutput: bindOperation(restartRouterOutputOperation()),
      /** Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed. */
      revokeFlowEntitlement: bindOperation(revokeFlowEntitlementOperation()),
      /** Starts a flow. */
      startFlow: bindOperation(startFlowOperation()),
      /** Starts a router input in AWS Elemental MediaConnect. */
      startRouterInput: bindOperation(startRouterInputOperation()),
      /** Starts a router output in AWS Elemental MediaConnect. */
      startRouterOutput: bindOperation(startRouterOutputOperation()),
      /** Stops a flow. */
      stopFlow: bindOperation(stopFlowOperation()),
      /** Stops a router input in AWS Elemental MediaConnect. */
      stopRouterInput: bindOperation(stopRouterInputOperation()),
      /** Stops a router output in AWS Elemental MediaConnect. */
      stopRouterOutput: bindOperation(stopRouterOutputOperation()),
      /** Adds tags to a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. Success means AWS accepted the request. */
      tagGlobalResource: bindOperation(tagGlobalResourceOperation()),
      /** Associates the specified tags to a resource with the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Associates a router input with a router output in AWS Elemental MediaConnect. */
      takeRouterInput: bindOperation(takeRouterInputOperation()),
      /** Removes tags from a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. Success means AWS accepted the request. */
      untagGlobalResource: bindOperation(untagGlobalResourceOperation()),
      /** Deletes specified tags from a resource in the current region. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the bridge. */
      updateBridge: bindOperation(updateBridgeOperation()),
      /** Updates an existing bridge output. */
      updateBridgeOutput: bindOperation(updateBridgeOutputOperation()),
      /** Updates an existing bridge source. */
      updateBridgeSource: bindOperation(updateBridgeSourceOperation()),
      /** Updates the bridge state. */
      updateBridgeState: bindOperation(updateBridgeStateOperation()),
      /** Updates the configuration of a destination endpoint. */
      updateDestinationEndpoint: bindOperation(
        updateDestinationEndpointOperation(),
      ),
      /** Updates an existing flow. */
      updateFlow: bindOperation(updateFlowOperation()),
      /** Updates an entitlement. You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed. */
      updateFlowEntitlement: bindOperation(updateFlowEntitlementOperation()),
      /** Updates an existing media stream. */
      updateFlowMediaStream: bindOperation(updateFlowMediaStreamOperation()),
      /** Updates an existing flow output. */
      updateFlowOutput: bindOperation(updateFlowOutputOperation()),
      /** Updates the source of a flow. */
      updateFlowSource: bindOperation(updateFlowSourceOperation()),
      /** Updates an existing gateway instance. */
      updateGatewayInstance: bindOperation(updateGatewayInstanceOperation()),
      /** Updates the configuration of an existing router input in AWS Elemental MediaConnect. */
      updateRouterInput: bindOperation(updateRouterInputOperation()),
      /** Updates the configuration of an existing router network interface in AWS Elemental MediaConnect. */
      updateRouterNetworkInterface: bindOperation(
        updateRouterNetworkInterfaceOperation(),
      ),
      /** Updates the configuration of an existing router output in AWS Elemental MediaConnect. */
      updateRouterOutput: bindOperation(updateRouterOutputOperation()),
      /** Updates the configuration of a source endpoint. */
      updateSourceEndpoint: bindOperation(updateSourceEndpointOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBridgesPages: bindOperationPages(listBridgesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDestinationEndpointsPages: bindOperationPages(
        listDestinationEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntitlementsPages: bindOperationPages(
        listEntitlementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowsPages: bindOperationPages(listFlowsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewayInstancesPages: bindOperationPages(
        listGatewayInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewaysPages: bindOperationPages(listGatewaysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOfferingsPages: bindOperationPages(listOfferingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReservationsPages: bindOperationPages(
        listReservationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRouterInputsPages: bindOperationPages(
        listRouterInputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRouterNetworkInterfacesPages: bindOperationPages(
        listRouterNetworkInterfacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRouterOutputsPages: bindOperationPages(
        listRouterOutputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceEndpointsPages: bindOperationPages(
        listSourceEndpointsOperationDefinition,
      ),
    };
  },
);
