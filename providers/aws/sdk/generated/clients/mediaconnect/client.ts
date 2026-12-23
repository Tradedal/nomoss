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
  AddBridgeOutputsRequest,
  AddBridgeOutputsResponseContent,
  AddBridgeSourcesRequest,
  AddBridgeSourcesResponseContent,
  AddFlowMediaStreamsRequest,
  AddFlowMediaStreamsResponseContent,
  AddFlowOutputs420Exception,
  AddFlowOutputsRequest,
  AddFlowOutputsResponseContent,
  AddFlowSourcesRequest,
  AddFlowSourcesResponseContent,
  AddFlowVpcInterfacesRequest,
  AddFlowVpcInterfacesResponseContent,
  BadRequestException,
  BatchGetDestinationEndpointRequest,
  BatchGetDestinationEndpointResponseContent,
  BatchGetRouterInputRequest,
  BatchGetRouterInputResponseContent,
  BatchGetRouterNetworkInterfaceRequest,
  BatchGetRouterNetworkInterfaceResponseContent,
  BatchGetRouterOutputRequest,
  BatchGetRouterOutputResponseContent,
  BatchGetSourceEndpointRequest,
  BatchGetSourceEndpointResponseContent,
  ConflictException,
  ConnectEndpointsRequest,
  ConnectEndpointsResponseContent,
  CreateBridge420Exception,
  CreateBridgeRequest,
  CreateBridgeResponseContent,
  CreateFlow420Exception,
  CreateFlowRequest,
  CreateFlowResponseContent,
  CreateGateway420Exception,
  CreateGatewayRequest,
  CreateGatewayResponseContent,
  CreateRouterInputRequest,
  CreateRouterInputResponseContent,
  CreateRouterNetworkInterfaceRequest,
  CreateRouterNetworkInterfaceResponseContent,
  CreateRouterOutputRequest,
  CreateRouterOutputResponseContent,
  DeleteBridgeRequest,
  DeleteBridgeResponseContent,
  DeleteFlowRequest,
  DeleteFlowResponseContent,
  DeleteGatewayRequest,
  DeleteGatewayResponseContent,
  DeleteRouterInputRequest,
  DeleteRouterInputResponseContent,
  DeleteRouterNetworkInterfaceRequest,
  DeleteRouterNetworkInterfaceResponseContent,
  DeleteRouterOutputRequest,
  DeleteRouterOutputResponseContent,
  DeregisterDestinationEndpointRequest,
  DeregisterDestinationEndpointResponseContent,
  DeregisterGatewayInstanceRequest,
  DeregisterGatewayInstanceResponseContent,
  DeregisterSourceEndpointRequest,
  DeregisterSourceEndpointResponseContent,
  DescribeBridgeRequest,
  DescribeBridgeResponseContent,
  DescribeFlowRequest,
  DescribeFlowResponseContent,
  DescribeFlowSourceMetadataRequest,
  DescribeFlowSourceMetadataResponseContent,
  DescribeFlowSourceThumbnailRequest,
  DescribeFlowSourceThumbnailResponseContent,
  DescribeGatewayInstanceRequest,
  DescribeGatewayInstanceResponseContent,
  DescribeGatewayRequest,
  DescribeGatewayResponseContent,
  DescribeOfferingRequest,
  DescribeOfferingResponseContent,
  DescribeReservationRequest,
  DescribeReservationResponseContent,
  DestinationEndpointServiceQuotaExceededException,
  DisconnectEndpointsRequest,
  DisconnectEndpointsResponseContent,
  ForbiddenException,
  GetDestinationEndpointRequest,
  GetDestinationEndpointResponseContent,
  GetRouterInputRequest,
  GetRouterInputResponseContent,
  GetRouterInputSourceMetadataRequest,
  GetRouterInputSourceMetadataResponseContent,
  GetRouterInputThumbnailRequest,
  GetRouterInputThumbnailResponseContent,
  GetRouterNetworkInterfaceRequest,
  GetRouterNetworkInterfaceResponseContent,
  GetRouterOutputRequest,
  GetRouterOutputResponseContent,
  GetSourceEndpointRequest,
  GetSourceEndpointResponseContent,
  GrantFlowEntitlements420Exception,
  GrantFlowEntitlementsRequest,
  GrantFlowEntitlementsResponseContent,
  InternalServerErrorException,
  ListBridgesRequest,
  ListBridgesResponseContent,
  ListDestinationEndpointsRequest,
  ListDestinationEndpointsResponseContent,
  ListEntitlementsRequest,
  ListEntitlementsResponseContent,
  ListFlowsRequest,
  ListFlowsResponseContent,
  ListGatewayInstancesRequest,
  ListGatewayInstancesResponseContent,
  ListGatewaysRequest,
  ListGatewaysResponseContent,
  ListOfferingsRequest,
  ListOfferingsResponseContent,
  ListReservationsRequest,
  ListReservationsResponseContent,
  ListRouterInputsRequest,
  ListRouterInputsResponseContent,
  ListRouterNetworkInterfacesRequest,
  ListRouterNetworkInterfacesResponseContent,
  ListRouterOutputsRequest,
  ListRouterOutputsResponseContent,
  ListSourceEndpointsRequest,
  ListSourceEndpointsResponseContent,
  ListTagsForGlobalResourceRequest,
  ListTagsForGlobalResourceResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  NotFoundException,
  PurchaseOfferingRequest,
  PurchaseOfferingResponseContent,
  RegisterDestinationEndpointRequest,
  RegisterDestinationEndpointResponseContent,
  RegisterSourceEndpointRequest,
  RegisterSourceEndpointResponseContent,
  RemoveBridgeOutputRequest,
  RemoveBridgeOutputResponseContent,
  RemoveBridgeSourceRequest,
  RemoveBridgeSourceResponseContent,
  RemoveFlowMediaStreamRequest,
  RemoveFlowMediaStreamResponseContent,
  RemoveFlowOutputRequest,
  RemoveFlowOutputResponseContent,
  RemoveFlowSourceRequest,
  RemoveFlowSourceResponseContent,
  RemoveFlowVpcInterfaceRequest,
  RemoveFlowVpcInterfaceResponseContent,
  RestartRouterInputRequest,
  RestartRouterInputResponseContent,
  RestartRouterOutputRequest,
  RestartRouterOutputResponseContent,
  RevokeFlowEntitlementRequest,
  RevokeFlowEntitlementResponseContent,
  RouterInputServiceQuotaExceededException,
  RouterNetworkInterfaceServiceQuotaExceededException,
  RouterOutputServiceQuotaExceededException,
  ServiceUnavailableException,
  SourceEndpointServiceQuotaExceededException,
  StartFlowRequest,
  StartFlowResponseContent,
  StartRouterInputRequest,
  StartRouterInputResponseContent,
  StartRouterOutputRequest,
  StartRouterOutputResponseContent,
  StopFlowRequest,
  StopFlowResponseContent,
  StopRouterInputRequest,
  StopRouterInputResponseContent,
  StopRouterOutputRequest,
  StopRouterOutputResponseContent,
  TagGlobalResourceRequest,
  TagResourceRequest,
  TakeRouterInputRequest,
  TakeRouterInputResponseContent,
  TooManyRequestsException,
  UntagGlobalResourceRequest,
  UntagResourceRequest,
  UpdateBridgeOutputRequest,
  UpdateBridgeOutputResponseContent,
  UpdateBridgeRequest,
  UpdateBridgeResponseContent,
  UpdateBridgeSourceRequest,
  UpdateBridgeSourceResponseContent,
  UpdateBridgeStateRequest,
  UpdateBridgeStateResponseContent,
  UpdateDestinationEndpointRequest,
  UpdateDestinationEndpointResponseContent,
  UpdateFlowEntitlementRequest,
  UpdateFlowEntitlementResponseContent,
  UpdateFlowMediaStreamRequest,
  UpdateFlowMediaStreamResponseContent,
  UpdateFlowOutputRequest,
  UpdateFlowOutputResponseContent,
  UpdateFlowRequest,
  UpdateFlowResponseContent,
  UpdateFlowSourceRequest,
  UpdateFlowSourceResponseContent,
  UpdateGatewayInstanceRequest,
  UpdateGatewayInstanceResponseContent,
  UpdateRouterInputRequest,
  UpdateRouterInputResponseContent,
  UpdateRouterNetworkInterfaceRequest,
  UpdateRouterNetworkInterfaceResponseContent,
  UpdateRouterOutputRequest,
  UpdateRouterOutputResponseContent,
  UpdateSourceEndpointRequest,
  UpdateSourceEndpointResponseContent,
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
  schema: BadRequestException,
};

