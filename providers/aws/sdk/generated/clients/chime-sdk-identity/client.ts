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
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateAppInstanceAdminRequest as Schemas_CreateAppInstanceAdminRequest,
  CreateAppInstanceAdminResponseContent as Schemas_CreateAppInstanceAdminResponseContent,
  CreateAppInstanceBotRequest as Schemas_CreateAppInstanceBotRequest,
  CreateAppInstanceBotResponseContent as Schemas_CreateAppInstanceBotResponseContent,
  CreateAppInstanceRequest as Schemas_CreateAppInstanceRequest,
  CreateAppInstanceResponseContent as Schemas_CreateAppInstanceResponseContent,
  CreateAppInstanceUserRequest as Schemas_CreateAppInstanceUserRequest,
  CreateAppInstanceUserResponseContent as Schemas_CreateAppInstanceUserResponseContent,
  DeleteAppInstanceAdminRequest as Schemas_DeleteAppInstanceAdminRequest,
  DeleteAppInstanceBotRequest as Schemas_DeleteAppInstanceBotRequest,
  DeleteAppInstanceRequest as Schemas_DeleteAppInstanceRequest,
  DeleteAppInstanceUserRequest as Schemas_DeleteAppInstanceUserRequest,
  DeregisterAppInstanceUserEndpointRequest as Schemas_DeregisterAppInstanceUserEndpointRequest,
  DescribeAppInstanceAdminRequest as Schemas_DescribeAppInstanceAdminRequest,
  DescribeAppInstanceAdminResponseContent as Schemas_DescribeAppInstanceAdminResponseContent,
  DescribeAppInstanceBotRequest as Schemas_DescribeAppInstanceBotRequest,
  DescribeAppInstanceBotResponseContent as Schemas_DescribeAppInstanceBotResponseContent,
  DescribeAppInstanceRequest as Schemas_DescribeAppInstanceRequest,
  DescribeAppInstanceResponseContent as Schemas_DescribeAppInstanceResponseContent,
  DescribeAppInstanceUserEndpointRequest as Schemas_DescribeAppInstanceUserEndpointRequest,
  DescribeAppInstanceUserEndpointResponseContent as Schemas_DescribeAppInstanceUserEndpointResponseContent,
  DescribeAppInstanceUserRequest as Schemas_DescribeAppInstanceUserRequest,
  DescribeAppInstanceUserResponseContent as Schemas_DescribeAppInstanceUserResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  GetAppInstanceRetentionSettingsRequest as Schemas_GetAppInstanceRetentionSettingsRequest,
  GetAppInstanceRetentionSettingsResponseContent as Schemas_GetAppInstanceRetentionSettingsResponseContent,
  ListAppInstanceAdminsRequest as Schemas_ListAppInstanceAdminsRequest,
  ListAppInstanceAdminsResponseContent as Schemas_ListAppInstanceAdminsResponseContent,
  ListAppInstanceBotsRequest as Schemas_ListAppInstanceBotsRequest,
  ListAppInstanceBotsResponseContent as Schemas_ListAppInstanceBotsResponseContent,
  ListAppInstancesRequest as Schemas_ListAppInstancesRequest,
  ListAppInstancesResponseContent as Schemas_ListAppInstancesResponseContent,
  ListAppInstanceUserEndpointsRequest as Schemas_ListAppInstanceUserEndpointsRequest,
  ListAppInstanceUserEndpointsResponseContent as Schemas_ListAppInstanceUserEndpointsResponseContent,
  ListAppInstanceUsersRequest as Schemas_ListAppInstanceUsersRequest,
  ListAppInstanceUsersResponseContent as Schemas_ListAppInstanceUsersResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutAppInstanceRetentionSettingsRequest as Schemas_PutAppInstanceRetentionSettingsRequest,
  PutAppInstanceRetentionSettingsResponseContent as Schemas_PutAppInstanceRetentionSettingsResponseContent,
  PutAppInstanceUserExpirationSettingsRequest as Schemas_PutAppInstanceUserExpirationSettingsRequest,
  PutAppInstanceUserExpirationSettingsResponseContent as Schemas_PutAppInstanceUserExpirationSettingsResponseContent,
  RegisterAppInstanceUserEndpointRequest as Schemas_RegisterAppInstanceUserEndpointRequest,
  RegisterAppInstanceUserEndpointResponseContent as Schemas_RegisterAppInstanceUserEndpointResponseContent,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottledClientException as Schemas_ThrottledClientException,
  UnauthorizedClientException as Schemas_UnauthorizedClientException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAppInstanceBotRequest as Schemas_UpdateAppInstanceBotRequest,
  UpdateAppInstanceBotResponseContent as Schemas_UpdateAppInstanceBotResponseContent,
  UpdateAppInstanceRequest as Schemas_UpdateAppInstanceRequest,
  UpdateAppInstanceResponseContent as Schemas_UpdateAppInstanceResponseContent,
  UpdateAppInstanceUserEndpointRequest as Schemas_UpdateAppInstanceUserEndpointRequest,
  UpdateAppInstanceUserEndpointResponseContent as Schemas_UpdateAppInstanceUserEndpointResponseContent,
  UpdateAppInstanceUserRequest as Schemas_UpdateAppInstanceUserRequest,
  UpdateAppInstanceUserResponseContent as Schemas_UpdateAppInstanceUserResponseContent,
} from "./schemas.js";

