// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String,
    reason: Schema_String,
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const ClientException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ClientException = typeof ClientException.Type;

export const ServerException = ClientException;

export type ServerException = typeof ServerException.Type;

export const CancelJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: Schema_Array(Schema_String),
    reason: Schema_String,
  }),
);

export type CancelJobsRequest = typeof CancelJobsRequest.Type;

export const CreateComputeEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      computeEnvironmentName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      computeEnvironmentArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateComputeEnvironmentResponseContent =
  typeof CreateComputeEnvironmentResponseContent.Type;

export const CreateConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      consumableResourceName: Schema_String,
      consumableResourceArn: Schema_String,
    }),
  );

export type CreateConsumableResourceResponseContent =
  typeof CreateConsumableResourceResponseContent.Type;

export const CreateJobQueueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobQueueName: Schema_String,
      jobQueueArn: Schema_String,
    }),
);

export type CreateJobQueueResponseContent =
  typeof CreateJobQueueResponseContent.Type;

export const CreateQuotaShareResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateQuotaShareResponseContent =
  typeof CreateQuotaShareResponseContent.Type;

export const CreateSchedulingPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      arn: Schema_String,
    }),
  );

export type CreateSchedulingPolicyResponseContent =
  typeof CreateSchedulingPolicyResponseContent.Type;

export const CreateServiceEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceEnvironmentName: Schema_String,
      serviceEnvironmentArn: Schema_String,
    }),
  );

export type CreateServiceEnvironmentResponseContent =
  typeof CreateServiceEnvironmentResponseContent.Type;

export const DeleteComputeEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      computeEnvironment: Schema_String,
    }),
);

export type DeleteComputeEnvironmentRequest =
  typeof DeleteComputeEnvironmentRequest.Type;

export const DeleteConsumableResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumableResource: Schema_String,
    }),
);

export type DeleteConsumableResourceRequest =
  typeof DeleteConsumableResourceRequest.Type;

export const DeleteJobQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueue: Schema_String,
  }),
);

export type DeleteJobQueueRequest = typeof DeleteJobQueueRequest.Type;

export const DeleteQuotaShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quotaShareArn: Schema_String,
  }),
);

export type DeleteQuotaShareRequest = typeof DeleteQuotaShareRequest.Type;

export const DeleteSchedulingPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
    }),
);

export type DeleteSchedulingPolicyRequest =
  typeof DeleteSchedulingPolicyRequest.Type;

export const DeleteServiceEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceEnvironment: Schema_String,
    }),
);

export type DeleteServiceEnvironmentRequest =
  typeof DeleteServiceEnvironmentRequest.Type;

export const DeregisterJobDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobDefinition: Schema_String,
    }),
);

export type DeregisterJobDefinitionRequest =
  typeof DeregisterJobDefinitionRequest.Type;

export const DescribeComputeEnvironmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      computeEnvironments: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeComputeEnvironmentsRequest =
  typeof DescribeComputeEnvironmentsRequest.Type;

export const DescribeConsumableResourceRequest =
  DeleteConsumableResourceRequest;

export type DescribeConsumableResourceRequest =
  typeof DescribeConsumableResourceRequest.Type;

export const DescribeJobDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobDefinitions: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      jobDefinitionName: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeJobDefinitionsRequest =
  typeof DescribeJobDefinitionsRequest.Type;

export const DescribeJobQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueues: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeJobQueuesRequest = typeof DescribeJobQueuesRequest.Type;

export const DescribeJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: Schema_Array(Schema_String),
  }),
);

export type DescribeJobsRequest = typeof DescribeJobsRequest.Type;

export const DescribeQuotaShareRequest = DeleteQuotaShareRequest;

export type DescribeQuotaShareRequest = typeof DescribeQuotaShareRequest.Type;

export const DescribeSchedulingPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arns: Schema_Array(Schema_String),
    }),
  );

export type DescribeSchedulingPoliciesRequest =
  typeof DescribeSchedulingPoliciesRequest.Type;

export const DescribeServiceEnvironmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceEnvironments: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeServiceEnvironmentsRequest =
  typeof DescribeServiceEnvironmentsRequest.Type;

export const DescribeServiceJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String,
  }),
);

export type DescribeServiceJobRequest = typeof DescribeServiceJobRequest.Type;

export const GetJobQueueSnapshotRequest = DeleteJobQueueRequest;

export type GetJobQueueSnapshotRequest = typeof GetJobQueueSnapshotRequest.Type;

export const ListQuotaSharesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueue: Schema_String,
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListQuotaSharesRequest = typeof ListQuotaSharesRequest.Type;

export const ListSchedulingPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSchedulingPoliciesRequest =
  typeof ListSchedulingPoliciesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterJobDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobDefinitionName: Schema_String,
      jobDefinitionArn: Schema_String,
      revision: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type RegisterJobDefinitionResponseContent =
  typeof RegisterJobDefinitionResponseContent.Type;

export const SubmitJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
    jobName: Schema_String,
    jobId: Schema_String,
  }),
);

export type SubmitJobResponseContent = typeof SubmitJobResponseContent.Type;

export const SubmitServiceJobResponseContent = SubmitJobResponseContent;

export type SubmitServiceJobResponseContent =
  typeof SubmitServiceJobResponseContent.Type;

export const TerminateJobRequest = CancelJobRequest;

export type TerminateJobRequest = typeof TerminateJobRequest.Type;

export const TerminateJobsRequest = CancelJobsRequest;

export type TerminateJobsRequest = typeof TerminateJobsRequest.Type;

export const TerminateServiceJobRequest = CancelJobRequest;

export type TerminateServiceJobRequest = typeof TerminateServiceJobRequest.Type;

export const TerminateServiceJobsRequest = CancelJobsRequest;

export type TerminateServiceJobsRequest =
  typeof TerminateServiceJobsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateComputeEnvironmentResponseContent =
  CreateComputeEnvironmentResponseContent;

export type UpdateComputeEnvironmentResponseContent =
  typeof UpdateComputeEnvironmentResponseContent.Type;

export const UpdateConsumableResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumableResource: Schema_String,
      operation: optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
);

export type UpdateConsumableResourceRequest =
  typeof UpdateConsumableResourceRequest.Type;

export const UpdateConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      consumableResourceName: Schema_String,
      consumableResourceArn: Schema_String,
      totalQuantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type UpdateConsumableResourceResponseContent =
  typeof UpdateConsumableResourceResponseContent.Type;

export const UpdateJobQueueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobQueueName: optionalKey(optionalRestJsonMember(Schema_String)),
      jobQueueArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateJobQueueResponseContent =
  typeof UpdateJobQueueResponseContent.Type;

export const UpdateQuotaShareResponseContent = CreateQuotaShareResponseContent;

export type UpdateQuotaShareResponseContent =
  typeof UpdateQuotaShareResponseContent.Type;

export const UpdateServiceEnvironmentResponseContent =
  CreateServiceEnvironmentResponseContent;

export type UpdateServiceEnvironmentResponseContent =
  typeof UpdateServiceEnvironmentResponseContent.Type;

export const UpdateServiceJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String,
    schedulingPriority: Schema_Number.check(Schema_isFinite()),
  }),
);

export type UpdateServiceJobRequest = typeof UpdateServiceJobRequest.Type;

export const UpdateServiceJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
      jobName: optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateServiceJobResponseContent =
  typeof UpdateServiceJobResponseContent.Type;

export const CancelJobsErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    job: Schema_String,
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "CancelJobsErrorDetail" }),
);

export type CancelJobsErrorDetail = typeof CancelJobsErrorDetail.Type;

export const CEType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CEType" }),
);

export type CEType = typeof CEType.Type;

export const CEState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CEState" }),
);

export type CEState = typeof CEState.Type;

export const TagrisTagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagrisTagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagrisTagsMap = typeof TagrisTagsMap.Type;

export const JQState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JQState" }),
);

export type JQState = typeof JQState.Type;

export const ComputeEnvironmentOrder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    order: Schema_Number.check(Schema_isFinite()),
    computeEnvironment: Schema_String,
  }).annotate({ identifier: "ComputeEnvironmentOrder" }),
);

export type ComputeEnvironmentOrder = typeof ComputeEnvironmentOrder.Type;

export const ServiceEnvironmentOrder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    order: Schema_Number.check(Schema_isFinite()),
    serviceEnvironment: Schema_String,
  }).annotate({ identifier: "ServiceEnvironmentOrder" }),
);

export type ServiceEnvironmentOrder = typeof ServiceEnvironmentOrder.Type;

export const JobQueueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobQueueType" }),
);

export type JobQueueType = typeof JobQueueType.Type;

export const QuotaShareCapacityLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxCapacity: Schema_Number.check(Schema_isFinite()),
    capacityUnit: Schema_String,
  }).annotate({ identifier: "QuotaShareCapacityLimit" }),
);

export type QuotaShareCapacityLimit = typeof QuotaShareCapacityLimit.Type;

export const QuotaShareState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotaShareState" }),
);

export type QuotaShareState = typeof QuotaShareState.Type;

export const ServiceEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEnvironmentType" }),
);

export type ServiceEnvironmentType = typeof ServiceEnvironmentType.Type;

export const ServiceEnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEnvironmentState" }),
);

export type ServiceEnvironmentState = typeof ServiceEnvironmentState.Type;

export const CapacityLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxCapacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CapacityLimit" }),
);

export type CapacityLimit = typeof CapacityLimit.Type;

export const QuotaShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotaShareStatus" }),
);

export type QuotaShareStatus = typeof QuotaShareStatus.Type;

export const ServiceJobCapacityUsageDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ServiceJobCapacityUsageDetail" }),
);

export type ServiceJobCapacityUsageDetail =
  typeof ServiceJobCapacityUsageDetail.Type;

export const ServiceJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceJobType" }),
);

export type ServiceJobType = typeof ServiceJobType.Type;

export const ServiceJobPreemptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      preemptionRetriesBeforeTermination: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ServiceJobPreemptionConfiguration" }),
  );

export type ServiceJobPreemptionConfiguration =
  typeof ServiceJobPreemptionConfiguration.Type;