const mediaConnectErrorConflictException = {
  name: "ConflictException",
  retryable: {},
  schema: ConflictException,
};

const mediaConnectErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const mediaConnectErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: InternalServerErrorException,
};

const mediaConnectErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const mediaConnectErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const mediaConnectErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {},
  schema: TooManyRequestsException,
};

const mediaConnectErrorAddFlowOutputs420Exception = {
  name: "AddFlowOutputs420Exception",
  retryable: null,
  schema: AddFlowOutputs420Exception,
};

const mediaConnectErrorCreateBridge420Exception = {
  name: "CreateBridge420Exception",
  retryable: null,
  schema: CreateBridge420Exception,
};

const mediaConnectErrorCreateFlow420Exception = {
  name: "CreateFlow420Exception",
  retryable: null,
  schema: CreateFlow420Exception,
};

const mediaConnectErrorCreateGateway420Exception = {
  name: "CreateGateway420Exception",
  retryable: null,
  schema: CreateGateway420Exception,
};

const mediaConnectErrorRouterInputServiceQuotaExceededException = {
  name: "RouterInputServiceQuotaExceededException",
  retryable: null,
  schema: RouterInputServiceQuotaExceededException,
};

const mediaConnectErrorRouterNetworkInterfaceServiceQuotaExceededException = {
  name: "RouterNetworkInterfaceServiceQuotaExceededException",
  retryable: null,
  schema: RouterNetworkInterfaceServiceQuotaExceededException,
};

const mediaConnectErrorRouterOutputServiceQuotaExceededException = {
  name: "RouterOutputServiceQuotaExceededException",
  retryable: null,
  schema: RouterOutputServiceQuotaExceededException,
};

const mediaConnectErrorGrantFlowEntitlements420Exception = {
  name: "GrantFlowEntitlements420Exception",
  retryable: null,
  schema: GrantFlowEntitlements420Exception,
};

const mediaConnectErrorDestinationEndpointServiceQuotaExceededException = {
  name: "DestinationEndpointServiceQuotaExceededException",
  retryable: null,
  schema: DestinationEndpointServiceQuotaExceededException,
};

