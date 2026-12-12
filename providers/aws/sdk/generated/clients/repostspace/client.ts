import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchAddChannelRoleToAccessorsInput as Schemas_BatchAddChannelRoleToAccessorsInput,
  BatchAddChannelRoleToAccessorsResponseContent as Schemas_BatchAddChannelRoleToAccessorsResponseContent,
  BatchAddRoleInput as Schemas_BatchAddRoleInput,
  BatchAddRoleResponseContent as Schemas_BatchAddRoleResponseContent,
  BatchRemoveChannelRoleFromAccessorsInput as Schemas_BatchRemoveChannelRoleFromAccessorsInput,
  BatchRemoveChannelRoleFromAccessorsResponseContent as Schemas_BatchRemoveChannelRoleFromAccessorsResponseContent,
  BatchRemoveRoleInput as Schemas_BatchRemoveRoleInput,
  BatchRemoveRoleResponseContent as Schemas_BatchRemoveRoleResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateChannelInput as Schemas_CreateChannelInput,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateSpaceInput as Schemas_CreateSpaceInput,
  CreateSpaceResponseContent as Schemas_CreateSpaceResponseContent,
  DeleteSpaceInput as Schemas_DeleteSpaceInput,
  DeregisterAdminInput as Schemas_DeregisterAdminInput,
  GetChannelInput as Schemas_GetChannelInput,
  GetChannelResponseContent as Schemas_GetChannelResponseContent,
  GetSpaceInput as Schemas_GetSpaceInput,
  GetSpaceResponseContent as Schemas_GetSpaceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListChannelsInput as Schemas_ListChannelsInput,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListSpacesInput as Schemas_ListSpacesInput,
  ListSpacesResponseContent as Schemas_ListSpacesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterAdminInput as Schemas_RegisterAdminInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendInvitesInput as Schemas_SendInvitesInput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateChannelInput as Schemas_UpdateChannelInput,
  UpdateSpaceInput as Schemas_UpdateSpaceInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const repostspaceService: AwsServiceDefinition = {
  service: "com.amazonaws.repostspace#RepostSpace",
  version: "2022-05-13",
  protocol: "restJson1",
  signingName: "repostspace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://repostspace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://repostspace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://repostspace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://repostspace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://repostspace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://repostspace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://repostspace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://repostspace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://repostspace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://repostspace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://repostspace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://repostspace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://repostspace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://repostspace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://repostspace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://repostspace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://repostspace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://repostspace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://repostspace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://repostspace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://repostspace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://repostspace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://repostspace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://repostspace-fips.{region}.api.amazonwebservices.eu",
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

const repostspaceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const repostspaceErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const repostspaceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const repostspaceErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const repostspaceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const repostspaceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const repostspaceErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const batchAddChannelRoleToAccessorsOperation = () =>
  ({
    name: "BatchAddChannelRoleToAccessors",
    method: "POST",
    path: "/spaces/:spaceId/channels/:channelId/roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchAddChannelRoleToAccessorsInput.mapFields(
        FxStruct_pick(["spaceId", "channelId"]),
      ),
      payload: Schemas_BatchAddChannelRoleToAccessorsInput.mapFields(
        FxStruct_pick(["accessorIds", "channelRole"]),
      ),
    },
    input: Schemas_BatchAddChannelRoleToAccessorsInput,
    output: Schemas_BatchAddChannelRoleToAccessorsResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const batchAddRoleOperation = () =>
  ({
    name: "BatchAddRole",
    method: "POST",
    path: "/spaces/:spaceId/roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchAddRoleInput.mapFields(FxStruct_pick(["spaceId"])),
      payload: Schemas_BatchAddRoleInput.mapFields(
        FxStruct_pick(["role", "accessorIds"]),
      ),
    },
    input: Schemas_BatchAddRoleInput,
    output: Schemas_BatchAddRoleResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const batchRemoveChannelRoleFromAccessorsOperation = () =>
  ({
    name: "BatchRemoveChannelRoleFromAccessors",
    method: "PATCH",
    path: "/spaces/:spaceId/channels/:channelId/roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchRemoveChannelRoleFromAccessorsInput.mapFields(
        FxStruct_pick(["spaceId", "channelId"]),
      ),
      payload: Schemas_BatchRemoveChannelRoleFromAccessorsInput.mapFields(
        FxStruct_pick(["accessorIds", "channelRole"]),
      ),
    },
    input: Schemas_BatchRemoveChannelRoleFromAccessorsInput,
    output: Schemas_BatchRemoveChannelRoleFromAccessorsResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const batchRemoveRoleOperation = () =>
  ({
    name: "BatchRemoveRole",
    method: "PATCH",
    path: "/spaces/:spaceId/roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchRemoveRoleInput.mapFields(
        FxStruct_pick(["spaceId"]),
      ),
      payload: Schemas_BatchRemoveRoleInput.mapFields(
        FxStruct_pick(["role", "accessorIds"]),
      ),
    },
    input: Schemas_BatchRemoveRoleInput,
    output: Schemas_BatchRemoveRoleResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/spaces/:spaceId/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateChannelInput.mapFields(FxStruct_pick(["spaceId"])),
      payload: Schemas_CreateChannelInput.mapFields(
        FxStruct_pick(["channelDescription", "channelName"]),
      ),
    },
    input: Schemas_CreateChannelInput,
    output: Schemas_CreateChannelResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorConflictException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorServiceQuotaExceededException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const createSpaceOperation = () =>
  ({
    name: "CreateSpace",
    method: "POST",
    path: "/spaces",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSpaceInput.mapFields(
        FxStruct_pick([
          "userKMSKey",
          "tier",
          "roleArn",
          "supportedEmailDomains",
          "name",
          "subdomain",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSpaceInput,
    output: Schemas_CreateSpaceResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorConflictException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorServiceQuotaExceededException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const deleteSpaceOperation = () =>
  ({
    name: "DeleteSpace",
    method: "DELETE",
    path: "/spaces/:spaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSpaceInput.mapFields(FxStruct_pick(["spaceId"])),
    },
    input: Schemas_DeleteSpaceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const deregisterAdminOperation = () =>
  ({
    name: "DeregisterAdmin",
    method: "DELETE",
    path: "/spaces/:spaceId/admins/:adminId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterAdminInput.mapFields(
        FxStruct_pick(["spaceId", "adminId"]),
      ),
    },
    input: Schemas_DeregisterAdminInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const getChannelOperation = () =>
  ({
    name: "GetChannel",
    method: "GET",
    path: "/spaces/:spaceId/channels/:channelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelInput.mapFields(
        FxStruct_pick(["spaceId", "channelId"]),
      ),
    },
    input: Schemas_GetChannelInput,
    output: Schemas_GetChannelResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const getSpaceOperation = () =>
  ({
    name: "GetSpace",
    method: "GET",
    path: "/spaces/:spaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSpaceInput.mapFields(FxStruct_pick(["spaceId"])),
    },
    input: Schemas_GetSpaceInput,
    output: Schemas_GetSpaceResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/spaces/:spaceId/channels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChannelsInput.mapFields(FxStruct_pick(["spaceId"])),
      query: Schemas_ListChannelsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListChannelsInput,
    output: Schemas_ListChannelsResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const listSpacesOperation = () =>
  ({
    name: "ListSpaces",
    method: "GET",
    path: "/spaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSpacesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSpacesInput,
    output: Schemas_ListSpacesResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const registerAdminOperation = () =>
  ({
    name: "RegisterAdmin",
    method: "POST",
    path: "/spaces/:spaceId/admins/:adminId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterAdminInput.mapFields(
        FxStruct_pick(["spaceId", "adminId"]),
      ),
    },
    input: Schemas_RegisterAdminInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const sendInvitesOperation = () =>
  ({
    name: "SendInvites",
    method: "POST",
    path: "/spaces/:spaceId/invite",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendInvitesInput.mapFields(FxStruct_pick(["spaceId"])),
      payload: Schemas_SendInvitesInput.mapFields(
        FxStruct_pick(["accessorIds", "title", "body"]),
      ),
    },
    input: Schemas_SendInvitesInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/spaces/:spaceId/channels/:channelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelInput.mapFields(
        FxStruct_pick(["spaceId", "channelId"]),
      ),
      payload: Schemas_UpdateChannelInput.mapFields(
        FxStruct_pick(["channelDescription", "channelName"]),
      ),
    },
    input: Schemas_UpdateChannelInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorConflictException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

const updateSpaceOperation = () =>
  ({
    name: "UpdateSpace",
    method: "PUT",
    path: "/spaces/:spaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSpaceInput.mapFields(FxStruct_pick(["spaceId"])),
      payload: Schemas_UpdateSpaceInput.mapFields(
        FxStruct_pick([
          "tier",
          "roleArn",
          "supportedEmailDomains",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateSpaceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      repostspaceErrorAccessDeniedException,
      repostspaceErrorConflictException,
      repostspaceErrorInternalServerException,
      repostspaceErrorResourceNotFoundException,
      repostspaceErrorThrottlingException,
      repostspaceErrorValidationException,
    ],
  }) as const;

/** Add role to multiple users or groups in a private re:Post channel. */
export const makeBatchAddChannelRoleToAccessors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(
      batchAddChannelRoleToAccessorsOperation(),
    ),
  );

/** Add a role to multiple users or groups in a private re:Post. */
export const makeBatchAddRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(batchAddRoleOperation()),
  );

/** Remove a role from multiple users or groups in a private re:Post channel. */
export const makeBatchRemoveChannelRoleFromAccessors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(
      batchRemoveChannelRoleFromAccessorsOperation(),
    ),
  );

/** Remove a role from multiple users or groups in a private re:Post. */
export const makeBatchRemoveRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(batchRemoveRoleOperation()),
  );

/** Creates a channel in an AWS re:Post Private private re:Post. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(createChannelOperation()),
  );

/** Creates an AWS re:Post Private private re:Post. */
export const makeCreateSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(createSpaceOperation()),
  );

/** Deletes an AWS re:Post Private private re:Post. Success means AWS accepted the request. */
export const makeDeleteSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(deleteSpaceOperation()),
  );

/** Removes the user or group from the list of administrators of the private re:Post. Success means AWS accepted the request. */
export const makeDeregisterAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(deregisterAdminOperation()),
  );

/** Displays information about a channel in a private re:Post. */
export const makeGetChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(getChannelOperation()),
  );

/** Displays information about the AWS re:Post Private private re:Post. */
export const makeGetSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(getSpaceOperation()),
  );

/** Returns the list of channel within a private re:Post with some information about each channel. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(listChannelsOperation()),
  );

/** Returns a list of AWS re:Post Private private re:Posts in the account with some information about each private re:Post. This call returns one page. Use listSpacesPages to read subsequent pages. */
export const makeListSpaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(listSpacesOperation()),
  );

/** Returns the tags that are associated with the AWS re:Post Private resource specified by the resourceArn. The only resource that can be tagged is a private re:Post. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(listTagsForResourceOperation()),
  );

/** Adds a user or group to the list of administrators of the private re:Post. Success means AWS accepted the request. */
export const makeRegisterAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(registerAdminOperation()),
  );

/** Sends an invitation email to selected users and groups. Success means AWS accepted the request. */
export const makeSendInvites = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(sendInvitesOperation()),
  );

