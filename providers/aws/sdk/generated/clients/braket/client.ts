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
  CancelJobRequest,
  CancelJobResponseContent,
  CancelQuantumTaskRequest,
  CancelQuantumTaskResponseContent,
  ConflictException,
  CreateJobRequest,
  CreateJobResponseContent,
  CreateQuantumTaskRequest,
  CreateQuantumTaskResponseContent,
  CreateSpendingLimitRequest,
  CreateSpendingLimitResponseContent,
  DeleteSpendingLimitRequest,
  DeviceOfflineException,
  DeviceRetiredException,
  GetDeviceRequest,
  GetDeviceResponseContent,
  GetJobRequest,
  GetJobResponseContent,
  GetQuantumTaskRequest,
  GetQuantumTaskResponseContent,
  InternalServiceException,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  SearchDevicesRequest,
  SearchDevicesResponseContent,
  SearchJobsRequest,
  SearchJobsResponseContent,
  SearchQuantumTasksRequest,
  SearchQuantumTasksResponseContent,
  SearchSpendingLimitsRequest,
  SearchSpendingLimitsResponseContent,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateSpendingLimitRequest,
  ValidationException,
} from "./schemas.js";

export const braketService: AwsServiceDefinition = {
  service: "com.amazonaws.braket#Braket",
  version: "2019-09-01",
  protocol: "restJson1",
  signingName: "braket",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://braket.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://braket.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://braket.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://braket.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://braket.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://braket.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://braket-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://braket-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://braket-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://braket-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://braket-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://braket-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://braket.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://braket.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://braket.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://braket.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://braket.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://braket.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://braket-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://braket-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://braket-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://braket-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://braket-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://braket-fips.{region}.api.amazonwebservices.eu",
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

const braketErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const braketErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const braketErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const braketErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const braketErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const braketErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const braketErrorDeviceOfflineException = {
  name: "DeviceOfflineException",
  retryable: null,
  schema: DeviceOfflineException,
};

const braketErrorDeviceRetiredException = {
  name: "DeviceRetiredException",
  retryable: null,
  schema: DeviceRetiredException,
};

const braketErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const cancelJobOperation = () =>
  ({
    name: "CancelJob",
    method: "PUT",
    path: "/job/:jobArn/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelJobRequest.mapFields(pick(["jobArn"])),
    },
    input: CancelJobRequest,
    output: CancelJobResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorConflictException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const cancelQuantumTaskOperation = () =>
  ({
    name: "CancelQuantumTask",
    method: "PUT",
    path: "/quantum-task/:quantumTaskArn/cancel",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelQuantumTaskRequest.mapFields(pick(["quantumTaskArn"])),
      payload: CancelQuantumTaskRequest.mapFields(pick(["clientToken"])),
    },
    input: CancelQuantumTaskRequest,
    output: CancelQuantumTaskResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorConflictException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "POST",
    path: "/job",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateJobRequest.mapFields(
        pick([
          "jobName",
          "deviceConfig",
          "associations",
          "checkpointConfig",
          "clientToken",
          "stoppingCondition",
          "instanceConfig",
          "outputDataConfig",
          "tags",
          "algorithmSpecification",
          "roleArn",
          "hyperParameters",
          "inputDataConfig",
        ]),
      ),
    },
    input: CreateJobRequest,
    output: CreateJobResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorConflictException,
      braketErrorDeviceOfflineException,
      braketErrorDeviceRetiredException,
      braketErrorInternalServiceException,
      braketErrorServiceQuotaExceededException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const createQuantumTaskOperation = () =>
  ({
    name: "CreateQuantumTask",
    method: "POST",
    path: "/quantum-task",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateQuantumTaskRequest.mapFields(
        pick([
          "outputS3Bucket",
          "associations",
          "jobToken",
          "clientToken",
          "deviceArn",
          "action",
          "experimentalCapabilities",
          "deviceParameters",
          "shots",
          "outputS3KeyPrefix",
          "tags",
        ]),
      ),
    },
    input: CreateQuantumTaskRequest,
    output: CreateQuantumTaskResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorDeviceOfflineException,
      braketErrorDeviceRetiredException,
      braketErrorInternalServiceException,
      braketErrorServiceQuotaExceededException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const createSpendingLimitOperation = () =>
  ({
    name: "CreateSpendingLimit",
    method: "POST",
    path: "/spending-limit",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateSpendingLimitRequest.mapFields(
        pick([
          "spendingLimit",
          "clientToken",
          "deviceArn",
          "timePeriod",
          "tags",
        ]),
      ),
    },
    input: CreateSpendingLimitRequest,
    output: CreateSpendingLimitResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorDeviceRetiredException,
      braketErrorInternalServiceException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const deleteSpendingLimitOperation = () =>
  ({
    name: "DeleteSpendingLimit",
    method: "DELETE",
    path: "/spending-limit/:spendingLimitArn/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSpendingLimitRequest.mapFields(pick(["spendingLimitArn"])),
    },
    input: DeleteSpendingLimitRequest,
    output: Empty(200),
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const getDeviceOperation = () =>
  ({
    name: "GetDevice",
    method: "GET",
    path: "/device/:deviceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeviceRequest.mapFields(pick(["deviceArn"])),
    },
    input: GetDeviceRequest,
    output: GetDeviceResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "GET",
    path: "/job/:jobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetJobRequest.mapFields(pick(["jobArn"])),
      query: GetJobRequest.mapFields(pick(["additionalAttributeNames"])),
    },
    input: GetJobRequest,
    output: GetJobResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const getQuantumTaskOperation = () =>
  ({
    name: "GetQuantumTask",
    method: "GET",
    path: "/quantum-task/:quantumTaskArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQuantumTaskRequest.mapFields(pick(["quantumTaskArn"])),
      query: GetQuantumTaskRequest.mapFields(
        pick(["additionalAttributeNames"]),
      ),
    },
    input: GetQuantumTaskRequest,
    output: GetQuantumTaskResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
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
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorValidationException,
    ],
  }) as const;

const searchDevicesOperation = () =>
  ({
    name: "SearchDevices",
    method: "POST",
    path: "/devices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchDevicesRequest.mapFields(
        pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: SearchDevicesRequest,
    output: SearchDevicesResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const searchJobsOperation = () =>
  ({
    name: "SearchJobs",
    method: "POST",
    path: "/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchJobsRequest.mapFields(
        pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: SearchJobsRequest,
    output: SearchJobsResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const searchQuantumTasksOperation = () =>
  ({
    name: "SearchQuantumTasks",
    method: "POST",
    path: "/quantum-tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchQuantumTasksRequest.mapFields(
        pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: SearchQuantumTasksRequest,
    output: SearchQuantumTasksResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

const searchSpendingLimitsOperation = () =>
  ({
    name: "SearchSpendingLimits",
    method: "POST",
    path: "/spending-limits",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchSpendingLimitsRequest.mapFields(
        pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: SearchSpendingLimitsRequest,
    output: SearchSpendingLimitsResponseContent,
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorThrottlingException,
      braketErrorValidationException,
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
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorValidationException,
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
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorValidationException,
    ],
  }) as const;

const updateSpendingLimitOperation = () =>
  ({
    name: "UpdateSpendingLimit",
    method: "PATCH",
    path: "/spending-limit/:spendingLimitArn/update",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSpendingLimitRequest.mapFields(pick(["spendingLimitArn"])),
      payload: UpdateSpendingLimitRequest.mapFields(
        pick(["spendingLimit", "clientToken", "timePeriod"]),
      ),
    },
    input: UpdateSpendingLimitRequest,
    output: Empty(200),
    errors: [
      braketErrorAccessDeniedException,
      braketErrorInternalServiceException,
      braketErrorResourceNotFoundException,
      braketErrorThrottlingException,
      braketErrorValidationException,
    ],
  }) as const;

/** Cancels an Amazon Braket hybrid job. */
export const makeCancelJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(cancelJobOperation()),
  );

/** Cancels the specified task. */
export const makeCancelQuantumTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(cancelQuantumTaskOperation()),
  );

/** Creates an Amazon Braket hybrid job. */
export const makeCreateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(createJobOperation()),
  );

/** Creates a quantum task. */
export const makeCreateQuantumTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(createQuantumTaskOperation()),
  );

/** Creates a spending limit for a specified quantum device. Spending limits help you control costs by setting maximum amounts that can be spent on quantum computing tasks within a specified time period. Simulators do not support spending limits. */
export const makeCreateSpendingLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(createSpendingLimitOperation()),
  );

/** Deletes an existing spending limit. This operation permanently removes the spending limit and cannot be undone. After deletion, the associated device becomes unrestricted for spending. Success means AWS accepted the request. */
export const makeDeleteSpendingLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(deleteSpendingLimitOperation()),
  );

/** Retrieves the devices available in Amazon Braket. */
export const makeGetDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(getDeviceOperation()),
  );

/** Retrieves the specified Amazon Braket hybrid job. */
export const makeGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(getJobOperation()),
  );