const mediaConnectErrorSourceEndpointServiceQuotaExceededException = {
  name: "SourceEndpointServiceQuotaExceededException",
  retryable: null,
  schema: SourceEndpointServiceQuotaExceededException,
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
      params: AddBridgeOutputsRequest.mapFields(pick(["BridgeArn"])),
      payload: AddBridgeOutputsRequest.mapFields(pick(["outputs"])),
    },
    input: AddBridgeOutputsRequest,
    output: AddBridgeOutputsResponseContent,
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
      params: AddBridgeSourcesRequest.mapFields(pick(["BridgeArn"])),
      payload: AddBridgeSourcesRequest.mapFields(pick(["sources"])),
    },
    input: AddBridgeSourcesRequest,
    output: AddBridgeSourcesResponseContent,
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
      params: AddFlowMediaStreamsRequest.mapFields(pick(["FlowArn"])),
      payload: AddFlowMediaStreamsRequest.mapFields(pick(["mediaStreams"])),
    },
    input: AddFlowMediaStreamsRequest,
    output: AddFlowMediaStreamsResponseContent,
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
      params: AddFlowOutputsRequest.mapFields(pick(["FlowArn"])),
      payload: AddFlowOutputsRequest.mapFields(pick(["outputs"])),
    },
    input: AddFlowOutputsRequest,
    output: AddFlowOutputsResponseContent,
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
      params: AddFlowSourcesRequest.mapFields(pick(["FlowArn"])),
      payload: AddFlowSourcesRequest.mapFields(pick(["sources"])),
    },
    input: AddFlowSourcesRequest,
    output: AddFlowSourcesResponseContent,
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
      params: AddFlowVpcInterfacesRequest.mapFields(pick(["FlowArn"])),
      payload: AddFlowVpcInterfacesRequest.mapFields(pick(["vpcInterfaces"])),
    },
    input: AddFlowVpcInterfacesRequest,
    output: AddFlowVpcInterfacesResponseContent,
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
      query: BatchGetDestinationEndpointRequest.mapFields(pick(["Arns"])).pipe(
        encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: BatchGetDestinationEndpointRequest,
    output: BatchGetDestinationEndpointResponseContent,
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
      query: BatchGetRouterInputRequest.mapFields(pick(["Arns"])).pipe(
        encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: BatchGetRouterInputRequest,
    output: BatchGetRouterInputResponseContent,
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
      query: BatchGetRouterNetworkInterfaceRequest.mapFields(
        pick(["Arns"]),
      ).pipe(
        encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: BatchGetRouterNetworkInterfaceRequest,
    output: BatchGetRouterNetworkInterfaceResponseContent,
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
      query: BatchGetRouterOutputRequest.mapFields(pick(["Arns"])).pipe(
        encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: BatchGetRouterOutputRequest,
    output: BatchGetRouterOutputResponseContent,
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
      query: BatchGetSourceEndpointRequest.mapFields(pick(["Arns"])).pipe(
        encodeKeys({
          Arns: "arns",
        }),
      ),
    },
    input: BatchGetSourceEndpointRequest,
    output: BatchGetSourceEndpointResponseContent,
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
      params: ConnectEndpointsRequest.mapFields(
        pick(["DestinationEndpointArn"]),
      ),
      payload: ConnectEndpointsRequest.mapFields(pick(["sourceEndpointArn"])),
    },
    input: ConnectEndpointsRequest,
    output: ConnectEndpointsResponseContent,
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
      payload: CreateBridgeRequest.mapFields(
        pick([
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
    input: CreateBridgeRequest,
    output: CreateBridgeResponseContent,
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
      payload: CreateFlowRequest.mapFields(
        pick([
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
    input: CreateFlowRequest,
    output: CreateFlowResponseContent,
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
      payload: CreateGatewayRequest.mapFields(
        pick(["networks", "egressCidrBlocks", "name"]),
      ),
    },
    input: CreateGatewayRequest,
    output: CreateGatewayResponseContent,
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
      payload: CreateRouterInputRequest.mapFields(
        pick([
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
    input: CreateRouterInputRequest,
    output: CreateRouterInputResponseContent,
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
      payload: CreateRouterNetworkInterfaceRequest.mapFields(
        pick(["configuration", "regionName", "clientToken", "tags", "name"]),
      ),
    },
    input: CreateRouterNetworkInterfaceRequest,
    output: CreateRouterNetworkInterfaceResponseContent,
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
      payload: CreateRouterOutputRequest.mapFields(
        pick([
          "routingScope",
          "configuration",
          "tier",
          "regionName",
          "maximumBitrate",
          "availabilityZone",
          "maintenanceConfiguration",
          "clientToken",
          "processors",
          "tags",
          "fabricConfiguration",
          "name",
        ]),
      ),
    },
    input: CreateRouterOutputRequest,
    output: CreateRouterOutputResponseContent,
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
      params: DeleteBridgeRequest.mapFields(pick(["BridgeArn"])),
    },
    input: DeleteBridgeRequest,
    output: DeleteBridgeResponseContent,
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
      params: DeleteFlowRequest.mapFields(pick(["FlowArn"])),
    },
    input: DeleteFlowRequest,
    output: DeleteFlowResponseContent,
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
      params: DeleteGatewayRequest.mapFields(pick(["GatewayArn"])),
    },
    input: DeleteGatewayRequest,
    output: DeleteGatewayResponseContent,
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
      params: DeleteRouterInputRequest.mapFields(pick(["Arn"])),
    },
    input: DeleteRouterInputRequest,
    output: DeleteRouterInputResponseContent,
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
      params: DeleteRouterNetworkInterfaceRequest.mapFields(pick(["Arn"])),
    },
    input: DeleteRouterNetworkInterfaceRequest,
    output: DeleteRouterNetworkInterfaceResponseContent,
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
      params: DeleteRouterOutputRequest.mapFields(pick(["Arn"])),
    },
    input: DeleteRouterOutputRequest,
    output: DeleteRouterOutputResponseContent,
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
      params: DeregisterDestinationEndpointRequest.mapFields(pick(["Arn"])),
    },
    input: DeregisterDestinationEndpointRequest,
    output: DeregisterDestinationEndpointResponseContent,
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
      params: DeregisterGatewayInstanceRequest.mapFields(
        pick(["GatewayInstanceArn"]),
      ),
      query: DeregisterGatewayInstanceRequest.mapFields(pick(["Force"])).pipe(
        encodeKeys({
          Force: "force",
        }),
      ),
    },
    input: DeregisterGatewayInstanceRequest,
    output: DeregisterGatewayInstanceResponseContent,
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
      params: DeregisterSourceEndpointRequest.mapFields(pick(["Arn"])),
    },
    input: DeregisterSourceEndpointRequest,
    output: DeregisterSourceEndpointResponseContent,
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
      params: DescribeBridgeRequest.mapFields(pick(["BridgeArn"])),
    },
    input: DescribeBridgeRequest,
    output: DescribeBridgeResponseContent,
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
      params: DescribeFlowRequest.mapFields(pick(["FlowArn"])),
    },
    input: DescribeFlowRequest,
    output: DescribeFlowResponseContent,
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
      params: DescribeFlowSourceMetadataRequest.mapFields(pick(["FlowArn"])),
    },
    input: DescribeFlowSourceMetadataRequest,
    output: DescribeFlowSourceMetadataResponseContent,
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
      params: DescribeFlowSourceThumbnailRequest.mapFields(pick(["FlowArn"])),
    },
    input: DescribeFlowSourceThumbnailRequest,
    output: DescribeFlowSourceThumbnailResponseContent,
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
      params: DescribeGatewayRequest.mapFields(pick(["GatewayArn"])),
    },
    input: DescribeGatewayRequest,
    output: DescribeGatewayResponseContent,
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
      params: DescribeGatewayInstanceRequest.mapFields(
        pick(["GatewayInstanceArn"]),
      ),
    },
    input: DescribeGatewayInstanceRequest,
    output: DescribeGatewayInstanceResponseContent,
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
      params: DescribeOfferingRequest.mapFields(pick(["OfferingArn"])),
    },
    input: DescribeOfferingRequest,
    output: DescribeOfferingResponseContent,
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
      params: DescribeReservationRequest.mapFields(pick(["ReservationArn"])),
    },
    input: DescribeReservationRequest,
    output: DescribeReservationResponseContent,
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
      params: DisconnectEndpointsRequest.mapFields(
        pick(["DestinationEndpointArn"]),
      ),
      payload: DisconnectEndpointsRequest.mapFields(
        pick(["sourceEndpointArn"]),
      ),
    },
    input: DisconnectEndpointsRequest,
    output: DisconnectEndpointsResponseContent,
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
      params: GetDestinationEndpointRequest.mapFields(pick(["Arn"])),
    },
    input: GetDestinationEndpointRequest,
    output: GetDestinationEndpointResponseContent,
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
      params: GetRouterInputRequest.mapFields(pick(["Arn"])),
    },
    input: GetRouterInputRequest,
    output: GetRouterInputResponseContent,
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
      params: GetRouterInputSourceMetadataRequest.mapFields(pick(["Arn"])),
    },
    input: GetRouterInputSourceMetadataRequest,
    output: GetRouterInputSourceMetadataResponseContent,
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
      params: GetRouterInputThumbnailRequest.mapFields(pick(["Arn"])),
    },
    input: GetRouterInputThumbnailRequest,
    output: GetRouterInputThumbnailResponseContent,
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
      params: GetRouterNetworkInterfaceRequest.mapFields(pick(["Arn"])),
    },
    input: GetRouterNetworkInterfaceRequest,
    output: GetRouterNetworkInterfaceResponseContent,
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
      params: GetRouterOutputRequest.mapFields(pick(["Arn"])),
    },
    input: GetRouterOutputRequest,
    output: GetRouterOutputResponseContent,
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
      params: GetSourceEndpointRequest.mapFields(pick(["Arn"])),
    },
    input: GetSourceEndpointRequest,
    output: GetSourceEndpointResponseContent,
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
      params: GrantFlowEntitlementsRequest.mapFields(pick(["FlowArn"])),
      payload: GrantFlowEntitlementsRequest.mapFields(pick(["entitlements"])),
    },
    input: GrantFlowEntitlementsRequest,
    output: GrantFlowEntitlementsResponseContent,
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
      query: ListBridgesRequest.mapFields(
        pick(["NextToken", "MaxResults", "FilterArn"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          FilterArn: "filterArn",
        }),
      ),
    },
    input: ListBridgesRequest,
    output: ListBridgesResponseContent,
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
      query: ListDestinationEndpointsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListDestinationEndpointsRequest.mapFields(pick(["filters"])),
    },
    input: ListDestinationEndpointsRequest,
    output: ListDestinationEndpointsResponseContent,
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
      query: ListEntitlementsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEntitlementsRequest,
    output: ListEntitlementsResponseContent,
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
      query: ListFlowsRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListFlowsRequest,
    output: ListFlowsResponseContent,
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
      query: ListGatewayInstancesRequest.mapFields(
        pick(["NextToken", "MaxResults", "FilterArn"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          FilterArn: "filterArn",
        }),
      ),
    },
    input: ListGatewayInstancesRequest,
    output: ListGatewayInstancesResponseContent,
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
      query: ListGatewaysRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListGatewaysRequest,
    output: ListGatewaysResponseContent,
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
      query: ListOfferingsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListOfferingsRequest,
    output: ListOfferingsResponseContent,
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
      query: ListReservationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListReservationsRequest,
    output: ListReservationsResponseContent,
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
      query: ListRouterInputsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListRouterInputsRequest.mapFields(pick(["filters"])),
    },
    input: ListRouterInputsRequest,
    output: ListRouterInputsResponseContent,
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
      query: ListRouterNetworkInterfacesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListRouterNetworkInterfacesRequest.mapFields(pick(["filters"])),
    },
    input: ListRouterNetworkInterfacesRequest,
    output: ListRouterNetworkInterfacesResponseContent,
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
      query: ListRouterOutputsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListRouterOutputsRequest.mapFields(pick(["filters"])),
    },
    input: ListRouterOutputsRequest,
    output: ListRouterOutputsResponseContent,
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
      query: ListSourceEndpointsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListSourceEndpointsRequest.mapFields(pick(["filters"])),
    },
    input: ListSourceEndpointsRequest,
    output: ListSourceEndpointsResponseContent,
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
      params: ListTagsForGlobalResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForGlobalResourceRequest,
    output: ListTagsForGlobalResourceResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: PurchaseOfferingRequest.mapFields(pick(["OfferingArn"])),
      payload: PurchaseOfferingRequest.mapFields(
        pick(["start", "reservationName"]),
      ),
    },
    input: PurchaseOfferingRequest,
    output: PurchaseOfferingResponseContent,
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
      payload: RegisterDestinationEndpointRequest.mapFields(
        pick([
          "description",
          "configuration",
          "regionName",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: RegisterDestinationEndpointRequest,
    output: RegisterDestinationEndpointResponseContent,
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
      payload: RegisterSourceEndpointRequest.mapFields(
        pick([
          "description",
          "configuration",
          "regionName",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: RegisterSourceEndpointRequest,
    output: RegisterSourceEndpointResponseContent,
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
      params: RemoveBridgeOutputRequest.mapFields(
        pick(["BridgeArn", "OutputName"]),
      ),
    },
    input: RemoveBridgeOutputRequest,
    output: RemoveBridgeOutputResponseContent,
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
      params: RemoveBridgeSourceRequest.mapFields(
        pick(["BridgeArn", "SourceName"]),
      ),
    },
    input: RemoveBridgeSourceRequest,
    output: RemoveBridgeSourceResponseContent,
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
      params: RemoveFlowMediaStreamRequest.mapFields(
        pick(["MediaStreamName", "FlowArn"]),
      ),
    },
    input: RemoveFlowMediaStreamRequest,
    output: RemoveFlowMediaStreamResponseContent,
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
      params: RemoveFlowOutputRequest.mapFields(pick(["OutputArn", "FlowArn"])),
    },
    input: RemoveFlowOutputRequest,
    output: RemoveFlowOutputResponseContent,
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
      params: RemoveFlowSourceRequest.mapFields(pick(["SourceArn", "FlowArn"])),
    },
    input: RemoveFlowSourceRequest,
    output: RemoveFlowSourceResponseContent,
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
      params: RemoveFlowVpcInterfaceRequest.mapFields(
        pick(["VpcInterfaceName", "FlowArn"]),
      ),
    },
    input: RemoveFlowVpcInterfaceRequest,
    output: RemoveFlowVpcInterfaceResponseContent,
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
      params: RestartRouterInputRequest.mapFields(pick(["Arn"])),
    },
    input: RestartRouterInputRequest,
    output: RestartRouterInputResponseContent,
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
      params: RestartRouterOutputRequest.mapFields(pick(["Arn"])),
    },
    input: RestartRouterOutputRequest,
    output: RestartRouterOutputResponseContent,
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
      params: RevokeFlowEntitlementRequest.mapFields(
        pick(["EntitlementArn", "FlowArn"]),
      ),
    },
    input: RevokeFlowEntitlementRequest,
    output: RevokeFlowEntitlementResponseContent,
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
      params: StartFlowRequest.mapFields(pick(["FlowArn"])),
    },
    input: StartFlowRequest,
    output: StartFlowResponseContent,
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
      params: StartRouterInputRequest.mapFields(pick(["Arn"])),
    },
    input: StartRouterInputRequest,
    output: StartRouterInputResponseContent,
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
      params: StartRouterOutputRequest.mapFields(pick(["Arn"])),
    },
    input: StartRouterOutputRequest,
    output: StartRouterOutputResponseContent,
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
      params: StopFlowRequest.mapFields(pick(["FlowArn"])),
    },
    input: StopFlowRequest,
    output: StopFlowResponseContent,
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
      params: StopRouterInputRequest.mapFields(pick(["Arn"])),
    },
    input: StopRouterInputRequest,
    output: StopRouterInputResponseContent,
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
      params: StopRouterOutputRequest.mapFields(pick(["Arn"])),
    },
    input: StopRouterOutputRequest,
    output: StopRouterOutputResponseContent,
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
      params: TagGlobalResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagGlobalResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagGlobalResourceRequest,
    output: Empty(204),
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: TakeRouterInputRequest.mapFields(pick(["RouterOutputArn"])),
      payload: TakeRouterInputRequest.mapFields(pick(["routerInputArn"])),
    },
    input: TakeRouterInputRequest,
    output: TakeRouterInputResponseContent,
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
      params: UntagGlobalResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagGlobalResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagGlobalResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateBridgeRequest.mapFields(pick(["BridgeArn"])),
      payload: UpdateBridgeRequest.mapFields(
        pick([
          "sourceFailoverConfig",
          "egressGatewayBridge",
          "ingressGatewayBridge",
        ]),
      ),
    },
    input: UpdateBridgeRequest,
    output: UpdateBridgeResponseContent,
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
      params: UpdateBridgeOutputRequest.mapFields(
        pick(["BridgeArn", "OutputName"]),
      ),
      payload: UpdateBridgeOutputRequest.mapFields(pick(["networkOutput"])),
    },
    input: UpdateBridgeOutputRequest,
    output: UpdateBridgeOutputResponseContent,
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
      params: UpdateBridgeSourceRequest.mapFields(
        pick(["BridgeArn", "SourceName"]),
      ),
      payload: UpdateBridgeSourceRequest.mapFields(
        pick(["networkSource", "flowSource"]),
      ),
    },
    input: UpdateBridgeSourceRequest,
    output: UpdateBridgeSourceResponseContent,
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
      params: UpdateBridgeStateRequest.mapFields(pick(["BridgeArn"])),
      payload: UpdateBridgeStateRequest.mapFields(pick(["desiredState"])),
    },
    input: UpdateBridgeStateRequest,
    output: UpdateBridgeStateResponseContent,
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
      params: UpdateDestinationEndpointRequest.mapFields(pick(["Arn"])),
      payload: UpdateDestinationEndpointRequest.mapFields(
        pick(["description", "configuration"]),
      ),
    },
    input: UpdateDestinationEndpointRequest,
    output: UpdateDestinationEndpointResponseContent,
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
      params: UpdateFlowRequest.mapFields(pick(["FlowArn"])),
      payload: UpdateFlowRequest.mapFields(
        pick([
          "sourceMonitoringConfig",
          "sourceFailoverConfig",
          "ndiConfig",
          "maintenance",
          "encodingConfig",
          "flowSize",
        ]),
      ),
    },
    input: UpdateFlowRequest,
    output: UpdateFlowResponseContent,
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
      params: UpdateFlowEntitlementRequest.mapFields(
        pick(["EntitlementArn", "FlowArn"]),
      ),
      payload: UpdateFlowEntitlementRequest.mapFields(
        pick(["description", "encryption", "subscribers", "entitlementStatus"]),
      ),
    },
    input: UpdateFlowEntitlementRequest,
    output: UpdateFlowEntitlementResponseContent,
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
      params: UpdateFlowMediaStreamRequest.mapFields(
        pick(["MediaStreamName", "FlowArn"]),
      ),
      payload: UpdateFlowMediaStreamRequest.mapFields(
        pick([
          "mediaStreamType",
          "description",
          "attributes",
          "clockRate",
          "videoFormat",
        ]),
      ),
    },
    input: UpdateFlowMediaStreamRequest,
    output: UpdateFlowMediaStreamResponseContent,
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
      params: UpdateFlowOutputRequest.mapFields(pick(["OutputArn", "FlowArn"])),
      payload: UpdateFlowOutputRequest.mapFields(
        pick([
          "destination",
          "streamId",
          "description",
          "ndiSpeedHqQuality",
          "port",
          "ndiAudioReferenceLevel",
          "encryption",
          "routerIntegrationState",
          "outputStatus",
          "vpcInterfaceAttachment",
          "ndiOutputTimecodeSource",
          "rtmpPushSettings",
          "protocol",
          "ndiProgramName",
          "maxLatency",
          "cidrAllowList",
          "smoothingLatency",
          "senderIpAddress",
          "remoteId",
          "mediaStreamOutputConfigurations",
          "senderControlPort",
          "minLatency",
          "routerIntegrationTransitEncryption",
        ]),
      ),
    },
    input: UpdateFlowOutputRequest,
    output: UpdateFlowOutputResponseContent,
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
      params: UpdateFlowSourceRequest.mapFields(pick(["SourceArn", "FlowArn"])),
      payload: UpdateFlowSourceRequest.mapFields(
        pick([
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
          "rtmpPushSettings",
          "maxBitrate",
          "protocol",
          "maxLatency",
        ]),
      ),
    },
    input: UpdateFlowSourceRequest,
    output: UpdateFlowSourceResponseContent,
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
      params: UpdateGatewayInstanceRequest.mapFields(
        pick(["GatewayInstanceArn"]),
      ),
      payload: UpdateGatewayInstanceRequest.mapFields(
        pick(["bridgePlacement"]),
      ),
    },
    input: UpdateGatewayInstanceRequest,
    output: UpdateGatewayInstanceResponseContent,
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
      params: UpdateRouterInputRequest.mapFields(pick(["Arn"])),
      payload: UpdateRouterInputRequest.mapFields(
        pick([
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
    input: UpdateRouterInputRequest,
    output: UpdateRouterInputResponseContent,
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
      params: UpdateRouterNetworkInterfaceRequest.mapFields(pick(["Arn"])),
      payload: UpdateRouterNetworkInterfaceRequest.mapFields(
        pick(["configuration", "name"]),
      ),
    },
    input: UpdateRouterNetworkInterfaceRequest,
    output: UpdateRouterNetworkInterfaceResponseContent,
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
      params: UpdateRouterOutputRequest.mapFields(pick(["Arn"])),
      payload: UpdateRouterOutputRequest.mapFields(
        pick([
          "routingScope",
          "configuration",
          "tier",
          "maximumBitrate",
          "maintenanceConfiguration",
          "processors",
          "fabricConfiguration",
          "name",
        ]),
      ),
    },
    input: UpdateRouterOutputRequest,
    output: UpdateRouterOutputResponseContent,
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
      params: UpdateSourceEndpointRequest.mapFields(pick(["Arn"])),
      payload: UpdateSourceEndpointRequest.mapFields(
        pick(["description", "configuration"]),
      ),
    },
    input: UpdateSourceEndpointRequest,
    output: UpdateSourceEndpointResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addBridgeOutputsOperation()),
  );

