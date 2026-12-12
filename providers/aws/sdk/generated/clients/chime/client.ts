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
  AssociatePhoneNumberWithUserRequest as Schemas_AssociatePhoneNumberWithUserRequest,
  AssociateSigninDelegateGroupsWithAccountRequest as Schemas_AssociateSigninDelegateGroupsWithAccountRequest,
  BadRequestException as Schemas_BadRequestException,
  BatchCreateRoomMembershipRequest as Schemas_BatchCreateRoomMembershipRequest,
  BatchCreateRoomMembershipResponseContent as Schemas_BatchCreateRoomMembershipResponseContent,
  BatchDeletePhoneNumberRequest as Schemas_BatchDeletePhoneNumberRequest,
  BatchDeletePhoneNumberResponseContent as Schemas_BatchDeletePhoneNumberResponseContent,
  BatchSuspendUserRequest as Schemas_BatchSuspendUserRequest,
  BatchSuspendUserResponseContent as Schemas_BatchSuspendUserResponseContent,
  BatchUnsuspendUserRequest as Schemas_BatchUnsuspendUserRequest,
  BatchUnsuspendUserResponseContent as Schemas_BatchUnsuspendUserResponseContent,
  BatchUpdatePhoneNumberRequest as Schemas_BatchUpdatePhoneNumberRequest,
  BatchUpdatePhoneNumberResponseContent as Schemas_BatchUpdatePhoneNumberResponseContent,
  BatchUpdateUserRequest as Schemas_BatchUpdateUserRequest,
  BatchUpdateUserResponseContent as Schemas_BatchUpdateUserResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAccountRequest as Schemas_CreateAccountRequest,
  CreateAccountResponseContent as Schemas_CreateAccountResponseContent,
  CreateBotRequest as Schemas_CreateBotRequest,
  CreateBotResponseContent as Schemas_CreateBotResponseContent,
  CreateMeetingDialOutRequest as Schemas_CreateMeetingDialOutRequest,
  CreateMeetingDialOutResponseContent as Schemas_CreateMeetingDialOutResponseContent,
  CreatePhoneNumberOrderRequest as Schemas_CreatePhoneNumberOrderRequest,
  CreatePhoneNumberOrderResponseContent as Schemas_CreatePhoneNumberOrderResponseContent,
  CreateRoomMembershipRequest as Schemas_CreateRoomMembershipRequest,
  CreateRoomMembershipResponseContent as Schemas_CreateRoomMembershipResponseContent,
  CreateRoomRequest as Schemas_CreateRoomRequest,
  CreateRoomResponseContent as Schemas_CreateRoomResponseContent,
  CreateUserRequest as Schemas_CreateUserRequest,
  CreateUserResponseContent as Schemas_CreateUserResponseContent,
  DeleteAccountRequest as Schemas_DeleteAccountRequest,
  DeleteEventsConfigurationRequest as Schemas_DeleteEventsConfigurationRequest,
  DeletePhoneNumberRequest as Schemas_DeletePhoneNumberRequest,
  DeleteRoomMembershipRequest as Schemas_DeleteRoomMembershipRequest,
  DeleteRoomRequest as Schemas_DeleteRoomRequest,
  DisassociatePhoneNumberFromUserRequest as Schemas_DisassociatePhoneNumberFromUserRequest,
  DisassociateSigninDelegateGroupsFromAccountRequest as Schemas_DisassociateSigninDelegateGroupsFromAccountRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetAccountRequest as Schemas_GetAccountRequest,
  GetAccountResponseContent as Schemas_GetAccountResponseContent,
  GetAccountSettingsRequest as Schemas_GetAccountSettingsRequest,
  GetAccountSettingsResponseContent as Schemas_GetAccountSettingsResponseContent,
  GetBotRequest as Schemas_GetBotRequest,
  GetBotResponseContent as Schemas_GetBotResponseContent,
  GetEventsConfigurationRequest as Schemas_GetEventsConfigurationRequest,
  GetEventsConfigurationResponseContent as Schemas_GetEventsConfigurationResponseContent,
  GetGlobalSettingsResponseContent as Schemas_GetGlobalSettingsResponseContent,
  GetPhoneNumberOrderRequest as Schemas_GetPhoneNumberOrderRequest,
  GetPhoneNumberOrderResponseContent as Schemas_GetPhoneNumberOrderResponseContent,
  GetPhoneNumberRequest as Schemas_GetPhoneNumberRequest,
  GetPhoneNumberResponseContent as Schemas_GetPhoneNumberResponseContent,
  GetPhoneNumberSettingsResponseContent as Schemas_GetPhoneNumberSettingsResponseContent,
  GetRetentionSettingsRequest as Schemas_GetRetentionSettingsRequest,
  GetRetentionSettingsResponseContent as Schemas_GetRetentionSettingsResponseContent,
  GetRoomRequest as Schemas_GetRoomRequest,
  GetRoomResponseContent as Schemas_GetRoomResponseContent,
  GetUserRequest as Schemas_GetUserRequest,
  GetUserResponseContent as Schemas_GetUserResponseContent,
  GetUserSettingsRequest as Schemas_GetUserSettingsRequest,
  GetUserSettingsResponseContent as Schemas_GetUserSettingsResponseContent,
  InviteUsersRequest as Schemas_InviteUsersRequest,
  InviteUsersResponseContent as Schemas_InviteUsersResponseContent,
  ListAccountsRequest as Schemas_ListAccountsRequest,
  ListAccountsResponseContent as Schemas_ListAccountsResponseContent,
  ListBotsRequest as Schemas_ListBotsRequest,
  ListBotsResponseContent as Schemas_ListBotsResponseContent,
  ListPhoneNumberOrdersRequest as Schemas_ListPhoneNumberOrdersRequest,
  ListPhoneNumberOrdersResponseContent as Schemas_ListPhoneNumberOrdersResponseContent,
  ListPhoneNumbersRequest as Schemas_ListPhoneNumbersRequest,
  ListPhoneNumbersResponseContent as Schemas_ListPhoneNumbersResponseContent,
  ListRoomMembershipsRequest as Schemas_ListRoomMembershipsRequest,
  ListRoomMembershipsResponseContent as Schemas_ListRoomMembershipsResponseContent,
  ListRoomsRequest as Schemas_ListRoomsRequest,
  ListRoomsResponseContent as Schemas_ListRoomsResponseContent,
  ListSupportedPhoneNumberCountriesRequest as Schemas_ListSupportedPhoneNumberCountriesRequest,
  ListSupportedPhoneNumberCountriesResponseContent as Schemas_ListSupportedPhoneNumberCountriesResponseContent,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponseContent as Schemas_ListUsersResponseContent,
  LogoutUserRequest as Schemas_LogoutUserRequest,
  NotFoundException as Schemas_NotFoundException,
  PutEventsConfigurationRequest as Schemas_PutEventsConfigurationRequest,
  PutEventsConfigurationResponseContent as Schemas_PutEventsConfigurationResponseContent,
  PutRetentionSettingsRequest as Schemas_PutRetentionSettingsRequest,
  PutRetentionSettingsResponseContent as Schemas_PutRetentionSettingsResponseContent,
  RedactConversationMessageRequest as Schemas_RedactConversationMessageRequest,
  RedactRoomMessageRequest as Schemas_RedactRoomMessageRequest,
  RegenerateSecurityTokenRequest as Schemas_RegenerateSecurityTokenRequest,
  RegenerateSecurityTokenResponseContent as Schemas_RegenerateSecurityTokenResponseContent,
  ResetPersonalPINRequest as Schemas_ResetPersonalPINRequest,
  ResetPersonalPINResponseContent as Schemas_ResetPersonalPINResponseContent,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  RestorePhoneNumberRequest as Schemas_RestorePhoneNumberRequest,
  RestorePhoneNumberResponseContent as Schemas_RestorePhoneNumberResponseContent,
  SearchAvailablePhoneNumbersRequest as Schemas_SearchAvailablePhoneNumbersRequest,
  SearchAvailablePhoneNumbersResponseContent as Schemas_SearchAvailablePhoneNumbersResponseContent,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  ThrottledClientException as Schemas_ThrottledClientException,
  UnauthorizedClientException as Schemas_UnauthorizedClientException,
  Unit as Schemas_Unit,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UpdateAccountRequest as Schemas_UpdateAccountRequest,
  UpdateAccountResponseContent as Schemas_UpdateAccountResponseContent,
  UpdateAccountSettingsRequest as Schemas_UpdateAccountSettingsRequest,
  UpdateBotRequest as Schemas_UpdateBotRequest,
  UpdateBotResponseContent as Schemas_UpdateBotResponseContent,
  UpdateGlobalSettingsRequest as Schemas_UpdateGlobalSettingsRequest,
  UpdatePhoneNumberRequest as Schemas_UpdatePhoneNumberRequest,
  UpdatePhoneNumberResponseContent as Schemas_UpdatePhoneNumberResponseContent,
  UpdatePhoneNumberSettingsRequest as Schemas_UpdatePhoneNumberSettingsRequest,
  UpdateRoomMembershipRequest as Schemas_UpdateRoomMembershipRequest,
  UpdateRoomMembershipResponseContent as Schemas_UpdateRoomMembershipResponseContent,
  UpdateRoomRequest as Schemas_UpdateRoomRequest,
  UpdateRoomResponseContent as Schemas_UpdateRoomResponseContent,
  UpdateUserRequest as Schemas_UpdateUserRequest,
  UpdateUserResponseContent as Schemas_UpdateUserResponseContent,
  UpdateUserSettingsRequest as Schemas_UpdateUserSettingsRequest,
} from "./schemas.js";