/** Associates tags with an AWS re:Post Private resource. Currently, the only resource that can be tagged is the private re:Post. If you specify a new tag key for the resource, the tag is appended to the list of tags that are associated with the resource. If you specify a tag key that’s already associated with the resource, the new tag value that you specify replaces the previous value for that tag. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(tagResourceOperation()),
  );

/** Removes the association of the tag with the AWS re:Post Private resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(untagResourceOperation()),
  );

/** Modifies an existing channel. Success means AWS accepted the request. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(updateChannelOperation()),
  );

/** Modifies an existing AWS re:Post Private private re:Post. Success means AWS accepted the request. */
export const makeUpdateSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(repostspaceService)(updateSpaceOperation()),
  );

/** The makerepostspaceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makerepostspaceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(repostspaceService);
    const bindOperationPages = aws.bindOperationPages(repostspaceService);
    const listChannelsOperationDefinition = listChannelsOperation();
    const listSpacesOperationDefinition = listSpacesOperation();
    return {
      /** Add role to multiple users or groups in a private re:Post channel. */
      batchAddChannelRoleToAccessors: bindOperation(
        batchAddChannelRoleToAccessorsOperation(),
      ),
      /** Add a role to multiple users or groups in a private re:Post. */
      batchAddRole: bindOperation(batchAddRoleOperation()),
      /** Remove a role from multiple users or groups in a private re:Post channel. */
      batchRemoveChannelRoleFromAccessors: bindOperation(
        batchRemoveChannelRoleFromAccessorsOperation(),
      ),
      /** Remove a role from multiple users or groups in a private re:Post. */
      batchRemoveRole: bindOperation(batchRemoveRoleOperation()),
      /** Creates a channel in an AWS re:Post Private private re:Post. */
      createChannel: bindOperation(createChannelOperation()),
      /** Creates an AWS re:Post Private private re:Post. */
      createSpace: bindOperation(createSpaceOperation()),
      /** Deletes an AWS re:Post Private private re:Post. Success means AWS accepted the request. */
      deleteSpace: bindOperation(deleteSpaceOperation()),
      /** Removes the user or group from the list of administrators of the private re:Post. Success means AWS accepted the request. */
      deregisterAdmin: bindOperation(deregisterAdminOperation()),
      /** Displays information about a channel in a private re:Post. */
      getChannel: bindOperation(getChannelOperation()),
      /** Displays information about the AWS re:Post Private private re:Post. */
      getSpace: bindOperation(getSpaceOperation()),
      /** Returns the list of channel within a private re:Post with some information about each channel. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Returns a list of AWS re:Post Private private re:Posts in the account with some information about each private re:Post. This call returns one page. Use listSpacesPages to read subsequent pages. */
      listSpaces: bindOperation(listSpacesOperationDefinition),
      /** Returns the tags that are associated with the AWS re:Post Private resource specified by the resourceArn. The only resource that can be tagged is a private re:Post. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds a user or group to the list of administrators of the private re:Post. Success means AWS accepted the request. */
      registerAdmin: bindOperation(registerAdminOperation()),
      /** Sends an invitation email to selected users and groups. Success means AWS accepted the request. */
      sendInvites: bindOperation(sendInvitesOperation()),
      /** Associates tags with an AWS re:Post Private resource. Currently, the only resource that can be tagged is the private re:Post. If you specify a new tag key for the resource, the tag is appended to the list of tags that are associated with the resource. If you specify a tag key that’s already associated with the resource, the new tag value that you specify replaces the previous value for that tag. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the association of the tag with the AWS re:Post Private resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies an existing channel. Success means AWS accepted the request. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** Modifies an existing AWS re:Post Private private re:Post. Success means AWS accepted the request. */
      updateSpace: bindOperation(updateSpaceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpacesPages: bindOperationPages(listSpacesOperationDefinition),
    };
  },
);
