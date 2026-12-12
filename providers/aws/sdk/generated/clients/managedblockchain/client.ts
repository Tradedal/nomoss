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
  AccessDeniedException as Schemas_AccessDeniedException,
  CreateAccessorInput as Schemas_CreateAccessorInput,
  CreateAccessorResponseContent as Schemas_CreateAccessorResponseContent,
  CreateMemberInput as Schemas_CreateMemberInput,
  CreateMemberResponseContent as Schemas_CreateMemberResponseContent,
  CreateNetworkInput as Schemas_CreateNetworkInput,
  CreateNetworkResponseContent as Schemas_CreateNetworkResponseContent,
  CreateNodeInput as Schemas_CreateNodeInput,
  CreateNodeResponseContent as Schemas_CreateNodeResponseContent,
  CreateProposalInput as Schemas_CreateProposalInput,
  CreateProposalResponseContent as Schemas_CreateProposalResponseContent,
  DeleteAccessorInput as Schemas_DeleteAccessorInput,
  DeleteMemberInput as Schemas_DeleteMemberInput,
  DeleteNodeInput as Schemas_DeleteNodeInput,
  GetAccessorInput as Schemas_GetAccessorInput,
  GetAccessorResponseContent as Schemas_GetAccessorResponseContent,
  GetMemberInput as Schemas_GetMemberInput,
  GetMemberResponseContent as Schemas_GetMemberResponseContent,
  GetNetworkInput as Schemas_GetNetworkInput,
  GetNetworkResponseContent as Schemas_GetNetworkResponseContent,
  GetNodeInput as Schemas_GetNodeInput,
  GetNodeResponseContent as Schemas_GetNodeResponseContent,
  GetProposalInput as Schemas_GetProposalInput,
  GetProposalResponseContent as Schemas_GetProposalResponseContent,
  IllegalActionException as Schemas_IllegalActionException,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListAccessorsInput as Schemas_ListAccessorsInput,
  ListAccessorsResponseContent as Schemas_ListAccessorsResponseContent,
  ListInvitationsInput as Schemas_ListInvitationsInput,
  ListInvitationsResponseContent as Schemas_ListInvitationsResponseContent,
  ListMembersInput as Schemas_ListMembersInput,
  ListMembersResponseContent as Schemas_ListMembersResponseContent,
  ListNetworksInput as Schemas_ListNetworksInput,
  ListNetworksResponseContent as Schemas_ListNetworksResponseContent,
  ListNodesInput as Schemas_ListNodesInput,
  ListNodesResponseContent as Schemas_ListNodesResponseContent,
  ListProposalsInput as Schemas_ListProposalsInput,
  ListProposalsResponseContent as Schemas_ListProposalsResponseContent,
  ListProposalVotesInput as Schemas_ListProposalVotesInput,
  ListProposalVotesResponseContent as Schemas_ListProposalVotesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RejectInvitationInput as Schemas_RejectInvitationInput,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceNotReadyException as Schemas_ResourceNotReadyException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateMemberInput as Schemas_UpdateMemberInput,
  UpdateNodeInput as Schemas_UpdateNodeInput,
  VoteOnProposalInput as Schemas_VoteOnProposalInput,
} from "./schemas.js";

export const managedBlockchainService: AwsServiceDefinition = {
  service: "com.amazonaws.managedblockchain#TaigaWebService",
  version: "2018-09-24",
  protocol: "restJson1",
  signingName: "managedblockchain",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain-fips.{region}.api.amazonwebservices.eu",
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

const managedBlockchainErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const managedBlockchainErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const managedBlockchainErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const managedBlockchainErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const managedBlockchainErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const managedBlockchainErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const managedBlockchainErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const managedBlockchainErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const managedBlockchainErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: Schemas_ResourceNotReadyException,
};

const managedBlockchainErrorIllegalActionException = {
  name: "IllegalActionException",
  retryable: null,
  schema: Schemas_IllegalActionException,
};