export const chimeService: AwsServiceDefinition = {
  service: "com.amazonaws.chime#UCBuzzConsoleService",
  version: "2018-05-01",
  protocol: "restJson1",
  signingName: "chime",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://chime.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "aws-us-gov"],
        url: "https://chime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://chime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://chime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://chime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://chime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chime-fips.{region}.api.amazonwebservices.eu",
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

const chimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const chimeErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const chimeErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const chimeErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const chimeErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const chimeErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chimeErrorThrottledClientException = {
  name: "ThrottledClientException",
  retryable: null,
  schema: Schemas_ThrottledClientException,
};

const chimeErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: Schemas_UnauthorizedClientException,
};

const chimeErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const chimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const chimeErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const associatePhoneNumberWithUserOperation = () =>
  ({
    name: "AssociatePhoneNumberWithUser",
    method: "POST",
    path: "/accounts/:AccountId/users/:UserId?operation=associate-phone-number",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociatePhoneNumberWithUserRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
      payload: Schemas_AssociatePhoneNumberWithUserRequest.mapFields(
        FxStruct_pick(["E164PhoneNumber"]),
      ),
    },
    input: Schemas_AssociatePhoneNumberWithUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeErrorAccessDeniedException,
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const associateSigninDelegateGroupsWithAccountOperation = () =>
  ({
    name: "AssociateSigninDelegateGroupsWithAccount",
    method: "POST",
    path: "/accounts/:AccountId?operation=associate-signin-delegate-groups",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateSigninDelegateGroupsWithAccountRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload:
        Schemas_AssociateSigninDelegateGroupsWithAccountRequest.mapFields(
          FxStruct_pick(["SigninDelegateGroups"]),
        ),
    },
    input: Schemas_AssociateSigninDelegateGroupsWithAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const batchCreateRoomMembershipOperation = () =>
  ({
    name: "BatchCreateRoomMembership",
    method: "POST",
    path: "/accounts/:AccountId/rooms/:RoomId/memberships?operation=batch-create",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_BatchCreateRoomMembershipRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId"]),
      ),
      payload: Schemas_BatchCreateRoomMembershipRequest.mapFields(
        FxStruct_pick(["MembershipItemList"]),
      ),
    },
    input: Schemas_BatchCreateRoomMembershipRequest,
    output: Schemas_BatchCreateRoomMembershipResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const batchDeletePhoneNumberOperation = () =>
  ({
    name: "BatchDeletePhoneNumber",
    method: "POST",
    path: "/phone-numbers?operation=batch-delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchDeletePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberIds"]),
      ),
    },
    input: Schemas_BatchDeletePhoneNumberRequest,
    output: Schemas_BatchDeletePhoneNumberResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const batchSuspendUserOperation = () =>
  ({
    name: "BatchSuspendUser",
    method: "POST",
    path: "/accounts/:AccountId/users?operation=suspend",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchSuspendUserRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_BatchSuspendUserRequest.mapFields(
        FxStruct_pick(["UserIdList"]),
      ),
    },
    input: Schemas_BatchSuspendUserRequest,
    output: Schemas_BatchSuspendUserResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const batchUnsuspendUserOperation = () =>
  ({
    name: "BatchUnsuspendUser",
    method: "POST",
    path: "/accounts/:AccountId/users?operation=unsuspend",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUnsuspendUserRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_BatchUnsuspendUserRequest.mapFields(
        FxStruct_pick(["UserIdList"]),
      ),
    },
    input: Schemas_BatchUnsuspendUserRequest,
    output: Schemas_BatchUnsuspendUserResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const batchUpdatePhoneNumberOperation = () =>
  ({
    name: "BatchUpdatePhoneNumber",
    method: "POST",
    path: "/phone-numbers?operation=batch-update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdatePhoneNumberRequest.mapFields(
        FxStruct_pick(["UpdatePhoneNumberRequestItems"]),
      ),
    },
    input: Schemas_BatchUpdatePhoneNumberRequest,
    output: Schemas_BatchUpdatePhoneNumberResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const batchUpdateUserOperation = () =>
  ({
    name: "BatchUpdateUser",
    method: "POST",
    path: "/accounts/:AccountId/users",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateUserRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_BatchUpdateUserRequest.mapFields(
        FxStruct_pick(["UpdateUserRequestItems"]),
      ),
    },
    input: Schemas_BatchUpdateUserRequest,
    output: Schemas_BatchUpdateUserResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createAccountOperation = () =>
  ({
    name: "CreateAccount",
    method: "POST",
    path: "/accounts",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAccountRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_CreateAccountRequest,
    output: Schemas_CreateAccountResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createBotOperation = () =>
  ({
    name: "CreateBot",
    method: "POST",
    path: "/accounts/:AccountId/bots",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateBotRequest.mapFields(FxStruct_pick(["AccountId"])),
      payload: Schemas_CreateBotRequest.mapFields(
        FxStruct_pick(["DisplayName", "Domain"]),
      ),
    },
    input: Schemas_CreateBotRequest,
    output: Schemas_CreateBotResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createMeetingDialOutOperation = () =>
  ({
    name: "CreateMeetingDialOut",
    method: "POST",
    path: "/meetings/:MeetingId/dial-outs",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateMeetingDialOutRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
      payload: Schemas_CreateMeetingDialOutRequest.mapFields(
        FxStruct_pick(["FromPhoneNumber", "JoinToken", "ToPhoneNumber"]),
      ),
    },
    input: Schemas_CreateMeetingDialOutRequest,
    output: Schemas_CreateMeetingDialOutResponseContent,
    errors: [
      chimeErrorAccessDeniedException,
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createPhoneNumberOrderOperation = () =>
  ({
    name: "CreatePhoneNumberOrder",
    method: "POST",
    path: "/phone-number-orders",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreatePhoneNumberOrderRequest.mapFields(
        FxStruct_pick(["E164PhoneNumbers", "ProductType"]),
      ),
    },
    input: Schemas_CreatePhoneNumberOrderRequest,
    output: Schemas_CreatePhoneNumberOrderResponseContent,
    errors: [
      chimeErrorAccessDeniedException,
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createRoomOperation = () =>
  ({
    name: "CreateRoom",
    method: "POST",
    path: "/accounts/:AccountId/rooms",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRoomRequest.mapFields(FxStruct_pick(["AccountId"])),
      payload: Schemas_CreateRoomRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Name"]),
      ),
    },
    input: Schemas_CreateRoomRequest,
    output: Schemas_CreateRoomResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createRoomMembershipOperation = () =>
  ({
    name: "CreateRoomMembership",
    method: "POST",
    path: "/accounts/:AccountId/rooms/:RoomId/memberships",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRoomMembershipRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId"]),
      ),
      payload: Schemas_CreateRoomMembershipRequest.mapFields(
        FxStruct_pick(["Role", "MemberId"]),
      ),
    },
    input: Schemas_CreateRoomMembershipRequest,
    output: Schemas_CreateRoomMembershipResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorConflictException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/accounts/:AccountId/users?operation=create",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateUserRequest.mapFields(FxStruct_pick(["AccountId"])),
      payload: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick(["Email", "Username", "UserType"]),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: Schemas_CreateUserResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorConflictException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteAccountOperation = () =>
  ({
    name: "DeleteAccount",
    method: "DELETE",
    path: "/accounts/:AccountId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAccountRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
    },
    input: Schemas_DeleteAccountRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
      chimeErrorUnprocessableEntityException,
    ],
  }) as const;

const deleteEventsConfigurationOperation = () =>
  ({
    name: "DeleteEventsConfiguration",
    method: "DELETE",
    path: "/accounts/:AccountId/bots/:BotId/events-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEventsConfigurationRequest.mapFields(
        FxStruct_pick(["AccountId", "BotId"]),
      ),
    },
    input: Schemas_DeleteEventsConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const deletePhoneNumberOperation = () =>
  ({
    name: "DeletePhoneNumber",
    method: "DELETE",
    path: "/phone-numbers/:PhoneNumberId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeletePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
    },
    input: Schemas_DeletePhoneNumberRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteRoomOperation = () =>
  ({
    name: "DeleteRoom",
    method: "DELETE",
    path: "/accounts/:AccountId/rooms/:RoomId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRoomRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId"]),
      ),
    },
    input: Schemas_DeleteRoomRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteRoomMembershipOperation = () =>
  ({
    name: "DeleteRoomMembership",
    method: "DELETE",
    path: "/accounts/:AccountId/rooms/:RoomId/memberships/:MemberId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRoomMembershipRequest.mapFields(
        FxStruct_pick(["MemberId", "AccountId", "RoomId"]),
      ),
    },
    input: Schemas_DeleteRoomMembershipRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const disassociatePhoneNumberFromUserOperation = () =>
  ({
    name: "DisassociatePhoneNumberFromUser",
    method: "POST",
    path: "/accounts/:AccountId/users/:UserId?operation=disassociate-phone-number",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociatePhoneNumberFromUserRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
    },
    input: Schemas_DisassociatePhoneNumberFromUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const disassociateSigninDelegateGroupsFromAccountOperation = () =>
  ({
    name: "DisassociateSigninDelegateGroupsFromAccount",
    method: "POST",
    path: "/accounts/:AccountId?operation=disassociate-signin-delegate-groups",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DisassociateSigninDelegateGroupsFromAccountRequest.mapFields(
          FxStruct_pick(["AccountId"]),
        ),
      payload:
        Schemas_DisassociateSigninDelegateGroupsFromAccountRequest.mapFields(
          FxStruct_pick(["GroupNames"]),
        ),
    },
    input: Schemas_DisassociateSigninDelegateGroupsFromAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getAccountOperation = () =>
  ({
    name: "GetAccount",
    method: "GET",
    path: "/accounts/:AccountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccountRequest.mapFields(FxStruct_pick(["AccountId"])),
    },
    input: Schemas_GetAccountRequest,
    output: Schemas_GetAccountResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "GET",
    path: "/accounts/:AccountId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccountSettingsRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
    },
    input: Schemas_GetAccountSettingsRequest,
    output: Schemas_GetAccountSettingsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getBotOperation = () =>
  ({
    name: "GetBot",
    method: "GET",
    path: "/accounts/:AccountId/bots/:BotId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotRequest.mapFields(
        FxStruct_pick(["AccountId", "BotId"]),
      ),
    },
    input: Schemas_GetBotRequest,
    output: Schemas_GetBotResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getEventsConfigurationOperation = () =>
  ({
    name: "GetEventsConfiguration",
    method: "GET",
    path: "/accounts/:AccountId/bots/:BotId/events-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventsConfigurationRequest.mapFields(
        FxStruct_pick(["AccountId", "BotId"]),
      ),
    },
    input: Schemas_GetEventsConfigurationRequest,
    output: Schemas_GetEventsConfigurationResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getGlobalSettingsOperation = () =>
  ({
    name: "GetGlobalSettings",
    method: "GET",
    path: "/settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetGlobalSettingsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getPhoneNumberOperation = () =>
  ({
    name: "GetPhoneNumber",
    method: "GET",
    path: "/phone-numbers/:PhoneNumberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
    },
    input: Schemas_GetPhoneNumberRequest,
    output: Schemas_GetPhoneNumberResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getPhoneNumberOrderOperation = () =>
  ({
    name: "GetPhoneNumberOrder",
    method: "GET",
    path: "/phone-number-orders/:PhoneNumberOrderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPhoneNumberOrderRequest.mapFields(
        FxStruct_pick(["PhoneNumberOrderId"]),
      ),
    },
    input: Schemas_GetPhoneNumberOrderRequest,
    output: Schemas_GetPhoneNumberOrderResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getPhoneNumberSettingsOperation = () =>
  ({
    name: "GetPhoneNumberSettings",
    method: "GET",
    path: "/settings/phone-number",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetPhoneNumberSettingsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getRetentionSettingsOperation = () =>
  ({
    name: "GetRetentionSettings",
    method: "GET",
    path: "/accounts/:AccountId/retention-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRetentionSettingsRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
    },
    input: Schemas_GetRetentionSettingsRequest,
    output: Schemas_GetRetentionSettingsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getRoomOperation = () =>
  ({
    name: "GetRoom",
    method: "GET",
    path: "/accounts/:AccountId/rooms/:RoomId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRoomRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId"]),
      ),
    },
    input: Schemas_GetRoomRequest,
    output: Schemas_GetRoomResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getUserOperation = () =>
  ({
    name: "GetUser",
    method: "GET",
    path: "/accounts/:AccountId/users/:UserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
    },
    input: Schemas_GetUserRequest,
    output: Schemas_GetUserResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const getUserSettingsOperation = () =>
  ({
    name: "GetUserSettings",
    method: "GET",
    path: "/accounts/:AccountId/users/:UserId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserSettingsRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
    },
    input: Schemas_GetUserSettingsRequest,
    output: Schemas_GetUserSettingsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const inviteUsersOperation = () =>
  ({
    name: "InviteUsers",
    method: "POST",
    path: "/accounts/:AccountId/users?operation=add",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_InviteUsersRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_InviteUsersRequest.mapFields(
        FxStruct_pick(["UserEmailList", "UserType"]),
      ),
    },
    input: Schemas_InviteUsersRequest,
    output: Schemas_InviteUsersResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listAccountsOperation = () =>
  ({
    name: "ListAccounts",
    method: "GET",
    path: "/accounts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccountsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "UserEmail", "Name"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          UserEmail: "user-email",
          Name: "name",
        }),
      ),
    },
    input: Schemas_ListAccountsRequest,
    output: Schemas_ListAccountsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listBotsOperation = () =>
  ({
    name: "ListBots",
    method: "GET",
    path: "/accounts/:AccountId/bots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotsRequest.mapFields(FxStruct_pick(["AccountId"])),
      query: Schemas_ListBotsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListBotsRequest,
    output: Schemas_ListBotsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listPhoneNumberOrdersOperation = () =>
  ({
    name: "ListPhoneNumberOrders",
    method: "GET",
    path: "/phone-number-orders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPhoneNumberOrdersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListPhoneNumberOrdersRequest,
    output: Schemas_ListPhoneNumberOrdersResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listPhoneNumbersOperation = () =>
  ({
    name: "ListPhoneNumbers",
    method: "GET",
    path: "/phone-numbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPhoneNumbersRequest.mapFields(
        FxStruct_pick([
          "Status",
          "NextToken",
          "MaxResults",
          "ProductType",
          "FilterName",
          "FilterValue",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "next-token",
          MaxResults: "max-results",
          ProductType: "product-type",
          FilterName: "filter-name",
          FilterValue: "filter-value",
        }),
      ),
    },
    input: Schemas_ListPhoneNumbersRequest,
    output: Schemas_ListPhoneNumbersResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listRoomMembershipsOperation = () =>
  ({
    name: "ListRoomMemberships",
    method: "GET",
    path: "/accounts/:AccountId/rooms/:RoomId/memberships",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRoomMembershipsRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId"]),
      ),
      query: Schemas_ListRoomMembershipsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRoomMembershipsRequest,
    output: Schemas_ListRoomMembershipsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listRoomsOperation = () =>
  ({
    name: "ListRooms",
    method: "GET",
    path: "/accounts/:AccountId/rooms",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRoomsRequest.mapFields(FxStruct_pick(["AccountId"])),
      query: Schemas_ListRoomsRequest.mapFields(
        FxStruct_pick(["MemberId", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          MemberId: "member-id",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRoomsRequest,
    output: Schemas_ListRoomsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listSupportedPhoneNumberCountriesOperation = () =>
  ({
    name: "ListSupportedPhoneNumberCountries",
    method: "GET",
    path: "/phone-number-countries",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSupportedPhoneNumberCountriesRequest.mapFields(
        FxStruct_pick(["ProductType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ProductType: "product-type",
        }),
      ),
    },
    input: Schemas_ListSupportedPhoneNumberCountriesRequest,
    output: Schemas_ListSupportedPhoneNumberCountriesResponseContent,
    errors: [
      chimeErrorAccessDeniedException,
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "GET",
    path: "/accounts/:AccountId/users",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListUsersRequest.mapFields(FxStruct_pick(["AccountId"])),
      query: Schemas_ListUsersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "UserEmail", "UserType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          UserEmail: "user-email",
          UserType: "user-type",
        }),
      ),
    },
    input: Schemas_ListUsersRequest,
    output: Schemas_ListUsersResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const logoutUserOperation = () =>
  ({
    name: "LogoutUser",
    method: "POST",
    path: "/accounts/:AccountId/users/:UserId?operation=logout",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_LogoutUserRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
    },
    input: Schemas_LogoutUserRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const putEventsConfigurationOperation = () =>
  ({
    name: "PutEventsConfiguration",
    method: "PUT",
    path: "/accounts/:AccountId/bots/:BotId/events-configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PutEventsConfigurationRequest.mapFields(
        FxStruct_pick(["AccountId", "BotId"]),
      ),
      payload: Schemas_PutEventsConfigurationRequest.mapFields(
        FxStruct_pick(["OutboundEventsHTTPSEndpoint", "LambdaFunctionArn"]),
      ),
    },
    input: Schemas_PutEventsConfigurationRequest,
    output: Schemas_PutEventsConfigurationResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const putRetentionSettingsOperation = () =>
  ({
    name: "PutRetentionSettings",
    method: "PUT",
    path: "/accounts/:AccountId/retention-settings",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_PutRetentionSettingsRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_PutRetentionSettingsRequest.mapFields(
        FxStruct_pick(["RetentionSettings"]),
      ),
    },
    input: Schemas_PutRetentionSettingsRequest,
    output: Schemas_PutRetentionSettingsResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorConflictException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const redactConversationMessageOperation = () =>
  ({
    name: "RedactConversationMessage",
    method: "POST",
    path: "/accounts/:AccountId/conversations/:ConversationId/messages/:MessageId?operation=redact",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RedactConversationMessageRequest.mapFields(
        FxStruct_pick(["ConversationId", "AccountId", "MessageId"]),
      ),
    },
    input: Schemas_RedactConversationMessageRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const redactRoomMessageOperation = () =>
  ({
    name: "RedactRoomMessage",
    method: "POST",
    path: "/accounts/:AccountId/rooms/:RoomId/messages/:MessageId?operation=redact",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RedactRoomMessageRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId", "MessageId"]),
      ),
    },
    input: Schemas_RedactRoomMessageRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const regenerateSecurityTokenOperation = () =>
  ({
    name: "RegenerateSecurityToken",
    method: "POST",
    path: "/accounts/:AccountId/bots/:BotId?operation=regenerate-security-token",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegenerateSecurityTokenRequest.mapFields(
        FxStruct_pick(["AccountId", "BotId"]),
      ),
    },
    input: Schemas_RegenerateSecurityTokenRequest,
    output: Schemas_RegenerateSecurityTokenResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const resetPersonalPINOperation = () =>
  ({
    name: "ResetPersonalPIN",
    method: "POST",
    path: "/accounts/:AccountId/users/:UserId?operation=reset-personal-pin",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResetPersonalPINRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
    },
    input: Schemas_ResetPersonalPINRequest,
    output: Schemas_ResetPersonalPINResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const restorePhoneNumberOperation = () =>
  ({
    name: "RestorePhoneNumber",
    method: "POST",
    path: "/phone-numbers/:PhoneNumberId?operation=restore",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RestorePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
    },
    input: Schemas_RestorePhoneNumberRequest,
    output: Schemas_RestorePhoneNumberResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorResourceLimitExceededException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const searchAvailablePhoneNumbersOperation = () =>
  ({
    name: "SearchAvailablePhoneNumbers",
    method: "GET",
    path: "/search?type=phone-numbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchAvailablePhoneNumbersRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "State",
          "MaxResults",
          "AreaCode",
          "Country",
          "City",
          "PhoneNumberType",
          "TollFreePrefix",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          State: "state",
          MaxResults: "max-results",
          AreaCode: "area-code",
          Country: "country",
          City: "city",
          PhoneNumberType: "phone-number-type",
          TollFreePrefix: "toll-free-prefix",
        }),
      ),
    },
    input: Schemas_SearchAvailablePhoneNumbersRequest,
    output: Schemas_SearchAvailablePhoneNumbersResponseContent,
    errors: [
      chimeErrorAccessDeniedException,
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateAccountOperation = () =>
  ({
    name: "UpdateAccount",
    method: "POST",
    path: "/accounts/:AccountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAccountRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_UpdateAccountRequest.mapFields(
        FxStruct_pick(["DefaultLicense", "Name"]),
      ),
    },
    input: Schemas_UpdateAccountRequest,
    output: Schemas_UpdateAccountResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "PUT",
    path: "/accounts/:AccountId/settings",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateAccountSettingsRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
      payload: Schemas_UpdateAccountSettingsRequest.mapFields(
        FxStruct_pick(["AccountSettings"]),
      ),
    },
    input: Schemas_UpdateAccountSettingsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorConflictException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateBotOperation = () =>
  ({
    name: "UpdateBot",
    method: "POST",
    path: "/accounts/:AccountId/bots/:BotId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBotRequest.mapFields(
        FxStruct_pick(["AccountId", "BotId"]),
      ),
      payload: Schemas_UpdateBotRequest.mapFields(FxStruct_pick(["Disabled"])),
    },
    input: Schemas_UpdateBotRequest,
    output: Schemas_UpdateBotResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateGlobalSettingsOperation = () =>
  ({
    name: "UpdateGlobalSettings",
    method: "PUT",
    path: "/settings",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateGlobalSettingsRequest.mapFields(
        FxStruct_pick(["BusinessCalling", "VoiceConnector"]),
      ),
    },
    input: Schemas_UpdateGlobalSettingsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updatePhoneNumberOperation = () =>
  ({
    name: "UpdatePhoneNumber",
    method: "POST",
    path: "/phone-numbers/:PhoneNumberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
      payload: Schemas_UpdatePhoneNumberRequest.mapFields(
        FxStruct_pick(["ProductType", "CallingName"]),
      ),
    },
    input: Schemas_UpdatePhoneNumberRequest,
    output: Schemas_UpdatePhoneNumberResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorConflictException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updatePhoneNumberSettingsOperation = () =>
  ({
    name: "UpdatePhoneNumberSettings",
    method: "PUT",
    path: "/settings/phone-number",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdatePhoneNumberSettingsRequest.mapFields(
        FxStruct_pick(["CallingName"]),
      ),
    },
    input: Schemas_UpdatePhoneNumberSettingsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateRoomOperation = () =>
  ({
    name: "UpdateRoom",
    method: "POST",
    path: "/accounts/:AccountId/rooms/:RoomId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRoomRequest.mapFields(
        FxStruct_pick(["AccountId", "RoomId"]),
      ),
      payload: Schemas_UpdateRoomRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_UpdateRoomRequest,
    output: Schemas_UpdateRoomResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateRoomMembershipOperation = () =>
  ({
    name: "UpdateRoomMembership",
    method: "POST",
    path: "/accounts/:AccountId/rooms/:RoomId/memberships/:MemberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRoomMembershipRequest.mapFields(
        FxStruct_pick(["MemberId", "AccountId", "RoomId"]),
      ),
      payload: Schemas_UpdateRoomMembershipRequest.mapFields(
        FxStruct_pick(["Role"]),
      ),
    },
    input: Schemas_UpdateRoomMembershipRequest,
    output: Schemas_UpdateRoomMembershipResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "POST",
    path: "/accounts/:AccountId/users/:UserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
      payload: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["UserType", "AlexaForBusinessMetadata", "LicenseType"]),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: Schemas_UpdateUserResponseContent,
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

const updateUserSettingsOperation = () =>
  ({
    name: "UpdateUserSettings",
    method: "PUT",
    path: "/accounts/:AccountId/users/:UserId/settings",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateUserSettingsRequest.mapFields(
        FxStruct_pick(["AccountId", "UserId"]),
      ),
      payload: Schemas_UpdateUserSettingsRequest.mapFields(
        FxStruct_pick(["UserSettings"]),
      ),
    },
    input: Schemas_UpdateUserSettingsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeErrorBadRequestException,
      chimeErrorForbiddenException,
      chimeErrorNotFoundException,
      chimeErrorServiceFailureException,
      chimeErrorServiceUnavailableException,
      chimeErrorThrottledClientException,
      chimeErrorUnauthorizedClientException,
    ],
  }) as const;

/** Associates a phone number with the specified Amazon Chime user. Success means AWS accepted the request. */
export const makeAssociatePhoneNumberWithUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(associatePhoneNumberWithUserOperation()),
  );

/** Associates the specified sign-in delegate groups with the specified Amazon Chime account. Success means AWS accepted the request. */
export const makeAssociateSigninDelegateGroupsWithAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(
      associateSigninDelegateGroupsWithAccountOperation(),
    ),
  );

/** Adds up to 50 members to a chat room in an Amazon Chime Enterprise account. Members can be users or bots. The member role designates whether the member is a chat room administrator or a general chat room member. */
export const makeBatchCreateRoomMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(batchCreateRoomMembershipOperation()),
  );

/** Moves phone numbers into the Deletion queue. Phone numbers must be disassociated from any users or Amazon Chime Voice Connectors before they can be deleted. */
export const makeBatchDeletePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(batchDeletePhoneNumberOperation()),
  );

/** Suspends up to 50 users from a Team or EnterpriseLWA Amazon Chime account. For more information about different account types, see Managing Your Amazon Chime Accounts in the Amazon Chime Administration Guide. */
export const makeBatchSuspendUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(batchSuspendUserOperation()),
  );

/** Removes the suspension from up to 50 previously suspended users for the specified Amazon Chime EnterpriseLWA account. Only users on EnterpriseLWA accounts can be unsuspended using this action. For more information about different account types, see Managing Your Amazon Chime Accounts in the account types, in the Amazon Chime Administration Guide. */
export const makeBatchUnsuspendUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(batchUnsuspendUserOperation()),
  );

/** Updates phone number product types or calling names. You can update one attribute at a time for each UpdatePhoneNumberRequestItem. For example, you can update the product type or the calling name. */
export const makeBatchUpdatePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(batchUpdatePhoneNumberOperation()),
  );

/** Updates user details within the UpdateUserRequestItem object for up to 20 users for the specified Amazon Chime account. Currently, only LicenseType updates are supported for this action. */
export const makeBatchUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(batchUpdateUserOperation()),
  );

/** Creates an Amazon Chime account under the administrator's AWS account. Only Team account types are currently supported for this action. For more information about different account types, see Managing Your Amazon Chime Accounts in the Amazon Chime Administration Guide. */
export const makeCreateAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createAccountOperation()),
  );

/** Creates a bot for an Amazon Chime Enterprise account. */
export const makeCreateBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createBotOperation()),
  );

/** Uses the join token and call metadata in a meeting request (From number, To number, and so forth) to initiate an outbound call to a public switched telephone network (PSTN) and join them into a Chime meeting. Also ensures that the From number belongs to the customer. */
export const makeCreateMeetingDialOut = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createMeetingDialOutOperation()),
  );

/** Creates an order for phone numbers to be provisioned. For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type. */
export const makeCreatePhoneNumberOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createPhoneNumberOrderOperation()),
  );

/** Creates a chat room for the specified Amazon Chime Enterprise account. */
export const makeCreateRoom = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createRoomOperation()),
  );

/** Adds a member to a chat room in an Amazon Chime Enterprise account. A member can be either a user or a bot. The member role designates whether the member is a chat room administrator or a general chat room member. */
export const makeCreateRoomMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createRoomMembershipOperation()),
  );

/** Creates a user under the specified Amazon Chime account. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(createUserOperation()),
  );

/** Deletes the specified Amazon Chime account. You must suspend all users before deleting Team account. You can use the BatchSuspendUser action to dodo. Success means AWS accepted the request. */
export const makeDeleteAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(deleteAccountOperation()),
  );

/** Deletes the events configuration that allows a bot to receive outgoing events. Success means AWS accepted the request. */
export const makeDeleteEventsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(deleteEventsConfigurationOperation()),
  );

/** Moves the specified phone number into the Deletion queue. A phone number must be disassociated from any users or Amazon Chime Voice Connectors before it can be deleted. Success means AWS accepted the request. */
export const makeDeletePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(deletePhoneNumberOperation()),
  );

/** Deletes a chat room in an Amazon Chime Enterprise account. Success means AWS accepted the request. */
export const makeDeleteRoom = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(deleteRoomOperation()),
  );

/** Removes a member from a chat room in an Amazon Chime Enterprise account. Success means AWS accepted the request. */
export const makeDeleteRoomMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(deleteRoomMembershipOperation()),
  );

/** Disassociates the primary provisioned phone number from the specified Amazon Chime user. Success means AWS accepted the request. */
export const makeDisassociatePhoneNumberFromUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(disassociatePhoneNumberFromUserOperation()),
  );

/** Disassociates the specified sign-in delegate groups from the specified Amazon Chime account. Success means AWS accepted the request. */
export const makeDisassociateSigninDelegateGroupsFromAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(
      disassociateSigninDelegateGroupsFromAccountOperation(),
    ),
  );

