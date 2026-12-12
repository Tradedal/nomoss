import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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

const directConnectErrorDirectConnectClientException = {
  name: "DirectConnectClientException",
  retryable: null,
  schema: Schemas.DirectConnectClientException,
};

const directConnectErrorDirectConnectServerException = {
  name: "DirectConnectServerException",
  retryable: null,
  schema: Schemas.DirectConnectServerException,
};

const directConnectErrorDuplicateTagKeysException = {
  name: "DuplicateTagKeysException",
  retryable: null,
  schema: Schemas.DuplicateTagKeysException,
};

const directConnectErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const directConnectErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const acceptDirectConnectGatewayAssociationProposalOperation = () =>
  ({
    name: "AcceptDirectConnectGatewayAssociationProposal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "OvertureService.AcceptDirectConnectGatewayAssociationProposal",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas.AcceptDirectConnectGatewayAssociationProposalRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.AcceptDirectConnectGatewayAssociationProposalRequest,
    output: Schemas.AcceptDirectConnectGatewayAssociationProposalResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const allocateConnectionOnInterconnectOperation = () =>
  ({
    name: "AllocateConnectionOnInterconnect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AllocateConnectionOnInterconnect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AllocateConnectionOnInterconnectRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AllocateConnectionOnInterconnectRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const allocateHostedConnectionOperation = () =>
  ({
    name: "AllocateHostedConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AllocateHostedConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AllocateHostedConnectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AllocateHostedConnectionRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const allocatePrivateVirtualInterfaceOperation = () =>
  ({
    name: "AllocatePrivateVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AllocatePrivateVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AllocatePrivateVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AllocatePrivateVirtualInterfaceRequest,
    output: Schemas.VirtualInterface1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const allocatePublicVirtualInterfaceOperation = () =>
  ({
    name: "AllocatePublicVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AllocatePublicVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AllocatePublicVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AllocatePublicVirtualInterfaceRequest,
    output: Schemas.VirtualInterface1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const allocateTransitVirtualInterfaceOperation = () =>
  ({
    name: "AllocateTransitVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AllocateTransitVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AllocateTransitVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AllocateTransitVirtualInterfaceRequest,
    output: Schemas.AllocateTransitVirtualInterfaceResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const associateConnectionWithLagOperation = () =>
  ({
    name: "AssociateConnectionWithLag",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AssociateConnectionWithLag",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateConnectionWithLagRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateConnectionWithLagRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorLimitExceededException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const associateConnectionsToResiliencyGroupOperation = () =>
  ({
    name: "AssociateConnectionsToResiliencyGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AssociateConnectionsToResiliencyGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateConnectionsToResiliencyGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateConnectionsToResiliencyGroupRequest,
    output: Schemas.AssociateConnectionsToResiliencyGroupResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorLimitExceededException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const associateHostedConnectionOperation = () =>
  ({
    name: "AssociateHostedConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AssociateHostedConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateHostedConnectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateHostedConnectionRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const associateMacSecKeyOperation = () =>
  ({
    name: "AssociateMacSecKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AssociateMacSecKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateMacSecKeyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateMacSecKeyRequest,
    output: Schemas.AssociateMacSecKeyResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const associateVirtualInterfaceOperation = () =>
  ({
    name: "AssociateVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.AssociateVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateVirtualInterfaceRequest,
    output: Schemas.VirtualInterface1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const confirmConnectionOperation = () =>
  ({
    name: "ConfirmConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ConfirmConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmConnectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmConnectionRequest,
    output: Schemas.ConfirmConnectionResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const confirmCustomerAgreementOperation = () =>
  ({
    name: "ConfirmCustomerAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ConfirmCustomerAgreement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmCustomerAgreementRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmCustomerAgreementRequest,
    output: Schemas.ConfirmCustomerAgreementResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const confirmPrivateVirtualInterfaceOperation = () =>
  ({
    name: "ConfirmPrivateVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ConfirmPrivateVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmPrivateVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmPrivateVirtualInterfaceRequest,
    output: Schemas.ConfirmPrivateVirtualInterfaceResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const confirmPublicVirtualInterfaceOperation = () =>
  ({
    name: "ConfirmPublicVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ConfirmPublicVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmPublicVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmPublicVirtualInterfaceRequest,
    output: Schemas.ConfirmPublicVirtualInterfaceResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const confirmTransitVirtualInterfaceOperation = () =>
  ({
    name: "ConfirmTransitVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ConfirmTransitVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmTransitVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmTransitVirtualInterfaceRequest,
    output: Schemas.ConfirmTransitVirtualInterfaceResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createBGPPeerOperation = () =>
  ({
    name: "CreateBGPPeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateBGPPeer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateBGPPeerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateBGPPeerRequest,
    output: Schemas.CreateBGPPeerResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateConnectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateConnectionRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createDirectConnectGatewayOperation = () =>
  ({
    name: "CreateDirectConnectGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateDirectConnectGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateDirectConnectGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDirectConnectGatewayRequest,
    output: Schemas.CreateDirectConnectGatewayResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createDirectConnectGatewayAssociationOperation = () =>
  ({
    name: "CreateDirectConnectGatewayAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateDirectConnectGatewayAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateDirectConnectGatewayAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDirectConnectGatewayAssociationRequest,
    output: Schemas.CreateDirectConnectGatewayAssociationResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createDirectConnectGatewayAssociationProposalOperation = () =>
  ({
    name: "CreateDirectConnectGatewayAssociationProposal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "OvertureService.CreateDirectConnectGatewayAssociationProposal",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas.CreateDirectConnectGatewayAssociationProposalRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.CreateDirectConnectGatewayAssociationProposalRequest,
    output: Schemas.CreateDirectConnectGatewayAssociationProposalResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createInterconnectOperation = () =>
  ({
    name: "CreateInterconnect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateInterconnect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateInterconnectRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateInterconnectRequest,
    output: Schemas.Interconnect1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createLagOperation = () =>
  ({
    name: "CreateLag",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateLag",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateLagRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateLagRequest,
    output: Schemas.Lag1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createPrivateVirtualInterfaceOperation = () =>
  ({
    name: "CreatePrivateVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreatePrivateVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreatePrivateVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePrivateVirtualInterfaceRequest,
    output: Schemas.VirtualInterface1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createPublicVirtualInterfaceOperation = () =>
  ({
    name: "CreatePublicVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreatePublicVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreatePublicVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePublicVirtualInterfaceRequest,
    output: Schemas.VirtualInterface1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createResiliencyGroupOperation = () =>
  ({
    name: "CreateResiliencyGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateResiliencyGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateResiliencyGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateResiliencyGroupRequest,
    output: Schemas.CreateResiliencyGroupResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const createTransitVirtualInterfaceOperation = () =>
  ({
    name: "CreateTransitVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.CreateTransitVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTransitVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTransitVirtualInterfaceRequest,
    output: Schemas.CreateTransitVirtualInterfaceResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorLimitExceededException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteBGPPeerOperation = () =>
  ({
    name: "DeleteBGPPeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteBGPPeer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteBGPPeerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteBGPPeerRequest,
    output: Schemas.DeleteBGPPeerResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteConnectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteConnectionRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteDirectConnectGatewayOperation = () =>
  ({
    name: "DeleteDirectConnectGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteDirectConnectGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteDirectConnectGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDirectConnectGatewayRequest,
    output: Schemas.DeleteDirectConnectGatewayResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteDirectConnectGatewayAssociationOperation = () =>
  ({
    name: "DeleteDirectConnectGatewayAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteDirectConnectGatewayAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteDirectConnectGatewayAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDirectConnectGatewayAssociationRequest,
    output: Schemas.DeleteDirectConnectGatewayAssociationResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteDirectConnectGatewayAssociationProposalOperation = () =>
  ({
    name: "DeleteDirectConnectGatewayAssociationProposal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "OvertureService.DeleteDirectConnectGatewayAssociationProposal",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas.DeleteDirectConnectGatewayAssociationProposalRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.DeleteDirectConnectGatewayAssociationProposalRequest,
    output: Schemas.DeleteDirectConnectGatewayAssociationProposalResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteInterconnectOperation = () =>
  ({
    name: "DeleteInterconnect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteInterconnect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteInterconnectRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteInterconnectRequest,
    output: Schemas.DeleteInterconnectResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteLagOperation = () =>
  ({
    name: "DeleteLag",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteLag",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteLagRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteLagRequest,
    output: Schemas.Lag1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteResiliencyGroupOperation = () =>
  ({
    name: "DeleteResiliencyGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteResiliencyGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResiliencyGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResiliencyGroupRequest,
    output: Schemas.DeleteResiliencyGroupResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const deleteVirtualInterfaceOperation = () =>
  ({
    name: "DeleteVirtualInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DeleteVirtualInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteVirtualInterfaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteVirtualInterfaceRequest,
    output: Schemas.DeleteVirtualInterfaceResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeConnectionLoaOperation = () =>
  ({
    name: "DescribeConnectionLoa",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeConnectionLoa",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeConnectionLoaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeConnectionLoaRequest,
    output: Schemas.DescribeConnectionLoaResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeConnectionsOperation = () =>
  ({
    name: "DescribeConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeConnections",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeConnectionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeConnectionsRequest,
    output: Schemas.Connections,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeConnectionsOnInterconnectOperation = () =>
  ({
    name: "DescribeConnectionsOnInterconnect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeConnectionsOnInterconnect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeConnectionsOnInterconnectRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeConnectionsOnInterconnectRequest,
    output: Schemas.Connections,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeCustomerMetadataOperation = () =>
  ({
    name: "DescribeCustomerMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeCustomerMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: Schemas.DescribeCustomerMetadataResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeDirectConnectGatewayAssociationProposalsOperation = () =>
  ({
    name: "DescribeDirectConnectGatewayAssociationProposals",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "OvertureService.DescribeDirectConnectGatewayAssociationProposals",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas.DescribeDirectConnectGatewayAssociationProposalsRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.DescribeDirectConnectGatewayAssociationProposalsRequest,
    output: Schemas.DescribeDirectConnectGatewayAssociationProposalsResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeDirectConnectGatewayAssociationsOperation = () =>
  ({
    name: "DescribeDirectConnectGatewayAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "OvertureService.DescribeDirectConnectGatewayAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDirectConnectGatewayAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDirectConnectGatewayAssociationsRequest,
    output: Schemas.DescribeDirectConnectGatewayAssociationsResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeDirectConnectGatewayAttachmentsOperation = () =>
  ({
    name: "DescribeDirectConnectGatewayAttachments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeDirectConnectGatewayAttachments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDirectConnectGatewayAttachmentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDirectConnectGatewayAttachmentsRequest,
    output: Schemas.DescribeDirectConnectGatewayAttachmentsResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeDirectConnectGatewaysOperation = () =>
  ({
    name: "DescribeDirectConnectGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeDirectConnectGateways",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDirectConnectGatewaysRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDirectConnectGatewaysRequest,
    output: Schemas.DescribeDirectConnectGatewaysResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeHostedConnectionsOperation = () =>
  ({
    name: "DescribeHostedConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeHostedConnections",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeHostedConnectionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeHostedConnectionsRequest,
    output: Schemas.Connections,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeInterconnectLoaOperation = () =>
  ({
    name: "DescribeInterconnectLoa",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeInterconnectLoa",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeInterconnectLoaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInterconnectLoaRequest,
    output: Schemas.DescribeInterconnectLoaResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeInterconnectsOperation = () =>
  ({
    name: "DescribeInterconnects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeInterconnects",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeInterconnectsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInterconnectsRequest,
    output: Schemas.Interconnects,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeLagsOperation = () =>
  ({
    name: "DescribeLags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeLags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLagsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLagsRequest,
    output: Schemas.Lags,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeLoaOperation = () =>
  ({
    name: "DescribeLoa",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeLoa",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLoaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLoaRequest,
    output: Schemas.Loa1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeLocationsOperation = () =>
  ({
    name: "DescribeLocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeLocations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: Schemas.Locations,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeRouterConfigurationOperation = () =>
  ({
    name: "DescribeRouterConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeRouterConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeRouterConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeRouterConfigurationRequest,
    output: Schemas.DescribeRouterConfigurationResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeTagsOperation = () =>
  ({
    name: "DescribeTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTagsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTagsRequest,
    output: Schemas.DescribeTagsResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeVirtualGatewaysOperation = () =>
  ({
    name: "DescribeVirtualGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeVirtualGateways",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: Schemas.VirtualGateways,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const describeVirtualInterfacesOperation = () =>
  ({
    name: "DescribeVirtualInterfaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DescribeVirtualInterfaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeVirtualInterfacesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeVirtualInterfacesRequest,
    output: Schemas.VirtualInterfaces,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const disassociateConnectionFromLagOperation = () =>
  ({
    name: "DisassociateConnectionFromLag",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DisassociateConnectionFromLag",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateConnectionFromLagRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateConnectionFromLagRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const disassociateConnectionsFromResiliencyGroupOperation = () =>
  ({
    name: "DisassociateConnectionsFromResiliencyGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "OvertureService.DisassociateConnectionsFromResiliencyGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateConnectionsFromResiliencyGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateConnectionsFromResiliencyGroupRequest,
    output: Schemas.DisassociateConnectionsFromResiliencyGroupResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const disassociateMacSecKeyOperation = () =>
  ({
    name: "DisassociateMacSecKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.DisassociateMacSecKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateMacSecKeyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateMacSecKeyRequest,
    output: Schemas.DisassociateMacSecKeyResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const getResiliencyGroupOperation = () =>
  ({
    name: "GetResiliencyGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.GetResiliencyGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetResiliencyGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResiliencyGroupRequest,
    output: Schemas.GetResiliencyGroupResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const listResiliencyGroupAssociationsOperation = () =>
  ({
    name: "ListResiliencyGroupAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ListResiliencyGroupAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListResiliencyGroupAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResiliencyGroupAssociationsRequest,
    output: Schemas.ListResiliencyGroupAssociationsResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const listResiliencyGroupsOperation = () =>
  ({
    name: "ListResiliencyGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ListResiliencyGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListResiliencyGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResiliencyGroupsRequest,
    output: Schemas.ListResiliencyGroupsResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const listVirtualInterfaceRoutesOperation = () =>
  ({
    name: "ListVirtualInterfaceRoutes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ListVirtualInterfaceRoutes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListVirtualInterfaceRoutesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListVirtualInterfaceRoutesRequest,
    output: Schemas.ListVirtualInterfaceRoutesResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const listVirtualInterfaceTestHistoryOperation = () =>
  ({
    name: "ListVirtualInterfaceTestHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.ListVirtualInterfaceTestHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListVirtualInterfaceTestHistoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListVirtualInterfaceTestHistoryRequest,
    output: Schemas.ListVirtualInterfaceTestHistoryResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const startBgpFailoverTestOperation = () =>
  ({
    name: "StartBgpFailoverTest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.StartBgpFailoverTest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartBgpFailoverTestRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartBgpFailoverTestRequest,
    output: Schemas.StartBgpFailoverTestResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const stopBgpFailoverTestOperation = () =>
  ({
    name: "StopBgpFailoverTest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.StopBgpFailoverTest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopBgpFailoverTestRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopBgpFailoverTestRequest,
    output: Schemas.StopBgpFailoverTestResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDuplicateTagKeysException,
      directConnectErrorTooManyTagsException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateConnectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateConnectionRequest,
    output: Schemas.Connection1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateConnectionsBillingModeOperation = () =>
  ({
    name: "UpdateConnectionsBillingMode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateConnectionsBillingMode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateConnectionsBillingModeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateConnectionsBillingModeRequest,
    output: Schemas.UpdateConnectionsBillingModeResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateDirectConnectGatewayOperation = () =>
  ({
    name: "UpdateDirectConnectGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateDirectConnectGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDirectConnectGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDirectConnectGatewayRequest,
    output: Schemas.UpdateDirectConnectGatewayResponse,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateDirectConnectGatewayAssociationOperation = () =>
  ({
    name: "UpdateDirectConnectGatewayAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateDirectConnectGatewayAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDirectConnectGatewayAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDirectConnectGatewayAssociationRequest,
    output: Schemas.UpdateDirectConnectGatewayAssociationResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateLagOperation = () =>
  ({
    name: "UpdateLag",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateLag",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateLagRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateLagRequest,
    output: Schemas.Lag1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateResiliencyGroupOperation = () =>
  ({
    name: "UpdateResiliencyGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateResiliencyGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateResiliencyGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResiliencyGroupRequest,
    output: Schemas.UpdateResiliencyGroupResult,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

const updateVirtualInterfaceAttributesOperation = () =>
  ({
    name: "UpdateVirtualInterfaceAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OvertureService.UpdateVirtualInterfaceAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateVirtualInterfaceAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateVirtualInterfaceAttributesRequest,
    output: Schemas.VirtualInterface1,
    errors: [
      directConnectErrorDirectConnectClientException,
      directConnectErrorDirectConnectServerException,
    ],
  }) as const;

/** Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct Connect gateway. */
export const makeAcceptDirectConnectGatewayAssociationProposal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      acceptDirectConnectGatewayAssociationProposalOperation(),
    ),
  );

/** Deprecated. Use AllocateHostedConnection instead. */
export const makeAllocateConnectionOnInterconnect = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      allocateConnectionOnInterconnectOperation(),
    ),
  );

/** Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of interconnects. */
export const makeAllocateHostedConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      allocateHostedConnectionOperation(),
    ),
  );

/** Provisions a private virtual interface to be owned by the specified Amazon Web Services account. */
export const makeAllocatePrivateVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      allocatePrivateVirtualInterfaceOperation(),
    ),
  );

/** Provisions a public virtual interface to be owned by the specified Amazon Web Services account. */
export const makeAllocatePublicVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      allocatePublicVirtualInterfaceOperation(),
    ),
  );

/** Provisions a transit virtual interface to be owned by the specified Amazon Web Services account. Use this type of interface to connect a transit gateway to your Direct Connect gateway. */
export const makeAllocateTransitVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      allocateTransitVirtualInterfaceOperation(),
    ),
  );

/** Associates an existing connection with a link aggregation group (LAG). The connection is interrupted and re-established as a member of the LAG (connectivity to Amazon Web Services is interrupted). The connection must be hosted on the same Direct Connect endpoint as the LAG, and its bandwidth must match the bandwidth for the LAG. You can re-associate a connection that's currently associated with a different LAG; however, if removing the connection would cause the original LAG to fall below its setting for minimum number of operational connections, the request fails. */
export const makeAssociateConnectionWithLag = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      associateConnectionWithLagOperation(),
    ),
  );

/** Associates one or more connections with the specified resiliency group. This operation is atomic: either all of the specified connections are associated, or the operation fails and no changes are made. */
export const makeAssociateConnectionsToResiliencyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      associateConnectionsToResiliencyGroupOperation(),
    ),
  );

/** Associates a hosted connection and its virtual interfaces with a link aggregation group (LAG) or interconnect. If the target interconnect or LAG has an existing hosted connection with a conflicting VLAN number or IP address, the operation fails. This action temporarily interrupts the hosted connection's connectivity to Amazon Web Services as it is being migrated. */
export const makeAssociateHostedConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      associateHostedConnectionOperation(),
    ),
  );

/** Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key (CAK) pair with a Direct Connect connection. */
export const makeAssociateMacSecKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(associateMacSecKeyOperation()),
  );

/** Associates a virtual interface with a specified link aggregation group (LAG) or connection. Connectivity to Amazon Web Services is temporarily interrupted as the virtual interface is being migrated. If the target connection or LAG has an associated virtual interface with a conflicting VLAN number or a conflicting IP address, the operation fails. */
export const makeAssociateVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      associateVirtualInterfaceOperation(),
    ),
  );

/** Confirms the creation of the specified hosted connection on an interconnect. */
export const makeConfirmConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(confirmConnectionOperation()),
  );

/** The confirmation of the terms of agreement when creating the connection/link aggregation group (LAG). */
export const makeConfirmCustomerAgreement = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      confirmCustomerAgreementOperation(),
    ),
  );

/** Accepts ownership of a private virtual interface created by another Amazon Web Services account. */
export const makeConfirmPrivateVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      confirmPrivateVirtualInterfaceOperation(),
    ),
  );

/** Accepts ownership of a public virtual interface created by another Amazon Web Services account. */
export const makeConfirmPublicVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      confirmPublicVirtualInterfaceOperation(),
    ),
  );

/** Accepts ownership of a transit virtual interface created by another Amazon Web Services account. */
export const makeConfirmTransitVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      confirmTransitVirtualInterfaceOperation(),
    ),
  );

/** Creates a BGP peer on the specified virtual interface. */
export const makeCreateBGPPeer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(createBGPPeerOperation()),
  );

/** Creates a connection between a customer network and a specific Direct Connect location. */
export const makeCreateConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(createConnectionOperation()),
  );

/** Creates a Direct Connect gateway, which is an intermediate object that enables you to connect a set of virtual interfaces and virtual private gateways. A Direct Connect gateway is global and visible in any Amazon Web Services Region after it is created. The virtual interfaces and virtual private gateways that are connected through a Direct Connect gateway can be in different Amazon Web Services Regions. This enables you to connect to a VPC in any Region, regardless of the Region in which the virtual interfaces are located, and pass traffic between them. */
export const makeCreateDirectConnectGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      createDirectConnectGatewayOperation(),
    ),
  );

/** Creates an association between a Direct Connect gateway and a virtual private gateway. The virtual private gateway must be attached to a VPC and must not be associated with another Direct Connect gateway. */
export const makeCreateDirectConnectGatewayAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      createDirectConnectGatewayAssociationOperation(),
    ),
  );

/** Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway. */
export const makeCreateDirectConnectGatewayAssociationProposal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      createDirectConnectGatewayAssociationProposalOperation(),
    ),
  );

/** Creates an interconnect between an Direct Connect Partner's network and a specific Direct Connect location. */
export const makeCreateInterconnect = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(createInterconnectOperation()),
  );

/** Creates a link aggregation group (LAG) with the specified number of bundled physical dedicated connections between the customer network and a specific Direct Connect location. A LAG is a logical interface that uses the Link Aggregation Control Protocol (LACP) to aggregate multiple interfaces, enabling you to treat them as a single interface. */
export const makeCreateLag = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(createLagOperation()),
  );

/** Creates a private virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A private virtual interface can be connected to either a Direct Connect gateway or a Virtual Private Gateway (VGW). Connecting the private virtual interface to a Direct Connect gateway enables the possibility for connecting to multiple VPCs, including VPCs in different Amazon Web Services Regions. Connecting the private virtual interface to a VGW only provides access to a single VPC within the same Region. */
export const makeCreatePrivateVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      createPrivateVirtualInterfaceOperation(),
    ),
  );

/** Creates a public virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A public virtual interface supports sending traffic to public services of Amazon Web Services such as Amazon S3. */
export const makeCreatePublicVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      createPublicVirtualInterfaceOperation(),
    ),
  );

/** Creates a resiliency group. A resiliency group lets you group Direct Connect connections together and manage them as a single unit to meet a target resiliency model. */
export const makeCreateResiliencyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(createResiliencyGroupOperation()),
  );

/** Creates a transit virtual interface. A transit virtual interface should be used to access one or more transit gateways associated with Direct Connect gateways. A transit virtual interface enables the connection of multiple VPCs attached to a transit gateway to a Direct Connect gateway. */
export const makeCreateTransitVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      createTransitVirtualInterfaceOperation(),
    ),
  );

/** Deletes the specified BGP peer on the specified virtual interface with the specified customer address and ASN. */
export const makeDeleteBGPPeer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(deleteBGPPeerOperation()),
  );

/** Deletes the specified connection. */
export const makeDeleteConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(deleteConnectionOperation()),
  );

/** Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that are attached to the Direct Connect gateway and disassociate all virtual private gateways associated with the Direct Connect gateway. */
export const makeDeleteDirectConnectGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      deleteDirectConnectGatewayOperation(),
    ),
  );

/** Deletes the association between the specified Direct Connect gateway and virtual private gateway. */
export const makeDeleteDirectConnectGatewayAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      deleteDirectConnectGatewayAssociationOperation(),
    ),
  );

/** Deletes the association proposal request between the specified Direct Connect gateway and virtual private gateway or transit gateway. */
export const makeDeleteDirectConnectGatewayAssociationProposal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      deleteDirectConnectGatewayAssociationProposalOperation(),
    ),
  );

/** Deletes the specified interconnect. */
export const makeDeleteInterconnect = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(deleteInterconnectOperation()),
  );

/** Deletes the specified link aggregation group (LAG). You cannot delete a LAG if it has active virtual interfaces or hosted connections. */
export const makeDeleteLag = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(deleteLagOperation()),
  );

/** Deletes the specified resiliency group. Deletion is asynchronous: the resiliency group transitions through the deleting state before it reaches the deleted state. The response returns the resiliency group so you can observe its current state without a subsequent GetResiliencyGroup call. */
export const makeDeleteResiliencyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(deleteResiliencyGroupOperation()),
  );

/** Deletes a virtual interface. */
export const makeDeleteVirtualInterface = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(deleteVirtualInterfaceOperation()),
  );

/** Deprecated. Use DescribeLoa instead. */
export const makeDescribeConnectionLoa = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeConnectionLoaOperation()),
  );

/** Displays the specified connection or all connections in this Region. */
export const makeDescribeConnections = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeConnectionsOperation()),
  );

/** Deprecated. Use DescribeHostedConnections instead. */
export const makeDescribeConnectionsOnInterconnect = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeConnectionsOnInterconnectOperation(),
    ),
  );

/** Get and view a list of customer agreements, along with their signed status and whether the customer is an NNIPartner, NNIPartnerV2, or a nonPartner. */
export const makeDescribeCustomerMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeCustomerMetadataOperation(),
    ),
  );

/** Describes one or more association proposals for connection between a virtual private gateway or transit gateway and a Direct Connect gateway. */
export const makeDescribeDirectConnectGatewayAssociationProposals = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeDirectConnectGatewayAssociationProposalsOperation(),
    ),
  );

/** Lists the associations between your Direct Connect gateways and virtual private gateways and transit gateways. You must specify one of the following: */
export const makeDescribeDirectConnectGatewayAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeDirectConnectGatewayAssociationsOperation(),
    ),
  );

/** Lists the attachments between your Direct Connect gateways and virtual interfaces. You must specify a Direct Connect gateway, a virtual interface, or both. If you specify a Direct Connect gateway, the response contains all virtual interfaces attached to the Direct Connect gateway. If you specify a virtual interface, the response contains all Direct Connect gateways attached to the virtual interface. If you specify both, the response contains the attachment between the Direct Connect gateway and the virtual interface. */
export const makeDescribeDirectConnectGatewayAttachments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeDirectConnectGatewayAttachmentsOperation(),
    ),
  );

/** Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned. */
export const makeDescribeDirectConnectGateways = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeDirectConnectGatewaysOperation(),
    ),
  );

/** Lists the hosted connections that have been provisioned on the specified interconnect or link aggregation group (LAG). */
export const makeDescribeHostedConnections = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeHostedConnectionsOperation(),
    ),
  );

/** Deprecated. Use DescribeLoa instead. */
export const makeDescribeInterconnectLoa = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeInterconnectLoaOperation()),
  );

/** Lists the interconnects owned by the Amazon Web Services account or only the specified interconnect. */
export const makeDescribeInterconnects = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeInterconnectsOperation()),
  );

/** Describes all your link aggregation groups (LAG) or the specified LAG. */
export const makeDescribeLags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeLagsOperation()),
  );

/** Gets the LOA-CFA for a connection, interconnect, or link aggregation group (LAG). */
export const makeDescribeLoa = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeLoaOperation()),
  );

/** Lists the Direct Connect locations in the current Amazon Web Services Region. These are the locations that can be selected when calling CreateConnection or CreateInterconnect. */
export const makeDescribeLocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeLocationsOperation()),
  );

/** Details about the router. */
export const makeDescribeRouterConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeRouterConfigurationOperation(),
    ),
  );

/** Describes the tags associated with the specified Direct Connect resources. */
export const makeDescribeTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeTagsOperation()),
  );

/** Deprecated. Use DescribeVpnGateways instead. See DescribeVPNGateways in the Amazon Elastic Compute Cloud API Reference. */
export const makeDescribeVirtualGateways = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(describeVirtualGatewaysOperation()),
  );

/** Displays all virtual interfaces for an Amazon Web Services account. Virtual interfaces deleted fewer than 15 minutes before you make the request are also returned. If you specify a connection ID, only the virtual interfaces associated with the connection are returned. If you specify a virtual interface ID, then only a single virtual interface is returned. */
export const makeDescribeVirtualInterfaces = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      describeVirtualInterfacesOperation(),
    ),
  );

/** Disassociates a connection from a link aggregation group (LAG). The connection is interrupted and re-established as a standalone connection (the connection is not deleted; to delete the connection, use the DeleteConnection request). If the LAG has associated virtual interfaces or hosted connections, they remain associated with the LAG. A disassociated connection owned by an Direct Connect Partner is automatically converted to an interconnect. */
export const makeDisassociateConnectionFromLag = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      disassociateConnectionFromLagOperation(),
    ),
  );

/** Disassociates one or more connections from the specified resiliency group. This operation is atomic: either all of the specified connections are disassociated, or the operation fails and no changes are made. */
export const makeDisassociateConnectionsFromResiliencyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      disassociateConnectionsFromResiliencyGroupOperation(),
    ),
  );

/** Removes the association between a MAC Security (MACsec) security key and a Direct Connect connection. */
export const makeDisassociateMacSecKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(disassociateMacSecKeyOperation()),
  );

/** Gets information about the specified resiliency group. */
export const makeGetResiliencyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(getResiliencyGroupOperation()),
  );

/** Lists the connection associations for the specified resiliency group. */
export const makeListResiliencyGroupAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      listResiliencyGroupAssociationsOperation(),
    ),
  );

/** Lists the resiliency groups owned by your Amazon Web Services account in the current Amazon Web Services Region. */
export const makeListResiliencyGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(listResiliencyGroupsOperation()),
  );

/** Lists the routes for the specified virtual interface. */
export const makeListVirtualInterfaceRoutes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      listVirtualInterfaceRoutesOperation(),
    ),
  );

/** Lists the virtual interface failover test history. */
export const makeListVirtualInterfaceTestHistory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      listVirtualInterfaceTestHistoryOperation(),
    ),
  );

/** Starts the virtual interface failover test that verifies your configuration meets your resiliency requirements by placing the BGP peering session in the DOWN state. You can then send traffic to verify that there are no outages. */
export const makeStartBgpFailoverTest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(startBgpFailoverTestOperation()),
  );

/** Stops the virtual interface failover test. */
export const makeStopBgpFailoverTest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(stopBgpFailoverTestOperation()),
  );

/** Adds the specified tags to the specified Direct Connect resource. Each resource can have a maximum of 50 tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Direct Connect resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(untagResourceOperation()),
  );

/** Updates the Direct Connect connection configuration. */
export const makeUpdateConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(updateConnectionOperation()),
  );

/** Updates the billing mode for the specified Direct Connect connections. You can update the billing mode for up to 200 connections in a single request. */
export const makeUpdateConnectionsBillingMode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      updateConnectionsBillingModeOperation(),
    ),
  );

/** Updates the name of a current Direct Connect gateway. */
export const makeUpdateDirectConnectGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      updateDirectConnectGatewayOperation(),
    ),
  );

/** Updates the specified attributes of the Direct Connect gateway association. */
export const makeUpdateDirectConnectGatewayAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      updateDirectConnectGatewayAssociationOperation(),
    ),
  );

/** Updates the attributes of the specified link aggregation group (LAG). */
export const makeUpdateLag = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(updateLagOperation()),
  );

/** Updates the name of the specified resiliency group. */
export const makeUpdateResiliencyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(updateResiliencyGroupOperation()),
  );

/** Updates the specified attributes of the specified virtual private interface. */
export const makeUpdateVirtualInterfaceAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(directConnectService)(
      updateVirtualInterfaceAttributesOperation(),
    ),
  );

/** The makeDirectConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDirectConnectClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(directConnectService);
    return {
      /** Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct Connect gateway. */
      acceptDirectConnectGatewayAssociationProposal: bindOperation(
        acceptDirectConnectGatewayAssociationProposalOperation(),
      ),
      /** Deprecated. Use AllocateHostedConnection instead. */
      allocateConnectionOnInterconnect: bindOperation(
        allocateConnectionOnInterconnectOperation(),
      ),
      /** Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of interconnects. */
      allocateHostedConnection: bindOperation(
        allocateHostedConnectionOperation(),
      ),
      /** Provisions a private virtual interface to be owned by the specified Amazon Web Services account. */
      allocatePrivateVirtualInterface: bindOperation(
        allocatePrivateVirtualInterfaceOperation(),
      ),
      /** Provisions a public virtual interface to be owned by the specified Amazon Web Services account. */
      allocatePublicVirtualInterface: bindOperation(
        allocatePublicVirtualInterfaceOperation(),
      ),
      /** Provisions a transit virtual interface to be owned by the specified Amazon Web Services account. Use this type of interface to connect a transit gateway to your Direct Connect gateway. */
      allocateTransitVirtualInterface: bindOperation(
        allocateTransitVirtualInterfaceOperation(),
      ),
      /** Associates an existing connection with a link aggregation group (LAG). The connection is interrupted and re-established as a member of the LAG (connectivity to Amazon Web Services is interrupted). The connection must be hosted on the same Direct Connect endpoint as the LAG, and its bandwidth must match the bandwidth for the LAG. You can re-associate a connection that's currently associated with a different LAG; however, if removing the connection would cause the original LAG to fall below its setting for minimum number of operational connections, the request fails. */
      associateConnectionWithLag: bindOperation(
        associateConnectionWithLagOperation(),
      ),
      /** Associates one or more connections with the specified resiliency group. This operation is atomic: either all of the specified connections are associated, or the operation fails and no changes are made. */
      associateConnectionsToResiliencyGroup: bindOperation(
        associateConnectionsToResiliencyGroupOperation(),
      ),
      /** Associates a hosted connection and its virtual interfaces with a link aggregation group (LAG) or interconnect. If the target interconnect or LAG has an existing hosted connection with a conflicting VLAN number or IP address, the operation fails. This action temporarily interrupts the hosted connection's connectivity to Amazon Web Services as it is being migrated. */
      associateHostedConnection: bindOperation(
        associateHostedConnectionOperation(),
      ),
      /** Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key (CAK) pair with a Direct Connect connection. */
      associateMacSecKey: bindOperation(associateMacSecKeyOperation()),
      /** Associates a virtual interface with a specified link aggregation group (LAG) or connection. Connectivity to Amazon Web Services is temporarily interrupted as the virtual interface is being migrated. If the target connection or LAG has an associated virtual interface with a conflicting VLAN number or a conflicting IP address, the operation fails. */
      associateVirtualInterface: bindOperation(
        associateVirtualInterfaceOperation(),
      ),
      /** Confirms the creation of the specified hosted connection on an interconnect. */
      confirmConnection: bindOperation(confirmConnectionOperation()),
      /** The confirmation of the terms of agreement when creating the connection/link aggregation group (LAG). */
      confirmCustomerAgreement: bindOperation(
        confirmCustomerAgreementOperation(),
      ),
      /** Accepts ownership of a private virtual interface created by another Amazon Web Services account. */
      confirmPrivateVirtualInterface: bindOperation(
        confirmPrivateVirtualInterfaceOperation(),
      ),
      /** Accepts ownership of a public virtual interface created by another Amazon Web Services account. */
      confirmPublicVirtualInterface: bindOperation(
        confirmPublicVirtualInterfaceOperation(),
      ),
      /** Accepts ownership of a transit virtual interface created by another Amazon Web Services account. */
      confirmTransitVirtualInterface: bindOperation(
        confirmTransitVirtualInterfaceOperation(),
      ),
      /** Creates a BGP peer on the specified virtual interface. */
      createBGPPeer: bindOperation(createBGPPeerOperation()),
      /** Creates a connection between a customer network and a specific Direct Connect location. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Creates a Direct Connect gateway, which is an intermediate object that enables you to connect a set of virtual interfaces and virtual private gateways. A Direct Connect gateway is global and visible in any Amazon Web Services Region after it is created. The virtual interfaces and virtual private gateways that are connected through a Direct Connect gateway can be in different Amazon Web Services Regions. This enables you to connect to a VPC in any Region, regardless of the Region in which the virtual interfaces are located, and pass traffic between them. */
      createDirectConnectGateway: bindOperation(
        createDirectConnectGatewayOperation(),
      ),
      /** Creates an association between a Direct Connect gateway and a virtual private gateway. The virtual private gateway must be attached to a VPC and must not be associated with another Direct Connect gateway. */
      createDirectConnectGatewayAssociation: bindOperation(
        createDirectConnectGatewayAssociationOperation(),
      ),
      /** Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway. */
      createDirectConnectGatewayAssociationProposal: bindOperation(
        createDirectConnectGatewayAssociationProposalOperation(),
      ),
      /** Creates an interconnect between an Direct Connect Partner's network and a specific Direct Connect location. */
      createInterconnect: bindOperation(createInterconnectOperation()),
      /** Creates a link aggregation group (LAG) with the specified number of bundled physical dedicated connections between the customer network and a specific Direct Connect location. A LAG is a logical interface that uses the Link Aggregation Control Protocol (LACP) to aggregate multiple interfaces, enabling you to treat them as a single interface. */
      createLag: bindOperation(createLagOperation()),
      /** Creates a private virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A private virtual interface can be connected to either a Direct Connect gateway or a Virtual Private Gateway (VGW). Connecting the private virtual interface to a Direct Connect gateway enables the possibility for connecting to multiple VPCs, including VPCs in different Amazon Web Services Regions. Connecting the private virtual interface to a VGW only provides access to a single VPC within the same Region. */
      createPrivateVirtualInterface: bindOperation(
        createPrivateVirtualInterfaceOperation(),
      ),
      /** Creates a public virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A public virtual interface supports sending traffic to public services of Amazon Web Services such as Amazon S3. */
      createPublicVirtualInterface: bindOperation(
        createPublicVirtualInterfaceOperation(),
      ),
      /** Creates a resiliency group. A resiliency group lets you group Direct Connect connections together and manage them as a single unit to meet a target resiliency model. */
      createResiliencyGroup: bindOperation(createResiliencyGroupOperation()),
      /** Creates a transit virtual interface. A transit virtual interface should be used to access one or more transit gateways associated with Direct Connect gateways. A transit virtual interface enables the connection of multiple VPCs attached to a transit gateway to a Direct Connect gateway. */
      createTransitVirtualInterface: bindOperation(
        createTransitVirtualInterfaceOperation(),
      ),
      /** Deletes the specified BGP peer on the specified virtual interface with the specified customer address and ASN. */
      deleteBGPPeer: bindOperation(deleteBGPPeerOperation()),
      /** Deletes the specified connection. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that are attached to the Direct Connect gateway and disassociate all virtual private gateways associated with the Direct Connect gateway. */
      deleteDirectConnectGateway: bindOperation(
        deleteDirectConnectGatewayOperation(),
      ),
      /** Deletes the association between the specified Direct Connect gateway and virtual private gateway. */
      deleteDirectConnectGatewayAssociation: bindOperation(
        deleteDirectConnectGatewayAssociationOperation(),
      ),
      /** Deletes the association proposal request between the specified Direct Connect gateway and virtual private gateway or transit gateway. */
      deleteDirectConnectGatewayAssociationProposal: bindOperation(
        deleteDirectConnectGatewayAssociationProposalOperation(),
      ),
      /** Deletes the specified interconnect. */
      deleteInterconnect: bindOperation(deleteInterconnectOperation()),
      /** Deletes the specified link aggregation group (LAG). You cannot delete a LAG if it has active virtual interfaces or hosted connections. */
      deleteLag: bindOperation(deleteLagOperation()),
      /** Deletes the specified resiliency group. Deletion is asynchronous: the resiliency group transitions through the deleting state before it reaches the deleted state. The response returns the resiliency group so you can observe its current state without a subsequent GetResiliencyGroup call. */
      deleteResiliencyGroup: bindOperation(deleteResiliencyGroupOperation()),
      /** Deletes a virtual interface. */
      deleteVirtualInterface: bindOperation(deleteVirtualInterfaceOperation()),
      /** Deprecated. Use DescribeLoa instead. */
      describeConnectionLoa: bindOperation(describeConnectionLoaOperation()),
      /** Displays the specified connection or all connections in this Region. */
      describeConnections: bindOperation(describeConnectionsOperation()),
      /** Deprecated. Use DescribeHostedConnections instead. */
      describeConnectionsOnInterconnect: bindOperation(
        describeConnectionsOnInterconnectOperation(),
      ),
      /** Get and view a list of customer agreements, along with their signed status and whether the customer is an NNIPartner, NNIPartnerV2, or a nonPartner. */
      describeCustomerMetadata: bindOperation(
        describeCustomerMetadataOperation(),
      ),
      /** Describes one or more association proposals for connection between a virtual private gateway or transit gateway and a Direct Connect gateway. */
      describeDirectConnectGatewayAssociationProposals: bindOperation(
        describeDirectConnectGatewayAssociationProposalsOperation(),
      ),
      /** Lists the associations between your Direct Connect gateways and virtual private gateways and transit gateways. You must specify one of the following: */
      describeDirectConnectGatewayAssociations: bindOperation(
        describeDirectConnectGatewayAssociationsOperation(),
      ),
      /** Lists the attachments between your Direct Connect gateways and virtual interfaces. You must specify a Direct Connect gateway, a virtual interface, or both. If you specify a Direct Connect gateway, the response contains all virtual interfaces attached to the Direct Connect gateway. If you specify a virtual interface, the response contains all Direct Connect gateways attached to the virtual interface. If you specify both, the response contains the attachment between the Direct Connect gateway and the virtual interface. */
      describeDirectConnectGatewayAttachments: bindOperation(
        describeDirectConnectGatewayAttachmentsOperation(),
      ),
      /** Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned. */
      describeDirectConnectGateways: bindOperation(
        describeDirectConnectGatewaysOperation(),
      ),
      /** Lists the hosted connections that have been provisioned on the specified interconnect or link aggregation group (LAG). */
      describeHostedConnections: bindOperation(
        describeHostedConnectionsOperation(),
      ),
      /** Deprecated. Use DescribeLoa instead. */
      describeInterconnectLoa: bindOperation(
        describeInterconnectLoaOperation(),
      ),
      /** Lists the interconnects owned by the Amazon Web Services account or only the specified interconnect. */
      describeInterconnects: bindOperation(describeInterconnectsOperation()),
      /** Describes all your link aggregation groups (LAG) or the specified LAG. */
      describeLags: bindOperation(describeLagsOperation()),
      /** Gets the LOA-CFA for a connection, interconnect, or link aggregation group (LAG). */
      describeLoa: bindOperation(describeLoaOperation()),
      /** Lists the Direct Connect locations in the current Amazon Web Services Region. These are the locations that can be selected when calling CreateConnection or CreateInterconnect. */
      describeLocations: bindOperation(describeLocationsOperation()),
      /** Details about the router. */
      describeRouterConfiguration: bindOperation(
        describeRouterConfigurationOperation(),
      ),
      /** Describes the tags associated with the specified Direct Connect resources. */
      describeTags: bindOperation(describeTagsOperation()),
      /** Deprecated. Use DescribeVpnGateways instead. See DescribeVPNGateways in the Amazon Elastic Compute Cloud API Reference. */
      describeVirtualGateways: bindOperation(
        describeVirtualGatewaysOperation(),
      ),
      /** Displays all virtual interfaces for an Amazon Web Services account. Virtual interfaces deleted fewer than 15 minutes before you make the request are also returned. If you specify a connection ID, only the virtual interfaces associated with the connection are returned. If you specify a virtual interface ID, then only a single virtual interface is returned. */
      describeVirtualInterfaces: bindOperation(
        describeVirtualInterfacesOperation(),
      ),
      /** Disassociates a connection from a link aggregation group (LAG). The connection is interrupted and re-established as a standalone connection (the connection is not deleted; to delete the connection, use the DeleteConnection request). If the LAG has associated virtual interfaces or hosted connections, they remain associated with the LAG. A disassociated connection owned by an Direct Connect Partner is automatically converted to an interconnect. */
      disassociateConnectionFromLag: bindOperation(
        disassociateConnectionFromLagOperation(),
      ),
      /** Disassociates one or more connections from the specified resiliency group. This operation is atomic: either all of the specified connections are disassociated, or the operation fails and no changes are made. */
      disassociateConnectionsFromResiliencyGroup: bindOperation(
        disassociateConnectionsFromResiliencyGroupOperation(),
      ),
      /** Removes the association between a MAC Security (MACsec) security key and a Direct Connect connection. */
      disassociateMacSecKey: bindOperation(disassociateMacSecKeyOperation()),
      /** Gets information about the specified resiliency group. */
      getResiliencyGroup: bindOperation(getResiliencyGroupOperation()),
      /** Lists the connection associations for the specified resiliency group. */
      listResiliencyGroupAssociations: bindOperation(
        listResiliencyGroupAssociationsOperation(),
      ),
      /** Lists the resiliency groups owned by your Amazon Web Services account in the current Amazon Web Services Region. */
      listResiliencyGroups: bindOperation(listResiliencyGroupsOperation()),
      /** Lists the routes for the specified virtual interface. */
      listVirtualInterfaceRoutes: bindOperation(
        listVirtualInterfaceRoutesOperation(),
      ),
      /** Lists the virtual interface failover test history. */
      listVirtualInterfaceTestHistory: bindOperation(
        listVirtualInterfaceTestHistoryOperation(),
      ),
      /** Starts the virtual interface failover test that verifies your configuration meets your resiliency requirements by placing the BGP peering session in the DOWN state. You can then send traffic to verify that there are no outages. */
      startBgpFailoverTest: bindOperation(startBgpFailoverTestOperation()),
      /** Stops the virtual interface failover test. */
      stopBgpFailoverTest: bindOperation(stopBgpFailoverTestOperation()),
      /** Adds the specified tags to the specified Direct Connect resource. Each resource can have a maximum of 50 tags. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified Direct Connect resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the Direct Connect connection configuration. */
      updateConnection: bindOperation(updateConnectionOperation()),
      /** Updates the billing mode for the specified Direct Connect connections. You can update the billing mode for up to 200 connections in a single request. */
      updateConnectionsBillingMode: bindOperation(
        updateConnectionsBillingModeOperation(),
      ),
      /** Updates the name of a current Direct Connect gateway. */
      updateDirectConnectGateway: bindOperation(
        updateDirectConnectGatewayOperation(),
      ),
      /** Updates the specified attributes of the Direct Connect gateway association. */
      updateDirectConnectGatewayAssociation: bindOperation(
        updateDirectConnectGatewayAssociationOperation(),
      ),
      /** Updates the attributes of the specified link aggregation group (LAG). */
      updateLag: bindOperation(updateLagOperation()),
      /** Updates the name of the specified resiliency group. */
      updateResiliencyGroup: bindOperation(updateResiliencyGroupOperation()),
      /** Updates the specified attributes of the specified virtual private interface. */
      updateVirtualInterfaceAttributes: bindOperation(
        updateVirtualInterfaceAttributesOperation(),
      ),
    };
  },
);