export const chimeSdkIdentityService: AwsServiceDefinition = {
  service: "com.amazonaws.chimesdkidentity#ChimeIdentityService",
  version: "2021-04-20",
  protocol: "restJson1",
  signingName: "chime",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identity-chime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://identity-chime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identity-chime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identity-chime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identity-chime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identity-chime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identity-chime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://identity-chime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identity-chime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identity-chime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identity-chime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identity-chime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identity-chime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://identity-chime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identity-chime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identity-chime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identity-chime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identity-chime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://identity-chime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://identity-chime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://identity-chime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://identity-chime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://identity-chime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://identity-chime-fips.{region}.api.amazonwebservices.eu",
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

const chimeSdkIdentityErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const chimeSdkIdentityErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const chimeSdkIdentityErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const chimeSdkIdentityErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const chimeSdkIdentityErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const chimeSdkIdentityErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chimeSdkIdentityErrorThrottledClientException = {
  name: "ThrottledClientException",
  retryable: null,
  schema: Schemas_ThrottledClientException,
};

const chimeSdkIdentityErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: Schemas_UnauthorizedClientException,
};

const chimeSdkIdentityErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const createAppInstanceOperation = () =>
  ({
    name: "CreateAppInstance",
    method: "POST",
    path: "/app-instances",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAppInstanceRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Metadata", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateAppInstanceRequest,
    output: Schemas_CreateAppInstanceResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const createAppInstanceAdminOperation = () =>
  ({
    name: "CreateAppInstanceAdmin",
    method: "POST",
    path: "/app-instances/:AppInstanceArn/admins",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAppInstanceAdminRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
      payload: Schemas_CreateAppInstanceAdminRequest.mapFields(
        FxStruct_pick(["AppInstanceAdminArn"]),
      ),
    },
    input: Schemas_CreateAppInstanceAdminRequest,
    output: Schemas_CreateAppInstanceAdminResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const createAppInstanceBotOperation = () =>
  ({
    name: "CreateAppInstanceBot",
    method: "POST",
    path: "/app-instance-bots",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAppInstanceBotRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Configuration",
          "Metadata",
          "AppInstanceArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateAppInstanceBotRequest,
    output: Schemas_CreateAppInstanceBotResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const createAppInstanceUserOperation = () =>
  ({
    name: "CreateAppInstanceUser",
    method: "POST",
    path: "/app-instance-users",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAppInstanceUserRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "AppInstanceUserId",
          "ExpirationSettings",
          "Metadata",
          "AppInstanceArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateAppInstanceUserRequest,
    output: Schemas_CreateAppInstanceUserResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteAppInstanceOperation = () =>
  ({
    name: "DeleteAppInstance",
    method: "DELETE",
    path: "/app-instances/:AppInstanceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAppInstanceRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
    },
    input: Schemas_DeleteAppInstanceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteAppInstanceAdminOperation = () =>
  ({
    name: "DeleteAppInstanceAdmin",
    method: "DELETE",
    path: "/app-instances/:AppInstanceArn/admins/:AppInstanceAdminArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAppInstanceAdminRequest.mapFields(
        FxStruct_pick(["AppInstanceAdminArn", "AppInstanceArn"]),
      ),
    },
    input: Schemas_DeleteAppInstanceAdminRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteAppInstanceBotOperation = () =>
  ({
    name: "DeleteAppInstanceBot",
    method: "DELETE",
    path: "/app-instance-bots/:AppInstanceBotArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAppInstanceBotRequest.mapFields(
        FxStruct_pick(["AppInstanceBotArn"]),
      ),
    },
    input: Schemas_DeleteAppInstanceBotRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteAppInstanceUserOperation = () =>
  ({
    name: "DeleteAppInstanceUser",
    method: "DELETE",
    path: "/app-instance-users/:AppInstanceUserArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAppInstanceUserRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ),
    },
    input: Schemas_DeleteAppInstanceUserRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const deregisterAppInstanceUserEndpointOperation = () =>
  ({
    name: "DeregisterAppInstanceUserEndpoint",
    method: "DELETE",
    path: "/app-instance-users/:AppInstanceUserArn/endpoints/:EndpointId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeregisterAppInstanceUserEndpointRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn", "EndpointId"]),
      ),
    },
    input: Schemas_DeregisterAppInstanceUserEndpointRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const describeAppInstanceOperation = () =>
  ({
    name: "DescribeAppInstance",
    method: "GET",
    path: "/app-instances/:AppInstanceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAppInstanceRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
    },
    input: Schemas_DescribeAppInstanceRequest,
    output: Schemas_DescribeAppInstanceResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const describeAppInstanceAdminOperation = () =>
  ({
    name: "DescribeAppInstanceAdmin",
    method: "GET",
    path: "/app-instances/:AppInstanceArn/admins/:AppInstanceAdminArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAppInstanceAdminRequest.mapFields(
        FxStruct_pick(["AppInstanceAdminArn", "AppInstanceArn"]),
      ),
    },
    input: Schemas_DescribeAppInstanceAdminRequest,
    output: Schemas_DescribeAppInstanceAdminResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const describeAppInstanceBotOperation = () =>
  ({
    name: "DescribeAppInstanceBot",
    method: "GET",
    path: "/app-instance-bots/:AppInstanceBotArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAppInstanceBotRequest.mapFields(
        FxStruct_pick(["AppInstanceBotArn"]),
      ),
    },
    input: Schemas_DescribeAppInstanceBotRequest,
    output: Schemas_DescribeAppInstanceBotResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorNotFoundException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const describeAppInstanceUserOperation = () =>
  ({
    name: "DescribeAppInstanceUser",
    method: "GET",
    path: "/app-instance-users/:AppInstanceUserArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAppInstanceUserRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ),
    },
    input: Schemas_DescribeAppInstanceUserRequest,
    output: Schemas_DescribeAppInstanceUserResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const describeAppInstanceUserEndpointOperation = () =>
  ({
    name: "DescribeAppInstanceUserEndpoint",
    method: "GET",
    path: "/app-instance-users/:AppInstanceUserArn/endpoints/:EndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAppInstanceUserEndpointRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn", "EndpointId"]),
      ),
    },
    input: Schemas_DescribeAppInstanceUserEndpointRequest,
    output: Schemas_DescribeAppInstanceUserEndpointResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const getAppInstanceRetentionSettingsOperation = () =>
  ({
    name: "GetAppInstanceRetentionSettings",
    method: "GET",
    path: "/app-instances/:AppInstanceArn/retention-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppInstanceRetentionSettingsRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
    },
    input: Schemas_GetAppInstanceRetentionSettingsRequest,
    output: Schemas_GetAppInstanceRetentionSettingsResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const listAppInstanceAdminsOperation = () =>
  ({
    name: "ListAppInstanceAdmins",
    method: "GET",
    path: "/app-instances/:AppInstanceArn/admins",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAppInstanceAdminsRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
      query: Schemas_ListAppInstanceAdminsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListAppInstanceAdminsRequest,
    output: Schemas_ListAppInstanceAdminsResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const listAppInstanceBotsOperation = () =>
  ({
    name: "ListAppInstanceBots",
    method: "GET",
    path: "/app-instance-bots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppInstanceBotsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "AppInstanceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          AppInstanceArn: "app-instance-arn",
        }),
      ),
    },
    input: Schemas_ListAppInstanceBotsRequest,
    output: Schemas_ListAppInstanceBotsResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const listAppInstanceUserEndpointsOperation = () =>
  ({
    name: "ListAppInstanceUserEndpoints",
    method: "GET",
    path: "/app-instance-users/:AppInstanceUserArn/endpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAppInstanceUserEndpointsRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ),
      query: Schemas_ListAppInstanceUserEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListAppInstanceUserEndpointsRequest,
    output: Schemas_ListAppInstanceUserEndpointsResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const listAppInstanceUsersOperation = () =>
  ({
    name: "ListAppInstanceUsers",
    method: "GET",
    path: "/app-instance-users",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppInstanceUsersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "AppInstanceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          AppInstanceArn: "app-instance-arn",
        }),
      ),
    },
    input: Schemas_ListAppInstanceUsersRequest,
    output: Schemas_ListAppInstanceUsersResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const listAppInstancesOperation = () =>
  ({
    name: "ListAppInstances",
    method: "GET",
    path: "/app-instances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppInstancesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListAppInstancesRequest,
    output: Schemas_ListAppInstancesResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const putAppInstanceRetentionSettingsOperation = () =>
  ({
    name: "PutAppInstanceRetentionSettings",
    method: "PUT",
    path: "/app-instances/:AppInstanceArn/retention-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutAppInstanceRetentionSettingsRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
      payload: Schemas_PutAppInstanceRetentionSettingsRequest.mapFields(
        FxStruct_pick(["AppInstanceRetentionSettings"]),
      ),
    },
    input: Schemas_PutAppInstanceRetentionSettingsRequest,
    output: Schemas_PutAppInstanceRetentionSettingsResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const putAppInstanceUserExpirationSettingsOperation = () =>
  ({
    name: "PutAppInstanceUserExpirationSettings",
    method: "PUT",
    path: "/app-instance-users/:AppInstanceUserArn/expiration-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutAppInstanceUserExpirationSettingsRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ),
      payload: Schemas_PutAppInstanceUserExpirationSettingsRequest.mapFields(
        FxStruct_pick(["ExpirationSettings"]),
      ),
    },
    input: Schemas_PutAppInstanceUserExpirationSettingsRequest,
    output: Schemas_PutAppInstanceUserExpirationSettingsResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const registerAppInstanceUserEndpointOperation = () =>
  ({
    name: "RegisterAppInstanceUserEndpoint",
    method: "POST",
    path: "/app-instance-users/:AppInstanceUserArn/endpoints",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_RegisterAppInstanceUserEndpointRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ),
      payload: Schemas_RegisterAppInstanceUserEndpointRequest.mapFields(
        FxStruct_pick([
          "ResourceArn",
          "ClientRequestToken",
          "Type",
          "EndpointAttributes",
          "AllowMessages",
          "Name",
        ]),
      ),
    },
    input: Schemas_RegisterAppInstanceUserEndpointRequest,
    output: Schemas_RegisterAppInstanceUserEndpointResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags?operation=tag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags?operation=untag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const updateAppInstanceOperation = () =>
  ({
    name: "UpdateAppInstance",
    method: "PUT",
    path: "/app-instances/:AppInstanceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppInstanceRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
      payload: Schemas_UpdateAppInstanceRequest.mapFields(
        FxStruct_pick(["Metadata", "Name"]),
      ),
    },
    input: Schemas_UpdateAppInstanceRequest,
    output: Schemas_UpdateAppInstanceResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const updateAppInstanceBotOperation = () =>
  ({
    name: "UpdateAppInstanceBot",
    method: "PUT",
    path: "/app-instance-bots/:AppInstanceBotArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppInstanceBotRequest.mapFields(
        FxStruct_pick(["AppInstanceBotArn"]),
      ),
      payload: Schemas_UpdateAppInstanceBotRequest.mapFields(
        FxStruct_pick(["Configuration", "Metadata", "Name"]),
      ),
    },
    input: Schemas_UpdateAppInstanceBotRequest,
    output: Schemas_UpdateAppInstanceBotResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const updateAppInstanceUserOperation = () =>
  ({
    name: "UpdateAppInstanceUser",
    method: "PUT",
    path: "/app-instance-users/:AppInstanceUserArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppInstanceUserRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ),
      payload: Schemas_UpdateAppInstanceUserRequest.mapFields(
        FxStruct_pick(["Metadata", "Name"]),
      ),
    },
    input: Schemas_UpdateAppInstanceUserRequest,
    output: Schemas_UpdateAppInstanceUserResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorResourceLimitExceededException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

const updateAppInstanceUserEndpointOperation = () =>
  ({
    name: "UpdateAppInstanceUserEndpoint",
    method: "PUT",
    path: "/app-instance-users/:AppInstanceUserArn/endpoints/:EndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppInstanceUserEndpointRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn", "EndpointId"]),
      ),
      payload: Schemas_UpdateAppInstanceUserEndpointRequest.mapFields(
        FxStruct_pick(["AllowMessages", "Name"]),
      ),
    },
    input: Schemas_UpdateAppInstanceUserEndpointRequest,
    output: Schemas_UpdateAppInstanceUserEndpointResponseContent,
    errors: [
      chimeSdkIdentityErrorBadRequestException,
      chimeSdkIdentityErrorConflictException,
      chimeSdkIdentityErrorForbiddenException,
      chimeSdkIdentityErrorServiceFailureException,
      chimeSdkIdentityErrorServiceUnavailableException,
      chimeSdkIdentityErrorThrottledClientException,
      chimeSdkIdentityErrorUnauthorizedClientException,
    ],
  }) as const;

/** Creates an Amazon Chime SDK messaging AppInstance under an AWS account. Only SDK messaging customers use this API. CreateAppInstance supports idempotency behavior as described in the AWS API Standard. */
export const makeCreateAppInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(createAppInstanceOperation()),
  );

/** Promotes an AppInstanceUser or AppInstanceBot to an AppInstanceAdmin. The promoted entity can perform the following actions. */
export const makeCreateAppInstanceAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      createAppInstanceAdminOperation(),
    ),
  );

/** Creates a bot under an Amazon Chime AppInstance. The request consists of a unique Configuration and Name for that bot. */
export const makeCreateAppInstanceBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(createAppInstanceBotOperation()),
  );

/** Creates a user under an Amazon Chime AppInstance. The request consists of a unique appInstanceUserId and Name for that user. */
export const makeCreateAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      createAppInstanceUserOperation(),
    ),
  );

/** Deletes an AppInstance and all associated data asynchronously. Success means AWS accepted the request. */
export const makeDeleteAppInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(deleteAppInstanceOperation()),
  );

/** Demotes an AppInstanceAdmin to an AppInstanceUser or AppInstanceBot. This action does not delete the user. Success means AWS accepted the request. */
export const makeDeleteAppInstanceAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      deleteAppInstanceAdminOperation(),
    ),
  );

/** Deletes an AppInstanceBot. Success means AWS accepted the request. */
export const makeDeleteAppInstanceBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(deleteAppInstanceBotOperation()),
  );

