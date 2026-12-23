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
  AccessDeniedException,
  ConflictException,
  CreateClusterInput,
  CreateClusterResponseContent,
  CreateStreamInput,
  CreateStreamResponseContent,
  DeleteClusterInput,
  DeleteClusterPolicyInput,
  DeleteClusterPolicyResponseContent,
  DeleteClusterResponseContent,
  DeleteStreamInput,
  DeleteStreamResponseContent,
  GetClusterInput,
  GetClusterPolicyInput,
  GetClusterPolicyResponseContent,
  GetClusterResponseContent,
  GetStreamInput,
  GetStreamResponseContent,
  GetVpcEndpointServiceNameInput,
  GetVpcEndpointServiceNameResponseContent,
  InternalServerException,
  ListClustersInput,
  ListClustersResponseContent,
  ListStreamsInput,
  ListStreamsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  PutClusterPolicyInput,
  PutClusterPolicyResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateClusterInput,
  UpdateClusterResponseContent,
  ValidationException,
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
  schema: ConflictException,
};

const dsqlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const dsqlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const dsqlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const dsqlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const dsqlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const dsqlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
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
      payload: CreateClusterInput.mapFields(
        pick([
          "metricGroups",
          "recoveryPeriodInDays",
          "earlyAccess",
          "clientToken",
          "ephemeral",
          "deletionProtectionEnabled",
          "source",
          "multiRegionProperties",
          "bypassPolicyLockoutSafetyCheck",
          "tags",
          "versions",
          "kmsEncryptionKey",
          "policy",
        ]),
      ),
    },
    input: CreateClusterInput,
    output: CreateClusterResponseContent,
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
      params: CreateStreamInput.mapFields(pick(["clusterIdentifier"])),
      payload: CreateStreamInput.mapFields(
        pick(["ordering", "clientToken", "format", "targetDefinition", "tags"]),
      ),
    },
    input: CreateStreamInput,
    output: CreateStreamResponseContent,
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
      params: DeleteClusterInput.mapFields(pick(["identifier"])),
      query: DeleteClusterInput.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "client-token",
        }),
      ),
    },
    input: DeleteClusterInput,
    output: DeleteClusterResponseContent,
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
      params: DeleteClusterPolicyInput.mapFields(pick(["identifier"])),
      query: DeleteClusterPolicyInput.mapFields(
        pick(["clientToken", "expectedPolicyVersion"]),
      ).pipe(
        encodeKeys({
          clientToken: "client-token",
          expectedPolicyVersion: "expected-policy-version",
        }),
      ),
    },
    input: DeleteClusterPolicyInput,
    output: DeleteClusterPolicyResponseContent,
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
      params: DeleteStreamInput.mapFields(
        pick(["clusterIdentifier", "streamIdentifier"]),
      ),
      query: DeleteStreamInput.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "client-token",
        }),
      ),
    },
    input: DeleteStreamInput,
    output: DeleteStreamResponseContent,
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
      params: GetClusterInput.mapFields(pick(["identifier"])),
      query: GetClusterInput.mapFields(pick(["includeDeleted"])).pipe(
        encodeKeys({
          includeDeleted: "include-deleted",
        }),
      ),
    },
    input: GetClusterInput,
    output: GetClusterResponseContent,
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
      params: GetClusterPolicyInput.mapFields(pick(["identifier"])),
    },
    input: GetClusterPolicyInput,
    output: GetClusterPolicyResponseContent,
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
      params: GetStreamInput.mapFields(
        pick(["clusterIdentifier", "streamIdentifier"]),
      ),
    },
    input: GetStreamInput,
    output: GetStreamResponseContent,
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
      params: GetVpcEndpointServiceNameInput.mapFields(pick(["identifier"])),
    },
    input: GetVpcEndpointServiceNameInput,
    output: GetVpcEndpointServiceNameResponseContent,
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
      query: ListClustersInput.mapFields(
        pick(["maxResults", "nextToken", "includeDeleted"]),
      ).pipe(
        encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
          includeDeleted: "include-deleted",
        }),
      ),
    },
    input: ListClustersInput,
    output: ListClustersResponseContent,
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
      params: ListStreamsInput.mapFields(pick(["clusterIdentifier"])),
      query: ListStreamsInput.mapFields(pick(["maxResults", "nextToken"])).pipe(
        encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
        }),
      ),
    },
    input: ListStreamsInput,
    output: ListStreamsResponseContent,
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
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      params: PutClusterPolicyInput.mapFields(pick(["identifier"])),
      payload: PutClusterPolicyInput.mapFields(
        pick([
          "clientToken",
          "bypassPolicyLockoutSafetyCheck",
          "policy",
          "expectedPolicyVersion",
        ]),
      ),
    },
    input: PutClusterPolicyInput,
    output: PutClusterPolicyResponseContent,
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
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
      params: UpdateClusterInput.mapFields(pick(["identifier"])),
      payload: UpdateClusterInput.mapFields(
        pick([
          "metricGroups",
          "recoveryPeriodInDays",
          "clientToken",
          "kmsEncryptionKey",
          "deletionProtectionEnabled",
          "multiRegionProperties",
        ]),
      ),
    },
    input: UpdateClusterInput,
    output: UpdateClusterResponseContent,
    errors: [
      dsqlErrorConflictException,
      dsqlErrorResourceNotFoundException,
      dsqlErrorValidationException,
      dsqlErrorAccessDeniedException,
      dsqlErrorInternalServerException,
      dsqlErrorThrottlingException,
    ],
  }) as const;