/** Adds sources to an existing bridge. */
export const makeAddBridgeSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addBridgeSourcesOperation()),
  );

/** Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol. */
export const makeAddFlowMediaStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowMediaStreamsOperation()),
  );

/** Adds outputs to an existing flow. You can create up to 50 outputs per flow. */
export const makeAddFlowOutputs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowOutputsOperation()),
  );

/** Adds sources to a flow. */
export const makeAddFlowSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowSourcesOperation()),
  );

/** Adds VPC interfaces to a flow. */
export const makeAddFlowVpcInterfaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(addFlowVpcInterfacesOperation()),
  );

/** Retrieves information about multiple destination endpoints in a single request. */
export const makeBatchGetDestinationEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      batchGetDestinationEndpointOperation(),
    ),
  );

/** Retrieves information about multiple router inputs in AWS Elemental MediaConnect. */
export const makeBatchGetRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(batchGetRouterInputOperation()),
  );

/** Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect. */
export const makeBatchGetRouterNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      batchGetRouterNetworkInterfaceOperation(),
    ),
  );

/** Retrieves information about multiple router outputs in AWS Elemental MediaConnect. */
export const makeBatchGetRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(batchGetRouterOutputOperation()),
  );

/** Retrieves information about multiple source endpoints in a single request. */
export const makeBatchGetSourceEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(batchGetSourceEndpointOperation()),
  );

