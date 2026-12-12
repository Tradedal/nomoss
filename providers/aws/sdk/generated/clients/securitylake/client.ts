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
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateAwsLogSourceRequest as Schemas_CreateAwsLogSourceRequest,
  CreateAwsLogSourceResponseContent as Schemas_CreateAwsLogSourceResponseContent,
  CreateCustomLogSourceRequest as Schemas_CreateCustomLogSourceRequest,
  CreateCustomLogSourceResponseContent as Schemas_CreateCustomLogSourceResponseContent,
  CreateDataLakeExceptionSubscriptionRequest as Schemas_CreateDataLakeExceptionSubscriptionRequest,
  CreateDataLakeOrganizationConfigurationRequest as Schemas_CreateDataLakeOrganizationConfigurationRequest,
  CreateDataLakeRequest as Schemas_CreateDataLakeRequest,
  CreateDataLakeResponseContent as Schemas_CreateDataLakeResponseContent,
  CreateSubscriberNotificationRequest as Schemas_CreateSubscriberNotificationRequest,
  CreateSubscriberNotificationResponseContent as Schemas_CreateSubscriberNotificationResponseContent,
  CreateSubscriberRequest as Schemas_CreateSubscriberRequest,
  CreateSubscriberResponseContent as Schemas_CreateSubscriberResponseContent,
  DeleteAwsLogSourceRequest as Schemas_DeleteAwsLogSourceRequest,
  DeleteAwsLogSourceResponseContent as Schemas_DeleteAwsLogSourceResponseContent,
  DeleteCustomLogSourceRequest as Schemas_DeleteCustomLogSourceRequest,
  DeleteDataLakeExceptionSubscriptionRequest as Schemas_DeleteDataLakeExceptionSubscriptionRequest,
  DeleteDataLakeOrganizationConfigurationRequest as Schemas_DeleteDataLakeOrganizationConfigurationRequest,
  DeleteDataLakeRequest as Schemas_DeleteDataLakeRequest,
  DeleteSubscriberNotificationRequest as Schemas_DeleteSubscriberNotificationRequest,
  DeleteSubscriberRequest as Schemas_DeleteSubscriberRequest,
  DeregisterDataLakeDelegatedAdministratorRequest as Schemas_DeregisterDataLakeDelegatedAdministratorRequest,
  GetDataLakeExceptionSubscriptionRequest as Schemas_GetDataLakeExceptionSubscriptionRequest,
  GetDataLakeExceptionSubscriptionResponseContent as Schemas_GetDataLakeExceptionSubscriptionResponseContent,
  GetDataLakeOrganizationConfigurationRequest as Schemas_GetDataLakeOrganizationConfigurationRequest,
  GetDataLakeOrganizationConfigurationResponseContent as Schemas_GetDataLakeOrganizationConfigurationResponseContent,
  GetDataLakeSourcesRequest as Schemas_GetDataLakeSourcesRequest,
  GetDataLakeSourcesResponseContent as Schemas_GetDataLakeSourcesResponseContent,
  GetSubscriberRequest as Schemas_GetSubscriberRequest,
  GetSubscriberResponseContent as Schemas_GetSubscriberResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDataLakeExceptionsRequest as Schemas_ListDataLakeExceptionsRequest,
  ListDataLakeExceptionsResponseContent as Schemas_ListDataLakeExceptionsResponseContent,
  ListDataLakesRequest as Schemas_ListDataLakesRequest,
  ListDataLakesResponseContent as Schemas_ListDataLakesResponseContent,
  ListLogSourcesRequest as Schemas_ListLogSourcesRequest,
  ListLogSourcesResponseContent as Schemas_ListLogSourcesResponseContent,
  ListSubscribersRequest as Schemas_ListSubscribersRequest,
  ListSubscribersResponseContent as Schemas_ListSubscribersResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterDataLakeDelegatedAdministratorRequest as Schemas_RegisterDataLakeDelegatedAdministratorRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDataLakeExceptionSubscriptionRequest as Schemas_UpdateDataLakeExceptionSubscriptionRequest,
  UpdateDataLakeRequest as Schemas_UpdateDataLakeRequest,
  UpdateDataLakeResponseContent as Schemas_UpdateDataLakeResponseContent,
  UpdateSubscriberNotificationRequest as Schemas_UpdateSubscriberNotificationRequest,
  UpdateSubscriberNotificationResponseContent as Schemas_UpdateSubscriberNotificationResponseContent,
  UpdateSubscriberRequest as Schemas_UpdateSubscriberRequest,
  UpdateSubscriberResponseContent as Schemas_UpdateSubscriberResponseContent,
} from "./schemas.js";