export const ServiceJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceJobStatus" }),
);

export type ServiceJobStatus = typeof ServiceJobStatus.Type;

export const ServiceJobTimeout = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attemptDurationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServiceJobTimeout" }),
);

export type ServiceJobTimeout = typeof ServiceJobTimeout.Type;

export const KeyValuesPair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    values: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "KeyValuesPair" }),
);

export type KeyValuesPair = typeof KeyValuesPair.Type;

export const ConsumableResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    consumableResourceArn: Schema_String,
    consumableResourceName: Schema_String,
    totalQuantity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inUseQuantity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConsumableResourceSummary" }),
);

export type ConsumableResourceSummary = typeof ConsumableResourceSummary.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const SchedulingPolicyListingDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
    }).annotate({ identifier: "SchedulingPolicyListingDetail" }),
);

export type SchedulingPolicyListingDetail =
  typeof SchedulingPolicyListingDetail.Type;

export const JobDefinitionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobDefinitionType" }),
);

export type JobDefinitionType = typeof JobDefinitionType.Type;

export const ParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParametersMap = typeof ParametersMap.Type;

export const JobTimeout = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attemptDurationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobTimeout" }),
);

export type JobTimeout = typeof JobTimeout.Type;

export const PlatformCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlatformCapability" }),
);

export type PlatformCapability = typeof PlatformCapability.Type;

export const ArrayProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    size: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArrayProperties" }),
);

export type ArrayProperties = typeof ArrayProperties.Type;

export const TerminateJobsErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    job: Schema_String,
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "TerminateJobsErrorDetail" }),
);

export type TerminateJobsErrorDetail = typeof TerminateJobsErrorDetail.Type;

export const TerminateServiceJobsErrorDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      job: Schema_String,
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "TerminateServiceJobsErrorDetail" }),
);

export type TerminateServiceJobsErrorDetail =
  typeof TerminateServiceJobsErrorDetail.Type;

export const UpdatePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    terminateJobsOnUpdate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    jobExecutionTimeoutMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(7200).annotate({
            expected: "a value less than or equal to 7200",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatePolicy" }),
);

export type UpdatePolicy = typeof UpdatePolicy.Type;

export const CRType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CRType" }),
);

export type CRType = typeof CRType.Type;

export const CRAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CRAllocationStrategy" }),
);

export type CRAllocationStrategy = typeof CRAllocationStrategy.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const Ec2Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageType: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    imageIdOverride: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    batchImageStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    imageKubernetesVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Ec2Configuration" }),
);

export type Ec2Configuration = typeof Ec2Configuration.Type;

export const ComputeScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minScaleDownDelayMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ComputeScalingPolicy" }),
);

export type ComputeScalingPolicy = typeof ComputeScalingPolicy.Type;

export const ContainerInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerInsights" }),
);

export type ContainerInsights = typeof ContainerInsights.Type;

export const JobStateTimeLimitActionsState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "JobStateTimeLimitActionsState" }),
);

export type JobStateTimeLimitActionsState =
  typeof JobStateTimeLimitActionsState.Type;

export const JobStateTimeLimitActionsAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "JobStateTimeLimitActionsAction" }),
);

export type JobStateTimeLimitActionsAction =
  typeof JobStateTimeLimitActionsAction.Type;

export const QuotaShareResourceSharingStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "QuotaShareResourceSharingStrategy" }),
  );

export type QuotaShareResourceSharingStrategy =
  typeof QuotaShareResourceSharingStrategy.Type;

export const QuotaShareInSharePreemptionState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "QuotaShareInSharePreemptionState" }),
  );

export type QuotaShareInSharePreemptionState =
  typeof QuotaShareInSharePreemptionState.Type;

export const QuotaShareIdleResourceAssignmentStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "QuotaShareIdleResourceAssignmentStrategy",
    }),
  );

export type QuotaShareIdleResourceAssignmentStrategy =
  typeof QuotaShareIdleResourceAssignmentStrategy.Type;

export const ShareAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shareIdentifier: Schema_String,
    weightFactor: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ShareAttributes" }),
);

export type ShareAttributes = typeof ShareAttributes.Type;

export const CEStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CEStatus" }),
);

export type CEStatus = typeof CEStatus.Type;

export const OrchestrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrchestrationType" }),
);

export type OrchestrationType = typeof OrchestrationType.Type;

export const JQStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JQStatus" }),
);

export type JQStatus = typeof JQStatus.Type;

export const NodeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeIndex: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isMainNode: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "NodeDetails" }),
);

export type NodeDetails = typeof NodeDetails.Type;

export const ServiceEnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEnvironmentStatus" }),
);

export type ServiceEnvironmentStatus = typeof ServiceEnvironmentStatus.Type;

export const FrontOfQueueJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
    earliestTimeAtPosition: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrontOfQueueJobSummary" }),
);

export type FrontOfQueueJobSummary = typeof FrontOfQueueJobSummary.Type;

export const QueueSnapshotCapacityUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QueueSnapshotCapacityUsage" }),
);

export type QueueSnapshotCapacityUsage = typeof QueueSnapshotCapacityUsage.Type;

export const JobCapacityUsageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobCapacityUsageSummary" }),
);

export type JobCapacityUsageSummary = typeof JobCapacityUsageSummary.Type;

export const ContainerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exitCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ContainerSummary" }),
);

export type ContainerSummary = typeof ContainerSummary.Type;

export const NodePropertiesSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isMainNode: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    numNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeIndex: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NodePropertiesSummary" }),
);

export type NodePropertiesSummary = typeof NodePropertiesSummary.Type;

export const ServiceJobCapacityUsageSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ServiceJobCapacityUsageSummary" }),
);

export type ServiceJobCapacityUsageSummary =
  typeof ServiceJobCapacityUsageSummary.Type;

export const KeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = typeof KeyValuePair.Type;

export const MountPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerPath: optionalKey(optionalRestJsonMember(Schema_String)),
    readOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sourceVolume: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MountPoint" }),
);

export type MountPoint = typeof MountPoint.Type;

export const Ulimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hardLimit: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    softLimit: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Ulimit" }),
);

export type Ulimit = typeof Ulimit.Type;

export const Secret = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    valueFrom: Schema_String,
  }).annotate({ identifier: "Secret" }),
);

export type Secret = typeof Secret.Type;

export const FargatePlatformConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      platformVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FargatePlatformConfiguration" }),
);

export type FargatePlatformConfiguration =
  typeof FargatePlatformConfiguration.Type;

export const EphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sizeInGiB: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "EphemeralStorage" }),
);

export type EphemeralStorage = typeof EphemeralStorage.Type;

export const RuntimePlatform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operatingSystemFamily: optionalKey(optionalRestJsonMember(Schema_String)),
    cpuArchitecture: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RuntimePlatform" }),
);

export type RuntimePlatform = typeof RuntimePlatform.Type;

export const RepositoryCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialsParameter: Schema_String,
  }).annotate({ identifier: "RepositoryCredentials" }),
);

export type RepositoryCredentials = typeof RepositoryCredentials.Type;

export const ConsumableResourceRequirement = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumableResource: optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ConsumableResourceRequirement" }),
);

export type ConsumableResourceRequirement =
  typeof ConsumableResourceRequirement.Type;

export const ArrayJobDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArrayJobDependency" }),
);

export type ArrayJobDependency = typeof ArrayJobDependency.Type;

export const CRUpdateAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CRUpdateAllocationStrategy" }),
);

export type CRUpdateAllocationStrategy = typeof CRUpdateAllocationStrategy.Type;

export const UserdataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserdataType" }),
);

export type UserdataType = typeof UserdataType.Type;

export const InfrastructureOptimization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scaleInAfter: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InfrastructureOptimization" }),
);

export type InfrastructureOptimization = typeof InfrastructureOptimization.Type;

export const EksAccessEntryDesiredState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EksAccessEntryDesiredState" }),
);

export type EksAccessEntryDesiredState = typeof EksAccessEntryDesiredState.Type;

export const EksAccessEntryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EksAccessEntryStatus" }),
);

export type EksAccessEntryStatus = typeof EksAccessEntryStatus.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    ipv6Address: optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpv4Address: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const ArrayJobStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ArrayJobStatusSummary",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ArrayJobStatusSummary = typeof ArrayJobStatusSummary.Type;

export const EksAttemptContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    containerID: optionalKey(optionalRestJsonMember(Schema_String)),
    exitCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksAttemptContainerDetail" }),
);

export type EksAttemptContainerDetail = typeof EksAttemptContainerDetail.Type;

export const ServiceResourceIdName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceResourceIdName" }),
);

export type ServiceResourceIdName = typeof ServiceResourceIdName.Type;

export const ServiceJobRetryAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceJobRetryAction" }),
);

export type ServiceJobRetryAction = typeof ServiceJobRetryAction.Type;

export const FrontOfQuotaShareJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
      earliestTimeAtPosition: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "FrontOfQuotaShareJobSummary" }),
);

export type FrontOfQuotaShareJobSummary =
  typeof FrontOfQuotaShareJobSummary.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourcePath: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Host" }),
);

export type Host = typeof Host.Type;

export const S3FilesVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileSystemArn: Schema_String,
    rootDirectory: optionalKey(optionalRestJsonMember(Schema_String)),
    transitEncryptionPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    accessPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3FilesVolumeConfiguration" }),
);

export type S3FilesVolumeConfiguration = typeof S3FilesVolumeConfiguration.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Tmpfs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerPath: Schema_String,
    size: Schema_Number.check(Schema_isFinite()),
    mountOptions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Tmpfs" }),
);

export type Tmpfs = typeof Tmpfs.Type;

export const LogDriver = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogDriver" }),
);

export type LogDriver = typeof LogDriver.Type;

export const LogConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LogConfigurationOptionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogConfigurationOptionsMap = typeof LogConfigurationOptionsMap.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const RetryAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetryAction" }),
);

export type RetryAction = typeof RetryAction.Type;

export const ImagePullSecret = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
  }).annotate({ identifier: "ImagePullSecret" }),
);

export type ImagePullSecret = typeof ImagePullSecret.Type;

