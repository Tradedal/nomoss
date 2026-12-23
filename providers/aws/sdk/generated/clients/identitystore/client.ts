import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  ConflictException,
  CreateGroupMembershipRequest,
  CreateGroupMembershipResponse,
  CreateGroupRequest,
  CreateGroupResponse,
  CreateUserRequest,
  CreateUserResponse,
  DeleteGroupMembershipRequest,
  DeleteGroupRequest,
  DeleteUserRequest,
  DescribeGroupMembershipRequest,
  DescribeGroupMembershipResponse,
  DescribeGroupRequest,
  DescribeGroupResponse,
  DescribeIdentityStoreRequest,
  DescribeIdentityStoreResponse,
  DescribeUserRequest,
  DescribeUserResponse,
  GetGroupIdRequest,
  GetGroupIdResponse,
  GetGroupMembershipIdRequest,
  GetGroupMembershipIdResponse,
  GetUserIdRequest,
  GetUserIdResponse,
  InternalServerException,
  IsMemberInGroupsRequest,
  IsMemberInGroupsResponse,
  ListGroupMembershipsForMemberRequest,
  ListGroupMembershipsForMemberResponse,
  ListGroupMembershipsRequest,
  ListGroupMembershipsResponse,
  ListGroupsRequest,
  ListGroupsResponse,
  ListIdentityStoresRequest,
  ListIdentityStoresResponse,
  ListUsersRequest,
  ListUsersResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ThrottlingException,
  UpdateGroupRequest,
  UpdateGroupResponse,
  UpdateIdentityStoreRequest,
  UpdateIdentityStoreResponse,
  UpdateUserRequest,
  UpdateUserResponse,
  ValidationException,
} from "./schemas.js";