/** Connects a source endpoint to a destination endpoint. */
export const makeConnectEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(connectEndpointsOperation()),
  );

/** Creates a new bridge. The request must include one source. */
export const makeCreateBridge = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createBridgeOperation()),
  );

/** Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50). */
export const makeCreateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createFlowOperation()),
  );

/** Creates a new gateway. The request must include at least one network (up to four). */
export const makeCreateGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createGatewayOperation()),
  );

/** Creates a new router input in AWS Elemental MediaConnect. */
export const makeCreateRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createRouterInputOperation()),
  );

/** Creates a new router network interface in AWS Elemental MediaConnect. */
export const makeCreateRouterNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      createRouterNetworkInterfaceOperation(),
    ),
  );

/** Creates a new router output in AWS Elemental MediaConnect. */
export const makeCreateRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(createRouterOutputOperation()),
  );

/** Deletes a bridge. Before you can delete a bridge, you must stop the bridge. */
export const makeDeleteBridge = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteBridgeOperation()),
  );

/** Deletes a flow. Before you can delete a flow, you must stop the flow. */
export const makeDeleteFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteFlowOperation()),
  );

/** Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges. */
export const makeDeleteGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteGatewayOperation()),
  );

/** Deletes a router input from AWS Elemental MediaConnect. */
export const makeDeleteRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteRouterInputOperation()),
  );

