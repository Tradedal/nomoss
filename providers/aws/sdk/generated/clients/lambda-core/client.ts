import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CreateNetworkConnectorRequest as Schemas_CreateNetworkConnectorRequest,
  CreateNetworkConnectorResponseContent as Schemas_CreateNetworkConnectorResponseContent,
  DeleteNetworkConnectorRequest as Schemas_DeleteNetworkConnectorRequest,
  DeleteNetworkConnectorResponseContent as Schemas_DeleteNetworkConnectorResponseContent,
  GetNetworkConnectorRequest as Schemas_GetNetworkConnectorRequest,
  GetNetworkConnectorResponseContent as Schemas_GetNetworkConnectorResponseContent,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  ListNetworkConnectorsRequest as Schemas_ListNetworkConnectorsRequest,
  ListNetworkConnectorsResponseContent as Schemas_ListNetworkConnectorsResponseContent,
  ListNetworkConnectorVersionsRequest as Schemas_ListNetworkConnectorVersionsRequest,
  ListNetworkConnectorVersionsResponseContent as Schemas_ListNetworkConnectorVersionsResponseContent,
  NetworkConnectorLimitExceededException as Schemas_NetworkConnectorLimitExceededException,
  ResourceConflictException as Schemas_ResourceConflictException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceException as Schemas_ServiceException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UpdateNetworkConnectorRequest as Schemas_UpdateNetworkConnectorRequest,
  UpdateNetworkConnectorResponseContent as Schemas_UpdateNetworkConnectorResponseContent,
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
  schema: Schemas_InvalidParameterValueException,
};

const lambdaCoreErrorNetworkConnectorLimitExceededException = {
  name: "NetworkConnectorLimitExceededException",
  retryable: null,
  schema: Schemas_NetworkConnectorLimitExceededException,
};

const lambdaCoreErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: Schemas_ResourceConflictException,
};

const lambdaCoreErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas_ServiceException,
};

const lambdaCoreErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const lambdaCoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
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
      payload: Schemas_CreateNetworkConnectorRequest.mapFields(
        FxStruct_pick([
          "Configuration",
          "OperatorRole",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateNetworkConnectorRequest,
    output: Schemas_CreateNetworkConnectorResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorNetworkConnectorLimitExceededException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorServiceException,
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
      params: Schemas_DeleteNetworkConnectorRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteNetworkConnectorRequest,
    output: Schemas_DeleteNetworkConnectorResponseContent,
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
      params: Schemas_GetNetworkConnectorRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetNetworkConnectorRequest,
    output: Schemas_GetNetworkConnectorResponseContent,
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
      params: Schemas_ListNetworkConnectorVersionsRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_ListNetworkConnectorVersionsRequest.mapFields(
        FxStruct_pick(["State", "Marker", "MaxItems"]),
      ),
    },
    input: Schemas_ListNetworkConnectorVersionsRequest,
    output: Schemas_ListNetworkConnectorVersionsResponseContent,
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
      query: Schemas_ListNetworkConnectorsRequest.mapFields(
        FxStruct_pick(["State", "Marker", "MaxItems"]),
      ),
    },
    input: Schemas_ListNetworkConnectorsRequest,
    output: Schemas_ListNetworkConnectorsResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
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
      params: Schemas_UpdateNetworkConnectorRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateNetworkConnectorRequest.mapFields(
        FxStruct_pick(["Configuration", "OperatorRole", "ClientToken"]),
      ),
    },
    input: Schemas_UpdateNetworkConnectorRequest,
    output: Schemas_UpdateNetworkConnectorResponseContent,
    errors: [
      lambdaCoreErrorInvalidParameterValueException,
      lambdaCoreErrorNetworkConnectorLimitExceededException,
      lambdaCoreErrorResourceConflictException,
      lambdaCoreErrorResourceNotFoundException,
      lambdaCoreErrorServiceException,
      lambdaCoreErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates a network connector that enables Lambda compute resources to route outbound traffic through your Amazon VPC. The network connector provisions elastic network interfaces (ENIs) in the subnets you specify, providing a managed network path to private resources such as databases, caches, and internal APIs. */
export const makeCreateNetworkConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(createNetworkConnectorOperation()),
  );