/** Retrieves the specified quantum task. */
export const makeGetQuantumTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(getQuantumTaskOperation()),
  );

/** Shows the tags associated with this resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(listTagsForResourceOperation()),
  );

/** Searches for devices using the specified filters. This call returns one page. Use searchDevicesPages to read subsequent pages. */
export const makeSearchDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(searchDevicesOperation()),
  );

/** Searches for Amazon Braket hybrid jobs that match the specified filter values. This call returns one page. Use searchJobsPages to read subsequent pages. */
export const makeSearchJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(searchJobsOperation()),
  );

/** Searches for tasks that match the specified filter values. This call returns one page. Use searchQuantumTasksPages to read subsequent pages. */
export const makeSearchQuantumTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(searchQuantumTasksOperation()),
  );

/** Searches and lists spending limits based on specified filters. This operation supports pagination and allows filtering by various criteria to find specific spending limits. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchSpendingLimitsPages to read subsequent pages. */
export const makeSearchSpendingLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(searchSpendingLimitsOperation()),
  );

/** Add a tag to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(tagResourceOperation()),
  );

/** Remove tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(untagResourceOperation()),
  );

/** Updates an existing spending limit. You can modify the spending amount or time period. Changes take effect immediately. Success means AWS accepted the request. */
export const makeUpdateSpendingLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(braketService)(updateSpendingLimitOperation()),
  );

