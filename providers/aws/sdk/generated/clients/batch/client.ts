import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  CancelJobRequest,
  CancelJobsRequest,
  CancelJobsResponseContent,
  ClientException,
  CreateComputeEnvironmentRequest,
  CreateComputeEnvironmentResponseContent,
  CreateConsumableResourceRequest,
  CreateConsumableResourceResponseContent,
  CreateJobQueueRequest,
  CreateJobQueueResponseContent,
  CreateQuotaShareRequest,
  CreateQuotaShareResponseContent,
  CreateSchedulingPolicyRequest,
  CreateSchedulingPolicyResponseContent,
  CreateServiceEnvironmentRequest,
  CreateServiceEnvironmentResponseContent,
  DeleteComputeEnvironmentRequest,
  DeleteConsumableResourceRequest,
  DeleteJobQueueRequest,
  DeleteQuotaShareRequest,
  DeleteSchedulingPolicyRequest,
  DeleteServiceEnvironmentRequest,
  DeregisterJobDefinitionRequest,
  DescribeComputeEnvironmentsRequest,
  DescribeComputeEnvironmentsResponseContent,
  DescribeConsumableResourceRequest,
  DescribeConsumableResourceResponseContent,
  DescribeJobDefinitionsRequest,
  DescribeJobDefinitionsResponseContent,
  DescribeJobQueuesRequest,
  DescribeJobQueuesResponseContent,
  DescribeJobsRequest,
  DescribeJobsResponseContent,
  DescribeQuotaShareRequest,
  DescribeQuotaShareResponseContent,
  DescribeSchedulingPoliciesRequest,
  DescribeSchedulingPoliciesResponseContent,
  DescribeServiceEnvironmentsRequest,
  DescribeServiceEnvironmentsResponseContent,
  DescribeServiceJobRequest,
  DescribeServiceJobResponseContent,
  GetJobQueueSnapshotRequest,
  GetJobQueueSnapshotResponseContent,
  ListConsumableResourcesRequest,
  ListConsumableResourcesResponseContent,
  ListJobsByConsumableResourceRequest,
  ListJobsByConsumableResourceResponseContent,
  ListJobsRequest,
  ListJobsResponseContent,
  ListQuotaSharesRequest,
  ListQuotaSharesResponseContent,
  ListSchedulingPoliciesRequest,
  ListSchedulingPoliciesResponseContent,
  ListServiceJobsRequest,
  ListServiceJobsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  RegisterJobDefinitionRequest,
  RegisterJobDefinitionResponseContent,
  ServerException,
  SubmitJobRequest,
  SubmitJobResponseContent,
  SubmitServiceJobRequest,
  SubmitServiceJobResponseContent,
  TagResourceRequest,
  TerminateJobRequest,
  TerminateJobsRequest,
  TerminateJobsResponseContent,
  TerminateServiceJobRequest,
  TerminateServiceJobsRequest,
  TerminateServiceJobsResponseContent,
  UntagResourceRequest,
  UpdateComputeEnvironmentRequest,
  UpdateComputeEnvironmentResponseContent,
  UpdateConsumableResourceRequest,
  UpdateConsumableResourceResponseContent,
  UpdateJobQueueRequest,
  UpdateJobQueueResponseContent,
  UpdateQuotaShareRequest,
  UpdateQuotaShareResponseContent,
  UpdateSchedulingPolicyRequest,
  UpdateServiceEnvironmentRequest,
  UpdateServiceEnvironmentResponseContent,
  UpdateServiceJobRequest,
  UpdateServiceJobResponseContent,
} from "./schemas.js";

export const batchService: AwsServiceDefinition = {
  service: "com.amazonaws.batch#AWSBatchV20160810",
  version: "2016-08-10",
  protocol: "restJson1",
  signingName: "batch",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://batch.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://batch.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://batch.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://batch.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://batch.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://batch.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://fips.batch.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://batch.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://batch-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://batch-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://batch-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://batch-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://batch-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://batch.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://batch.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://batch.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://batch.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://batch.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://batch.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://batch-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://batch-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://batch-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://batch-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://batch-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://batch-fips.{region}.api.amazonwebservices.eu",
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

const batchErrorClientException = {
  name: "ClientException",
  retryable: null,
  schema: ClientException,
};

const batchErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: ServerException,
};

