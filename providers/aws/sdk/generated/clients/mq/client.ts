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
  CreateBrokerRequest as Schemas_CreateBrokerRequest,
  CreateBrokerResponseContent as Schemas_CreateBrokerResponseContent,
  CreateConfigurationRequest as Schemas_CreateConfigurationRequest,
  CreateConfigurationResponseContent as Schemas_CreateConfigurationResponseContent,
  CreateTagsRequest as Schemas_CreateTagsRequest,
  CreateUserRequest as Schemas_CreateUserRequest,
  DeleteBrokerRequest as Schemas_DeleteBrokerRequest,
  DeleteBrokerResponseContent as Schemas_DeleteBrokerResponseContent,
  DeleteConfigurationRequest as Schemas_DeleteConfigurationRequest,
  DeleteConfigurationResponseContent as Schemas_DeleteConfigurationResponseContent,
  DeleteTagsRequest as Schemas_DeleteTagsRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DescribeBrokerEngineTypesRequest as Schemas_DescribeBrokerEngineTypesRequest,
  DescribeBrokerEngineTypesResponseContent as Schemas_DescribeBrokerEngineTypesResponseContent,
  DescribeBrokerInstanceOptionsRequest as Schemas_DescribeBrokerInstanceOptionsRequest,
  DescribeBrokerInstanceOptionsResponseContent as Schemas_DescribeBrokerInstanceOptionsResponseContent,
  DescribeBrokerRequest as Schemas_DescribeBrokerRequest,
  DescribeBrokerResponseContent as Schemas_DescribeBrokerResponseContent,
  DescribeConfigurationRequest as Schemas_DescribeConfigurationRequest,
  DescribeConfigurationResponseContent as Schemas_DescribeConfigurationResponseContent,
  DescribeConfigurationRevisionRequest as Schemas_DescribeConfigurationRevisionRequest,
  DescribeConfigurationRevisionResponseContent as Schemas_DescribeConfigurationRevisionResponseContent,
  DescribeSharedResourcesRequest as Schemas_DescribeSharedResourcesRequest,
  DescribeSharedResourcesResponseContent as Schemas_DescribeSharedResourcesResponseContent,
  DescribeUserRequest as Schemas_DescribeUserRequest,
  DescribeUserResponseContent as Schemas_DescribeUserResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListBrokersRequest as Schemas_ListBrokersRequest,
  ListBrokersResponseContent as Schemas_ListBrokersResponseContent,
  ListConfigurationRevisionsRequest as Schemas_ListConfigurationRevisionsRequest,
  ListConfigurationRevisionsResponseContent as Schemas_ListConfigurationRevisionsResponseContent,
  ListConfigurationsRequest as Schemas_ListConfigurationsRequest,
  ListConfigurationsResponseContent as Schemas_ListConfigurationsResponseContent,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponseContent as Schemas_ListTagsResponseContent,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponseContent as Schemas_ListUsersResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PromoteRequest as Schemas_PromoteRequest,
  PromoteResponseContent as Schemas_PromoteResponseContent,
  RebootBrokerRequest as Schemas_RebootBrokerRequest,
  UnauthorizedException as Schemas_UnauthorizedException,
  UpdateBrokerRequest as Schemas_UpdateBrokerRequest,
  UpdateBrokerResponseContent as Schemas_UpdateBrokerResponseContent,
  UpdateConfigurationRequest as Schemas_UpdateConfigurationRequest,
  UpdateConfigurationResponseContent as Schemas_UpdateConfigurationResponseContent,
  UpdateUserRequest as Schemas_UpdateUserRequest,
} from "./schemas.js";