/** Deletes an AppInstanceUser. Success means AWS accepted the request. */
export const makeDeleteAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      deleteAppInstanceUserOperation(),
    ),
  );

/** Deregisters an AppInstanceUserEndpoint. Success means AWS accepted the request. */
export const makeDeregisterAppInstanceUserEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      deregisterAppInstanceUserEndpointOperation(),
    ),
  );

/** Returns the full details of an AppInstance. */
export const makeDescribeAppInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(describeAppInstanceOperation()),
  );

/** Returns the full details of an AppInstanceAdmin. */
export const makeDescribeAppInstanceAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      describeAppInstanceAdminOperation(),
    ),
  );

/** The AppInstanceBot's information. */
export const makeDescribeAppInstanceBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      describeAppInstanceBotOperation(),
    ),
  );

/** Returns the full details of an AppInstanceUser. */
export const makeDescribeAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      describeAppInstanceUserOperation(),
    ),
  );

/** Returns the full details of an AppInstanceUserEndpoint. */
export const makeDescribeAppInstanceUserEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      describeAppInstanceUserEndpointOperation(),
    ),
  );

/** Gets the retention settings for an AppInstance. */
export const makeGetAppInstanceRetentionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      getAppInstanceRetentionSettingsOperation(),
    ),
  );

/** Returns a list of the administrators in the AppInstance. This call returns one page. Use listAppInstanceAdminsPages to read subsequent pages. */
export const makeListAppInstanceAdmins = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      listAppInstanceAdminsOperation(),
    ),
  );