const cancelJobOperation = () =>
  ({
    name: "CancelJob",
    method: "POST",
    path: "/v1/canceljob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CancelJobRequest.mapFields(pick(["jobId", "reason"])),
    },
    input: CancelJobRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const cancelJobsOperation = () =>
  ({
    name: "CancelJobs",
    method: "POST",
    path: "/v1/canceljobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CancelJobsRequest.mapFields(pick(["reason", "jobs"])),
    },
    input: CancelJobsRequest,
    output: CancelJobsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const createComputeEnvironmentOperation = () =>
  ({
    name: "CreateComputeEnvironment",
    method: "POST",
    path: "/v1/createcomputeenvironment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateComputeEnvironmentRequest.mapFields(
        pick([
          "ecsSettings",
          "serviceRole",
          "unmanagedvCpus",
          "context",
          "computeResources",
          "state",
          "type",
          "computeEnvironmentName",
          "tags",
          "eksConfiguration",
        ]),
      ),
    },
    input: CreateComputeEnvironmentRequest,
    output: CreateComputeEnvironmentResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const createConsumableResourceOperation = () =>
  ({
    name: "CreateConsumableResource",
    method: "POST",
    path: "/v1/createconsumableresource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateConsumableResourceRequest.mapFields(
        pick([
          "totalQuantity",
          "consumableResourceName",
          "resourceType",
          "tags",
        ]),
      ),
    },
    input: CreateConsumableResourceRequest,
    output: CreateConsumableResourceResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const createJobQueueOperation = () =>
  ({
    name: "CreateJobQueue",
    method: "POST",
    path: "/v1/createjobqueue",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateJobQueueRequest.mapFields(
        pick([
          "computeEnvironmentOrder",
          "jobStateTimeLimitActions",
          "jobQueueType",
          "jobQueueName",
          "state",
          "priority",
          "serviceEnvironmentOrder",
          "schedulingPolicyArn",
          "tags",
        ]),
      ),
    },
    input: CreateJobQueueRequest,
    output: CreateJobQueueResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const createQuotaShareOperation = () =>
  ({
    name: "CreateQuotaShare",
    method: "POST",
    path: "/v1/createquotashare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateQuotaShareRequest.mapFields(
        pick([
          "jobQueue",
          "quotaShareName",
          "capacityLimits",
          "state",
          "resourceSharingConfiguration",
          "preemptionConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateQuotaShareRequest,
    output: CreateQuotaShareResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const createSchedulingPolicyOperation = () =>
  ({
    name: "CreateSchedulingPolicy",
    method: "POST",
    path: "/v1/createschedulingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSchedulingPolicyRequest.mapFields(
        pick(["fairsharePolicy", "quotaSharePolicy", "name", "tags"]),
      ),
    },
    input: CreateSchedulingPolicyRequest,
    output: CreateSchedulingPolicyResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const createServiceEnvironmentOperation = () =>
  ({
    name: "CreateServiceEnvironment",
    method: "POST",
    path: "/v1/createserviceenvironment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateServiceEnvironmentRequest.mapFields(
        pick([
          "serviceEnvironmentType",
          "capacityLimits",
          "state",
          "serviceEnvironmentName",
          "tags",
        ]),
      ),
    },
    input: CreateServiceEnvironmentRequest,
    output: CreateServiceEnvironmentResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deleteComputeEnvironmentOperation = () =>
  ({
    name: "DeleteComputeEnvironment",
    method: "POST",
    path: "/v1/deletecomputeenvironment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteComputeEnvironmentRequest.mapFields(
        pick(["computeEnvironment"]),
      ),
    },
    input: DeleteComputeEnvironmentRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deleteConsumableResourceOperation = () =>
  ({
    name: "DeleteConsumableResource",
    method: "POST",
    path: "/v1/deleteconsumableresource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteConsumableResourceRequest.mapFields(
        pick(["consumableResource"]),
      ),
    },
    input: DeleteConsumableResourceRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deleteJobQueueOperation = () =>
  ({
    name: "DeleteJobQueue",
    method: "POST",
    path: "/v1/deletejobqueue",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteJobQueueRequest.mapFields(pick(["jobQueue"])),
    },
    input: DeleteJobQueueRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deleteQuotaShareOperation = () =>
  ({
    name: "DeleteQuotaShare",
    method: "POST",
    path: "/v1/deletequotashare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteQuotaShareRequest.mapFields(pick(["quotaShareArn"])),
    },
    input: DeleteQuotaShareRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deleteSchedulingPolicyOperation = () =>
  ({
    name: "DeleteSchedulingPolicy",
    method: "POST",
    path: "/v1/deleteschedulingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteSchedulingPolicyRequest.mapFields(pick(["arn"])),
    },
    input: DeleteSchedulingPolicyRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deleteServiceEnvironmentOperation = () =>
  ({
    name: "DeleteServiceEnvironment",
    method: "POST",
    path: "/v1/deleteserviceenvironment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteServiceEnvironmentRequest.mapFields(
        pick(["serviceEnvironment"]),
      ),
    },
    input: DeleteServiceEnvironmentRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const deregisterJobDefinitionOperation = () =>
  ({
    name: "DeregisterJobDefinition",
    method: "POST",
    path: "/v1/deregisterjobdefinition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeregisterJobDefinitionRequest.mapFields(
        pick(["jobDefinition"]),
      ),
    },
    input: DeregisterJobDefinitionRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeComputeEnvironmentsOperation = () =>
  ({
    name: "DescribeComputeEnvironments",
    method: "POST",
    path: "/v1/describecomputeenvironments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeComputeEnvironmentsRequest.mapFields(
        pick(["computeEnvironments", "maxResults", "nextToken"]),
      ),
    },
    input: DescribeComputeEnvironmentsRequest,
    output: DescribeComputeEnvironmentsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeConsumableResourceOperation = () =>
  ({
    name: "DescribeConsumableResource",
    method: "POST",
    path: "/v1/describeconsumableresource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeConsumableResourceRequest.mapFields(
        pick(["consumableResource"]),
      ),
    },
    input: DescribeConsumableResourceRequest,
    output: DescribeConsumableResourceResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeJobDefinitionsOperation = () =>
  ({
    name: "DescribeJobDefinitions",
    method: "POST",
    path: "/v1/describejobdefinitions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeJobDefinitionsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "jobDefinitionName",
          "jobDefinitions",
          "status",
        ]),
      ),
    },
    input: DescribeJobDefinitionsRequest,
    output: DescribeJobDefinitionsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeJobQueuesOperation = () =>
  ({
    name: "DescribeJobQueues",
    method: "POST",
    path: "/v1/describejobqueues",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeJobQueuesRequest.mapFields(
        pick(["maxResults", "nextToken", "jobQueues"]),
      ),
    },
    input: DescribeJobQueuesRequest,
    output: DescribeJobQueuesResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeJobsOperation = () =>
  ({
    name: "DescribeJobs",
    method: "POST",
    path: "/v1/describejobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeJobsRequest.mapFields(pick(["jobs"])),
    },
    input: DescribeJobsRequest,
    output: DescribeJobsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeQuotaShareOperation = () =>
  ({
    name: "DescribeQuotaShare",
    method: "POST",
    path: "/v1/describequotashare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeQuotaShareRequest.mapFields(pick(["quotaShareArn"])),
    },
    input: DescribeQuotaShareRequest,
    output: DescribeQuotaShareResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeSchedulingPoliciesOperation = () =>
  ({
    name: "DescribeSchedulingPolicies",
    method: "POST",
    path: "/v1/describeschedulingpolicies",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeSchedulingPoliciesRequest.mapFields(pick(["arns"])),
    },
    input: DescribeSchedulingPoliciesRequest,
    output: DescribeSchedulingPoliciesResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeServiceEnvironmentsOperation = () =>
  ({
    name: "DescribeServiceEnvironments",
    method: "POST",
    path: "/v1/describeserviceenvironments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeServiceEnvironmentsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceEnvironments"]),
      ),
    },
    input: DescribeServiceEnvironmentsRequest,
    output: DescribeServiceEnvironmentsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const describeServiceJobOperation = () =>
  ({
    name: "DescribeServiceJob",
    method: "POST",
    path: "/v1/describeservicejob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeServiceJobRequest.mapFields(pick(["jobId"])),
    },
    input: DescribeServiceJobRequest,
    output: DescribeServiceJobResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const getJobQueueSnapshotOperation = () =>
  ({
    name: "GetJobQueueSnapshot",
    method: "POST",
    path: "/v1/getjobqueuesnapshot",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetJobQueueSnapshotRequest.mapFields(pick(["jobQueue"])),
    },
    input: GetJobQueueSnapshotRequest,
    output: GetJobQueueSnapshotResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listConsumableResourcesOperation = () =>
  ({
    name: "ListConsumableResources",
    method: "POST",
    path: "/v1/listconsumableresources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListConsumableResourcesRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListConsumableResourcesRequest,
    output: ListConsumableResourcesResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "POST",
    path: "/v1/listjobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListJobsRequest.mapFields(
        pick([
          "jobStatus",
          "jobQueue",
          "multiNodeJobId",
          "maxResults",
          "nextToken",
          "filters",
          "arrayJobId",
        ]),
      ),
    },
    input: ListJobsRequest,
    output: ListJobsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listJobsByConsumableResourceOperation = () =>
  ({
    name: "ListJobsByConsumableResource",
    method: "POST",
    path: "/v1/listjobsbyconsumableresource",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListJobsByConsumableResourceRequest.mapFields(
        pick(["consumableResource", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListJobsByConsumableResourceRequest,
    output: ListJobsByConsumableResourceResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listQuotaSharesOperation = () =>
  ({
    name: "ListQuotaShares",
    method: "POST",
    path: "/v1/listquotashares",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListQuotaSharesRequest.mapFields(
        pick(["jobQueue", "maxResults", "nextToken"]),
      ),
    },
    input: ListQuotaSharesRequest,
    output: ListQuotaSharesResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listSchedulingPoliciesOperation = () =>
  ({
    name: "ListSchedulingPolicies",
    method: "POST",
    path: "/v1/listschedulingpolicies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSchedulingPoliciesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListSchedulingPoliciesRequest,
    output: ListSchedulingPoliciesResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listServiceJobsOperation = () =>
  ({
    name: "ListServiceJobs",
    method: "POST",
    path: "/v1/listservicejobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListServiceJobsRequest.mapFields(
        pick(["jobStatus", "jobQueue", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListServiceJobsRequest,
    output: ListServiceJobsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const registerJobDefinitionOperation = () =>
  ({
    name: "RegisterJobDefinition",
    method: "POST",
    path: "/v1/registerjobdefinition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RegisterJobDefinitionRequest.mapFields(
        pick([
          "propagateTags",
          "ecsProperties",
          "jobDefinitionName",
          "type",
          "eksProperties",
          "consumableResourceProperties",
          "timeout",
          "nodeProperties",
          "tags",
          "schedulingPriority",
          "platformCapabilities",
          "containerProperties",
          "retryStrategy",
          "parameters",
        ]),
      ),
    },
    input: RegisterJobDefinitionRequest,
    output: RegisterJobDefinitionResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const submitJobOperation = () =>
  ({
    name: "SubmitJob",
    method: "POST",
    path: "/v1/submitjob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SubmitJobRequest.mapFields(
        pick([
          "jobName",
          "jobQueue",
          "eksPropertiesOverride",
          "dependsOn",
          "nodeOverrides",
          "propagateTags",
          "schedulingPriorityOverride",
          "shareIdentifier",
          "arrayProperties",
          "timeout",
          "tags",
          "containerOverrides",
          "ecsPropertiesOverride",
          "consumableResourcePropertiesOverride",
          "retryStrategy",
          "parameters",
          "jobDefinition",
        ]),
      ),
    },
    input: SubmitJobRequest,
    output: SubmitJobResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const submitServiceJobOperation = () =>
  ({
    name: "SubmitServiceJob",
    method: "POST",
    path: "/v1/submitservicejob",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SubmitServiceJobRequest.mapFields(
        pick([
          "jobName",
          "timeoutConfig",
          "schedulingPriority",
          "jobQueue",
          "quotaShareName",
          "clientToken",
          "serviceRequestPayload",
          "serviceJobType",
          "shareIdentifier",
          "retryStrategy",
          "preemptionConfiguration",
          "tags",
        ]),
      ),
    },
    input: SubmitServiceJobRequest,
    output: SubmitServiceJobResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const terminateJobOperation = () =>
  ({
    name: "TerminateJob",
    method: "POST",
    path: "/v1/terminatejob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TerminateJobRequest.mapFields(pick(["jobId", "reason"])),
    },
    input: TerminateJobRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const terminateJobsOperation = () =>
  ({
    name: "TerminateJobs",
    method: "POST",
    path: "/v1/terminatejobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TerminateJobsRequest.mapFields(pick(["reason", "jobs"])),
    },
    input: TerminateJobsRequest,
    output: TerminateJobsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const terminateServiceJobOperation = () =>
  ({
    name: "TerminateServiceJob",
    method: "POST",
    path: "/v1/terminateservicejob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TerminateServiceJobRequest.mapFields(pick(["jobId", "reason"])),
    },
    input: TerminateServiceJobRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const terminateServiceJobsOperation = () =>
  ({
    name: "TerminateServiceJobs",
    method: "POST",
    path: "/v1/terminateservicejobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TerminateServiceJobsRequest.mapFields(pick(["reason", "jobs"])),
    },
    input: TerminateServiceJobsRequest,
    output: TerminateServiceJobsResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateComputeEnvironmentOperation = () =>
  ({
    name: "UpdateComputeEnvironment",
    method: "POST",
    path: "/v1/updatecomputeenvironment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateComputeEnvironmentRequest.mapFields(
        pick([
          "computeEnvironment",
          "ecsSettings",
          "serviceRole",
          "updatePolicy",
          "unmanagedvCpus",
          "context",
          "computeResources",
          "state",
          "eksConfiguration",
        ]),
      ),
    },
    input: UpdateComputeEnvironmentRequest,
    output: UpdateComputeEnvironmentResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateConsumableResourceOperation = () =>
  ({
    name: "UpdateConsumableResource",
    method: "POST",
    path: "/v1/updateconsumableresource",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateConsumableResourceRequest.mapFields(
        pick(["quantity", "consumableResource", "clientToken", "operation"]),
      ),
    },
    input: UpdateConsumableResourceRequest,
    output: UpdateConsumableResourceResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateJobQueueOperation = () =>
  ({
    name: "UpdateJobQueue",
    method: "POST",
    path: "/v1/updatejobqueue",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateJobQueueRequest.mapFields(
        pick([
          "computeEnvironmentOrder",
          "jobQueue",
          "jobStateTimeLimitActions",
          "state",
          "priority",
          "serviceEnvironmentOrder",
          "schedulingPolicyArn",
        ]),
      ),
    },
    input: UpdateJobQueueRequest,
    output: UpdateJobQueueResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateQuotaShareOperation = () =>
  ({
    name: "UpdateQuotaShare",
    method: "POST",
    path: "/v1/updatequotashare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateQuotaShareRequest.mapFields(
        pick([
          "capacityLimits",
          "state",
          "quotaShareArn",
          "resourceSharingConfiguration",
          "preemptionConfiguration",
        ]),
      ),
    },
    input: UpdateQuotaShareRequest,
    output: UpdateQuotaShareResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateSchedulingPolicyOperation = () =>
  ({
    name: "UpdateSchedulingPolicy",
    method: "POST",
    path: "/v1/updateschedulingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateSchedulingPolicyRequest.mapFields(
        pick(["fairsharePolicy", "quotaSharePolicy", "arn"]),
      ),
    },
    input: UpdateSchedulingPolicyRequest,
    output: Empty(200),
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateServiceEnvironmentOperation = () =>
  ({
    name: "UpdateServiceEnvironment",
    method: "POST",
    path: "/v1/updateserviceenvironment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateServiceEnvironmentRequest.mapFields(
        pick(["serviceEnvironment", "capacityLimits", "state"]),
      ),
    },
    input: UpdateServiceEnvironmentRequest,
    output: UpdateServiceEnvironmentResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

const updateServiceJobOperation = () =>
  ({
    name: "UpdateServiceJob",
    method: "POST",
    path: "/v1/updateservicejob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateServiceJobRequest.mapFields(
        pick(["jobId", "schedulingPriority"]),
      ),
    },
    input: UpdateServiceJobRequest,
    output: UpdateServiceJobResponseContent,
    errors: [batchErrorClientException, batchErrorServerException],
  }) as const;

/** Cancels a job in an Batch job queue. Jobs that are in a SUBMITTED, PENDING, or RUNNABLE state are cancelled and the job status is updated to FAILED. Success means AWS accepted the request. */
export const makeCancelJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(cancelJobOperation()),
  );

/** Cancels up to 50 jobs in an Batch job queue. This is a bulk version of CancelJob. Jobs that are in a SUBMITTED, PENDING, or RUNNABLE state are cancelled and the job status is updated to FAILED. */
export const makeCancelJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(cancelJobsOperation()),
  );

/** Creates an Batch compute environment. You can create MANAGED or UNMANAGED compute environments. MANAGED compute environments can use Amazon EC2 or Fargate resources. UNMANAGED compute environments can only use EC2 resources. */
export const makeCreateComputeEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(createComputeEnvironmentOperation()),
  );

/** Creates an Batch consumable resource. */
export const makeCreateConsumableResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(createConsumableResourceOperation()),
  );

/** Creates an Batch job queue. When you create a job queue, you associate one or more compute environments to the queue and assign an order of preference for the compute environments. */
export const makeCreateJobQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(createJobQueueOperation()),
  );

/** Creates an Batch quota share. Each quota share operates as a virtual queue with a configured compute capacity, resource sharing strategy, and borrow limits. */
export const makeCreateQuotaShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(createQuotaShareOperation()),
  );

/** Creates an Batch scheduling policy. */
export const makeCreateSchedulingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(createSchedulingPolicyOperation()),
  );

/** Creates a service environment for running service jobs. Service environments define capacity limits for specific service types such as SageMaker Training jobs. */
export const makeCreateServiceEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(createServiceEnvironmentOperation()),
  );

/** Deletes an Batch compute environment. Success means AWS accepted the request. */
export const makeDeleteComputeEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deleteComputeEnvironmentOperation()),
  );

/** Deletes the specified consumable resource. Success means AWS accepted the request. */
export const makeDeleteConsumableResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deleteConsumableResourceOperation()),
  );

/** Deletes the specified job queue. You must first disable submissions for a queue with the UpdateJobQueue operation. All jobs in the queue are eventually terminated when you delete a job queue. Success means AWS accepted the request. */
export const makeDeleteJobQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deleteJobQueueOperation()),
  );

/** Deletes the specified quota share. You must first disable submissions for the share by updating the state to DISABLED using the UpdateQuotaShare operation. All jobs in the share are eventually terminated when you delete a quota share. Success means AWS accepted the request. */
export const makeDeleteQuotaShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deleteQuotaShareOperation()),
  );

/** Deletes the specified scheduling policy. Success means AWS accepted the request. */
export const makeDeleteSchedulingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deleteSchedulingPolicyOperation()),
  );

/** Deletes a Service environment. Before you can delete a service environment, you must first set its state to DISABLED with the UpdateServiceEnvironment API operation and disassociate it from any job queues with the UpdateJobQueue API operation. Success means AWS accepted the request. */
export const makeDeleteServiceEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deleteServiceEnvironmentOperation()),
  );

/** Deregisters an Batch job definition. Job definitions are permanently deleted after 180 days. Success means AWS accepted the request. */
export const makeDeregisterJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(deregisterJobDefinitionOperation()),
  );

/** Describes one or more of your compute environments. This call returns one page. Use describeComputeEnvironmentsPages to read subsequent pages. */
export const makeDescribeComputeEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeComputeEnvironmentsOperation()),
  );

/** Returns a description of the specified consumable resource. */
export const makeDescribeConsumableResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeConsumableResourceOperation()),
  );

/** Describes a list of job definitions. You can specify a status (such as ACTIVE) to only return job definitions that match that status. This call returns one page. Use describeJobDefinitionsPages to read subsequent pages. */
export const makeDescribeJobDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeJobDefinitionsOperation()),
  );

/** Describes one or more of your job queues. This call returns one page. Use describeJobQueuesPages to read subsequent pages. */
export const makeDescribeJobQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeJobQueuesOperation()),
  );