const createAccessorOperation = () =>
  ({
    name: "CreateAccessor",
    method: "POST",
    path: "/accessors",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAccessorInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "NetworkType",
          "Tags",
          "AccessorType",
        ]),
      ),
    },
    input: Schemas_CreateAccessorInput,
    output: Schemas_CreateAccessorResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceAlreadyExistsException,
      managedBlockchainErrorResourceLimitExceededException,
      managedBlockchainErrorThrottlingException,
      managedBlockchainErrorTooManyTagsException,
    ],
  }) as const;

const createMemberOperation = () =>
  ({
    name: "CreateMember",
    method: "POST",
    path: "/networks/:NetworkId/members",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMemberInput.mapFields(FxStruct_pick(["NetworkId"])),
      payload: Schemas_CreateMemberInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "MemberConfiguration",
          "InvitationId",
        ]),
      ),
    },
    input: Schemas_CreateMemberInput,
    output: Schemas_CreateMemberResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceAlreadyExistsException,
      managedBlockchainErrorResourceLimitExceededException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
      managedBlockchainErrorThrottlingException,
      managedBlockchainErrorTooManyTagsException,
    ],
  }) as const;

const createNetworkOperation = () =>
  ({
    name: "CreateNetwork",
    method: "POST",
    path: "/networks",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateNetworkInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "FrameworkConfiguration",
          "MemberConfiguration",
          "FrameworkVersion",
          "VotingPolicy",
          "Framework",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateNetworkInput,
    output: Schemas_CreateNetworkResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceAlreadyExistsException,
      managedBlockchainErrorResourceLimitExceededException,
      managedBlockchainErrorThrottlingException,
      managedBlockchainErrorTooManyTagsException,
    ],
  }) as const;

const createNodeOperation = () =>
  ({
    name: "CreateNode",
    method: "POST",
    path: "/networks/:NetworkId/nodes",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateNodeInput.mapFields(FxStruct_pick(["NetworkId"])),
      payload: Schemas_CreateNodeInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "MemberId",
          "NodeConfiguration",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateNodeInput,
    output: Schemas_CreateNodeResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceAlreadyExistsException,
      managedBlockchainErrorResourceLimitExceededException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
      managedBlockchainErrorThrottlingException,
      managedBlockchainErrorTooManyTagsException,
    ],
  }) as const;

const createProposalOperation = () =>
  ({
    name: "CreateProposal",
    method: "POST",
    path: "/networks/:NetworkId/proposals",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateProposalInput.mapFields(
        FxStruct_pick(["NetworkId"]),
      ),
      payload: Schemas_CreateProposalInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "MemberId",
          "Description",
          "Actions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateProposalInput,
    output: Schemas_CreateProposalResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
      managedBlockchainErrorThrottlingException,
      managedBlockchainErrorTooManyTagsException,
    ],
  }) as const;