export const ManagedInstancesNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subnets: Schema_Array(Schema_String),
      securityGroups: Schema_Array(Schema_String),
    }).annotate({ identifier: "ManagedInstancesNetworkConfiguration" }),
  );

export type ManagedInstancesNetworkConfiguration =
  typeof ManagedInstancesNetworkConfiguration.Type;

export const InstanceRequirementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      allowedInstanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InstanceRequirementsRequest" }),
);

export type InstanceRequirementsRequest =
  typeof InstanceRequirementsRequest.Type;

export const ManagedInstancesStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageSizeGiB: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ManagedInstancesStorageConfiguration" }),
  );

export type ManagedInstancesStorageConfiguration =
  typeof ManagedInstancesStorageConfiguration.Type;

export const CapacityReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservationGroupArn: optionalKey(optionalRestJsonMember(Schema_String)),
    reservationPreference: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CapacityReservationRequest" }),
);

export type CapacityReservationRequest = typeof CapacityReservationRequest.Type;

export const ManagedInstancesLocalStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      useLocalStorage: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ManagedInstancesLocalStorageConfiguration" }),
  );

export type ManagedInstancesLocalStorageConfiguration =
  typeof ManagedInstancesLocalStorageConfiguration.Type;

export const FairshareCapacityUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "FairshareCapacityUsage" }),
);

export type FairshareCapacityUsage = typeof FairshareCapacityUsage.Type;

export const QuotaShareCapacityUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityUnit: optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QuotaShareCapacityUsage" }),
);

export type QuotaShareCapacityUsage = typeof QuotaShareCapacityUsage.Type;

export const EFSTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EFSTransitEncryption" }),
);

export type EFSTransitEncryption = typeof EFSTransitEncryption.Type;

export const DeviceCgroupPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceCgroupPermission" }),
);

export type DeviceCgroupPermission = typeof DeviceCgroupPermission.Type;

export const EksContainerEnvironmentVariable = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      value: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EksContainerEnvironmentVariable" }),
);

export type EksContainerEnvironmentVariable =
  typeof EksContainerEnvironmentVariable.Type;

export const EksContainerVolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    mountPath: optionalKey(optionalRestJsonMember(Schema_String)),
    subPath: optionalKey(optionalRestJsonMember(Schema_String)),
    readOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EksContainerVolumeMount" }),
);

export type EksContainerVolumeMount = typeof EksContainerVolumeMount.Type;

export const EksHostPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksHostPath" }),
);

export type EksHostPath = typeof EksHostPath.Type;

export const EksEmptyDir = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    medium: optionalKey(optionalRestJsonMember(Schema_String)),
    sizeLimit: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "EksEmptyDir" }),
);

export type EksEmptyDir = typeof EksEmptyDir.Type;

export const EksSecret = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretName: Schema_String,
    optional: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EksSecret" }),
);

export type EksSecret = typeof EksSecret.Type;

export const EksPersistentVolumeClaim = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    claimName: Schema_String,
    readOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EksPersistentVolumeClaim" }),
);

export type EksPersistentVolumeClaim = typeof EksPersistentVolumeClaim.Type;

export const EksLabelsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EksLabelsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksLabelsMap = typeof EksLabelsMap.Type;

export const EksAnnotationsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EksAnnotationsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksAnnotationsMap = typeof EksAnnotationsMap.Type;

export const TaskContainerDependency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(optionalRestJsonMember(Schema_String)),
    condition: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TaskContainerDependency" }),
);

export type TaskContainerDependency = typeof TaskContainerDependency.Type;

export const EFSAuthorizationConfigIAM = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EFSAuthorizationConfigIAM" }),
);

export type EFSAuthorizationConfigIAM = typeof EFSAuthorizationConfigIAM.Type;

export const EksLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EksLimits",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksLimits = typeof EksLimits.Type;

export const EksRequests = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EksRequests",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksRequests = typeof EksRequests.Type;

export const EksContainerLinuxCapabilities = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      add: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(64)),
        ),
      ),
      drop: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(64)),
        ),
      ),
    }).annotate({ identifier: "EksContainerLinuxCapabilities" }),
);

export type EksContainerLinuxCapabilities =
  typeof EksContainerLinuxCapabilities.Type;

export const EksSeccompProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EksSeccompProfileType" }),
);

export type EksSeccompProfileType = typeof EksSeccompProfileType.Type;

export const FirelensConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FirelensConfigurationType" }),
);

export type FirelensConfigurationType = typeof FirelensConfigurationType.Type;

export const FirelensConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "FirelensConfigurationOptionsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FirelensConfigurationOptionsMap =
  typeof FirelensConfigurationOptionsMap.Type;

export const CancelJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    successful: Schema_Array(Schema_String),
    errors: Schema_Array(CancelJobsErrorDetail),
  }),
);

export type CancelJobsResponseContent = typeof CancelJobsResponseContent.Type;

export const CreateConsumableResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumableResourceName: Schema_String,
      totalQuantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
);

export type CreateConsumableResourceRequest =
  typeof CreateConsumableResourceRequest.Type;

export const DescribeConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      consumableResourceName: Schema_String,
      consumableResourceArn: Schema_String,
      totalQuantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      inUseQuantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      availableQuantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
  );

export type DescribeConsumableResourceResponseContent =
  typeof DescribeConsumableResourceResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: TagrisTagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateServiceEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceEnvironmentName: Schema_String,
      serviceEnvironmentType: ServiceEnvironmentType,
      state: optionalKey(optionalRestJsonMember(ServiceEnvironmentState)),
      capacityLimits: Schema_Array(CapacityLimit),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
);

export type CreateServiceEnvironmentRequest =
  typeof CreateServiceEnvironmentRequest.Type;

export const UpdateServiceEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceEnvironment: Schema_String,
      state: optionalKey(optionalRestJsonMember(ServiceEnvironmentState)),
      capacityLimits: optionalKey(
        optionalRestJsonMember(Schema_Array(CapacityLimit)),
      ),
    }),
);

export type UpdateServiceEnvironmentRequest =
  typeof UpdateServiceEnvironmentRequest.Type;

export const ListConsumableResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(optionalRestJsonMember(Schema_Array(KeyValuesPair))),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListConsumableResourcesRequest =
  typeof ListConsumableResourcesRequest.Type;

export const ListJobsByConsumableResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      consumableResource: Schema_String,
      filters: optionalKey(optionalRestJsonMember(Schema_Array(KeyValuesPair))),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJobsByConsumableResourceRequest =
  typeof ListJobsByConsumableResourceRequest.Type;

export const ListServiceJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueue: optionalKey(optionalRestJsonMember(Schema_String)),
    jobStatus: optionalKey(optionalRestJsonMember(ServiceJobStatus)),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filters: optionalKey(optionalRestJsonMember(Schema_Array(KeyValuesPair))),
  }),
);

export type ListServiceJobsRequest = typeof ListServiceJobsRequest.Type;

export const ListConsumableResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      consumableResources: Schema_Array(ConsumableResourceSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConsumableResourcesResponseContent =
  typeof ListConsumableResourcesResponseContent.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueue: optionalKey(optionalRestJsonMember(Schema_String)),
    arrayJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    multiNodeJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    jobStatus: optionalKey(optionalRestJsonMember(JobStatus)),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filters: optionalKey(optionalRestJsonMember(Schema_Array(KeyValuesPair))),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListSchedulingPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      schedulingPolicies: optionalKey(
        optionalRestJsonMember(Schema_Array(SchedulingPolicyListingDetail)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSchedulingPoliciesResponseContent =
  typeof ListSchedulingPoliciesResponseContent.Type;

export const TerminateJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      successful: Schema_Array(Schema_String),
      errors: Schema_Array(TerminateJobsErrorDetail),
    }),
);

export type TerminateJobsResponseContent =
  typeof TerminateJobsResponseContent.Type;

export const TerminateServiceJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successful: Schema_Array(Schema_String),
      errors: Schema_Array(TerminateServiceJobsErrorDetail),
    }),
  );

export type TerminateServiceJobsResponseContent =
  typeof TerminateServiceJobsResponseContent.Type;

export const EcsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerInsights: optionalKey(optionalRestJsonMember(ContainerInsights)),
  }).annotate({ identifier: "EcsSettings" }),
);

export type EcsSettings = typeof EcsSettings.Type;

export const JobStateTimeLimitAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: Schema_String,
    state: JobStateTimeLimitActionsState,
    maxTimeSeconds: Schema_Number.check(Schema_isFinite()),
    action: JobStateTimeLimitActionsAction,
  }).annotate({ identifier: "JobStateTimeLimitAction" }),
);

export type JobStateTimeLimitAction = typeof JobStateTimeLimitAction.Type;

export const QuotaShareResourceSharingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      strategy: QuotaShareResourceSharingStrategy,
      borrowLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "QuotaShareResourceSharingConfiguration" }),
  );

export type QuotaShareResourceSharingConfiguration =
  typeof QuotaShareResourceSharingConfiguration.Type;

export const QuotaSharePreemptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inSharePreemption: QuotaShareInSharePreemptionState,
    }).annotate({ identifier: "QuotaSharePreemptionConfiguration" }),
  );

export type QuotaSharePreemptionConfiguration =
  typeof QuotaSharePreemptionConfiguration.Type;

export const QuotaSharePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    idleResourceAssignmentStrategy: QuotaShareIdleResourceAssignmentStrategy,
  }).annotate({ identifier: "QuotaSharePolicy" }),
);

export type QuotaSharePolicy = typeof QuotaSharePolicy.Type;

export const FairsharePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shareDecaySeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    computeReservation: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shareDistribution: optionalKey(
      optionalRestJsonMember(Schema_Array(ShareAttributes)),
    ),
  }).annotate({ identifier: "FairsharePolicy" }),
);

export type FairsharePolicy = typeof FairsharePolicy.Type;

export const ServiceEnvironmentDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceEnvironmentName: Schema_String,
    serviceEnvironmentArn: Schema_String,
    serviceEnvironmentType: ServiceEnvironmentType,
    state: optionalKey(optionalRestJsonMember(ServiceEnvironmentState)),
    status: optionalKey(optionalRestJsonMember(ServiceEnvironmentStatus)),
    capacityLimits: Schema_Array(CapacityLimit),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "ServiceEnvironmentDetail" }),
);

