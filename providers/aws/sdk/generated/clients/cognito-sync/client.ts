import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AlreadyStreamedException as Schemas_AlreadyStreamedException,
  BulkPublishRequest as Schemas_BulkPublishRequest,
  BulkPublishResponseContent as Schemas_BulkPublishResponseContent,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteDatasetResponseContent as Schemas_DeleteDatasetResponseContent,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponseContent as Schemas_DescribeDatasetResponseContent,
  DescribeIdentityPoolUsageRequest as Schemas_DescribeIdentityPoolUsageRequest,
  DescribeIdentityPoolUsageResponseContent as Schemas_DescribeIdentityPoolUsageResponseContent,
  DescribeIdentityUsageRequest as Schemas_DescribeIdentityUsageRequest,
  DescribeIdentityUsageResponseContent as Schemas_DescribeIdentityUsageResponseContent,
  DuplicateRequestException as Schemas_DuplicateRequestException,
  GetBulkPublishDetailsRequest as Schemas_GetBulkPublishDetailsRequest,
  GetBulkPublishDetailsResponseContent as Schemas_GetBulkPublishDetailsResponseContent,
  GetCognitoEventsRequest as Schemas_GetCognitoEventsRequest,
  GetCognitoEventsResponseContent as Schemas_GetCognitoEventsResponseContent,
  GetIdentityPoolConfigurationRequest as Schemas_GetIdentityPoolConfigurationRequest,
  GetIdentityPoolConfigurationResponseContent as Schemas_GetIdentityPoolConfigurationResponseContent,
  InternalErrorException as Schemas_InternalErrorException,
  InvalidConfigurationException as Schemas_InvalidConfigurationException,
  InvalidLambdaFunctionOutputException as Schemas_InvalidLambdaFunctionOutputException,
  InvalidParameterException as Schemas_InvalidParameterException,
  LambdaThrottledException as Schemas_LambdaThrottledException,
  LimitExceededException as Schemas_LimitExceededException,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponseContent as Schemas_ListDatasetsResponseContent,
  ListIdentityPoolUsageRequest as Schemas_ListIdentityPoolUsageRequest,
  ListIdentityPoolUsageResponseContent as Schemas_ListIdentityPoolUsageResponseContent,
  ListRecordsRequest as Schemas_ListRecordsRequest,
  ListRecordsResponseContent as Schemas_ListRecordsResponseContent,
  NotAuthorizedException as Schemas_NotAuthorizedException,
  RegisterDeviceRequest as Schemas_RegisterDeviceRequest,
  RegisterDeviceResponseContent as Schemas_RegisterDeviceResponseContent,
  ResourceConflictException as Schemas_ResourceConflictException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SetCognitoEventsRequest as Schemas_SetCognitoEventsRequest,
  SetIdentityPoolConfigurationRequest as Schemas_SetIdentityPoolConfigurationRequest,
  SetIdentityPoolConfigurationResponseContent as Schemas_SetIdentityPoolConfigurationResponseContent,
  SubscribeToDatasetRequest as Schemas_SubscribeToDatasetRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UnsubscribeFromDatasetRequest as Schemas_UnsubscribeFromDatasetRequest,
  UpdateRecordsRequest as Schemas_UpdateRecordsRequest,
  UpdateRecordsResponseContent as Schemas_UpdateRecordsResponseContent,
} from "./schemas.js";

export const cognitoSyncService: AwsServiceDefinition = {
  service: "com.amazonaws.cognitosync#AWSCognitoSyncService",
  version: "2014-06-30",
  protocol: "restJson1",
  signingName: "cognito-sync",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-sync.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-sync.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-sync.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-sync.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-sync.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-sync.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-sync-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-sync-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-sync-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-sync-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-sync-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-sync-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-sync.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-sync.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-sync.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-sync.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-sync.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-sync.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-sync-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-sync-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-sync-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-sync-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-sync-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-sync-fips.{region}.api.amazonwebservices.eu",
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

const cognitoSyncErrorAlreadyStreamedException = {
  name: "AlreadyStreamedException",
  code: "AlreadyStreamed",
  retryable: null,
  schema: Schemas_AlreadyStreamedException,
};

const cognitoSyncErrorDuplicateRequestException = {
  name: "DuplicateRequestException",
  code: "DuplicateRequest",
  retryable: null,
  schema: Schemas_DuplicateRequestException,
};

const cognitoSyncErrorInternalErrorException = {
  name: "InternalErrorException",
  code: "InternalError",
  retryable: null,
  schema: Schemas_InternalErrorException,
};

const cognitoSyncErrorInvalidParameterException = {
  name: "InvalidParameterException",
  code: "InvalidParameter",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const cognitoSyncErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  code: "NotAuthorizedError",
  retryable: null,
  schema: Schemas_NotAuthorizedException,
};

const cognitoSyncErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFound",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cognitoSyncErrorResourceConflictException = {
  name: "ResourceConflictException",
  code: "ResourceConflict",
  retryable: null,
  schema: Schemas_ResourceConflictException,
};

const cognitoSyncErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  code: "TooManyRequests",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const cognitoSyncErrorInvalidConfigurationException = {
  name: "InvalidConfigurationException",
  code: "InvalidConfiguration",
  retryable: null,
  schema: Schemas_InvalidConfigurationException,
};

const cognitoSyncErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  code: "ConcurrentModification",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const cognitoSyncErrorInvalidLambdaFunctionOutputException = {
  name: "InvalidLambdaFunctionOutputException",
  code: "InvalidLambdaFunctionOutput",
  retryable: null,
  schema: Schemas_InvalidLambdaFunctionOutputException,
};

const cognitoSyncErrorLambdaThrottledException = {
  name: "LambdaThrottledException",
  code: "LambdaThrottled",
  retryable: null,
  schema: Schemas_LambdaThrottledException,
};

const cognitoSyncErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceeded",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const bulkPublishOperation = () =>
  ({
    name: "BulkPublish",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/bulkpublish",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BulkPublishRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
    },
    input: Schemas_BulkPublishRequest,
    output: Schemas_BulkPublishResponseContent,
    errors: [
      cognitoSyncErrorAlreadyStreamedException,
      cognitoSyncErrorDuplicateRequestException,
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "DELETE",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDatasetRequest.mapFields(
        FxStruct_pick(["DatasetName", "IdentityId", "IdentityPoolId"]),
      ),
    },
    input: Schemas_DeleteDatasetRequest,
    output: Schemas_DeleteDatasetResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceConflictException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "GET",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDatasetRequest.mapFields(
        FxStruct_pick(["DatasetName", "IdentityId", "IdentityPoolId"]),
      ),
    },
    input: Schemas_DescribeDatasetRequest,
    output: Schemas_DescribeDatasetResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const describeIdentityPoolUsageOperation = () =>
  ({
    name: "DescribeIdentityPoolUsage",
    method: "GET",
    path: "/identitypools/:IdentityPoolId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeIdentityPoolUsageRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
    },
    input: Schemas_DescribeIdentityPoolUsageRequest,
    output: Schemas_DescribeIdentityPoolUsageResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const describeIdentityUsageOperation = () =>
  ({
    name: "DescribeIdentityUsage",
    method: "GET",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeIdentityUsageRequest.mapFields(
        FxStruct_pick(["IdentityId", "IdentityPoolId"]),
      ),
    },
    input: Schemas_DescribeIdentityUsageRequest,
    output: Schemas_DescribeIdentityUsageResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const getBulkPublishDetailsOperation = () =>
  ({
    name: "GetBulkPublishDetails",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/getBulkPublishDetails",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBulkPublishDetailsRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
    },
    input: Schemas_GetBulkPublishDetailsRequest,
    output: Schemas_GetBulkPublishDetailsResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
    ],
  }) as const;

