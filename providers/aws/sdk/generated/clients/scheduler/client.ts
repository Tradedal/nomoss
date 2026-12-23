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
  ConflictException,
  CreateScheduleGroupInput,
  CreateScheduleGroupResponseContent,
  CreateScheduleInput,
  CreateScheduleResponseContent,
  DeleteScheduleGroupInput,
  DeleteScheduleInput,
  GetScheduleGroupInput,
  GetScheduleGroupResponseContent,
  GetScheduleInput,
  GetScheduleResponseContent,
  InternalServerException,
  ListScheduleGroupsInput,
  ListScheduleGroupsResponseContent,
  ListSchedulesInput,
  ListSchedulesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateScheduleInput,
  UpdateScheduleResponseContent,
  ValidationException,
} from "./schemas.js";

export const schedulerService: AwsServiceDefinition = {
  service: "com.amazonaws.scheduler#AWSChronosService",
  version: "2021-06-30",
  protocol: "restJson1",
  signingName: "scheduler",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scheduler.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://scheduler.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scheduler.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scheduler.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scheduler.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scheduler.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scheduler-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://scheduler-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scheduler-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scheduler-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scheduler-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scheduler-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scheduler.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://scheduler.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scheduler.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scheduler.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scheduler.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scheduler.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://scheduler-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://scheduler-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://scheduler-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://scheduler-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://scheduler-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://scheduler-fips.{region}.api.amazonwebservices.eu",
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

const schedulerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const schedulerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const schedulerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const schedulerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const schedulerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const schedulerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const createScheduleOperation = () =>
  ({
    name: "CreateSchedule",
    method: "POST",
    path: "/schedules/:Name",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateScheduleInput.mapFields(pick(["Name"])),
      payload: CreateScheduleInput.mapFields(
        pick([
          "GroupName",
          "ScheduleExpression",
          "Description",
          "ScheduleExpressionTimezone",
          "EndDate",
          "StartDate",
          "Target",
          "KmsKeyArn",
          "State",
          "FlexibleTimeWindow",
          "ActionAfterCompletion",
          "ClientToken",
        ]),
      ),
    },
    input: CreateScheduleInput,
    output: CreateScheduleResponseContent,
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorServiceQuotaExceededException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const createScheduleGroupOperation = () =>
  ({
    name: "CreateScheduleGroup",
    method: "POST",
    path: "/schedule-groups/:Name",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateScheduleGroupInput.mapFields(pick(["Name"])),
      payload: CreateScheduleGroupInput.mapFields(
        pick(["ClientToken", "Tags"]),
      ),
    },
    input: CreateScheduleGroupInput,
    output: CreateScheduleGroupResponseContent,
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorServiceQuotaExceededException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const deleteScheduleOperation = () =>
  ({
    name: "DeleteSchedule",
    method: "DELETE",
    path: "/schedules/:Name",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteScheduleInput.mapFields(pick(["Name"])),
      query: DeleteScheduleInput.mapFields(
        pick(["GroupName", "ClientToken"]),
      ).pipe(
        encodeKeys({
          GroupName: "groupName",
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DeleteScheduleInput,
    output: Empty(200),
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorServiceQuotaExceededException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const deleteScheduleGroupOperation = () =>
  ({
    name: "DeleteScheduleGroup",
    method: "DELETE",
    path: "/schedule-groups/:Name",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteScheduleGroupInput.mapFields(pick(["Name"])),
      query: DeleteScheduleGroupInput.mapFields(pick(["ClientToken"])).pipe(
        encodeKeys({
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DeleteScheduleGroupInput,
    output: Empty(200),
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const getScheduleOperation = () =>
  ({
    name: "GetSchedule",
    method: "GET",
    path: "/schedules/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetScheduleInput.mapFields(pick(["Name"])),
      query: GetScheduleInput.mapFields(pick(["GroupName"])).pipe(
        encodeKeys({
          GroupName: "groupName",
        }),
      ),
    },
    input: GetScheduleInput,
    output: GetScheduleResponseContent,
    errors: [
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorServiceQuotaExceededException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const getScheduleGroupOperation = () =>
  ({
    name: "GetScheduleGroup",
    method: "GET",
    path: "/schedule-groups/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetScheduleGroupInput.mapFields(pick(["Name"])),
    },
    input: GetScheduleGroupInput,
    output: GetScheduleGroupResponseContent,
    errors: [
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const listScheduleGroupsOperation = () =>
  ({
    name: "ListScheduleGroups",
    method: "GET",
    path: "/schedule-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListScheduleGroupsInput.mapFields(
        pick(["NamePrefix", "NextToken", "MaxResults"]),
      ),
    },
    input: ListScheduleGroupsInput,
    output: ListScheduleGroupsResponseContent,
    errors: [
      schedulerErrorInternalServerException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const listSchedulesOperation = () =>
  ({
    name: "ListSchedules",
    method: "GET",
    path: "/schedules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSchedulesInput.mapFields(
        pick(["GroupName", "NamePrefix", "NextToken", "State", "MaxResults"]),
      ).pipe(
        encodeKeys({
          GroupName: "ScheduleGroup",
        }),
      ),
    },
    input: ListSchedulesInput,
    output: ListSchedulesResponseContent,
    errors: [
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["ResourceArn"])),
      payload: TagResourceInput.mapFields(pick(["Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["ResourceArn"])),
      query: UntagResourceInput.mapFields(pick(["TagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

const updateScheduleOperation = () =>
  ({
    name: "UpdateSchedule",
    method: "PUT",
    path: "/schedules/:Name",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateScheduleInput.mapFields(pick(["Name"])),
      payload: UpdateScheduleInput.mapFields(
        pick([
          "GroupName",
          "ScheduleExpression",
          "Description",
          "ScheduleExpressionTimezone",
          "EndDate",
          "StartDate",
          "Target",
          "KmsKeyArn",
          "State",
          "FlexibleTimeWindow",
          "ActionAfterCompletion",
          "ClientToken",
        ]),
      ),
    },
    input: UpdateScheduleInput,
    output: UpdateScheduleResponseContent,
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorServiceQuotaExceededException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

/** Creates the specified schedule. */
export const makeCreateSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(createScheduleOperation()),
  );

/** Creates the specified schedule group. */
export const makeCreateScheduleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(createScheduleGroupOperation()),
  );

/** Deletes the specified schedule. Success means AWS accepted the request. */
export const makeDeleteSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(deleteScheduleOperation()),
  );

/** Deletes the specified schedule group. Deleting a schedule group results in EventBridge Scheduler deleting all schedules associated with the group. When you delete a group, it remains in a DELETING state until all of its associated schedules are deleted. Schedules associated with the group that are set to run while the schedule group is in the process of being deleted might continue to invoke their targets until the schedule group and its associated schedules are deleted. Success means AWS accepted the request. */
export const makeDeleteScheduleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(deleteScheduleGroupOperation()),
  );

/** Retrieves the specified schedule. */
export const makeGetSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(getScheduleOperation()),
  );

/** Retrieves the specified schedule group. */
export const makeGetScheduleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(getScheduleGroupOperation()),
  );

/** Returns a paginated list of your schedule groups. This call returns one page. Use listScheduleGroupsPages to read subsequent pages. */
export const makeListScheduleGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(listScheduleGroupsOperation()),
  );

/** Returns a paginated list of your EventBridge Scheduler schedules. This call returns one page. Use listSchedulesPages to read subsequent pages. */
export const makeListSchedules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(listSchedulesOperation()),
  );

/** Lists the tags associated with the Scheduler resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(listTagsForResourceOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified EventBridge Scheduler resource. You can only assign tags to schedule groups. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified EventBridge Scheduler schedule group. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(untagResourceOperation()),
  );

/** Updates the specified schedule. When you call UpdateSchedule, EventBridge Scheduler uses all values, including empty values, specified in the request and overrides the existing schedule. This is by design. This means that if you do not set an optional field in your request, that field will be set to its system-default value after the update. */
export const makeUpdateSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(schedulerService)(updateScheduleOperation()),
  );

/** The makeSchedulerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSchedulerClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(schedulerService);
  const bindOperationPages = aws.bindOperationPages(schedulerService);
  const listScheduleGroupsOperationDefinition = listScheduleGroupsOperation();
  const listSchedulesOperationDefinition = listSchedulesOperation();
  return {
    /** Creates the specified schedule. */
    createSchedule: bindOperation(createScheduleOperation()),
    /** Creates the specified schedule group. */
    createScheduleGroup: bindOperation(createScheduleGroupOperation()),
    /** Deletes the specified schedule. Success means AWS accepted the request. */
    deleteSchedule: bindOperation(deleteScheduleOperation()),
    /** Deletes the specified schedule group. Deleting a schedule group results in EventBridge Scheduler deleting all schedules associated with the group. When you delete a group, it remains in a DELETING state until all of its associated schedules are deleted. Schedules associated with the group that are set to run while the schedule group is in the process of being deleted might continue to invoke their targets until the schedule group and its associated schedules are deleted. Success means AWS accepted the request. */
    deleteScheduleGroup: bindOperation(deleteScheduleGroupOperation()),
    /** Retrieves the specified schedule. */
    getSchedule: bindOperation(getScheduleOperation()),
    /** Retrieves the specified schedule group. */
    getScheduleGroup: bindOperation(getScheduleGroupOperation()),
    /** Returns a paginated list of your schedule groups. This call returns one page. Use listScheduleGroupsPages to read subsequent pages. */
    listScheduleGroups: bindOperation(listScheduleGroupsOperationDefinition),
    /** Returns a paginated list of your EventBridge Scheduler schedules. This call returns one page. Use listSchedulesPages to read subsequent pages. */
    listSchedules: bindOperation(listSchedulesOperationDefinition),
    /** Lists the tags associated with the Scheduler resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Assigns one or more tags (key-value pairs) to the specified EventBridge Scheduler resource. You can only assign tags to schedule groups. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from the specified EventBridge Scheduler schedule group. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the specified schedule. When you call UpdateSchedule, EventBridge Scheduler uses all values, including empty values, specified in the request and overrides the existing schedule. This is by design. This means that if you do not set an optional field in your request, that field will be set to its system-default value after the update. */
    updateSchedule: bindOperation(updateScheduleOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScheduleGroupsPages: bindOperationPages(
      listScheduleGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchedulesPages: bindOperationPages(listSchedulesOperationDefinition),
  };
});
