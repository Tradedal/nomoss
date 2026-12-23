import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ApproveTimeOffRequest,
  CancelTimeOffRequest,
  ConflictException,
  CreateTimeOffRequest,
  CreateTimeOffResponseContent,
  GetTimeOffRequest,
  GetTimeOffResponseContent,
  InternalServerException,
  PutTimeOffBalanceRequest,
  RejectTimeOffRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const connectSchedulingService: AwsServiceDefinition = {
  service: "com.amazonaws.connectscheduling#AmazonConnectScheduling",
  version: "2026-07-16",
  protocol: "restJson1",
  signingName: "connect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-fips.{region}.api.amazonwebservices.eu",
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

const connectSchedulingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const connectSchedulingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const connectSchedulingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const connectSchedulingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const connectSchedulingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const connectSchedulingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const connectSchedulingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const approveTimeOffOperation = () =>
  ({
    name: "ApproveTimeOff",
    method: "POST",
    path: "/scheduling/instances/:InstanceId/users/:UserId/timeoffs/:TimeOffId/approve",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ApproveTimeOffRequest.mapFields(
        pick(["TimeOffId", "InstanceId", "UserId"]),
      ),
      payload: ApproveTimeOffRequest.mapFields(
        pick(["Description", "RuleFailureAction"]),
      ),
    },
    input: ApproveTimeOffRequest,
    output: Empty(200),
    errors: [
      connectSchedulingErrorAccessDeniedException,
      connectSchedulingErrorConflictException,
      connectSchedulingErrorInternalServerException,
      connectSchedulingErrorResourceNotFoundException,
      connectSchedulingErrorThrottlingException,
      connectSchedulingErrorValidationException,
    ],
  }) as const;

const cancelTimeOffOperation = () =>
  ({
    name: "CancelTimeOff",
    method: "POST",
    path: "/scheduling/instances/:InstanceId/users/:UserId/timeoffs/:TimeOffId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelTimeOffRequest.mapFields(
        pick(["TimeOffId", "InstanceId", "UserId"]),
      ),
      payload: CancelTimeOffRequest.mapFields(pick(["Description"])),
    },
    input: CancelTimeOffRequest,
    output: Empty(200),
    errors: [
      connectSchedulingErrorAccessDeniedException,
      connectSchedulingErrorConflictException,
      connectSchedulingErrorInternalServerException,
      connectSchedulingErrorResourceNotFoundException,
      connectSchedulingErrorThrottlingException,
      connectSchedulingErrorValidationException,
    ],
  }) as const;

const createTimeOffOperation = () =>
  ({
    name: "CreateTimeOff",
    method: "POST",
    path: "/scheduling/instances/:InstanceId/users/:UserId/timeoffs",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateTimeOffRequest.mapFields(pick(["InstanceId", "UserId"])),
      payload: CreateTimeOffRequest.mapFields(
        pick([
          "EndAt",
          "Description",
          "RuleFailureAction",
          "StartAt",
          "ApprovalType",
          "ClientToken",
          "ShiftActivityId",
        ]),
      ),
    },
    input: CreateTimeOffRequest,
    output: CreateTimeOffResponseContent,
    errors: [
      connectSchedulingErrorAccessDeniedException,
      connectSchedulingErrorConflictException,
      connectSchedulingErrorInternalServerException,
      connectSchedulingErrorResourceNotFoundException,
      connectSchedulingErrorServiceQuotaExceededException,
      connectSchedulingErrorThrottlingException,
      connectSchedulingErrorValidationException,
    ],
  }) as const;

const getTimeOffOperation = () =>
  ({
    name: "GetTimeOff",
    method: "GET",
    path: "/scheduling/instances/:InstanceId/users/:UserId/timeoffs/:TimeOffId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTimeOffRequest.mapFields(
        pick(["TimeOffId", "InstanceId", "UserId"]),
      ),
    },
    input: GetTimeOffRequest,
    output: GetTimeOffResponseContent,
    errors: [
      connectSchedulingErrorAccessDeniedException,
      connectSchedulingErrorInternalServerException,
      connectSchedulingErrorResourceNotFoundException,
      connectSchedulingErrorThrottlingException,
      connectSchedulingErrorValidationException,
    ],
  }) as const;

