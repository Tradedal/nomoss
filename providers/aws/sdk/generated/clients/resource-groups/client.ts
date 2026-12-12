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
  CancelTagSyncTaskInput as Schemas_CancelTagSyncTaskInput,
  CreateGroupInput as Schemas_CreateGroupInput,
  CreateGroupResponseContent as Schemas_CreateGroupResponseContent,
  DeleteGroupInput as Schemas_DeleteGroupInput,
  DeleteGroupResponseContent as Schemas_DeleteGroupResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  GetAccountSettingsResponseContent as Schemas_GetAccountSettingsResponseContent,
  GetGroupConfigurationInput as Schemas_GetGroupConfigurationInput,
  GetGroupConfigurationResponseContent as Schemas_GetGroupConfigurationResponseContent,
  GetGroupInput as Schemas_GetGroupInput,
  GetGroupQueryInput as Schemas_GetGroupQueryInput,
  GetGroupQueryResponseContent as Schemas_GetGroupQueryResponseContent,
  GetGroupResponseContent as Schemas_GetGroupResponseContent,
  GetTagSyncTaskInput as Schemas_GetTagSyncTaskInput,
  GetTagSyncTaskResponseContent as Schemas_GetTagSyncTaskResponseContent,
  GetTagsInput as Schemas_GetTagsInput,
  GetTagsResponseContent as Schemas_GetTagsResponseContent,
  GroupResourcesInput as Schemas_GroupResourcesInput,
  GroupResourcesResponseContent as Schemas_GroupResourcesResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListGroupingStatusesInput as Schemas_ListGroupingStatusesInput,
  ListGroupingStatusesResponseContent as Schemas_ListGroupingStatusesResponseContent,
  ListGroupResourcesInput as Schemas_ListGroupResourcesInput,
  ListGroupResourcesResponseContent as Schemas_ListGroupResourcesResponseContent,
  ListGroupsInput as Schemas_ListGroupsInput,
  ListGroupsResponseContent as Schemas_ListGroupsResponseContent,
  ListTagSyncTasksInput as Schemas_ListTagSyncTasksInput,
  ListTagSyncTasksResponseContent as Schemas_ListTagSyncTasksResponseContent,
  MethodNotAllowedException as Schemas_MethodNotAllowedException,
  NotFoundException as Schemas_NotFoundException,
  PutGroupConfigurationInput as Schemas_PutGroupConfigurationInput,
  SearchResourcesInput as Schemas_SearchResourcesInput,
  SearchResourcesResponseContent as Schemas_SearchResourcesResponseContent,
  StartTagSyncTaskInput as Schemas_StartTagSyncTaskInput,
  StartTagSyncTaskResponseContent as Schemas_StartTagSyncTaskResponseContent,
  TagInput as Schemas_TagInput,
  TagResponseContent as Schemas_TagResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UngroupResourcesInput as Schemas_UngroupResourcesInput,
  UngroupResourcesResponseContent as Schemas_UngroupResourcesResponseContent,
  Unit as Schemas_Unit,
  UntagInput as Schemas_UntagInput,
  UntagResponseContent as Schemas_UntagResponseContent,
  UpdateAccountSettingsInput as Schemas_UpdateAccountSettingsInput,
  UpdateAccountSettingsResponseContent as Schemas_UpdateAccountSettingsResponseContent,
  UpdateGroupInput as Schemas_UpdateGroupInput,
  UpdateGroupQueryInput as Schemas_UpdateGroupQueryInput,
  UpdateGroupQueryResponseContent as Schemas_UpdateGroupQueryResponseContent,
  UpdateGroupResponseContent as Schemas_UpdateGroupResponseContent,
} from "./schemas.js";

