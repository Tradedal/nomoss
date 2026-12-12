import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptChannelHandshakeRequest as Schemas_AcceptChannelHandshakeRequest,
  AcceptChannelHandshakeResponse as Schemas_AcceptChannelHandshakeResponse,
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelChannelHandshakeRequest as Schemas_CancelChannelHandshakeRequest,
  CancelChannelHandshakeResponse as Schemas_CancelChannelHandshakeResponse,
  ConflictException as Schemas_ConflictException,
  CreateChannelHandshakeRequest as Schemas_CreateChannelHandshakeRequest,
  CreateChannelHandshakeResponse as Schemas_CreateChannelHandshakeResponse,
  CreateProgramManagementAccountRequest as Schemas_CreateProgramManagementAccountRequest,
  CreateProgramManagementAccountResponse as Schemas_CreateProgramManagementAccountResponse,
  CreateRelationshipRequest as Schemas_CreateRelationshipRequest,
  CreateRelationshipResponse as Schemas_CreateRelationshipResponse,
  DeleteProgramManagementAccountRequest as Schemas_DeleteProgramManagementAccountRequest,
  DeleteRelationshipRequest as Schemas_DeleteRelationshipRequest,
  GetRelationshipRequest as Schemas_GetRelationshipRequest,
  GetRelationshipResponse as Schemas_GetRelationshipResponse,
  InternalServerException as Schemas_InternalServerException,
  ListChannelHandshakesRequest as Schemas_ListChannelHandshakesRequest,
  ListChannelHandshakesResponse as Schemas_ListChannelHandshakesResponse,
  ListProgramManagementAccountsRequest as Schemas_ListProgramManagementAccountsRequest,
  ListProgramManagementAccountsResponse as Schemas_ListProgramManagementAccountsResponse,
  ListRelationshipsRequest as Schemas_ListRelationshipsRequest,
  ListRelationshipsResponse as Schemas_ListRelationshipsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RejectChannelHandshakeRequest as Schemas_RejectChannelHandshakeRequest,
  RejectChannelHandshakeResponse as Schemas_RejectChannelHandshakeResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateProgramManagementAccountRequest as Schemas_UpdateProgramManagementAccountRequest,
  UpdateProgramManagementAccountResponse as Schemas_UpdateProgramManagementAccountResponse,
  UpdateRelationshipRequest as Schemas_UpdateRelationshipRequest,
  UpdateRelationshipResponse as Schemas_UpdateRelationshipResponse,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_ValidationException,
};

const partnerCentralChannelErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const partnerCentralChannelErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const partnerCentralChannelErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const partnerCentralChannelErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const partnerCentralChannelErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: {},
  schema: Schemas_ServiceQuotaExceededException,
};

const partnerCentralChannelErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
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
      payload: Schemas_AcceptChannelHandshakeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptChannelHandshakeRequest,
    output: Schemas_AcceptChannelHandshakeResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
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
      payload: Schemas_CancelChannelHandshakeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelChannelHandshakeRequest,
    output: Schemas_CancelChannelHandshakeResponse,
    errors: [
      partnerCentralChannelErrorValidationException,
      partnerCentralChannelErrorAccessDeniedException,
      partnerCentralChannelErrorResourceNotFoundException,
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
      payload: Schemas_CreateChannelHandshakeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateChannelHandshakeRequest,
    output: Schemas_CreateChannelHandshakeResponse,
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
      payload: Schemas_CreateProgramManagementAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProgramManagementAccountRequest,
    output: Schemas_CreateProgramManagementAccountResponse,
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
      payload: Schemas_CreateRelationshipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRelationshipRequest,
    output: Schemas_CreateRelationshipResponse,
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
      payload: Schemas_DeleteProgramManagementAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProgramManagementAccountRequest,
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
      payload: Schemas_DeleteRelationshipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRelationshipRequest,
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
      payload: Schemas_GetRelationshipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRelationshipRequest,
    output: Schemas_GetRelationshipResponse,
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
      payload: Schemas_ListChannelHandshakesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListChannelHandshakesRequest,
    output: Schemas_ListChannelHandshakesResponse,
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
      payload: Schemas_ListProgramManagementAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListProgramManagementAccountsRequest,
    output: Schemas_ListProgramManagementAccountsResponse,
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
      payload: Schemas_ListRelationshipsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRelationshipsRequest,
    output: Schemas_ListRelationshipsResponse,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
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
      payload: Schemas_RejectChannelHandshakeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RejectChannelHandshakeRequest,
    output: Schemas_RejectChannelHandshakeResponse,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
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
      payload: Schemas_UpdateProgramManagementAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProgramManagementAccountRequest,
    output: Schemas_UpdateProgramManagementAccountResponse,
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
      payload: Schemas_UpdateRelationshipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRelationshipRequest,
    output: Schemas_UpdateRelationshipResponse,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      acceptChannelHandshakeOperation(),
    ),
  );