/** Describes a list of Batch jobs. */
export const makeDescribeJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeJobsOperation()),
  );

/** Returns a description of the specified quota share. */
export const makeDescribeQuotaShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeQuotaShareOperation()),
  );

/** Describes one or more of your scheduling policies. */
export const makeDescribeSchedulingPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeSchedulingPoliciesOperation()),
  );

/** Describes one or more of your service environments. This call returns one page. Use describeServiceEnvironmentsPages to read subsequent pages. */
export const makeDescribeServiceEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeServiceEnvironmentsOperation()),
  );

/** The details of a service job. */
export const makeDescribeServiceJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(describeServiceJobOperation()),
  );

/** Provides a snapshot of job queue state, including ordering of RUNNABLE jobs, as well as capacity utilization for already dispatched jobs. The first 100 RUNNABLE jobs in the job queue are listed in order of dispatch. For job queues with an attached quota-share policy, the first RUNNABLE job in each quota share is also listed. Capacity utilization for the job queue is provided, as well as break downs by share for job queues with attached fair-share or quota-share scheduling policies. */
export const makeGetJobQueueSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(getJobQueueSnapshotOperation()),
  );

/** Returns a list of Batch consumable resources. This call returns one page. Use listConsumableResourcesPages to read subsequent pages. */
export const makeListConsumableResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listConsumableResourcesOperation()),
  );