/** Lists all AppInstanceBots created under a single AppInstance. This call returns one page. Use listAppInstanceBotsPages to read subsequent pages. */
export const makeListAppInstanceBots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(listAppInstanceBotsOperation()),
  );

/** Lists all the AppInstanceUserEndpoints created under a single AppInstanceUser. This call returns one page. Use listAppInstanceUserEndpointsPages to read subsequent pages. */
export const makeListAppInstanceUserEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      listAppInstanceUserEndpointsOperation(),
    ),
  );

/** List all AppInstanceUsers created under a single AppInstance. This call returns one page. Use listAppInstanceUsersPages to read subsequent pages. */
export const makeListAppInstanceUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(listAppInstanceUsersOperation()),
  );

/** Lists all Amazon Chime AppInstances created under a single AWS account. This call returns one page. Use listAppInstancesPages to read subsequent pages. */
export const makeListAppInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(listAppInstancesOperation()),
  );

/** Lists the tags applied to an Amazon Chime SDK identity resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(listTagsForResourceOperation()),
  );

/** Sets the amount of time in days that a given AppInstance retains data. */
export const makePutAppInstanceRetentionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      putAppInstanceRetentionSettingsOperation(),
    ),
  );

/** Sets the number of days before the AppInstanceUser is automatically deleted. */
export const makePutAppInstanceUserExpirationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      putAppInstanceUserExpirationSettingsOperation(),
    ),
  );