export type ServiceEnvironmentDetail = typeof ServiceEnvironmentDetail.Type;

export const FrontOfQueueDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: optionalKey(
      optionalRestJsonMember(Schema_Array(FrontOfQueueJobSummary)),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrontOfQueueDetail" }),
);

export type FrontOfQueueDetail = typeof FrontOfQueueDetail.Type;

export const ConsumableResourceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumableResourceList: optionalKey(
        optionalRestJsonMember(Schema_Array(ConsumableResourceRequirement)),
      ),
    }).annotate({ identifier: "ConsumableResourceProperties" }),
);

export type ConsumableResourceProperties =
  typeof ConsumableResourceProperties.Type;

export const JobDependency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(ArrayJobDependency)),
  }).annotate({ identifier: "JobDependency" }),
);

export type JobDependency = typeof JobDependency.Type;

export const LaunchTemplateSpecificationOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      launchTemplateId: optionalKey(optionalRestJsonMember(Schema_String)),
      launchTemplateName: optionalKey(optionalRestJsonMember(Schema_String)),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      targetInstanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      userdataType: optionalKey(optionalRestJsonMember(UserdataType)),
    }).annotate({ identifier: "LaunchTemplateSpecificationOverride" }),
  );

export type LaunchTemplateSpecificationOverride =
  typeof LaunchTemplateSpecificationOverride.Type;

export const EksAccessEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    desiredState: EksAccessEntryDesiredState,
    status: optionalKey(optionalRestJsonMember(EksAccessEntryStatus)),
  }).annotate({ identifier: "EksAccessEntry" }),
);

export type EksAccessEntry = typeof EksAccessEntry.Type;

export const AttemptContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    taskArn: optionalKey(optionalRestJsonMember(Schema_String)),
    exitCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
    logStreamName: optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
  }).annotate({ identifier: "AttemptContainerDetail" }),
);

export type AttemptContainerDetail = typeof AttemptContainerDetail.Type;

export const AttemptTaskContainerDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      exitCode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      reason: optionalKey(optionalRestJsonMember(Schema_String)),
      logStreamName: optionalKey(optionalRestJsonMember(Schema_String)),
      networkInterfaces: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkInterface)),
      ),
    }).annotate({ identifier: "AttemptTaskContainerDetails" }),
);

export type AttemptTaskContainerDetails =
  typeof AttemptTaskContainerDetails.Type;

export const ArrayPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusSummary: optionalKey(optionalRestJsonMember(ArrayJobStatusSummary)),
    statusSummaryLastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    size: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    index: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArrayPropertiesDetail" }),
);

export type ArrayPropertiesDetail = typeof ArrayPropertiesDetail.Type;

export const ArrayPropertiesSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    size: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    index: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusSummary: optionalKey(optionalRestJsonMember(ArrayJobStatusSummary)),
    statusSummaryLastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArrayPropertiesSummary" }),
);

export type ArrayPropertiesSummary = typeof ArrayPropertiesSummary.Type;

export const EksAttemptDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksAttemptContainerDetail)),
    ),
    initContainers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksAttemptContainerDetail)),
    ),
    eksClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    podName: optionalKey(optionalRestJsonMember(Schema_String)),
    podNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeName: optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksAttemptDetail" }),
);

export type EksAttemptDetail = typeof EksAttemptDetail.Type;

export const ServiceResourceId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ServiceResourceIdName,
    value: Schema_String,
  }).annotate({ identifier: "ServiceResourceId" }),
);

export type ServiceResourceId = typeof ServiceResourceId.Type;

export const ServiceJobEvaluateOnExit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(optionalRestJsonMember(ServiceJobRetryAction)),
    onStatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceJobEvaluateOnExit" }),
);

export type ServiceJobEvaluateOnExit = typeof ServiceJobEvaluateOnExit.Type;

export const FrontOfQuotaSharesJobSummaryMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(FrontOfQuotaShareJobSummary),
    ).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "FrontOfQuotaSharesJobSummaryMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FrontOfQuotaSharesJobSummaryMap =
  typeof FrontOfQuotaSharesJobSummaryMap.Type;

export const ResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String,
    type: ResourceType,
  }).annotate({ identifier: "ResourceRequirement" }),
);

export type ResourceRequirement = typeof ResourceRequirement.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logDriver: LogDriver,
    options: optionalKey(optionalRestJsonMember(LogConfigurationOptionsMap)),
    secretOptions: optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assignPublicIp: optionalKey(optionalRestJsonMember(AssignPublicIp)),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const EvaluateOnExit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    onStatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    onReason: optionalKey(optionalRestJsonMember(Schema_String)),
    onExitCode: optionalKey(optionalRestJsonMember(Schema_String)),
    action: RetryAction,
  }).annotate({ identifier: "EvaluateOnExit" }),
);

export type EvaluateOnExit = typeof EvaluateOnExit.Type;

export const InstanceLaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceProfileArn: Schema_String,
    networkConfiguration: ManagedInstancesNetworkConfiguration,
    instanceRequirements: optionalKey(
      optionalRestJsonMember(InstanceRequirementsRequest),
    ),
    capacityOptionType: optionalKey(optionalRestJsonMember(Schema_String)),
    storageConfiguration: optionalKey(
      optionalRestJsonMember(ManagedInstancesStorageConfiguration),
    ),
    monitoring: optionalKey(optionalRestJsonMember(Schema_String)),
    fipsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    capacityReservations: optionalKey(
      optionalRestJsonMember(CapacityReservationRequest),
    ),
    instanceMetadataTagsPropagation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    localStorageConfiguration: optionalKey(
      optionalRestJsonMember(ManagedInstancesLocalStorageConfiguration),
    ),
  }).annotate({ identifier: "InstanceLaunchTemplate" }),
);

export type InstanceLaunchTemplate = typeof InstanceLaunchTemplate.Type;

export const InstanceLaunchTemplateUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ec2InstanceProfileArn: optionalKey(optionalRestJsonMember(Schema_String)),
      networkConfiguration: optionalKey(
        optionalRestJsonMember(ManagedInstancesNetworkConfiguration),
      ),
      instanceRequirements: optionalKey(
        optionalRestJsonMember(InstanceRequirementsRequest),
      ),
      storageConfiguration: optionalKey(
        optionalRestJsonMember(ManagedInstancesStorageConfiguration),
      ),
      monitoring: optionalKey(optionalRestJsonMember(Schema_String)),
      capacityReservations: optionalKey(
        optionalRestJsonMember(CapacityReservationRequest),
      ),
      instanceMetadataTagsPropagation: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      localStorageConfiguration: optionalKey(
        optionalRestJsonMember(ManagedInstancesLocalStorageConfiguration),
      ),
    }).annotate({ identifier: "InstanceLaunchTemplateUpdate" }),
);

export type InstanceLaunchTemplateUpdate =
  typeof InstanceLaunchTemplateUpdate.Type;

export const FairshareCapacityUtilization = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      capacityUsage: optionalKey(
        optionalRestJsonMember(Schema_Array(FairshareCapacityUsage)),
      ),
    }).annotate({ identifier: "FairshareCapacityUtilization" }),
);

export type FairshareCapacityUtilization =
  typeof FairshareCapacityUtilization.Type;

export const QuotaShareCapacityUtilization = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
      capacityUsage: optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareCapacityUsage)),
      ),
    }).annotate({ identifier: "QuotaShareCapacityUtilization" }),
);

export type QuotaShareCapacityUtilization =
  typeof QuotaShareCapacityUtilization.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostPath: Schema_String,
    containerPath: optionalKey(optionalRestJsonMember(Schema_String)),
    permissions: optionalKey(
      optionalRestJsonMember(Schema_Array(DeviceCgroupPermission)),
    ),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const EksVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    hostPath: optionalKey(optionalRestJsonMember(EksHostPath)),
    emptyDir: optionalKey(optionalRestJsonMember(EksEmptyDir)),
    secret: optionalKey(optionalRestJsonMember(EksSecret)),
    persistentVolumeClaim: optionalKey(
      optionalRestJsonMember(EksPersistentVolumeClaim),
    ),
  }).annotate({ identifier: "EksVolume" }),
);

export type EksVolume = typeof EksVolume.Type;

export const EksMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    labels: optionalKey(optionalRestJsonMember(EksLabelsMap)),
    annotations: optionalKey(optionalRestJsonMember(EksAnnotationsMap)),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksMetadata" }),
);

export type EksMetadata = typeof EksMetadata.Type;

export const EFSAuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessPointId: optionalKey(optionalRestJsonMember(Schema_String)),
    iam: optionalKey(optionalRestJsonMember(EFSAuthorizationConfigIAM)),
  }).annotate({ identifier: "EFSAuthorizationConfig" }),
);

export type EFSAuthorizationConfig = typeof EFSAuthorizationConfig.Type;

export const EksContainerResourceRequirements =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      limits: optionalKey(optionalRestJsonMember(EksLimits)),
      requests: optionalKey(optionalRestJsonMember(EksRequests)),
    }).annotate({ identifier: "EksContainerResourceRequirements" }),
  );

export type EksContainerResourceRequirements =
  typeof EksContainerResourceRequirements.Type;

export const EksSeccompProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EksSeccompProfileType,
    localhostProfile: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4095)),
      ),
    ),
  }).annotate({ identifier: "EksSeccompProfile" }),
);

export type EksSeccompProfile = typeof EksSeccompProfile.Type;

export const FirelensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FirelensConfigurationType,
    options: optionalKey(
      optionalRestJsonMember(FirelensConfigurationOptionsMap),
    ),
  }).annotate({ identifier: "FirelensConfiguration" }),
);

export type FirelensConfiguration = typeof FirelensConfiguration.Type;