export const resourceGroupsService: AwsServiceDefinition = {
  service: "com.amazonaws.resourcegroups#Ardi",
  version: "2017-11-27",
  protocol: "restJson1",
  signingName: "resource-groups",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-groups.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-groups.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-groups.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-groups.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-groups.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-groups.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://resource-groups-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://resource-groups.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-groups-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-groups-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-groups-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-groups-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-groups-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-groups.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-groups.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-groups.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-groups.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-groups.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-groups.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-groups-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-groups-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-groups-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-groups-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-groups-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-groups-fips.{region}.api.amazonwebservices.eu",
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

const resourceGroupsErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const resourceGroupsErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const resourceGroupsErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const resourceGroupsErrorMethodNotAllowedException = {
  name: "MethodNotAllowedException",
  retryable: null,
  schema: Schemas_MethodNotAllowedException,
};

const resourceGroupsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const resourceGroupsErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const resourceGroupsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const cancelTagSyncTaskOperation = () =>
  ({
    name: "CancelTagSyncTask",
    method: "POST",
    path: "/cancel-tag-sync-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelTagSyncTaskInput.mapFields(
        FxStruct_pick(["TaskArn"]),
      ),
    },
    input: Schemas_CancelTagSyncTaskInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
      resourceGroupsErrorUnauthorizedException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/groups",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateGroupInput.mapFields(
        FxStruct_pick([
          "Owner",
          "Description",
          "Configuration",
          "ResourceQuery",
          "DisplayName",
          "Tags",
          "Name",
          "Criticality",
        ]),
      ),
    },
    input: Schemas_CreateGroupInput,
    output: Schemas_CreateGroupResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "POST",
    path: "/delete-group",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteGroupInput.mapFields(
        FxStruct_pick(["GroupName", "Group"]),
      ),
    },
    input: Schemas_DeleteGroupInput,
    output: Schemas_DeleteGroupResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "POST",
    path: "/get-account-settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetAccountSettingsResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const getGroupOperation = () =>
  ({
    name: "GetGroup",
    method: "POST",
    path: "/get-group",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetGroupInput.mapFields(
        FxStruct_pick(["GroupName", "Group"]),
      ),
    },
    input: Schemas_GetGroupInput,
    output: Schemas_GetGroupResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const getGroupConfigurationOperation = () =>
  ({
    name: "GetGroupConfiguration",
    method: "POST",
    path: "/get-group-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetGroupConfigurationInput.mapFields(
        FxStruct_pick(["Group"]),
      ),
    },
    input: Schemas_GetGroupConfigurationInput,
    output: Schemas_GetGroupConfigurationResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const getGroupQueryOperation = () =>
  ({
    name: "GetGroupQuery",
    method: "POST",
    path: "/get-group-query",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetGroupQueryInput.mapFields(
        FxStruct_pick(["GroupName", "Group"]),
      ),
    },
    input: Schemas_GetGroupQueryInput,
    output: Schemas_GetGroupQueryResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const getTagSyncTaskOperation = () =>
  ({
    name: "GetTagSyncTask",
    method: "POST",
    path: "/get-tag-sync-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTagSyncTaskInput.mapFields(
        FxStruct_pick(["TaskArn"]),
      ),
    },
    input: Schemas_GetTagSyncTaskInput,
    output: Schemas_GetTagSyncTaskResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
      resourceGroupsErrorUnauthorizedException,
    ],
  }) as const;