/** Returns a list of Batch jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listJobsOperation()),
  );

/** Returns a list of Batch jobs that require a specific consumable resource. This call returns one page. Use listJobsByConsumableResourcePages to read subsequent pages. */
export const makeListJobsByConsumableResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listJobsByConsumableResourceOperation()),
  );

/** Returns a list of Batch quota shares associated with a job queue. This call returns one page. Use listQuotaSharesPages to read subsequent pages. */
export const makeListQuotaShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listQuotaSharesOperation()),
  );

/** Returns a list of Batch scheduling policies. This call returns one page. Use listSchedulingPoliciesPages to read subsequent pages. */
export const makeListSchedulingPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listSchedulingPoliciesOperation()),
  );

/** Returns a list of service jobs for a specified job queue. This call returns one page. Use listServiceJobsPages to read subsequent pages. */
export const makeListServiceJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listServiceJobsOperation()),
  );

/** Lists the tags for an Batch resource. Batch resources that support tags are compute environments, jobs, job definitions, job queues, and scheduling policies. ARNs for child jobs of array and multi-node parallel (MNP) jobs aren't supported. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(listTagsForResourceOperation()),
  );

/** Registers an Batch job definition. */
export const makeRegisterJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(registerJobDefinitionOperation()),
  );

