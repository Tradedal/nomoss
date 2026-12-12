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
  AddGroupMemberRequest as Schemas_AddGroupMemberRequest,
  ConflictException as Schemas_ConflictException,
  CreateGroupRequest as Schemas_CreateGroupRequest,
  CreateGroupResponseContent as Schemas_CreateGroupResponseContent,
  CreateUserRequest as Schemas_CreateUserRequest,
  CreateUserResponseContent as Schemas_CreateUserResponseContent,
  DeleteGroupRequest as Schemas_DeleteGroupRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DescribeGroupRequest as Schemas_DescribeGroupRequest,
  DescribeGroupResponseContent as Schemas_DescribeGroupResponseContent,
  DescribeUserRequest as Schemas_DescribeUserRequest,
  DescribeUserResponseContent as Schemas_DescribeUserResponseContent,
  DirectoryUnavailableException as Schemas_DirectoryUnavailableException,
  DisableUserRequest as Schemas_DisableUserRequest,
  InternalServerException as Schemas_InternalServerException,
  ListGroupMembersRequest as Schemas_ListGroupMembersRequest,
  ListGroupMembersResponseContent as Schemas_ListGroupMembersResponseContent,
  ListGroupsForMemberRequest as Schemas_ListGroupsForMemberRequest,
  ListGroupsForMemberResponseContent as Schemas_ListGroupsForMemberResponseContent,
  ListGroupsRequest as Schemas_ListGroupsRequest,
  ListGroupsResponseContent as Schemas_ListGroupsResponseContent,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponseContent as Schemas_ListUsersResponseContent,
  RemoveGroupMemberRequest as Schemas_RemoveGroupMemberRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchGroupsRequest as Schemas_SearchGroupsRequest,
  SearchGroupsResponseContent as Schemas_SearchGroupsResponseContent,
  SearchUsersRequest as Schemas_SearchUsersRequest,
  SearchUsersResponseContent as Schemas_SearchUsersResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateGroupRequest as Schemas_UpdateGroupRequest,
  UpdateUserRequest as Schemas_UpdateUserRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const directoryServiceDataService: AwsServiceDefinition = {
  service: "com.amazonaws.directoryservicedata#DirectoryServiceData",
  version: "2023-05-31",
  protocol: "restJson1",
  signingName: "ds-data",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds-data.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds-data.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds-data.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds-data.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds-data.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds-data.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds-data-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds-data-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds-data-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds-data-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds-data-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds-data-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds-data.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds-data.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds-data.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds-data.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds-data.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds-data.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds-data-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds-data-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds-data-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds-data-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds-data-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds-data-fips.{region}.api.amazonwebservices.eu",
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

const directoryServiceDataErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const directoryServiceDataErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const directoryServiceDataErrorDirectoryUnavailableException = {
  name: "DirectoryUnavailableException",
  retryable: {},
  schema: Schemas_DirectoryUnavailableException,
};

const directoryServiceDataErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const directoryServiceDataErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const directoryServiceDataErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const directoryServiceDataErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const addGroupMemberOperation = () =>
  ({
    name: "AddGroupMember",
    method: "POST",
    path: "/GroupMemberships/AddGroupMember",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_AddGroupMemberRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_AddGroupMemberRequest.mapFields(
        FxStruct_pick([
          "GroupName",
          "MemberName",
          "ClientToken",
          "MemberRealm",
        ]),
      ),
    },
    input: Schemas_AddGroupMemberRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/Groups/CreateGroup",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreateGroupRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_CreateGroupRequest.mapFields(
        FxStruct_pick([
          "GroupType",
          "GroupScope",
          "SAMAccountName",
          "OtherAttributes",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_CreateGroupRequest,
    output: Schemas_CreateGroupResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/Users/CreateUser",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick([
          "GivenName",
          "SAMAccountName",
          "OtherAttributes",
          "ClientToken",
          "Surname",
          "EmailAddress",
        ]),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: Schemas_CreateUserResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "POST",
    path: "/Groups/DeleteGroup",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteGroupRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_DeleteGroupRequest.mapFields(
        FxStruct_pick(["SAMAccountName", "ClientToken"]),
      ),
    },
    input: Schemas_DeleteGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/Users/DeleteUser",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteUserRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_DeleteUserRequest.mapFields(
        FxStruct_pick(["SAMAccountName", "ClientToken"]),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const describeGroupOperation = () =>
  ({
    name: "DescribeGroup",
    method: "POST",
    path: "/Groups/DescribeGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeGroupRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_DescribeGroupRequest.mapFields(
        FxStruct_pick(["SAMAccountName", "OtherAttributes", "Realm"]),
      ),
    },
    input: Schemas_DescribeGroupRequest,
    output: Schemas_DescribeGroupResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "POST",
    path: "/Users/DescribeUser",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeUserRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_DescribeUserRequest.mapFields(
        FxStruct_pick(["SAMAccountName", "OtherAttributes", "Realm"]),
      ),
    },
    input: Schemas_DescribeUserRequest,
    output: Schemas_DescribeUserResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const disableUserOperation = () =>
  ({
    name: "DisableUser",
    method: "POST",
    path: "/Users/DisableUser",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DisableUserRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_DisableUserRequest.mapFields(
        FxStruct_pick(["SAMAccountName", "ClientToken"]),
      ),
    },
    input: Schemas_DisableUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const listGroupMembersOperation = () =>
  ({
    name: "ListGroupMembers",
    method: "POST",
    path: "/GroupMemberships/ListGroupMembers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroupMembersRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_ListGroupMembersRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "SAMAccountName",
          "Realm",
          "MemberRealm",
        ]),
      ),
    },
    input: Schemas_ListGroupMembersRequest,
    output: Schemas_ListGroupMembersResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "POST",
    path: "/Groups/ListGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroupsRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_ListGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Realm"]),
      ),
    },
    input: Schemas_ListGroupsRequest,
    output: Schemas_ListGroupsResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const listGroupsForMemberOperation = () =>
  ({
    name: "ListGroupsForMember",
    method: "POST",
    path: "/GroupMemberships/ListGroupsForMember",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroupsForMemberRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_ListGroupsForMemberRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "SAMAccountName",
          "Realm",
          "MemberRealm",
        ]),
      ),
    },
    input: Schemas_ListGroupsForMemberRequest,
    output: Schemas_ListGroupsForMemberResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "POST",
    path: "/Users/ListUsers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListUsersRequest.mapFields(FxStruct_pick(["DirectoryId"])),
      payload: Schemas_ListUsersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Realm"]),
      ),
    },
    input: Schemas_ListUsersRequest,
    output: Schemas_ListUsersResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const removeGroupMemberOperation = () =>
  ({
    name: "RemoveGroupMember",
    method: "POST",
    path: "/GroupMemberships/RemoveGroupMember",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_RemoveGroupMemberRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_RemoveGroupMemberRequest.mapFields(
        FxStruct_pick([
          "GroupName",
          "MemberName",
          "ClientToken",
          "MemberRealm",
        ]),
      ),
    },
    input: Schemas_RemoveGroupMemberRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const searchGroupsOperation = () =>
  ({
    name: "SearchGroups",
    method: "POST",
    path: "/Groups/SearchGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchGroupsRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_SearchGroupsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "SearchAttributes",
          "MaxResults",
          "Realm",
          "SearchString",
        ]),
      ),
    },
    input: Schemas_SearchGroupsRequest,
    output: Schemas_SearchGroupsResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const searchUsersOperation = () =>
  ({
    name: "SearchUsers",
    method: "POST",
    path: "/Users/SearchUsers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchUsersRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_SearchUsersRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "SearchAttributes",
          "MaxResults",
          "Realm",
          "SearchString",
        ]),
      ),
    },
    input: Schemas_SearchUsersRequest,
    output: Schemas_SearchUsersResponseContent,
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "POST",
    path: "/Groups/UpdateGroup",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdateGroupRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_UpdateGroupRequest.mapFields(
        FxStruct_pick([
          "GroupType",
          "GroupScope",
          "SAMAccountName",
          "OtherAttributes",
          "ClientToken",
          "UpdateType",
        ]),
      ),
    },
    input: Schemas_UpdateGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "POST",
    path: "/Users/UpdateUser",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["DirectoryId"]),
      ),
      payload: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick([
          "GivenName",
          "SAMAccountName",
          "OtherAttributes",
          "ClientToken",
          "Surname",
          "UpdateType",
          "EmailAddress",
        ]),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      directoryServiceDataErrorAccessDeniedException,
      directoryServiceDataErrorConflictException,
      directoryServiceDataErrorDirectoryUnavailableException,
      directoryServiceDataErrorInternalServerException,
      directoryServiceDataErrorResourceNotFoundException,
      directoryServiceDataErrorThrottlingException,
      directoryServiceDataErrorValidationException,
    ],
  }) as const;