const getTagsOperation = () =>
  ({
    name: "GetTags",
    method: "GET",
    path: "/resources/:Arn/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTagsInput.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_GetTagsInput,
    output: Schemas_GetTagsResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const groupResourcesOperation = () =>
  ({
    name: "GroupResources",
    method: "POST",
    path: "/group-resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GroupResourcesInput.mapFields(
        FxStruct_pick(["Group", "ResourceArns"]),
      ),
    },
    input: Schemas_GroupResourcesInput,
    output: Schemas_GroupResourcesResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const listGroupResourcesOperation = () =>
  ({
    name: "ListGroupResources",
    method: "POST",
    path: "/list-group-resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListGroupResourcesInput.mapFields(
        FxStruct_pick([
          "GroupName",
          "Group",
          "Filters",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListGroupResourcesInput,
    output: Schemas_ListGroupResourcesResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
      resourceGroupsErrorUnauthorizedException,
    ],
  }) as const;

const listGroupingStatusesOperation = () =>
  ({
    name: "ListGroupingStatuses",
    method: "POST",
    path: "/list-grouping-statuses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListGroupingStatusesInput.mapFields(
        FxStruct_pick(["Group", "Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGroupingStatusesInput,
    output: Schemas_ListGroupingStatusesResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "POST",
    path: "/groups-list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroupsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListGroupsInput.mapFields(FxStruct_pick(["Filters"])),
    },
    input: Schemas_ListGroupsInput,
    output: Schemas_ListGroupsResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const listTagSyncTasksOperation = () =>
  ({
    name: "ListTagSyncTasks",
    method: "POST",
    path: "/list-tag-sync-tasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagSyncTasksInput.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTagSyncTasksInput,
    output: Schemas_ListTagSyncTasksResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
      resourceGroupsErrorUnauthorizedException,
    ],
  }) as const;

const putGroupConfigurationOperation = () =>
  ({
    name: "PutGroupConfiguration",
    method: "POST",
    path: "/put-group-configuration",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_PutGroupConfigurationInput.mapFields(
        FxStruct_pick(["Group", "Configuration"]),
      ),
    },
    input: Schemas_PutGroupConfigurationInput,
    output: HttpApiSchema_Empty(202),
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const searchResourcesOperation = () =>
  ({
    name: "SearchResources",
    method: "POST",
    path: "/resources/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchResourcesInput.mapFields(
        FxStruct_pick(["NextToken", "ResourceQuery", "MaxResults"]),
      ),
    },
    input: Schemas_SearchResourcesInput,
    output: Schemas_SearchResourcesResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
      resourceGroupsErrorUnauthorizedException,
    ],
  }) as const;

const startTagSyncTaskOperation = () =>
  ({
    name: "StartTagSyncTask",
    method: "POST",
    path: "/start-tag-sync-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartTagSyncTaskInput.mapFields(
        FxStruct_pick([
          "Group",
          "ResourceQuery",
          "TagKey",
          "TagValue",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_StartTagSyncTaskInput,
    output: Schemas_StartTagSyncTaskResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
      resourceGroupsErrorUnauthorizedException,
    ],
  }) as const;

const tagOperation = () =>
  ({
    name: "Tag",
    method: "PUT",
    path: "/resources/:Arn/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagInput.mapFields(FxStruct_pick(["Arn"])),
      payload: Schemas_TagInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagInput,
    output: Schemas_TagResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const ungroupResourcesOperation = () =>
  ({
    name: "UngroupResources",
    method: "POST",
    path: "/ungroup-resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UngroupResourcesInput.mapFields(
        FxStruct_pick(["Group", "ResourceArns"]),
      ),
    },
    input: Schemas_UngroupResourcesInput,
    output: Schemas_UngroupResourcesResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const untagOperation = () =>
  ({
    name: "Untag",
    method: "PATCH",
    path: "/resources/:Arn/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagInput.mapFields(FxStruct_pick(["Arn"])),
      payload: Schemas_UntagInput.mapFields(FxStruct_pick(["Keys"])),
    },
    input: Schemas_UntagInput,
    output: Schemas_UntagResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "POST",
    path: "/update-account-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountSettingsInput.mapFields(
        FxStruct_pick(["GroupLifecycleEventsDesiredStatus"]),
      ),
    },
    input: Schemas_UpdateAccountSettingsInput,
    output: Schemas_UpdateAccountSettingsResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "POST",
    path: "/update-group",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateGroupInput.mapFields(
        FxStruct_pick([
          "GroupName",
          "Group",
          "Owner",
          "Description",
          "DisplayName",
          "Criticality",
        ]),
      ),
    },
    input: Schemas_UpdateGroupInput,
    output: Schemas_UpdateGroupResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

const updateGroupQueryOperation = () =>
  ({
    name: "UpdateGroupQuery",
    method: "POST",
    path: "/update-group-query",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateGroupQueryInput.mapFields(
        FxStruct_pick(["GroupName", "Group", "ResourceQuery"]),
      ),
    },
    input: Schemas_UpdateGroupQueryInput,
    output: Schemas_UpdateGroupQueryResponseContent,
    errors: [
      resourceGroupsErrorBadRequestException,
      resourceGroupsErrorForbiddenException,
      resourceGroupsErrorInternalServerErrorException,
      resourceGroupsErrorMethodNotAllowedException,
      resourceGroupsErrorNotFoundException,
      resourceGroupsErrorTooManyRequestsException,
    ],
  }) as const;

/** Cancels the specified tag-sync task. Success means AWS accepted the request. */
export const makeCancelTagSyncTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(cancelTagSyncTaskOperation()),
  );

/** Creates a resource group with the specified name and description. You can optionally include either a resource query or a service configuration. For more information about constructing a resource query, see Build queries and groups in Resource Groups in the Resource Groups User Guide. For more information about service-linked groups and service configurations, see Service configurations for Resource Groups. */
export const makeCreateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(createGroupOperation()),
  );

/** Deletes the specified resource group. Deleting a resource group does not delete any resources that are members of the group; it only deletes the group structure. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(deleteGroupOperation()),
  );

/** Retrieves the current status of optional features in Resource Groups. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(getAccountSettingsOperation()),
  );

/** Returns information about a specified resource group. */
export const makeGetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(getGroupOperation()),
  );