/** Retrieves details for the specified Amazon Chime account, such as account type and supported licenses. */
export const makeGetAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getAccountOperation()),
  );

/** Retrieves account settings for the specified Amazon Chime account ID, such as remote control and dialout settings. For more information about these settings, see Use the Policies Page in the Amazon Chime Administration Guide. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getAccountSettingsOperation()),
  );

/** Retrieves details for the specified bot, such as bot email address, bot type, status, and display name. */
export const makeGetBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getBotOperation()),
  );

/** Gets details for an events configuration that allows a bot to receive outgoing events, such as an HTTPS endpoint or Lambda function ARN. */
export const makeGetEventsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getEventsConfigurationOperation()),
  );

/** Retrieves global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings. */
export const makeGetGlobalSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getGlobalSettingsOperation()),
  );

/** Retrieves details for the specified phone number ID, such as associations, capabilities, and product type. */
export const makeGetPhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getPhoneNumberOperation()),
  );

/** Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status. */
export const makeGetPhoneNumberOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getPhoneNumberOrderOperation()),
  );

/** Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name. */
export const makeGetPhoneNumberSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getPhoneNumberSettingsOperation()),
  );

/** Gets the retention settings for the specified Amazon Chime Enterprise account. For more information about retention settings, see Managing Chat Retention Policies in the Amazon Chime Administration Guide. */
export const makeGetRetentionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getRetentionSettingsOperation()),
  );

