import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptConnectionProposalRequest as Schemas_AcceptConnectionProposalRequest,
  AcceptConnectionProposalResponse as Schemas_AcceptConnectionProposalResponse,
  AccessDeniedException as Schemas_AccessDeniedException,
  CreateConnectionRequest as Schemas_CreateConnectionRequest,
  CreateConnectionResponse as Schemas_CreateConnectionResponse,
  DeleteConnectionRequest as Schemas_DeleteConnectionRequest,
  DeleteConnectionResponse as Schemas_DeleteConnectionResponse,
  DescribeConnectionProposalRequest as Schemas_DescribeConnectionProposalRequest,
  DescribeConnectionProposalResponse as Schemas_DescribeConnectionProposalResponse,
  GetConnectionRequest as Schemas_GetConnectionRequest,
  GetConnectionResponse as Schemas_GetConnectionResponse,
  GetEnvironmentRequest as Schemas_GetEnvironmentRequest,
  GetEnvironmentResponse as Schemas_GetEnvironmentResponse,
  InterconnectClientException as Schemas_InterconnectClientException,
  InterconnectServerException as Schemas_InterconnectServerException,
  InterconnectValidationException as Schemas_InterconnectValidationException,
  ListAttachPointsRequest as Schemas_ListAttachPointsRequest,
  ListAttachPointsResponse as Schemas_ListAttachPointsResponse,
  ListConnectionsRequest as Schemas_ListConnectionsRequest,
  ListConnectionsResponse as Schemas_ListConnectionsResponse,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResponse as Schemas_ListEnvironmentsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConnectionRequest as Schemas_UpdateConnectionRequest,
  UpdateConnectionResponse as Schemas_UpdateConnectionResponse,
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
  schema: Schemas_InterconnectClientException,
};

const interconnectErrorInterconnectValidationException = {
  name: "InterconnectValidationException",
  retryable: null,
  schema: Schemas_InterconnectValidationException,
};

const interconnectErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const interconnectErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const interconnectErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const interconnectErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const interconnectErrorInterconnectServerException = {
  name: "InterconnectServerException",
  retryable: null,
  schema: Schemas_InterconnectServerException,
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
      payload: Schemas_AcceptConnectionProposalRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptConnectionProposalRequest,
    output: Schemas_AcceptConnectionProposalResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_CreateConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateConnectionRequest,
    output: Schemas_CreateConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_DeleteConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteConnectionRequest,
    output: Schemas_DeleteConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_DescribeConnectionProposalRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeConnectionProposalRequest,
    output: Schemas_DescribeConnectionProposalResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_GetConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetConnectionRequest,
    output: Schemas_GetConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_GetEnvironmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnvironmentRequest,
    output: Schemas_GetEnvironmentResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_ListAttachPointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAttachPointsRequest,
    output: Schemas_ListAttachPointsResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_ListConnectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListConnectionsRequest,
    output: Schemas_ListConnectionsResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_ListEnvironmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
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
      payload: Schemas_UpdateConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateConnectionRequest,
    output: Schemas_UpdateConnectionResponse,
    errors: [
      interconnectErrorInterconnectClientException,
      interconnectErrorInterconnectValidationException,
      interconnectErrorServiceQuotaExceededException,
      interconnectErrorAccessDeniedException,
      interconnectErrorResourceNotFoundException,
      interconnectErrorThrottlingException,
      interconnectErrorInterconnectServerException,
    ],
  }) as const;

/** Accepts a connection proposal which was generated at a supported partner's portal. */
export const makeAcceptConnectionProposal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(acceptConnectionProposalOperation()),
  );

/** Initiates the process to create a Connection across the specified Environment. */
export const makeCreateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(createConnectionOperation()),
  );

/** Deletes an existing Connection with the supplied identifier. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(deleteConnectionOperation()),
  );

/** Describes the details of a connection proposal generated at a partner's portal. */
export const makeDescribeConnectionProposal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(
      describeConnectionProposalOperation(),
    ),
  );

/** Describes the current state of a Connection resource as specified by the identifier. */
export const makeGetConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(getConnectionOperation()),
  );

/** Describes a specific Environment */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(getEnvironmentOperation()),
  );

/** Lists all Attach Points the caller has access to that are valid for the specified Environment. This call returns one page. Use listAttachPointsPages to read subsequent pages. */
export const makeListAttachPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listAttachPointsOperation()),
  );

/** Lists all connection objects to which the caller has access. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listConnectionsOperation()),
  );

/** Lists all of the environments that can produce connections that will land in the called AWS region. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listEnvironmentsOperation()),
  );

/** List all current tags on the specified resource. Currently this supports Connection resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(listTagsForResourceOperation()),
  );

/** Add new tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(untagResourceOperation()),
  );

/** Modifies an existing connection. Currently we support modifications to the connection's description and/or bandwidth. */
export const makeUpdateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(interconnectService)(updateConnectionOperation()),
  );

/** The makeInterconnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInterconnectClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(interconnectService);
    const bindOperationPages = aws.bindOperationPages(interconnectService);
    const listAttachPointsOperationDefinition = listAttachPointsOperation();
    const listConnectionsOperationDefinition = listConnectionsOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    return {
      /** Accepts a connection proposal which was generated at a supported partner's portal. */
      acceptConnectionProposal: bindOperation(
        acceptConnectionProposalOperation(),
      ),
      /** Initiates the process to create a Connection across the specified Environment. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Deletes an existing Connection with the supplied identifier. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Describes the details of a connection proposal generated at a partner's portal. */
      describeConnectionProposal: bindOperation(
        describeConnectionProposalOperation(),
      ),
      /** Describes the current state of a Connection resource as specified by the identifier. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Describes a specific Environment */
      getEnvironment: bindOperation(getEnvironmentOperation()),
      /** Lists all Attach Points the caller has access to that are valid for the specified Environment. This call returns one page. Use listAttachPointsPages to read subsequent pages. */
      listAttachPoints: bindOperation(listAttachPointsOperationDefinition),
      /** Lists all connection objects to which the caller has access. This call returns one page. Use listConnectionsPages to read subsequent pages. */
      listConnections: bindOperation(listConnectionsOperationDefinition),
      /** Lists all of the environments that can produce connections that will land in the called AWS region. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** List all current tags on the specified resource. Currently this supports Connection resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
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
    };
  },
);