export const mqService: AwsServiceDefinition = {
  service: "com.amazonaws.mq#mq",
  version: "2017-11-27",
  protocol: "restJson1",
  signingName: "mq",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mq.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mq.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mq.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mq.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mq.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mq.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mq-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mq-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mq-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mq-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mq-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mq-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mq.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mq.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mq.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mq.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mq.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mq.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mq-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mq-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mq-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mq-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mq-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mq-fips.{region}.api.amazonwebservices.eu",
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

const mqErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const mqErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const mqErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const mqErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const mqErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const mqErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const createBrokerOperation = () =>
  ({
    name: "CreateBroker",
    method: "POST",
    path: "/v1/brokers",
    idempotencyTokens: ["creatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateBrokerRequest.mapFields(
        FxStruct_pick([
          "securityGroups",
          "dataReplicationPrimaryBrokerArn",
          "engineVersion",
          "storageType",
          "configuration",
          "authenticationStrategy",
          "maintenanceWindowStartTime",
          "storageSize",
          "hostInstanceType",
          "autoMinorVersionUpgrade",
          "logs",
          "users",
          "creatorRequestId",
          "subnetIds",
          "dataReplicationMode",
          "brokerName",
          "ldapServerMetadata",
          "deploymentMode",
          "engineType",
          "publiclyAccessible",
          "encryptionOptions",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateBrokerRequest,
    output: Schemas_CreateBrokerResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorUnauthorizedException,
    ],
  }) as const;

const createConfigurationOperation = () =>
  ({
    name: "CreateConfiguration",
    method: "POST",
    path: "/v1/configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfigurationRequest.mapFields(
        FxStruct_pick([
          "engineVersion",
          "authenticationStrategy",
          "engineType",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationRequest,
    output: Schemas_CreateConfigurationResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
    ],
  }) as const;

const createTagsOperation = () =>
  ({
    name: "CreateTags",
    method: "POST",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_CreateTagsRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_CreateTagsRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_CreateTagsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/v1/brokers/:BrokerId/users/:Username",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick(["BrokerId", "Username"]),
      ),
      payload: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick([
          "replicationUser",
          "groups",
          "consoleAccess",
          "password",
        ]),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const deleteBrokerOperation = () =>
  ({
    name: "DeleteBroker",
    method: "DELETE",
    path: "/v1/brokers/:BrokerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBrokerRequest.mapFields(
        FxStruct_pick(["BrokerId"]),
      ),
    },
    input: Schemas_DeleteBrokerRequest,
    output: Schemas_DeleteBrokerResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const deleteConfigurationOperation = () =>
  ({
    name: "DeleteConfiguration",
    method: "DELETE",
    path: "/v1/configurations/:ConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationId"]),
      ),
    },
    input: Schemas_DeleteConfigurationRequest,
    output: Schemas_DeleteConfigurationResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "DELETE",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteTagsRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_DeleteTagsRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_DeleteTagsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "DELETE",
    path: "/v1/brokers/:BrokerId/users/:Username",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteUserRequest.mapFields(
        FxStruct_pick(["BrokerId", "Username"]),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const describeBrokerOperation = () =>
  ({
    name: "DescribeBroker",
    method: "GET",
    path: "/v1/brokers/:BrokerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBrokerRequest.mapFields(
        FxStruct_pick(["BrokerId"]),
      ),
    },
    input: Schemas_DescribeBrokerRequest,
    output: Schemas_DescribeBrokerResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const describeBrokerEngineTypesOperation = () =>
  ({
    name: "DescribeBrokerEngineTypes",
    method: "GET",
    path: "/v1/broker-engine-types",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeBrokerEngineTypesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "EngineType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          EngineType: "engineType",
        }),
      ),
    },
    input: Schemas_DescribeBrokerEngineTypesRequest,
    output: Schemas_DescribeBrokerEngineTypesResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
    ],
  }) as const;