const deleteAccessorOperation = () =>
  ({
    name: "DeleteAccessor",
    method: "DELETE",
    path: "/accessors/:AccessorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAccessorInput.mapFields(
        FxStruct_pick(["AccessorId"]),
      ),
    },
    input: Schemas_DeleteAccessorInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const deleteMemberOperation = () =>
  ({
    name: "DeleteMember",
    method: "DELETE",
    path: "/networks/:NetworkId/members/:MemberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMemberInput.mapFields(
        FxStruct_pick(["MemberId", "NetworkId"]),
      ),
    },
    input: Schemas_DeleteMemberInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const deleteNodeOperation = () =>
  ({
    name: "DeleteNode",
    method: "DELETE",
    path: "/networks/:NetworkId/nodes/:NodeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNodeInput.mapFields(
        FxStruct_pick(["NodeId", "NetworkId"]),
      ),
      query: Schemas_DeleteNodeInput.mapFields(
        FxStruct_pick(["MemberId"]),
      ).pipe(
        FxSchema_encodeKeys({
          MemberId: "memberId",
        }),
      ),
    },
    input: Schemas_DeleteNodeInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const getAccessorOperation = () =>
  ({
    name: "GetAccessor",
    method: "GET",
    path: "/accessors/:AccessorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccessorInput.mapFields(FxStruct_pick(["AccessorId"])),
    },
    input: Schemas_GetAccessorInput,
    output: Schemas_GetAccessorResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const getMemberOperation = () =>
  ({
    name: "GetMember",
    method: "GET",
    path: "/networks/:NetworkId/members/:MemberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMemberInput.mapFields(
        FxStruct_pick(["MemberId", "NetworkId"]),
      ),
    },
    input: Schemas_GetMemberInput,
    output: Schemas_GetMemberResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const getNetworkOperation = () =>
  ({
    name: "GetNetwork",
    method: "GET",
    path: "/networks/:NetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkInput.mapFields(FxStruct_pick(["NetworkId"])),
    },
    input: Schemas_GetNetworkInput,
    output: Schemas_GetNetworkResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const getNodeOperation = () =>
  ({
    name: "GetNode",
    method: "GET",
    path: "/networks/:NetworkId/nodes/:NodeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNodeInput.mapFields(
        FxStruct_pick(["NodeId", "NetworkId"]),
      ),
      query: Schemas_GetNodeInput.mapFields(FxStruct_pick(["MemberId"])).pipe(
        FxSchema_encodeKeys({
          MemberId: "memberId",
        }),
      ),
    },
    input: Schemas_GetNodeInput,
    output: Schemas_GetNodeResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const getProposalOperation = () =>
  ({
    name: "GetProposal",
    method: "GET",
    path: "/networks/:NetworkId/proposals/:ProposalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProposalInput.mapFields(
        FxStruct_pick(["ProposalId", "NetworkId"]),
      ),
    },
    input: Schemas_GetProposalInput,
    output: Schemas_GetProposalResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listAccessorsOperation = () =>
  ({
    name: "ListAccessors",
    method: "GET",
    path: "/accessors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccessorsInput.mapFields(
        FxStruct_pick(["NextToken", "NetworkType", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          NetworkType: "networkType",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListAccessorsInput,
    output: Schemas_ListAccessorsResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listInvitationsOperation = () =>
  ({
    name: "ListInvitations",
    method: "GET",
    path: "/invitations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInvitationsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListInvitationsInput,
    output: Schemas_ListInvitationsResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceLimitExceededException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "GET",
    path: "/networks/:NetworkId/members",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMembersInput.mapFields(FxStruct_pick(["NetworkId"])),
      query: Schemas_ListMembersInput.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults", "IsOwned", "Name"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          IsOwned: "isOwned",
          Name: "name",
        }),
      ),
    },
    input: Schemas_ListMembersInput,
    output: Schemas_ListMembersResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listNetworksOperation = () =>
  ({
    name: "ListNetworks",
    method: "GET",
    path: "/networks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNetworksInput.mapFields(
        FxStruct_pick([
          "Status",
          "NextToken",
          "MaxResults",
          "Framework",
          "Name",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Framework: "framework",
          Name: "name",
        }),
      ),
    },
    input: Schemas_ListNetworksInput,
    output: Schemas_ListNetworksResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listNodesOperation = () =>
  ({
    name: "ListNodes",
    method: "GET",
    path: "/networks/:NetworkId/nodes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListNodesInput.mapFields(FxStruct_pick(["NetworkId"])),
      query: Schemas_ListNodesInput.mapFields(
        FxStruct_pick(["Status", "MemberId", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          MemberId: "memberId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListNodesInput,
    output: Schemas_ListNodesResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listProposalVotesOperation = () =>
  ({
    name: "ListProposalVotes",
    method: "GET",
    path: "/networks/:NetworkId/proposals/:ProposalId/votes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProposalVotesInput.mapFields(
        FxStruct_pick(["ProposalId", "NetworkId"]),
      ),
      query: Schemas_ListProposalVotesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListProposalVotesInput,
    output: Schemas_ListProposalVotesResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const listProposalsOperation = () =>
  ({
    name: "ListProposals",
    method: "GET",
    path: "/networks/:NetworkId/proposals",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProposalsInput.mapFields(
        FxStruct_pick(["NetworkId"]),
      ),
      query: Schemas_ListProposalsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListProposalsInput,
    output: Schemas_ListProposalsResponseContent,
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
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
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
    ],
  }) as const;

const rejectInvitationOperation = () =>
  ({
    name: "RejectInvitation",
    method: "DELETE",
    path: "/invitations/:InvitationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectInvitationInput.mapFields(
        FxStruct_pick(["InvitationId"]),
      ),
    },
    input: Schemas_RejectInvitationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorIllegalActionException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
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
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
      managedBlockchainErrorTooManyTagsException,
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
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorResourceNotReadyException,
    ],
  }) as const;

const updateMemberOperation = () =>
  ({
    name: "UpdateMember",
    method: "PATCH",
    path: "/networks/:NetworkId/members/:MemberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMemberInput.mapFields(
        FxStruct_pick(["MemberId", "NetworkId"]),
      ),
      payload: Schemas_UpdateMemberInput.mapFields(
        FxStruct_pick(["LogPublishingConfiguration"]),
      ),
    },
    input: Schemas_UpdateMemberInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const updateNodeOperation = () =>
  ({
    name: "UpdateNode",
    method: "PATCH",
    path: "/networks/:NetworkId/nodes/:NodeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNodeInput.mapFields(
        FxStruct_pick(["NodeId", "NetworkId"]),
      ),
      payload: Schemas_UpdateNodeInput.mapFields(
        FxStruct_pick(["MemberId", "LogPublishingConfiguration"]),
      ),
    },
    input: Schemas_UpdateNodeInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

const voteOnProposalOperation = () =>
  ({
    name: "VoteOnProposal",
    method: "POST",
    path: "/networks/:NetworkId/proposals/:ProposalId/votes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_VoteOnProposalInput.mapFields(
        FxStruct_pick(["ProposalId", "NetworkId"]),
      ),
      payload: Schemas_VoteOnProposalInput.mapFields(
        FxStruct_pick(["Vote", "VoterMemberId"]),
      ),
    },
    input: Schemas_VoteOnProposalInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      managedBlockchainErrorAccessDeniedException,
      managedBlockchainErrorIllegalActionException,
      managedBlockchainErrorInternalServiceErrorException,
      managedBlockchainErrorInvalidRequestException,
      managedBlockchainErrorResourceNotFoundException,
      managedBlockchainErrorThrottlingException,
    ],
  }) as const;

/** Creates a new accessor for use with Amazon Managed Blockchain service that supports token based access. The accessor contains information required for token based access. */
export const makeCreateAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(createAccessorOperation()),
  );

/** Creates a member within a Managed Blockchain network. */
export const makeCreateMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(createMemberOperation()),
  );

/** Creates a new blockchain network using Amazon Managed Blockchain. */
export const makeCreateNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(createNetworkOperation()),
  );

