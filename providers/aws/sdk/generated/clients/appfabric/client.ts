import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchGetUserAccessTasksRequest,
  BatchGetUserAccessTasksResponseContent,
  ConflictException,
  ConnectAppAuthorizationRequest,
  ConnectAppAuthorizationResponseContent,
  CreateAppAuthorizationRequest,
  CreateAppAuthorizationResponseContent,
  CreateAppBundleRequest,
  CreateAppBundleResponseContent,
  CreateIngestionDestinationRequest,
  CreateIngestionDestinationResponseContent,
  CreateIngestionRequest,
  CreateIngestionResponseContent,
  DeleteAppAuthorizationRequest,
  DeleteAppBundleRequest,
  DeleteIngestionDestinationRequest,
  DeleteIngestionRequest,
  GetAppAuthorizationRequest,
  GetAppAuthorizationResponseContent,
  GetAppBundleRequest,
  GetAppBundleResponseContent,
  GetIngestionDestinationRequest,
  GetIngestionDestinationResponseContent,
  GetIngestionRequest,
  GetIngestionResponseContent,
  InternalServerException,
  ListAppAuthorizationsRequest,
  ListAppAuthorizationsResponseContent,
  ListAppBundlesRequest,
  ListAppBundlesResponseContent,
  ListIngestionDestinationsRequest,
  ListIngestionDestinationsResponseContent,
  ListIngestionsRequest,
  ListIngestionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartIngestionRequest,
  StartUserAccessTasksRequest,
  StartUserAccessTasksResponseContent,
  StopIngestionRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAppAuthorizationRequest,
  UpdateAppAuthorizationResponseContent,
  UpdateIngestionDestinationRequest,
  UpdateIngestionDestinationResponseContent,
  ValidationException,
} from "./schemas.js";