export const securityLakeService: AwsServiceDefinition = {
  service: "com.amazonaws.securitylake#SecurityLake",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "securitylake",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securitylake.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://securitylake.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securitylake.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securitylake.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securitylake.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securitylake.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securitylake-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://securitylake-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securitylake-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securitylake-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securitylake-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securitylake-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securitylake.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://securitylake.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securitylake.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securitylake.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securitylake.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securitylake.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securitylake-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://securitylake-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securitylake-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securitylake-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securitylake-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securitylake-fips.{region}.api.amazonwebservices.eu",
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

const securityLakeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const securityLakeErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const securityLakeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const securityLakeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const securityLakeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const securityLakeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const createAwsLogSourceOperation = () =>
  ({
    name: "CreateAwsLogSource",
    method: "POST",
    path: "/v1/datalake/logsources/aws",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAwsLogSourceRequest.mapFields(
        FxStruct_pick(["sources"]),
      ),
    },
    input: Schemas_CreateAwsLogSourceRequest,
    output: Schemas_CreateAwsLogSourceResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const createCustomLogSourceOperation = () =>
  ({
    name: "CreateCustomLogSource",
    method: "POST",
    path: "/v1/datalake/logsources/custom",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCustomLogSourceRequest.mapFields(
        FxStruct_pick([
          "sourceVersion",
          "configuration",
          "eventClasses",
          "sourceName",
        ]),
      ),
    },
    input: Schemas_CreateCustomLogSourceRequest,
    output: Schemas_CreateCustomLogSourceResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const createDataLakeOperation = () =>
  ({
    name: "CreateDataLake",
    method: "POST",
    path: "/v1/datalake",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataLakeRequest.mapFields(
        FxStruct_pick(["configurations", "metaStoreManagerRoleArn", "tags"]),
      ),
    },
    input: Schemas_CreateDataLakeRequest,
    output: Schemas_CreateDataLakeResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const createDataLakeExceptionSubscriptionOperation = () =>
  ({
    name: "CreateDataLakeExceptionSubscription",
    method: "POST",
    path: "/v1/datalake/exceptions/subscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataLakeExceptionSubscriptionRequest.mapFields(
        FxStruct_pick([
          "notificationEndpoint",
          "exceptionTimeToLive",
          "subscriptionProtocol",
        ]),
      ),
    },
    input: Schemas_CreateDataLakeExceptionSubscriptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const createDataLakeOrganizationConfigurationOperation = () =>
  ({
    name: "CreateDataLakeOrganizationConfiguration",
    method: "POST",
    path: "/v1/datalake/organization/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataLakeOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["autoEnableNewAccount"]),
      ),
    },
    input: Schemas_CreateDataLakeOrganizationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const createSubscriberOperation = () =>
  ({
    name: "CreateSubscriber",
    method: "POST",
    path: "/v1/subscribers",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSubscriberRequest.mapFields(
        FxStruct_pick([
          "subscriberDescription",
          "sources",
          "subscriberName",
          "subscriberIdentity",
          "accessTypes",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSubscriberRequest,
    output: Schemas_CreateSubscriberResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const createSubscriberNotificationOperation = () =>
  ({
    name: "CreateSubscriberNotification",
    method: "POST",
    path: "/v1/subscribers/:subscriberId/notification",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSubscriberNotificationRequest.mapFields(
        FxStruct_pick(["subscriberId"]),
      ),
      payload: Schemas_CreateSubscriberNotificationRequest.mapFields(
        FxStruct_pick(["configuration"]),
      ),
    },
    input: Schemas_CreateSubscriberNotificationRequest,
    output: Schemas_CreateSubscriberNotificationResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteAwsLogSourceOperation = () =>
  ({
    name: "DeleteAwsLogSource",
    method: "POST",
    path: "/v1/datalake/logsources/aws/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAwsLogSourceRequest.mapFields(
        FxStruct_pick(["sources"]),
      ),
    },
    input: Schemas_DeleteAwsLogSourceRequest,
    output: Schemas_DeleteAwsLogSourceResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteCustomLogSourceOperation = () =>
  ({
    name: "DeleteCustomLogSource",
    method: "DELETE",
    path: "/v1/datalake/logsources/custom/:sourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomLogSourceRequest.mapFields(
        FxStruct_pick(["sourceName"]),
      ),
      query: Schemas_DeleteCustomLogSourceRequest.mapFields(
        FxStruct_pick(["sourceVersion"]),
      ),
    },
    input: Schemas_DeleteCustomLogSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteDataLakeOperation = () =>
  ({
    name: "DeleteDataLake",
    method: "POST",
    path: "/v1/datalake/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteDataLakeRequest.mapFields(
        FxStruct_pick(["regions"]),
      ),
    },
    input: Schemas_DeleteDataLakeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteDataLakeExceptionSubscriptionOperation = () =>
  ({
    name: "DeleteDataLakeExceptionSubscription",
    method: "DELETE",
    path: "/v1/datalake/exceptions/subscription",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DeleteDataLakeExceptionSubscriptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteDataLakeOrganizationConfigurationOperation = () =>
  ({
    name: "DeleteDataLakeOrganizationConfiguration",
    method: "POST",
    path: "/v1/datalake/organization/configuration/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteDataLakeOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["autoEnableNewAccount"]),
      ),
    },
    input: Schemas_DeleteDataLakeOrganizationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteSubscriberOperation = () =>
  ({
    name: "DeleteSubscriber",
    method: "DELETE",
    path: "/v1/subscribers/:subscriberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSubscriberRequest.mapFields(
        FxStruct_pick(["subscriberId"]),
      ),
    },
    input: Schemas_DeleteSubscriberRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deleteSubscriberNotificationOperation = () =>
  ({
    name: "DeleteSubscriberNotification",
    method: "DELETE",
    path: "/v1/subscribers/:subscriberId/notification",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSubscriberNotificationRequest.mapFields(
        FxStruct_pick(["subscriberId"]),
      ),
    },
    input: Schemas_DeleteSubscriberNotificationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const deregisterDataLakeDelegatedAdministratorOperation = () =>
  ({
    name: "DeregisterDataLakeDelegatedAdministrator",
    method: "DELETE",
    path: "/v1/datalake/delegate",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DeregisterDataLakeDelegatedAdministratorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const getDataLakeExceptionSubscriptionOperation = () =>
  ({
    name: "GetDataLakeExceptionSubscription",
    method: "GET",
    path: "/v1/datalake/exceptions/subscription",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDataLakeExceptionSubscriptionRequest,
    output: Schemas_GetDataLakeExceptionSubscriptionResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const getDataLakeOrganizationConfigurationOperation = () =>
  ({
    name: "GetDataLakeOrganizationConfiguration",
    method: "GET",
    path: "/v1/datalake/organization/configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDataLakeOrganizationConfigurationRequest,
    output: Schemas_GetDataLakeOrganizationConfigurationResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const getDataLakeSourcesOperation = () =>
  ({
    name: "GetDataLakeSources",
    method: "POST",
    path: "/v1/datalake/sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDataLakeSourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "accounts"]),
      ),
    },
    input: Schemas_GetDataLakeSourcesRequest,
    output: Schemas_GetDataLakeSourcesResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const getSubscriberOperation = () =>
  ({
    name: "GetSubscriber",
    method: "GET",
    path: "/v1/subscribers/:subscriberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriberRequest.mapFields(
        FxStruct_pick(["subscriberId"]),
      ),
    },
    input: Schemas_GetSubscriberRequest,
    output: Schemas_GetSubscriberResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const listDataLakeExceptionsOperation = () =>
  ({
    name: "ListDataLakeExceptions",
    method: "POST",
    path: "/v1/datalake/exceptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDataLakeExceptionsRequest.mapFields(
        FxStruct_pick(["regions", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataLakeExceptionsRequest,
    output: Schemas_ListDataLakeExceptionsResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const listDataLakesOperation = () =>
  ({
    name: "ListDataLakes",
    method: "GET",
    path: "/v1/datalakes",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDataLakesRequest.mapFields(FxStruct_pick(["regions"])),
    },
    input: Schemas_ListDataLakesRequest,
    output: Schemas_ListDataLakesResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const listLogSourcesOperation = () =>
  ({
    name: "ListLogSources",
    method: "POST",
    path: "/v1/datalake/logsources/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLogSourcesRequest.mapFields(
        FxStruct_pick([
          "regions",
          "sources",
          "maxResults",
          "nextToken",
          "accounts",
        ]),
      ),
    },
    input: Schemas_ListLogSourcesRequest,
    output: Schemas_ListLogSourcesResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const listSubscribersOperation = () =>
  ({
    name: "ListSubscribers",
    method: "GET",
    path: "/v1/subscribers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSubscribersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSubscribersRequest,
    output: Schemas_ListSubscribersResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceArn",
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
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const registerDataLakeDelegatedAdministratorOperation = () =>
  ({
    name: "RegisterDataLakeDelegatedAdministrator",
    method: "POST",
    path: "/v1/datalake/delegate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterDataLakeDelegatedAdministratorRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_RegisterDataLakeDelegatedAdministratorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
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
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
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
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const updateDataLakeOperation = () =>
  ({
    name: "UpdateDataLake",
    method: "PUT",
    path: "/v1/datalake",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateDataLakeRequest.mapFields(
        FxStruct_pick(["configurations", "metaStoreManagerRoleArn"]),
      ),
    },
    input: Schemas_UpdateDataLakeRequest,
    output: Schemas_UpdateDataLakeResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const updateDataLakeExceptionSubscriptionOperation = () =>
  ({
    name: "UpdateDataLakeExceptionSubscription",
    method: "PUT",
    path: "/v1/datalake/exceptions/subscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateDataLakeExceptionSubscriptionRequest.mapFields(
        FxStruct_pick([
          "notificationEndpoint",
          "exceptionTimeToLive",
          "subscriptionProtocol",
        ]),
      ),
    },
    input: Schemas_UpdateDataLakeExceptionSubscriptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const updateSubscriberOperation = () =>
  ({
    name: "UpdateSubscriber",
    method: "PUT",
    path: "/v1/subscribers/:subscriberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriberRequest.mapFields(
        FxStruct_pick(["subscriberId"]),
      ),
      payload: Schemas_UpdateSubscriberRequest.mapFields(
        FxStruct_pick([
          "subscriberDescription",
          "sources",
          "subscriberName",
          "subscriberIdentity",
        ]),
      ),
    },
    input: Schemas_UpdateSubscriberRequest,
    output: Schemas_UpdateSubscriberResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

const updateSubscriberNotificationOperation = () =>
  ({
    name: "UpdateSubscriberNotification",
    method: "PUT",
    path: "/v1/subscribers/:subscriberId/notification",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriberNotificationRequest.mapFields(
        FxStruct_pick(["subscriberId"]),
      ),
      payload: Schemas_UpdateSubscriberNotificationRequest.mapFields(
        FxStruct_pick(["configuration"]),
      ),
    },
    input: Schemas_UpdateSubscriberNotificationRequest,
    output: Schemas_UpdateSubscriberNotificationResponseContent,
    errors: [
      securityLakeErrorAccessDeniedException,
      securityLakeErrorBadRequestException,
      securityLakeErrorConflictException,
      securityLakeErrorInternalServerException,
      securityLakeErrorResourceNotFoundException,
      securityLakeErrorThrottlingException,
    ],
  }) as const;

/** Adds a natively supported Amazon Web Services service as an Amazon Security Lake source. Enables source types for member accounts in required Amazon Web Services Regions, based on the parameters you specify. You can choose any source type in any Region for either accounts that are part of a trusted organization or standalone accounts. Once you add an Amazon Web Services service as a source, Security Lake starts collecting logs and events from it. */
export const makeCreateAwsLogSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(createAwsLogSourceOperation()),
  );

/** Adds a third-party custom source in Amazon Security Lake, from the Amazon Web Services Region where you want to create a custom source. Security Lake can collect logs and events from third-party custom sources. After creating the appropriate IAM role to invoke Glue crawler, use this API to add a custom source name in Security Lake. This operation creates a partition in the Amazon S3 bucket for Security Lake as the target location for log files from the custom source. In addition, this operation also creates an associated Glue table and an Glue crawler. */
export const makeCreateCustomLogSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(createCustomLogSourceOperation()),
  );

/** Initializes an Amazon Security Lake instance with the provided (or default) configuration. You can enable Security Lake in Amazon Web Services Regions with customized settings before enabling log collection in Regions. To specify particular Regions, configure these Regions using the configurations parameter. If you have already enabled Security Lake in a Region when you call this command, the command will update the Region if you provide new configuration parameters. If you have not already enabled Security Lake in the Region when you call this API, it will set up the data lake in the Region with the specified configurations. */
export const makeCreateDataLake = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(createDataLakeOperation()),
  );

/** Creates the specified notification subscription in Amazon Security Lake for the organization you specify. The notification subscription is created for exceptions that cannot be resolved by Security Lake automatically. Success means AWS accepted the request. */
export const makeCreateDataLakeExceptionSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      createDataLakeExceptionSubscriptionOperation(),
    ),
  );

/** Automatically enables Amazon Security Lake for new member accounts in your organization. Security Lake is not automatically enabled for any existing member accounts in your organization. Success means AWS accepted the request. */
export const makeCreateDataLakeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      createDataLakeOrganizationConfigurationOperation(),
    ),
  );

/** Creates a subscriber for accounts that are already enabled in Amazon Security Lake. You can create a subscriber with access to data in the current Amazon Web Services Region. */
export const makeCreateSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(createSubscriberOperation()),
  );

/** Notifies the subscriber when new data is written to the data lake for the sources that the subscriber consumes in Security Lake. You can create only one subscriber notification per subscriber. */
export const makeCreateSubscriberNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      createSubscriberNotificationOperation(),
    ),
  );

/** Removes a natively supported Amazon Web Services service as an Amazon Security Lake source. You can remove a source for one or more Regions. When you remove the source, Security Lake stops collecting data from that source in the specified Regions and accounts, and subscribers can no longer consume new data from the source. However, subscribers can still consume data that Security Lake collected from the source before removal. */
export const makeDeleteAwsLogSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(deleteAwsLogSourceOperation()),
  );

/** Removes a custom log source from Amazon Security Lake, to stop sending data from the custom source to Security Lake. Success means AWS accepted the request. */
export const makeDeleteCustomLogSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(deleteCustomLogSourceOperation()),
  );

/** When you disable Amazon Security Lake from your account, Security Lake is disabled in all Amazon Web Services Regions and it stops collecting data from your sources. Also, this API automatically takes steps to remove the account from Security Lake. However, Security Lake retains all of your existing settings and the resources that it created in your Amazon Web Services account in the current Amazon Web Services Region. Success means AWS accepted the request. */
export const makeDeleteDataLake = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(deleteDataLakeOperation()),
  );

/** Deletes the specified notification subscription in Amazon Security Lake for the organization you specify. Success means AWS accepted the request. */
export const makeDeleteDataLakeExceptionSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      deleteDataLakeExceptionSubscriptionOperation(),
    ),
  );

/** Turns off automatic enablement of Amazon Security Lake for member accounts that are added to an organization in Organizations. Only the delegated Security Lake administrator for an organization can perform this operation. If the delegated Security Lake administrator performs this operation, new member accounts won't automatically contribute data to the data lake. Success means AWS accepted the request. */
export const makeDeleteDataLakeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      deleteDataLakeOrganizationConfigurationOperation(),
    ),
  );

/** Deletes the subscription permission and all notification settings for accounts that are already enabled in Amazon Security Lake. When you run DeleteSubscriber, the subscriber will no longer consume data from Security Lake and the subscriber is removed. This operation deletes the subscriber and removes access to data in the current Amazon Web Services Region. Success means AWS accepted the request. */
export const makeDeleteSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(deleteSubscriberOperation()),
  );

/** Deletes the specified subscription notification in Amazon Security Lake for the organization you specify. Success means AWS accepted the request. */
export const makeDeleteSubscriberNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      deleteSubscriberNotificationOperation(),
    ),
  );

/** Deletes the Amazon Security Lake delegated administrator account for the organization. This API can only be called by the organization management account. The organization management account cannot be the delegated administrator account. Success means AWS accepted the request. */
export const makeDeregisterDataLakeDelegatedAdministrator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      deregisterDataLakeDelegatedAdministratorOperation(),
    ),
  );

/** Retrieves the protocol and endpoint that were provided when subscribing to Amazon SNS topics for exception notifications. */
export const makeGetDataLakeExceptionSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      getDataLakeExceptionSubscriptionOperation(),
    ),
  );

/** Retrieves the configuration that will be automatically set up for accounts added to the organization after the organization has onboarded to Amazon Security Lake. This API does not take input parameters. */
export const makeGetDataLakeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      getDataLakeOrganizationConfigurationOperation(),
    ),
  );

/** Retrieves a snapshot of the current Region, including whether Amazon Security Lake is enabled for those accounts and which sources Security Lake is collecting data from. This call returns one page. Use getDataLakeSourcesPages to read subsequent pages. */
export const makeGetDataLakeSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(getDataLakeSourcesOperation()),
  );

/** Retrieves the subscription information for the specified subscription ID. You can get information about a specific subscriber. */
export const makeGetSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(getSubscriberOperation()),
  );