/** Adds an existing user, group, or computer as a group member. Success means AWS accepted the request. */
export const makeAddGroupMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(addGroupMemberOperation()),
  );

/** Creates a new group. */
export const makeCreateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(createGroupOperation()),
  );

/** Creates a new user. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(createUserOperation()),
  );

/** Deletes a group. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(deleteGroupOperation()),
  );

/** Deletes a user. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(deleteUserOperation()),
  );

/** Returns information about a specific group. */
export const makeDescribeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(describeGroupOperation()),
  );

/** Returns information about a specific user. */
export const makeDescribeUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(describeUserOperation()),
  );

/** Deactivates an active user account. For information about how to enable an inactive user account, see ResetUserPassword in the Directory Service API Reference. Success means AWS accepted the request. */
export const makeDisableUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(disableUserOperation()),
  );

/** Returns member information for the specified group. This call returns one page. Use listGroupMembersPages to read subsequent pages. */
export const makeListGroupMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(listGroupMembersOperation()),
  );

/** Returns group information for the specified directory. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(listGroupsOperation()),
  );

/** Returns group information for the specified member. This call returns one page. Use listGroupsForMemberPages to read subsequent pages. */
export const makeListGroupsForMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(
      listGroupsForMemberOperation(),
    ),
  );

/** Returns user information for the specified directory. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(listUsersOperation()),
  );

/** Removes a member from a group. Success means AWS accepted the request. */
export const makeRemoveGroupMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(
      removeGroupMemberOperation(),
    ),
  );