/** Retrieves room details, such as the room name, for a room in an Amazon Chime Enterprise account. */
export const makeGetRoom = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getRoomOperation()),
  );

/** Retrieves details for the specified user ID, such as primary email address, license type,and personal meeting PIN. */
export const makeGetUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getUserOperation()),
  );

/** Retrieves settings for the specified user ID, such as any associated phone number settings. */
export const makeGetUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(getUserSettingsOperation()),
  );

/** Sends email to a maximum of 50 users, inviting them to the specified Amazon Chime Team account. Only Team account types are currently supported for this action. */
export const makeInviteUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(inviteUsersOperation()),
  );

/** Lists the Amazon Chime accounts under the administrator's AWS account. You can filter accounts by account name prefix. To find out which Amazon Chime account a user belongs to, you can filter by the user's email address, which returns one account result. This call returns one page. Use listAccountsPages to read subsequent pages. */
export const makeListAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listAccountsOperation()),
  );

/** Lists the bots associated with the administrator's Amazon Chime Enterprise account ID. This call returns one page. Use listBotsPages to read subsequent pages. */
export const makeListBots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listBotsOperation()),
  );

/** Lists the phone number orders for the administrator's Amazon Chime account. This call returns one page. Use listPhoneNumberOrdersPages to read subsequent pages. */
export const makeListPhoneNumberOrders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listPhoneNumberOrdersOperation()),
  );