/** Submits an Batch job from a job definition. Parameters that are specified during SubmitJob override parameters defined in the job definition. vCPU and memory requirements that are specified in the resourceRequirements objects in the job definition are the exception. They can't be overridden this way using the memory and vcpus parameters. Rather, you must specify updates to job definition parameters in a resourceRequirements object that's included in the containerOverrides parameter. */
export const makeSubmitJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(submitJobOperation()),
  );

/** Submits a service job to a specified job queue to run on SageMaker AI. A service job is a unit of work that you submit to Batch for execution on SageMaker AI. */
export const makeSubmitServiceJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(submitServiceJobOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well. Batch resources that support tags are compute environments, jobs, job definitions, job queues, and scheduling policies. ARNs for child jobs of array and multi-node parallel (MNP) jobs aren't supported. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(tagResourceOperation()),
  );

/** Terminates a job in a job queue. Jobs that are in the STARTING or RUNNING state are terminated, which causes them to transition to FAILED. Jobs that have not progressed to the STARTING state are cancelled. Success means AWS accepted the request. */
export const makeTerminateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(terminateJobOperation()),
  );

/** Terminates up to 50 jobs in a job queue. This is a bulk version of TerminateJob. Jobs that are in the STARTING or RUNNING state are terminated, which causes them to transition to FAILED. Jobs that have not progressed to the STARTING state are cancelled. */
export const makeTerminateJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(terminateJobsOperation()),
  );