/** Deletes a router network interface from AWS Elemental MediaConnect. */
export const makeDeleteRouterNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      deleteRouterNetworkInterfaceOperation(),
    ),
  );

/** Deletes a router output from AWS Elemental MediaConnect. */
export const makeDeleteRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deleteRouterOutputOperation()),
  );

/** Deregisters a destination endpoint from MediaConnect. */
export const makeDeregisterDestinationEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      deregisterDestinationEndpointOperation(),
    ),
  );

/** Deregisters an instance. Before you deregister an instance, all bridges running on the instance must be stopped. If you want to deregister an instance without stopping the bridges, you must use the --force option. */
export const makeDeregisterGatewayInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      deregisterGatewayInstanceOperation(),
    ),
  );

/** Deregisters a source endpoint from MediaConnect. */
export const makeDeregisterSourceEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(deregisterSourceEndpointOperation()),
  );

/** Displays the details of a bridge. */
export const makeDescribeBridge = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeBridgeOperation()),
  );

/** Displays the details of a flow. The response includes the flow Amazon Resource Name (ARN), name, and Availability Zone, as well as details about the source, outputs, and entitlements. */
export const makeDescribeFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeFlowOperation()),
  );

/** The DescribeFlowSourceMetadata API is used to view information about the flow's source transport stream and programs. This API displays status messages about the flow's source as well as details about the program's video, audio, and other data. */
export const makeDescribeFlowSourceMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      describeFlowSourceMetadataOperation(),
    ),
  );