export const identityStoreService: AwsServiceDefinition = {
  service: "com.amazonaws.identitystore#AWSIdentityStore",
  version: "2020-06-15",
  protocol: "awsJson1_1",
  signingName: "identitystore",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identitystore.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://identitystore.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identitystore.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identitystore.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identitystore.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identitystore.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://identitystore-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://identitystore.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://identitystore-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identitystore-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identitystore-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identitystore-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identitystore-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identitystore.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://identitystore.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identitystore.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identitystore.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identitystore.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identitystore.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identitystore-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://identitystore-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identitystore-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identitystore-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identitystore-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identitystore-fips.{region}.api.amazonwebservices.eu",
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

const identityStoreErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const identityStoreErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const identityStoreErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const identityStoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const identityStoreErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const identityStoreErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const identityStoreErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.CreateGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGroupRequest,
    output: CreateGroupResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorServiceQuotaExceededException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const createGroupMembershipOperation = () =>
  ({
    name: "CreateGroupMembership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.CreateGroupMembership",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateGroupMembershipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGroupMembershipRequest,
    output: CreateGroupMembershipResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorServiceQuotaExceededException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.CreateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUserRequest,
    output: CreateUserResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorServiceQuotaExceededException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DeleteGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const deleteGroupMembershipOperation = () =>
  ({
    name: "DeleteGroupMembership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DeleteGroupMembership",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGroupMembershipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGroupMembershipRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const describeGroupOperation = () =>
  ({
    name: "DescribeGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DescribeGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGroupRequest,
    output: DescribeGroupResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const describeGroupMembershipOperation = () =>
  ({
    name: "DescribeGroupMembership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DescribeGroupMembership",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeGroupMembershipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGroupMembershipRequest,
    output: DescribeGroupMembershipResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const describeIdentityStoreOperation = () =>
  ({
    name: "DescribeIdentityStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DescribeIdentityStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeIdentityStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeIdentityStoreRequest,
    output: DescribeIdentityStoreResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.DescribeUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeUserRequest,
    output: DescribeUserResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const getGroupIdOperation = () =>
  ({
    name: "GetGroupId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.GetGroupId",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetGroupIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGroupIdRequest,
    output: GetGroupIdResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const getGroupMembershipIdOperation = () =>
  ({
    name: "GetGroupMembershipId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.GetGroupMembershipId",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetGroupMembershipIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGroupMembershipIdRequest,
    output: GetGroupMembershipIdResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const getUserIdOperation = () =>
  ({
    name: "GetUserId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.GetUserId",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetUserIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUserIdRequest,
    output: GetUserIdResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const isMemberInGroupsOperation = () =>
  ({
    name: "IsMemberInGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.IsMemberInGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: IsMemberInGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: IsMemberInGroupsRequest,
    output: IsMemberInGroupsResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const listGroupMembershipsOperation = () =>
  ({
    name: "ListGroupMemberships",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.ListGroupMemberships",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListGroupMembershipsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGroupMembershipsRequest,
    output: ListGroupMembershipsResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const listGroupMembershipsForMemberOperation = () =>
  ({
    name: "ListGroupMembershipsForMember",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.ListGroupMembershipsForMember",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListGroupMembershipsForMemberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGroupMembershipsForMemberRequest,
    output: ListGroupMembershipsForMemberResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.ListGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGroupsRequest,
    output: ListGroupsResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const listIdentityStoresOperation = () =>
  ({
    name: "ListIdentityStores",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.ListIdentityStores",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListIdentityStoresRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListIdentityStoresRequest,
    output: ListIdentityStoresResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.ListUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListUsersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUsersRequest,
    output: ListUsersResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.UpdateGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGroupRequest,
    output: UpdateGroupResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorServiceQuotaExceededException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const updateIdentityStoreOperation = () =>
  ({
    name: "UpdateIdentityStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.UpdateIdentityStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateIdentityStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateIdentityStoreRequest,
    output: UpdateIdentityStoreResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIdentityStore.UpdateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUserRequest,
    output: UpdateUserResponse,
    errors: [
      identityStoreErrorValidationException,
      identityStoreErrorServiceQuotaExceededException,
      identityStoreErrorAccessDeniedException,
      identityStoreErrorResourceNotFoundException,
      identityStoreErrorConflictException,
      identityStoreErrorThrottlingException,
      identityStoreErrorInternalServerException,
    ],
  }) as const;

/** Creates a group within the specified identity store. */
export const makeCreateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(createGroupOperation()),
  );

/** Creates a relationship between a member and a group. The following identifiers must be specified: GroupId, IdentityStoreId, and MemberId. */
export const makeCreateGroupMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(createGroupMembershipOperation()),
  );

/** Creates a user within the specified identity store. */
export const makeCreateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(createUserOperation()),
  );

/** Delete a group within an identity store given GroupId. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(deleteGroupOperation()),
  );

/** Delete a membership within a group given MembershipId. Success means AWS accepted the request. */
export const makeDeleteGroupMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(deleteGroupMembershipOperation()),
  );

/** Deletes a user within an identity store given UserId. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(deleteUserOperation()),
  );

/** Retrieves the group metadata and attributes from GroupId in an identity store. */
export const makeDescribeGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(describeGroupOperation()),
  );

/** Retrieves membership metadata and attributes from MembershipId in an identity store. */
export const makeDescribeGroupMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(describeGroupMembershipOperation()),
  );

/** Retrieves details about the specified identity store, including its Amazon Resource Name (ARN) and network configuration. */
export const makeDescribeIdentityStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(describeIdentityStoreOperation()),
  );

/** Retrieves the user metadata and attributes from the UserId in an identity store. */
export const makeDescribeUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(describeUserOperation()),
  );

/** Retrieves GroupId in an identity store. */
export const makeGetGroupId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(getGroupIdOperation()),
  );

/** Retrieves the MembershipId in an identity store. */
export const makeGetGroupMembershipId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(getGroupMembershipIdOperation()),
  );

/** Retrieves the UserId in an identity store. */
export const makeGetUserId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(getUserIdOperation()),
  );

/** Checks the user's membership in all requested groups and returns if the member exists in all queried groups. */
export const makeIsMemberInGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(isMemberInGroupsOperation()),
  );

/** For the specified group in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. This call returns one page. Use listGroupMembershipsPages to read subsequent pages. */
export const makeListGroupMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(listGroupMembershipsOperation()),
  );

/** For the specified member in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. This call returns one page. Use listGroupMembershipsForMemberPages to read subsequent pages. */
export const makeListGroupMembershipsForMember = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(
      listGroupMembershipsForMemberOperation(),
    ),
  );

/** Lists all groups in the identity store. Returns a paginated list of complete Group objects. Filtering for a Group by the DisplayName attribute is deprecated. Instead, use the GetGroupId API action. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(listGroupsOperation()),
  );

/** Lists the identity stores that you have access to. This operation returns only the identity store ID and Amazon Resource Name (ARN) of each identity store. To obtain additional information about an identity store, call DescribeIdentityStore. This call returns one page. Use listIdentityStoresPages to read subsequent pages. */
export const makeListIdentityStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(listIdentityStoresOperation()),
  );

/** Lists all users in the identity store. Returns a paginated list of complete User objects. Filtering for a User by the UserName attribute is deprecated. Instead, use the GetUserId API action. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(listUsersOperation()),
  );

/** Updates the specified group metadata and attributes in the specified identity store. */
export const makeUpdateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(updateGroupOperation()),
  );

/** Updates the configuration of the specified identity store, including its network configuration. */
export const makeUpdateIdentityStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(updateIdentityStoreOperation()),
  );

/** Updates the specified user metadata and attributes in the specified identity store. */
export const makeUpdateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(identityStoreService)(updateUserOperation()),
  );

/** The makeIdentityStoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIdentityStoreClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(identityStoreService);
  const bindOperationPages = aws.bindOperationPages(identityStoreService);
  const listGroupMembershipsOperationDefinition =
    listGroupMembershipsOperation();
  const listGroupMembershipsForMemberOperationDefinition =
    listGroupMembershipsForMemberOperation();
  const listGroupsOperationDefinition = listGroupsOperation();
  const listIdentityStoresOperationDefinition = listIdentityStoresOperation();
  const listUsersOperationDefinition = listUsersOperation();
  return {
    /** Creates a group within the specified identity store. */
    createGroup: bindOperation(createGroupOperation()),
    /** Creates a relationship between a member and a group. The following identifiers must be specified: GroupId, IdentityStoreId, and MemberId. */
    createGroupMembership: bindOperation(createGroupMembershipOperation()),
    /** Creates a user within the specified identity store. */
    createUser: bindOperation(createUserOperation()),
    /** Delete a group within an identity store given GroupId. Success means AWS accepted the request. */
    deleteGroup: bindOperation(deleteGroupOperation()),
    /** Delete a membership within a group given MembershipId. Success means AWS accepted the request. */
    deleteGroupMembership: bindOperation(deleteGroupMembershipOperation()),
    /** Deletes a user within an identity store given UserId. Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation()),
    /** Retrieves the group metadata and attributes from GroupId in an identity store. */
    describeGroup: bindOperation(describeGroupOperation()),
    /** Retrieves membership metadata and attributes from MembershipId in an identity store. */
    describeGroupMembership: bindOperation(describeGroupMembershipOperation()),
    /** Retrieves details about the specified identity store, including its Amazon Resource Name (ARN) and network configuration. */
    describeIdentityStore: bindOperation(describeIdentityStoreOperation()),
    /** Retrieves the user metadata and attributes from the UserId in an identity store. */
    describeUser: bindOperation(describeUserOperation()),
    /** Retrieves GroupId in an identity store. */
    getGroupId: bindOperation(getGroupIdOperation()),
    /** Retrieves the MembershipId in an identity store. */
    getGroupMembershipId: bindOperation(getGroupMembershipIdOperation()),
    /** Retrieves the UserId in an identity store. */
    getUserId: bindOperation(getUserIdOperation()),
    /** Checks the user's membership in all requested groups and returns if the member exists in all queried groups. */
    isMemberInGroups: bindOperation(isMemberInGroupsOperation()),
    /** For the specified group in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. This call returns one page. Use listGroupMembershipsPages to read subsequent pages. */
    listGroupMemberships: bindOperation(
      listGroupMembershipsOperationDefinition,
    ),
    /** For the specified member in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. This call returns one page. Use listGroupMembershipsForMemberPages to read subsequent pages. */
    listGroupMembershipsForMember: bindOperation(
      listGroupMembershipsForMemberOperationDefinition,
    ),
    /** Lists all groups in the identity store. Returns a paginated list of complete Group objects. Filtering for a Group by the DisplayName attribute is deprecated. Instead, use the GetGroupId API action. This call returns one page. Use listGroupsPages to read subsequent pages. */
    listGroups: bindOperation(listGroupsOperationDefinition),
    /** Lists the identity stores that you have access to. This operation returns only the identity store ID and Amazon Resource Name (ARN) of each identity store. To obtain additional information about an identity store, call DescribeIdentityStore. This call returns one page. Use listIdentityStoresPages to read subsequent pages. */
    listIdentityStores: bindOperation(listIdentityStoresOperationDefinition),
    /** Lists all users in the identity store. Returns a paginated list of complete User objects. Filtering for a User by the UserName attribute is deprecated. Instead, use the GetUserId API action. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperationDefinition),
    /** Updates the specified group metadata and attributes in the specified identity store. */
    updateGroup: bindOperation(updateGroupOperation()),
    /** Updates the configuration of the specified identity store, including its network configuration. */
    updateIdentityStore: bindOperation(updateIdentityStoreOperation()),
    /** Updates the specified user metadata and attributes in the specified identity store. */
    updateUser: bindOperation(updateUserOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupMembershipsPages: bindOperationPages(
      listGroupMembershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupMembershipsForMemberPages: bindOperationPages(
      listGroupMembershipsForMemberOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentityStoresPages: bindOperationPages(
      listIdentityStoresOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperationDefinition),
  };
});