/** Lists the phone numbers for the specified Amazon Chime account, Amazon Chime user, Amazon Chime Voice Connector, or Amazon Chime Voice Connector group. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
export const makeListPhoneNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listPhoneNumbersOperation()),
  );

/** Lists the membership details for the specified room in an Amazon Chime Enterprise account, such as the members' IDs, email addresses, and names. This call returns one page. Use listRoomMembershipsPages to read subsequent pages. */
export const makeListRoomMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listRoomMembershipsOperation()),
  );

/** Lists the room details for the specified Amazon Chime Enterprise account. Optionally, filter the results by a member ID (user ID or bot ID) to see a list of rooms that the member belongs to. This call returns one page. Use listRoomsPages to read subsequent pages. */
export const makeListRooms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listRoomsOperation()),
  );

/** Lists supported phone number countries. */
export const makeListSupportedPhoneNumberCountries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(
      listSupportedPhoneNumberCountriesOperation(),
    ),
  );

/** Lists the users that belong to the specified Amazon Chime account. You can specify an email address to list only the user that the email address belongs to. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(listUsersOperation()),
  );

/** Logs out the specified user from all of the devices they are currently logged into. Success means AWS accepted the request. */
export const makeLogoutUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(logoutUserOperation()),
  );

/** Creates an events configuration that allows a bot to receive outgoing events sent by Amazon Chime. Choose either an HTTPS endpoint or a Lambda function ARN. For more information, see Bot. */
export const makePutEventsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(putEventsConfigurationOperation()),
  );

