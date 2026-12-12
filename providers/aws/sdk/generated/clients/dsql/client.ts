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
  ConflictException as Schemas_ConflictException,
  CreateClusterInput as Schemas_CreateClusterInput,
  CreateClusterResponseContent as Schemas_CreateClusterResponseContent,
  CreateStreamInput as Schemas_CreateStreamInput,
  CreateStreamResponseContent as Schemas_CreateStreamResponseContent,
  DeleteClusterInput as Schemas_DeleteClusterInput,
  DeleteClusterPolicyInput as Schemas_DeleteClusterPolicyInput,
  DeleteClusterPolicyResponseContent as Schemas_DeleteClusterPolicyResponseContent,
  DeleteClusterResponseContent as Schemas_DeleteClusterResponseContent,
  DeleteStreamInput as Schemas_DeleteStreamInput,
  DeleteStreamResponseContent as Schemas_DeleteStreamResponseContent,
  GetClusterInput as Schemas_GetClusterInput,
  GetClusterPolicyInput as Schemas_GetClusterPolicyInput,
  GetClusterPolicyResponseContent as Schemas_GetClusterPolicyResponseContent,
  GetClusterResponseContent as Schemas_GetClusterResponseContent,
  GetStreamInput as Schemas_GetStreamInput,
  GetStreamResponseContent as Schemas_GetStreamResponseContent,
  GetVpcEndpointServiceNameInput as Schemas_GetVpcEndpointServiceNameInput,
  GetVpcEndpointServiceNameResponseContent as Schemas_GetVpcEndpointServiceNameResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListClustersInput as Schemas_ListClustersInput,
  ListClustersResponseContent as Schemas_ListClustersResponseContent,
  ListStreamsInput as Schemas_ListStreamsInput,
  ListStreamsResponseContent as Schemas_ListStreamsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutClusterPolicyInput as Schemas_PutClusterPolicyInput,
  PutClusterPolicyResponseContent as Schemas_PutClusterPolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateClusterInput as Schemas_UpdateClusterInput,
  UpdateClusterResponseContent as Schemas_UpdateClusterResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const dsqlService: AwsServiceDefinition = {
  service: "com.amazonaws.dsql#DSQL",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "dsql",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dsql.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dsql.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dsql.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dsql.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dsql.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dsql.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dsql-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dsql-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dsql-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dsql-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dsql-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dsql-fips.{region}.api.amazonwebservices.eu",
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

const dsqlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const dsqlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const dsqlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const dsqlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const dsqlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const dsqlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const dsqlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/cluster",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateClusterInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "kmsEncryptionKey",
          "deletionProtectionEnabled",
          "multiRegionProperties",
          "bypassPolicyLockoutSafetyCheck",
          "tags",
          "policy",
        ]),
      ),
    },
    input: Schemas_CreateClusterInput,
    output: Schemas_CreateClusterResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorServiceQuotaExceededException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
    ],
  }) as const;

const createStreamOperation = () =>
  ({
    name: "CreateStream",
    method: "POST",
    path: "/stream/:clusterIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateStreamInput.mapFields(
        FxStruct_pick(["clusterIdentifier"]),
      ),
      payload: Schemas_CreateStreamInput.mapFields(
        FxStruct_pick([
          "ordering",
          "clientToken",
          "format",
          "targetDefinition",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateStreamInput,
    output: Schemas_CreateStreamResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorServiceQuotaExceededException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "DELETE",
    path: "/cluster/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteClusterInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      query: Schemas_DeleteClusterInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "client-token",
        }),
      ),
    },
    input: Schemas_DeleteClusterInput,
    output: Schemas_DeleteClusterResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const deleteClusterPolicyOperation = () =>
  ({
    name: "DeleteClusterPolicy",
    method: "DELETE",
    path: "/cluster/:identifier/policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteClusterPolicyInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      query: Schemas_DeleteClusterPolicyInput.mapFields(
        FxStruct_pick(["clientToken", "expectedPolicyVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "client-token",
          expectedPolicyVersion: "expected-policy-version",
        }),
      ),
    },
    input: Schemas_DeleteClusterPolicyInput,
    output: Schemas_DeleteClusterPolicyResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
    ],
  }) as const;