/** Cancels a pending channel handshake request. */
export const makeCancelChannelHandshake = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      cancelChannelHandshakeOperation(),
    ),
  );

/** Creates a new channel handshake request to establish a partnership with another AWS account. */
export const makeCreateChannelHandshake = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createChannelHandshakeOperation(),
    ),
  );

/** Creates a new program management account for managing partner relationships. */
export const makeCreateProgramManagementAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createProgramManagementAccountOperation(),
    ),
  );

/** Creates a new partner relationship between accounts. */
export const makeCreateRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      createRelationshipOperation(),
    ),
  );

/** Deletes a program management account. Success means AWS accepted the request. */
export const makeDeleteProgramManagementAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      deleteProgramManagementAccountOperation(),
    ),
  );

/** Deletes a partner relationship. Success means AWS accepted the request. */
export const makeDeleteRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      deleteRelationshipOperation(),
    ),
  );

/** Retrieves details of a specific partner relationship. */
export const makeGetRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(getRelationshipOperation()),
  );

/** Lists channel handshakes based on specified criteria. This call returns one page. Use listChannelHandshakesPages to read subsequent pages. */
export const makeListChannelHandshakes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listChannelHandshakesOperation(),
    ),
  );

/** Lists program management accounts based on specified criteria. This call returns one page. Use listProgramManagementAccountsPages to read subsequent pages. */
export const makeListProgramManagementAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listProgramManagementAccountsOperation(),
    ),
  );

/** Lists partner relationships based on specified criteria. This call returns one page. Use listRelationshipsPages to read subsequent pages. */
export const makeListRelationships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listRelationshipsOperation(),
    ),
  );

/** Lists tags associated with a specific resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      listTagsForResourceOperation(),
    ),
  );

/** Rejects a pending channel handshake request. */
export const makeRejectChannelHandshake = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      rejectChannelHandshakeOperation(),
    ),
  );

/** Adds or updates tags for a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(tagResourceOperation()),
  );

/** Removes tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(untagResourceOperation()),
  );

/** Updates the properties of a program management account. */
export const makeUpdateProgramManagementAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      updateProgramManagementAccountOperation(),
    ),
  );

/** Updates the properties of a partner relationship. */
export const makeUpdateRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralChannelService)(
      updateRelationshipOperation(),
    ),
  );

/** The makePartnerCentralChannelClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralChannelClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralChannelService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralChannelService,
    );
    const listChannelHandshakesOperationDefinition =
      listChannelHandshakesOperation();
    const listProgramManagementAccountsOperationDefinition =
      listProgramManagementAccountsOperation();
    const listRelationshipsOperationDefinition = listRelationshipsOperation();
    return {
      /** Accepts a pending channel handshake request from another AWS account. */
      acceptChannelHandshake: bindOperation(acceptChannelHandshakeOperation()),
      /** Cancels a pending channel handshake request. */
      cancelChannelHandshake: bindOperation(cancelChannelHandshakeOperation()),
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
      /** Retrieves details of a specific partner relationship. */
      getRelationship: bindOperation(getRelationshipOperation()),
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
