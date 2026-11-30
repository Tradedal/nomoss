import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AcceptDirectConnectGatewayAssociationProposalRequest,
  AcceptDirectConnectGatewayAssociationProposalResult,
  AllocateConnectionOnInterconnectRequest,
  AllocateHostedConnectionRequest,
  AllocatePrivateVirtualInterfaceRequest,
  AllocatePublicVirtualInterfaceRequest,
  AllocateTransitVirtualInterfaceRequest,
  AllocateTransitVirtualInterfaceResult,
  AssociateConnectionsToResiliencyGroupRequest,
  AssociateConnectionsToResiliencyGroupResult,
  AssociateConnectionWithLagRequest,
  AssociateHostedConnectionRequest,
  AssociateMacSecKeyRequest,
  AssociateMacSecKeyResponse,
  AssociateVirtualInterfaceRequest,
  ConfirmConnectionRequest,
  ConfirmConnectionResponse,
  ConfirmCustomerAgreementRequest,
  ConfirmCustomerAgreementResponse,
  ConfirmPrivateVirtualInterfaceRequest,
  ConfirmPrivateVirtualInterfaceResponse,
  ConfirmPublicVirtualInterfaceRequest,
  ConfirmPublicVirtualInterfaceResponse,
  ConfirmTransitVirtualInterfaceRequest,
  ConfirmTransitVirtualInterfaceResponse,
  Connection1,
  Connections,
  CreateBGPPeerRequest,
  CreateBGPPeerResponse,
  CreateConnectionRequest,
  CreateDirectConnectGatewayAssociationProposalRequest,
  CreateDirectConnectGatewayAssociationProposalResult,
  CreateDirectConnectGatewayAssociationRequest,
  CreateDirectConnectGatewayAssociationResult,
  CreateDirectConnectGatewayRequest,
  CreateDirectConnectGatewayResult,
  CreateInterconnectRequest,
  CreateLagRequest,
  CreatePrivateVirtualInterfaceRequest,
  CreatePublicVirtualInterfaceRequest,
  CreateResiliencyGroupRequest,
  CreateResiliencyGroupResult,
  CreateTransitVirtualInterfaceRequest,
  CreateTransitVirtualInterfaceResult,
  DeleteBGPPeerRequest,
  DeleteBGPPeerResponse,
  DeleteConnectionRequest,
  DeleteDirectConnectGatewayAssociationProposalRequest,
  DeleteDirectConnectGatewayAssociationProposalResult,
  DeleteDirectConnectGatewayAssociationRequest,
  DeleteDirectConnectGatewayAssociationResult,
  DeleteDirectConnectGatewayRequest,
  DeleteDirectConnectGatewayResult,
  DeleteInterconnectRequest,
  DeleteInterconnectResponse,
  DeleteLagRequest,
  DeleteResiliencyGroupRequest,
  DeleteResiliencyGroupResult,
  DeleteVirtualInterfaceRequest,
  DeleteVirtualInterfaceResponse,
  DescribeConnectionLoaRequest,
  DescribeConnectionLoaResponse,
  DescribeConnectionsOnInterconnectRequest,
  DescribeConnectionsRequest,
  DescribeCustomerMetadataResponse,
  DescribeDirectConnectGatewayAssociationProposalsRequest,
  DescribeDirectConnectGatewayAssociationProposalsResult,
  DescribeDirectConnectGatewayAssociationsRequest,
  DescribeDirectConnectGatewayAssociationsResult,
  DescribeDirectConnectGatewayAttachmentsRequest,
  DescribeDirectConnectGatewayAttachmentsResult,
  DescribeDirectConnectGatewaysRequest,
  DescribeDirectConnectGatewaysResult,
  DescribeHostedConnectionsRequest,
  DescribeInterconnectLoaRequest,
  DescribeInterconnectLoaResponse,
  DescribeInterconnectsRequest,
  DescribeLagsRequest,
  DescribeLoaRequest,
  DescribeRouterConfigurationRequest,
  DescribeRouterConfigurationResponse,
  DescribeTagsRequest,
  DescribeTagsResponse,
  DescribeVirtualInterfacesRequest,
  DirectConnectClientException,
  DirectConnectServerException,
  DisassociateConnectionFromLagRequest,
  DisassociateConnectionsFromResiliencyGroupRequest,
  DisassociateConnectionsFromResiliencyGroupResult,
  DisassociateMacSecKeyRequest,
  DisassociateMacSecKeyResponse,
  DuplicateTagKeysException,
  GetResiliencyGroupRequest,
  GetResiliencyGroupResult,
  Interconnect1,
  Interconnects,
  Lag1,
  Lags,
  LimitExceededException,
  ListResiliencyGroupAssociationsRequest,
  ListResiliencyGroupAssociationsResult,
  ListResiliencyGroupsRequest,
  ListResiliencyGroupsResult,
  ListVirtualInterfaceRoutesRequest,
  ListVirtualInterfaceRoutesResponse,
  ListVirtualInterfaceTestHistoryRequest,
  ListVirtualInterfaceTestHistoryResponse,
  Loa1,
  Locations,
  StartBgpFailoverTestRequest,
  StartBgpFailoverTestResponse,
  StopBgpFailoverTestRequest,
  StopBgpFailoverTestResponse,
  TagResourceRequest,
  TooManyTagsException,
  Unit,
  UntagResourceRequest,
  UpdateConnectionRequest,
  UpdateConnectionsBillingModeRequest,
  UpdateConnectionsBillingModeResponse,
  UpdateDirectConnectGatewayAssociationRequest,
  UpdateDirectConnectGatewayAssociationResult,
  UpdateDirectConnectGatewayRequest,
  UpdateDirectConnectGatewayResponse,
  UpdateLagRequest,
  UpdateResiliencyGroupRequest,
  UpdateResiliencyGroupResult,
  UpdateVirtualInterfaceAttributesRequest,
  VirtualGateways,
  VirtualInterface1,
  VirtualInterfaces,
} from "./schemas.js";

