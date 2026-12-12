import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelTaskInput as Schemas_CancelTaskInput,
  CancelTaskResponseContent as Schemas_CancelTaskResponseContent,
  CreateTaskInput as Schemas_CreateTaskInput,
  CreateTaskResponseContent as Schemas_CreateTaskResponseContent,
  DescribeDeviceEc2Input as Schemas_DescribeDeviceEc2Input,
  DescribeDeviceEc2InstancesResponseContent as Schemas_DescribeDeviceEc2InstancesResponseContent,
  DescribeDeviceInput as Schemas_DescribeDeviceInput,
  DescribeDeviceResponseContent as Schemas_DescribeDeviceResponseContent,
  DescribeExecutionInput as Schemas_DescribeExecutionInput,
  DescribeExecutionResponseContent as Schemas_DescribeExecutionResponseContent,
  DescribeTaskInput as Schemas_DescribeTaskInput,
  DescribeTaskResponseContent as Schemas_DescribeTaskResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDeviceResourcesInput as Schemas_ListDeviceResourcesInput,
  ListDeviceResourcesResponseContent as Schemas_ListDeviceResourcesResponseContent,
  ListDevicesInput as Schemas_ListDevicesInput,
  ListDevicesResponseContent as Schemas_ListDevicesResponseContent,
  ListExecutionsInput as Schemas_ListExecutionsInput,
  ListExecutionsResponseContent as Schemas_ListExecutionsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTasksInput as Schemas_ListTasksInput,
  ListTasksResponseContent as Schemas_ListTasksResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const snowDeviceManagementService: AwsServiceDefinition = {
  service: "com.amazonaws.snowdevicemanagement#SnowDeviceManagement",
  version: "2021-08-04",
  protocol: "restJson1",
  signingName: "snow-device-management",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snow-device-management.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://snow-device-management.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snow-device-management.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snow-device-management.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snow-device-management.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snow-device-management.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snow-device-management-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://snow-device-management-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snow-device-management-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snow-device-management-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snow-device-management-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snow-device-management-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snow-device-management.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://snow-device-management.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snow-device-management.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snow-device-management.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snow-device-management.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snow-device-management.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snow-device-management-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://snow-device-management-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snow-device-management-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snow-device-management-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snow-device-management-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snow-device-management-fips.{region}.api.amazonwebservices.eu",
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

const snowDeviceManagementErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const snowDeviceManagementErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const snowDeviceManagementErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const snowDeviceManagementErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const snowDeviceManagementErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const snowDeviceManagementErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const cancelTaskOperation = () =>
  ({
    name: "CancelTask",
    method: "POST",
    path: "/task/:taskId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelTaskInput.mapFields(FxStruct_pick(["taskId"])),
    },
    input: Schemas_CancelTaskInput,
    output: Schemas_CancelTaskResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const createTaskOperation = () =>
  ({
    name: "CreateTask",
    method: "POST",
    path: "/task",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTaskInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "description",
          "targets",
          "command",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateTaskInput,
    output: Schemas_CreateTaskResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorServiceQuotaExceededException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const describeDeviceOperation = () =>
  ({
    name: "DescribeDevice",
    method: "POST",
    path: "/managed-device/:managedDeviceId/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDeviceInput.mapFields(
        FxStruct_pick(["managedDeviceId"]),
      ),
    },
    input: Schemas_DescribeDeviceInput,
    output: Schemas_DescribeDeviceResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const describeDeviceEc2InstancesOperation = () =>
  ({
    name: "DescribeDeviceEc2Instances",
    method: "POST",
    path: "/managed-device/:managedDeviceId/resources/ec2/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDeviceEc2Input.mapFields(
        FxStruct_pick(["managedDeviceId"]),
      ),
      payload: Schemas_DescribeDeviceEc2Input.mapFields(
        FxStruct_pick(["instanceIds"]),
      ),
    },
    input: Schemas_DescribeDeviceEc2Input,
    output: Schemas_DescribeDeviceEc2InstancesResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const describeExecutionOperation = () =>
  ({
    name: "DescribeExecution",
    method: "POST",
    path: "/task/:taskId/execution/:managedDeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeExecutionInput.mapFields(
        FxStruct_pick(["managedDeviceId", "taskId"]),
      ),
    },
    input: Schemas_DescribeExecutionInput,
    output: Schemas_DescribeExecutionResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const describeTaskOperation = () =>
  ({
    name: "DescribeTask",
    method: "POST",
    path: "/task/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTaskInput.mapFields(FxStruct_pick(["taskId"])),
    },
    input: Schemas_DescribeTaskInput,
    output: Schemas_DescribeTaskResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const listDeviceResourcesOperation = () =>
  ({
    name: "ListDeviceResources",
    method: "GET",
    path: "/managed-device/:managedDeviceId/resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDeviceResourcesInput.mapFields(
        FxStruct_pick(["managedDeviceId"]),
      ),
      query: Schemas_ListDeviceResourcesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: Schemas_ListDeviceResourcesInput,
    output: Schemas_ListDeviceResourcesResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const listDevicesOperation = () =>
  ({
    name: "ListDevices",
    method: "GET",
    path: "/managed-devices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDevicesInput.mapFields(
        FxStruct_pick(["jobId", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDevicesInput,
    output: Schemas_ListDevicesResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const listExecutionsOperation = () =>
  ({
    name: "ListExecutions",
    method: "GET",
    path: "/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExecutionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "state", "taskId"]),
      ),
    },
    input: Schemas_ListExecutionsInput,
    output: Schemas_ListExecutionsResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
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
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

const listTasksOperation = () =>
  ({
    name: "ListTasks",
    method: "GET",
    path: "/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTasksInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "state"]),
      ),
    },
    input: Schemas_ListTasksInput,
    output: Schemas_ListTasksResponseContent,
    errors: [
      snowDeviceManagementErrorAccessDeniedException,
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorThrottlingException,
      snowDeviceManagementErrorValidationException,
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
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorValidationException,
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
      snowDeviceManagementErrorInternalServerException,
      snowDeviceManagementErrorResourceNotFoundException,
      snowDeviceManagementErrorValidationException,
    ],
  }) as const;

/** Sends a cancel request for a specified task. You can cancel a task only if it's still in a QUEUED state. Tasks that are already running can't be cancelled. */
export const makeCancelTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(cancelTaskOperation()),
  );

/** Instructs one or more devices to start a task, such as unlocking or rebooting. */
export const makeCreateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(createTaskOperation()),
  );

/** Checks device-specific information, such as the device type, software version, IP addresses, and lock status. */
export const makeDescribeDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(describeDeviceOperation()),
  );

/** Checks the current state of the Amazon EC2 instances. The output is similar to describeDevice, but the results are sourced from the device cache in the Amazon Web Services Cloud and include a subset of the available fields. */
export const makeDescribeDeviceEc2Instances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(
      describeDeviceEc2InstancesOperation(),
    ),
  );

/** Checks the status of a remote task running on one or more target devices. */
export const makeDescribeExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(
      describeExecutionOperation(),
    ),
  );

/** Checks the metadata for a given task on a device. */
export const makeDescribeTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(describeTaskOperation()),
  );

/** Returns a list of the Amazon Web Services resources available for a device. Currently, Amazon EC2 instances are the only supported resource type. This call returns one page. Use listDeviceResourcesPages to read subsequent pages. */
export const makeListDeviceResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(
      listDeviceResourcesOperation(),
    ),
  );

/** Returns a list of all devices on your Amazon Web Services account that have Amazon Web Services Snow Device Management enabled in the Amazon Web Services Region where the command is run. This call returns one page. Use listDevicesPages to read subsequent pages. */
export const makeListDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(listDevicesOperation()),
  );

