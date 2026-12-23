import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptChannelHandshakeRequest,
  AcceptChannelHandshakeResponse,
  AccessDeniedException,
  CancelChannelContractRequest,
  CancelChannelContractResponse,
  CancelChannelHandshakeRequest,
  CancelChannelHandshakeResponse,
  ConflictException,
  CreateChannelContractRequest,
  CreateChannelContractResponse,
  CreateChannelHandshakeRequest,
  CreateChannelHandshakeResponse,
  CreateProgramManagementAccountRequest,
  CreateProgramManagementAccountResponse,
  CreateRelationshipRequest,
  CreateRelationshipResponse,
  DeleteProgramManagementAccountRequest,
  DeleteRelationshipRequest,
  GetChannelContractRequest,
  GetChannelContractResponse,
  GetRelationshipRequest,
  GetRelationshipResponse,
  InternalServerException,
  ListChannelContractsRequest,
  ListChannelContractsResponse,
  ListChannelHandshakesRequest,
  ListChannelHandshakesResponse,
  ListProgramManagementAccountsRequest,
  ListProgramManagementAccountsResponse,
  ListRelationshipsRequest,
  ListRelationshipsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  RejectChannelHandshakeRequest,
  RejectChannelHandshakeResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateProgramManagementAccountRequest,
  UpdateProgramManagementAccountResponse,
  UpdateRelationshipRequest,
  UpdateRelationshipResponse,
  ValidationException,
} from "./schemas.js";

export const partnerCentralChannelService: AwsServiceDefinition = {
  service: "com.amazonaws.partnercentralchannel#PartnerCentralChannel",
  version: "2024-03-18",
  protocol: "awsJson1_0",
  signingName: "partnercentral-channel",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://partnercentral-channel.global.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-us-gov"],
        url: "https://partnercentral-channel.us-gov.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-channel.global.api.amazonwebservices.com.cn",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-channel.global.api.aws.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-channel.global.api.aws.scloud",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-channel.global.api.aws.hci.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-channel.global.api.amazonwebservices.eu",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://partnercentral-channel-fips.global.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-us-gov"],
        url: "https://partnercentral-channel-fips.us-gov.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-channel-fips.global.api.amazonwebservices.com.cn",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-channel-fips.global.api.aws.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-channel-fips.global.api.aws.scloud",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-channel-fips.global.api.aws.hci.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-channel-fips.global.api.amazonwebservices.eu",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
  },
};

const partnerCentralChannelErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const partnerCentralChannelErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const partnerCentralChannelErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const partnerCentralChannelErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const partnerCentralChannelErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const partnerCentralChannelErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const partnerCentralChannelErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: {},
  schema: ServiceQuotaExceededException,
};