/** Terminates a service job in a job queue. Success means AWS accepted the request. */
export const makeTerminateServiceJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(terminateServiceJobOperation()),
  );

/** Terminates up to 50 service jobs in a job queue. This is a bulk version of TerminateServiceJob. */
export const makeTerminateServiceJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(terminateServiceJobsOperation()),
  );

/** Deletes specified tags from an Batch resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(untagResourceOperation()),
  );

/** Updates an Batch compute environment. */
export const makeUpdateComputeEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateComputeEnvironmentOperation()),
  );

/** Updates a consumable resource. */
export const makeUpdateConsumableResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateConsumableResourceOperation()),
  );

/** Updates a job queue. */
export const makeUpdateJobQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateJobQueueOperation()),
  );

/** Updates a quota share. */
export const makeUpdateQuotaShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateQuotaShareOperation()),
  );

/** Updates a scheduling policy. Success means AWS accepted the request. */
export const makeUpdateSchedulingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateSchedulingPolicyOperation()),
  );

/** Updates a service environment. You can update the state of a service environment from ENABLED to DISABLED to prevent new service jobs from being placed in the service environment. */
export const makeUpdateServiceEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateServiceEnvironmentOperation()),
  );

/** Updates the priority of a specified service job in an Batch job queue. */
export const makeUpdateServiceJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(batchService)(updateServiceJobOperation()),
  );

