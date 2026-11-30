import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const identityStoreErrors = {
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 402,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: {
      throttling: true,
    },
    schema: ThrottlingException,
  },
  InternalServerException: {
    name: "InternalServerException",
    fault: "server",
    httpStatus: 500,
    retryable: {},
    schema: InternalServerException,
  },
};

const createGroupOperation = {
  name: "CreateGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.CreateGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateGroupRequest,
  output: CreateGroupResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.ServiceQuotaExceededException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const createGroupMembershipOperation = {
  name: "CreateGroupMembership",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.CreateGroupMembership",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGroupMembershipRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateGroupMembershipRequest,
  output: CreateGroupMembershipResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.ServiceQuotaExceededException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const createUserOperation = {
  name: "CreateUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.CreateUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateUserRequest,
  output: CreateUserResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.ServiceQuotaExceededException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const deleteGroupOperation = {
  name: "DeleteGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DeleteGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const deleteGroupMembershipOperation = {
  name: "DeleteGroupMembership",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DeleteGroupMembership",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteGroupMembershipRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteGroupMembershipRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const deleteUserOperation = {
  name: "DeleteUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DeleteUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const describeGroupOperation = {
  name: "DescribeGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DescribeGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeGroupRequest,
  output: DescribeGroupResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const describeGroupMembershipOperation = {
  name: "DescribeGroupMembership",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DescribeGroupMembership",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGroupMembershipRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeGroupMembershipRequest,
  output: DescribeGroupMembershipResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const describeIdentityStoreOperation = {
  name: "DescribeIdentityStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DescribeIdentityStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIdentityStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIdentityStoreRequest,
  output: DescribeIdentityStoreResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const describeUserOperation = {
  name: "DescribeUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.DescribeUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeUserRequest,
  output: DescribeUserResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const getGroupIdOperation = {
  name: "GetGroupId",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.GetGroupId",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetGroupIdRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetGroupIdRequest,
  output: GetGroupIdResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const getGroupMembershipIdOperation = {
  name: "GetGroupMembershipId",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.GetGroupMembershipId",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetGroupMembershipIdRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetGroupMembershipIdRequest,
  output: GetGroupMembershipIdResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const getUserIdOperation = {
  name: "GetUserId",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.GetUserId",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetUserIdRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetUserIdRequest,
  output: GetUserIdResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const isMemberInGroupsOperation = {
  name: "IsMemberInGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.IsMemberInGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: IsMemberInGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: IsMemberInGroupsRequest,
  output: IsMemberInGroupsResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const listGroupMembershipsOperation = {
  name: "ListGroupMemberships",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.ListGroupMemberships",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    items: "GroupMemberships",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListGroupMembershipsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGroupMembershipsRequest,
  output: ListGroupMembershipsResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const listGroupMembershipsForMemberOperation = {
  name: "ListGroupMembershipsForMember",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.ListGroupMembershipsForMember",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    items: "GroupMemberships",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListGroupMembershipsForMemberRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGroupMembershipsForMemberRequest,
  output: ListGroupMembershipsForMemberResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const listGroupsOperation = {
  name: "ListGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.ListGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    items: "Groups",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGroupsRequest,
  output: ListGroupsResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const listIdentityStoresOperation = {
  name: "ListIdentityStores",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.ListIdentityStores",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    items: "IdentityStores",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListIdentityStoresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIdentityStoresRequest,
  output: ListIdentityStoresResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const listUsersOperation = {
  name: "ListUsers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.ListUsers",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    items: "Users",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListUsersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUsersRequest,
  output: ListUsersResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const updateGroupOperation = {
  name: "UpdateGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.UpdateGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateGroupRequest,
  output: UpdateGroupResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.ServiceQuotaExceededException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const updateIdentityStoreOperation = {
  name: "UpdateIdentityStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.UpdateIdentityStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateIdentityStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateIdentityStoreRequest,
  output: UpdateIdentityStoreResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

const updateUserOperation = {
  name: "UpdateUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSIdentityStore.UpdateUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateUserRequest,
  output: UpdateUserResponse,
  errors: [
    identityStoreErrors.ValidationException,
    identityStoreErrors.ServiceQuotaExceededException,
    identityStoreErrors.AccessDeniedException,
    identityStoreErrors.ResourceNotFoundException,
    identityStoreErrors.ConflictException,
    identityStoreErrors.ThrottlingException,
    identityStoreErrors.InternalServerException,
  ],
} as const;

/** The makeIdentityStoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIdentityStoreClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(identityStoreService);
  const bindOperationPages = aws.bindOperationPages(identityStoreService);
  return {
    /** Creates a group within the specified identity store. */
    createGroup: bindOperation(createGroupOperation),
    /** Creates a relationship between a member and a group. The following identifiers must be specified: GroupId, IdentityStoreId, and MemberId. */
    createGroupMembership: bindOperation(createGroupMembershipOperation),
    /** Creates a user within the specified identity store. */
    createUser: bindOperation(createUserOperation),
    /** Delete a group within an identity store given GroupId. Success means AWS accepted the request. */
    deleteGroup: bindOperation(deleteGroupOperation),
    /** Delete a membership within a group given MembershipId. Success means AWS accepted the request. */
    deleteGroupMembership: bindOperation(deleteGroupMembershipOperation),
    /** Deletes a user within an identity store given UserId. Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation),
    /** Retrieves the group metadata and attributes from GroupId in an identity store. */
    describeGroup: bindOperation(describeGroupOperation),
    /** Retrieves membership metadata and attributes from MembershipId in an identity store. */
    describeGroupMembership: bindOperation(describeGroupMembershipOperation),
    /** Retrieves details about the specified identity store, including its Amazon Resource Name (ARN) and network configuration. */
    describeIdentityStore: bindOperation(describeIdentityStoreOperation),
    /** Retrieves the user metadata and attributes from the UserId in an identity store. */
    describeUser: bindOperation(describeUserOperation),
    /** Retrieves GroupId in an identity store. */
    getGroupId: bindOperation(getGroupIdOperation),
    /** Retrieves the MembershipId in an identity store. */
    getGroupMembershipId: bindOperation(getGroupMembershipIdOperation),
    /** Retrieves the UserId in an identity store. */
    getUserId: bindOperation(getUserIdOperation),
    /** Checks the user's membership in all requested groups and returns if the member exists in all queried groups. */
    isMemberInGroups: bindOperation(isMemberInGroupsOperation),
    /** For the specified group in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. This call returns one page. Use listGroupMembershipsPages to read subsequent pages. */
    listGroupMemberships: bindOperation(listGroupMembershipsOperation),
    /** For the specified member in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. This call returns one page. Use listGroupMembershipsForMemberPages to read subsequent pages. */
    listGroupMembershipsForMember: bindOperation(
      listGroupMembershipsForMemberOperation,
    ),
    /** Lists all groups in the identity store. Returns a paginated list of complete Group objects. Filtering for a Group by the DisplayName attribute is deprecated. Instead, use the GetGroupId API action. This call returns one page. Use listGroupsPages to read subsequent pages. */
    listGroups: bindOperation(listGroupsOperation),
    /** Lists the identity stores that you have access to. This operation returns only the identity store ID and Amazon Resource Name (ARN) of each identity store. To obtain additional information about an identity store, call DescribeIdentityStore. This call returns one page. Use listIdentityStoresPages to read subsequent pages. */
    listIdentityStores: bindOperation(listIdentityStoresOperation),
    /** Lists all users in the identity store. Returns a paginated list of complete User objects. Filtering for a User by the UserName attribute is deprecated. Instead, use the GetUserId API action. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperation),
    /** Updates the specified group metadata and attributes in the specified identity store. */
    updateGroup: bindOperation(updateGroupOperation),
    /** Updates the configuration of the specified identity store, including its network configuration. */
    updateIdentityStore: bindOperation(updateIdentityStoreOperation),
    /** Updates the specified user metadata and attributes in the specified identity store. */
    updateUser: bindOperation(updateUserOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupMembershipsPages: bindOperationPages(
      listGroupMembershipsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupMembershipsForMemberPages: bindOperationPages(
      listGroupMembershipsForMemberOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsPages: bindOperationPages(listGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentityStoresPages: bindOperationPages(listIdentityStoresOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperation),
  };
});