const acceptChannelHandshakeOperation = () =>
  ({
    name: "AcceptChannelHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.AcceptChannelHandshake",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AcceptChannelHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptChannelHandshakeRequest,
    output: AcceptChannelHandshakeResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const cancelChannelContractOperation = () =>
  ({
    name: "CancelChannelContract",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.CancelChannelContract",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CancelChannelContractRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelChannelContractRequest,
    output: CancelChannelContractResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const cancelChannelHandshakeOperation = () =>
  ({
    name: "CancelChannelHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.CancelChannelHandshake",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CancelChannelHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelChannelHandshakeRequest,
    output: CancelChannelHandshakeResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const createChannelContractOperation = () =>
  ({
    name: "CreateChannelContract",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.CreateChannelContract",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateChannelContractRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateChannelContractRequest,
    output: CreateChannelContractResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorServiceQuotaExceededException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const createChannelHandshakeOperation = () =>
  ({
    name: "CreateChannelHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.CreateChannelHandshake",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateChannelHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateChannelHandshakeRequest,
    output: CreateChannelHandshakeResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorServiceQuotaExceededException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const createProgramManagementAccountOperation = () =>
  ({
    name: "CreateProgramManagementAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.CreateProgramManagementAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateProgramManagementAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateProgramManagementAccountRequest,
    output: CreateProgramManagementAccountResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorServiceQuotaExceededException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const createRelationshipOperation = () =>
  ({
    name: "CreateRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.CreateRelationship",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRelationshipRequest,
    output: CreateRelationshipResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorServiceQuotaExceededException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const deleteProgramManagementAccountOperation = () =>
  ({
    name: "DeleteProgramManagementAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.DeleteProgramManagementAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteProgramManagementAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteProgramManagementAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const deleteRelationshipOperation = () =>
  ({
    name: "DeleteRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.DeleteRelationship",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRelationshipRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const getChannelContractOperation = () =>
  ({
    name: "GetChannelContract",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.GetChannelContract",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetChannelContractRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetChannelContractRequest,
    output: GetChannelContractResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const getRelationshipOperation = () =>
  ({
    name: "GetRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.GetRelationship",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRelationshipRequest,
    output: GetRelationshipResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const listChannelContractsOperation = () =>
  ({
    name: "ListChannelContracts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.ListChannelContracts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListChannelContractsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListChannelContractsRequest,
    output: ListChannelContractsResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const listChannelHandshakesOperation = () =>
  ({
    name: "ListChannelHandshakes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.ListChannelHandshakes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListChannelHandshakesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListChannelHandshakesRequest,
    output: ListChannelHandshakesResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const listProgramManagementAccountsOperation = () =>
  ({
    name: "ListProgramManagementAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.ListProgramManagementAccounts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListProgramManagementAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListProgramManagementAccountsRequest,
    output: ListProgramManagementAccountsResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const listRelationshipsOperation = () =>
  ({
    name: "ListRelationships",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.ListRelationships",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListRelationshipsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRelationshipsRequest,
    output: ListRelationshipsResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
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
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const rejectChannelHandshakeOperation = () =>
  ({
    name: "RejectChannelHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.RejectChannelHandshake",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: RejectChannelHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectChannelHandshakeRequest,
    output: RejectChannelHandshakeResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.TagResource",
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
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.UntagResource",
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
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const updateProgramManagementAccountOperation = () =>
  ({
    name: "UpdateProgramManagementAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.UpdateProgramManagementAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateProgramManagementAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateProgramManagementAccountRequest,
    output: UpdateProgramManagementAccountResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

const updateRelationshipOperation = () =>
  ({
    name: "UpdateRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralChannel.UpdateRelationship",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateRelationshipRequest,
    output: UpdateRelationshipResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
      partnerCentralChannelErrorConflictException,
      partnerCentralChannelErrorThrottlingException,
      partnerCentralChannelErrorInternalServerException,
    ],
  }) as const;

/** Accepts a pending channel handshake request from another AWS account. */
export const makeAcceptChannelHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      acceptChannelHandshakeOperation(),
    ),
  );

/** Cancels a pending channel contract created within the last 30 days. A request for a channel contract that isn't PENDING, including one that is already CANCELED, fails with a ValidationException. */
export const makeCancelChannelContract = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      cancelChannelContractOperation(),
    ),
  );

/** Cancels a pending channel handshake request. */
export const makeCancelChannelHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      cancelChannelHandshakeOperation(),
    ),
  );

/** Creates a new channel contract and sends it to the signatory for signature. In the Sandbox catalog, the channel contract is accepted automatically. */
export const makeCreateChannelContract = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createChannelContractOperation(),
    ),
  );

/** Creates a new channel handshake request to establish a partnership with another AWS account. */
export const makeCreateChannelHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createChannelHandshakeOperation(),
    ),
  );

/** Creates a new program management account for managing partner relationships. */
export const makeCreateProgramManagementAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createProgramManagementAccountOperation(),
    ),
  );

/** Creates a new partner relationship between accounts. */
export const makeCreateRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createRelationshipOperation(),
    ),
  );

/** Deletes a program management account. Success means AWS accepted the request. */
export const makeDeleteProgramManagementAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      deleteProgramManagementAccountOperation(),
    ),
  );

/** Deletes a partner relationship. Success means AWS accepted the request. */
export const makeDeleteRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      deleteRelationshipOperation(),
    ),
  );

/** Retrieves details of a specific channel contract. */
export const makeGetChannelContract = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      getChannelContractOperation(),
    ),
  );

/** Retrieves details of a specific partner relationship. */
export const makeGetRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(getRelationshipOperation()),
  );

/** Lists channel contracts based on specified criteria. This call returns one page. Use listChannelContractsPages to read subsequent pages. */
export const makeListChannelContracts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listChannelContractsOperation(),
    ),
  );

/** Lists channel handshakes based on specified criteria. This call returns one page. Use listChannelHandshakesPages to read subsequent pages. */
export const makeListChannelHandshakes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listChannelHandshakesOperation(),
    ),
  );

/** Lists program management accounts based on specified criteria. This call returns one page. Use listProgramManagementAccountsPages to read subsequent pages. */
export const makeListProgramManagementAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listProgramManagementAccountsOperation(),
    ),
  );

/** Lists partner relationships based on specified criteria. This call returns one page. Use listRelationshipsPages to read subsequent pages. */
export const makeListRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listRelationshipsOperation(),
    ),
  );

/** Lists tags associated with a specific resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listTagsForResourceOperation(),
    ),
  );

/** Rejects a pending channel handshake request. */
export const makeRejectChannelHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      rejectChannelHandshakeOperation(),
    ),
  );

/** Adds or updates tags for a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(tagResourceOperation()),
  );

/** Removes tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(untagResourceOperation()),
  );

/** Updates the properties of a program management account. */
export const makeUpdateProgramManagementAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      updateProgramManagementAccountOperation(),
    ),
  );

