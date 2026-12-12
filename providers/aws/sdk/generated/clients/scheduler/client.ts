import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.ConflictException,
};

const schedulerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas.InternalServerException,
};

const schedulerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const schedulerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const schedulerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const schedulerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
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
      params: Schemas.CreateScheduleInput.mapFields(FxStruct.pick(["Name"])),
      payload: Schemas.CreateScheduleInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateScheduleInput,
    output: Schemas.CreateScheduleResponseContent,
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
      params: Schemas.CreateScheduleGroupInput.mapFields(
        FxStruct.pick(["Name"]),
      ),
      payload: Schemas.CreateScheduleGroupInput.mapFields(
        FxStruct.pick(["ClientToken", "Tags"]),
      ),
    },
    input: Schemas.CreateScheduleGroupInput,
    output: Schemas.CreateScheduleGroupResponseContent,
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
      params: Schemas.DeleteScheduleInput.mapFields(FxStruct.pick(["Name"])),
      query: Schemas.DeleteScheduleInput.mapFields(
        FxStruct.pick(["GroupName", "ClientToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          GroupName: "groupName",
          ClientToken: "clientToken",
        }),
      ),
    },
    input: Schemas.DeleteScheduleInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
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
      params: Schemas.DeleteScheduleGroupInput.mapFields(
        FxStruct.pick(["Name"]),
      ),
      query: Schemas.DeleteScheduleGroupInput.mapFields(
        FxStruct.pick(["ClientToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          ClientToken: "clientToken",
        }),
      ),
    },
    input: Schemas.DeleteScheduleGroupInput,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.GetScheduleInput.mapFields(FxStruct.pick(["Name"])),
      query: Schemas.GetScheduleInput.mapFields(
        FxStruct.pick(["GroupName"]),
      ).pipe(
        FxSchema.encodeKeys({
          GroupName: "groupName",
        }),
      ),
    },
    input: Schemas.GetScheduleInput,
    output: Schemas.GetScheduleResponseContent,
    errors: [
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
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
      params: Schemas.GetScheduleGroupInput.mapFields(FxStruct.pick(["Name"])),
    },
    input: Schemas.GetScheduleGroupInput,
    output: Schemas.GetScheduleGroupResponseContent,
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
      query: Schemas.ListScheduleGroupsInput.mapFields(
        FxStruct.pick(["NamePrefix", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListScheduleGroupsInput,
    output: Schemas.ListScheduleGroupsResponseContent,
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
      query: Schemas.ListSchedulesInput.mapFields(
        FxStruct.pick([
          "GroupName",
          "NamePrefix",
          "NextToken",
          "State",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          GroupName: "ScheduleGroup",
        }),
      ),
    },
    input: Schemas.ListSchedulesInput,
    output: Schemas.ListSchedulesResponseContent,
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
      params: Schemas.ListTagsForResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceResponseContent,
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
      params: Schemas.TagResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      payload: Schemas.TagResourceInput.mapFields(FxStruct.pick(["Tags"])),
    },
    input: Schemas.TagResourceInput,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.UntagResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.UntagResourceInput.mapFields(FxStruct.pick(["TagKeys"])),
    },
    input: Schemas.UntagResourceInput,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.UpdateScheduleInput.mapFields(FxStruct.pick(["Name"])),
      payload: Schemas.UpdateScheduleInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateScheduleInput,
    output: Schemas.UpdateScheduleResponseContent,
    errors: [
      schedulerErrorConflictException,
      schedulerErrorInternalServerException,
      schedulerErrorResourceNotFoundException,
      schedulerErrorThrottlingException,
      schedulerErrorValidationException,
    ],
  }) as const;

/** Creates the specified schedule. */
export const makeCreateSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(createScheduleOperation()),
  );

/** Creates the specified schedule group. */
export const makeCreateScheduleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(createScheduleGroupOperation()),
  );

/** Deletes the specified schedule. Success means AWS accepted the request. */
export const makeDeleteSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(deleteScheduleOperation()),
  );

/** Deletes the specified schedule group. Deleting a schedule group results in EventBridge Scheduler deleting all schedules associated with the group. When you delete a group, it remains in a DELETING state until all of its associated schedules are deleted. Schedules associated with the group that are set to run while the schedule group is in the process of being deleted might continue to invoke their targets until the schedule group and its associated schedules are deleted. Success means AWS accepted the request. */
export const makeDeleteScheduleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(deleteScheduleGroupOperation()),
  );

/** Retrieves the specified schedule. */
export const makeGetSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(getScheduleOperation()),
  );

/** Retrieves the specified schedule group. */
export const makeGetScheduleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(getScheduleGroupOperation()),
  );

/** Returns a paginated list of your schedule groups. This call returns one page. Use listScheduleGroupsPages to read subsequent pages. */
export const makeListScheduleGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(listScheduleGroupsOperation()),
  );

/** Returns a paginated list of your EventBridge Scheduler schedules. This call returns one page. Use listSchedulesPages to read subsequent pages. */
export const makeListSchedules = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(listSchedulesOperation()),
  );

/** Lists the tags associated with the Scheduler resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(listTagsForResourceOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified EventBridge Scheduler resource. You can only assign tags to schedule groups. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified EventBridge Scheduler schedule group. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(untagResourceOperation()),
  );

/** Updates the specified schedule. When you call UpdateSchedule, EventBridge Scheduler uses all values, including empty values, specified in the request and overrides the existing schedule. This is by design. This means that if you do not set an optional field in your request, that field will be set to its system-default value after the update. */
export const makeUpdateSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schedulerService)(updateScheduleOperation()),
  );

/** The makeSchedulerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSchedulerClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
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
  },
);
