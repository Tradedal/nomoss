import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CertificateValidationException as Schemas_CertificateValidationException,
  ConflictException as Schemas_ConflictException,
  DescribeJobExecutionRequest as Schemas_DescribeJobExecutionRequest,
  DescribeJobExecutionResponseContent as Schemas_DescribeJobExecutionResponseContent,
  GetPendingJobExecutionsRequest as Schemas_GetPendingJobExecutionsRequest,
  GetPendingJobExecutionsResponseContent as Schemas_GetPendingJobExecutionsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvalidStateTransitionException as Schemas_InvalidStateTransitionException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartCommandExecutionRequest as Schemas_StartCommandExecutionRequest,
  StartCommandExecutionResponseContent as Schemas_StartCommandExecutionResponseContent,
  StartNextPendingJobExecutionRequest as Schemas_StartNextPendingJobExecutionRequest,
  StartNextPendingJobExecutionResponseContent as Schemas_StartNextPendingJobExecutionResponseContent,
  TerminalStateException as Schemas_TerminalStateException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateJobExecutionRequest as Schemas_UpdateJobExecutionRequest,
  UpdateJobExecutionResponseContent as Schemas_UpdateJobExecutionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ioTJobsDataPlaneService: AwsServiceDefinition = {
  service:
    "com.amazonaws.iotjobsdataplane#IotLaserThingJobManagerExternalService",
  version: "2017-09-29",
  protocol: "restJson1",
  signingName: "iot-jobs-data",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.jobs.iot.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.jobs.iot.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.jobs.iot.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.jobs.iot.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.jobs.iot.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.jobs.iot.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.jobs.iot-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.jobs.iot-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.jobs.iot-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.jobs.iot-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.jobs.iot-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.jobs.iot-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.jobs.iot.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.jobs.iot.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.jobs.iot.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.jobs.iot.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.jobs.iot.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.jobs.iot.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.jobs.iot-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.jobs.iot-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.jobs.iot-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.jobs.iot-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.jobs.iot-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.jobs.iot-fips.{region}.api.amazonwebservices.eu",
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

const ioTJobsDataPlaneErrorCertificateValidationException = {
  name: "CertificateValidationException",
  retryable: null,
  schema: Schemas_CertificateValidationException,
};

const ioTJobsDataPlaneErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const ioTJobsDataPlaneErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTJobsDataPlaneErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const ioTJobsDataPlaneErrorTerminalStateException = {
  name: "TerminalStateException",
  retryable: null,
  schema: Schemas_TerminalStateException,
};

const ioTJobsDataPlaneErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTJobsDataPlaneErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ioTJobsDataPlaneErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ioTJobsDataPlaneErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ioTJobsDataPlaneErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTJobsDataPlaneErrorInvalidStateTransitionException = {
  name: "InvalidStateTransitionException",
  retryable: null,
  schema: Schemas_InvalidStateTransitionException,
};

const describeJobExecutionOperation = () =>
  ({
    name: "DescribeJobExecution",
    method: "GET",
    path: "/things/:thingName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobExecutionRequest.mapFields(
        FxStruct_pick(["jobId", "thingName"]),
      ),
      query: Schemas_DescribeJobExecutionRequest.mapFields(
        FxStruct_pick(["executionNumber", "includeJobDocument"]),
      ),
    },
    input: Schemas_DescribeJobExecutionRequest,
    output: Schemas_DescribeJobExecutionResponseContent,
    errors: [
      ioTJobsDataPlaneErrorCertificateValidationException,
      ioTJobsDataPlaneErrorInvalidRequestException,
      ioTJobsDataPlaneErrorResourceNotFoundException,
      ioTJobsDataPlaneErrorServiceUnavailableException,
      ioTJobsDataPlaneErrorTerminalStateException,
      ioTJobsDataPlaneErrorThrottlingException,
    ],
  }) as const;

const getPendingJobExecutionsOperation = () =>
  ({
    name: "GetPendingJobExecutions",
    method: "GET",
    path: "/things/:thingName/jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPendingJobExecutionsRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
    },
    input: Schemas_GetPendingJobExecutionsRequest,
    output: Schemas_GetPendingJobExecutionsResponseContent,
    errors: [
      ioTJobsDataPlaneErrorCertificateValidationException,
      ioTJobsDataPlaneErrorInvalidRequestException,
      ioTJobsDataPlaneErrorResourceNotFoundException,
      ioTJobsDataPlaneErrorServiceUnavailableException,
      ioTJobsDataPlaneErrorThrottlingException,
    ],
  }) as const;