export const directConnectService: AwsServiceDefinition = {
  service: "com.amazonaws.directconnect#OvertureService",
  version: "2012-10-25",
  protocol: "awsJson1_1",
  signingName: "directconnect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://directconnect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://directconnect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://directconnect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://directconnect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://directconnect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://directconnect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://directconnect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://directconnect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://directconnect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://directconnect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://directconnect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://directconnect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://directconnect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://directconnect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://directconnect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://directconnect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://directconnect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://directconnect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://directconnect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://directconnect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://directconnect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://directconnect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://directconnect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://directconnect-fips.{region}.api.amazonwebservices.eu",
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

const directConnectErrors = {
  DirectConnectClientException: {
    name: "DirectConnectClientException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DirectConnectClientException,
  },
  DirectConnectServerException: {
    name: "DirectConnectServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: DirectConnectServerException,
  },
  DuplicateTagKeysException: {
    name: "DuplicateTagKeysException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicateTagKeysException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTagsException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
};

const acceptDirectConnectGatewayAssociationProposalOperation = {
  name: "AcceptDirectConnectGatewayAssociationProposal",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "OvertureService.AcceptDirectConnectGatewayAssociationProposal",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AcceptDirectConnectGatewayAssociationProposalRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AcceptDirectConnectGatewayAssociationProposalRequest,
  output: AcceptDirectConnectGatewayAssociationProposalResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const allocateConnectionOnInterconnectOperation = {
  name: "AllocateConnectionOnInterconnect",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AllocateConnectionOnInterconnect",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AllocateConnectionOnInterconnectRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AllocateConnectionOnInterconnectRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const allocateHostedConnectionOperation = {
  name: "AllocateHostedConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AllocateHostedConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AllocateHostedConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AllocateHostedConnectionRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const allocatePrivateVirtualInterfaceOperation = {
  name: "AllocatePrivateVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AllocatePrivateVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AllocatePrivateVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AllocatePrivateVirtualInterfaceRequest,
  output: VirtualInterface1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const allocatePublicVirtualInterfaceOperation = {
  name: "AllocatePublicVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AllocatePublicVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AllocatePublicVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AllocatePublicVirtualInterfaceRequest,
  output: VirtualInterface1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const allocateTransitVirtualInterfaceOperation = {
  name: "AllocateTransitVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AllocateTransitVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AllocateTransitVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AllocateTransitVirtualInterfaceRequest,
  output: AllocateTransitVirtualInterfaceResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const associateConnectionWithLagOperation = {
  name: "AssociateConnectionWithLag",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AssociateConnectionWithLag",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateConnectionWithLagRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateConnectionWithLagRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const associateConnectionsToResiliencyGroupOperation = {
  name: "AssociateConnectionsToResiliencyGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AssociateConnectionsToResiliencyGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateConnectionsToResiliencyGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateConnectionsToResiliencyGroupRequest,
  output: AssociateConnectionsToResiliencyGroupResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const associateHostedConnectionOperation = {
  name: "AssociateHostedConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AssociateHostedConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateHostedConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateHostedConnectionRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const associateMacSecKeyOperation = {
  name: "AssociateMacSecKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AssociateMacSecKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateMacSecKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateMacSecKeyRequest,
  output: AssociateMacSecKeyResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const associateVirtualInterfaceOperation = {
  name: "AssociateVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.AssociateVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateVirtualInterfaceRequest,
  output: VirtualInterface1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const confirmConnectionOperation = {
  name: "ConfirmConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ConfirmConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmConnectionRequest,
  output: ConfirmConnectionResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const confirmCustomerAgreementOperation = {
  name: "ConfirmCustomerAgreement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ConfirmCustomerAgreement",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmCustomerAgreementRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmCustomerAgreementRequest,
  output: ConfirmCustomerAgreementResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const confirmPrivateVirtualInterfaceOperation = {
  name: "ConfirmPrivateVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ConfirmPrivateVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmPrivateVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmPrivateVirtualInterfaceRequest,
  output: ConfirmPrivateVirtualInterfaceResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const confirmPublicVirtualInterfaceOperation = {
  name: "ConfirmPublicVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ConfirmPublicVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmPublicVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmPublicVirtualInterfaceRequest,
  output: ConfirmPublicVirtualInterfaceResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const confirmTransitVirtualInterfaceOperation = {
  name: "ConfirmTransitVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ConfirmTransitVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmTransitVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmTransitVirtualInterfaceRequest,
  output: ConfirmTransitVirtualInterfaceResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createBGPPeerOperation = {
  name: "CreateBGPPeer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateBGPPeer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateBGPPeerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateBGPPeerRequest,
  output: CreateBGPPeerResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createConnectionOperation = {
  name: "CreateConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateConnectionRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createDirectConnectGatewayOperation = {
  name: "CreateDirectConnectGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateDirectConnectGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDirectConnectGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDirectConnectGatewayRequest,
  output: CreateDirectConnectGatewayResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createDirectConnectGatewayAssociationOperation = {
  name: "CreateDirectConnectGatewayAssociation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateDirectConnectGatewayAssociation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDirectConnectGatewayAssociationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDirectConnectGatewayAssociationRequest,
  output: CreateDirectConnectGatewayAssociationResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createDirectConnectGatewayAssociationProposalOperation = {
  name: "CreateDirectConnectGatewayAssociationProposal",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "OvertureService.CreateDirectConnectGatewayAssociationProposal",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDirectConnectGatewayAssociationProposalRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDirectConnectGatewayAssociationProposalRequest,
  output: CreateDirectConnectGatewayAssociationProposalResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createInterconnectOperation = {
  name: "CreateInterconnect",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateInterconnect",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateInterconnectRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateInterconnectRequest,
  output: Interconnect1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createLagOperation = {
  name: "CreateLag",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateLag",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateLagRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateLagRequest,
  output: Lag1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createPrivateVirtualInterfaceOperation = {
  name: "CreatePrivateVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreatePrivateVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreatePrivateVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreatePrivateVirtualInterfaceRequest,
  output: VirtualInterface1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createPublicVirtualInterfaceOperation = {
  name: "CreatePublicVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreatePublicVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreatePublicVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreatePublicVirtualInterfaceRequest,
  output: VirtualInterface1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createResiliencyGroupOperation = {
  name: "CreateResiliencyGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateResiliencyGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateResiliencyGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateResiliencyGroupRequest,
  output: CreateResiliencyGroupResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const createTransitVirtualInterfaceOperation = {
  name: "CreateTransitVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.CreateTransitVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTransitVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateTransitVirtualInterfaceRequest,
  output: CreateTransitVirtualInterfaceResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.LimitExceededException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteBGPPeerOperation = {
  name: "DeleteBGPPeer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteBGPPeer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteBGPPeerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteBGPPeerRequest,
  output: DeleteBGPPeerResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteConnectionOperation = {
  name: "DeleteConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteConnectionRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteDirectConnectGatewayOperation = {
  name: "DeleteDirectConnectGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteDirectConnectGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDirectConnectGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDirectConnectGatewayRequest,
  output: DeleteDirectConnectGatewayResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteDirectConnectGatewayAssociationOperation = {
  name: "DeleteDirectConnectGatewayAssociation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteDirectConnectGatewayAssociation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDirectConnectGatewayAssociationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDirectConnectGatewayAssociationRequest,
  output: DeleteDirectConnectGatewayAssociationResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteDirectConnectGatewayAssociationProposalOperation = {
  name: "DeleteDirectConnectGatewayAssociationProposal",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "OvertureService.DeleteDirectConnectGatewayAssociationProposal",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDirectConnectGatewayAssociationProposalRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDirectConnectGatewayAssociationProposalRequest,
  output: DeleteDirectConnectGatewayAssociationProposalResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteInterconnectOperation = {
  name: "DeleteInterconnect",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteInterconnect",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteInterconnectRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteInterconnectRequest,
  output: DeleteInterconnectResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteLagOperation = {
  name: "DeleteLag",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteLag",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteLagRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteLagRequest,
  output: Lag1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteResiliencyGroupOperation = {
  name: "DeleteResiliencyGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteResiliencyGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResiliencyGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResiliencyGroupRequest,
  output: DeleteResiliencyGroupResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const deleteVirtualInterfaceOperation = {
  name: "DeleteVirtualInterface",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DeleteVirtualInterface",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteVirtualInterfaceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteVirtualInterfaceRequest,
  output: DeleteVirtualInterfaceResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeConnectionLoaOperation = {
  name: "DescribeConnectionLoa",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeConnectionLoa",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeConnectionLoaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConnectionLoaRequest,
  output: DescribeConnectionLoaResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeConnectionsOperation = {
  name: "DescribeConnections",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeConnections",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeConnectionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConnectionsRequest,
  output: Connections,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeConnectionsOnInterconnectOperation = {
  name: "DescribeConnectionsOnInterconnect",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeConnectionsOnInterconnect",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeConnectionsOnInterconnectRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConnectionsOnInterconnectRequest,
  output: Connections,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeCustomerMetadataOperation = {
  name: "DescribeCustomerMetadata",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeCustomerMetadata",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: DescribeCustomerMetadataResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeDirectConnectGatewayAssociationProposalsOperation = {
  name: "DescribeDirectConnectGatewayAssociationProposals",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "OvertureService.DescribeDirectConnectGatewayAssociationProposals",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDirectConnectGatewayAssociationProposalsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDirectConnectGatewayAssociationProposalsRequest,
  output: DescribeDirectConnectGatewayAssociationProposalsResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeDirectConnectGatewayAssociationsOperation = {
  name: "DescribeDirectConnectGatewayAssociations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeDirectConnectGatewayAssociations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDirectConnectGatewayAssociationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDirectConnectGatewayAssociationsRequest,
  output: DescribeDirectConnectGatewayAssociationsResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeDirectConnectGatewayAttachmentsOperation = {
  name: "DescribeDirectConnectGatewayAttachments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeDirectConnectGatewayAttachments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDirectConnectGatewayAttachmentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDirectConnectGatewayAttachmentsRequest,
  output: DescribeDirectConnectGatewayAttachmentsResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeDirectConnectGatewaysOperation = {
  name: "DescribeDirectConnectGateways",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeDirectConnectGateways",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDirectConnectGatewaysRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDirectConnectGatewaysRequest,
  output: DescribeDirectConnectGatewaysResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeHostedConnectionsOperation = {
  name: "DescribeHostedConnections",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeHostedConnections",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeHostedConnectionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeHostedConnectionsRequest,
  output: Connections,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeInterconnectLoaOperation = {
  name: "DescribeInterconnectLoa",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeInterconnectLoa",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeInterconnectLoaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeInterconnectLoaRequest,
  output: DescribeInterconnectLoaResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeInterconnectsOperation = {
  name: "DescribeInterconnects",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeInterconnects",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeInterconnectsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeInterconnectsRequest,
  output: Interconnects,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeLagsOperation = {
  name: "DescribeLags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeLags",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeLagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeLagsRequest,
  output: Lags,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeLoaOperation = {
  name: "DescribeLoa",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeLoa",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeLoaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeLoaRequest,
  output: Loa1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeLocationsOperation = {
  name: "DescribeLocations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeLocations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: Locations,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeRouterConfigurationOperation = {
  name: "DescribeRouterConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeRouterConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeRouterConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRouterConfigurationRequest,
  output: DescribeRouterConfigurationResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeTagsOperation = {
  name: "DescribeTags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeTags",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTagsRequest,
  output: DescribeTagsResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeVirtualGatewaysOperation = {
  name: "DescribeVirtualGateways",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeVirtualGateways",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: VirtualGateways,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const describeVirtualInterfacesOperation = {
  name: "DescribeVirtualInterfaces",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DescribeVirtualInterfaces",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeVirtualInterfacesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeVirtualInterfacesRequest,
  output: VirtualInterfaces,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const disassociateConnectionFromLagOperation = {
  name: "DisassociateConnectionFromLag",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DisassociateConnectionFromLag",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateConnectionFromLagRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateConnectionFromLagRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const disassociateConnectionsFromResiliencyGroupOperation = {
  name: "DisassociateConnectionsFromResiliencyGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "OvertureService.DisassociateConnectionsFromResiliencyGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateConnectionsFromResiliencyGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateConnectionsFromResiliencyGroupRequest,
  output: DisassociateConnectionsFromResiliencyGroupResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const disassociateMacSecKeyOperation = {
  name: "DisassociateMacSecKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.DisassociateMacSecKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateMacSecKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateMacSecKeyRequest,
  output: DisassociateMacSecKeyResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const getResiliencyGroupOperation = {
  name: "GetResiliencyGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.GetResiliencyGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResiliencyGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetResiliencyGroupRequest,
  output: GetResiliencyGroupResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const listResiliencyGroupAssociationsOperation = {
  name: "ListResiliencyGroupAssociations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ListResiliencyGroupAssociations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListResiliencyGroupAssociationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListResiliencyGroupAssociationsRequest,
  output: ListResiliencyGroupAssociationsResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const listResiliencyGroupsOperation = {
  name: "ListResiliencyGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ListResiliencyGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListResiliencyGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListResiliencyGroupsRequest,
  output: ListResiliencyGroupsResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const listVirtualInterfaceRoutesOperation = {
  name: "ListVirtualInterfaceRoutes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ListVirtualInterfaceRoutes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListVirtualInterfaceRoutesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListVirtualInterfaceRoutesRequest,
  output: ListVirtualInterfaceRoutesResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const listVirtualInterfaceTestHistoryOperation = {
  name: "ListVirtualInterfaceTestHistory",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.ListVirtualInterfaceTestHistory",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListVirtualInterfaceTestHistoryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListVirtualInterfaceTestHistoryRequest,
  output: ListVirtualInterfaceTestHistoryResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const startBgpFailoverTestOperation = {
  name: "StartBgpFailoverTest",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.StartBgpFailoverTest",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartBgpFailoverTestRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartBgpFailoverTestRequest,
  output: StartBgpFailoverTestResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const stopBgpFailoverTestOperation = {
  name: "StopBgpFailoverTest",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.StopBgpFailoverTest",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopBgpFailoverTestRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopBgpFailoverTestRequest,
  output: StopBgpFailoverTestResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DuplicateTagKeysException,
    directConnectErrors.TooManyTagsException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateConnectionOperation = {
  name: "UpdateConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateConnectionRequest,
  output: Connection1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateConnectionsBillingModeOperation = {
  name: "UpdateConnectionsBillingMode",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateConnectionsBillingMode",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateConnectionsBillingModeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateConnectionsBillingModeRequest,
  output: UpdateConnectionsBillingModeResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateDirectConnectGatewayOperation = {
  name: "UpdateDirectConnectGateway",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateDirectConnectGateway",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDirectConnectGatewayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDirectConnectGatewayRequest,
  output: UpdateDirectConnectGatewayResponse,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateDirectConnectGatewayAssociationOperation = {
  name: "UpdateDirectConnectGatewayAssociation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateDirectConnectGatewayAssociation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDirectConnectGatewayAssociationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDirectConnectGatewayAssociationRequest,
  output: UpdateDirectConnectGatewayAssociationResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateLagOperation = {
  name: "UpdateLag",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateLag",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateLagRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateLagRequest,
  output: Lag1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateResiliencyGroupOperation = {
  name: "UpdateResiliencyGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateResiliencyGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateResiliencyGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateResiliencyGroupRequest,
  output: UpdateResiliencyGroupResult,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

const updateVirtualInterfaceAttributesOperation = {
  name: "UpdateVirtualInterfaceAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "OvertureService.UpdateVirtualInterfaceAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateVirtualInterfaceAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateVirtualInterfaceAttributesRequest,
  output: VirtualInterface1,
  errors: [
    directConnectErrors.DirectConnectClientException,
    directConnectErrors.DirectConnectServerException,
  ],
} as const;

/** The makeDirectConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDirectConnectClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(directConnectService);
  return {
    /** Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct Connect gateway. */
    acceptDirectConnectGatewayAssociationProposal: bindOperation(
      acceptDirectConnectGatewayAssociationProposalOperation,
    ),
    /** Deprecated. Use AllocateHostedConnection instead. */
    allocateConnectionOnInterconnect: bindOperation(
      allocateConnectionOnInterconnectOperation,
    ),
    /** Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of interconnects. */
    allocateHostedConnection: bindOperation(allocateHostedConnectionOperation),
    /** Provisions a private virtual interface to be owned by the specified Amazon Web Services account. */
    allocatePrivateVirtualInterface: bindOperation(
      allocatePrivateVirtualInterfaceOperation,
    ),
    /** Provisions a public virtual interface to be owned by the specified Amazon Web Services account. */
    allocatePublicVirtualInterface: bindOperation(
      allocatePublicVirtualInterfaceOperation,
    ),
    /** Provisions a transit virtual interface to be owned by the specified Amazon Web Services account. Use this type of interface to connect a transit gateway to your Direct Connect gateway. */
    allocateTransitVirtualInterface: bindOperation(
      allocateTransitVirtualInterfaceOperation,
    ),
    /** Associates an existing connection with a link aggregation group (LAG). The connection is interrupted and re-established as a member of the LAG (connectivity to Amazon Web Services is interrupted). The connection must be hosted on the same Direct Connect endpoint as the LAG, and its bandwidth must match the bandwidth for the LAG. You can re-associate a connection that's currently associated with a different LAG; however, if removing the connection would cause the original LAG to fall below its setting for minimum number of operational connections, the request fails. */
    associateConnectionWithLag: bindOperation(
      associateConnectionWithLagOperation,
    ),
    /** Associates one or more connections with the specified resiliency group. This operation is atomic: either all of the specified connections are associated, or the operation fails and no changes are made. */
    associateConnectionsToResiliencyGroup: bindOperation(
      associateConnectionsToResiliencyGroupOperation,
    ),
    /** Associates a hosted connection and its virtual interfaces with a link aggregation group (LAG) or interconnect. If the target interconnect or LAG has an existing hosted connection with a conflicting VLAN number or IP address, the operation fails. This action temporarily interrupts the hosted connection's connectivity to Amazon Web Services as it is being migrated. */
    associateHostedConnection: bindOperation(
      associateHostedConnectionOperation,
    ),
    /** Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key (CAK) pair with a Direct Connect connection. */
    associateMacSecKey: bindOperation(associateMacSecKeyOperation),
    /** Associates a virtual interface with a specified link aggregation group (LAG) or connection. Connectivity to Amazon Web Services is temporarily interrupted as the virtual interface is being migrated. If the target connection or LAG has an associated virtual interface with a conflicting VLAN number or a conflicting IP address, the operation fails. */
    associateVirtualInterface: bindOperation(
      associateVirtualInterfaceOperation,
    ),
    /** Confirms the creation of the specified hosted connection on an interconnect. */
    confirmConnection: bindOperation(confirmConnectionOperation),
    /** The confirmation of the terms of agreement when creating the connection/link aggregation group (LAG). */
    confirmCustomerAgreement: bindOperation(confirmCustomerAgreementOperation),
    /** Accepts ownership of a private virtual interface created by another Amazon Web Services account. */
    confirmPrivateVirtualInterface: bindOperation(
      confirmPrivateVirtualInterfaceOperation,
    ),
    /** Accepts ownership of a public virtual interface created by another Amazon Web Services account. */
    confirmPublicVirtualInterface: bindOperation(
      confirmPublicVirtualInterfaceOperation,
    ),
    /** Accepts ownership of a transit virtual interface created by another Amazon Web Services account. */
    confirmTransitVirtualInterface: bindOperation(
      confirmTransitVirtualInterfaceOperation,
    ),
    /** Creates a BGP peer on the specified virtual interface. */
    createBGPPeer: bindOperation(createBGPPeerOperation),
    /** Creates a connection between a customer network and a specific Direct Connect location. */
    createConnection: bindOperation(createConnectionOperation),
    /** Creates a Direct Connect gateway, which is an intermediate object that enables you to connect a set of virtual interfaces and virtual private gateways. A Direct Connect gateway is global and visible in any Amazon Web Services Region after it is created. The virtual interfaces and virtual private gateways that are connected through a Direct Connect gateway can be in different Amazon Web Services Regions. This enables you to connect to a VPC in any Region, regardless of the Region in which the virtual interfaces are located, and pass traffic between them. */
    createDirectConnectGateway: bindOperation(
      createDirectConnectGatewayOperation,
    ),
    /** Creates an association between a Direct Connect gateway and a virtual private gateway. The virtual private gateway must be attached to a VPC and must not be associated with another Direct Connect gateway. */
    createDirectConnectGatewayAssociation: bindOperation(
      createDirectConnectGatewayAssociationOperation,
    ),
    /** Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway. */
    createDirectConnectGatewayAssociationProposal: bindOperation(
      createDirectConnectGatewayAssociationProposalOperation,
    ),
    /** Creates an interconnect between an Direct Connect Partner's network and a specific Direct Connect location. */
    createInterconnect: bindOperation(createInterconnectOperation),
    /** Creates a link aggregation group (LAG) with the specified number of bundled physical dedicated connections between the customer network and a specific Direct Connect location. A LAG is a logical interface that uses the Link Aggregation Control Protocol (LACP) to aggregate multiple interfaces, enabling you to treat them as a single interface. */
    createLag: bindOperation(createLagOperation),
    /** Creates a private virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A private virtual interface can be connected to either a Direct Connect gateway or a Virtual Private Gateway (VGW). Connecting the private virtual interface to a Direct Connect gateway enables the possibility for connecting to multiple VPCs, including VPCs in different Amazon Web Services Regions. Connecting the private virtual interface to a VGW only provides access to a single VPC within the same Region. */
    createPrivateVirtualInterface: bindOperation(
      createPrivateVirtualInterfaceOperation,
    ),
    /** Creates a public virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A public virtual interface supports sending traffic to public services of Amazon Web Services such as Amazon S3. */
    createPublicVirtualInterface: bindOperation(
      createPublicVirtualInterfaceOperation,
    ),
    /** Creates a resiliency group. A resiliency group lets you group Direct Connect connections together and manage them as a single unit to meet a target resiliency model. */
    createResiliencyGroup: bindOperation(createResiliencyGroupOperation),
    /** Creates a transit virtual interface. A transit virtual interface should be used to access one or more transit gateways associated with Direct Connect gateways. A transit virtual interface enables the connection of multiple VPCs attached to a transit gateway to a Direct Connect gateway. */
    createTransitVirtualInterface: bindOperation(
      createTransitVirtualInterfaceOperation,
    ),
    /** Deletes the specified BGP peer on the specified virtual interface with the specified customer address and ASN. */
    deleteBGPPeer: bindOperation(deleteBGPPeerOperation),
    /** Deletes the specified connection. */
    deleteConnection: bindOperation(deleteConnectionOperation),
    /** Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that are attached to the Direct Connect gateway and disassociate all virtual private gateways associated with the Direct Connect gateway. */
    deleteDirectConnectGateway: bindOperation(
      deleteDirectConnectGatewayOperation,
    ),
    /** Deletes the association between the specified Direct Connect gateway and virtual private gateway. */
    deleteDirectConnectGatewayAssociation: bindOperation(
      deleteDirectConnectGatewayAssociationOperation,
    ),
    /** Deletes the association proposal request between the specified Direct Connect gateway and virtual private gateway or transit gateway. */
    deleteDirectConnectGatewayAssociationProposal: bindOperation(
      deleteDirectConnectGatewayAssociationProposalOperation,
    ),
    /** Deletes the specified interconnect. */
    deleteInterconnect: bindOperation(deleteInterconnectOperation),
    /** Deletes the specified link aggregation group (LAG). You cannot delete a LAG if it has active virtual interfaces or hosted connections. */
    deleteLag: bindOperation(deleteLagOperation),
    /** Deletes the specified resiliency group. Deletion is asynchronous: the resiliency group transitions through the deleting state before it reaches the deleted state. The response returns the resiliency group so you can observe its current state without a subsequent GetResiliencyGroup call. */
    deleteResiliencyGroup: bindOperation(deleteResiliencyGroupOperation),
    /** Deletes a virtual interface. */
    deleteVirtualInterface: bindOperation(deleteVirtualInterfaceOperation),
    /** Deprecated. Use DescribeLoa instead. */
    describeConnectionLoa: bindOperation(describeConnectionLoaOperation),
    /** Displays the specified connection or all connections in this Region. */
    describeConnections: bindOperation(describeConnectionsOperation),
    /** Deprecated. Use DescribeHostedConnections instead. */
    describeConnectionsOnInterconnect: bindOperation(
      describeConnectionsOnInterconnectOperation,
    ),
    /** Get and view a list of customer agreements, along with their signed status and whether the customer is an NNIPartner, NNIPartnerV2, or a nonPartner. */
    describeCustomerMetadata: bindOperation(describeCustomerMetadataOperation),
    /** Describes one or more association proposals for connection between a virtual private gateway or transit gateway and a Direct Connect gateway. */
    describeDirectConnectGatewayAssociationProposals: bindOperation(
      describeDirectConnectGatewayAssociationProposalsOperation,
    ),
    /** Lists the associations between your Direct Connect gateways and virtual private gateways and transit gateways. You must specify one of the following: */
    describeDirectConnectGatewayAssociations: bindOperation(
      describeDirectConnectGatewayAssociationsOperation,
    ),
    /** Lists the attachments between your Direct Connect gateways and virtual interfaces. You must specify a Direct Connect gateway, a virtual interface, or both. If you specify a Direct Connect gateway, the response contains all virtual interfaces attached to the Direct Connect gateway. If you specify a virtual interface, the response contains all Direct Connect gateways attached to the virtual interface. If you specify both, the response contains the attachment between the Direct Connect gateway and the virtual interface. */
    describeDirectConnectGatewayAttachments: bindOperation(
      describeDirectConnectGatewayAttachmentsOperation,
    ),
    /** Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned. */
    describeDirectConnectGateways: bindOperation(
      describeDirectConnectGatewaysOperation,
    ),
    /** Lists the hosted connections that have been provisioned on the specified interconnect or link aggregation group (LAG). */
    describeHostedConnections: bindOperation(
      describeHostedConnectionsOperation,
    ),
    /** Deprecated. Use DescribeLoa instead. */
    describeInterconnectLoa: bindOperation(describeInterconnectLoaOperation),
    /** Lists the interconnects owned by the Amazon Web Services account or only the specified interconnect. */
    describeInterconnects: bindOperation(describeInterconnectsOperation),
    /** Describes all your link aggregation groups (LAG) or the specified LAG. */
    describeLags: bindOperation(describeLagsOperation),
    /** Gets the LOA-CFA for a connection, interconnect, or link aggregation group (LAG). */
    describeLoa: bindOperation(describeLoaOperation),
    /** Lists the Direct Connect locations in the current Amazon Web Services Region. These are the locations that can be selected when calling CreateConnection or CreateInterconnect. */
    describeLocations: bindOperation(describeLocationsOperation),
    /** Details about the router. */
    describeRouterConfiguration: bindOperation(
      describeRouterConfigurationOperation,
    ),
    /** Describes the tags associated with the specified Direct Connect resources. */
    describeTags: bindOperation(describeTagsOperation),
    /** Deprecated. Use DescribeVpnGateways instead. See DescribeVPNGateways in the Amazon Elastic Compute Cloud API Reference. */
    describeVirtualGateways: bindOperation(describeVirtualGatewaysOperation),
    /** Displays all virtual interfaces for an Amazon Web Services account. Virtual interfaces deleted fewer than 15 minutes before you make the request are also returned. If you specify a connection ID, only the virtual interfaces associated with the connection are returned. If you specify a virtual interface ID, then only a single virtual interface is returned. */
    describeVirtualInterfaces: bindOperation(
      describeVirtualInterfacesOperation,
    ),
    /** Disassociates a connection from a link aggregation group (LAG). The connection is interrupted and re-established as a standalone connection (the connection is not deleted; to delete the connection, use the DeleteConnection request). If the LAG has associated virtual interfaces or hosted connections, they remain associated with the LAG. A disassociated connection owned by an Direct Connect Partner is automatically converted to an interconnect. */
    disassociateConnectionFromLag: bindOperation(
      disassociateConnectionFromLagOperation,
    ),
    /** Disassociates one or more connections from the specified resiliency group. This operation is atomic: either all of the specified connections are disassociated, or the operation fails and no changes are made. */
    disassociateConnectionsFromResiliencyGroup: bindOperation(
      disassociateConnectionsFromResiliencyGroupOperation,
    ),
    /** Removes the association between a MAC Security (MACsec) security key and a Direct Connect connection. */
    disassociateMacSecKey: bindOperation(disassociateMacSecKeyOperation),
    /** Gets information about the specified resiliency group. */
    getResiliencyGroup: bindOperation(getResiliencyGroupOperation),
    /** Lists the connection associations for the specified resiliency group. */
    listResiliencyGroupAssociations: bindOperation(
      listResiliencyGroupAssociationsOperation,
    ),
    /** Lists the resiliency groups owned by your Amazon Web Services account in the current Amazon Web Services Region. */
    listResiliencyGroups: bindOperation(listResiliencyGroupsOperation),
    /** Lists the routes for the specified virtual interface. */
    listVirtualInterfaceRoutes: bindOperation(
      listVirtualInterfaceRoutesOperation,
    ),
    /** Lists the virtual interface failover test history. */
    listVirtualInterfaceTestHistory: bindOperation(
      listVirtualInterfaceTestHistoryOperation,
    ),
    /** Starts the virtual interface failover test that verifies your configuration meets your resiliency requirements by placing the BGP peering session in the DOWN state. You can then send traffic to verify that there are no outages. */
    startBgpFailoverTest: bindOperation(startBgpFailoverTestOperation),
    /** Stops the virtual interface failover test. */
    stopBgpFailoverTest: bindOperation(stopBgpFailoverTestOperation),
    /** Adds the specified tags to the specified Direct Connect resource. Each resource can have a maximum of 50 tags. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes one or more tags from the specified Direct Connect resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the Direct Connect connection configuration. */
    updateConnection: bindOperation(updateConnectionOperation),
    /** Updates the billing mode for the specified Direct Connect connections. You can update the billing mode for up to 200 connections in a single request. */
    updateConnectionsBillingMode: bindOperation(
      updateConnectionsBillingModeOperation,
    ),
    /** Updates the name of a current Direct Connect gateway. */
    updateDirectConnectGateway: bindOperation(
      updateDirectConnectGatewayOperation,
    ),
    /** Updates the specified attributes of the Direct Connect gateway association. */
    updateDirectConnectGatewayAssociation: bindOperation(
      updateDirectConnectGatewayAssociationOperation,
    ),
    /** Updates the attributes of the specified link aggregation group (LAG). */
    updateLag: bindOperation(updateLagOperation),
    /** Updates the name of the specified resiliency group. */
    updateResiliencyGroup: bindOperation(updateResiliencyGroupOperation),
    /** Updates the specified attributes of the specified virtual private interface. */
    updateVirtualInterfaceAttributes: bindOperation(
      updateVirtualInterfaceAttributesOperation,
    ),
  };
});