const describeBrokerInstanceOptionsOperation = () =>
  ({
    name: "DescribeBrokerInstanceOptions",
    method: "GET",
    path: "/v1/broker-instance-options",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeBrokerInstanceOptionsRequest.mapFields(
        FxStruct_pick([
          "StorageType",
          "NextToken",
          "MaxResults",
          "EngineType",
          "HostInstanceType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          StorageType: "storageType",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          EngineType: "engineType",
          HostInstanceType: "hostInstanceType",
        }),
      ),
    },
    input: Schemas_DescribeBrokerInstanceOptionsRequest,
    output: Schemas_DescribeBrokerInstanceOptionsResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
    ],
  }) as const;

const describeConfigurationOperation = () =>
  ({
    name: "DescribeConfiguration",
    method: "GET",
    path: "/v1/configurations/:ConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationId"]),
      ),
    },
    input: Schemas_DescribeConfigurationRequest,
    output: Schemas_DescribeConfigurationResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const describeConfigurationRevisionOperation = () =>
  ({
    name: "DescribeConfigurationRevision",
    method: "GET",
    path: "/v1/configurations/:ConfigurationId/revisions/:ConfigurationRevision",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeConfigurationRevisionRequest.mapFields(
        FxStruct_pick(["ConfigurationRevision", "ConfigurationId"]),
      ),
    },
    input: Schemas_DescribeConfigurationRevisionRequest,
    output: Schemas_DescribeConfigurationRevisionResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const describeSharedResourcesOperation = () =>
  ({
    name: "DescribeSharedResources",
    method: "GET",
    path: "/v1/brokers/:BrokerId/shared-resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSharedResourcesRequest.mapFields(
        FxStruct_pick(["BrokerId"]),
      ),
      query: Schemas_DescribeSharedResourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeSharedResourcesRequest,
    output: Schemas_DescribeSharedResourcesResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "GET",
    path: "/v1/brokers/:BrokerId/users/:Username",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeUserRequest.mapFields(
        FxStruct_pick(["BrokerId", "Username"]),
      ),
    },
    input: Schemas_DescribeUserRequest,
    output: Schemas_DescribeUserResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const listBrokersOperation = () =>
  ({
    name: "ListBrokers",
    method: "GET",
    path: "/v1/brokers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBrokersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListBrokersRequest,
    output: Schemas_ListBrokersResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
    ],
  }) as const;

const listConfigurationRevisionsOperation = () =>
  ({
    name: "ListConfigurationRevisions",
    method: "GET",
    path: "/v1/configurations/:ConfigurationId/revisions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConfigurationRevisionsRequest.mapFields(
        FxStruct_pick(["ConfigurationId"]),
      ),
      query: Schemas_ListConfigurationRevisionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListConfigurationRevisionsRequest,
    output: Schemas_ListConfigurationRevisionsResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const listConfigurationsOperation = () =>
  ({
    name: "ListConfigurations",
    method: "GET",
    path: "/v1/configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListConfigurationsRequest,
    output: Schemas_ListConfigurationsResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsRequest.mapFields(FxStruct_pick(["ResourceArn"])),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "GET",
    path: "/v1/brokers/:BrokerId/users",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListUsersRequest.mapFields(FxStruct_pick(["BrokerId"])),
      query: Schemas_ListUsersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListUsersRequest,
    output: Schemas_ListUsersResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const promoteOperation = () =>
  ({
    name: "Promote",
    method: "POST",
    path: "/v1/brokers/:BrokerId/promote",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PromoteRequest.mapFields(FxStruct_pick(["BrokerId"])),
      payload: Schemas_PromoteRequest.mapFields(FxStruct_pick(["mode"])),
    },
    input: Schemas_PromoteRequest,
    output: Schemas_PromoteResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const rebootBrokerOperation = () =>
  ({
    name: "RebootBroker",
    method: "POST",
    path: "/v1/brokers/:BrokerId/reboot",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RebootBrokerRequest.mapFields(
        FxStruct_pick(["BrokerId"]),
      ),
    },
    input: Schemas_RebootBrokerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mqErrorBadRequestException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const updateBrokerOperation = () =>
  ({
    name: "UpdateBroker",
    method: "PUT",
    path: "/v1/brokers/:BrokerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBrokerRequest.mapFields(
        FxStruct_pick(["BrokerId"]),
      ),
      payload: Schemas_UpdateBrokerRequest.mapFields(
        FxStruct_pick([
          "securityGroups",
          "engineVersion",
          "configuration",
          "authenticationStrategy",
          "maintenanceWindowStartTime",
          "storageSize",
          "hostInstanceType",
          "autoMinorVersionUpgrade",
          "logs",
          "dataReplicationMode",
          "ldapServerMetadata",
          "resourceShareArns",
        ]),
      ),
    },
    input: Schemas_UpdateBrokerRequest,
    output: Schemas_UpdateBrokerResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const updateConfigurationOperation = () =>
  ({
    name: "UpdateConfiguration",
    method: "PUT",
    path: "/v1/configurations/:ConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationId"]),
      ),
      payload: Schemas_UpdateConfigurationRequest.mapFields(
        FxStruct_pick(["description", "data"]),
      ),
    },
    input: Schemas_UpdateConfigurationRequest,
    output: Schemas_UpdateConfigurationResponseContent,
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "PUT",
    path: "/v1/brokers/:BrokerId/users/:Username",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["BrokerId", "Username"]),
      ),
      payload: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick([
          "replicationUser",
          "groups",
          "consoleAccess",
          "password",
        ]),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mqErrorBadRequestException,
      mqErrorConflictException,
      mqErrorForbiddenException,
      mqErrorInternalServerErrorException,
      mqErrorNotFoundException,
    ],
  }) as const;