/** Retrieves the service configuration associated with the specified resource group. For details about the service configuration syntax, see Service configurations for Resource Groups. */
export const makeGetGroupConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(getGroupConfigurationOperation()),
  );

/** Retrieves the resource query associated with the specified resource group. For more information about resource queries, see Create a tag-based group in Resource Groups. */
export const makeGetGroupQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(getGroupQueryOperation()),
  );

/** Returns information about a specified tag-sync task. */
export const makeGetTagSyncTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(getTagSyncTaskOperation()),
  );

/** Returns a list of tags that are associated with a resource group, specified by an Amazon resource name (ARN). */
export const makeGetTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(getTagsOperation()),
  );

/** Adds the specified resources to the specified group. */
export const makeGroupResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(groupResourcesOperation()),
  );

/** Returns a list of Amazon resource names (ARNs) of the resources that are members of a specified resource group. This call returns one page. Use listGroupResourcesPages to read subsequent pages. */
export const makeListGroupResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(listGroupResourcesOperation()),
  );

/** Returns the status of the last grouping or ungrouping action for each resource in the specified application group. This call returns one page. Use listGroupingStatusesPages to read subsequent pages. */
export const makeListGroupingStatuses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(listGroupingStatusesOperation()),
  );

/** Returns a list of existing Resource Groups in your account. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(listGroupsOperation()),
  );

/** Returns a list of tag-sync tasks. This call returns one page. Use listTagSyncTasksPages to read subsequent pages. */
export const makeListTagSyncTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(listTagSyncTasksOperation()),
  );

/** Attaches a service configuration to the specified group. This occurs asynchronously, and can take time to complete. You can use GetGroupConfiguration to check the status of the update. Success means AWS accepted the request. */
export const makePutGroupConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(putGroupConfigurationOperation()),
  );

/** Returns a list of Amazon Web Services resource identifiers that matches the specified query. The query uses the same format as a resource query in a CreateGroup or UpdateGroupQuery operation. This call returns one page. Use searchResourcesPages to read subsequent pages. */
export const makeSearchResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(searchResourcesOperation()),
  );

/** Creates a new tag-sync task to onboard and sync resources tagged with a specific tag key-value pair to an application. To start a tag-sync task, you need a resource tagging role. The resource tagging role grants permissions to tag and untag applications resources and must include a trust policy that allows Resource Groups to assume the role and perform resource tagging tasks on your behalf. */
export const makeStartTagSyncTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(startTagSyncTaskOperation()),
  );

/** Adds tags to a resource group with the specified Amazon resource name (ARN). Existing tags on a resource group are not changed if they are not specified in the request parameters. */
export const makeTag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(tagOperation()),
  );

/** Removes the specified resources from the specified group. This operation works only with static groups that you populated using the GroupResources operation. It doesn't work with any resource groups that are automatically populated by tag-based or CloudFormation stack-based queries. */
export const makeUngroupResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(ungroupResourcesOperation()),
  );

/** Deletes tags from a specified resource group. */
export const makeUntag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(untagOperation()),
  );

/** Turns on or turns off optional features in Resource Groups. */
export const makeUpdateAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(updateAccountSettingsOperation()),
  );

/** Updates the description for an existing group. You cannot update the name of a resource group. */
export const makeUpdateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(updateGroupOperation()),
  );

/** Updates the resource query of a group. For more information about resource queries, see Create a tag-based group in Resource Groups. */
export const makeUpdateGroupQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsService)(updateGroupQueryOperation()),
  );

