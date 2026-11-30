import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const schedulerErrors = {
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  InternalServerException: {
    name: "InternalServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 402,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
};

const createScheduleOperation = {
  name: "CreateSchedule",
  method: "POST",
  path: "/schedules/:Name",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateScheduleInput.mapFields(Fx.Struct.pick(["Name"])),
    payload: CreateScheduleInput.mapFields(
      Fx.Struct.pick([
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
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ServiceQuotaExceededException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const createScheduleGroupOperation = {
  name: "CreateScheduleGroup",
  method: "POST",
  path: "/schedule-groups/:Name",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateScheduleGroupInput.mapFields(Fx.Struct.pick(["Name"])),
    payload: CreateScheduleGroupInput.mapFields(
      Fx.Struct.pick(["ClientToken", "Tags"]),
    ),
  },
  input: CreateScheduleGroupInput,
  output: CreateScheduleGroupResponseContent,
  errors: [
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ServiceQuotaExceededException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const deleteScheduleOperation = {
  name: "DeleteSchedule",
  method: "DELETE",
  path: "/schedules/:Name",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteScheduleInput.mapFields(Fx.Struct.pick(["Name"])),
    query: DeleteScheduleInput.mapFields(
      Fx.Struct.pick(["GroupName", "ClientToken"]),
    ).pipe(
      Schema.encodeKeys({
        GroupName: "groupName",
        ClientToken: "clientToken",
      }),
    ),
  },
  input: DeleteScheduleInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const deleteScheduleGroupOperation = {
  name: "DeleteScheduleGroup",
  method: "DELETE",
  path: "/schedule-groups/:Name",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteScheduleGroupInput.mapFields(Fx.Struct.pick(["Name"])),
    query: DeleteScheduleGroupInput.mapFields(
      Fx.Struct.pick(["ClientToken"]),
    ).pipe(
      Schema.encodeKeys({
        ClientToken: "clientToken",
      }),
    ),
  },
  input: DeleteScheduleGroupInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const getScheduleOperation = {
  name: "GetSchedule",
  method: "GET",
  path: "/schedules/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetScheduleInput.mapFields(Fx.Struct.pick(["Name"])),
    query: GetScheduleInput.mapFields(Fx.Struct.pick(["GroupName"])).pipe(
      Schema.encodeKeys({
        GroupName: "groupName",
      }),
    ),
  },
  input: GetScheduleInput,
  output: GetScheduleResponseContent,
  errors: [
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const getScheduleGroupOperation = {
  name: "GetScheduleGroup",
  method: "GET",
  path: "/schedule-groups/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetScheduleGroupInput.mapFields(Fx.Struct.pick(["Name"])),
  },
  input: GetScheduleGroupInput,
  output: GetScheduleGroupResponseContent,
  errors: [
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const listScheduleGroupsOperation = {
  name: "ListScheduleGroups",
  method: "GET",
  path: "/schedule-groups",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "ScheduleGroups",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListScheduleGroupsInput.mapFields(
      Fx.Struct.pick(["NamePrefix", "NextToken", "MaxResults"]),
    ),
  },
  input: ListScheduleGroupsInput,
  output: ListScheduleGroupsResponseContent,
  errors: [
    schedulerErrors.InternalServerException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const listSchedulesOperation = {
  name: "ListSchedules",
  method: "GET",
  path: "/schedules",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "Schedules",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListSchedulesInput.mapFields(
      Fx.Struct.pick([
        "GroupName",
        "NamePrefix",
        "NextToken",
        "State",
        "MaxResults",
      ]),
    ).pipe(
      Schema.encodeKeys({
        GroupName: "ScheduleGroup",
      }),
    ),
  },
  input: ListSchedulesInput,
  output: ListSchedulesResponseContent,
  errors: [
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/tags/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListTagsForResourceInput.mapFields(Fx.Struct.pick(["ResourceArn"])),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceResponseContent,
  errors: [
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/tags/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: TagResourceInput.mapFields(Fx.Struct.pick(["ResourceArn"])),
    payload: TagResourceInput.mapFields(Fx.Struct.pick(["Tags"])),
  },
  input: TagResourceInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/tags/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: UntagResourceInput.mapFields(Fx.Struct.pick(["ResourceArn"])),
    query: UntagResourceInput.mapFields(Fx.Struct.pick(["TagKeys"])),
  },
  input: UntagResourceInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

const updateScheduleOperation = {
  name: "UpdateSchedule",
  method: "PUT",
  path: "/schedules/:Name",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateScheduleInput.mapFields(Fx.Struct.pick(["Name"])),
    payload: UpdateScheduleInput.mapFields(
      Fx.Struct.pick([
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
    schedulerErrors.ConflictException,
    schedulerErrors.InternalServerException,
    schedulerErrors.ResourceNotFoundException,
    schedulerErrors.ThrottlingException,
    schedulerErrors.ValidationException,
  ],
} as const;

/** The makeSchedulerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSchedulerClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(schedulerService);
  const bindOperationPages = aws.bindOperationPages(schedulerService);
  return {
    /** Creates the specified schedule. */
    createSchedule: bindOperation(createScheduleOperation),
    /** Creates the specified schedule group. */
    createScheduleGroup: bindOperation(createScheduleGroupOperation),
    /** Deletes the specified schedule. Success means AWS accepted the request. */
    deleteSchedule: bindOperation(deleteScheduleOperation),
    /** Deletes the specified schedule group. Deleting a schedule group results in EventBridge Scheduler deleting all schedules associated with the group. When you delete a group, it remains in a DELETING state until all of its associated schedules are deleted. Schedules associated with the group that are set to run while the schedule group is in the process of being deleted might continue to invoke their targets until the schedule group and its associated schedules are deleted. Success means AWS accepted the request. */
    deleteScheduleGroup: bindOperation(deleteScheduleGroupOperation),
    /** Retrieves the specified schedule. */
    getSchedule: bindOperation(getScheduleOperation),
    /** Retrieves the specified schedule group. */
    getScheduleGroup: bindOperation(getScheduleGroupOperation),
    /** Returns a paginated list of your schedule groups. This call returns one page. Use listScheduleGroupsPages to read subsequent pages. */
    listScheduleGroups: bindOperation(listScheduleGroupsOperation),
    /** Returns a paginated list of your EventBridge Scheduler schedules. This call returns one page. Use listSchedulesPages to read subsequent pages. */
    listSchedules: bindOperation(listSchedulesOperation),
    /** Lists the tags associated with the Scheduler resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Assigns one or more tags (key-value pairs) to the specified EventBridge Scheduler resource. You can only assign tags to schedule groups. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes one or more tags from the specified EventBridge Scheduler schedule group. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the specified schedule. When you call UpdateSchedule, EventBridge Scheduler uses all values, including empty values, specified in the request and overrides the existing schedule. This is by design. This means that if you do not set an optional field in your request, that field will be set to its system-default value after the update. */
    updateSchedule: bindOperation(updateScheduleOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScheduleGroupsPages: bindOperationPages(listScheduleGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchedulesPages: bindOperationPages(listSchedulesOperation),
  };
});