/** Describes the thumbnail for the flow source. */
export const makeDescribeFlowSourceThumbnail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      describeFlowSourceThumbnailOperation(),
    ),
  );

/** Displays the details of a gateway. The response includes the gateway Amazon Resource Name (ARN), name, and CIDR blocks, as well as details about the networks. */
export const makeDescribeGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeGatewayOperation()),
  );

/** Displays the details of an instance. */
export const makeDescribeGatewayInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeGatewayInstanceOperation()),
  );

/** Displays the details of an offering. The response includes the offering description, duration, outbound bandwidth, price, and Amazon Resource Name (ARN). */
export const makeDescribeOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeOfferingOperation()),
  );

/** Displays the details of a reservation. The response includes the reservation name, state, start date and time, and the details of the offering that make up the rest of the reservation (such as price, duration, and outbound bandwidth). */
export const makeDescribeReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(describeReservationOperation()),
  );

/** Disconnects a source endpoint from a destination endpoint. */
export const makeDisconnectEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(disconnectEndpointsOperation()),
  );

/** Retrieves information about a destination endpoint. */
export const makeGetDestinationEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getDestinationEndpointOperation()),
  );

/** Retrieves information about a specific router input in AWS Elemental MediaConnect. */
export const makeGetRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getRouterInputOperation()),
  );

/** Retrieves detailed metadata information about a specific router input source, including stream details and connection state. */
export const makeGetRouterInputSourceMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      getRouterInputSourceMetadataOperation(),
    ),
  );

/** Retrieves the thumbnail for a router input in AWS Elemental MediaConnect. */
export const makeGetRouterInputThumbnail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getRouterInputThumbnailOperation()),
  );

/** Retrieves information about a specific router network interface in AWS Elemental MediaConnect. */
export const makeGetRouterNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      getRouterNetworkInterfaceOperation(),
    ),
  );

/** Retrieves information about a specific router output in AWS Elemental MediaConnect. */
export const makeGetRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getRouterOutputOperation()),
  );

/** Retrieves information about a source endpoint. */
export const makeGetSourceEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(getSourceEndpointOperation()),
  );

/** Grants entitlements to an existing flow. */
export const makeGrantFlowEntitlements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(grantFlowEntitlementsOperation()),
  );

/** Displays a list of bridges that are associated with this account and an optionally specified Amazon Resource Name (ARN). This request returns a paginated result. This call returns one page. Use listBridgesPages to read subsequent pages. */
export const makeListBridges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listBridgesOperation()),
  );

/** Retrieves a list of the destination endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results. This call returns one page. Use listDestinationEndpointsPages to read subsequent pages. */
export const makeListDestinationEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listDestinationEndpointsOperation()),
  );

/** Displays a list of all entitlements that have been granted to this account. This request returns 20 results per page. This call returns one page. Use listEntitlementsPages to read subsequent pages. */
export const makeListEntitlements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listEntitlementsOperation()),
  );

/** Displays a list of flows that are associated with this account. This request returns a paginated result. This call returns one page. Use listFlowsPages to read subsequent pages. */
export const makeListFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listFlowsOperation()),
  );

/** Displays a list of instances associated with the Amazon Web Services account. This request returns a paginated result. You can use the filterArn property to display only the instances associated with the selected Gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewayInstancesPages to read subsequent pages. */
export const makeListGatewayInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listGatewayInstancesOperation()),
  );

/** Displays a list of gateways that are associated with this account. This request returns a paginated result. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listGatewaysOperation()),
  );

/** Displays a list of all offerings that are available to this account in the current Amazon Web Services Region. If you have an active reservation (which means you've purchased an offering that has already started and hasn't expired yet), your account isn't eligible for other offerings. This call returns one page. Use listOfferingsPages to read subsequent pages. */
export const makeListOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listOfferingsOperation()),
  );

/** Displays a list of all reservations that have been purchased by this account in the current Amazon Web Services Region. This list includes all reservations in all states (such as active and expired). This call returns one page. Use listReservationsPages to read subsequent pages. */
export const makeListReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listReservationsOperation()),
  );

/** Retrieves a list of router inputs in AWS Elemental MediaConnect. This call returns one page. Use listRouterInputsPages to read subsequent pages. */
export const makeListRouterInputs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listRouterInputsOperation()),
  );