export const CreateJobQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueueName: Schema_String,
    state: optionalKey(optionalRestJsonMember(JQState)),
    schedulingPolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    priority: Schema_Number.check(Schema_isFinite()),
    computeEnvironmentOrder: optionalKey(
      optionalRestJsonMember(Schema_Array(ComputeEnvironmentOrder)),
    ),
    serviceEnvironmentOrder: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEnvironmentOrder)),
    ),
    jobQueueType: optionalKey(optionalRestJsonMember(JobQueueType)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    jobStateTimeLimitActions: optionalKey(
      optionalRestJsonMember(Schema_Array(JobStateTimeLimitAction)),
    ),
  }),
);

export type CreateJobQueueRequest = typeof CreateJobQueueRequest.Type;

export const UpdateJobQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueue: Schema_String,
    state: optionalKey(optionalRestJsonMember(JQState)),
    schedulingPolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    priority: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    computeEnvironmentOrder: optionalKey(
      optionalRestJsonMember(Schema_Array(ComputeEnvironmentOrder)),
    ),
    serviceEnvironmentOrder: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEnvironmentOrder)),
    ),
    jobStateTimeLimitActions: optionalKey(
      optionalRestJsonMember(Schema_Array(JobStateTimeLimitAction)),
    ),
  }),
);

export type UpdateJobQueueRequest = typeof UpdateJobQueueRequest.Type;

export const JobQueueDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobQueueName: Schema_String,
    jobQueueArn: Schema_String,
    state: JQState,
    schedulingPolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(JQStatus)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    priority: Schema_Number.check(Schema_isFinite()),
    computeEnvironmentOrder: Schema_Array(ComputeEnvironmentOrder),
    serviceEnvironmentOrder: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEnvironmentOrder)),
    ),
    jobQueueType: optionalKey(optionalRestJsonMember(JobQueueType)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    jobStateTimeLimitActions: optionalKey(
      optionalRestJsonMember(Schema_Array(JobStateTimeLimitAction)),
    ),
  }).annotate({ identifier: "JobQueueDetail" }),
);

export type JobQueueDetail = typeof JobQueueDetail.Type;

export const CreateQuotaShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quotaShareName: Schema_String,
    jobQueue: Schema_String,
    capacityLimits: Schema_Array(QuotaShareCapacityLimit),
    resourceSharingConfiguration: QuotaShareResourceSharingConfiguration,
    preemptionConfiguration: QuotaSharePreemptionConfiguration,
    state: optionalKey(optionalRestJsonMember(QuotaShareState)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }),
);

export type CreateQuotaShareRequest = typeof CreateQuotaShareRequest.Type;

export const DescribeQuotaShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
      jobQueueArn: optionalKey(optionalRestJsonMember(Schema_String)),
      capacityLimits: optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareCapacityLimit)),
      ),
      resourceSharingConfiguration: optionalKey(
        optionalRestJsonMember(QuotaShareResourceSharingConfiguration),
      ),
      preemptionConfiguration: optionalKey(
        optionalRestJsonMember(QuotaSharePreemptionConfiguration),
      ),
      state: optionalKey(optionalRestJsonMember(QuotaShareState)),
      status: optionalKey(optionalRestJsonMember(QuotaShareStatus)),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
  );

export type DescribeQuotaShareResponseContent =
  typeof DescribeQuotaShareResponseContent.Type;

export const UpdateQuotaShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quotaShareArn: Schema_String,
    capacityLimits: optionalKey(
      optionalRestJsonMember(Schema_Array(QuotaShareCapacityLimit)),
    ),
    resourceSharingConfiguration: optionalKey(
      optionalRestJsonMember(QuotaShareResourceSharingConfiguration),
    ),
    preemptionConfiguration: optionalKey(
      optionalRestJsonMember(QuotaSharePreemptionConfiguration),
    ),
    state: optionalKey(optionalRestJsonMember(QuotaShareState)),
  }),
);

export type UpdateQuotaShareRequest = typeof UpdateQuotaShareRequest.Type;

export const QuotaShareDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    jobQueueArn: optionalKey(optionalRestJsonMember(Schema_String)),
    capacityLimits: optionalKey(
      optionalRestJsonMember(Schema_Array(QuotaShareCapacityLimit)),
    ),
    resourceSharingConfiguration: optionalKey(
      optionalRestJsonMember(QuotaShareResourceSharingConfiguration),
    ),
    preemptionConfiguration: optionalKey(
      optionalRestJsonMember(QuotaSharePreemptionConfiguration),
    ),
    state: optionalKey(optionalRestJsonMember(QuotaShareState)),
    status: optionalKey(optionalRestJsonMember(QuotaShareStatus)),
  }).annotate({ identifier: "QuotaShareDetail" }),
);

export type QuotaShareDetail = typeof QuotaShareDetail.Type;

export const CreateSchedulingPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      quotaSharePolicy: optionalKey(optionalRestJsonMember(QuotaSharePolicy)),
      fairsharePolicy: optionalKey(optionalRestJsonMember(FairsharePolicy)),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
);

export type CreateSchedulingPolicyRequest =
  typeof CreateSchedulingPolicyRequest.Type;

export const UpdateSchedulingPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
      quotaSharePolicy: optionalKey(optionalRestJsonMember(QuotaSharePolicy)),
      fairsharePolicy: optionalKey(optionalRestJsonMember(FairsharePolicy)),
    }),
);

export type UpdateSchedulingPolicyRequest =
  typeof UpdateSchedulingPolicyRequest.Type;

export const SchedulingPolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String,
    quotaSharePolicy: optionalKey(optionalRestJsonMember(QuotaSharePolicy)),
    fairsharePolicy: optionalKey(optionalRestJsonMember(FairsharePolicy)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "SchedulingPolicyDetail" }),
);

export type SchedulingPolicyDetail = typeof SchedulingPolicyDetail.Type;

export const DescribeServiceEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceEnvironments: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceEnvironmentDetail)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeServiceEnvironmentsResponseContent =
  typeof DescribeServiceEnvironmentsResponseContent.Type;

export const ListJobsByConsumableResourceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String,
      jobQueueArn: Schema_String,
      jobName: Schema_String,
      jobDefinitionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      jobStatus: Schema_String,
      quantity: Schema_Number.check(Schema_isFinite()),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      startedAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      createdAt: Schema_Number.check(Schema_isFinite()),
      consumableResourceProperties: ConsumableResourceProperties,
    }).annotate({ identifier: "ListJobsByConsumableResourceSummary" }),
  );

export type ListJobsByConsumableResourceSummary =
  typeof ListJobsByConsumableResourceSummary.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      launchTemplateId: optionalKey(optionalRestJsonMember(Schema_String)),
      launchTemplateName: optionalKey(optionalRestJsonMember(Schema_String)),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      overrides: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LaunchTemplateSpecificationOverride),
        ),
      ),
      userdataType: optionalKey(optionalRestJsonMember(UserdataType)),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const EksConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eksClusterArn: Schema_String,
    kubernetesNamespace: Schema_String,
    accessEntry: optionalKey(optionalRestJsonMember(EksAccessEntry)),
  }).annotate({ identifier: "EksConfiguration" }),
);

export type EksConfiguration = typeof EksConfiguration.Type;

export const EksConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessEntry: optionalKey(optionalRestJsonMember(EksAccessEntry)),
  }).annotate({ identifier: "EksConfigurationUpdate" }),
);

export type EksConfigurationUpdate = typeof EksConfigurationUpdate.Type;

export const AttemptEcsTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    taskArn: optionalKey(optionalRestJsonMember(Schema_String)),
    containers: optionalKey(
      optionalRestJsonMember(Schema_Array(AttemptTaskContainerDetails)),
    ),
  }).annotate({ identifier: "AttemptEcsTaskDetails" }),
);

export type AttemptEcsTaskDetails = typeof AttemptEcsTaskDetails.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_String,
    jobName: Schema_String,
    capacityUsage: optionalKey(
      optionalRestJsonMember(Schema_Array(JobCapacityUsageSummary)),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scheduledAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(JobStatus)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    container: optionalKey(optionalRestJsonMember(ContainerSummary)),
    arrayProperties: optionalKey(
      optionalRestJsonMember(ArrayPropertiesSummary),
    ),
    nodeProperties: optionalKey(optionalRestJsonMember(NodePropertiesSummary)),
    jobDefinition: optionalKey(optionalRestJsonMember(Schema_String)),
    isCancelled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isTerminated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const ServiceJobAttemptDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceResourceId: optionalKey(optionalRestJsonMember(ServiceResourceId)),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceJobAttemptDetail" }),
);

export type ServiceJobAttemptDetail = typeof ServiceJobAttemptDetail.Type;

export const LatestServiceJobAttempt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceResourceId: optionalKey(optionalRestJsonMember(ServiceResourceId)),
  }).annotate({ identifier: "LatestServiceJobAttempt" }),
);

export type LatestServiceJobAttempt = typeof LatestServiceJobAttempt.Type;

export const ServiceJobPreemptedAttempt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceResourceId: optionalKey(optionalRestJsonMember(ServiceResourceId)),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceJobPreemptedAttempt" }),
);

export type ServiceJobPreemptedAttempt = typeof ServiceJobPreemptedAttempt.Type;

export const ServiceJobRetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attempts: Schema_Number.check(Schema_isFinite()),
    evaluateOnExit: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceJobEvaluateOnExit)),
    ),
  }).annotate({ identifier: "ServiceJobRetryStrategy" }),
);

export type ServiceJobRetryStrategy = typeof ServiceJobRetryStrategy.Type;

export const FrontOfQuotaSharesDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quotaShares: optionalKey(
      optionalRestJsonMember(FrontOfQuotaSharesJobSummaryMap),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrontOfQuotaSharesDetail" }),
);

export type FrontOfQuotaSharesDetail = typeof FrontOfQuotaSharesDetail.Type;

export const ContainerOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vcpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memory: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    environment: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    resourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
  }).annotate({ identifier: "ContainerOverrides" }),
);

export type ContainerOverrides = typeof ContainerOverrides.Type;

export const TaskContainerOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    environment: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
  }).annotate({ identifier: "TaskContainerOverrides" }),
);

export type TaskContainerOverrides = typeof TaskContainerOverrides.Type;