/** Lists the Amazon Security Lake exceptions that you can use to find the source of problems and fix them. This call returns one page. Use listDataLakeExceptionsPages to read subsequent pages. */
export const makeListDataLakeExceptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(listDataLakeExceptionsOperation()),
  );

/** Retrieves the Amazon Security Lake configuration object for the specified Amazon Web Services Regions. You can use this operation to determine whether Security Lake is enabled for a Region. */
export const makeListDataLakes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(listDataLakesOperation()),
  );

/** Retrieves the log sources. This call returns one page. Use listLogSourcesPages to read subsequent pages. */
export const makeListLogSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(listLogSourcesOperation()),
  );

/** Lists all subscribers for the specific Amazon Security Lake account ID. You can retrieve a list of subscriptions associated with a specific organization or Amazon Web Services account. This call returns one page. Use listSubscribersPages to read subsequent pages. */
export const makeListSubscribers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(listSubscribersOperation()),
  );

/** Retrieves the tags (keys and values) that are associated with an Amazon Security Lake resource: a subscriber, or the data lake configuration for your Amazon Web Services account in a particular Amazon Web Services Region. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(listTagsForResourceOperation()),
  );

/** Designates the Amazon Security Lake delegated administrator account for the organization. This API can only be called by the organization management account. The organization management account cannot be the delegated administrator account. Success means AWS accepted the request. */
export const makeRegisterDataLakeDelegatedAdministrator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      registerDataLakeDelegatedAdministratorOperation(),
    ),
  );