const putTimeOffBalanceOperation = () =>
  ({
    name: "PutTimeOffBalance",
    method: "PUT",
    path: "/scheduling/instances/:InstanceId/users/:UserId/timeoff-balances/:ShiftActivityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutTimeOffBalanceRequest.mapFields(
        pick(["InstanceId", "UserId", "ShiftActivityId"]),
      ),
      payload: PutTimeOffBalanceRequest.mapFields(pick(["Balance"])),
    },
    input: PutTimeOffBalanceRequest,
    output: Empty(200),
    errors: [
      connectSchedulingErrorAccessDeniedException,
      connectSchedulingErrorConflictException,
      connectSchedulingErrorInternalServerException,
      connectSchedulingErrorResourceNotFoundException,
      connectSchedulingErrorThrottlingException,
      connectSchedulingErrorValidationException,
    ],
  }) as const;

const rejectTimeOffOperation = () =>
  ({
    name: "RejectTimeOff",
    method: "POST",
    path: "/scheduling/instances/:InstanceId/users/:UserId/timeoffs/:TimeOffId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RejectTimeOffRequest.mapFields(
        pick(["TimeOffId", "InstanceId", "UserId"]),
      ),
      payload: RejectTimeOffRequest.mapFields(pick(["Description"])),
    },
    input: RejectTimeOffRequest,
    output: Empty(200),
    errors: [
      connectSchedulingErrorAccessDeniedException,
      connectSchedulingErrorConflictException,
      connectSchedulingErrorInternalServerException,
      connectSchedulingErrorResourceNotFoundException,
      connectSchedulingErrorThrottlingException,
      connectSchedulingErrorValidationException,
    ],
  }) as const;

/** Approves a time off request. Evaluates agent time off balances and group time off allowances before approving. RuleFailureAction controls what happens when these evaluations fail. The request is rejected with CONFLICTING_TIME_OFF_REQUEST if it overlaps another time off request for the user that is APPROVED or being approved. Success means AWS accepted the request. */
export const makeApproveTimeOff = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(connectSchedulingService)(approveTimeOffOperation()),
  );

/** Cancels a time off request. Success means AWS accepted the request. */
export const makeCancelTimeOff = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(connectSchedulingService)(cancelTimeOffOperation()),
  );

/** Creates a time off request for a user. You don't provide a status, because Connect Customer owns the request lifecycle. To get the decided status, call GetTimeOff or use the time off state-change events. */
export const makeCreateTimeOff = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(connectSchedulingService)(createTimeOffOperation()),
  );

/** Returns a time off request, including its current status and validation results. */
export const makeGetTimeOff = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(connectSchedulingService)(getTimeOffOperation()),
  );

/** Sets the time off balance for one user and shift activity. The value replaces the existing balance rather than adjusting it, so you can safely retry the call. This operation can't remove a balance. To remove one, upload a blank balance in the Connect Customer admin website. For more information, see Import an agent's time off balance in the Connect Customer Administrator Guide. Success means AWS accepted the request. */
export const makePutTimeOffBalance = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(connectSchedulingService)(putTimeOffBalanceOperation()),
  );

/** Rejects a time off request. Success means AWS accepted the request. */
export const makeRejectTimeOff = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(connectSchedulingService)(rejectTimeOffOperation()),
  );

/** The makeConnectSchedulingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectSchedulingClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectSchedulingService);
    return {
      /** Approves a time off request. Evaluates agent time off balances and group time off allowances before approving. RuleFailureAction controls what happens when these evaluations fail. The request is rejected with CONFLICTING_TIME_OFF_REQUEST if it overlaps another time off request for the user that is APPROVED or being approved. Success means AWS accepted the request. */
      approveTimeOff: bindOperation(approveTimeOffOperation()),
      /** Cancels a time off request. Success means AWS accepted the request. */
      cancelTimeOff: bindOperation(cancelTimeOffOperation()),
      /** Creates a time off request for a user. You don't provide a status, because Connect Customer owns the request lifecycle. To get the decided status, call GetTimeOff or use the time off state-change events. */
      createTimeOff: bindOperation(createTimeOffOperation()),
      /** Returns a time off request, including its current status and validation results. */
      getTimeOff: bindOperation(getTimeOffOperation()),
      /** Sets the time off balance for one user and shift activity. The value replaces the existing balance rather than adjusting it, so you can safely retry the call. This operation can't remove a balance. To remove one, upload a blank balance in the Connect Customer admin website. For more information, see Import an agent's time off balance in the Connect Customer Administrator Guide. Success means AWS accepted the request. */
      putTimeOffBalance: bindOperation(putTimeOffBalanceOperation()),
      /** Rejects a time off request. Success means AWS accepted the request. */
      rejectTimeOff: bindOperation(rejectTimeOffOperation()),
    };
  },
);