export const RetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attempts: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    evaluateOnExit: optionalKey(
      optionalRestJsonMember(Schema_Array(EvaluateOnExit)),
    ),
  }).annotate({ identifier: "RetryStrategy" }),
);

export type RetryStrategy = typeof RetryStrategy.Type;

export const ManagedInstancesProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    propagateTags: optionalKey(optionalRestJsonMember(Schema_String)),
    infrastructureRoleArn: Schema_String,
    instanceLaunchTemplate: InstanceLaunchTemplate,
    infrastructureOptimization: optionalKey(
      optionalRestJsonMember(InfrastructureOptimization),
    ),
  }).annotate({ identifier: "ManagedInstancesProvider" }),
);

export type ManagedInstancesProvider = typeof ManagedInstancesProvider.Type;

export const UpdateManagedInstancesProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      propagateTags: optionalKey(optionalRestJsonMember(Schema_String)),
      infrastructureRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      instanceLaunchTemplate: optionalKey(
        optionalRestJsonMember(InstanceLaunchTemplateUpdate),
      ),
      infrastructureOptimization: optionalKey(
        optionalRestJsonMember(InfrastructureOptimization),
      ),
    }).annotate({ identifier: "UpdateManagedInstancesProviderConfiguration" }),
  );

export type UpdateManagedInstancesProviderConfiguration =
  typeof UpdateManagedInstancesProviderConfiguration.Type;

export const FairshareUtilizationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeShareCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    topCapacityUtilization: optionalKey(
      optionalRestJsonMember(Schema_Array(FairshareCapacityUtilization)),
    ),
  }).annotate({ identifier: "FairshareUtilizationDetail" }),
);

export type FairshareUtilizationDetail = typeof FairshareUtilizationDetail.Type;

export const QuotaShareUtilizationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      topCapacityUtilization: optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareCapacityUtilization)),
      ),
    }).annotate({ identifier: "QuotaShareUtilizationDetail" }),
);

export type QuotaShareUtilizationDetail =
  typeof QuotaShareUtilizationDetail.Type;

export const LinuxParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    devices: optionalKey(optionalRestJsonMember(Schema_Array(Device))),
    initProcessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sharedMemorySize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tmpfs: optionalKey(optionalRestJsonMember(Schema_Array(Tmpfs))),
    maxSwap: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    swappiness: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "LinuxParameters" }),
);

export type LinuxParameters = typeof LinuxParameters.Type;

export const EFSVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileSystemId: Schema_String,
    rootDirectory: optionalKey(optionalRestJsonMember(Schema_String)),
    transitEncryption: optionalKey(
      optionalRestJsonMember(EFSTransitEncryption),
    ),
    transitEncryptionPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    authorizationConfig: optionalKey(
      optionalRestJsonMember(EFSAuthorizationConfig),
    ),
  }).annotate({ identifier: "EFSVolumeConfiguration" }),
);

export type EFSVolumeConfiguration = typeof EFSVolumeConfiguration.Type;

export const EksContainerOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    image: optionalKey(optionalRestJsonMember(Schema_String)),
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    args: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    env: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerEnvironmentVariable)),
    ),
    resources: optionalKey(
      optionalRestJsonMember(EksContainerResourceRequirements),
    ),
  }).annotate({ identifier: "EksContainerOverride" }),
);

export type EksContainerOverride = typeof EksContainerOverride.Type;

export const EksPodSecurityContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runAsUser: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    runAsGroup: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    runAsNonRoot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    seccompProfile: optionalKey(optionalRestJsonMember(EksSeccompProfile)),
    fsGroup: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EksPodSecurityContext" }),
);

export type EksPodSecurityContext = typeof EksPodSecurityContext.Type;

export const EksContainerSecurityContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      runAsUser: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      runAsGroup: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      allowPrivilegeEscalation: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      readOnlyRootFilesystem: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      runAsNonRoot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      capabilities: optionalKey(
        optionalRestJsonMember(EksContainerLinuxCapabilities),
      ),
      seccompProfile: optionalKey(optionalRestJsonMember(EksSeccompProfile)),
    }).annotate({ identifier: "EksContainerSecurityContext" }),
);

export type EksContainerSecurityContext =
  typeof EksContainerSecurityContext.Type;

export const DescribeJobQueuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobQueues: optionalKey(
        optionalRestJsonMember(Schema_Array(JobQueueDetail)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeJobQueuesResponseContent =
  typeof DescribeJobQueuesResponseContent.Type;

export const ListQuotaSharesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      quotaShares: optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareDetail)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListQuotaSharesResponseContent =
  typeof ListQuotaSharesResponseContent.Type;

export const DescribeSchedulingPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      schedulingPolicies: optionalKey(
        optionalRestJsonMember(Schema_Array(SchedulingPolicyDetail)),
      ),
    }),
  );

export type DescribeSchedulingPoliciesResponseContent =
  typeof DescribeSchedulingPoliciesResponseContent.Type;

export const ListJobsByConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobs: Schema_Array(ListJobsByConsumableResourceSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJobsByConsumableResourceResponseContent =
  typeof ListJobsByConsumableResourceResponseContent.Type;

export const AttemptDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    container: optionalKey(optionalRestJsonMember(AttemptContainerDetail)),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    taskProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(AttemptEcsTaskDetails)),
    ),
  }).annotate({ identifier: "AttemptDetail" }),
);

export type AttemptDetail = typeof AttemptDetail.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobSummaryList: Schema_Array(JobSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const ServiceJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latestAttempt: optionalKey(optionalRestJsonMember(LatestServiceJobAttempt)),
    capacityUsage: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceJobCapacityUsageSummary)),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_String,
    jobName: Schema_String,
    scheduledAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serviceJobType: ServiceJobType,
    shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ServiceJobStatus)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isTerminated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ServiceJobSummary" }),
);

export type ServiceJobSummary = typeof ServiceJobSummary.Type;

export const ServiceJobPreemptionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      preemptedAttemptCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      recentPreemptedAttempts: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceJobPreemptedAttempt)),
      ),
    }).annotate({ identifier: "ServiceJobPreemptionSummary" }),
);

export type ServiceJobPreemptionSummary =
  typeof ServiceJobPreemptionSummary.Type;

export const SubmitServiceJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobName: Schema_String,
    jobQueue: Schema_String,
    retryStrategy: optionalKey(optionalRestJsonMember(ServiceJobRetryStrategy)),
    schedulingPriority: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serviceRequestPayload: Schema_String,
    serviceJobType: ServiceJobType,
    shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
    preemptionConfiguration: optionalKey(
      optionalRestJsonMember(ServiceJobPreemptionConfiguration),
    ),
    timeoutConfig: optionalKey(optionalRestJsonMember(ServiceJobTimeout)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type SubmitServiceJobRequest = typeof SubmitServiceJobRequest.Type;

export const TaskPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containers: optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerOverrides)),
    ),
  }).annotate({ identifier: "TaskPropertiesOverride" }),
);

export type TaskPropertiesOverride = typeof TaskPropertiesOverride.Type;

export const ComputeResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: CRType,
    allocationStrategy: optionalKey(
      optionalRestJsonMember(CRAllocationStrategy),
    ),
    minvCpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxvCpus: Schema_Number.check(Schema_isFinite()),
    desiredvCpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    instanceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    imageId: optionalKey(optionalRestJsonMember(Schema_String)),
    subnets: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ec2KeyPair: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceRole: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    placementGroup: optionalKey(optionalRestJsonMember(Schema_String)),
    bidPercentage: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spotIamFleetRole: optionalKey(optionalRestJsonMember(Schema_String)),
    launchTemplate: optionalKey(
      optionalRestJsonMember(LaunchTemplateSpecification),
    ),
    ec2Configuration: optionalKey(
      optionalRestJsonMember(Schema_Array(Ec2Configuration)),
    ),
    scalingPolicy: optionalKey(optionalRestJsonMember(ComputeScalingPolicy)),
    managedInstancesProvider: optionalKey(
      optionalRestJsonMember(ManagedInstancesProvider),
    ),
    capacityTags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "ComputeResource" }),
);

export type ComputeResource = typeof ComputeResource.Type;

export const ComputeResourceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minvCpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxvCpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    desiredvCpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    subnets: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    allocationStrategy: optionalKey(
      optionalRestJsonMember(CRUpdateAllocationStrategy),
    ),
    instanceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ec2KeyPair: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceRole: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    placementGroup: optionalKey(optionalRestJsonMember(Schema_String)),
    bidPercentage: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    launchTemplate: optionalKey(
      optionalRestJsonMember(LaunchTemplateSpecification),
    ),
    ec2Configuration: optionalKey(
      optionalRestJsonMember(Schema_Array(Ec2Configuration)),
    ),
    updateToLatestImageVersion: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    type: optionalKey(optionalRestJsonMember(CRType)),
    imageId: optionalKey(optionalRestJsonMember(Schema_String)),
    scalingPolicy: optionalKey(optionalRestJsonMember(ComputeScalingPolicy)),
    managedInstancesProvider: optionalKey(
      optionalRestJsonMember(UpdateManagedInstancesProviderConfiguration),
    ),
    capacityTags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "ComputeResourceUpdate" }),
);

export type ComputeResourceUpdate = typeof ComputeResourceUpdate.Type;

export const QueueSnapshotUtilizationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      totalCapacityUsage: optionalKey(
        optionalRestJsonMember(Schema_Array(QueueSnapshotCapacityUsage)),
      ),
      fairshareUtilization: optionalKey(
        optionalRestJsonMember(FairshareUtilizationDetail),
      ),
      quotaShareUtilization: optionalKey(
        optionalRestJsonMember(QuotaShareUtilizationDetail),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "QueueSnapshotUtilizationDetail" }),
);

export type QueueSnapshotUtilizationDetail =
  typeof QueueSnapshotUtilizationDetail.Type;

export const TaskContainerProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    dependsOn: optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerDependency)),
    ),
    environment: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    essential: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    firelensConfiguration: optionalKey(
      optionalRestJsonMember(FirelensConfiguration),
    ),
    image: Schema_String,
    linuxParameters: optionalKey(optionalRestJsonMember(LinuxParameters)),
    logConfiguration: optionalKey(optionalRestJsonMember(LogConfiguration)),
    mountPoints: optionalKey(optionalRestJsonMember(Schema_Array(MountPoint))),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    readonlyRootFilesystem: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    repositoryCredentials: optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
    resourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    secrets: optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    ulimits: optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    startTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stopTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TaskContainerProperties" }),
);

