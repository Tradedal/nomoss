import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  CreateNetworkConnectorRequest,
  CreateNetworkConnectorResponseContent,
  CreateRuntimeAliasRequest,
  CreateRuntimeAliasResponseContent,
  CreateRuntimeRequest,
  CreateRuntimeResponseContent,
  CreateRuntimeVersionRequest,
  CreateRuntimeVersionResponseContent,
  DeleteNetworkConnectorRequest,
  DeleteNetworkConnectorResponseContent,
  DeleteRuntimeAliasRequest,
  DeleteRuntimeRequest,
  DeleteRuntimeVersionRequest,
  GetNetworkConnectorRequest,
  GetNetworkConnectorResponseContent,
  GetRuntimeAliasRequest,
  GetRuntimeAliasResponseContent,
  GetRuntimeRequest,
  GetRuntimeResponseContent,
  GetRuntimeVersionRequest,
  GetRuntimeVersionResponseContent,
  InvalidParameterValueException,
  ListNetworkConnectorsRequest,
  ListNetworkConnectorsResponseContent,
  ListNetworkConnectorVersionsRequest,
  ListNetworkConnectorVersionsResponseContent,
  ListRuntimeAliasesRequest,
  ListRuntimeAliasesResponseContent,
  ListRuntimesRequest,
  ListRuntimesResponseContent,
  ListRuntimeVersionsRequest,
  ListRuntimeVersionsResponseContent,
  NetworkConnectorLimitExceededException,
  ResourceConflictException,
  ResourceNotFoundException,
  RestoreRuntimeRequest,
  RestoreRuntimeResponseContent,
  ServiceException,
  ServiceQuotaExceededException,
  TooManyRequestsException,
  UpdateNetworkConnectorRequest,
  UpdateNetworkConnectorResponseContent,
  UpdateRuntimeAliasRequest,
  UpdateRuntimeAliasResponseContent,
  UpdateRuntimeRequest,
  UpdateRuntimeResponseContent,
  UpdateRuntimeVersionRequest,
  UpdateRuntimeVersionResponseContent,
} from "./schemas.js";

export const lambdaCoreService: AwsServiceDefinition = {
  service: "com.amazonaws.lambdacore#LambdaCoreApiService",
  version: "2026-04-30",
  protocol: "restJson1",
  signingName: "lambda",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.eu",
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

const lambdaCoreErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const lambdaCoreErrorNetworkConnectorLimitExceededException = {
  name: "NetworkConnectorLimitExceededException",
  retryable: null,
  schema: NetworkConnectorLimitExceededException,
};

const lambdaCoreErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: ResourceConflictException,
};

const lambdaCoreErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
};

const lambdaCoreErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const lambdaCoreErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const lambdaCoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createNetworkConnectorOperation = () =>
  ({
    name: "CreateNetworkConnector",
    method: "POST",
    path: "/2026-04-04/network-connectors",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateNetworkConnectorRequest.mapFields(
        pick(["Configuration", "OperatorRole", "ClientToken", "Tags", "Name"]),
      ),
    },
    input: CreateNetworkConnectorRequest,
    output: CreateNetworkConnectorResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorNetworkConnectorLimitExceededException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const createRuntimeOperation = () =>
  ({
    name: "CreateRuntime",
    method: "POST",
    path: "/2026-10-01/runtimes",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateRuntimeRequest.mapFields(
        pick([
          "LicenseInfo",
          "Description",
          "ReleaseLifecycle",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateRuntimeRequest,
    output: CreateRuntimeResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorServiceQuotaExceededException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const createRuntimeAliasOperation = () =>
  ({
    name: "CreateRuntimeAlias",
    method: "POST",
    path: "/2026-10-01/runtimes/:RuntimeName/aliases",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateRuntimeAliasRequest.mapFields(pick(["RuntimeName"])),
      payload: CreateRuntimeAliasRequest.mapFields(
        pick(["Description", "RuntimeVersion", "ReleaseLifecycle", "Name"]),
      ),
    },
    input: CreateRuntimeAliasRequest,
    output: CreateRuntimeAliasResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorServiceQuotaExceededException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const createRuntimeVersionOperation = () =>
  ({
    name: "CreateRuntimeVersion",
    method: "POST",
    path: "/2026-10-01/runtimes/:RuntimeName/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateRuntimeVersionRequest.mapFields(pick(["RuntimeName"])),
      payload: CreateRuntimeVersionRequest.mapFields(
        pick(["DryRun", "ImageUri", "ReleaseNotes", "Name"]),
      ),
    },
    input: CreateRuntimeVersionRequest,
    output: CreateRuntimeVersionResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorServiceQuotaExceededException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const deleteNetworkConnectorOperation = () =>
  ({
    name: "DeleteNetworkConnector",
    method: "DELETE",
    path: "/2026-04-04/network-connectors/:Identifier",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteNetworkConnectorRequest.mapFields(pick(["Identifier"])),
    },
    input: DeleteNetworkConnectorRequest,
    output: DeleteNetworkConnectorResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRuntimeOperation = () =>
  ({
    name: "DeleteRuntime",
    method: "DELETE",
    path: "/2026-10-01/runtimes/:RuntimeName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRuntimeRequest.mapFields(pick(["RuntimeName"])),
      headers: DeleteRuntimeRequest.mapFields(
        pick(["RecoveryWindowInDays"]),
      ).pipe(
        encodeKeys({
          RecoveryWindowInDays: "x-amzn-runtime-recovery-window-in-days",
        }),
      ),
    },
    input: DeleteRuntimeRequest,
    output: Empty(202),
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRuntimeAliasOperation = () =>
  ({
    name: "DeleteRuntimeAlias",
    method: "DELETE",
    path: "/2026-10-01/runtimes/:RuntimeName/aliases/:Name",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRuntimeAliasRequest.mapFields(
        pick(["RuntimeName", "Name"]),
      ),
      headers: DeleteRuntimeAliasRequest.mapFields(
        pick(["RecoveryWindowInDays"]),
      ).pipe(
        encodeKeys({
          RecoveryWindowInDays: "x-amzn-runtime-recovery-window-in-days",
        }),
      ),
    },
    input: DeleteRuntimeAliasRequest,
    output: Empty(202),
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRuntimeVersionOperation = () =>
  ({
    name: "DeleteRuntimeVersion",
    method: "DELETE",
    path: "/2026-10-01/runtimes/:RuntimeName/versions/:Name",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRuntimeVersionRequest.mapFields(
        pick(["RuntimeName", "Name"]),
      ),
      headers: DeleteRuntimeVersionRequest.mapFields(
        pick(["RecoveryWindowInDays"]),
      ).pipe(
        encodeKeys({
          RecoveryWindowInDays: "x-amzn-runtime-recovery-window-in-days",
        }),
      ),
    },
    input: DeleteRuntimeVersionRequest,
    output: Empty(202),
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const getNetworkConnectorOperation = () =>
  ({
    name: "GetNetworkConnector",
    method: "GET",
    path: "/2026-04-04/network-connectors/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetNetworkConnectorRequest.mapFields(pick(["Identifier"])),
    },
    input: GetNetworkConnectorRequest,
    output: GetNetworkConnectorResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const getRuntimeOperation = () =>
  ({
    name: "GetRuntime",
    method: "GET",
    path: "/2026-10-01/runtimes/:RuntimeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRuntimeRequest.mapFields(pick(["RuntimeName"])),
    },
    input: GetRuntimeRequest,
    output: GetRuntimeResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const getRuntimeAliasOperation = () =>
  ({
    name: "GetRuntimeAlias",
    method: "GET",
    path: "/2026-10-01/runtimes/:RuntimeName/aliases/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRuntimeAliasRequest.mapFields(pick(["RuntimeName", "Name"])),
    },
    input: GetRuntimeAliasRequest,
    output: GetRuntimeAliasResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const getRuntimeVersionOperation = () =>
  ({
    name: "GetRuntimeVersion",
    method: "GET",
    path: "/2026-10-01/runtimes/:RuntimeName/versions/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRuntimeVersionRequest.mapFields(pick(["RuntimeName", "Name"])),
    },
    input: GetRuntimeVersionRequest,
    output: GetRuntimeVersionResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const listNetworkConnectorVersionsOperation = () =>
  ({
    name: "ListNetworkConnectorVersions",
    method: "GET",
    path: "/2026-04-04/network-connectors/:Identifier/versions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNetworkConnectorVersionsRequest.mapFields(
        pick(["Identifier"]),
      ),
      query: ListNetworkConnectorVersionsRequest.mapFields(
        pick(["State", "Marker", "MaxItems"]),
      ),
    },
    input: ListNetworkConnectorVersionsRequest,
    output: ListNetworkConnectorVersionsResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const listNetworkConnectorsOperation = () =>
  ({
    name: "ListNetworkConnectors",
    method: "GET",
    path: "/2026-04-04/network-connectors",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListNetworkConnectorsRequest.mapFields(
        pick(["State", "Marker", "MaxItems"]),
      ),
    },
    input: ListNetworkConnectorsRequest,
    output: ListNetworkConnectorsResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const listRuntimeAliasesOperation = () =>
  ({
    name: "ListRuntimeAliases",
    method: "GET",
    path: "/2026-10-01/runtimes/:RuntimeName/aliases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRuntimeAliasesRequest.mapFields(pick(["RuntimeName"])),
      query: ListRuntimeAliasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRuntimeAliasesRequest,
    output: ListRuntimeAliasesResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const listRuntimeVersionsOperation = () =>
  ({
    name: "ListRuntimeVersions",
    method: "GET",
    path: "/2026-10-01/runtimes/:RuntimeName/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRuntimeVersionsRequest.mapFields(pick(["RuntimeName"])),
      query: ListRuntimeVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRuntimeVersionsRequest,
    output: ListRuntimeVersionsResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const listRuntimesOperation = () =>
  ({
    name: "ListRuntimes",
    method: "GET",
    path: "/2026-10-01/runtimes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListRuntimesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRuntimesRequest,
    output: ListRuntimesResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const restoreRuntimeOperation = () =>
  ({
    name: "RestoreRuntime",
    method: "POST",
    path: "/2026-10-01/runtimes/:RuntimeName/restore",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RestoreRuntimeRequest.mapFields(pick(["RuntimeName"])),
      query: RestoreRuntimeRequest.mapFields(
        pick(["RuntimeAlias", "RuntimeVersion"]),
      ),
    },
    input: RestoreRuntimeRequest,
    output: RestoreRuntimeResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const updateNetworkConnectorOperation = () =>
  ({
    name: "UpdateNetworkConnector",
    method: "PUT",
    path: "/2026-04-04/network-connectors/:Identifier",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateNetworkConnectorRequest.mapFields(pick(["Identifier"])),
      payload: UpdateNetworkConnectorRequest.mapFields(
        pick(["Configuration", "OperatorRole", "ClientToken"]),
      ),
    },
    input: UpdateNetworkConnectorRequest,
    output: UpdateNetworkConnectorResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorNetworkConnectorLimitExceededException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const updateRuntimeOperation = () =>
  ({
    name: "UpdateRuntime",
    method: "PUT",
    path: "/2026-10-01/runtimes/:RuntimeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRuntimeRequest.mapFields(pick(["RuntimeName"])),
      payload: UpdateRuntimeRequest.mapFields(
        pick(["LicenseInfo", "Description", "ReleaseLifecycle"]),
      ),
    },
    input: UpdateRuntimeRequest,
    output: UpdateRuntimeResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const updateRuntimeAliasOperation = () =>
  ({
    name: "UpdateRuntimeAlias",
    method: "PUT",
    path: "/2026-10-01/runtimes/:RuntimeName/aliases/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRuntimeAliasRequest.mapFields(
        pick(["RuntimeName", "Name"]),
      ),
      payload: UpdateRuntimeAliasRequest.mapFields(
        pick(["Description", "RuntimeVersion", "ReleaseLifecycle"]),
      ),
    },
    input: UpdateRuntimeAliasRequest,
    output: UpdateRuntimeAliasResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

const updateRuntimeVersionOperation = () =>
  ({
    name: "UpdateRuntimeVersion",
    method: "PATCH",
    path: "/2026-10-01/runtimes/:RuntimeName/versions/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRuntimeVersionRequest.mapFields(
        pick(["RuntimeName", "Name"]),
      ),
      payload: UpdateRuntimeVersionRequest.mapFields(pick(["ReleaseNotes"])),
    },
    input: UpdateRuntimeVersionRequest,
    output: UpdateRuntimeVersionResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates a network connector that enables Lambda compute resources to route outbound traffic through your Amazon VPC. The network connector provisions elastic network interfaces (ENIs) in the subnets you specify, providing a managed network path to private resources such as databases, caches, and internal APIs. */
export const makeCreateNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(createNetworkConnectorOperation()),
  );

/** Creates a customer-managed runtime, a resource providing a centrally managed execution environment for your Lambda functions. The runtime resource is the parent of the runtime version and runtime alias child resources. */
export const makeCreateRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(createRuntimeOperation()),
  );

/** Creates a new customer-managed runtime alias. The alias is a named pointer to a runtime version. Functions consume the customer-managed runtime through the runtime alias. */
export const makeCreateRuntimeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(createRuntimeAliasOperation()),
  );

/** Creates a new runtime version. A runtime version defines the function execution environment by referencing a container image. Runtime versions are immutable. To update the runtime, create a new runtime version and migrate functions by updating the runtime aliases to point to the new runtime version. */
export const makeCreateRuntimeVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(createRuntimeVersionOperation()),
  );

/** Initiates deletion of a network connector. The connector transitions to DELETING state while elastic network interfaces are cleaned up asynchronously. After deletion completes, subsequent calls to GetNetworkConnector return ResourceNotFoundException. */
export const makeDeleteNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(deleteNetworkConnectorOperation()),
  );

/** Schedules a customer-managed runtime to be deleted. Runtimes scheduled for deletion enter the PENDING_DELETION state and can be restored during the scheduled deletion window. Runtime versions and aliases must be deleted or scheduled for deletion before deleting the runtime. Function invokes fail for functions using runtime versions or aliases that are deleted or pending deletion. Success means AWS accepted the request. */
export const makeDeleteRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(deleteRuntimeOperation()),
  );

/** Schedules a runtime alias to be deleted. Runtime aliases scheduled for deletion enter the PENDING_DELETION state and can be restored during the scheduled deletion window. Function invokes fail for functions using runtime aliases that are deleted or pending deletion. Success means AWS accepted the request. */
export const makeDeleteRuntimeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(deleteRuntimeAliasOperation()),
  );

/** Schedules a runtime version to be deleted. Runtime versions scheduled for deletion enter the PENDING_DELETION state and can be restored during the scheduled deletion window. Function invokes fail for functions using a runtime version that is deleted or pending deletion. Success means AWS accepted the request. */
export const makeDeleteRuntimeVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(deleteRuntimeVersionOperation()),
  );

/** Retrieves the current configuration, state, and metadata of a network connector. The Identifier parameter accepts the connector ID, name, or full ARN. Use this operation to poll connector state after creation or update, or to inspect the current VPC configuration and any failure reasons. */
export const makeGetNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(getNetworkConnectorOperation()),
  );

/** Retrieves the configuration and metadata of a runtime. */
export const makeGetRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(getRuntimeOperation()),
  );

/** Retrieves the configuration, state, and metadata of a runtime alias. */
export const makeGetRuntimeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(getRuntimeAliasOperation()),
  );

/** Retrieves the configuration, state, and metadata of a runtime version. */
export const makeGetRuntimeVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(getRuntimeVersionOperation()),
  );

/** Returns a paginated list of the versions of a network connector. Each configuration update creates a new immutable version; this operation lists those versions for the connector you specify. You can optionally filter results by version state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorVersionsPages to read subsequent pages. */
export const makeListNetworkConnectorVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(
      listNetworkConnectorVersionsOperation(),
    ),
  );

/** Returns a paginated list of network connectors in your account for the current Region. You can optionally filter results by connector state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorsPages to read subsequent pages. */
export const makeListNetworkConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(listNetworkConnectorsOperation()),
  );

/** Returns a paginated list of aliases for the specified runtime. This call returns one page. Use listRuntimeAliasesPages to read subsequent pages. */
export const makeListRuntimeAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(listRuntimeAliasesOperation()),
  );

/** Returns a paginated list of versions for the specified runtime. This call returns one page. Use listRuntimeVersionsPages to read subsequent pages. */
export const makeListRuntimeVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(listRuntimeVersionsOperation()),
  );

/** Returns a paginated list of runtimes in your account for the current Region. This call returns one page. Use listRuntimesPages to read subsequent pages. */
export const makeListRuntimes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(listRuntimesOperation()),
  );

/** Cancels a pending scheduled deletion, returning the resource to the ACTIVE state. Scope is determined by the RuntimeName path parameter plus an optional, mutually exclusive RuntimeVersion or RuntimeAlias query parameter: with neither, the runtime itself is restored; with RuntimeVersion, the named runtime version; with RuntimeAlias, the named runtime alias. Restoring a resource that is already ACTIVE is a no-op success. Restore only works while the target is PENDING_DELETION; once the scheduled deletion has begun executing (DELETING) or has completed, the call fails. */
export const makeRestoreRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(restoreRuntimeOperation()),
  );

/** Updates the VPC configuration or operator role of an existing network connector. You can modify the subnet IDs, security group IDs, network protocol, or operator role. The connector must be in ACTIVE state to accept updates. */
export const makeUpdateNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(updateNetworkConnectorOperation()),
  );

/** Updates the properties of an existing customer-managed runtime, such as its description, license information, or lifecycle information. */
export const makeUpdateRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(updateRuntimeOperation()),
  );

/** Updates an existing runtime alias to point to a different runtime version or to change its description or lifecycle information. */
export const makeUpdateRuntimeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(updateRuntimeAliasOperation()),
  );

/** Updates the runtime version release notes. The runtime version must be in the ACTIVE state. The runtime version image is immutable. To change the runtime contents, create a new runtime version. */
export const makeUpdateRuntimeVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(updateRuntimeVersionOperation()),
  );

/** The makeLambdaCoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaCoreClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(lambdaCoreService);
  const bindOperationPages = aws.bindOperationPages(lambdaCoreService);
  const listNetworkConnectorVersionsOperationDefinition =
    listNetworkConnectorVersionsOperation();
  const listNetworkConnectorsOperationDefinition =
    listNetworkConnectorsOperation();
  const listRuntimeAliasesOperationDefinition = listRuntimeAliasesOperation();
  const listRuntimeVersionsOperationDefinition = listRuntimeVersionsOperation();
  const listRuntimesOperationDefinition = listRuntimesOperation();
  return {
    /** Creates a network connector that enables Lambda compute resources to route outbound traffic through your Amazon VPC. The network connector provisions elastic network interfaces (ENIs) in the subnets you specify, providing a managed network path to private resources such as databases, caches, and internal APIs. */
    createNetworkConnector: bindOperation(createNetworkConnectorOperation()),
    /** Creates a customer-managed runtime, a resource providing a centrally managed execution environment for your Lambda functions. The runtime resource is the parent of the runtime version and runtime alias child resources. */
    createRuntime: bindOperation(createRuntimeOperation()),
    /** Creates a new customer-managed runtime alias. The alias is a named pointer to a runtime version. Functions consume the customer-managed runtime through the runtime alias. */
    createRuntimeAlias: bindOperation(createRuntimeAliasOperation()),
    /** Creates a new runtime version. A runtime version defines the function execution environment by referencing a container image. Runtime versions are immutable. To update the runtime, create a new runtime version and migrate functions by updating the runtime aliases to point to the new runtime version. */
    createRuntimeVersion: bindOperation(createRuntimeVersionOperation()),
    /** Initiates deletion of a network connector. The connector transitions to DELETING state while elastic network interfaces are cleaned up asynchronously. After deletion completes, subsequent calls to GetNetworkConnector return ResourceNotFoundException. */
    deleteNetworkConnector: bindOperation(deleteNetworkConnectorOperation()),
    /** Schedules a customer-managed runtime to be deleted. Runtimes scheduled for deletion enter the PENDING_DELETION state and can be restored during the scheduled deletion window. Runtime versions and aliases must be deleted or scheduled for deletion before deleting the runtime. Function invokes fail for functions using runtime versions or aliases that are deleted or pending deletion. Success means AWS accepted the request. */
    deleteRuntime: bindOperation(deleteRuntimeOperation()),
    /** Schedules a runtime alias to be deleted. Runtime aliases scheduled for deletion enter the PENDING_DELETION state and can be restored during the scheduled deletion window. Function invokes fail for functions using runtime aliases that are deleted or pending deletion. Success means AWS accepted the request. */
    deleteRuntimeAlias: bindOperation(deleteRuntimeAliasOperation()),
    /** Schedules a runtime version to be deleted. Runtime versions scheduled for deletion enter the PENDING_DELETION state and can be restored during the scheduled deletion window. Function invokes fail for functions using a runtime version that is deleted or pending deletion. Success means AWS accepted the request. */
    deleteRuntimeVersion: bindOperation(deleteRuntimeVersionOperation()),
    /** Retrieves the current configuration, state, and metadata of a network connector. The Identifier parameter accepts the connector ID, name, or full ARN. Use this operation to poll connector state after creation or update, or to inspect the current VPC configuration and any failure reasons. */
    getNetworkConnector: bindOperation(getNetworkConnectorOperation()),
    /** Retrieves the configuration and metadata of a runtime. */
    getRuntime: bindOperation(getRuntimeOperation()),
    /** Retrieves the configuration, state, and metadata of a runtime alias. */
    getRuntimeAlias: bindOperation(getRuntimeAliasOperation()),
    /** Retrieves the configuration, state, and metadata of a runtime version. */
    getRuntimeVersion: bindOperation(getRuntimeVersionOperation()),
    /** Returns a paginated list of the versions of a network connector. Each configuration update creates a new immutable version; this operation lists those versions for the connector you specify. You can optionally filter results by version state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorVersionsPages to read subsequent pages. */
    listNetworkConnectorVersions: bindOperation(
      listNetworkConnectorVersionsOperationDefinition,
    ),
    /** Returns a paginated list of network connectors in your account for the current Region. You can optionally filter results by connector state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorsPages to read subsequent pages. */
    listNetworkConnectors: bindOperation(
      listNetworkConnectorsOperationDefinition,
    ),
    /** Returns a paginated list of aliases for the specified runtime. This call returns one page. Use listRuntimeAliasesPages to read subsequent pages. */
    listRuntimeAliases: bindOperation(listRuntimeAliasesOperationDefinition),
    /** Returns a paginated list of versions for the specified runtime. This call returns one page. Use listRuntimeVersionsPages to read subsequent pages. */
    listRuntimeVersions: bindOperation(listRuntimeVersionsOperationDefinition),
    /** Returns a paginated list of runtimes in your account for the current Region. This call returns one page. Use listRuntimesPages to read subsequent pages. */
    listRuntimes: bindOperation(listRuntimesOperationDefinition),
    /** Cancels a pending scheduled deletion, returning the resource to the ACTIVE state. Scope is determined by the RuntimeName path parameter plus an optional, mutually exclusive RuntimeVersion or RuntimeAlias query parameter: with neither, the runtime itself is restored; with RuntimeVersion, the named runtime version; with RuntimeAlias, the named runtime alias. Restoring a resource that is already ACTIVE is a no-op success. Restore only works while the target is PENDING_DELETION; once the scheduled deletion has begun executing (DELETING) or has completed, the call fails. */
    restoreRuntime: bindOperation(restoreRuntimeOperation()),
    /** Updates the VPC configuration or operator role of an existing network connector. You can modify the subnet IDs, security group IDs, network protocol, or operator role. The connector must be in ACTIVE state to accept updates. */
    updateNetworkConnector: bindOperation(updateNetworkConnectorOperation()),
    /** Updates the properties of an existing customer-managed runtime, such as its description, license information, or lifecycle information. */
    updateRuntime: bindOperation(updateRuntimeOperation()),
    /** Updates an existing runtime alias to point to a different runtime version or to change its description or lifecycle information. */
    updateRuntimeAlias: bindOperation(updateRuntimeAliasOperation()),
    /** Updates the runtime version release notes. The runtime version must be in the ACTIVE state. The runtime version image is immutable. To change the runtime contents, create a new runtime version. */
    updateRuntimeVersion: bindOperation(updateRuntimeVersionOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkConnectorVersionsPages: bindOperationPages(
      listNetworkConnectorVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkConnectorsPages: bindOperationPages(
      listNetworkConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRuntimeAliasesPages: bindOperationPages(
      listRuntimeAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRuntimeVersionsPages: bindOperationPages(
      listRuntimeVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRuntimesPages: bindOperationPages(listRuntimesOperationDefinition),
  };
});