/** Creates a node on the specified blockchain network. */
export const makeCreateNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(createNodeOperation()),
  );

/** Creates a proposal for a change to the network that other members of the network can vote on, for example, a proposal to add a new member to the network. Any member can create a proposal. */
export const makeCreateProposal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(createProposalOperation()),
  );

/** Deletes an accessor that your Amazon Web Services account owns. An accessor object is a container that has the information required for token based access to your Ethereum nodes including, the BILLING_TOKEN. After an accessor is deleted, the status of the accessor changes from AVAILABLE to PENDING_DELETION. An accessor in the PENDING_DELETION state can’t be used for new WebSocket requests or HTTP requests. However, WebSocket connections that were initiated while the accessor was in the AVAILABLE state remain open until they expire (up to 2 hours). Success means AWS accepted the request. */
export const makeDeleteAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(deleteAccessorOperation()),
  );

/** Deletes a member. Deleting a member removes the member and all associated resources from the network. DeleteMember can only be called for a specified MemberId if the principal performing the action is associated with the Amazon Web Services account that owns the member. In all other cases, the DeleteMember action is carried out as the result of an approved proposal to remove a member. If MemberId is the last member in a network specified by the last Amazon Web Services account, the network is deleted also. Success means AWS accepted the request. */
export const makeDeleteMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(deleteMemberOperation()),
  );

/** Deletes a node that your Amazon Web Services account owns. All data on the node is lost and cannot be recovered. Success means AWS accepted the request. */
export const makeDeleteNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(deleteNodeOperation()),
  );

/** Returns detailed information about an accessor. An accessor object is a container that has the information required for token based access to your Ethereum nodes. */
export const makeGetAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(getAccessorOperation()),
  );

/** Returns detailed information about a member. */
export const makeGetMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(getMemberOperation()),
  );

/** Returns detailed information about a network. */
export const makeGetNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(getNetworkOperation()),
  );