export type TaskContainerProperties = typeof TaskContainerProperties.Type;

export const TaskContainerDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    dependsOn: optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerDependency)),
    ),
    environment: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    essential: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    firelensConfiguration: optionalKey(
      optionalRestJsonMember(FirelensConfiguration),
    ),
    image: optionalKey(optionalRestJsonMember(Schema_String)),
    linuxParameters: optionalKey(optionalRestJsonMember(LinuxParameters)),
    logConfiguration: optionalKey(optionalRestJsonMember(LogConfiguration)),
    mountPoints: optionalKey(optionalRestJsonMember(Schema_Array(MountPoint))),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    readonlyRootFilesystem: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    repositoryCredentials: optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
    resourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    secrets: optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    ulimits: optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    startTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stopTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    exitCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
    logStreamName: optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
  }).annotate({ identifier: "TaskContainerDetails" }),
);

export type TaskContainerDetails = typeof TaskContainerDetails.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    host: optionalKey(optionalRestJsonMember(Host)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    efsVolumeConfiguration: optionalKey(
      optionalRestJsonMember(EFSVolumeConfiguration),
    ),
    s3filesVolumeConfiguration: optionalKey(
      optionalRestJsonMember(S3FilesVolumeConfiguration),
    ),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = typeof Volume.Type;

export const EksPodPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerOverride)),
    ),
    initContainers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerOverride)),
    ),
    metadata: optionalKey(optionalRestJsonMember(EksMetadata)),
  }).annotate({ identifier: "EksPodPropertiesOverride" }),
);

export type EksPodPropertiesOverride = typeof EksPodPropertiesOverride.Type;

export const EksContainer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    image: Schema_String,
    imagePullPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    args: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    env: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerEnvironmentVariable)),
    ),
    resources: optionalKey(
      optionalRestJsonMember(EksContainerResourceRequirements),
    ),
    volumeMounts: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerVolumeMount)),
    ),
    securityContext: optionalKey(
      optionalRestJsonMember(EksContainerSecurityContext),
    ),
  }).annotate({ identifier: "EksContainer" }),
);

export type EksContainer = typeof EksContainer.Type;

export const EksContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    image: optionalKey(optionalRestJsonMember(Schema_String)),
    imagePullPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    args: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    env: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerEnvironmentVariable)),
    ),
    resources: optionalKey(
      optionalRestJsonMember(EksContainerResourceRequirements),
    ),
    exitCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
    volumeMounts: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerVolumeMount)),
    ),
    securityContext: optionalKey(
      optionalRestJsonMember(EksContainerSecurityContext),
    ),
  }).annotate({ identifier: "EksContainerDetail" }),
);

export type EksContainerDetail = typeof EksContainerDetail.Type;

export const ListServiceJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobSummaryList: Schema_Array(ServiceJobSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListServiceJobsResponseContent =
  typeof ListServiceJobsResponseContent.Type;

export const DescribeServiceJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attempts: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceJobAttemptDetail)),
      ),
      capacityUsage: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceJobCapacityUsageDetail)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      isTerminated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_String,
      jobName: Schema_String,
      jobQueue: Schema_String,
      latestAttempt: optionalKey(
        optionalRestJsonMember(LatestServiceJobAttempt),
      ),
      retryStrategy: optionalKey(
        optionalRestJsonMember(ServiceJobRetryStrategy),
      ),
      scheduledAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      schedulingPriority: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      serviceRequestPayload: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceJobType: ServiceJobType,
      shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaShareName: optionalKey(optionalRestJsonMember(Schema_String)),
      preemptionConfiguration: optionalKey(
        optionalRestJsonMember(ServiceJobPreemptionConfiguration),
      ),
      preemptionSummary: optionalKey(
        optionalRestJsonMember(ServiceJobPreemptionSummary),
      ),
      startedAt: Schema_Number.check(Schema_isFinite()),
      status: ServiceJobStatus,
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      stoppedAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
      timeoutConfig: optionalKey(optionalRestJsonMember(ServiceJobTimeout)),
    }),
  );

export type DescribeServiceJobResponseContent =
  typeof DescribeServiceJobResponseContent.Type;

export const EcsPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(TaskPropertiesOverride)),
    ),
  }).annotate({ identifier: "EcsPropertiesOverride" }),
);

export type EcsPropertiesOverride = typeof EcsPropertiesOverride.Type;

export const CreateComputeEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      computeEnvironmentName: Schema_String,
      type: CEType,
      state: optionalKey(optionalRestJsonMember(CEState)),
      unmanagedvCpus: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      computeResources: optionalKey(optionalRestJsonMember(ComputeResource)),
      serviceRole: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
      eksConfiguration: optionalKey(optionalRestJsonMember(EksConfiguration)),
      context: optionalKey(optionalRestJsonMember(Schema_String)),
      ecsSettings: optionalKey(optionalRestJsonMember(EcsSettings)),
    }),
);

export type CreateComputeEnvironmentRequest =
  typeof CreateComputeEnvironmentRequest.Type;

export const ComputeEnvironmentDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    computeEnvironmentName: Schema_String,
    computeEnvironmentArn: Schema_String,
    unmanagedvCpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ecsClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    type: optionalKey(optionalRestJsonMember(CEType)),
    state: optionalKey(optionalRestJsonMember(CEState)),
    status: optionalKey(optionalRestJsonMember(CEStatus)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    computeResources: optionalKey(optionalRestJsonMember(ComputeResource)),
    serviceRole: optionalKey(optionalRestJsonMember(Schema_String)),
    updatePolicy: optionalKey(optionalRestJsonMember(UpdatePolicy)),
    eksConfiguration: optionalKey(optionalRestJsonMember(EksConfiguration)),
    containerOrchestrationType: optionalKey(
      optionalRestJsonMember(OrchestrationType),
    ),
    uuid: optionalKey(optionalRestJsonMember(Schema_String)),
    context: optionalKey(optionalRestJsonMember(Schema_String)),
    ecsSettings: optionalKey(optionalRestJsonMember(EcsSettings)),
  }).annotate({ identifier: "ComputeEnvironmentDetail" }),
);

export type ComputeEnvironmentDetail = typeof ComputeEnvironmentDetail.Type;

export const UpdateComputeEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      computeEnvironment: Schema_String,
      state: optionalKey(optionalRestJsonMember(CEState)),
      unmanagedvCpus: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      computeResources: optionalKey(
        optionalRestJsonMember(ComputeResourceUpdate),
      ),
      serviceRole: optionalKey(optionalRestJsonMember(Schema_String)),
      updatePolicy: optionalKey(optionalRestJsonMember(UpdatePolicy)),
      context: optionalKey(optionalRestJsonMember(Schema_String)),
      ecsSettings: optionalKey(optionalRestJsonMember(EcsSettings)),
      eksConfiguration: optionalKey(
        optionalRestJsonMember(EksConfigurationUpdate),
      ),
    }),
);

export type UpdateComputeEnvironmentRequest =
  typeof UpdateComputeEnvironmentRequest.Type;

export const GetJobQueueSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      frontOfQueue: optionalKey(optionalRestJsonMember(FrontOfQueueDetail)),
      frontOfQuotaShares: optionalKey(
        optionalRestJsonMember(FrontOfQuotaSharesDetail),
      ),
      queueUtilization: optionalKey(
        optionalRestJsonMember(QueueSnapshotUtilizationDetail),
      ),
    }),
  );

export type GetJobQueueSnapshotResponseContent =
  typeof GetJobQueueSnapshotResponseContent.Type;

export const ContainerProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(optionalRestJsonMember(Schema_String)),
    vcpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memory: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    jobRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    executionRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    environment: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    mountPoints: optionalKey(optionalRestJsonMember(Schema_Array(MountPoint))),
    readonlyRootFilesystem: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ulimits: optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    linuxParameters: optionalKey(optionalRestJsonMember(LinuxParameters)),
    logConfiguration: optionalKey(optionalRestJsonMember(LogConfiguration)),
    secrets: optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    networkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    fargatePlatformConfiguration: optionalKey(
      optionalRestJsonMember(FargatePlatformConfiguration),
    ),
    enableExecuteCommand: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ephemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
    runtimePlatform: optionalKey(optionalRestJsonMember(RuntimePlatform)),
    repositoryCredentials: optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
  }).annotate({ identifier: "ContainerProperties" }),
);

export type ContainerProperties = typeof ContainerProperties.Type;

export const ContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(optionalRestJsonMember(Schema_String)),
    vcpus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memory: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    jobRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    executionRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    environment: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    mountPoints: optionalKey(optionalRestJsonMember(Schema_Array(MountPoint))),
    readonlyRootFilesystem: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ulimits: optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    exitCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
    containerInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    taskArn: optionalKey(optionalRestJsonMember(Schema_String)),
    logStreamName: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
    resourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    linuxParameters: optionalKey(optionalRestJsonMember(LinuxParameters)),
    logConfiguration: optionalKey(optionalRestJsonMember(LogConfiguration)),
    secrets: optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    networkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    fargatePlatformConfiguration: optionalKey(
      optionalRestJsonMember(FargatePlatformConfiguration),
    ),
    ephemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
    runtimePlatform: optionalKey(optionalRestJsonMember(RuntimePlatform)),
    repositoryCredentials: optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
    enableExecuteCommand: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ContainerDetail" }),
);

export type ContainerDetail = typeof ContainerDetail.Type;

export const EcsTaskProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containers: Schema_Array(TaskContainerProperties),
    ephemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
    executionRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    platformVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    ipcMode: optionalKey(optionalRestJsonMember(Schema_String)),
    taskRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    pidMode: optionalKey(optionalRestJsonMember(Schema_String)),
    networkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    runtimePlatform: optionalKey(optionalRestJsonMember(RuntimePlatform)),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    enableExecuteCommand: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    networkMode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsTaskProperties" }),
);