/** Registers an endpoint under an Amazon Chime AppInstanceUser. The endpoint receives messages for a user. For push notifications, the endpoint is a mobile device used to receive mobile push notifications for a user. */
export const makeRegisterAppInstanceUserEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      registerAppInstanceUserEndpointOperation(),
    ),
  );

/** Applies the specified tags to the specified Amazon Chime SDK identity resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified Amazon Chime SDK identity resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(untagResourceOperation()),
  );

/** Updates AppInstance metadata. */
export const makeUpdateAppInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(updateAppInstanceOperation()),
  );

/** Updates the name and metadata of an AppInstanceBot. */
export const makeUpdateAppInstanceBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(updateAppInstanceBotOperation()),
  );

/** Updates the details of an AppInstanceUser. You can update names and metadata. */
export const makeUpdateAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      updateAppInstanceUserOperation(),
    ),
  );

/** Updates the details of an AppInstanceUserEndpoint. You can update the name and AllowMessage values. */
export const makeUpdateAppInstanceUserEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkIdentityService)(
      updateAppInstanceUserEndpointOperation(),
    ),
  );

/** The makeChimeSDKIdentityClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeSDKIdentityClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chimeSdkIdentityService);
    const bindOperationPages = aws.bindOperationPages(chimeSdkIdentityService);
    const listAppInstanceAdminsOperationDefinition =
      listAppInstanceAdminsOperation();
    const listAppInstanceBotsOperationDefinition =
      listAppInstanceBotsOperation();
    const listAppInstanceUserEndpointsOperationDefinition =
      listAppInstanceUserEndpointsOperation();
    const listAppInstanceUsersOperationDefinition =
      listAppInstanceUsersOperation();
    const listAppInstancesOperationDefinition = listAppInstancesOperation();
    return {
      /** Creates an Amazon Chime SDK messaging AppInstance under an AWS account. Only SDK messaging customers use this API. CreateAppInstance supports idempotency behavior as described in the AWS API Standard. */
      createAppInstance: bindOperation(createAppInstanceOperation()),
      /** Promotes an AppInstanceUser or AppInstanceBot to an AppInstanceAdmin. The promoted entity can perform the following actions. */
      createAppInstanceAdmin: bindOperation(createAppInstanceAdminOperation()),
      /** Creates a bot under an Amazon Chime AppInstance. The request consists of a unique Configuration and Name for that bot. */
      createAppInstanceBot: bindOperation(createAppInstanceBotOperation()),
      /** Creates a user under an Amazon Chime AppInstance. The request consists of a unique appInstanceUserId and Name for that user. */
      createAppInstanceUser: bindOperation(createAppInstanceUserOperation()),
      /** Deletes an AppInstance and all associated data asynchronously. Success means AWS accepted the request. */
      deleteAppInstance: bindOperation(deleteAppInstanceOperation()),
      /** Demotes an AppInstanceAdmin to an AppInstanceUser or AppInstanceBot. This action does not delete the user. Success means AWS accepted the request. */
      deleteAppInstanceAdmin: bindOperation(deleteAppInstanceAdminOperation()),
      /** Deletes an AppInstanceBot. Success means AWS accepted the request. */
      deleteAppInstanceBot: bindOperation(deleteAppInstanceBotOperation()),
      /** Deletes an AppInstanceUser. Success means AWS accepted the request. */
      deleteAppInstanceUser: bindOperation(deleteAppInstanceUserOperation()),
      /** Deregisters an AppInstanceUserEndpoint. Success means AWS accepted the request. */
      deregisterAppInstanceUserEndpoint: bindOperation(
        deregisterAppInstanceUserEndpointOperation(),
      ),
      /** Returns the full details of an AppInstance. */
      describeAppInstance: bindOperation(describeAppInstanceOperation()),
      /** Returns the full details of an AppInstanceAdmin. */
      describeAppInstanceAdmin: bindOperation(
        describeAppInstanceAdminOperation(),
      ),
      /** The AppInstanceBot's information. */
      describeAppInstanceBot: bindOperation(describeAppInstanceBotOperation()),
      /** Returns the full details of an AppInstanceUser. */
      describeAppInstanceUser: bindOperation(
        describeAppInstanceUserOperation(),
      ),
      /** Returns the full details of an AppInstanceUserEndpoint. */
      describeAppInstanceUserEndpoint: bindOperation(
        describeAppInstanceUserEndpointOperation(),
      ),
      /** Gets the retention settings for an AppInstance. */
      getAppInstanceRetentionSettings: bindOperation(
        getAppInstanceRetentionSettingsOperation(),
      ),
      /** Returns a list of the administrators in the AppInstance. This call returns one page. Use listAppInstanceAdminsPages to read subsequent pages. */
      listAppInstanceAdmins: bindOperation(
        listAppInstanceAdminsOperationDefinition,
      ),
      /** Lists all AppInstanceBots created under a single AppInstance. This call returns one page. Use listAppInstanceBotsPages to read subsequent pages. */
      listAppInstanceBots: bindOperation(
        listAppInstanceBotsOperationDefinition,
      ),
      /** Lists all the AppInstanceUserEndpoints created under a single AppInstanceUser. This call returns one page. Use listAppInstanceUserEndpointsPages to read subsequent pages. */
      listAppInstanceUserEndpoints: bindOperation(
        listAppInstanceUserEndpointsOperationDefinition,
      ),
      /** List all AppInstanceUsers created under a single AppInstance. This call returns one page. Use listAppInstanceUsersPages to read subsequent pages. */
      listAppInstanceUsers: bindOperation(
        listAppInstanceUsersOperationDefinition,
      ),
      /** Lists all Amazon Chime AppInstances created under a single AWS account. This call returns one page. Use listAppInstancesPages to read subsequent pages. */
      listAppInstances: bindOperation(listAppInstancesOperationDefinition),
      /** Lists the tags applied to an Amazon Chime SDK identity resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Sets the amount of time in days that a given AppInstance retains data. */
      putAppInstanceRetentionSettings: bindOperation(
        putAppInstanceRetentionSettingsOperation(),
      ),
      /** Sets the number of days before the AppInstanceUser is automatically deleted. */
      putAppInstanceUserExpirationSettings: bindOperation(
        putAppInstanceUserExpirationSettingsOperation(),
      ),
      /** Registers an endpoint under an Amazon Chime AppInstanceUser. The endpoint receives messages for a user. For push notifications, the endpoint is a mobile device used to receive mobile push notifications for a user. */
      registerAppInstanceUserEndpoint: bindOperation(
        registerAppInstanceUserEndpointOperation(),
      ),
      /** Applies the specified tags to the specified Amazon Chime SDK identity resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified Amazon Chime SDK identity resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates AppInstance metadata. */
      updateAppInstance: bindOperation(updateAppInstanceOperation()),
      /** Updates the name and metadata of an AppInstanceBot. */
      updateAppInstanceBot: bindOperation(updateAppInstanceBotOperation()),
      /** Updates the details of an AppInstanceUser. You can update names and metadata. */
      updateAppInstanceUser: bindOperation(updateAppInstanceUserOperation()),
      /** Updates the details of an AppInstanceUserEndpoint. You can update the name and AllowMessage values. */
      updateAppInstanceUserEndpoint: bindOperation(
        updateAppInstanceUserEndpointOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppInstanceAdminsPages: bindOperationPages(
        listAppInstanceAdminsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppInstanceBotsPages: bindOperationPages(
        listAppInstanceBotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppInstanceUserEndpointsPages: bindOperationPages(
        listAppInstanceUserEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppInstanceUsersPages: bindOperationPages(
        listAppInstanceUsersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppInstancesPages: bindOperationPages(
        listAppInstancesOperationDefinition,
      ),
    };
  },
);
