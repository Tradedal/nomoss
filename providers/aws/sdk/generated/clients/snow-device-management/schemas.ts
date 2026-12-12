// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[A-Za-z0-9 _.,!#]*", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[!-~]+", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[a-zA-Z0-9+/=]*", "u")),
);

export const CancelTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type CancelTaskInput = typeof CancelTaskInput.Type;

export const CancelTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CancelTaskResponseContent = typeof CancelTaskResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTaskResponseContent = typeof CreateTaskResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DescribeDeviceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managedDeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type DescribeDeviceInput = typeof DescribeDeviceInput.Type;

export const DescribeDeviceEc2Input = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managedDeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    instanceIds: Schema_Array(Schema_String),
  }),
);

export type DescribeDeviceEc2Input = typeof DescribeDeviceEc2Input.Type;

export const DescribeExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    managedDeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type DescribeExecutionInput = typeof DescribeExecutionInput.Type;

export const DescribeTaskInput = CancelTaskInput;

export type DescribeTaskInput = typeof DescribeTaskInput.Type;

export const ListDeviceResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managedDeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListDeviceResourcesInput = typeof ListDeviceResourcesInput.Type;

export const ListDevicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListDevicesInput = typeof ListDevicesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const UnlockState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UnlockState" }),
);

export type UnlockState = typeof UnlockState.Type;

export const Capacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
        ),
      ),
    ),
    total: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    used: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    available: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Capacity" }),
);

export type Capacity = typeof Capacity.Type;

export const SoftwareInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    installedVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    installingVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    installState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SoftwareInformation" }),
);

export type SoftwareInformation = typeof SoftwareInformation.Type;

export const ExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionState" }),
);

export type ExecutionState = typeof ExecutionState.Type;

export const TaskState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskState" }),
);

export type TaskState = typeof TaskState.Type;

export const ResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_String,
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceSummary" }),
);

export type ResourceSummary = typeof ResourceSummary.Type;

export const Unlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unlock" }),
);

export type Unlock = typeof Unlock.Type;

export const Reboot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Reboot" }),
);

export type Reboot = typeof Reboot.Type;

export const PhysicalConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhysicalConnectorType" }),
);

export type PhysicalConnectorType = typeof PhysicalConnectorType.Type;

export const IpAddressAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressAssignment" }),
);

export type IpAddressAssignment = typeof IpAddressAssignment.Type;

export const SecurityGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    groupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SecurityGroupIdentifier" }),
);

export type SecurityGroupIdentifier = typeof SecurityGroupIdentifier.Type;

export const CpuOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coreCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    threadsPerCore: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CpuOptions" }),
);

export type CpuOptions = typeof CpuOptions.Type;

export const InstanceStateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceStateName" }),
);

export type InstanceStateName = typeof InstanceStateName.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeviceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managedDeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    managedDeviceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    associatedWithJob: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DeviceSummary" }),
);

export type DeviceSummary = typeof DeviceSummary.Type;

export const DescribeExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      executionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      managedDeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(ExecutionState)),
      startedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeExecutionResponseContent =
  typeof DescribeExecutionResponseContent.Type;

export const ListExecutionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ExecutionState)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListExecutionsInput = typeof ListExecutionsInput.Type;

export const ExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    managedDeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ExecutionState)),
  }).annotate({ identifier: "ExecutionSummary" }),
);

export type ExecutionSummary = typeof ExecutionSummary.Type;

export const DescribeTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      targets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(TaskState)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type DescribeTaskResponseContent =
  typeof DescribeTaskResponseContent.Type;

export const ListTasksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(TaskState)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListTasksInput = typeof ListTasksInput.Type;

export const TaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    state: Schema_optionalKey(optionalRestJsonMember(TaskState)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "TaskSummary" }),
);

export type TaskSummary = typeof TaskSummary.Type;

export const ListDeviceResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListDeviceResourcesResponseContent =
  typeof ListDeviceResourcesResponseContent.Type;

export const Command = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        unlock: Unlock,
      }).annotate({ title: "unlock" }),
      Schema_Struct({
        reboot: Reboot,
      }).annotate({ title: "reboot" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Command" }),
);

export type Command = typeof Command.Type;

export const PhysicalNetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    physicalNetworkInterfaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    physicalConnectorType: Schema_optionalKey(
      optionalRestJsonMember(PhysicalConnectorType),
    ),
    ipAddressAssignment: Schema_optionalKey(
      optionalRestJsonMember(IpAddressAssignment),
    ),
    ipAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    netmask: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    defaultGateway: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    macAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PhysicalNetworkInterface" }),
);

export type PhysicalNetworkInterface = typeof PhysicalNetworkInterface.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(InstanceStateName)),
  }).annotate({ identifier: "InstanceState" }),
);

export type InstanceState = typeof InstanceState.Type;

export const EbsInstanceBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deleteOnTermination: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AttachmentStatus)),
    volumeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EbsInstanceBlockDevice" }),
);

export type EbsInstanceBlockDevice = typeof EbsInstanceBlockDevice.Type;

export const ListDevicesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    devices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DeviceSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListDevicesResponseContent = typeof ListDevicesResponseContent.Type;

export const ListExecutionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      executions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExecutionSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type ListExecutionsResponseContent =
  typeof ListExecutionsResponseContent.Type;

export const ListTasksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tasks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListTasksResponseContent = typeof ListTasksResponseContent.Type;

export const CreateTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targets: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    command: Command,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateTaskInput = typeof CreateTaskInput.Type;

export const DescribeDeviceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lastReachedOutAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      managedDeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      managedDeviceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      deviceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      associatedWithJob: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      deviceState: Schema_optionalKey(optionalRestJsonMember(UnlockState)),
      physicalNetworkInterfaces: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhysicalNetworkInterface)),
      ),
      deviceCapacities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Capacity).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      software: Schema_optionalKey(optionalRestJsonMember(SoftwareInformation)),
    }),
);

export type DescribeDeviceResponseContent =
  typeof DescribeDeviceResponseContent.Type;

export const InstanceBlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ebs: Schema_optionalKey(optionalRestJsonMember(EbsInstanceBlockDevice)),
  }).annotate({ identifier: "InstanceBlockDeviceMapping" }),
);

export type InstanceBlockDeviceMapping = typeof InstanceBlockDeviceMapping.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    amiLaunchIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    instanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    state: Schema_optionalKey(optionalRestJsonMember(InstanceState)),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    publicIpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    blockDeviceMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroupIdentifier)),
    ),
    cpuOptions: Schema_optionalKey(optionalRestJsonMember(CpuOptions)),
    rootDeviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const InstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instance: Schema_optionalKey(optionalRestJsonMember(Instance)),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InstanceSummary" }),
);

export type InstanceSummary = typeof InstanceSummary.Type;

export const DescribeDeviceEc2InstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceSummary)),
      ),
    }),
  );

export type DescribeDeviceEc2InstancesResponseContent =
  typeof DescribeDeviceEc2InstancesResponseContent.Type;