/** Updates the properties of a partner relationship. */
export const makeUpdateRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      updateRelationshipOperation(),
    ),
  );

/** The makePartnerCentralChannelClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralChannelClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralChannelService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralChannelService,
    );
    const listChannelContractsOperationDefinition =
      listChannelContractsOperation();
    const listChannelHandshakesOperationDefinition =
      listChannelHandshakesOperation();
    const listProgramManagementAccountsOperationDefinition =
      listProgramManagementAccountsOperation();
    const listRelationshipsOperationDefinition = listRelationshipsOperation();
    return {
      /** Accepts a pending channel handshake request from another AWS account. */
      acceptChannelHandshake: bindOperation(acceptChannelHandshakeOperation()),
      /** Cancels a pending channel contract created within the last 30 days. A request for a channel contract that isn't PENDING, including one that is already CANCELED, fails with a ValidationException. */
      cancelChannelContract: bindOperation(cancelChannelContractOperation()),
      /** Cancels a pending channel handshake request. */
      cancelChannelHandshake: bindOperation(cancelChannelHandshakeOperation()),
      /** Creates a new channel contract and sends it to the signatory for signature. In the Sandbox catalog, the channel contract is accepted automatically. */
      createChannelContract: bindOperation(createChannelContractOperation()),
      /** Creates a new channel handshake request to establish a partnership with another AWS account. */
      createChannelHandshake: bindOperation(createChannelHandshakeOperation()),
      /** Creates a new program management account for managing partner relationships. */
      createProgramManagementAccount: bindOperation(
        createProgramManagementAccountOperation(),
      ),
      /** Creates a new partner relationship between accounts. */
      createRelationship: bindOperation(createRelationshipOperation()),
      /** Deletes a program management account. Success means AWS accepted the request. */
      deleteProgramManagementAccount: bindOperation(
        deleteProgramManagementAccountOperation(),
      ),
      /** Deletes a partner relationship. Success means AWS accepted the request. */
      deleteRelationship: bindOperation(deleteRelationshipOperation()),
      /** Retrieves details of a specific channel contract. */
      getChannelContract: bindOperation(getChannelContractOperation()),
      /** Retrieves details of a specific partner relationship. */
      getRelationship: bindOperation(getRelationshipOperation()),
      /** Lists channel contracts based on specified criteria. This call returns one page. Use listChannelContractsPages to read subsequent pages. */
      listChannelContracts: bindOperation(
        listChannelContractsOperationDefinition,
      ),
      /** Lists channel handshakes based on specified criteria. This call returns one page. Use listChannelHandshakesPages to read subsequent pages. */
      listChannelHandshakes: bindOperation(
        listChannelHandshakesOperationDefinition,
      ),
      /** Lists program management accounts based on specified criteria. This call returns one page. Use listProgramManagementAccountsPages to read subsequent pages. */
      listProgramManagementAccounts: bindOperation(
        listProgramManagementAccountsOperationDefinition,
      ),
      /** Lists partner relationships based on specified criteria. This call returns one page. Use listRelationshipsPages to read subsequent pages. */
      listRelationships: bindOperation(listRelationshipsOperationDefinition),
      /** Lists tags associated with a specific resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Rejects a pending channel handshake request. */
      rejectChannelHandshake: bindOperation(rejectChannelHandshakeOperation()),
      /** Adds or updates tags for a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the properties of a program management account. */
      updateProgramManagementAccount: bindOperation(
        updateProgramManagementAccountOperation(),
      ),
      /** Updates the properties of a partner relationship. */
      updateRelationship: bindOperation(updateRelationshipOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelContractsPages: bindOperationPages(
        listChannelContractsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelHandshakesPages: bindOperationPages(
        listChannelHandshakesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProgramManagementAccountsPages: bindOperationPages(
        listProgramManagementAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRelationshipsPages: bindOperationPages(
        listRelationshipsOperationDefinition,
      ),
    };
  },
);