/** Returns detailed information about a node. */
export const makeGetNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(getNodeOperation()),
  );

/** Returns detailed information about a proposal. */
export const makeGetProposal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(getProposalOperation()),
  );

/** Returns a list of the accessors and their properties. Accessor objects are containers that have the information required for token based access to your Ethereum nodes. This call returns one page. Use listAccessorsPages to read subsequent pages. */
export const makeListAccessors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listAccessorsOperation()),
  );

/** Returns a list of all invitations for the current Amazon Web Services account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listInvitationsOperation()),
  );

/** Returns a list of the members in a network and properties of their configurations. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listMembersOperation()),
  );

/** Returns information about the networks in which the current Amazon Web Services account participates. This call returns one page. Use listNetworksPages to read subsequent pages. */
export const makeListNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listNetworksOperation()),
  );

/** Returns information about the nodes within a network. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listNodesOperation()),
  );

/** Returns the list of votes for a specified proposal, including the value of each vote and the unique identifier of the member that cast the vote. This call returns one page. Use listProposalVotesPages to read subsequent pages. */
export const makeListProposalVotes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listProposalVotesOperation()),
  );

/** Returns a list of proposals for the network. This call returns one page. Use listProposalsPages to read subsequent pages. */
export const makeListProposals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listProposalsOperation()),
  );

/** Returns a list of tags for the specified resource. Each tag consists of a key and optional value. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(listTagsForResourceOperation()),
  );

/** Rejects an invitation to join a network. This action can be called by a principal in an Amazon Web Services account that has received an invitation to create a member and join a network. Success means AWS accepted the request. */
export const makeRejectInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(rejectInvitationOperation()),
  );

/** Adds or overwrites the specified tags for the specified Amazon Managed Blockchain resource. Each tag consists of a key and optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(tagResourceOperation()),
  );

/** Removes the specified tags from the Amazon Managed Blockchain resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(untagResourceOperation()),
  );

/** Updates a member configuration with new parameters. Success means AWS accepted the request. */
export const makeUpdateMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(updateMemberOperation()),
  );

/** Updates a node configuration with new parameters. Success means AWS accepted the request. */
export const makeUpdateNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(updateNodeOperation()),
  );

/** Casts a vote for a specified ProposalId on behalf of a member. The member to vote as, specified by VoterMemberId, must be in the same Amazon Web Services account as the principal that calls the action. Success means AWS accepted the request. */
export const makeVoteOnProposal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainService)(voteOnProposalOperation()),
  );