/** The CreateCluster API allows you to create both single-Region clusters and multi-Region clusters. Use the multiRegionProperties parameter to create a multi-Region cluster. A multi-Region cluster has either two peer Regions and a witness Region, or three peer Regions and no witness Region. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(createClusterOperation()),
  );

/** Creates a new change data capture (CDC) stream for an Aurora DSQL cluster. The stream captures database changes and delivers them to the specified target destination. */
export const makeCreateStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(createStreamOperation()),
  );

/** Deletes a cluster in Amazon Aurora DSQL. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(deleteClusterOperation()),
  );

/** Deletes the resource-based policy attached to a cluster. This removes all access permissions defined by the policy, reverting to default access controls. */
export const makeDeleteClusterPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(deleteClusterPolicyOperation()),
  );

/** Deletes a stream from a cluster. */
export const makeDeleteStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(deleteStreamOperation()),
  );

/** Retrieves information about a cluster. */
export const makeGetCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getClusterOperation()),
  );

/** Retrieves the resource-based policy document attached to a cluster. This policy defines the access permissions and conditions for the cluster. */
export const makeGetClusterPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getClusterPolicyOperation()),
  );

/** Retrieves information about a stream. */
export const makeGetStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getStreamOperation()),
  );

/** Retrieves the VPC endpoint service name. */
export const makeGetVpcEndpointServiceName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(getVpcEndpointServiceNameOperation()),
  );

/** Retrieves information about a list of clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(listClustersOperation()),
  );

/** Retrieves information about a list of streams for a cluster. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(listStreamsOperation()),
  );

/** Lists all of the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(listTagsForResourceOperation()),
  );

/** Attaches a resource-based policy to a cluster. This policy defines access permissions and conditions for the cluster, allowing you to control which principals can perform actions on the cluster. */
export const makePutClusterPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(putClusterPolicyOperation()),
  );

/** Tags a resource with a map of key and value pairs. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(untagResourceOperation()),
  );

/** The UpdateCluster API allows you to modify both single-Region and multi-Region cluster configurations. Use the multiRegionProperties parameter to set the peer clusters of a multi-Region cluster. For a cluster that has a witness Region, you can also set the witness Region. */
export const makeUpdateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dsqlService)(updateClusterOperation()),
  );

/** The makeDSQLClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDSQLClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(dsqlService);
  const bindOperationPages = aws.bindOperationPages(dsqlService);
  const listClustersOperationDefinition = listClustersOperation();
  const listStreamsOperationDefinition = listStreamsOperation();
  return {
    /** The CreateCluster API allows you to create both single-Region clusters and multi-Region clusters. Use the multiRegionProperties parameter to create a multi-Region cluster. A multi-Region cluster has either two peer Regions and a witness Region, or three peer Regions and no witness Region. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new change data capture (CDC) stream for an Aurora DSQL cluster. The stream captures database changes and delivers them to the specified target destination. */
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
    /** The UpdateCluster API allows you to modify both single-Region and multi-Region cluster configurations. Use the multiRegionProperties parameter to set the peer clusters of a multi-Region cluster. For a cluster that has a witness Region, you can also set the witness Region. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
  };
});