/** Returns the status of tasks for one or more target devices. This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(listExecutionsOperation()),
  );

/** Returns a list of tags for a managed device or task. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(
      listTagsForResourceOperation(),
    ),
  );

/** Returns a list of tasks that can be filtered by state. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(listTasksOperation()),
  );

/** Adds or replaces tags on a device or task. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(tagResourceOperation()),
  );

/** Removes a tag from a device or task. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowDeviceManagementService)(untagResourceOperation()),
  );

/** The makeSnowDeviceManagementClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSnowDeviceManagementClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(snowDeviceManagementService);
    const bindOperationPages = aws.bindOperationPages(
      snowDeviceManagementService,
    );
    const listDeviceResourcesOperationDefinition =
      listDeviceResourcesOperation();
    const listDevicesOperationDefinition = listDevicesOperation();
    const listExecutionsOperationDefinition = listExecutionsOperation();
    const listTasksOperationDefinition = listTasksOperation();
    return {
      /** Sends a cancel request for a specified task. You can cancel a task only if it's still in a QUEUED state. Tasks that are already running can't be cancelled. */
      cancelTask: bindOperation(cancelTaskOperation()),
      /** Instructs one or more devices to start a task, such as unlocking or rebooting. */
      createTask: bindOperation(createTaskOperation()),
      /** Checks device-specific information, such as the device type, software version, IP addresses, and lock status. */
      describeDevice: bindOperation(describeDeviceOperation()),
      /** Checks the current state of the Amazon EC2 instances. The output is similar to describeDevice, but the results are sourced from the device cache in the Amazon Web Services Cloud and include a subset of the available fields. */
      describeDeviceEc2Instances: bindOperation(
        describeDeviceEc2InstancesOperation(),
      ),
      /** Checks the status of a remote task running on one or more target devices. */
      describeExecution: bindOperation(describeExecutionOperation()),
      /** Checks the metadata for a given task on a device. */
      describeTask: bindOperation(describeTaskOperation()),
      /** Returns a list of the Amazon Web Services resources available for a device. Currently, Amazon EC2 instances are the only supported resource type. This call returns one page. Use listDeviceResourcesPages to read subsequent pages. */
      listDeviceResources: bindOperation(
        listDeviceResourcesOperationDefinition,
      ),
      /** Returns a list of all devices on your Amazon Web Services account that have Amazon Web Services Snow Device Management enabled in the Amazon Web Services Region where the command is run. This call returns one page. Use listDevicesPages to read subsequent pages. */
      listDevices: bindOperation(listDevicesOperationDefinition),
      /** Returns the status of tasks for one or more target devices. This call returns one page. Use listExecutionsPages to read subsequent pages. */
      listExecutions: bindOperation(listExecutionsOperationDefinition),
      /** Returns a list of tags for a managed device or task. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of tasks that can be filtered by state. This call returns one page. Use listTasksPages to read subsequent pages. */
      listTasks: bindOperation(listTasksOperationDefinition),
      /** Adds or replaces tags on a device or task. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a device or task. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeviceResourcesPages: bindOperationPages(
        listDeviceResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevicesPages: bindOperationPages(listDevicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutionsPages: bindOperationPages(
        listExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTasksPages: bindOperationPages(listTasksOperationDefinition),
    };
  },
);