/** Retrieves a list of router network interfaces in AWS Elemental MediaConnect. This call returns one page. Use listRouterNetworkInterfacesPages to read subsequent pages. */
export const makeListRouterNetworkInterfaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      listRouterNetworkInterfacesOperation(),
    ),
  );

/** Retrieves a list of router outputs in AWS Elemental MediaConnect. This call returns one page. Use listRouterOutputsPages to read subsequent pages. */
export const makeListRouterOutputs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listRouterOutputsOperation()),
  );

/** Retrieves a list of the source endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results. This call returns one page. Use listSourceEndpointsPages to read subsequent pages. */
export const makeListSourceEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listSourceEndpointsOperation()),
  );

/** Lists the tags associated with a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. */
export const makeListTagsForGlobalResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      listTagsForGlobalResourceOperation(),
    ),
  );

/** List all tags on a MediaConnect resource in the current region. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(listTagsForResourceOperation()),
  );

/** Submits a request to purchase an offering. If you already have an active reservation, you can't purchase another offering. */
export const makePurchaseOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(purchaseOfferingOperation()),
  );

/** Registers a new destination endpoint in MediaConnect. */
export const makeRegisterDestinationEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      registerDestinationEndpointOperation(),
    ),
  );

/** Registers a new source endpoint in MediaConnect. */
export const makeRegisterSourceEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(registerSourceEndpointOperation()),
  );

/** Removes an output from a bridge. */
export const makeRemoveBridgeOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeBridgeOutputOperation()),
  );

/** Removes a source from a bridge. */
export const makeRemoveBridgeSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeBridgeSourceOperation()),
  );

/** Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output. */
export const makeRemoveFlowMediaStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowMediaStreamOperation()),
  );

/** Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output. */
export const makeRemoveFlowOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowOutputOperation()),
  );

/** Removes a source from an existing flow. This request can be made only if there is more than one source on the flow. */
export const makeRemoveFlowSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowSourceOperation()),
  );

/** Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface. */
export const makeRemoveFlowVpcInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(removeFlowVpcInterfaceOperation()),
  );

/** Restarts a router input. This operation can be used to recover from errors or refresh the input state. */
export const makeRestartRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(restartRouterInputOperation()),
  );

/** Restarts a router output. This operation can be used to recover from errors or refresh the output state. */
export const makeRestartRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(restartRouterOutputOperation()),
  );

/** Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed. */
export const makeRevokeFlowEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(revokeFlowEntitlementOperation()),
  );

/** Starts a flow. */
export const makeStartFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(startFlowOperation()),
  );

/** Starts a router input in AWS Elemental MediaConnect. */
export const makeStartRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(startRouterInputOperation()),
  );

/** Starts a router output in AWS Elemental MediaConnect. */
export const makeStartRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(startRouterOutputOperation()),
  );

/** Stops a flow. */
export const makeStopFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(stopFlowOperation()),
  );

/** Stops a router input in AWS Elemental MediaConnect. */
export const makeStopRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(stopRouterInputOperation()),
  );

/** Stops a router output in AWS Elemental MediaConnect. */
export const makeStopRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(stopRouterOutputOperation()),
  );

/** Adds tags to a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. Success means AWS accepted the request. */
export const makeTagGlobalResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(tagGlobalResourceOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(tagResourceOperation()),
  );

/** Associates a router input with a router output in AWS Elemental MediaConnect. */
export const makeTakeRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(takeRouterInputOperation()),
  );

/** Removes tags from a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces. Success means AWS accepted the request. */
export const makeUntagGlobalResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(untagGlobalResourceOperation()),
  );

/** Deletes specified tags from a resource in the current region. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(untagResourceOperation()),
  );

/** Updates the bridge. */
export const makeUpdateBridge = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeOperation()),
  );

/** Updates an existing bridge output. */
export const makeUpdateBridgeOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeOutputOperation()),
  );

/** Updates an existing bridge source. */
export const makeUpdateBridgeSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeSourceOperation()),
  );

/** Updates the bridge state. */
export const makeUpdateBridgeState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateBridgeStateOperation()),
  );

/** Updates the configuration of a destination endpoint. */
export const makeUpdateDestinationEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      updateDestinationEndpointOperation(),
    ),
  );

/** Updates an existing flow. */
export const makeUpdateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowOperation()),
  );

/** Updates an entitlement. You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed. */
export const makeUpdateFlowEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowEntitlementOperation()),
  );

/** Updates an existing media stream. */
export const makeUpdateFlowMediaStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowMediaStreamOperation()),
  );

/** Updates an existing flow output. */
export const makeUpdateFlowOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowOutputOperation()),
  );

/** Updates the source of a flow. */
export const makeUpdateFlowSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateFlowSourceOperation()),
  );

/** Updates an existing gateway instance. */
export const makeUpdateGatewayInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateGatewayInstanceOperation()),
  );

/** Updates the configuration of an existing router input in AWS Elemental MediaConnect. */
export const makeUpdateRouterInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateRouterInputOperation()),
  );

/** Updates the configuration of an existing router network interface in AWS Elemental MediaConnect. */
export const makeUpdateRouterNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(
      updateRouterNetworkInterfaceOperation(),
    ),
  );

/** Updates the configuration of an existing router output in AWS Elemental MediaConnect. */
export const makeUpdateRouterOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateRouterOutputOperation()),
  );

/** Updates the configuration of a source endpoint. */
export const makeUpdateSourceEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConnectService)(updateSourceEndpointOperation()),
  );

/** The makeMediaConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaConnectClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listSourceEndpointsOperationDefinition = listSourceEndpointsOperation();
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
    describeGatewayInstance: bindOperation(describeGatewayInstanceOperation()),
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
    getRouterInputThumbnail: bindOperation(getRouterInputThumbnailOperation()),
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
    listSourceEndpoints: bindOperation(listSourceEndpointsOperationDefinition),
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
});