/** Creates a broker. Note: This API is asynchronous. */
export const makeCreateBroker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(createBrokerOperation()),
  );

/** Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version). */
export const makeCreateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(createConfigurationOperation()),
  );

/** Add a tag to a resource. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(createTagsOperation()),
  );

/** Creates an ActiveMQ user. Success means AWS accepted the request. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(createUserOperation()),
  );

/** Deletes a broker. Note: This API is asynchronous. */
export const makeDeleteBroker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(deleteBrokerOperation()),
  );

/** Deletes the specified configuration. */
export const makeDeleteConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(deleteConfigurationOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(deleteTagsOperation()),
  );

/** Deletes an ActiveMQ user. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(deleteUserOperation()),
  );

/** Returns information about the specified broker. */
export const makeDescribeBroker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeBrokerOperation()),
  );

/** Describe available engine types and versions. */
export const makeDescribeBrokerEngineTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeBrokerEngineTypesOperation()),
  );

/** Describe available broker instance options. */
export const makeDescribeBrokerInstanceOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeBrokerInstanceOptionsOperation()),
  );

/** Returns information about the specified configuration. */
export const makeDescribeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeConfigurationOperation()),
  );

/** Returns the specified configuration revision for the specified configuration. */
export const makeDescribeConfigurationRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeConfigurationRevisionOperation()),
  );

/** Returns the resources shared to a broker. This call returns one page. Use describeSharedResourcesPages to read subsequent pages. */
export const makeDescribeSharedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeSharedResourcesOperation()),
  );

/** Returns information about an ActiveMQ user. */
export const makeDescribeUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(describeUserOperation()),
  );

/** Returns a list of all brokers. This call returns one page. Use listBrokersPages to read subsequent pages. */
export const makeListBrokers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(listBrokersOperation()),
  );

/** Returns a list of all revisions for the specified configuration. */
export const makeListConfigurationRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(listConfigurationRevisionsOperation()),
  );

/** Returns a list of all configurations. */
export const makeListConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(listConfigurationsOperation()),
  );

/** Lists tags for a resource. */
export const makeListTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(listTagsOperation()),
  );

/** Returns a list of all ActiveMQ users. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(listUsersOperation()),
  );

/** Promotes a data replication replica broker to the primary broker role. */
export const makePromote = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(promoteOperation()),
  );