/** Adds or updates one or more tags that are associated with an Amazon Security Lake resource: a subscriber, or the data lake configuration for your Amazon Web Services account in a particular Amazon Web Services Region. A tag is a label that you can define and associate with Amazon Web Services resources. Each tag consists of a required tag key and an associated tag value. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor for a tag key. Tags can help you identify, categorize, and manage resources in different ways, such as by owner, environment, or other criteria. For more information, see Tagging Amazon Security Lake resources in the Amazon Security Lake User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(tagResourceOperation()),
  );

/** Removes one or more tags (keys and values) from an Amazon Security Lake resource: a subscriber, or the data lake configuration for your Amazon Web Services account in a particular Amazon Web Services Region. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(untagResourceOperation()),
  );

/** You can use UpdateDataLake to specify where to store your security data, how it should be encrypted at rest and for how long. You can add a Rollup Region to consolidate data from multiple Amazon Web Services Regions, replace default encryption (SSE-S3) with Customer Manged Key, or specify transition and expiration actions through storage Lifecycle management. The UpdateDataLake API works as an "upsert" operation that performs an insert if the specified item or record does not exist, or an update if it already exists. Security Lake securely stores your data at rest using Amazon Web Services encryption solutions. For more details, see Data protection in Amazon Security Lake. */
export const makeUpdateDataLake = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(updateDataLakeOperation()),
  );