/** Puts retention settings for the specified Amazon Chime Enterprise account. We recommend using AWS CloudTrail to monitor usage of this API for your account. For more information, see Logging Amazon Chime API Calls with AWS CloudTrail in the Amazon Chime Administration Guide. */
export const makePutRetentionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(putRetentionSettingsOperation()),
  );

/** Redacts the specified message from the specified Amazon Chime conversation. Success means AWS accepted the request. */
export const makeRedactConversationMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(redactConversationMessageOperation()),
  );

/** Redacts the specified message from the specified Amazon Chime channel. Success means AWS accepted the request. */
export const makeRedactRoomMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(redactRoomMessageOperation()),
  );

/** Regenerates the security token for a bot. */
export const makeRegenerateSecurityToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(regenerateSecurityTokenOperation()),
  );

/** Resets the personal meeting PIN for the specified user on an Amazon Chime account. Returns the User object with the updated personal meeting PIN. */
export const makeResetPersonalPIN = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(resetPersonalPINOperation()),
  );

/** Moves a phone number from the Deletion queue back into the phone number Inventory. */
export const makeRestorePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(restorePhoneNumberOperation()),
  );

/** Searches for phone numbers that can be ordered. For US numbers, provide at least one of the following search filters: AreaCode, City, State, or TollFreePrefix. If you provide City, you must also provide State. Numbers outside the US only support the PhoneNumberType filter, which you must use. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
export const makeSearchAvailablePhoneNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(searchAvailablePhoneNumbersOperation()),
  );

/** Updates account details for the specified Amazon Chime account. Currently, only account name and default license updates are supported for this action. */
export const makeUpdateAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateAccountOperation()),
  );

/** Updates the settings for the specified Amazon Chime account. You can update settings for remote control of shared screens, or for the dial-out option. For more information about these settings, see Use the Policies Page in the Amazon Chime Administration Guide. Success means AWS accepted the request. */
export const makeUpdateAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateAccountSettingsOperation()),
  );