/** The makeBatchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBatchClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(batchService);
  const bindOperationPages = aws.bindOperationPages(batchService);
  const describeComputeEnvironmentsOperationDefinition =
    describeComputeEnvironmentsOperation();
  const describeJobDefinitionsOperationDefinition =
    describeJobDefinitionsOperation();
  const describeJobQueuesOperationDefinition = describeJobQueuesOperation();
  const describeServiceEnvironmentsOperationDefinition =
    describeServiceEnvironmentsOperation();
  const listConsumableResourcesOperationDefinition =
    listConsumableResourcesOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listJobsByConsumableResourceOperationDefinition =
    listJobsByConsumableResourceOperation();
  const listQuotaSharesOperationDefinition = listQuotaSharesOperation();
  const listSchedulingPoliciesOperationDefinition =
    listSchedulingPoliciesOperation();
  const listServiceJobsOperationDefinition = listServiceJobsOperation();
  return {
    /** Cancels a job in an Batch job queue. Jobs that are in a SUBMITTED, PENDING, or RUNNABLE state are cancelled and the job status is updated to FAILED. Success means AWS accepted the request. */
    cancelJob: bindOperation(cancelJobOperation()),
    /** Cancels up to 50 jobs in an Batch job queue. This is a bulk version of CancelJob. Jobs that are in a SUBMITTED, PENDING, or RUNNABLE state are cancelled and the job status is updated to FAILED. */
    cancelJobs: bindOperation(cancelJobsOperation()),
    /** Creates an Batch compute environment. You can create MANAGED or UNMANAGED compute environments. MANAGED compute environments can use Amazon EC2 or Fargate resources. UNMANAGED compute environments can only use EC2 resources. */
    createComputeEnvironment: bindOperation(
      createComputeEnvironmentOperation(),
    ),
    /** Creates an Batch consumable resource. */
    createConsumableResource: bindOperation(
      createConsumableResourceOperation(),
    ),
    /** Creates an Batch job queue. When you create a job queue, you associate one or more compute environments to the queue and assign an order of preference for the compute environments. */
    createJobQueue: bindOperation(createJobQueueOperation()),
    /** Creates an Batch quota share. Each quota share operates as a virtual queue with a configured compute capacity, resource sharing strategy, and borrow limits. */
    createQuotaShare: bindOperation(createQuotaShareOperation()),
    /** Creates an Batch scheduling policy. */
    createSchedulingPolicy: bindOperation(createSchedulingPolicyOperation()),
    /** Creates a service environment for running service jobs. Service environments define capacity limits for specific service types such as SageMaker Training jobs. */
    createServiceEnvironment: bindOperation(
      createServiceEnvironmentOperation(),
    ),
    /** Deletes an Batch compute environment. Success means AWS accepted the request. */
    deleteComputeEnvironment: bindOperation(
      deleteComputeEnvironmentOperation(),
    ),
    /** Deletes the specified consumable resource. Success means AWS accepted the request. */
    deleteConsumableResource: bindOperation(
      deleteConsumableResourceOperation(),
    ),
    /** Deletes the specified job queue. You must first disable submissions for a queue with the UpdateJobQueue operation. All jobs in the queue are eventually terminated when you delete a job queue. Success means AWS accepted the request. */
    deleteJobQueue: bindOperation(deleteJobQueueOperation()),
    /** Deletes the specified quota share. You must first disable submissions for the share by updating the state to DISABLED using the UpdateQuotaShare operation. All jobs in the share are eventually terminated when you delete a quota share. Success means AWS accepted the request. */
    deleteQuotaShare: bindOperation(deleteQuotaShareOperation()),
    /** Deletes the specified scheduling policy. Success means AWS accepted the request. */
    deleteSchedulingPolicy: bindOperation(deleteSchedulingPolicyOperation()),
    /** Deletes a Service environment. Before you can delete a service environment, you must first set its state to DISABLED with the UpdateServiceEnvironment API operation and disassociate it from any job queues with the UpdateJobQueue API operation. Success means AWS accepted the request. */
    deleteServiceEnvironment: bindOperation(
      deleteServiceEnvironmentOperation(),
    ),
    /** Deregisters an Batch job definition. Job definitions are permanently deleted after 180 days. Success means AWS accepted the request. */
    deregisterJobDefinition: bindOperation(deregisterJobDefinitionOperation()),
    /** Describes one or more of your compute environments. This call returns one page. Use describeComputeEnvironmentsPages to read subsequent pages. */
    describeComputeEnvironments: bindOperation(
      describeComputeEnvironmentsOperationDefinition,
    ),
    /** Returns a description of the specified consumable resource. */
    describeConsumableResource: bindOperation(
      describeConsumableResourceOperation(),
    ),
    /** Describes a list of job definitions. You can specify a status (such as ACTIVE) to only return job definitions that match that status. This call returns one page. Use describeJobDefinitionsPages to read subsequent pages. */
    describeJobDefinitions: bindOperation(
      describeJobDefinitionsOperationDefinition,
    ),
    /** Describes one or more of your job queues. This call returns one page. Use describeJobQueuesPages to read subsequent pages. */
    describeJobQueues: bindOperation(describeJobQueuesOperationDefinition),
    /** Describes a list of Batch jobs. */
    describeJobs: bindOperation(describeJobsOperation()),
    /** Returns a description of the specified quota share. */
    describeQuotaShare: bindOperation(describeQuotaShareOperation()),
    /** Describes one or more of your scheduling policies. */
    describeSchedulingPolicies: bindOperation(
      describeSchedulingPoliciesOperation(),
    ),
    /** Describes one or more of your service environments. This call returns one page. Use describeServiceEnvironmentsPages to read subsequent pages. */
    describeServiceEnvironments: bindOperation(
      describeServiceEnvironmentsOperationDefinition,
    ),
    /** The details of a service job. */
    describeServiceJob: bindOperation(describeServiceJobOperation()),
    /** Provides a snapshot of job queue state, including ordering of RUNNABLE jobs, as well as capacity utilization for already dispatched jobs. The first 100 RUNNABLE jobs in the job queue are listed in order of dispatch. For job queues with an attached quota-share policy, the first RUNNABLE job in each quota share is also listed. Capacity utilization for the job queue is provided, as well as break downs by share for job queues with attached fair-share or quota-share scheduling policies. */
    getJobQueueSnapshot: bindOperation(getJobQueueSnapshotOperation()),
    /** Returns a list of Batch consumable resources. This call returns one page. Use listConsumableResourcesPages to read subsequent pages. */
    listConsumableResources: bindOperation(
      listConsumableResourcesOperationDefinition,
    ),
    /** Returns a list of Batch jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** Returns a list of Batch jobs that require a specific consumable resource. This call returns one page. Use listJobsByConsumableResourcePages to read subsequent pages. */
    listJobsByConsumableResource: bindOperation(
      listJobsByConsumableResourceOperationDefinition,
    ),
    /** Returns a list of Batch quota shares associated with a job queue. This call returns one page. Use listQuotaSharesPages to read subsequent pages. */
    listQuotaShares: bindOperation(listQuotaSharesOperationDefinition),
    /** Returns a list of Batch scheduling policies. This call returns one page. Use listSchedulingPoliciesPages to read subsequent pages. */
    listSchedulingPolicies: bindOperation(
      listSchedulingPoliciesOperationDefinition,
    ),
    /** Returns a list of service jobs for a specified job queue. This call returns one page. Use listServiceJobsPages to read subsequent pages. */
    listServiceJobs: bindOperation(listServiceJobsOperationDefinition),
    /** Lists the tags for an Batch resource. Batch resources that support tags are compute environments, jobs, job definitions, job queues, and scheduling policies. ARNs for child jobs of array and multi-node parallel (MNP) jobs aren't supported. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Registers an Batch job definition. */
    registerJobDefinition: bindOperation(registerJobDefinitionOperation()),
    /** Submits an Batch job from a job definition. Parameters that are specified during SubmitJob override parameters defined in the job definition. vCPU and memory requirements that are specified in the resourceRequirements objects in the job definition are the exception. They can't be overridden this way using the memory and vcpus parameters. Rather, you must specify updates to job definition parameters in a resourceRequirements object that's included in the containerOverrides parameter. */
    submitJob: bindOperation(submitJobOperation()),
    /** Submits a service job to a specified job queue to run on SageMaker AI. A service job is a unit of work that you submit to Batch for execution on SageMaker AI. */
    submitServiceJob: bindOperation(submitServiceJobOperation()),
    /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well. Batch resources that support tags are compute environments, jobs, job definitions, job queues, and scheduling policies. ARNs for child jobs of array and multi-node parallel (MNP) jobs aren't supported. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Terminates a job in a job queue. Jobs that are in the STARTING or RUNNING state are terminated, which causes them to transition to FAILED. Jobs that have not progressed to the STARTING state are cancelled. Success means AWS accepted the request. */
    terminateJob: bindOperation(terminateJobOperation()),
    /** Terminates up to 50 jobs in a job queue. This is a bulk version of TerminateJob. Jobs that are in the STARTING or RUNNING state are terminated, which causes them to transition to FAILED. Jobs that have not progressed to the STARTING state are cancelled. */
    terminateJobs: bindOperation(terminateJobsOperation()),
    /** Terminates a service job in a job queue. Success means AWS accepted the request. */
    terminateServiceJob: bindOperation(terminateServiceJobOperation()),
    /** Terminates up to 50 service jobs in a job queue. This is a bulk version of TerminateServiceJob. */
    terminateServiceJobs: bindOperation(terminateServiceJobsOperation()),
    /** Deletes specified tags from an Batch resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an Batch compute environment. */
    updateComputeEnvironment: bindOperation(
      updateComputeEnvironmentOperation(),
    ),
    /** Updates a consumable resource. */
    updateConsumableResource: bindOperation(
      updateConsumableResourceOperation(),
    ),
    /** Updates a job queue. */
    updateJobQueue: bindOperation(updateJobQueueOperation()),
    /** Updates a quota share. */
    updateQuotaShare: bindOperation(updateQuotaShareOperation()),
    /** Updates a scheduling policy. Success means AWS accepted the request. */
    updateSchedulingPolicy: bindOperation(updateSchedulingPolicyOperation()),
    /** Updates a service environment. You can update the state of a service environment from ENABLED to DISABLED to prevent new service jobs from being placed in the service environment. */
    updateServiceEnvironment: bindOperation(
      updateServiceEnvironmentOperation(),
    ),
    /** Updates the priority of a specified service job in an Batch job queue. */
    updateServiceJob: bindOperation(updateServiceJobOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeComputeEnvironmentsPages: bindOperationPages(
      describeComputeEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeJobDefinitionsPages: bindOperationPages(
      describeJobDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeJobQueuesPages: bindOperationPages(
      describeJobQueuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeServiceEnvironmentsPages: bindOperationPages(
      describeServiceEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConsumableResourcesPages: bindOperationPages(
      listConsumableResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsByConsumableResourcePages: bindOperationPages(
      listJobsByConsumableResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQuotaSharesPages: bindOperationPages(
      listQuotaSharesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchedulingPoliciesPages: bindOperationPages(
      listSchedulingPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServiceJobsPages: bindOperationPages(
      listServiceJobsOperationDefinition,
    ),
  };
});
