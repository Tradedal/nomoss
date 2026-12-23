import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  ConflictException,
  CreateClusterRequest,
  CreateClusterResponse,
  CreateComputeNodeGroupRequest,
  CreateComputeNodeGroupResponse,
  CreateQueueRequest,
  CreateQueueResponse,
  DeleteClusterRequest,
  DeleteComputeNodeGroupRequest,
  DeleteQueueRequest,
  GetClusterRequest,
  GetClusterResponse,
  GetComputeNodeGroupRequest,
  GetComputeNodeGroupResponse,
  GetQueueRequest,
  GetQueueResponse,
  InternalServerException,
  ListClustersRequest,
  ListClustersResponse,
  ListComputeNodeGroupsRequest,
  ListComputeNodeGroupsResponse,
  ListQueuesRequest,
  ListQueuesResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  RegisterComputeNodeGroupInstanceRequest,
  RegisterComputeNodeGroupInstanceResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateClusterRequest,
  UpdateClusterResponse,
  UpdateComputeNodeGroupRequest,
  UpdateComputeNodeGroupResponse,
  UpdateQueueRequest,
  UpdateQueueResponse,
  ValidationException,
} from "./schemas.js";

export const pcsService: AwsServiceDefinition = {
  service: "com.amazonaws.pcs#AWSParallelComputingService",
  version: "2023-02-10",
  protocol: "awsJson1_0",
  signingName: "pcs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pcs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pcs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pcs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pcs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pcs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pcs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pcs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pcs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pcs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pcs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pcs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pcs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pcs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pcs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pcs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pcs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pcs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pcs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pcs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pcs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pcs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pcs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pcs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pcs-fips.{region}.api.amazonwebservices.eu",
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

const pcsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const pcsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const pcsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const pcsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const pcsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const pcsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const pcsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.CreateCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorServiceQuotaExceededException,
      pcsErrorAccessDeniedException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const createComputeNodeGroupOperation = () =>
  ({
    name: "CreateComputeNodeGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.CreateComputeNodeGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateComputeNodeGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateComputeNodeGroupRequest,
    output: CreateComputeNodeGroupResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorServiceQuotaExceededException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const createQueueOperation = () =>
  ({
    name: "CreateQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.CreateQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateQueueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateQueueRequest,
    output: CreateQueueResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorServiceQuotaExceededException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.DeleteCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteClusterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const deleteComputeNodeGroupOperation = () =>
  ({
    name: "DeleteComputeNodeGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.DeleteComputeNodeGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteComputeNodeGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteComputeNodeGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const deleteQueueOperation = () =>
  ({
    name: "DeleteQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.DeleteQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteQueueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteQueueRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const getClusterOperation = () =>
  ({
    name: "GetCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.GetCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetClusterRequest,
    output: GetClusterResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const getComputeNodeGroupOperation = () =>
  ({
    name: "GetComputeNodeGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.GetComputeNodeGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetComputeNodeGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetComputeNodeGroupRequest,
    output: GetComputeNodeGroupResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const getQueueOperation = () =>
  ({
    name: "GetQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.GetQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetQueueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetQueueRequest,
    output: GetQueueResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.ListClusters",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListClustersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListClustersRequest,
    output: ListClustersResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const listComputeNodeGroupsOperation = () =>
  ({
    name: "ListComputeNodeGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.ListComputeNodeGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListComputeNodeGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListComputeNodeGroupsRequest,
    output: ListComputeNodeGroupsResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const listQueuesOperation = () =>
  ({
    name: "ListQueues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.ListQueues",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListQueuesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListQueuesRequest,
    output: ListQueuesResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.ListTagsForResource",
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
    errors: [pcsErrorResourceNotFoundException],
  }) as const;

const registerComputeNodeGroupInstanceOperation = () =>
  ({
    name: "RegisterComputeNodeGroupInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSParallelComputingService.RegisterComputeNodeGroupInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: RegisterComputeNodeGroupInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RegisterComputeNodeGroupInstanceRequest,
    output: RegisterComputeNodeGroupInstanceResponse,
    errors: [pcsErrorAccessDeniedException, pcsErrorInternalServerException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.TagResource",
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
      pcsErrorServiceQuotaExceededException,
      pcsErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.UntagResource",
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
    errors: [pcsErrorResourceNotFoundException],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.UpdateCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UpdateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateClusterRequest,
    output: UpdateClusterResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const updateComputeNodeGroupOperation = () =>
  ({
    name: "UpdateComputeNodeGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.UpdateComputeNodeGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UpdateComputeNodeGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateComputeNodeGroupRequest,
    output: UpdateComputeNodeGroupResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorServiceQuotaExceededException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

const updateQueueOperation = () =>
  ({
    name: "UpdateQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSParallelComputingService.UpdateQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UpdateQueueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateQueueRequest,
    output: UpdateQueueResponse,
    errors: [
      pcsErrorValidationException,
      pcsErrorServiceQuotaExceededException,
      pcsErrorAccessDeniedException,
      pcsErrorResourceNotFoundException,
      pcsErrorConflictException,
      pcsErrorThrottlingException,
      pcsErrorInternalServerException,
    ],
  }) as const;

/** Creates a cluster in your account. PCS creates the cluster controller in a service-owned account. The cluster controller communicates with the cluster resources in your account. The subnets and security groups for the cluster must already exist before you use this API action. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(createClusterOperation()),
  );

/** Creates a managed set of compute nodes. You associate a compute node group with a cluster through 1 or more PCS queues or as part of the login fleet. A compute node group includes the definition of the compute properties and lifecycle management. PCS uses the information you provide to this API action to launch compute nodes in your account. You can only specify subnets in the same Amazon VPC as your cluster. You receive billing charges for the compute nodes that PCS launches in your account. You can configure common instance settings, such as the AMI, security groups, and SSH key pair, directly on the compute node group, or you can provide a custom EC2 launch template. To use a launch template that PCS manages, set launchTemplateMode to MANAGED and don't provide customLaunchTemplate. In this case, you must specify amiId and securityGroupIds. For more information, see Configuring instance settings for compute node groups in PCS in the PCS User Guide. */
export const makeCreateComputeNodeGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(createComputeNodeGroupOperation()),
  );

/** Creates a job queue. You must associate 1 or more compute node groups with the queue. You can associate 1 compute node group with multiple queues. */
export const makeCreateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(createQueueOperation()),
  );

/** Deletes a cluster and all its linked resources. You must delete all queues and compute node groups associated with the cluster before you can delete the cluster. Success means AWS accepted the request. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(deleteClusterOperation()),
  );

/** Deletes a compute node group. You must delete all queues associated with the compute node group first. Success means AWS accepted the request. */
export const makeDeleteComputeNodeGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(deleteComputeNodeGroupOperation()),
  );

/** Deletes a job queue. If the compute node group associated with this queue isn't associated with any other queues, PCS terminates all the compute nodes for this queue. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(deleteQueueOperation()),
  );

/** Returns detailed information about a running cluster in your account. This API action provides networking information, endpoint information for communication with the scheduler, and provisioning status. */
export const makeGetCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(getClusterOperation()),
  );

/** Returns detailed information about a compute node group. This API action provides networking information, EC2 instance type, compute node group status, and scheduler (such as Slurm) configuration. */
export const makeGetComputeNodeGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(getComputeNodeGroupOperation()),
  );

/** Returns detailed information about a queue. The information includes the compute node groups that the queue uses to schedule jobs. */
export const makeGetQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(getQueueOperation()),
  );

/** Returns a list of running clusters in your account. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(listClustersOperation()),
  );

/** Returns a list of all compute node groups associated with a cluster. This call returns one page. Use listComputeNodeGroupsPages to read subsequent pages. */
export const makeListComputeNodeGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(listComputeNodeGroupsOperation()),
  );

/** Returns a list of all queues associated with a cluster. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(listQueuesOperation()),
  );

/** Returns a list of all tags on an PCS resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(listTagsForResourceOperation()),
  );

/** This API action isn't intended for you to use. */
export const makeRegisterComputeNodeGroupInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(registerComputeNodeGroupInstanceOperation()),
  );

/** Adds or edits tags on an PCS resource. Each tag consists of a tag key and a tag value. The tag key and tag value are case-sensitive strings. The tag value can be an empty (null) string. To add a tag, specify a new tag key and a tag value. To edit a tag, specify an existing tag key and a new tag value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(tagResourceOperation()),
  );

/** Deletes tags from an PCS resource. To delete a tag, specify the tag key and the Amazon Resource Name (ARN) of the PCS resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(untagResourceOperation()),
  );

/** Updates a cluster configuration. You can update the scheduler version, modify scheduler settings, and update accounting configuration for an existing cluster. For more information about updating the scheduler version, see Updating the scheduler version on a cluster in the PCS User Guide. */
export const makeUpdateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(updateClusterOperation()),
  );

/** Updates a compute node group. You can update many of the fields related to your compute node group including the configurations for networking, compute nodes, and settings specific to your scheduler (such as Slurm). */
export const makeUpdateComputeNodeGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(updateComputeNodeGroupOperation()),
  );

/** Updates the compute node group configuration of a queue. Use this API to change the compute node groups that the queue can send jobs to. */
export const makeUpdateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcsService)(updateQueueOperation()),
  );

/** The makePCSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePCSClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(pcsService);
  const bindOperationPages = aws.bindOperationPages(pcsService);
  const listClustersOperationDefinition = listClustersOperation();
  const listComputeNodeGroupsOperationDefinition =
    listComputeNodeGroupsOperation();
  const listQueuesOperationDefinition = listQueuesOperation();
  return {
    /** Creates a cluster in your account. PCS creates the cluster controller in a service-owned account. The cluster controller communicates with the cluster resources in your account. The subnets and security groups for the cluster must already exist before you use this API action. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a managed set of compute nodes. You associate a compute node group with a cluster through 1 or more PCS queues or as part of the login fleet. A compute node group includes the definition of the compute properties and lifecycle management. PCS uses the information you provide to this API action to launch compute nodes in your account. You can only specify subnets in the same Amazon VPC as your cluster. You receive billing charges for the compute nodes that PCS launches in your account. You can configure common instance settings, such as the AMI, security groups, and SSH key pair, directly on the compute node group, or you can provide a custom EC2 launch template. To use a launch template that PCS manages, set launchTemplateMode to MANAGED and don't provide customLaunchTemplate. In this case, you must specify amiId and securityGroupIds. For more information, see Configuring instance settings for compute node groups in PCS in the PCS User Guide. */
    createComputeNodeGroup: bindOperation(createComputeNodeGroupOperation()),
    /** Creates a job queue. You must associate 1 or more compute node groups with the queue. You can associate 1 compute node group with multiple queues. */
    createQueue: bindOperation(createQueueOperation()),
    /** Deletes a cluster and all its linked resources. You must delete all queues and compute node groups associated with the cluster before you can delete the cluster. Success means AWS accepted the request. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes a compute node group. You must delete all queues associated with the compute node group first. Success means AWS accepted the request. */
    deleteComputeNodeGroup: bindOperation(deleteComputeNodeGroupOperation()),
    /** Deletes a job queue. If the compute node group associated with this queue isn't associated with any other queues, PCS terminates all the compute nodes for this queue. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation()),
    /** Returns detailed information about a running cluster in your account. This API action provides networking information, endpoint information for communication with the scheduler, and provisioning status. */
    getCluster: bindOperation(getClusterOperation()),
    /** Returns detailed information about a compute node group. This API action provides networking information, EC2 instance type, compute node group status, and scheduler (such as Slurm) configuration. */
    getComputeNodeGroup: bindOperation(getComputeNodeGroupOperation()),
    /** Returns detailed information about a queue. The information includes the compute node groups that the queue uses to schedule jobs. */
    getQueue: bindOperation(getQueueOperation()),
    /** Returns a list of running clusters in your account. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Returns a list of all compute node groups associated with a cluster. This call returns one page. Use listComputeNodeGroupsPages to read subsequent pages. */
    listComputeNodeGroups: bindOperation(
      listComputeNodeGroupsOperationDefinition,
    ),
    /** Returns a list of all queues associated with a cluster. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperationDefinition),
    /** Returns a list of all tags on an PCS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** This API action isn't intended for you to use. */
    registerComputeNodeGroupInstance: bindOperation(
      registerComputeNodeGroupInstanceOperation(),
    ),
    /** Adds or edits tags on an PCS resource. Each tag consists of a tag key and a tag value. The tag key and tag value are case-sensitive strings. The tag value can be an empty (null) string. To add a tag, specify a new tag key and a tag value. To edit a tag, specify an existing tag key and a new tag value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes tags from an PCS resource. To delete a tag, specify the tag key and the Amazon Resource Name (ARN) of the PCS resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a cluster configuration. You can update the scheduler version, modify scheduler settings, and update accounting configuration for an existing cluster. For more information about updating the scheduler version, see Updating the scheduler version on a cluster in the PCS User Guide. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Updates a compute node group. You can update many of the fields related to your compute node group including the configurations for networking, compute nodes, and settings specific to your scheduler (such as Slurm). */
    updateComputeNodeGroup: bindOperation(updateComputeNodeGroupOperation()),
    /** Updates the compute node group configuration of a queue. Use this API to change the compute node groups that the queue can send jobs to. */
    updateQueue: bindOperation(updateQueueOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComputeNodeGroupsPages: bindOperationPages(
      listComputeNodeGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueuesPages: bindOperationPages(listQueuesOperationDefinition),
  };
});