/** Updates the status of the specified bot, such as starting or stopping the bot from running in your Amazon Chime Enterprise account. */
export const makeUpdateBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateBotOperation()),
  );

/** Updates global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings. Success means AWS accepted the request. */
export const makeUpdateGlobalSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateGlobalSettingsOperation()),
  );

/** Updates phone number details, such as product type or calling name, for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type or the calling name in one action. */
export const makeUpdatePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updatePhoneNumberOperation()),
  );

/** Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update. Success means AWS accepted the request. */
export const makeUpdatePhoneNumberSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updatePhoneNumberSettingsOperation()),
  );

/** Updates room details, such as the room name, for a room in an Amazon Chime Enterprise account. */
export const makeUpdateRoom = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateRoomOperation()),
  );

/** Updates room membership details, such as the member role, for a room in an Amazon Chime Enterprise account. The member role designates whether the member is a chat room administrator or a general chat room member. The member role can be updated only for user IDs. */
export const makeUpdateRoomMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateRoomMembershipOperation()),
  );

/** Updates user details for a specified user ID. Currently, only LicenseType updates are supported for this action. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateUserOperation()),
  );

/** Updates the settings for the specified user, such as phone number settings. Success means AWS accepted the request. */
export const makeUpdateUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeService)(updateUserSettingsOperation()),
  );