/** The makeResourceGroupsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeResourceGroupsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(resourceGroupsService);
    const bindOperationPages = aws.bindOperationPages(resourceGroupsService);
    const listGroupResourcesOperationDefinition = listGroupResourcesOperation();
    const listGroupingStatusesOperationDefinition =
      listGroupingStatusesOperation();
    const listGroupsOperationDefinition = listGroupsOperation();
    const listTagSyncTasksOperationDefinition = listTagSyncTasksOperation();
    const searchResourcesOperationDefinition = searchResourcesOperation();
    return {
      /** Cancels the specified tag-sync task. Success means AWS accepted the request. */
      cancelTagSyncTask: bindOperation(cancelTagSyncTaskOperation()),
      /** Creates a resource group with the specified name and description. You can optionally include either a resource query or a service configuration. For more information about constructing a resource query, see Build queries and groups in Resource Groups in the Resource Groups User Guide. For more information about service-linked groups and service configurations, see Service configurations for Resource Groups. */
      createGroup: bindOperation(createGroupOperation()),
      /** Deletes the specified resource group. Deleting a resource group does not delete any resources that are members of the group; it only deletes the group structure. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** Retrieves the current status of optional features in Resource Groups. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Returns information about a specified resource group. */
      getGroup: bindOperation(getGroupOperation()),
      /** Retrieves the service configuration associated with the specified resource group. For details about the service configuration syntax, see Service configurations for Resource Groups. */
      getGroupConfiguration: bindOperation(getGroupConfigurationOperation()),
      /** Retrieves the resource query associated with the specified resource group. For more information about resource queries, see Create a tag-based group in Resource Groups. */
      getGroupQuery: bindOperation(getGroupQueryOperation()),
      /** Returns information about a specified tag-sync task. */
      getTagSyncTask: bindOperation(getTagSyncTaskOperation()),
      /** Returns a list of tags that are associated with a resource group, specified by an Amazon resource name (ARN). */
      getTags: bindOperation(getTagsOperation()),
      /** Adds the specified resources to the specified group. */
      groupResources: bindOperation(groupResourcesOperation()),
      /** Returns a list of Amazon resource names (ARNs) of the resources that are members of a specified resource group. This call returns one page. Use listGroupResourcesPages to read subsequent pages. */
      listGroupResources: bindOperation(listGroupResourcesOperationDefinition),
      /** Returns the status of the last grouping or ungrouping action for each resource in the specified application group. This call returns one page. Use listGroupingStatusesPages to read subsequent pages. */
      listGroupingStatuses: bindOperation(
        listGroupingStatusesOperationDefinition,
      ),
      /** Returns a list of existing Resource Groups in your account. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperationDefinition),
      /** Returns a list of tag-sync tasks. This call returns one page. Use listTagSyncTasksPages to read subsequent pages. */
      listTagSyncTasks: bindOperation(listTagSyncTasksOperationDefinition),
      /** Attaches a service configuration to the specified group. This occurs asynchronously, and can take time to complete. You can use GetGroupConfiguration to check the status of the update. Success means AWS accepted the request. */
      putGroupConfiguration: bindOperation(putGroupConfigurationOperation()),
      /** Returns a list of Amazon Web Services resource identifiers that matches the specified query. The query uses the same format as a resource query in a CreateGroup or UpdateGroupQuery operation. This call returns one page. Use searchResourcesPages to read subsequent pages. */
      searchResources: bindOperation(searchResourcesOperationDefinition),
      /** Creates a new tag-sync task to onboard and sync resources tagged with a specific tag key-value pair to an application. To start a tag-sync task, you need a resource tagging role. The resource tagging role grants permissions to tag and untag applications resources and must include a trust policy that allows Resource Groups to assume the role and perform resource tagging tasks on your behalf. */
      startTagSyncTask: bindOperation(startTagSyncTaskOperation()),
      /** Adds tags to a resource group with the specified Amazon resource name (ARN). Existing tags on a resource group are not changed if they are not specified in the request parameters. */
      tag: bindOperation(tagOperation()),
      /** Removes the specified resources from the specified group. This operation works only with static groups that you populated using the GroupResources operation. It doesn't work with any resource groups that are automatically populated by tag-based or CloudFormation stack-based queries. */
      ungroupResources: bindOperation(ungroupResourcesOperation()),
      /** Deletes tags from a specified resource group. */
      untag: bindOperation(untagOperation()),
      /** Turns on or turns off optional features in Resource Groups. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Updates the description for an existing group. You cannot update the name of a resource group. */
      updateGroup: bindOperation(updateGroupOperation()),
      /** Updates the resource query of a group. For more information about resource queries, see Create a tag-based group in Resource Groups. */
      updateGroupQuery: bindOperation(updateGroupQueryOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupResourcesPages: bindOperationPages(
        listGroupResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupingStatusesPages: bindOperationPages(
        listGroupingStatusesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagSyncTasksPages: bindOperationPages(
        listTagSyncTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchResourcesPages: bindOperationPages(
        searchResourcesOperationDefinition,
      ),
    };
  },
);