/** Reboots a broker. Note: This API is asynchronous. Success means AWS accepted the request. */
export const makeRebootBroker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(rebootBrokerOperation()),
  );

/** Adds a pending configuration change to a broker. */
export const makeUpdateBroker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(updateBrokerOperation()),
  );

/** Updates the specified configuration. */
export const makeUpdateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(updateConfigurationOperation()),
  );

/** Updates the information for an ActiveMQ user. Success means AWS accepted the request. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mqService)(updateUserOperation()),
  );

/** The makeMqClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMqClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(mqService);
  const bindOperationPages = aws.bindOperationPages(mqService);
  const describeSharedResourcesOperationDefinition =
    describeSharedResourcesOperation();
  const listBrokersOperationDefinition = listBrokersOperation();
  return {
    /** Creates a broker. Note: This API is asynchronous. */
    createBroker: bindOperation(createBrokerOperation()),
    /** Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version). */
    createConfiguration: bindOperation(createConfigurationOperation()),
    /** Add a tag to a resource. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation()),
    /** Creates an ActiveMQ user. Success means AWS accepted the request. */
    createUser: bindOperation(createUserOperation()),
    /** Deletes a broker. Note: This API is asynchronous. */
    deleteBroker: bindOperation(deleteBrokerOperation()),
    /** Deletes the specified configuration. */
    deleteConfiguration: bindOperation(deleteConfigurationOperation()),
    /** Removes a tag from a resource. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation()),
    /** Deletes an ActiveMQ user. Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation()),
    /** Returns information about the specified broker. */
    describeBroker: bindOperation(describeBrokerOperation()),
    /** Describe available engine types and versions. */
    describeBrokerEngineTypes: bindOperation(
      describeBrokerEngineTypesOperation(),
    ),
    /** Describe available broker instance options. */
    describeBrokerInstanceOptions: bindOperation(
      describeBrokerInstanceOptionsOperation(),
    ),
    /** Returns information about the specified configuration. */
    describeConfiguration: bindOperation(describeConfigurationOperation()),
    /** Returns the specified configuration revision for the specified configuration. */
    describeConfigurationRevision: bindOperation(
      describeConfigurationRevisionOperation(),
    ),
    /** Returns the resources shared to a broker. This call returns one page. Use describeSharedResourcesPages to read subsequent pages. */
    describeSharedResources: bindOperation(
      describeSharedResourcesOperationDefinition,
    ),
    /** Returns information about an ActiveMQ user. */
    describeUser: bindOperation(describeUserOperation()),
    /** Returns a list of all brokers. This call returns one page. Use listBrokersPages to read subsequent pages. */
    listBrokers: bindOperation(listBrokersOperationDefinition),
    /** Returns a list of all revisions for the specified configuration. */
    listConfigurationRevisions: bindOperation(
      listConfigurationRevisionsOperation(),
    ),
    /** Returns a list of all configurations. */
    listConfigurations: bindOperation(listConfigurationsOperation()),
    /** Lists tags for a resource. */
    listTags: bindOperation(listTagsOperation()),
    /** Returns a list of all ActiveMQ users. */
    listUsers: bindOperation(listUsersOperation()),
    /** Promotes a data replication replica broker to the primary broker role. */
    promote: bindOperation(promoteOperation()),
    /** Reboots a broker. Note: This API is asynchronous. Success means AWS accepted the request. */
    rebootBroker: bindOperation(rebootBrokerOperation()),
    /** Adds a pending configuration change to a broker. */
    updateBroker: bindOperation(updateBrokerOperation()),
    /** Updates the specified configuration. */
    updateConfiguration: bindOperation(updateConfigurationOperation()),
    /** Updates the information for an ActiveMQ user. Success means AWS accepted the request. */
    updateUser: bindOperation(updateUserOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSharedResourcesPages: bindOperationPages(
      describeSharedResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBrokersPages: bindOperationPages(listBrokersOperationDefinition),
  };
});