/** Updates the specified notification subscription in Amazon Security Lake for the organization you specify. Success means AWS accepted the request. */
export const makeUpdateDataLakeExceptionSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      updateDataLakeExceptionSubscriptionOperation(),
    ),
  );

/** Updates an existing subscription for the given Amazon Security Lake account ID. You can update a subscriber by changing the sources that the subscriber consumes data from. */
export const makeUpdateSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(updateSubscriberOperation()),
  );

/** Updates an existing notification method for the subscription (SQS or HTTPs endpoint) or switches the notification subscription endpoint for a subscriber. */
export const makeUpdateSubscriberNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityLakeService)(
      updateSubscriberNotificationOperation(),
    ),
  );

/** The makeSecurityLakeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityLakeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(securityLakeService);
    const bindOperationPages = aws.bindOperationPages(securityLakeService);
    const getDataLakeSourcesOperationDefinition = getDataLakeSourcesOperation();
    const listDataLakeExceptionsOperationDefinition =
      listDataLakeExceptionsOperation();
    const listLogSourcesOperationDefinition = listLogSourcesOperation();
    const listSubscribersOperationDefinition = listSubscribersOperation();
    return {
      /** Adds a natively supported Amazon Web Services service as an Amazon Security Lake source. Enables source types for member accounts in required Amazon Web Services Regions, based on the parameters you specify. You can choose any source type in any Region for either accounts that are part of a trusted organization or standalone accounts. Once you add an Amazon Web Services service as a source, Security Lake starts collecting logs and events from it. */
      createAwsLogSource: bindOperation(createAwsLogSourceOperation()),
      /** Adds a third-party custom source in Amazon Security Lake, from the Amazon Web Services Region where you want to create a custom source. Security Lake can collect logs and events from third-party custom sources. After creating the appropriate IAM role to invoke Glue crawler, use this API to add a custom source name in Security Lake. This operation creates a partition in the Amazon S3 bucket for Security Lake as the target location for log files from the custom source. In addition, this operation also creates an associated Glue table and an Glue crawler. */
      createCustomLogSource: bindOperation(createCustomLogSourceOperation()),
      /** Initializes an Amazon Security Lake instance with the provided (or default) configuration. You can enable Security Lake in Amazon Web Services Regions with customized settings before enabling log collection in Regions. To specify particular Regions, configure these Regions using the configurations parameter. If you have already enabled Security Lake in a Region when you call this command, the command will update the Region if you provide new configuration parameters. If you have not already enabled Security Lake in the Region when you call this API, it will set up the data lake in the Region with the specified configurations. */
      createDataLake: bindOperation(createDataLakeOperation()),
      /** Creates the specified notification subscription in Amazon Security Lake for the organization you specify. The notification subscription is created for exceptions that cannot be resolved by Security Lake automatically. Success means AWS accepted the request. */
      createDataLakeExceptionSubscription: bindOperation(
        createDataLakeExceptionSubscriptionOperation(),
      ),
      /** Automatically enables Amazon Security Lake for new member accounts in your organization. Security Lake is not automatically enabled for any existing member accounts in your organization. Success means AWS accepted the request. */
      createDataLakeOrganizationConfiguration: bindOperation(
        createDataLakeOrganizationConfigurationOperation(),
      ),
      /** Creates a subscriber for accounts that are already enabled in Amazon Security Lake. You can create a subscriber with access to data in the current Amazon Web Services Region. */
      createSubscriber: bindOperation(createSubscriberOperation()),
      /** Notifies the subscriber when new data is written to the data lake for the sources that the subscriber consumes in Security Lake. You can create only one subscriber notification per subscriber. */
      createSubscriberNotification: bindOperation(
        createSubscriberNotificationOperation(),
      ),
      /** Removes a natively supported Amazon Web Services service as an Amazon Security Lake source. You can remove a source for one or more Regions. When you remove the source, Security Lake stops collecting data from that source in the specified Regions and accounts, and subscribers can no longer consume new data from the source. However, subscribers can still consume data that Security Lake collected from the source before removal. */
      deleteAwsLogSource: bindOperation(deleteAwsLogSourceOperation()),
      /** Removes a custom log source from Amazon Security Lake, to stop sending data from the custom source to Security Lake. Success means AWS accepted the request. */
      deleteCustomLogSource: bindOperation(deleteCustomLogSourceOperation()),
      /** When you disable Amazon Security Lake from your account, Security Lake is disabled in all Amazon Web Services Regions and it stops collecting data from your sources. Also, this API automatically takes steps to remove the account from Security Lake. However, Security Lake retains all of your existing settings and the resources that it created in your Amazon Web Services account in the current Amazon Web Services Region. Success means AWS accepted the request. */
      deleteDataLake: bindOperation(deleteDataLakeOperation()),
      /** Deletes the specified notification subscription in Amazon Security Lake for the organization you specify. Success means AWS accepted the request. */
      deleteDataLakeExceptionSubscription: bindOperation(
        deleteDataLakeExceptionSubscriptionOperation(),
      ),
      /** Turns off automatic enablement of Amazon Security Lake for member accounts that are added to an organization in Organizations. Only the delegated Security Lake administrator for an organization can perform this operation. If the delegated Security Lake administrator performs this operation, new member accounts won't automatically contribute data to the data lake. Success means AWS accepted the request. */
      deleteDataLakeOrganizationConfiguration: bindOperation(
        deleteDataLakeOrganizationConfigurationOperation(),
      ),
      /** Deletes the subscription permission and all notification settings for accounts that are already enabled in Amazon Security Lake. When you run DeleteSubscriber, the subscriber will no longer consume data from Security Lake and the subscriber is removed. This operation deletes the subscriber and removes access to data in the current Amazon Web Services Region. Success means AWS accepted the request. */
      deleteSubscriber: bindOperation(deleteSubscriberOperation()),
      /** Deletes the specified subscription notification in Amazon Security Lake for the organization you specify. Success means AWS accepted the request. */
      deleteSubscriberNotification: bindOperation(
        deleteSubscriberNotificationOperation(),
      ),
      /** Deletes the Amazon Security Lake delegated administrator account for the organization. This API can only be called by the organization management account. The organization management account cannot be the delegated administrator account. Success means AWS accepted the request. */
      deregisterDataLakeDelegatedAdministrator: bindOperation(
        deregisterDataLakeDelegatedAdministratorOperation(),
      ),
      /** Retrieves the protocol and endpoint that were provided when subscribing to Amazon SNS topics for exception notifications. */
      getDataLakeExceptionSubscription: bindOperation(
        getDataLakeExceptionSubscriptionOperation(),
      ),
      /** Retrieves the configuration that will be automatically set up for accounts added to the organization after the organization has onboarded to Amazon Security Lake. This API does not take input parameters. */
      getDataLakeOrganizationConfiguration: bindOperation(
        getDataLakeOrganizationConfigurationOperation(),
      ),
      /** Retrieves a snapshot of the current Region, including whether Amazon Security Lake is enabled for those accounts and which sources Security Lake is collecting data from. This call returns one page. Use getDataLakeSourcesPages to read subsequent pages. */
      getDataLakeSources: bindOperation(getDataLakeSourcesOperationDefinition),
      /** Retrieves the subscription information for the specified subscription ID. You can get information about a specific subscriber. */
      getSubscriber: bindOperation(getSubscriberOperation()),
      /** Lists the Amazon Security Lake exceptions that you can use to find the source of problems and fix them. This call returns one page. Use listDataLakeExceptionsPages to read subsequent pages. */
      listDataLakeExceptions: bindOperation(
        listDataLakeExceptionsOperationDefinition,
      ),
      /** Retrieves the Amazon Security Lake configuration object for the specified Amazon Web Services Regions. You can use this operation to determine whether Security Lake is enabled for a Region. */
      listDataLakes: bindOperation(listDataLakesOperation()),
      /** Retrieves the log sources. This call returns one page. Use listLogSourcesPages to read subsequent pages. */
      listLogSources: bindOperation(listLogSourcesOperationDefinition),
      /** Lists all subscribers for the specific Amazon Security Lake account ID. You can retrieve a list of subscriptions associated with a specific organization or Amazon Web Services account. This call returns one page. Use listSubscribersPages to read subsequent pages. */
      listSubscribers: bindOperation(listSubscribersOperationDefinition),
      /** Retrieves the tags (keys and values) that are associated with an Amazon Security Lake resource: a subscriber, or the data lake configuration for your Amazon Web Services account in a particular Amazon Web Services Region. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Designates the Amazon Security Lake delegated administrator account for the organization. This API can only be called by the organization management account. The organization management account cannot be the delegated administrator account. Success means AWS accepted the request. */
      registerDataLakeDelegatedAdministrator: bindOperation(
        registerDataLakeDelegatedAdministratorOperation(),
      ),
      /** Adds or updates one or more tags that are associated with an Amazon Security Lake resource: a subscriber, or the data lake configuration for your Amazon Web Services account in a particular Amazon Web Services Region. A tag is a label that you can define and associate with Amazon Web Services resources. Each tag consists of a required tag key and an associated tag value. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor for a tag key. Tags can help you identify, categorize, and manage resources in different ways, such as by owner, environment, or other criteria. For more information, see Tagging Amazon Security Lake resources in the Amazon Security Lake User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags (keys and values) from an Amazon Security Lake resource: a subscriber, or the data lake configuration for your Amazon Web Services account in a particular Amazon Web Services Region. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** You can use UpdateDataLake to specify where to store your security data, how it should be encrypted at rest and for how long. You can add a Rollup Region to consolidate data from multiple Amazon Web Services Regions, replace default encryption (SSE-S3) with Customer Manged Key, or specify transition and expiration actions through storage Lifecycle management. The UpdateDataLake API works as an "upsert" operation that performs an insert if the specified item or record does not exist, or an update if it already exists. Security Lake securely stores your data at rest using Amazon Web Services encryption solutions. For more details, see Data protection in Amazon Security Lake. */
      updateDataLake: bindOperation(updateDataLakeOperation()),
      /** Updates the specified notification subscription in Amazon Security Lake for the organization you specify. Success means AWS accepted the request. */
      updateDataLakeExceptionSubscription: bindOperation(
        updateDataLakeExceptionSubscriptionOperation(),
      ),
      /** Updates an existing subscription for the given Amazon Security Lake account ID. You can update a subscriber by changing the sources that the subscriber consumes data from. */
      updateSubscriber: bindOperation(updateSubscriberOperation()),
      /** Updates an existing notification method for the subscription (SQS or HTTPs endpoint) or switches the notification subscription endpoint for a subscriber. */
      updateSubscriberNotification: bindOperation(
        updateSubscriberNotificationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDataLakeSourcesPages: bindOperationPages(
        getDataLakeSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataLakeExceptionsPages: bindOperationPages(
        listDataLakeExceptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLogSourcesPages: bindOperationPages(
        listLogSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscribersPages: bindOperationPages(
        listSubscribersOperationDefinition,
      ),
    };
  },
);