/** The makeManagedBlockchainClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeManagedBlockchainClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(managedBlockchainService);
    const bindOperationPages = aws.bindOperationPages(managedBlockchainService);
    const listAccessorsOperationDefinition = listAccessorsOperation();
    const listInvitationsOperationDefinition = listInvitationsOperation();
    const listMembersOperationDefinition = listMembersOperation();
    const listNetworksOperationDefinition = listNetworksOperation();
    const listNodesOperationDefinition = listNodesOperation();
    const listProposalVotesOperationDefinition = listProposalVotesOperation();
    const listProposalsOperationDefinition = listProposalsOperation();
    return {
      /** Creates a new accessor for use with Amazon Managed Blockchain service that supports token based access. The accessor contains information required for token based access. */
      createAccessor: bindOperation(createAccessorOperation()),
      /** Creates a member within a Managed Blockchain network. */
      createMember: bindOperation(createMemberOperation()),
      /** Creates a new blockchain network using Amazon Managed Blockchain. */
      createNetwork: bindOperation(createNetworkOperation()),
      /** Creates a node on the specified blockchain network. */
      createNode: bindOperation(createNodeOperation()),
      /** Creates a proposal for a change to the network that other members of the network can vote on, for example, a proposal to add a new member to the network. Any member can create a proposal. */
      createProposal: bindOperation(createProposalOperation()),
      /** Deletes an accessor that your Amazon Web Services account owns. An accessor object is a container that has the information required for token based access to your Ethereum nodes including, the BILLING_TOKEN. After an accessor is deleted, the status of the accessor changes from AVAILABLE to PENDING_DELETION. An accessor in the PENDING_DELETION state can’t be used for new WebSocket requests or HTTP requests. However, WebSocket connections that were initiated while the accessor was in the AVAILABLE state remain open until they expire (up to 2 hours). Success means AWS accepted the request. */
      deleteAccessor: bindOperation(deleteAccessorOperation()),
      /** Deletes a member. Deleting a member removes the member and all associated resources from the network. DeleteMember can only be called for a specified MemberId if the principal performing the action is associated with the Amazon Web Services account that owns the member. In all other cases, the DeleteMember action is carried out as the result of an approved proposal to remove a member. If MemberId is the last member in a network specified by the last Amazon Web Services account, the network is deleted also. Success means AWS accepted the request. */
      deleteMember: bindOperation(deleteMemberOperation()),
      /** Deletes a node that your Amazon Web Services account owns. All data on the node is lost and cannot be recovered. Success means AWS accepted the request. */
      deleteNode: bindOperation(deleteNodeOperation()),
      /** Returns detailed information about an accessor. An accessor object is a container that has the information required for token based access to your Ethereum nodes. */
      getAccessor: bindOperation(getAccessorOperation()),
      /** Returns detailed information about a member. */
      getMember: bindOperation(getMemberOperation()),
      /** Returns detailed information about a network. */
      getNetwork: bindOperation(getNetworkOperation()),
      /** Returns detailed information about a node. */
      getNode: bindOperation(getNodeOperation()),
      /** Returns detailed information about a proposal. */
      getProposal: bindOperation(getProposalOperation()),
      /** Returns a list of the accessors and their properties. Accessor objects are containers that have the information required for token based access to your Ethereum nodes. This call returns one page. Use listAccessorsPages to read subsequent pages. */
      listAccessors: bindOperation(listAccessorsOperationDefinition),
      /** Returns a list of all invitations for the current Amazon Web Services account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
      listInvitations: bindOperation(listInvitationsOperationDefinition),
      /** Returns a list of the members in a network and properties of their configurations. This call returns one page. Use listMembersPages to read subsequent pages. */
      listMembers: bindOperation(listMembersOperationDefinition),
      /** Returns information about the networks in which the current Amazon Web Services account participates. This call returns one page. Use listNetworksPages to read subsequent pages. */
      listNetworks: bindOperation(listNetworksOperationDefinition),
      /** Returns information about the nodes within a network. This call returns one page. Use listNodesPages to read subsequent pages. */
      listNodes: bindOperation(listNodesOperationDefinition),
      /** Returns the list of votes for a specified proposal, including the value of each vote and the unique identifier of the member that cast the vote. This call returns one page. Use listProposalVotesPages to read subsequent pages. */
      listProposalVotes: bindOperation(listProposalVotesOperationDefinition),
      /** Returns a list of proposals for the network. This call returns one page. Use listProposalsPages to read subsequent pages. */
      listProposals: bindOperation(listProposalsOperationDefinition),
      /** Returns a list of tags for the specified resource. Each tag consists of a key and optional value. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Rejects an invitation to join a network. This action can be called by a principal in an Amazon Web Services account that has received an invitation to create a member and join a network. Success means AWS accepted the request. */
      rejectInvitation: bindOperation(rejectInvitationOperation()),
      /** Adds or overwrites the specified tags for the specified Amazon Managed Blockchain resource. Each tag consists of a key and optional value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the Amazon Managed Blockchain resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a member configuration with new parameters. Success means AWS accepted the request. */
      updateMember: bindOperation(updateMemberOperation()),
      /** Updates a node configuration with new parameters. Success means AWS accepted the request. */
      updateNode: bindOperation(updateNodeOperation()),
      /** Casts a vote for a specified ProposalId on behalf of a member. The member to vote as, specified by VoterMemberId, must be in the same Amazon Web Services account as the principal that calls the action. Success means AWS accepted the request. */
      voteOnProposal: bindOperation(voteOnProposalOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessorsPages: bindOperationPages(listAccessorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvitationsPages: bindOperationPages(
        listInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembersPages: bindOperationPages(listMembersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworksPages: bindOperationPages(listNetworksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNodesPages: bindOperationPages(listNodesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProposalVotesPages: bindOperationPages(
        listProposalVotesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProposalsPages: bindOperationPages(listProposalsOperationDefinition),
    };
  },
);