const startCommandExecutionOperation = () =>
  ({
    name: "StartCommandExecution",
    method: "POST",
    path: "/command-executions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartCommandExecutionRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "executionTimeoutSeconds",
          "parameters",
          "targetArn",
          "commandArn",
        ]),
      ),
    },
    input: Schemas_StartCommandExecutionRequest,
    output: Schemas_StartCommandExecutionResponseContent,
    errors: [
      ioTJobsDataPlaneErrorConflictException,
      ioTJobsDataPlaneErrorInternalServerException,
      ioTJobsDataPlaneErrorResourceNotFoundException,
      ioTJobsDataPlaneErrorServiceQuotaExceededException,
      ioTJobsDataPlaneErrorThrottlingException,
      ioTJobsDataPlaneErrorValidationException,
    ],
  }) as const;

const startNextPendingJobExecutionOperation = () =>
  ({
    name: "StartNextPendingJobExecution",
    method: "PUT",
    path: "/things/:thingName/jobs/$next",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartNextPendingJobExecutionRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      payload: Schemas_StartNextPendingJobExecutionRequest.mapFields(
        FxStruct_pick(["stepTimeoutInMinutes", "statusDetails"]),
      ),
    },
    input: Schemas_StartNextPendingJobExecutionRequest,
    output: Schemas_StartNextPendingJobExecutionResponseContent,
    errors: [
      ioTJobsDataPlaneErrorCertificateValidationException,
      ioTJobsDataPlaneErrorInvalidRequestException,
      ioTJobsDataPlaneErrorResourceNotFoundException,
      ioTJobsDataPlaneErrorServiceUnavailableException,
      ioTJobsDataPlaneErrorThrottlingException,
    ],
  }) as const;

const updateJobExecutionOperation = () =>
  ({
    name: "UpdateJobExecution",
    method: "POST",
    path: "/things/:thingName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateJobExecutionRequest.mapFields(
        FxStruct_pick(["jobId", "thingName"]),
      ),
      payload: Schemas_UpdateJobExecutionRequest.mapFields(
        FxStruct_pick([
          "stepTimeoutInMinutes",
          "includeJobExecutionState",
          "statusDetails",
          "executionNumber",
          "expectedVersion",
          "includeJobDocument",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateJobExecutionRequest,
    output: Schemas_UpdateJobExecutionResponseContent,
    errors: [
      ioTJobsDataPlaneErrorCertificateValidationException,
      ioTJobsDataPlaneErrorInvalidRequestException,
      ioTJobsDataPlaneErrorInvalidStateTransitionException,
      ioTJobsDataPlaneErrorResourceNotFoundException,
      ioTJobsDataPlaneErrorServiceUnavailableException,
      ioTJobsDataPlaneErrorThrottlingException,
    ],
  }) as const;

/** Gets details of a job execution. */
export const makeDescribeJobExecution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ioTJobsDataPlaneService)(describeJobExecutionOperation()),
  );

/** Gets the list of all jobs for a thing that are not in a terminal status. */
export const makeGetPendingJobExecutions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ioTJobsDataPlaneService)(
      getPendingJobExecutionsOperation(),
    ),
  );

/** Using the command created with the CreateCommand API, start a command execution on a specific device. */
export const makeStartCommandExecution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ioTJobsDataPlaneService)(
      startCommandExecutionOperation(),
    ),
  );

/** Gets and starts the next pending (status IN_PROGRESS or QUEUED) job execution for a thing. */
export const makeStartNextPendingJobExecution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ioTJobsDataPlaneService)(
      startNextPendingJobExecutionOperation(),
    ),
  );

/** Updates the status of a job execution. */
export const makeUpdateJobExecution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ioTJobsDataPlaneService)(updateJobExecutionOperation()),
  );

/** The makeIoTJobsDataPlaneClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTJobsDataPlaneClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTJobsDataPlaneService);
    return {
      /** Gets details of a job execution. */
      describeJobExecution: bindOperation(describeJobExecutionOperation()),
      /** Gets the list of all jobs for a thing that are not in a terminal status. */
      getPendingJobExecutions: bindOperation(
        getPendingJobExecutionsOperation(),
      ),
      /** Using the command created with the CreateCommand API, start a command execution on a specific device. */
      startCommandExecution: bindOperation(startCommandExecutionOperation()),
      /** Gets and starts the next pending (status IN_PROGRESS or QUEUED) job execution for a thing. */
      startNextPendingJobExecution: bindOperation(
        startNextPendingJobExecutionOperation(),
      ),
      /** Updates the status of a job execution. */
      updateJobExecution: bindOperation(updateJobExecutionOperation()),
    };
  },
);