/** The makeChimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chimeService);
    const bindOperationPages = aws.bindOperationPages(chimeService);
    const listAccountsOperationDefinition = listAccountsOperation();
    const listBotsOperationDefinition = listBotsOperation();
    const listPhoneNumberOrdersOperationDefinition =
      listPhoneNumberOrdersOperation();
    const listPhoneNumbersOperationDefinition = listPhoneNumbersOperation();
    const listRoomMembershipsOperationDefinition =
      listRoomMembershipsOperation();
    const listRoomsOperationDefinition = listRoomsOperation();
    const listUsersOperationDefinition = listUsersOperation();
    const searchAvailablePhoneNumbersOperationDefinition =
      searchAvailablePhoneNumbersOperation();
    return {
      /** Associates a phone number with the specified Amazon Chime user. Success means AWS accepted the request. */
      associatePhoneNumberWithUser: bindOperation(
        associatePhoneNumberWithUserOperation(),
      ),
      /** Associates the specified sign-in delegate groups with the specified Amazon Chime account. Success means AWS accepted the request. */
      associateSigninDelegateGroupsWithAccount: bindOperation(
        associateSigninDelegateGroupsWithAccountOperation(),
      ),
      /** Adds up to 50 members to a chat room in an Amazon Chime Enterprise account. Members can be users or bots. The member role designates whether the member is a chat room administrator or a general chat room member. */
      batchCreateRoomMembership: bindOperation(
        batchCreateRoomMembershipOperation(),
      ),
      /** Moves phone numbers into the Deletion queue. Phone numbers must be disassociated from any users or Amazon Chime Voice Connectors before they can be deleted. */
      batchDeletePhoneNumber: bindOperation(batchDeletePhoneNumberOperation()),
      /** Suspends up to 50 users from a Team or EnterpriseLWA Amazon Chime account. For more information about different account types, see Managing Your Amazon Chime Accounts in the Amazon Chime Administration Guide. */
      batchSuspendUser: bindOperation(batchSuspendUserOperation()),
      /** Removes the suspension from up to 50 previously suspended users for the specified Amazon Chime EnterpriseLWA account. Only users on EnterpriseLWA accounts can be unsuspended using this action. For more information about different account types, see Managing Your Amazon Chime Accounts in the account types, in the Amazon Chime Administration Guide. */
      batchUnsuspendUser: bindOperation(batchUnsuspendUserOperation()),
      /** Updates phone number product types or calling names. You can update one attribute at a time for each UpdatePhoneNumberRequestItem. For example, you can update the product type or the calling name. */
      batchUpdatePhoneNumber: bindOperation(batchUpdatePhoneNumberOperation()),
      /** Updates user details within the UpdateUserRequestItem object for up to 20 users for the specified Amazon Chime account. Currently, only LicenseType updates are supported for this action. */
      batchUpdateUser: bindOperation(batchUpdateUserOperation()),
      /** Creates an Amazon Chime account under the administrator's AWS account. Only Team account types are currently supported for this action. For more information about different account types, see Managing Your Amazon Chime Accounts in the Amazon Chime Administration Guide. */
      createAccount: bindOperation(createAccountOperation()),
      /** Creates a bot for an Amazon Chime Enterprise account. */
      createBot: bindOperation(createBotOperation()),
      /** Uses the join token and call metadata in a meeting request (From number, To number, and so forth) to initiate an outbound call to a public switched telephone network (PSTN) and join them into a Chime meeting. Also ensures that the From number belongs to the customer. */
      createMeetingDialOut: bindOperation(createMeetingDialOutOperation()),
      /** Creates an order for phone numbers to be provisioned. For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type. */
      createPhoneNumberOrder: bindOperation(createPhoneNumberOrderOperation()),
      /** Creates a chat room for the specified Amazon Chime Enterprise account. */
      createRoom: bindOperation(createRoomOperation()),
      /** Adds a member to a chat room in an Amazon Chime Enterprise account. A member can be either a user or a bot. The member role designates whether the member is a chat room administrator or a general chat room member. */
      createRoomMembership: bindOperation(createRoomMembershipOperation()),
      /** Creates a user under the specified Amazon Chime account. */
      createUser: bindOperation(createUserOperation()),
      /** Deletes the specified Amazon Chime account. You must suspend all users before deleting Team account. You can use the BatchSuspendUser action to dodo. Success means AWS accepted the request. */
      deleteAccount: bindOperation(deleteAccountOperation()),
      /** Deletes the events configuration that allows a bot to receive outgoing events. Success means AWS accepted the request. */
      deleteEventsConfiguration: bindOperation(
        deleteEventsConfigurationOperation(),
      ),
      /** Moves the specified phone number into the Deletion queue. A phone number must be disassociated from any users or Amazon Chime Voice Connectors before it can be deleted. Success means AWS accepted the request. */
      deletePhoneNumber: bindOperation(deletePhoneNumberOperation()),
      /** Deletes a chat room in an Amazon Chime Enterprise account. Success means AWS accepted the request. */
      deleteRoom: bindOperation(deleteRoomOperation()),
      /** Removes a member from a chat room in an Amazon Chime Enterprise account. Success means AWS accepted the request. */
      deleteRoomMembership: bindOperation(deleteRoomMembershipOperation()),
      /** Disassociates the primary provisioned phone number from the specified Amazon Chime user. Success means AWS accepted the request. */
      disassociatePhoneNumberFromUser: bindOperation(
        disassociatePhoneNumberFromUserOperation(),
      ),
      /** Disassociates the specified sign-in delegate groups from the specified Amazon Chime account. Success means AWS accepted the request. */
      disassociateSigninDelegateGroupsFromAccount: bindOperation(
        disassociateSigninDelegateGroupsFromAccountOperation(),
      ),
      /** Retrieves details for the specified Amazon Chime account, such as account type and supported licenses. */
      getAccount: bindOperation(getAccountOperation()),
      /** Retrieves account settings for the specified Amazon Chime account ID, such as remote control and dialout settings. For more information about these settings, see Use the Policies Page in the Amazon Chime Administration Guide. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Retrieves details for the specified bot, such as bot email address, bot type, status, and display name. */
      getBot: bindOperation(getBotOperation()),
      /** Gets details for an events configuration that allows a bot to receive outgoing events, such as an HTTPS endpoint or Lambda function ARN. */
      getEventsConfiguration: bindOperation(getEventsConfigurationOperation()),
      /** Retrieves global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings. */
      getGlobalSettings: bindOperation(getGlobalSettingsOperation()),
      /** Retrieves details for the specified phone number ID, such as associations, capabilities, and product type. */
      getPhoneNumber: bindOperation(getPhoneNumberOperation()),
      /** Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status. */
      getPhoneNumberOrder: bindOperation(getPhoneNumberOrderOperation()),
      /** Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name. */
      getPhoneNumberSettings: bindOperation(getPhoneNumberSettingsOperation()),
      /** Gets the retention settings for the specified Amazon Chime Enterprise account. For more information about retention settings, see Managing Chat Retention Policies in the Amazon Chime Administration Guide. */
      getRetentionSettings: bindOperation(getRetentionSettingsOperation()),
      /** Retrieves room details, such as the room name, for a room in an Amazon Chime Enterprise account. */
      getRoom: bindOperation(getRoomOperation()),
      /** Retrieves details for the specified user ID, such as primary email address, license type,and personal meeting PIN. */
      getUser: bindOperation(getUserOperation()),
      /** Retrieves settings for the specified user ID, such as any associated phone number settings. */
      getUserSettings: bindOperation(getUserSettingsOperation()),
      /** Sends email to a maximum of 50 users, inviting them to the specified Amazon Chime Team account. Only Team account types are currently supported for this action. */
      inviteUsers: bindOperation(inviteUsersOperation()),
      /** Lists the Amazon Chime accounts under the administrator's AWS account. You can filter accounts by account name prefix. To find out which Amazon Chime account a user belongs to, you can filter by the user's email address, which returns one account result. This call returns one page. Use listAccountsPages to read subsequent pages. */
      listAccounts: bindOperation(listAccountsOperationDefinition),
      /** Lists the bots associated with the administrator's Amazon Chime Enterprise account ID. This call returns one page. Use listBotsPages to read subsequent pages. */
      listBots: bindOperation(listBotsOperationDefinition),
      /** Lists the phone number orders for the administrator's Amazon Chime account. This call returns one page. Use listPhoneNumberOrdersPages to read subsequent pages. */
      listPhoneNumberOrders: bindOperation(
        listPhoneNumberOrdersOperationDefinition,
      ),
      /** Lists the phone numbers for the specified Amazon Chime account, Amazon Chime user, Amazon Chime Voice Connector, or Amazon Chime Voice Connector group. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
      listPhoneNumbers: bindOperation(listPhoneNumbersOperationDefinition),
      /** Lists the membership details for the specified room in an Amazon Chime Enterprise account, such as the members' IDs, email addresses, and names. This call returns one page. Use listRoomMembershipsPages to read subsequent pages. */
      listRoomMemberships: bindOperation(
        listRoomMembershipsOperationDefinition,
      ),
      /** Lists the room details for the specified Amazon Chime Enterprise account. Optionally, filter the results by a member ID (user ID or bot ID) to see a list of rooms that the member belongs to. This call returns one page. Use listRoomsPages to read subsequent pages. */
      listRooms: bindOperation(listRoomsOperationDefinition),
      /** Lists supported phone number countries. */
      listSupportedPhoneNumberCountries: bindOperation(
        listSupportedPhoneNumberCountriesOperation(),
      ),
      /** Lists the users that belong to the specified Amazon Chime account. You can specify an email address to list only the user that the email address belongs to. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** Logs out the specified user from all of the devices they are currently logged into. Success means AWS accepted the request. */
      logoutUser: bindOperation(logoutUserOperation()),
      /** Creates an events configuration that allows a bot to receive outgoing events sent by Amazon Chime. Choose either an HTTPS endpoint or a Lambda function ARN. For more information, see Bot. */
      putEventsConfiguration: bindOperation(putEventsConfigurationOperation()),
      /** Puts retention settings for the specified Amazon Chime Enterprise account. We recommend using AWS CloudTrail to monitor usage of this API for your account. For more information, see Logging Amazon Chime API Calls with AWS CloudTrail in the Amazon Chime Administration Guide. */
      putRetentionSettings: bindOperation(putRetentionSettingsOperation()),
      /** Redacts the specified message from the specified Amazon Chime conversation. Success means AWS accepted the request. */
      redactConversationMessage: bindOperation(
        redactConversationMessageOperation(),
      ),
      /** Redacts the specified message from the specified Amazon Chime channel. Success means AWS accepted the request. */
      redactRoomMessage: bindOperation(redactRoomMessageOperation()),
      /** Regenerates the security token for a bot. */
      regenerateSecurityToken: bindOperation(
        regenerateSecurityTokenOperation(),
      ),
      /** Resets the personal meeting PIN for the specified user on an Amazon Chime account. Returns the User object with the updated personal meeting PIN. */
      resetPersonalPIN: bindOperation(resetPersonalPINOperation()),
      /** Moves a phone number from the Deletion queue back into the phone number Inventory. */
      restorePhoneNumber: bindOperation(restorePhoneNumberOperation()),
      /** Searches for phone numbers that can be ordered. For US numbers, provide at least one of the following search filters: AreaCode, City, State, or TollFreePrefix. If you provide City, you must also provide State. Numbers outside the US only support the PhoneNumberType filter, which you must use. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
      searchAvailablePhoneNumbers: bindOperation(
        searchAvailablePhoneNumbersOperationDefinition,
      ),
      /** Updates account details for the specified Amazon Chime account. Currently, only account name and default license updates are supported for this action. */
      updateAccount: bindOperation(updateAccountOperation()),
      /** Updates the settings for the specified Amazon Chime account. You can update settings for remote control of shared screens, or for the dial-out option. For more information about these settings, see Use the Policies Page in the Amazon Chime Administration Guide. Success means AWS accepted the request. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Updates the status of the specified bot, such as starting or stopping the bot from running in your Amazon Chime Enterprise account. */
      updateBot: bindOperation(updateBotOperation()),
      /** Updates global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings. Success means AWS accepted the request. */
      updateGlobalSettings: bindOperation(updateGlobalSettingsOperation()),
      /** Updates phone number details, such as product type or calling name, for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type or the calling name in one action. */
      updatePhoneNumber: bindOperation(updatePhoneNumberOperation()),
      /** Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update. Success means AWS accepted the request. */
      updatePhoneNumberSettings: bindOperation(
        updatePhoneNumberSettingsOperation(),
      ),
      /** Updates room details, such as the room name, for a room in an Amazon Chime Enterprise account. */
      updateRoom: bindOperation(updateRoomOperation()),
      /** Updates room membership details, such as the member role, for a room in an Amazon Chime Enterprise account. The member role designates whether the member is a chat room administrator or a general chat room member. The member role can be updated only for user IDs. */
      updateRoomMembership: bindOperation(updateRoomMembershipOperation()),
      /** Updates user details for a specified user ID. Currently, only LicenseType updates are supported for this action. */
      updateUser: bindOperation(updateUserOperation()),
      /** Updates the settings for the specified user, such as phone number settings. Success means AWS accepted the request. */
      updateUserSettings: bindOperation(updateUserSettingsOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountsPages: bindOperationPages(listAccountsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotsPages: bindOperationPages(listBotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPhoneNumberOrdersPages: bindOperationPages(
        listPhoneNumberOrdersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPhoneNumbersPages: bindOperationPages(
        listPhoneNumbersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoomMembershipsPages: bindOperationPages(
        listRoomMembershipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoomsPages: bindOperationPages(listRoomsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchAvailablePhoneNumbersPages: bindOperationPages(
        searchAvailablePhoneNumbersOperationDefinition,
      ),
    };
  },
);