const deleteStreamOperation = () =>
  ({
    name: "DeleteStream",
    method: "DELETE",
    path: "/stream/:clusterIdentifier/:streamIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteStreamInput.mapFields(
        FxStruct_pick(["clusterIdentifier", "streamIdentifier"]),
      ),
      query: Schemas_DeleteStreamInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "client-token",
        }),
      ),
    },
    input: Schemas_DeleteStreamInput,
    output: Schemas_DeleteStreamResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const getClusterOperation = () =>
  ({
    name: "GetCluster",
    method: "GET",
    path: "/cluster/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetClusterInput.mapFields(FxStruct_pick(["identifier"])),
    },
    input: Schemas_GetClusterInput,
    output: Schemas_GetClusterResponseContent,
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const getClusterPolicyOperation = () =>
  ({
    name: "GetClusterPolicy",
    method: "GET",
    path: "/cluster/:identifier/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetClusterPolicyInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
    },
    input: Schemas_GetClusterPolicyInput,
    output: Schemas_GetClusterPolicyResponseContent,
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
    ],
  }) as const;

const getStreamOperation = () =>
  ({
    name: "GetStream",
    method: "GET",
    path: "/stream/:clusterIdentifier/:streamIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStreamInput.mapFields(
        FxStruct_pick(["clusterIdentifier", "streamIdentifier"]),
      ),
    },
    input: Schemas_GetStreamInput,
    output: Schemas_GetStreamResponseContent,
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const getVpcEndpointServiceNameOperation = () =>
  ({
    name: "GetVpcEndpointServiceName",
    method: "GET",
    path: "/clusters/:identifier/vpc-endpoint-service-name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVpcEndpointServiceNameInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
    },
    input: Schemas_GetVpcEndpointServiceNameInput,
    output: Schemas_GetVpcEndpointServiceNameResponseContent,
    errors: [
      dsqlErrorInternalServerException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "GET",
    path: "/cluster",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListClustersInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
        }),
      ),
    },
    input: Schemas_ListClustersInput,
    output: Schemas_ListClustersResponseContent,
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "GET",
    path: "/stream/:clusterIdentifier",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListStreamsInput.mapFields(
        FxStruct_pick(["clusterIdentifier"]),
      ),
      query: Schemas_ListStreamsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
        }),
      ),
    },
    input: Schemas_ListStreamsInput,
    output: Schemas_ListStreamsResponseContent,
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const putClusterPolicyOperation = () =>
  ({
    name: "PutClusterPolicy",
    method: "POST",
    path: "/cluster/:identifier/policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutClusterPolicyInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      payload: Schemas_PutClusterPolicyInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "bypassPolicyLockoutSafetyCheck",
          "policy",
          "expectedPolicyVersion",
        ]),
      ),
    },
    input: Schemas_PutClusterPolicyInput,
    output: Schemas_PutClusterPolicyResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorServiceQuotaExceededException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dsqlErrorResourceNotFoundException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
      dsqlErrorValidationException,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/cluster/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateClusterInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      payload: Schemas_UpdateClusterInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "kmsEncryptionKey",
          "deletionProtectionEnabled",
          "multiRegionProperties",
        ]),
      ),
    },
    input: Schemas_UpdateClusterInput,
    output: Schemas_UpdateClusterResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
    ],
  }) as const;

/** The CreateCluster API allows you to create both single-Region clusters and multi-Region clusters. With the addition of the multiRegionProperties parameter, you can create a cluster with witness Region support and establish peer relationships with clusters in other Regions during creation. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(createClusterOperation()),
  );

/** Creates a new change data capture (CDC) stream for a cluster. The stream captures database changes and delivers them to the specified target destination. */
export const makeCreateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(createStreamOperation()),
  );