/** The makeBraketClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBraketClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(braketService);
  const bindOperationPages = aws.bindOperationPages(braketService);
  const searchDevicesOperationDefinition = searchDevicesOperation();
  const searchJobsOperationDefinition = searchJobsOperation();
  const searchQuantumTasksOperationDefinition = searchQuantumTasksOperation();
  const searchSpendingLimitsOperationDefinition =
    searchSpendingLimitsOperation();
  return {
    /** Cancels an Amazon Braket hybrid job. */
    cancelJob: bindOperation(cancelJobOperation()),
    /** Cancels the specified task. */
    cancelQuantumTask: bindOperation(cancelQuantumTaskOperation()),
    /** Creates an Amazon Braket hybrid job. */
    createJob: bindOperation(createJobOperation()),
    /** Creates a quantum task. */
    createQuantumTask: bindOperation(createQuantumTaskOperation()),
    /** Creates a spending limit for a specified quantum device. Spending limits help you control costs by setting maximum amounts that can be spent on quantum computing tasks within a specified time period. Simulators do not support spending limits. */
    createSpendingLimit: bindOperation(createSpendingLimitOperation()),
    /** Deletes an existing spending limit. This operation permanently removes the spending limit and cannot be undone. After deletion, the associated device becomes unrestricted for spending. Success means AWS accepted the request. */
    deleteSpendingLimit: bindOperation(deleteSpendingLimitOperation()),
    /** Retrieves the devices available in Amazon Braket. */
    getDevice: bindOperation(getDeviceOperation()),
    /** Retrieves the specified Amazon Braket hybrid job. */
    getJob: bindOperation(getJobOperation()),
    /** Retrieves the specified quantum task. */
    getQuantumTask: bindOperation(getQuantumTaskOperation()),
    /** Shows the tags associated with this resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Searches for devices using the specified filters. This call returns one page. Use searchDevicesPages to read subsequent pages. */
    searchDevices: bindOperation(searchDevicesOperationDefinition),
    /** Searches for Amazon Braket hybrid jobs that match the specified filter values. This call returns one page. Use searchJobsPages to read subsequent pages. */
    searchJobs: bindOperation(searchJobsOperationDefinition),
    /** Searches for tasks that match the specified filter values. This call returns one page. Use searchQuantumTasksPages to read subsequent pages. */
    searchQuantumTasks: bindOperation(searchQuantumTasksOperationDefinition),
    /** Searches and lists spending limits based on specified filters. This operation supports pagination and allows filtering by various criteria to find specific spending limits. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchSpendingLimitsPages to read subsequent pages. */
    searchSpendingLimits: bindOperation(
      searchSpendingLimitsOperationDefinition,
    ),
    /** Add a tag to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Remove tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an existing spending limit. You can modify the spending amount or time period. Changes take effect immediately. Success means AWS accepted the request. */
    updateSpendingLimit: bindOperation(updateSpendingLimitOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDevicesPages: bindOperationPages(searchDevicesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchJobsPages: bindOperationPages(searchJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchQuantumTasksPages: bindOperationPages(
      searchQuantumTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchSpendingLimitsPages: bindOperationPages(
      searchSpendingLimitsOperationDefinition,
    ),
  };
});