export type EcsTaskProperties = typeof EcsTaskProperties.Type;

export const EcsTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containers: optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerDetails)),
    ),
    containerInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    taskArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ephemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
    executionRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    platformVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    ipcMode: optionalKey(optionalRestJsonMember(Schema_String)),
    taskRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    pidMode: optionalKey(optionalRestJsonMember(Schema_String)),
    networkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    runtimePlatform: optionalKey(optionalRestJsonMember(RuntimePlatform)),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    enableExecuteCommand: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    networkMode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsTaskDetails" }),
);

export type EcsTaskDetails = typeof EcsTaskDetails.Type;

export const EksPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    podProperties: optionalKey(
      optionalRestJsonMember(EksPodPropertiesOverride),
    ),
  }).annotate({ identifier: "EksPropertiesOverride" }),
);

export type EksPropertiesOverride = typeof EksPropertiesOverride.Type;

export const EksPodProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceAccountName: optionalKey(optionalRestJsonMember(Schema_String)),
    hostNetwork: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dnsPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    imagePullSecrets: optionalKey(
      optionalRestJsonMember(Schema_Array(ImagePullSecret)),
    ),
    containers: optionalKey(optionalRestJsonMember(Schema_Array(EksContainer))),
    initContainers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainer)),
    ),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(EksVolume))),
    metadata: optionalKey(optionalRestJsonMember(EksMetadata)),
    shareProcessNamespace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    securityContext: optionalKey(optionalRestJsonMember(EksPodSecurityContext)),
  }).annotate({ identifier: "EksPodProperties" }),
);

export type EksPodProperties = typeof EksPodProperties.Type;

export const EksPodPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceAccountName: optionalKey(optionalRestJsonMember(Schema_String)),
    hostNetwork: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dnsPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    imagePullSecrets: optionalKey(
      optionalRestJsonMember(Schema_Array(ImagePullSecret)),
    ),
    containers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerDetail)),
    ),
    initContainers: optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerDetail)),
    ),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(EksVolume))),
    podName: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeName: optionalKey(optionalRestJsonMember(Schema_String)),
    metadata: optionalKey(optionalRestJsonMember(EksMetadata)),
    shareProcessNamespace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    securityContext: optionalKey(optionalRestJsonMember(EksPodSecurityContext)),
  }).annotate({ identifier: "EksPodPropertiesDetail" }),
);

export type EksPodPropertiesDetail = typeof EksPodPropertiesDetail.Type;

export const DescribeComputeEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      computeEnvironments: optionalKey(
        optionalRestJsonMember(Schema_Array(ComputeEnvironmentDetail)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeComputeEnvironmentsResponseContent =
  typeof DescribeComputeEnvironmentsResponseContent.Type;

export const EcsProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskProperties: Schema_Array(EcsTaskProperties),
  }).annotate({ identifier: "EcsProperties" }),
);

export type EcsProperties = typeof EcsProperties.Type;

export const EcsPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(EcsTaskDetails)),
    ),
  }).annotate({ identifier: "EcsPropertiesDetail" }),
);

export type EcsPropertiesDetail = typeof EcsPropertiesDetail.Type;

export const NodePropertyOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetNodes: Schema_String,
    containerOverrides: optionalKey(optionalRestJsonMember(ContainerOverrides)),
    ecsPropertiesOverride: optionalKey(
      optionalRestJsonMember(EcsPropertiesOverride),
    ),
    instanceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    eksPropertiesOverride: optionalKey(
      optionalRestJsonMember(EksPropertiesOverride),
    ),
    consumableResourcePropertiesOverride: optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "NodePropertyOverride" }),
);

export type NodePropertyOverride = typeof NodePropertyOverride.Type;

export const EksProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    podProperties: optionalKey(optionalRestJsonMember(EksPodProperties)),
  }).annotate({ identifier: "EksProperties" }),
);

export type EksProperties = typeof EksProperties.Type;

export const EksPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    podProperties: optionalKey(optionalRestJsonMember(EksPodPropertiesDetail)),
  }).annotate({ identifier: "EksPropertiesDetail" }),
);

export type EksPropertiesDetail = typeof EksPropertiesDetail.Type;

export const NodeOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    numNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodePropertyOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(NodePropertyOverride)),
    ),
  }).annotate({ identifier: "NodeOverrides" }),
);

export type NodeOverrides = typeof NodeOverrides.Type;

export const NodeRangeProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetNodes: Schema_String,
    container: optionalKey(optionalRestJsonMember(ContainerProperties)),
    instanceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ecsProperties: optionalKey(optionalRestJsonMember(EcsProperties)),
    eksProperties: optionalKey(optionalRestJsonMember(EksProperties)),
    consumableResourceProperties: optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "NodeRangeProperty" }),
);

export type NodeRangeProperty = typeof NodeRangeProperty.Type;

export const SubmitJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobName: Schema_String,
    jobQueue: Schema_String,
    shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    schedulingPriorityOverride: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    arrayProperties: optionalKey(optionalRestJsonMember(ArrayProperties)),
    dependsOn: optionalKey(optionalRestJsonMember(Schema_Array(JobDependency))),
    jobDefinition: Schema_String,
    parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
    containerOverrides: optionalKey(optionalRestJsonMember(ContainerOverrides)),
    nodeOverrides: optionalKey(optionalRestJsonMember(NodeOverrides)),
    retryStrategy: optionalKey(optionalRestJsonMember(RetryStrategy)),
    propagateTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeout: optionalKey(optionalRestJsonMember(JobTimeout)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    eksPropertiesOverride: optionalKey(
      optionalRestJsonMember(EksPropertiesOverride),
    ),
    ecsPropertiesOverride: optionalKey(
      optionalRestJsonMember(EcsPropertiesOverride),
    ),
    consumableResourcePropertiesOverride: optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }),
);

export type SubmitJobRequest = typeof SubmitJobRequest.Type;

export const NodeProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    numNodes: Schema_Number.check(Schema_isFinite()),
    mainNode: Schema_Number.check(Schema_isFinite()),
    nodeRangeProperties: Schema_Array(NodeRangeProperty),
  }).annotate({ identifier: "NodeProperties" }),
);

export type NodeProperties = typeof NodeProperties.Type;

export const RegisterJobDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobDefinitionName: Schema_String,
      type: JobDefinitionType,
      parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
      schedulingPriority: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      containerProperties: optionalKey(
        optionalRestJsonMember(ContainerProperties),
      ),
      nodeProperties: optionalKey(optionalRestJsonMember(NodeProperties)),
      retryStrategy: optionalKey(optionalRestJsonMember(RetryStrategy)),
      propagateTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeout: optionalKey(optionalRestJsonMember(JobTimeout)),
      tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
      platformCapabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(PlatformCapability)),
      ),
      eksProperties: optionalKey(optionalRestJsonMember(EksProperties)),
      ecsProperties: optionalKey(optionalRestJsonMember(EcsProperties)),
      consumableResourceProperties: optionalKey(
        optionalRestJsonMember(ConsumableResourceProperties),
      ),
    }),
);

export type RegisterJobDefinitionRequest =
  typeof RegisterJobDefinitionRequest.Type;

export const JobDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobDefinitionName: Schema_String,
    jobDefinitionArn: Schema_String,
    revision: Schema_Number.check(Schema_isFinite()),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_String,
    schedulingPriority: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
    retryStrategy: optionalKey(optionalRestJsonMember(RetryStrategy)),
    containerProperties: optionalKey(
      optionalRestJsonMember(ContainerProperties),
    ),
    timeout: optionalKey(optionalRestJsonMember(JobTimeout)),
    nodeProperties: optionalKey(optionalRestJsonMember(NodeProperties)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    propagateTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    platformCapabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(PlatformCapability)),
    ),
    ecsProperties: optionalKey(optionalRestJsonMember(EcsProperties)),
    eksProperties: optionalKey(optionalRestJsonMember(EksProperties)),
    containerOrchestrationType: optionalKey(
      optionalRestJsonMember(OrchestrationType),
    ),
    consumableResourceProperties: optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "JobDefinition" }),
);

export type JobDefinition = typeof JobDefinition.Type;

export const JobDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: optionalKey(optionalRestJsonMember(Schema_String)),
    jobName: Schema_String,
    jobId: Schema_String,
    jobQueue: Schema_String,
    status: JobStatus,
    shareIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    schedulingPriority: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    attempts: optionalKey(optionalRestJsonMember(Schema_Array(AttemptDetail))),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    retryStrategy: optionalKey(optionalRestJsonMember(RetryStrategy)),
    startedAt: Schema_Number.check(Schema_isFinite()),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    dependsOn: optionalKey(optionalRestJsonMember(Schema_Array(JobDependency))),
    jobDefinition: Schema_String,
    parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
    container: optionalKey(optionalRestJsonMember(ContainerDetail)),
    nodeDetails: optionalKey(optionalRestJsonMember(NodeDetails)),
    nodeProperties: optionalKey(optionalRestJsonMember(NodeProperties)),
    arrayProperties: optionalKey(optionalRestJsonMember(ArrayPropertiesDetail)),
    timeout: optionalKey(optionalRestJsonMember(JobTimeout)),
    tags: optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    propagateTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    platformCapabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(PlatformCapability)),
    ),
    eksProperties: optionalKey(optionalRestJsonMember(EksPropertiesDetail)),
    eksAttempts: optionalKey(
      optionalRestJsonMember(Schema_Array(EksAttemptDetail)),
    ),
    ecsProperties: optionalKey(optionalRestJsonMember(EcsPropertiesDetail)),
    isCancelled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isTerminated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    consumableResourceProperties: optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "JobDetail" }),
);

export type JobDetail = typeof JobDetail.Type;

export const DescribeJobDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobDefinitions: optionalKey(
        optionalRestJsonMember(Schema_Array(JobDefinition)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeJobDefinitionsResponseContent =
  typeof DescribeJobDefinitionsResponseContent.Type;

export const DescribeJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobs: optionalKey(optionalRestJsonMember(Schema_Array(JobDetail))),
    }),
);

export type DescribeJobsResponseContent =
  typeof DescribeJobsResponseContent.Type;