const getCognitoEventsOperation = () =>
  ({
    name: "GetCognitoEvents",
    method: "GET",
    path: "/identitypools/:IdentityPoolId/events",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCognitoEventsRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
    },
    input: Schemas_GetCognitoEventsRequest,
    output: Schemas_GetCognitoEventsResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const getIdentityPoolConfigurationOperation = () =>
  ({
    name: "GetIdentityPoolConfiguration",
    method: "GET",
    path: "/identitypools/:IdentityPoolId/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdentityPoolConfigurationRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
    },
    input: Schemas_GetIdentityPoolConfigurationRequest,
    output: Schemas_GetIdentityPoolConfigurationResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "GET",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDatasetsRequest.mapFields(
        FxStruct_pick(["IdentityId", "IdentityPoolId"]),
      ),
      query: Schemas_ListDatasetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDatasetsRequest,
    output: Schemas_ListDatasetsResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const listIdentityPoolUsageOperation = () =>
  ({
    name: "ListIdentityPoolUsage",
    method: "GET",
    path: "/identitypools",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListIdentityPoolUsageRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListIdentityPoolUsageRequest,
    output: Schemas_ListIdentityPoolUsageResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const listRecordsOperation = () =>
  ({
    name: "ListRecords",
    method: "GET",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecordsRequest.mapFields(
        FxStruct_pick(["DatasetName", "IdentityId", "IdentityPoolId"]),
      ),
      query: Schemas_ListRecordsRequest.mapFields(
        FxStruct_pick([
          "SyncSessionToken",
          "NextToken",
          "LastSyncCount",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SyncSessionToken: "syncSessionToken",
          NextToken: "nextToken",
          LastSyncCount: "lastSyncCount",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListRecordsRequest,
    output: Schemas_ListRecordsResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const registerDeviceOperation = () =>
  ({
    name: "RegisterDevice",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/identity/:IdentityId/device",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterDeviceRequest.mapFields(
        FxStruct_pick(["IdentityId", "IdentityPoolId"]),
      ),
      payload: Schemas_RegisterDeviceRequest.mapFields(
        FxStruct_pick(["Platform", "Token"]),
      ),
    },
    input: Schemas_RegisterDeviceRequest,
    output: Schemas_RegisterDeviceResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidConfigurationException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const setCognitoEventsOperation = () =>
  ({
    name: "SetCognitoEvents",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/events",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SetCognitoEventsRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
      payload: Schemas_SetCognitoEventsRequest.mapFields(
        FxStruct_pick(["Events"]),
      ),
    },
    input: Schemas_SetCognitoEventsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const setIdentityPoolConfigurationOperation = () =>
  ({
    name: "SetIdentityPoolConfiguration",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SetIdentityPoolConfigurationRequest.mapFields(
        FxStruct_pick(["IdentityPoolId"]),
      ),
      payload: Schemas_SetIdentityPoolConfigurationRequest.mapFields(
        FxStruct_pick(["PushSync", "CognitoStreams"]),
      ),
    },
    input: Schemas_SetIdentityPoolConfigurationRequest,
    output: Schemas_SetIdentityPoolConfigurationResponseContent,
    errors: [
      cognitoSyncErrorConcurrentModificationException,
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const subscribeToDatasetOperation = () =>
  ({
    name: "SubscribeToDataset",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SubscribeToDatasetRequest.mapFields(
        FxStruct_pick([
          "DatasetName",
          "DeviceId",
          "IdentityId",
          "IdentityPoolId",
        ]),
      ),
    },
    input: Schemas_SubscribeToDatasetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidConfigurationException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const unsubscribeFromDatasetOperation = () =>
  ({
    name: "UnsubscribeFromDataset",
    method: "DELETE",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UnsubscribeFromDatasetRequest.mapFields(
        FxStruct_pick([
          "DatasetName",
          "DeviceId",
          "IdentityId",
          "IdentityPoolId",
        ]),
      ),
    },
    input: Schemas_UnsubscribeFromDatasetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidConfigurationException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

const updateRecordsOperation = () =>
  ({
    name: "UpdateRecords",
    method: "POST",
    path: "/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecordsRequest.mapFields(
        FxStruct_pick(["DatasetName", "IdentityId", "IdentityPoolId"]),
      ),
      headers: Schemas_UpdateRecordsRequest.mapFields(
        FxStruct_pick(["ClientContext"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientContext: "x-amz-Client-Context",
        }),
      ),
      payload: Schemas_UpdateRecordsRequest.mapFields(
        FxStruct_pick(["SyncSessionToken", "RecordPatches", "DeviceId"]),
      ),
    },
    input: Schemas_UpdateRecordsRequest,
    output: Schemas_UpdateRecordsResponseContent,
    errors: [
      cognitoSyncErrorInternalErrorException,
      cognitoSyncErrorInvalidLambdaFunctionOutputException,
      cognitoSyncErrorInvalidParameterException,
      cognitoSyncErrorLambdaThrottledException,
      cognitoSyncErrorLimitExceededException,
      cognitoSyncErrorNotAuthorizedException,
      cognitoSyncErrorResourceConflictException,
      cognitoSyncErrorResourceNotFoundException,
      cognitoSyncErrorTooManyRequestsException,
    ],
  }) as const;

/** Initiates a bulk publish of all existing datasets for an Identity Pool to the configured stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an asynchronous request, customers can see the status of the request via the GetBulkPublishDetails operation. */
export const makeBulkPublish = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(bulkPublishOperation()),
  );

/** Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be undone. Datasets that this dataset was merged with will no longer report the merge. Any subsequent operation on this dataset will result in a ResourceNotFoundException. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(deleteDatasetOperation()),
  );

/** Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(describeDatasetOperation()),
  );

/** Gets usage details (for example, data storage) about a particular identity pool. */
export const makeDescribeIdentityPoolUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(describeIdentityPoolUsageOperation()),
  );

/** Gets usage information for an identity, including number of datasets and data usage. */
export const makeDescribeIdentityUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(describeIdentityUsageOperation()),
  );

/** Get the status of the last BulkPublish operation for an identity pool. */
export const makeGetBulkPublishDetails = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(getBulkPublishDetailsOperation()),
  );

/** Gets the events and the corresponding Lambda functions associated with an identity pool. */
export const makeGetCognitoEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(getCognitoEventsOperation()),
  );

/** Gets the configuration settings of an identity pool. */
export const makeGetIdentityPoolConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(
      getIdentityPoolConfigurationOperation(),
    ),
  );

/** Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. */
export const makeListDatasets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(listDatasetsOperation()),
  );

/** Gets a list of identity pools registered with Cognito. */
export const makeListIdentityPoolUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(listIdentityPoolUsageOperation()),
  );

/** Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. */
export const makeListRecords = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(listRecordsOperation()),
  );

/** Registers a device to receive push sync notifications. */
export const makeRegisterDevice = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(registerDeviceOperation()),
  );

/** Sets the AWS Lambda function for a given event type for an identity pool. This request only updates the key/value pair specified. Other key/values pairs are not updated. To remove a key value pair, pass a empty value for the particular key. Success means AWS accepted the request. */
export const makeSetCognitoEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(setCognitoEventsOperation()),
  );

/** Sets the necessary configuration for push sync. */
export const makeSetIdentityPoolConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(
      setIdentityPoolConfigurationOperation(),
    ),
  );

