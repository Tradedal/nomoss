import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptConnectionProposalRequest,
  AcceptConnectionProposalResponse,
  AccessDeniedException,
  ConflictException,
  CreateConnectionRequest,
  CreateConnectionResponse,
  DeleteConnectionRequest,
  DeleteConnectionResponse,
  DescribeConnectionProposalRequest,
  DescribeConnectionProposalResponse,
  GetConnectionRequest,
  GetConnectionResponse,
  GetEnvironmentRequest,
  GetEnvironmentResponse,
  GetPartnerAvailabilitySearchRequest,
  GetPartnerAvailabilitySearchResponse,
  InterconnectClientException,
  InterconnectServerException,
  InterconnectValidationException,
  ListAttachPointsRequest,
  ListAttachPointsResponse,
  ListConnectionsRequest,
  ListConnectionsResponse,
  ListEnvironmentsRequest,
  ListEnvironmentsResponse,
  ListPartnerAvailabilitySearchesRequest,
  ListPartnerAvailabilitySearchesResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartPartnerAvailabilitySearchRequest,
  StartPartnerAvailabilitySearchResponse,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateConnectionRequest,
  UpdateConnectionResponse,
} from "./schemas.js";

export const interconnectService: AwsServiceDefinition = {
  service: "com.amazonaws.interconnect#Interconnect",
  version: "2022-07-26",
  protocol: "awsJson1_0",
  signingName: "interconnect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://interconnect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://interconnect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://interconnect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://interconnect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://interconnect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://interconnect.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://interconnect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://interconnect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://interconnect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://interconnect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://interconnect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://interconnect-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const interconnectErrorInterconnectClientException = {
  name: "InterconnectClientException",
  retryable: null,
  schema: InterconnectClientException,
};

const interconnectErrorInterconnectValidationException = {
  name: "InterconnectValidationException",
  retryable: null,
  schema: InterconnectValidationException,
};

const interconnectErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const interconnectErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const interconnectErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const interconnectErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const interconnectErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const interconnectErrorInterconnectServerException = {
  name: "InterconnectServerException",
  retryable: null,
  schema: InterconnectServerException,
};

const acceptConnectionProposalOperation = () =>
  ({
    name: "AcceptConnectionProposal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.AcceptConnectionProposal",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: AcceptConnectionProposalRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptConnectionProposalRequest,
    output: AcceptConnectionProposalResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.CreateConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateConnectionRequest,
    output: CreateConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.DeleteConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteConnectionRequest,
    output: DeleteConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const describeConnectionProposalOperation = () =>
  ({
    name: "DescribeConnectionProposal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.DescribeConnectionProposal",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DescribeConnectionProposalRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeConnectionProposalRequest,
    output: DescribeConnectionProposalResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.GetConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetConnectionRequest,
    output: GetConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.GetEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEnvironmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnvironmentRequest,
    output: GetEnvironmentResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const getPartnerAvailabilitySearchOperation = () =>
  ({
    name: "GetPartnerAvailabilitySearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.GetPartnerAvailabilitySearch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetPartnerAvailabilitySearchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPartnerAvailabilitySearchRequest,
    output: GetPartnerAvailabilitySearchResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const listAttachPointsOperation = () =>
  ({
    name: "ListAttachPoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.ListAttachPoints",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAttachPointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAttachPointsRequest,
    output: ListAttachPointsResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.ListConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListConnectionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListConnectionsRequest,
    output: ListConnectionsResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.ListEnvironments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListEnvironmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEnvironmentsRequest,
    output: ListEnvironmentsResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const listPartnerAvailabilitySearchesOperation = () =>
  ({
    name: "ListPartnerAvailabilitySearches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.ListPartnerAvailabilitySearches",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPartnerAvailabilitySearchesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPartnerAvailabilitySearchesRequest,
    output: ListPartnerAvailabilitySearchesResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const startPartnerAvailabilitySearchOperation = () =>
  ({
    name: "StartPartnerAvailabilitySearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.StartPartnerAvailabilitySearch",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: StartPartnerAvailabilitySearchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartPartnerAvailabilitySearchRequest,
    output: StartPartnerAvailabilitySearchResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Interconnect.UpdateConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UpdateConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateConnectionRequest,
    output: UpdateConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorConflictException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

/** Accepts a connection proposal which was generated at a supported partner's portal. */
export const makeAcceptConnectionProposal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(acceptConnectionProposalOperation()),
  );

/** Initiates the process to create a Connection across the specified Environment. */
export const makeCreateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(createConnectionOperation()),
  );

/** Deletes an existing Connection with the supplied identifier. */
export const makeDeleteConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(deleteConnectionOperation()),
  );

/** Describes the details of a connection proposal generated at a partner's portal. This proposal is delivered in the form of an Activation Key. */
export const makeDescribeConnectionProposal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(
      describeConnectionProposalOperation(),
    ),
  );

/** Describes the current state of a Connection resource as specified by the identifier. */
export const makeGetConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(getConnectionOperation()),
  );

/** Describes a specific Environment */
export const makeGetEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(getEnvironmentOperation()),
  );

/** Retrieves the status and results of a partner availability search started with StartPartnerAvailabilitySearch. */
export const makeGetPartnerAvailabilitySearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(
      getPartnerAvailabilitySearchOperation(),
    ),
  );

/** Lists all AttachPoint options the caller has access to that are valid for the specified Environment. This call returns one page. Use listAttachPointsPages to read subsequent pages. */
export const makeListAttachPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listAttachPointsOperation()),
  );

/** Lists all connection objects to which the caller has access. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listConnectionsOperation()),
  );

/** Provides the list of all Environment objects known to the service. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listEnvironmentsOperation()),
  );

/** Lists the partner availability searches that you started in the last 24 hours. Each item is a summary that doesn't include the searched address. For more information about the address and the partner results, see GetPartnerAvailabilitySearch. This call returns one page. Use listPartnerAvailabilitySearchesPages to read subsequent pages. */
export const makeListPartnerAvailabilitySearches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(
      listPartnerAvailabilitySearchesOperation(),
    ),
  );

/** List all current tags on the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listTagsForResourceOperation()),
  );

/** Starts a search for Last Mile partners that can provide connectivity at the specified address. */
export const makeStartPartnerAvailabilitySearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(
      startPartnerAvailabilitySearchOperation(),
    ),
  );

/** Add new tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(untagResourceOperation()),
  );

/** Modifies an existing connection. Currently we support modifications to the connection's description and/or bandwidth. */
export const makeUpdateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(updateConnectionOperation()),
  );