/** Initiates deletion of a network connector. The connector transitions to DELETING state while elastic network interfaces are cleaned up asynchronously. After deletion completes, subsequent calls to GetNetworkConnector return ResourceNotFoundException. */
export const makeDeleteNetworkConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(deleteNetworkConnectorOperation()),
  );

/** Retrieves the current configuration, state, and metadata of a network connector. The Identifier parameter accepts the connector ID, name, or full ARN. Use this operation to poll connector state after creation or update, or to inspect the current VPC configuration and any failure reasons. */
export const makeGetNetworkConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(getNetworkConnectorOperation()),
  );

/** Returns a paginated list of the versions of a network connector. Each configuration update creates a new immutable version; this operation lists those versions for the connector you specify. You can optionally filter results by version state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorVersionsPages to read subsequent pages. */
export const makeListNetworkConnectorVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(
      listNetworkConnectorVersionsOperation(),
    ),
  );

/** Returns a paginated list of network connectors in your account for the current Region. You can optionally filter results by connector state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorsPages to read subsequent pages. */
export const makeListNetworkConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(listNetworkConnectorsOperation()),
  );

/** Updates the VPC configuration or operator role of an existing network connector. You can modify the subnet IDs, security group IDs, network protocol, or operator role. The connector must be in ACTIVE state to accept updates. */
export const makeUpdateNetworkConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaCoreService)(updateNetworkConnectorOperation()),
  );

/** The makeLambdaCoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaCoreClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lambdaCoreService);
    const bindOperationPages = aws.bindOperationPages(lambdaCoreService);
    const listNetworkConnectorVersionsOperationDefinition =
      listNetworkConnectorVersionsOperation();
    const listNetworkConnectorsOperationDefinition =
      listNetworkConnectorsOperation();
    return {
      /** Creates a network connector that enables Lambda compute resources to route outbound traffic through your Amazon VPC. The network connector provisions elastic network interfaces (ENIs) in the subnets you specify, providing a managed network path to private resources such as databases, caches, and internal APIs. */
      createNetworkConnector: bindOperation(createNetworkConnectorOperation()),
      /** Initiates deletion of a network connector. The connector transitions to DELETING state while elastic network interfaces are cleaned up asynchronously. After deletion completes, subsequent calls to GetNetworkConnector return ResourceNotFoundException. */
      deleteNetworkConnector: bindOperation(deleteNetworkConnectorOperation()),
      /** Retrieves the current configuration, state, and metadata of a network connector. The Identifier parameter accepts the connector ID, name, or full ARN. Use this operation to poll connector state after creation or update, or to inspect the current VPC configuration and any failure reasons. */
      getNetworkConnector: bindOperation(getNetworkConnectorOperation()),
      /** Returns a paginated list of the versions of a network connector. Each configuration update creates a new immutable version; this operation lists those versions for the connector you specify. You can optionally filter results by version state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorVersionsPages to read subsequent pages. */
      listNetworkConnectorVersions: bindOperation(
        listNetworkConnectorVersionsOperationDefinition,
      ),
      /** Returns a paginated list of network connectors in your account for the current Region. You can optionally filter results by connector state. Use the Marker parameter from a previous response to retrieve the next page of results. This call returns one page. Use listNetworkConnectorsPages to read subsequent pages. */
      listNetworkConnectors: bindOperation(
        listNetworkConnectorsOperationDefinition,
      ),
      /** Updates the VPC configuration or operator role of an existing network connector. You can modify the subnet IDs, security group IDs, network protocol, or operator role. The connector must be in ACTIVE state to accept updates. */
      updateNetworkConnector: bindOperation(updateNetworkConnectorOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworkConnectorVersionsPages: bindOperationPages(
        listNetworkConnectorVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworkConnectorsPages: bindOperationPages(
        listNetworkConnectorsOperationDefinition,
      ),
    };
  },
);