/** Subscribes to receive notifications when a dataset is modified by another device. Success means AWS accepted the request. */
export const makeSubscribeToDataset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(subscribeToDatasetOperation()),
  );

/** Unsubscribes from receiving notifications when a dataset is modified by another device. Success means AWS accepted the request. */
export const makeUnsubscribeFromDataset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(unsubscribeFromDatasetOperation()),
  );

/** Posts updates to records and adds and deletes records for a dataset and user. */
export const makeUpdateRecords = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cognitoSyncService)(updateRecordsOperation()),
  );

/** The makeCognitoSyncClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCognitoSyncClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cognitoSyncService);
    return {
      /** Initiates a bulk publish of all existing datasets for an Identity Pool to the configured stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an asynchronous request, customers can see the status of the request via the GetBulkPublishDetails operation. */
      bulkPublish: bindOperation(bulkPublishOperation()),
      /** Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be undone. Datasets that this dataset was merged with will no longer report the merge. Any subsequent operation on this dataset will result in a ResourceNotFoundException. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Gets usage details (for example, data storage) about a particular identity pool. */
      describeIdentityPoolUsage: bindOperation(
        describeIdentityPoolUsageOperation(),
      ),
      /** Gets usage information for an identity, including number of datasets and data usage. */
      describeIdentityUsage: bindOperation(describeIdentityUsageOperation()),
      /** Get the status of the last BulkPublish operation for an identity pool. */
      getBulkPublishDetails: bindOperation(getBulkPublishDetailsOperation()),
      /** Gets the events and the corresponding Lambda functions associated with an identity pool. */
      getCognitoEvents: bindOperation(getCognitoEventsOperation()),
      /** Gets the configuration settings of an identity pool. */
      getIdentityPoolConfiguration: bindOperation(
        getIdentityPoolConfigurationOperation(),
      ),
      /** Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. */
      listDatasets: bindOperation(listDatasetsOperation()),
      /** Gets a list of identity pools registered with Cognito. */
      listIdentityPoolUsage: bindOperation(listIdentityPoolUsageOperation()),
      /** Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data. */
      listRecords: bindOperation(listRecordsOperation()),
      /** Registers a device to receive push sync notifications. */
      registerDevice: bindOperation(registerDeviceOperation()),
      /** Sets the AWS Lambda function for a given event type for an identity pool. This request only updates the key/value pair specified. Other key/values pairs are not updated. To remove a key value pair, pass a empty value for the particular key. Success means AWS accepted the request. */
      setCognitoEvents: bindOperation(setCognitoEventsOperation()),
      /** Sets the necessary configuration for push sync. */
      setIdentityPoolConfiguration: bindOperation(
        setIdentityPoolConfigurationOperation(),
      ),
      /** Subscribes to receive notifications when a dataset is modified by another device. Success means AWS accepted the request. */
      subscribeToDataset: bindOperation(subscribeToDatasetOperation()),
      /** Unsubscribes from receiving notifications when a dataset is modified by another device. Success means AWS accepted the request. */
      unsubscribeFromDataset: bindOperation(unsubscribeFromDatasetOperation()),
      /** Posts updates to records and adds and deletes records for a dataset and user. */
      updateRecords: bindOperation(updateRecordsOperation()),
    };
  },
);