/** The makeInterconnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInterconnectClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(interconnectService);
  const bindOperationPages = aws.bindOperationPages(interconnectService);
  const listAttachPointsOperationDefinition = listAttachPointsOperation();
  const listConnectionsOperationDefinition = listConnectionsOperation();
  const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
  const listPartnerAvailabilitySearchesOperationDefinition =
    listPartnerAvailabilitySearchesOperation();
  return {
    /** Accepts a connection proposal which was generated at a supported partner's portal. */
    acceptConnectionProposal: bindOperation(
      acceptConnectionProposalOperation(),
    ),
    /** Initiates the process to create a Connection across the specified Environment. */
    createConnection: bindOperation(createConnectionOperation()),
    /** Deletes an existing Connection with the supplied identifier. */
    deleteConnection: bindOperation(deleteConnectionOperation()),
    /** Describes the details of a connection proposal generated at a partner's portal. This proposal is delivered in the form of an Activation Key. */
    describeConnectionProposal: bindOperation(
      describeConnectionProposalOperation(),
    ),
    /** Describes the current state of a Connection resource as specified by the identifier. */
    getConnection: bindOperation(getConnectionOperation()),
    /** Describes a specific Environment */
    getEnvironment: bindOperation(getEnvironmentOperation()),
    /** Retrieves the status and results of a partner availability search started with StartPartnerAvailabilitySearch. */
    getPartnerAvailabilitySearch: bindOperation(
      getPartnerAvailabilitySearchOperation(),
    ),
    /** Lists all AttachPoint options the caller has access to that are valid for the specified Environment. This call returns one page. Use listAttachPointsPages to read subsequent pages. */
    listAttachPoints: bindOperation(listAttachPointsOperationDefinition),
    /** Lists all connection objects to which the caller has access. This call returns one page. Use listConnectionsPages to read subsequent pages. */
    listConnections: bindOperation(listConnectionsOperationDefinition),
    /** Provides the list of all Environment objects known to the service. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
    listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
    /** Lists the partner availability searches that you started in the last 24 hours. Each item is a summary that doesn't include the searched address. For more information about the address and the partner results, see GetPartnerAvailabilitySearch. This call returns one page. Use listPartnerAvailabilitySearchesPages to read subsequent pages. */
    listPartnerAvailabilitySearches: bindOperation(
      listPartnerAvailabilitySearchesOperationDefinition,
    ),
    /** List all current tags on the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Starts a search for Last Mile partners that can provide connectivity at the specified address. */
    startPartnerAvailabilitySearch: bindOperation(
      startPartnerAvailabilitySearchOperation(),
    ),
    /** Add new tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Modifies an existing connection. Currently we support modifications to the connection's description and/or bandwidth. */
    updateConnection: bindOperation(updateConnectionOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachPointsPages: bindOperationPages(
      listAttachPointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectionsPages: bindOperationPages(
      listConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentsPages: bindOperationPages(
      listEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPartnerAvailabilitySearchesPages: bindOperationPages(
      listPartnerAvailabilitySearchesOperationDefinition,
    ),
  };
});