/** Searches the specified directory for a group. You can find groups that match the SearchString parameter with the value of their attributes included in the SearchString parameter. This call returns one page. Use searchGroupsPages to read subsequent pages. */
export const makeSearchGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(searchGroupsOperation()),
  );

/** Searches the specified directory for a user. You can find users that match the SearchString parameter with the value of their attributes included in the SearchString parameter. This call returns one page. Use searchUsersPages to read subsequent pages. */
export const makeSearchUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(searchUsersOperation()),
  );

/** Updates group information. Success means AWS accepted the request. */
export const makeUpdateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(updateGroupOperation()),
  );

/** Updates user information. Success means AWS accepted the request. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceDataService)(updateUserOperation()),
  );

/** The makeDirectoryServiceDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDirectoryServiceDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(directoryServiceDataService);
    const bindOperationPages = aws.bindOperationPages(
      directoryServiceDataService,
    );
    const listGroupMembersOperationDefinition = listGroupMembersOperation();
    const listGroupsOperationDefinition = listGroupsOperation();
    const listGroupsForMemberOperationDefinition =
      listGroupsForMemberOperation();
    const listUsersOperationDefinition = listUsersOperation();
    const searchGroupsOperationDefinition = searchGroupsOperation();
    const searchUsersOperationDefinition = searchUsersOperation();
    return {
      /** Adds an existing user, group, or computer as a group member. Success means AWS accepted the request. */
      addGroupMember: bindOperation(addGroupMemberOperation()),
      /** Creates a new group. */
      createGroup: bindOperation(createGroupOperation()),
      /** Creates a new user. */
      createUser: bindOperation(createUserOperation()),
      /** Deletes a group. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** Deletes a user. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Returns information about a specific group. */
      describeGroup: bindOperation(describeGroupOperation()),
      /** Returns information about a specific user. */
      describeUser: bindOperation(describeUserOperation()),
      /** Deactivates an active user account. For information about how to enable an inactive user account, see ResetUserPassword in the Directory Service API Reference. Success means AWS accepted the request. */
      disableUser: bindOperation(disableUserOperation()),
      /** Returns member information for the specified group. This call returns one page. Use listGroupMembersPages to read subsequent pages. */
      listGroupMembers: bindOperation(listGroupMembersOperationDefinition),
      /** Returns group information for the specified directory. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperationDefinition),
      /** Returns group information for the specified member. This call returns one page. Use listGroupsForMemberPages to read subsequent pages. */
      listGroupsForMember: bindOperation(
        listGroupsForMemberOperationDefinition,
      ),
      /** Returns user information for the specified directory. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** Removes a member from a group. Success means AWS accepted the request. */
      removeGroupMember: bindOperation(removeGroupMemberOperation()),
      /** Searches the specified directory for a group. You can find groups that match the SearchString parameter with the value of their attributes included in the SearchString parameter. This call returns one page. Use searchGroupsPages to read subsequent pages. */
      searchGroups: bindOperation(searchGroupsOperationDefinition),
      /** Searches the specified directory for a user. You can find users that match the SearchString parameter with the value of their attributes included in the SearchString parameter. This call returns one page. Use searchUsersPages to read subsequent pages. */
      searchUsers: bindOperation(searchUsersOperationDefinition),
      /** Updates group information. Success means AWS accepted the request. */
      updateGroup: bindOperation(updateGroupOperation()),
      /** Updates user information. Success means AWS accepted the request. */
      updateUser: bindOperation(updateUserOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupMembersPages: bindOperationPages(
        listGroupMembersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsForMemberPages: bindOperationPages(
        listGroupsForMemberOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchGroupsPages: bindOperationPages(searchGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchUsersPages: bindOperationPages(searchUsersOperationDefinition),
    };
  },
);