/** Deletes a cluster in Amazon Aurora DSQL. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(deleteClusterOperation()),
  );

/** Deletes the resource-based policy attached to a cluster. This removes all access permissions defined by the policy, reverting to default access controls. */
export const makeDeleteClusterPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(deleteClusterPolicyOperation()),
  );

/** Deletes a stream from a cluster. */
export const makeDeleteStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(deleteStreamOperation()),
  );

/** Retrieves information about a cluster. */
export const makeGetCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getClusterOperation()),
  );

/** Retrieves the resource-based policy document attached to a cluster. This policy defines the access permissions and conditions for the cluster. */
export const makeGetClusterPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getClusterPolicyOperation()),
  );

/** Retrieves information about a stream. */
export const makeGetStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getStreamOperation()),
  );

/** Retrieves the VPC endpoint service name. */
export const makeGetVpcEndpointServiceName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getVpcEndpointServiceNameOperation()),
  );

/** Retrieves information about a list of clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(listClustersOperation()),
  );

/** Retrieves information about a list of streams for a cluster. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(listStreamsOperation()),
  );

/** Lists all of the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(listTagsForResourceOperation()),
  );

/** Attaches a resource-based policy to a cluster. This policy defines access permissions and conditions for the cluster, allowing you to control which principals can perform actions on the cluster. */
export const makePutClusterPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(putClusterPolicyOperation()),
  );

/** Tags a resource with a map of key and value pairs. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(untagResourceOperation()),
  );

/** The UpdateCluster API allows you to modify both single-Region and multi-Region cluster configurations. With the multiRegionProperties parameter, you can add or modify witness Region support and manage peer relationships with clusters in other Regions. */
export const makeUpdateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(updateClusterOperation()),
  );

/** The makeDSQLClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDSQLClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(dsqlService);
  const bindOperationPages = aws.bindOperationPages(dsqlService);
  const listClustersOperationDefinition = listClustersOperation();
  const listStreamsOperationDefinition = listStreamsOperation();
  return {
    /** The CreateCluster API allows you to create both single-Region clusters and multi-Region clusters. With the addition of the multiRegionProperties parameter, you can create a cluster with witness Region support and establish peer relationships with clusters in other Regions during creation. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new change data capture (CDC) stream for a cluster. The stream captures database changes and delivers them to the specified target destination. */
    createStream: bindOperation(createStreamOperation()),
    /** Deletes a cluster in Amazon Aurora DSQL. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes the resource-based policy attached to a cluster. This removes all access permissions defined by the policy, reverting to default access controls. */
    deleteClusterPolicy: bindOperation(deleteClusterPolicyOperation()),
    /** Deletes a stream from a cluster. */
    deleteStream: bindOperation(deleteStreamOperation()),
    /** Retrieves information about a cluster. */
    getCluster: bindOperation(getClusterOperation()),
    /** Retrieves the resource-based policy document attached to a cluster. This policy defines the access permissions and conditions for the cluster. */
    getClusterPolicy: bindOperation(getClusterPolicyOperation()),
    /** Retrieves information about a stream. */
    getStream: bindOperation(getStreamOperation()),
    /** Retrieves the VPC endpoint service name. */
    getVpcEndpointServiceName: bindOperation(
      getVpcEndpointServiceNameOperation(),
    ),
    /** Retrieves information about a list of clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Retrieves information about a list of streams for a cluster. This call returns one page. Use listStreamsPages to read subsequent pages. */
    listStreams: bindOperation(listStreamsOperationDefinition),
    /** Lists all of the tags for a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Attaches a resource-based policy to a cluster. This policy defines access permissions and conditions for the cluster, allowing you to control which principals can perform actions on the cluster. */
    putClusterPolicy: bindOperation(putClusterPolicyOperation()),
    /** Tags a resource with a map of key and value pairs. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** The UpdateCluster API allows you to modify both single-Region and multi-Region cluster configurations. With the multiRegionProperties parameter, you can add or modify witness Region support and manage peer relationships with clusters in other Regions. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
  };
});