export const appFabricService: AwsServiceDefinition = {
  service: "com.amazonaws.appfabric#FabricFrontEndService",
  version: "2023-05-19",
  protocol: "restJson1",
  signingName: "appfabric",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric-fips.{region}.api.amazonwebservices.eu",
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

const appFabricErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const appFabricErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const appFabricErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const appFabricErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const appFabricErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const appFabricErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const appFabricErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const batchGetUserAccessTasksOperation = () =>
  ({
    name: "BatchGetUserAccessTasks",
    method: "POST",
    path: "/useraccess/batchget",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetUserAccessTasksRequest.mapFields(
        pick(["taskIdList", "appBundleIdentifier"]),
      ),
    },
    input: BatchGetUserAccessTasksRequest,
    output: BatchGetUserAccessTasksResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const connectAppAuthorizationOperation = () =>
  ({
    name: "ConnectAppAuthorization",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier/connect",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ConnectAppAuthorizationRequest.mapFields(
        pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
      payload: ConnectAppAuthorizationRequest.mapFields(pick(["authRequest"])),
    },
    input: ConnectAppAuthorizationRequest,
    output: ConnectAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createAppAuthorizationOperation = () =>
  ({
    name: "CreateAppAuthorization",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/appauthorizations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateAppAuthorizationRequest.mapFields(
        pick(["appBundleIdentifier"]),
      ),
      payload: CreateAppAuthorizationRequest.mapFields(
        pick([
          "app",
          "credential",
          "clientToken",
          "authType",
          "tenant",
          "tags",
        ]),
      ),
    },
    input: CreateAppAuthorizationRequest,
    output: CreateAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createAppBundleOperation = () =>
  ({
    name: "CreateAppBundle",
    method: "POST",
    path: "/appbundles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateAppBundleRequest.mapFields(
        pick(["clientToken", "customerManagedKeyIdentifier", "tags"]),
      ),
    },
    input: CreateAppBundleRequest,
    output: CreateAppBundleResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createIngestionOperation = () =>
  ({
    name: "CreateIngestion",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateIngestionRequest.mapFields(pick(["appBundleIdentifier"])),
      payload: CreateIngestionRequest.mapFields(
        pick(["app", "clientToken", "tenantId", "ingestionType", "tags"]),
      ),
    },
    input: CreateIngestionRequest,
    output: CreateIngestionResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createIngestionDestinationOperation = () =>
  ({
    name: "CreateIngestionDestination",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateIngestionDestinationRequest.mapFields(
        pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
      payload: CreateIngestionDestinationRequest.mapFields(
        pick([
          "processingConfiguration",
          "destinationConfiguration",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: CreateIngestionDestinationRequest,
    output: CreateIngestionDestinationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteAppAuthorizationOperation = () =>
  ({
    name: "DeleteAppAuthorization",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAppAuthorizationRequest.mapFields(
        pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
    },
    input: DeleteAppAuthorizationRequest,
    output: Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteAppBundleOperation = () =>
  ({
    name: "DeleteAppBundle",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAppBundleRequest.mapFields(pick(["appBundleIdentifier"])),
    },
    input: DeleteAppBundleRequest,
    output: Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteIngestionOperation = () =>
  ({
    name: "DeleteIngestion",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIngestionRequest.mapFields(
        pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: DeleteIngestionRequest,
    output: Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteIngestionDestinationOperation = () =>
  ({
    name: "DeleteIngestionDestination",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations/:ingestionDestinationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIngestionDestinationRequest.mapFields(
        pick([
          "ingestionIdentifier",
          "ingestionDestinationIdentifier",
          "appBundleIdentifier",
        ]),
      ),
    },
    input: DeleteIngestionDestinationRequest,
    output: Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getAppAuthorizationOperation = () =>
  ({
    name: "GetAppAuthorization",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppAuthorizationRequest.mapFields(
        pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
    },
    input: GetAppAuthorizationRequest,
    output: GetAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getAppBundleOperation = () =>
  ({
    name: "GetAppBundle",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppBundleRequest.mapFields(pick(["appBundleIdentifier"])),
    },
    input: GetAppBundleRequest,
    output: GetAppBundleResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getIngestionOperation = () =>
  ({
    name: "GetIngestion",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIngestionRequest.mapFields(
        pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: GetIngestionRequest,
    output: GetIngestionResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getIngestionDestinationOperation = () =>
  ({
    name: "GetIngestionDestination",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations/:ingestionDestinationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIngestionDestinationRequest.mapFields(
        pick([
          "ingestionIdentifier",
          "ingestionDestinationIdentifier",
          "appBundleIdentifier",
        ]),
      ),
    },
    input: GetIngestionDestinationRequest,
    output: GetIngestionDestinationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listAppAuthorizationsOperation = () =>
  ({
    name: "ListAppAuthorizations",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/appauthorizations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAppAuthorizationsRequest.mapFields(
        pick(["appBundleIdentifier"]),
      ),
      query: ListAppAuthorizationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAppAuthorizationsRequest,
    output: ListAppAuthorizationsResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listAppBundlesOperation = () =>
  ({
    name: "ListAppBundles",
    method: "GET",
    path: "/appbundles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAppBundlesRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListAppBundlesRequest,
    output: ListAppBundlesResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listIngestionDestinationsOperation = () =>
  ({
    name: "ListIngestionDestinations",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIngestionDestinationsRequest.mapFields(
        pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
      query: ListIngestionDestinationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListIngestionDestinationsRequest,
    output: ListIngestionDestinationsResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listIngestionsOperation = () =>
  ({
    name: "ListIngestions",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIngestionsRequest.mapFields(pick(["appBundleIdentifier"])),
      query: ListIngestionsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListIngestionsRequest,
    output: ListIngestionsResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const startIngestionOperation = () =>
  ({
    name: "StartIngestion",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartIngestionRequest.mapFields(
        pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: StartIngestionRequest,
    output: Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const startUserAccessTasksOperation = () =>
  ({
    name: "StartUserAccessTasks",
    method: "POST",
    path: "/useraccess/start",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: StartUserAccessTasksRequest.mapFields(
        pick(["appBundleIdentifier", "email"]),
      ),
    },
    input: StartUserAccessTasksRequest,
    output: StartUserAccessTasksResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const stopIngestionOperation = () =>
  ({
    name: "StopIngestion",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopIngestionRequest.mapFields(
        pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: StopIngestionRequest,
    output: Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const updateAppAuthorizationOperation = () =>
  ({
    name: "UpdateAppAuthorization",
    method: "PATCH",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAppAuthorizationRequest.mapFields(
        pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
      payload: UpdateAppAuthorizationRequest.mapFields(
        pick(["credential", "tenant"]),
      ),
    },
    input: UpdateAppAuthorizationRequest,
    output: UpdateAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const updateIngestionDestinationOperation = () =>
  ({
    name: "UpdateIngestionDestination",
    method: "PATCH",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations/:ingestionDestinationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIngestionDestinationRequest.mapFields(
        pick([
          "ingestionIdentifier",
          "ingestionDestinationIdentifier",
          "appBundleIdentifier",
        ]),
      ),
      payload: UpdateIngestionDestinationRequest.mapFields(
        pick(["destinationConfiguration"]),
      ),
    },
    input: UpdateIngestionDestinationRequest,
    output: UpdateIngestionDestinationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

/** Gets user access details in a batch request. */
export const makeBatchGetUserAccessTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(batchGetUserAccessTasksOperation()),
  );

/** Establishes a connection between Amazon Web Services AppFabric and an application, which allows AppFabric to call the APIs of the application. */
export const makeConnectAppAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(connectAppAuthorizationOperation()),
  );

/** Creates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
export const makeCreateAppAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createAppAuthorizationOperation()),
  );

/** Creates an app bundle to collect data from an application using AppFabric. */
export const makeCreateAppBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createAppBundleOperation()),
  );

/** Creates a data ingestion for an application. */
export const makeCreateIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createIngestionOperation()),
  );

/** Creates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
export const makeCreateIngestionDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createIngestionDestinationOperation()),
  );

/** Deletes an app authorization. You must delete the associated ingestion before you can delete an app authorization. Success means AWS accepted the request. */
export const makeDeleteAppAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteAppAuthorizationOperation()),
  );

/** Deletes an app bundle. You must delete all associated app authorizations before you can delete an app bundle. Success means AWS accepted the request. */
export const makeDeleteAppBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteAppBundleOperation()),
  );

/** Deletes an ingestion. You must stop (disable) the ingestion and you must delete all associated ingestion destinations before you can delete an app ingestion. Success means AWS accepted the request. */
export const makeDeleteIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteIngestionOperation()),
  );

/** Deletes an ingestion destination. Success means AWS accepted the request. */
export const makeDeleteIngestionDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteIngestionDestinationOperation()),
  );

/** Returns information about an app authorization. */
export const makeGetAppAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getAppAuthorizationOperation()),
  );

/** Returns information about an app bundle. */
export const makeGetAppBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getAppBundleOperation()),
  );

/** Returns information about an ingestion. */
export const makeGetIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getIngestionOperation()),
  );

/** Returns information about an ingestion destination. */
export const makeGetIngestionDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getIngestionDestinationOperation()),
  );

/** Returns a list of all app authorizations configured for an app bundle. This call returns one page. Use listAppAuthorizationsPages to read subsequent pages. */
export const makeListAppAuthorizations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listAppAuthorizationsOperation()),
  );

/** Returns a list of app bundles. This call returns one page. Use listAppBundlesPages to read subsequent pages. */
export const makeListAppBundles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listAppBundlesOperation()),
  );

/** Returns a list of all ingestion destinations configured for an ingestion. This call returns one page. Use listIngestionDestinationsPages to read subsequent pages. */
export const makeListIngestionDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listIngestionDestinationsOperation()),
  );

/** Returns a list of all ingestions configured for an app bundle. This call returns one page. Use listIngestionsPages to read subsequent pages. */
export const makeListIngestions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listIngestionsOperation()),
  );

/** Returns a list of tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listTagsForResourceOperation()),
  );

/** Starts (enables) an ingestion, which collects data from an application. Success means AWS accepted the request. */
export const makeStartIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(startIngestionOperation()),
  );

/** Starts the tasks to search user access status for a specific email address. */
export const makeStartUserAccessTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(startUserAccessTasksOperation()),
  );

/** Stops (disables) an ingestion. Success means AWS accepted the request. */
export const makeStopIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(stopIngestionOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(untagResourceOperation()),
  );

/** Updates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
export const makeUpdateAppAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(updateAppAuthorizationOperation()),
  );

/** Updates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
export const makeUpdateIngestionDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(updateIngestionDestinationOperation()),
  );

/** The makeAppFabricClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppFabricClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(appFabricService);
  const bindOperationPages = aws.bindOperationPages(appFabricService);
  const listAppAuthorizationsOperationDefinition =
    listAppAuthorizationsOperation();
  const listAppBundlesOperationDefinition = listAppBundlesOperation();
  const listIngestionDestinationsOperationDefinition =
    listIngestionDestinationsOperation();
  const listIngestionsOperationDefinition = listIngestionsOperation();
  return {
    /** Gets user access details in a batch request. */
    batchGetUserAccessTasks: bindOperation(batchGetUserAccessTasksOperation()),
    /** Establishes a connection between Amazon Web Services AppFabric and an application, which allows AppFabric to call the APIs of the application. */
    connectAppAuthorization: bindOperation(connectAppAuthorizationOperation()),
    /** Creates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
    createAppAuthorization: bindOperation(createAppAuthorizationOperation()),
    /** Creates an app bundle to collect data from an application using AppFabric. */
    createAppBundle: bindOperation(createAppBundleOperation()),
    /** Creates a data ingestion for an application. */
    createIngestion: bindOperation(createIngestionOperation()),
    /** Creates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
    createIngestionDestination: bindOperation(
      createIngestionDestinationOperation(),
    ),
    /** Deletes an app authorization. You must delete the associated ingestion before you can delete an app authorization. Success means AWS accepted the request. */
    deleteAppAuthorization: bindOperation(deleteAppAuthorizationOperation()),
    /** Deletes an app bundle. You must delete all associated app authorizations before you can delete an app bundle. Success means AWS accepted the request. */
    deleteAppBundle: bindOperation(deleteAppBundleOperation()),
    /** Deletes an ingestion. You must stop (disable) the ingestion and you must delete all associated ingestion destinations before you can delete an app ingestion. Success means AWS accepted the request. */
    deleteIngestion: bindOperation(deleteIngestionOperation()),
    /** Deletes an ingestion destination. Success means AWS accepted the request. */
    deleteIngestionDestination: bindOperation(
      deleteIngestionDestinationOperation(),
    ),
    /** Returns information about an app authorization. */
    getAppAuthorization: bindOperation(getAppAuthorizationOperation()),
    /** Returns information about an app bundle. */
    getAppBundle: bindOperation(getAppBundleOperation()),
    /** Returns information about an ingestion. */
    getIngestion: bindOperation(getIngestionOperation()),
    /** Returns information about an ingestion destination. */
    getIngestionDestination: bindOperation(getIngestionDestinationOperation()),
    /** Returns a list of all app authorizations configured for an app bundle. This call returns one page. Use listAppAuthorizationsPages to read subsequent pages. */
    listAppAuthorizations: bindOperation(
      listAppAuthorizationsOperationDefinition,
    ),
    /** Returns a list of app bundles. This call returns one page. Use listAppBundlesPages to read subsequent pages. */
    listAppBundles: bindOperation(listAppBundlesOperationDefinition),
    /** Returns a list of all ingestion destinations configured for an ingestion. This call returns one page. Use listIngestionDestinationsPages to read subsequent pages. */
    listIngestionDestinations: bindOperation(
      listIngestionDestinationsOperationDefinition,
    ),
    /** Returns a list of all ingestions configured for an app bundle. This call returns one page. Use listIngestionsPages to read subsequent pages. */
    listIngestions: bindOperation(listIngestionsOperationDefinition),
    /** Returns a list of tags for a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Starts (enables) an ingestion, which collects data from an application. Success means AWS accepted the request. */
    startIngestion: bindOperation(startIngestionOperation()),
    /** Starts the tasks to search user access status for a specific email address. */
    startUserAccessTasks: bindOperation(startUserAccessTasksOperation()),
    /** Stops (disables) an ingestion. Success means AWS accepted the request. */
    stopIngestion: bindOperation(stopIngestionOperation()),
    /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag or tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
    updateAppAuthorization: bindOperation(updateAppAuthorizationOperation()),
    /** Updates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
    updateIngestionDestination: bindOperation(
      updateIngestionDestinationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppAuthorizationsPages: bindOperationPages(
      listAppAuthorizationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppBundlesPages: bindOperationPages(listAppBundlesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIngestionDestinationsPages: bindOperationPages(
      listIngestionDestinationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIngestionsPages: bindOperationPages(listIngestionsOperationDefinition),
  };
});
