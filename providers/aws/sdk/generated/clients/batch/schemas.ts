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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
    reason: Schema_String,
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const ClientException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ClientException = typeof ClientException.Type;

export const ServerException = ClientException;

export type ServerException = typeof ServerException.Type;

export const CancelJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_Array(Schema_String),
    reason: Schema_String,
  }),
);

export type CancelJobsRequest = typeof CancelJobsRequest.Type;

export const CreateComputeEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computeEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      computeEnvironmentArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateComputeEnvironmentResponseContent =
  typeof CreateComputeEnvironmentResponseContent.Type;

export const CreateConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consumableResourceName: Schema_String,
      consumableResourceArn: Schema_String,
    }),
  );

export type CreateConsumableResourceResponseContent =
  typeof CreateConsumableResourceResponseContent.Type;

export const CreateJobQueueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobQueueName: Schema_String,
      jobQueueArn: Schema_String,
    }),
);

export type CreateJobQueueResponseContent =
  typeof CreateJobQueueResponseContent.Type;

export const CreateQuotaShareResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaShareArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateQuotaShareResponseContent =
  typeof CreateQuotaShareResponseContent.Type;

export const CreateSchedulingPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String,
      arn: Schema_String,
    }),
  );

export type CreateSchedulingPolicyResponseContent =
  typeof CreateSchedulingPolicyResponseContent.Type;

export const CreateServiceEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceEnvironmentName: Schema_String,
      serviceEnvironmentArn: Schema_String,
    }),
  );

export type CreateServiceEnvironmentResponseContent =
  typeof CreateServiceEnvironmentResponseContent.Type;

export const DeleteComputeEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeEnvironment: Schema_String,
    }),
);

export type DeleteComputeEnvironmentRequest =
  typeof DeleteComputeEnvironmentRequest.Type;

export const DeleteConsumableResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumableResource: Schema_String,
    }),
);

export type DeleteConsumableResourceRequest =
  typeof DeleteConsumableResourceRequest.Type;

export const DeleteJobQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueue: Schema_String,
  }),
);

export type DeleteJobQueueRequest = typeof DeleteJobQueueRequest.Type;

export const DeleteQuotaShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quotaShareArn: Schema_String,
  }),
);

export type DeleteQuotaShareRequest = typeof DeleteQuotaShareRequest.Type;

export const DeleteSchedulingPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String,
    }),
);

export type DeleteSchedulingPolicyRequest =
  typeof DeleteSchedulingPolicyRequest.Type;

export const DeleteServiceEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceEnvironment: Schema_String,
    }),
);

export type DeleteServiceEnvironmentRequest =
  typeof DeleteServiceEnvironmentRequest.Type;

export const DeregisterJobDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobDefinition: Schema_String,
    }),
);

export type DeregisterJobDefinitionRequest =
  typeof DeregisterJobDefinitionRequest.Type;

export const DescribeComputeEnvironmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computeEnvironments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      jobDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      jobDefinitionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeJobDefinitionsRequest =
  typeof DescribeJobDefinitionsRequest.Type;

export const DescribeJobQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeJobQueuesRequest = typeof DescribeJobQueuesRequest.Type;

export const DescribeJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_Array(Schema_String),
  }),
);

export type DescribeJobsRequest = typeof DescribeJobsRequest.Type;

export const DescribeQuotaShareRequest = DeleteQuotaShareRequest;

export type DescribeQuotaShareRequest = typeof DescribeQuotaShareRequest.Type;

export const DescribeSchedulingPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arns: Schema_Array(Schema_String),
    }),
  );

export type DescribeSchedulingPoliciesRequest =
  typeof DescribeSchedulingPoliciesRequest.Type;

export const DescribeServiceEnvironmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceEnvironments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeServiceEnvironmentsRequest =
  typeof DescribeServiceEnvironmentsRequest.Type;

export const DescribeServiceJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
  }),
);

export type DescribeServiceJobRequest = typeof DescribeServiceJobRequest.Type;

export const GetJobQueueSnapshotRequest = DeleteJobQueueRequest;

export type GetJobQueueSnapshotRequest = typeof GetJobQueueSnapshotRequest.Type;

export const ListQuotaSharesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueue: Schema_String,
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListQuotaSharesRequest = typeof ListQuotaSharesRequest.Type;

export const ListSchedulingPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSchedulingPoliciesRequest =
  typeof ListSchedulingPoliciesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterJobDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobDefinitionName: Schema_String,
      jobDefinitionArn: Schema_String,
      revision: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type RegisterJobDefinitionResponseContent =
  typeof RegisterJobDefinitionResponseContent.Type;

export const SubmitJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateComputeEnvironmentResponseContent =
  CreateComputeEnvironmentResponseContent;

export type UpdateComputeEnvironmentResponseContent =
  typeof UpdateComputeEnvironmentResponseContent.Type;

export const UpdateConsumableResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumableResource: Schema_String,
      operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
);

export type UpdateConsumableResourceRequest =
  typeof UpdateConsumableResourceRequest.Type;

export const UpdateConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consumableResourceName: Schema_String,
      consumableResourceArn: Schema_String,
      totalQuantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type UpdateConsumableResourceResponseContent =
  typeof UpdateConsumableResourceResponseContent.Type;

export const UpdateJobQueueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobQueueName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobQueueArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    jobId: Schema_String,
    schedulingPriority: Schema_Number.check(Schema_isFinite()),
  }),
);

export type UpdateServiceJobRequest = typeof UpdateServiceJobRequest.Type;

export const UpdateServiceJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateServiceJobResponseContent =
  typeof UpdateServiceJobResponseContent.Type;

export const CancelJobsErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
  Schema_Struct({
    order: Schema_Number.check(Schema_isFinite()),
    computeEnvironment: Schema_String,
  }).annotate({ identifier: "ComputeEnvironmentOrder" }),
);

export type ComputeEnvironmentOrder = typeof ComputeEnvironmentOrder.Type;

export const ServiceEnvironmentOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    maxCapacity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CapacityLimit" }),
);

export type CapacityLimit = typeof CapacityLimit.Type;

export const QuotaShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotaShareStatus" }),
);

export type QuotaShareStatus = typeof QuotaShareStatus.Type;

export const ServiceJobCapacityUsageDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: Schema_optionalKey(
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
    Schema_Struct({
      preemptionRetriesBeforeTermination: Schema_optionalKey(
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
  Schema_Struct({
    attemptDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServiceJobTimeout" }),
);

export type ServiceJobTimeout = typeof ServiceJobTimeout.Type;

export const KeyValuesPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "KeyValuesPair" }),
);

export type KeyValuesPair = typeof KeyValuesPair.Type;

export const ConsumableResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consumableResourceArn: Schema_String,
    consumableResourceName: Schema_String,
    totalQuantity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inUseQuantity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConsumableResourceSummary" }),
);

export type ConsumableResourceSummary = typeof ConsumableResourceSummary.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const SchedulingPolicyListingDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParametersMap = typeof ParametersMap.Type;

export const JobTimeout = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attemptDurationSeconds: Schema_optionalKey(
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
  Schema_Struct({
    size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArrayProperties" }),
);

export type ArrayProperties = typeof ArrayProperties.Type;

export const TerminateJobsErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    job: Schema_String,
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "TerminateJobsErrorDetail" }),
);

export type TerminateJobsErrorDetail = typeof TerminateJobsErrorDetail.Type;

export const TerminateServiceJobsErrorDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      job: Schema_String,
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "TerminateServiceJobsErrorDetail" }),
);

export type TerminateServiceJobsErrorDetail =
  typeof TerminateServiceJobsErrorDetail.Type;

export const UpdatePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    terminateJobsOnUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    jobExecutionTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(7200).annotate({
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
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const Ec2Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    imageIdOverride: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    batchImageStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imageKubernetesVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Ec2Configuration" }),
);

export type Ec2Configuration = typeof Ec2Configuration.Type;

export const ComputeScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minScaleDownDelayMinutes: Schema_optionalKey(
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
  Schema_Struct({
    shareIdentifier: Schema_String,
    weightFactor: Schema_optionalKey(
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
  Schema_Struct({
    nodeIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isMainNode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "NodeDetails" }),
);

export type NodeDetails = typeof NodeDetails.Type;

export const ServiceEnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEnvironmentStatus" }),
);

export type ServiceEnvironmentStatus = typeof ServiceEnvironmentStatus.Type;

export const FrontOfQueueJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    earliestTimeAtPosition: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrontOfQueueJobSummary" }),
);

export type FrontOfQueueJobSummary = typeof FrontOfQueueJobSummary.Type;

export const QueueSnapshotCapacityUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QueueSnapshotCapacityUsage" }),
);

export type QueueSnapshotCapacityUsage = typeof QueueSnapshotCapacityUsage.Type;

export const JobCapacityUsageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobCapacityUsageSummary" }),
);

export type JobCapacityUsageSummary = typeof JobCapacityUsageSummary.Type;

export const ContainerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exitCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ContainerSummary" }),
);

export type ContainerSummary = typeof ContainerSummary.Type;

export const NodePropertiesSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isMainNode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    numNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NodePropertiesSummary" }),
);

export type NodePropertiesSummary = typeof NodePropertiesSummary.Type;

export const ServiceJobCapacityUsageSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quantity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ServiceJobCapacityUsageSummary" }),
);

export type ServiceJobCapacityUsageSummary =
  typeof ServiceJobCapacityUsageSummary.Type;

export const KeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = typeof KeyValuePair.Type;

export const MountPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    readOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sourceVolume: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MountPoint" }),
);

export type MountPoint = typeof MountPoint.Type;

export const Ulimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hardLimit: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    softLimit: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Ulimit" }),
);

export type Ulimit = typeof Ulimit.Type;

export const Secret = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    valueFrom: Schema_String,
  }).annotate({ identifier: "Secret" }),
);

export type Secret = typeof Secret.Type;

export const FargatePlatformConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      platformVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "FargatePlatformConfiguration" }),
);

export type FargatePlatformConfiguration =
  typeof FargatePlatformConfiguration.Type;

export const EphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sizeInGiB: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "EphemeralStorage" }),
);

export type EphemeralStorage = typeof EphemeralStorage.Type;

export const RuntimePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operatingSystemFamily: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    cpuArchitecture: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RuntimePlatform" }),
);

export type RuntimePlatform = typeof RuntimePlatform.Type;

export const RepositoryCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    credentialsParameter: Schema_String,
  }).annotate({ identifier: "RepositoryCredentials" }),
);

export type RepositoryCredentials = typeof RepositoryCredentials.Type;

export const ConsumableResourceRequirement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumableResource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      quantity: Schema_optionalKey(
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
  Schema_Struct({
    scaleInAfter: Schema_optionalKey(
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
  Schema_Struct({
    attachmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ipv6Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpv4Address: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const ArrayJobStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ArrayJobStatusSummary",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ArrayJobStatusSummary = typeof ArrayJobStatusSummary.Type;

export const EksAttemptContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    containerID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    exitCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      earliestTimeAtPosition: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "FrontOfQuotaShareJobSummary" }),
);

export type FrontOfQuotaShareJobSummary =
  typeof FrontOfQuotaShareJobSummary.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourcePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Host" }),
);

export type Host = typeof Host.Type;

export const S3FilesVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemArn: Schema_String,
    rootDirectory: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    transitEncryptionPort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    accessPointArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3FilesVolumeConfiguration" }),
);

export type S3FilesVolumeConfiguration = typeof S3FilesVolumeConfiguration.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Tmpfs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerPath: Schema_String,
    size: Schema_Number.check(Schema_isFinite()),
    mountOptions: Schema_optionalKey(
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
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    name: Schema_String,
  }).annotate({ identifier: "ImagePullSecret" }),
);

export type ImagePullSecret = typeof ImagePullSecret.Type;

export const ManagedInstancesNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subnets: Schema_Array(Schema_String),
      securityGroups: Schema_Array(Schema_String),
    }).annotate({ identifier: "ManagedInstancesNetworkConfiguration" }),
  );

export type ManagedInstancesNetworkConfiguration =
  typeof ManagedInstancesNetworkConfiguration.Type;

export const InstanceRequirementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      allowedInstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InstanceRequirementsRequest" }),
);

export type InstanceRequirementsRequest =
  typeof InstanceRequirementsRequest.Type;

export const ManagedInstancesStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageSizeGiB: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ManagedInstancesStorageConfiguration" }),
  );

export type ManagedInstancesStorageConfiguration =
  typeof ManagedInstancesStorageConfiguration.Type;

export const CapacityReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservationGroupArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    reservationPreference: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "CapacityReservationRequest" }),
);

export type CapacityReservationRequest = typeof CapacityReservationRequest.Type;

export const ManagedInstancesLocalStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      useLocalStorage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ManagedInstancesLocalStorageConfiguration" }),
  );

export type ManagedInstancesLocalStorageConfiguration =
  typeof ManagedInstancesLocalStorageConfiguration.Type;

export const FairshareCapacityUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "FairshareCapacityUsage" }),
);

export type FairshareCapacityUsage = typeof FairshareCapacityUsage.Type;

export const QuotaShareCapacityUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityUnit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quantity: Schema_optionalKey(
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
    Schema_Struct({
      name: Schema_String,
      value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EksContainerEnvironmentVariable" }),
);

export type EksContainerEnvironmentVariable =
  typeof EksContainerEnvironmentVariable.Type;

export const EksContainerVolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mountPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    readOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EksContainerVolumeMount" }),
);

export type EksContainerVolumeMount = typeof EksContainerVolumeMount.Type;

export const EksContainerSecurityContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      runAsUser: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      runAsGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      allowPrivilegeEscalation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      readOnlyRootFilesystem: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      runAsNonRoot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "EksContainerSecurityContext" }),
);

export type EksContainerSecurityContext =
  typeof EksContainerSecurityContext.Type;

export const EksHostPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksHostPath" }),
);

export type EksHostPath = typeof EksHostPath.Type;

export const EksEmptyDir = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    medium: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sizeLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "EksEmptyDir" }),
);

export type EksEmptyDir = typeof EksEmptyDir.Type;

export const EksSecret = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretName: Schema_String,
    optional: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EksSecret" }),
);

export type EksSecret = typeof EksSecret.Type;

export const EksPersistentVolumeClaim = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    claimName: Schema_String,
    readOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EksPersistentVolumeClaim" }),
);

export type EksPersistentVolumeClaim = typeof EksPersistentVolumeClaim.Type;

export const EksLabelsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EksLabelsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksLabelsMap = typeof EksLabelsMap.Type;

export const EksAnnotationsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EksAnnotationsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksAnnotationsMap = typeof EksAnnotationsMap.Type;

export const TaskContainerDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    condition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EksLimits",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksLimits = typeof EksLimits.Type;

export const EksRequests = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EksRequests",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EksRequests = typeof EksRequests.Type;

export const FirelensConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FirelensConfigurationType" }),
);

export type FirelensConfigurationType = typeof FirelensConfigurationType.Type;

export const FirelensConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "FirelensConfigurationOptionsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FirelensConfigurationOptionsMap =
  typeof FirelensConfigurationOptionsMap.Type;

export const CancelJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    successful: Schema_Array(Schema_String),
    errors: Schema_Array(CancelJobsErrorDetail),
  }),
);

export type CancelJobsResponseContent = typeof CancelJobsResponseContent.Type;

export const CreateConsumableResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumableResourceName: Schema_String,
      totalQuantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
);

export type CreateConsumableResourceRequest =
  typeof CreateConsumableResourceRequest.Type;

export const DescribeConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consumableResourceName: Schema_String,
      consumableResourceArn: Schema_String,
      totalQuantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      inUseQuantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      availableQuantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
  );

export type DescribeConsumableResourceResponseContent =
  typeof DescribeConsumableResourceResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagrisTagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateServiceEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceEnvironmentName: Schema_String,
      serviceEnvironmentType: ServiceEnvironmentType,
      state: Schema_optionalKey(
        optionalRestJsonMember(ServiceEnvironmentState),
      ),
      capacityLimits: Schema_Array(CapacityLimit),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
);

export type CreateServiceEnvironmentRequest =
  typeof CreateServiceEnvironmentRequest.Type;

export const UpdateServiceEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceEnvironment: Schema_String,
      state: Schema_optionalKey(
        optionalRestJsonMember(ServiceEnvironmentState),
      ),
      capacityLimits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CapacityLimit)),
      ),
    }),
);

export type UpdateServiceEnvironmentRequest =
  typeof UpdateServiceEnvironmentRequest.Type;

export const ListConsumableResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(KeyValuesPair)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListConsumableResourcesRequest =
  typeof ListConsumableResourcesRequest.Type;

export const ListJobsByConsumableResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consumableResource: Schema_String,
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(KeyValuesPair)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJobsByConsumableResourceRequest =
  typeof ListJobsByConsumableResourceRequest.Type;

export const ListServiceJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobStatus: Schema_optionalKey(optionalRestJsonMember(ServiceJobStatus)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuesPair)),
    ),
  }),
);

export type ListServiceJobsRequest = typeof ListServiceJobsRequest.Type;

export const ListConsumableResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consumableResources: Schema_Array(ConsumableResourceSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConsumableResourcesResponseContent =
  typeof ListConsumableResourcesResponseContent.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arrayJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    multiNodeJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuesPair)),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListSchedulingPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      schedulingPolicies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SchedulingPolicyListingDetail)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSchedulingPoliciesResponseContent =
  typeof ListSchedulingPoliciesResponseContent.Type;

export const TerminateJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      successful: Schema_Array(Schema_String),
      errors: Schema_Array(TerminateJobsErrorDetail),
    }),
);

export type TerminateJobsResponseContent =
  typeof TerminateJobsResponseContent.Type;

export const TerminateServiceJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successful: Schema_Array(Schema_String),
      errors: Schema_Array(TerminateServiceJobsErrorDetail),
    }),
  );

export type TerminateServiceJobsResponseContent =
  typeof TerminateServiceJobsResponseContent.Type;

export const EcsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerInsights: Schema_optionalKey(
      optionalRestJsonMember(ContainerInsights),
    ),
  }).annotate({ identifier: "EcsSettings" }),
);

export type EcsSettings = typeof EcsSettings.Type;

export const JobStateTimeLimitAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reason: Schema_String,
    state: JobStateTimeLimitActionsState,
    maxTimeSeconds: Schema_Number.check(Schema_isFinite()),
    action: JobStateTimeLimitActionsAction,
  }).annotate({ identifier: "JobStateTimeLimitAction" }),
);

export type JobStateTimeLimitAction = typeof JobStateTimeLimitAction.Type;

export const QuotaShareResourceSharingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      strategy: QuotaShareResourceSharingStrategy,
      borrowLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "QuotaShareResourceSharingConfiguration" }),
  );

export type QuotaShareResourceSharingConfiguration =
  typeof QuotaShareResourceSharingConfiguration.Type;

export const QuotaSharePreemptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      inSharePreemption: QuotaShareInSharePreemptionState,
    }).annotate({ identifier: "QuotaSharePreemptionConfiguration" }),
  );

export type QuotaSharePreemptionConfiguration =
  typeof QuotaSharePreemptionConfiguration.Type;

export const QuotaSharePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idleResourceAssignmentStrategy: QuotaShareIdleResourceAssignmentStrategy,
  }).annotate({ identifier: "QuotaSharePolicy" }),
);

export type QuotaSharePolicy = typeof QuotaSharePolicy.Type;

export const FairsharePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shareDecaySeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    computeReservation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shareDistribution: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ShareAttributes)),
    ),
  }).annotate({ identifier: "FairsharePolicy" }),
);

export type FairsharePolicy = typeof FairsharePolicy.Type;

export const ServiceEnvironmentDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceEnvironmentName: Schema_String,
    serviceEnvironmentArn: Schema_String,
    serviceEnvironmentType: ServiceEnvironmentType,
    state: Schema_optionalKey(optionalRestJsonMember(ServiceEnvironmentState)),
    status: Schema_optionalKey(
      optionalRestJsonMember(ServiceEnvironmentStatus),
    ),
    capacityLimits: Schema_Array(CapacityLimit),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "ServiceEnvironmentDetail" }),
);

export type ServiceEnvironmentDetail = typeof ServiceEnvironmentDetail.Type;

export const FrontOfQueueDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FrontOfQueueJobSummary)),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrontOfQueueDetail" }),
);

export type FrontOfQueueDetail = typeof FrontOfQueueDetail.Type;

export const ConsumableResourceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumableResourceList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConsumableResourceRequirement)),
      ),
    }).annotate({ identifier: "ConsumableResourceProperties" }),
);

export type ConsumableResourceProperties =
  typeof ConsumableResourceProperties.Type;

export const JobDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(ArrayJobDependency)),
  }).annotate({ identifier: "JobDependency" }),
);

export type JobDependency = typeof JobDependency.Type;

export const LaunchTemplateSpecificationOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      launchTemplateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      targetInstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      userdataType: Schema_optionalKey(optionalRestJsonMember(UserdataType)),
    }).annotate({ identifier: "LaunchTemplateSpecificationOverride" }),
  );

export type LaunchTemplateSpecificationOverride =
  typeof LaunchTemplateSpecificationOverride.Type;

export const EksAccessEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    desiredState: EksAccessEntryDesiredState,
    status: Schema_optionalKey(optionalRestJsonMember(EksAccessEntryStatus)),
  }).annotate({ identifier: "EksAccessEntry" }),
);

export type EksAccessEntry = typeof EksAccessEntry.Type;

export const AttemptContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    exitCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logStreamName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
  }).annotate({ identifier: "AttemptContainerDetail" }),
);

export type AttemptContainerDetail = typeof AttemptContainerDetail.Type;

export const AttemptTaskContainerDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exitCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      logStreamName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      networkInterfaces: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkInterface)),
      ),
    }).annotate({ identifier: "AttemptTaskContainerDetails" }),
);

export type AttemptTaskContainerDetails =
  typeof AttemptTaskContainerDetails.Type;

export const ArrayPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusSummary: Schema_optionalKey(
      optionalRestJsonMember(ArrayJobStatusSummary),
    ),
    statusSummaryLastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    index: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArrayPropertiesDetail" }),
);

export type ArrayPropertiesDetail = typeof ArrayPropertiesDetail.Type;

export const ArrayPropertiesSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    index: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusSummary: Schema_optionalKey(
      optionalRestJsonMember(ArrayJobStatusSummary),
    ),
    statusSummaryLastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArrayPropertiesSummary" }),
);

export type ArrayPropertiesSummary = typeof ArrayPropertiesSummary.Type;

export const EksAttemptDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksAttemptContainerDetail)),
    ),
    initContainers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksAttemptContainerDetail)),
    ),
    eksClusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    podName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    podNamespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nodeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksAttemptDetail" }),
);

export type EksAttemptDetail = typeof EksAttemptDetail.Type;

export const ServiceResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ServiceResourceIdName,
    value: Schema_String,
  }).annotate({ identifier: "ServiceResourceId" }),
);

export type ServiceResourceId = typeof ServiceResourceId.Type;

export const ServiceJobEvaluateOnExit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(ServiceJobRetryAction)),
    onStatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceJobEvaluateOnExit" }),
);

export type ServiceJobEvaluateOnExit = typeof ServiceJobEvaluateOnExit.Type;

export const FrontOfQuotaSharesJobSummaryMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(FrontOfQuotaShareJobSummary),
    ).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "FrontOfQuotaSharesJobSummaryMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FrontOfQuotaSharesJobSummaryMap =
  typeof FrontOfQuotaSharesJobSummaryMap.Type;

export const ResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String,
    type: ResourceType,
  }).annotate({ identifier: "ResourceRequirement" }),
);

export type ResourceRequirement = typeof ResourceRequirement.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logDriver: LogDriver,
    options: Schema_optionalKey(
      optionalRestJsonMember(LogConfigurationOptionsMap),
    ),
    secretOptions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Secret)),
    ),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assignPublicIp: Schema_optionalKey(optionalRestJsonMember(AssignPublicIp)),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const EvaluateOnExit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    onStatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    onReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    onExitCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    action: RetryAction,
  }).annotate({ identifier: "EvaluateOnExit" }),
);

export type EvaluateOnExit = typeof EvaluateOnExit.Type;

export const InstanceLaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceProfileArn: Schema_String,
    networkConfiguration: ManagedInstancesNetworkConfiguration,
    instanceRequirements: Schema_optionalKey(
      optionalRestJsonMember(InstanceRequirementsRequest),
    ),
    capacityOptionType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    storageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ManagedInstancesStorageConfiguration),
    ),
    monitoring: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fipsEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    capacityReservations: Schema_optionalKey(
      optionalRestJsonMember(CapacityReservationRequest),
    ),
    instanceMetadataTagsPropagation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    localStorageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ManagedInstancesLocalStorageConfiguration),
    ),
  }).annotate({ identifier: "InstanceLaunchTemplate" }),
);

export type InstanceLaunchTemplate = typeof InstanceLaunchTemplate.Type;

export const InstanceLaunchTemplateUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ec2InstanceProfileArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      networkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedInstancesNetworkConfiguration),
      ),
      instanceRequirements: Schema_optionalKey(
        optionalRestJsonMember(InstanceRequirementsRequest),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedInstancesStorageConfiguration),
      ),
      monitoring: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      capacityReservations: Schema_optionalKey(
        optionalRestJsonMember(CapacityReservationRequest),
      ),
      instanceMetadataTagsPropagation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      localStorageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedInstancesLocalStorageConfiguration),
      ),
    }).annotate({ identifier: "InstanceLaunchTemplateUpdate" }),
);

export type InstanceLaunchTemplateUpdate =
  typeof InstanceLaunchTemplateUpdate.Type;

export const FairshareCapacityUtilization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      shareIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      capacityUsage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FairshareCapacityUsage)),
      ),
    }).annotate({ identifier: "FairshareCapacityUtilization" }),
);

export type FairshareCapacityUtilization =
  typeof FairshareCapacityUtilization.Type;

export const QuotaShareCapacityUtilization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      capacityUsage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareCapacityUsage)),
      ),
    }).annotate({ identifier: "QuotaShareCapacityUtilization" }),
);

export type QuotaShareCapacityUtilization =
  typeof QuotaShareCapacityUtilization.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostPath: Schema_String,
    containerPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    permissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DeviceCgroupPermission)),
    ),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const EksVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    hostPath: Schema_optionalKey(optionalRestJsonMember(EksHostPath)),
    emptyDir: Schema_optionalKey(optionalRestJsonMember(EksEmptyDir)),
    secret: Schema_optionalKey(optionalRestJsonMember(EksSecret)),
    persistentVolumeClaim: Schema_optionalKey(
      optionalRestJsonMember(EksPersistentVolumeClaim),
    ),
  }).annotate({ identifier: "EksVolume" }),
);

export type EksVolume = typeof EksVolume.Type;

export const EksMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    labels: Schema_optionalKey(optionalRestJsonMember(EksLabelsMap)),
    annotations: Schema_optionalKey(optionalRestJsonMember(EksAnnotationsMap)),
    namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EksMetadata" }),
);

export type EksMetadata = typeof EksMetadata.Type;

export const EFSAuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    iam: Schema_optionalKey(optionalRestJsonMember(EFSAuthorizationConfigIAM)),
  }).annotate({ identifier: "EFSAuthorizationConfig" }),
);

export type EFSAuthorizationConfig = typeof EFSAuthorizationConfig.Type;

export const EksContainerResourceRequirements =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      limits: Schema_optionalKey(optionalRestJsonMember(EksLimits)),
      requests: Schema_optionalKey(optionalRestJsonMember(EksRequests)),
    }).annotate({ identifier: "EksContainerResourceRequirements" }),
  );

export type EksContainerResourceRequirements =
  typeof EksContainerResourceRequirements.Type;

export const FirelensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: FirelensConfigurationType,
    options: Schema_optionalKey(
      optionalRestJsonMember(FirelensConfigurationOptionsMap),
    ),
  }).annotate({ identifier: "FirelensConfiguration" }),
);

export type FirelensConfiguration = typeof FirelensConfiguration.Type;

export const CreateJobQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueueName: Schema_String,
    state: Schema_optionalKey(optionalRestJsonMember(JQState)),
    schedulingPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    priority: Schema_Number.check(Schema_isFinite()),
    computeEnvironmentOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComputeEnvironmentOrder)),
    ),
    serviceEnvironmentOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEnvironmentOrder)),
    ),
    jobQueueType: Schema_optionalKey(optionalRestJsonMember(JobQueueType)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    jobStateTimeLimitActions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobStateTimeLimitAction)),
    ),
  }),
);

export type CreateJobQueueRequest = typeof CreateJobQueueRequest.Type;

export const UpdateJobQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueue: Schema_String,
    state: Schema_optionalKey(optionalRestJsonMember(JQState)),
    schedulingPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    computeEnvironmentOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComputeEnvironmentOrder)),
    ),
    serviceEnvironmentOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEnvironmentOrder)),
    ),
    jobStateTimeLimitActions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobStateTimeLimitAction)),
    ),
  }),
);

export type UpdateJobQueueRequest = typeof UpdateJobQueueRequest.Type;

export const JobQueueDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobQueueName: Schema_String,
    jobQueueArn: Schema_String,
    state: JQState,
    schedulingPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JQStatus)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    priority: Schema_Number.check(Schema_isFinite()),
    computeEnvironmentOrder: Schema_Array(ComputeEnvironmentOrder),
    serviceEnvironmentOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEnvironmentOrder)),
    ),
    jobQueueType: Schema_optionalKey(optionalRestJsonMember(JobQueueType)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    jobStateTimeLimitActions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobStateTimeLimitAction)),
    ),
  }).annotate({ identifier: "JobQueueDetail" }),
);

export type JobQueueDetail = typeof JobQueueDetail.Type;

export const CreateQuotaShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quotaShareName: Schema_String,
    jobQueue: Schema_String,
    capacityLimits: Schema_Array(QuotaShareCapacityLimit),
    resourceSharingConfiguration: QuotaShareResourceSharingConfiguration,
    preemptionConfiguration: QuotaSharePreemptionConfiguration,
    state: Schema_optionalKey(optionalRestJsonMember(QuotaShareState)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }),
);

export type CreateQuotaShareRequest = typeof CreateQuotaShareRequest.Type;

export const DescribeQuotaShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaShareArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobQueueArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      capacityLimits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareCapacityLimit)),
      ),
      resourceSharingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QuotaShareResourceSharingConfiguration),
      ),
      preemptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QuotaSharePreemptionConfiguration),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(QuotaShareState)),
      status: Schema_optionalKey(optionalRestJsonMember(QuotaShareStatus)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
  );

export type DescribeQuotaShareResponseContent =
  typeof DescribeQuotaShareResponseContent.Type;

export const UpdateQuotaShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quotaShareArn: Schema_String,
    capacityLimits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(QuotaShareCapacityLimit)),
    ),
    resourceSharingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QuotaShareResourceSharingConfiguration),
    ),
    preemptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QuotaSharePreemptionConfiguration),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(QuotaShareState)),
  }),
);

export type UpdateQuotaShareRequest = typeof UpdateQuotaShareRequest.Type;

export const QuotaShareDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaShareArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobQueueArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    capacityLimits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(QuotaShareCapacityLimit)),
    ),
    resourceSharingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QuotaShareResourceSharingConfiguration),
    ),
    preemptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QuotaSharePreemptionConfiguration),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(QuotaShareState)),
    status: Schema_optionalKey(optionalRestJsonMember(QuotaShareStatus)),
  }).annotate({ identifier: "QuotaShareDetail" }),
);

export type QuotaShareDetail = typeof QuotaShareDetail.Type;

export const CreateSchedulingPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      quotaSharePolicy: Schema_optionalKey(
        optionalRestJsonMember(QuotaSharePolicy),
      ),
      fairsharePolicy: Schema_optionalKey(
        optionalRestJsonMember(FairsharePolicy),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    }),
);

export type CreateSchedulingPolicyRequest =
  typeof CreateSchedulingPolicyRequest.Type;

export const UpdateSchedulingPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String,
      quotaSharePolicy: Schema_optionalKey(
        optionalRestJsonMember(QuotaSharePolicy),
      ),
      fairsharePolicy: Schema_optionalKey(
        optionalRestJsonMember(FairsharePolicy),
      ),
    }),
);

export type UpdateSchedulingPolicyRequest =
  typeof UpdateSchedulingPolicyRequest.Type;

export const SchedulingPolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    arn: Schema_String,
    quotaSharePolicy: Schema_optionalKey(
      optionalRestJsonMember(QuotaSharePolicy),
    ),
    fairsharePolicy: Schema_optionalKey(
      optionalRestJsonMember(FairsharePolicy),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "SchedulingPolicyDetail" }),
);

export type SchedulingPolicyDetail = typeof SchedulingPolicyDetail.Type;

export const DescribeServiceEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceEnvironments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceEnvironmentDetail)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeServiceEnvironmentsResponseContent =
  typeof DescribeServiceEnvironmentsResponseContent.Type;

export const ListJobsByConsumableResourceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_String,
      jobQueueArn: Schema_String,
      jobName: Schema_String,
      jobDefinitionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      shareIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      jobStatus: Schema_String,
      quantity: Schema_Number.check(Schema_isFinite()),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startedAt: Schema_optionalKey(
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
    Schema_Struct({
      launchTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      launchTemplateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      overrides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LaunchTemplateSpecificationOverride),
        ),
      ),
      userdataType: Schema_optionalKey(optionalRestJsonMember(UserdataType)),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const EksConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eksClusterArn: Schema_String,
    kubernetesNamespace: Schema_String,
    accessEntry: Schema_optionalKey(optionalRestJsonMember(EksAccessEntry)),
  }).annotate({ identifier: "EksConfiguration" }),
);

export type EksConfiguration = typeof EksConfiguration.Type;

export const EksConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessEntry: Schema_optionalKey(optionalRestJsonMember(EksAccessEntry)),
  }).annotate({ identifier: "EksConfigurationUpdate" }),
);

export type EksConfigurationUpdate = typeof EksConfigurationUpdate.Type;

export const AttemptEcsTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttemptTaskContainerDetails)),
    ),
  }).annotate({ identifier: "AttemptEcsTaskDetails" }),
);

export type AttemptEcsTaskDetails = typeof AttemptEcsTaskDetails.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_String,
    jobName: Schema_String,
    capacityUsage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobCapacityUsageSummary)),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scheduledAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shareIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    container: Schema_optionalKey(optionalRestJsonMember(ContainerSummary)),
    arrayProperties: Schema_optionalKey(
      optionalRestJsonMember(ArrayPropertiesSummary),
    ),
    nodeProperties: Schema_optionalKey(
      optionalRestJsonMember(NodePropertiesSummary),
    ),
    jobDefinition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isCancelled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isTerminated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const ServiceJobAttemptDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceResourceId: Schema_optionalKey(
      optionalRestJsonMember(ServiceResourceId),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceJobAttemptDetail" }),
);

export type ServiceJobAttemptDetail = typeof ServiceJobAttemptDetail.Type;

export const LatestServiceJobAttempt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceResourceId: Schema_optionalKey(
      optionalRestJsonMember(ServiceResourceId),
    ),
  }).annotate({ identifier: "LatestServiceJobAttempt" }),
);

export type LatestServiceJobAttempt = typeof LatestServiceJobAttempt.Type;

export const ServiceJobPreemptedAttempt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceResourceId: Schema_optionalKey(
      optionalRestJsonMember(ServiceResourceId),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceJobPreemptedAttempt" }),
);

export type ServiceJobPreemptedAttempt = typeof ServiceJobPreemptedAttempt.Type;

export const ServiceJobRetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attempts: Schema_Number.check(Schema_isFinite()),
    evaluateOnExit: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceJobEvaluateOnExit)),
    ),
  }).annotate({ identifier: "ServiceJobRetryStrategy" }),
);

export type ServiceJobRetryStrategy = typeof ServiceJobRetryStrategy.Type;

export const FrontOfQuotaSharesDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quotaShares: Schema_optionalKey(
      optionalRestJsonMember(FrontOfQuotaSharesJobSummaryMap),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrontOfQuotaSharesDetail" }),
);

export type FrontOfQuotaSharesDetail = typeof FrontOfQuotaSharesDetail.Type;

export const ContainerOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vcpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    environment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    resourceRequirements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
  }).annotate({ identifier: "ContainerOverrides" }),
);

export type ContainerOverrides = typeof ContainerOverrides.Type;

export const TaskContainerOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    environment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRequirements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
  }).annotate({ identifier: "TaskContainerOverrides" }),
);

export type TaskContainerOverrides = typeof TaskContainerOverrides.Type;

export const RetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attempts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    evaluateOnExit: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EvaluateOnExit)),
    ),
  }).annotate({ identifier: "RetryStrategy" }),
);

export type RetryStrategy = typeof RetryStrategy.Type;

export const ManagedInstancesProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    propagateTags: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    infrastructureRoleArn: Schema_String,
    instanceLaunchTemplate: InstanceLaunchTemplate,
    infrastructureOptimization: Schema_optionalKey(
      optionalRestJsonMember(InfrastructureOptimization),
    ),
  }).annotate({ identifier: "ManagedInstancesProvider" }),
);

export type ManagedInstancesProvider = typeof ManagedInstancesProvider.Type;

export const UpdateManagedInstancesProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      propagateTags: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      infrastructureRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      instanceLaunchTemplate: Schema_optionalKey(
        optionalRestJsonMember(InstanceLaunchTemplateUpdate),
      ),
      infrastructureOptimization: Schema_optionalKey(
        optionalRestJsonMember(InfrastructureOptimization),
      ),
    }).annotate({ identifier: "UpdateManagedInstancesProviderConfiguration" }),
  );

export type UpdateManagedInstancesProviderConfiguration =
  typeof UpdateManagedInstancesProviderConfiguration.Type;

export const FairshareUtilizationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeShareCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    topCapacityUtilization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FairshareCapacityUtilization)),
    ),
  }).annotate({ identifier: "FairshareUtilizationDetail" }),
);

export type FairshareUtilizationDetail = typeof FairshareUtilizationDetail.Type;

export const QuotaShareUtilizationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      topCapacityUtilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareCapacityUtilization)),
      ),
    }).annotate({ identifier: "QuotaShareUtilizationDetail" }),
);

export type QuotaShareUtilizationDetail =
  typeof QuotaShareUtilizationDetail.Type;

export const LinuxParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    devices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Device))),
    initProcessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    sharedMemorySize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tmpfs: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tmpfs))),
    maxSwap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    swappiness: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "LinuxParameters" }),
);

export type LinuxParameters = typeof LinuxParameters.Type;

export const EFSVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemId: Schema_String,
    rootDirectory: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    transitEncryption: Schema_optionalKey(
      optionalRestJsonMember(EFSTransitEncryption),
    ),
    transitEncryptionPort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    authorizationConfig: Schema_optionalKey(
      optionalRestJsonMember(EFSAuthorizationConfig),
    ),
  }).annotate({ identifier: "EFSVolumeConfiguration" }),
);

export type EFSVolumeConfiguration = typeof EFSVolumeConfiguration.Type;

export const EksContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    image: Schema_String,
    imagePullPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    args: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    env: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerEnvironmentVariable)),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(EksContainerResourceRequirements),
    ),
    volumeMounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerVolumeMount)),
    ),
    securityContext: Schema_optionalKey(
      optionalRestJsonMember(EksContainerSecurityContext),
    ),
  }).annotate({ identifier: "EksContainer" }),
);

export type EksContainer = typeof EksContainer.Type;

export const EksContainerOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    image: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    args: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    env: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerEnvironmentVariable)),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(EksContainerResourceRequirements),
    ),
  }).annotate({ identifier: "EksContainerOverride" }),
);

export type EksContainerOverride = typeof EksContainerOverride.Type;

export const EksContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    image: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imagePullPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    args: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    env: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerEnvironmentVariable)),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(EksContainerResourceRequirements),
    ),
    exitCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumeMounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerVolumeMount)),
    ),
    securityContext: Schema_optionalKey(
      optionalRestJsonMember(EksContainerSecurityContext),
    ),
  }).annotate({ identifier: "EksContainerDetail" }),
);

export type EksContainerDetail = typeof EksContainerDetail.Type;

export const DescribeJobQueuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobQueues: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobQueueDetail)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeJobQueuesResponseContent =
  typeof DescribeJobQueuesResponseContent.Type;

export const ListQuotaSharesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      quotaShares: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuotaShareDetail)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListQuotaSharesResponseContent =
  typeof ListQuotaSharesResponseContent.Type;

export const DescribeSchedulingPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      schedulingPolicies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SchedulingPolicyDetail)),
      ),
    }),
  );

export type DescribeSchedulingPoliciesResponseContent =
  typeof DescribeSchedulingPoliciesResponseContent.Type;

export const ListJobsByConsumableResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobs: Schema_Array(ListJobsByConsumableResourceSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJobsByConsumableResourceResponseContent =
  typeof ListJobsByConsumableResourceResponseContent.Type;

export const AttemptDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    container: Schema_optionalKey(
      optionalRestJsonMember(AttemptContainerDetail),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttemptEcsTaskDetails)),
    ),
  }).annotate({ identifier: "AttemptDetail" }),
);

export type AttemptDetail = typeof AttemptDetail.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobSummaryList: Schema_Array(JobSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const ServiceJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latestAttempt: Schema_optionalKey(
      optionalRestJsonMember(LatestServiceJobAttempt),
    ),
    capacityUsage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceJobCapacityUsageSummary)),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_String,
    jobName: Schema_String,
    scheduledAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serviceJobType: ServiceJobType,
    shareIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ServiceJobStatus)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isTerminated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ServiceJobSummary" }),
);

export type ServiceJobSummary = typeof ServiceJobSummary.Type;

export const ServiceJobPreemptionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      preemptedAttemptCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      recentPreemptedAttempts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceJobPreemptedAttempt)),
      ),
    }).annotate({ identifier: "ServiceJobPreemptionSummary" }),
);

export type ServiceJobPreemptionSummary =
  typeof ServiceJobPreemptionSummary.Type;

export const SubmitServiceJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_String,
    jobQueue: Schema_String,
    retryStrategy: Schema_optionalKey(
      optionalRestJsonMember(ServiceJobRetryStrategy),
    ),
    schedulingPriority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serviceRequestPayload: Schema_String,
    serviceJobType: ServiceJobType,
    shareIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    preemptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServiceJobPreemptionConfiguration),
    ),
    timeoutConfig: Schema_optionalKey(
      optionalRestJsonMember(ServiceJobTimeout),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type SubmitServiceJobRequest = typeof SubmitServiceJobRequest.Type;

export const TaskPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerOverrides)),
    ),
  }).annotate({ identifier: "TaskPropertiesOverride" }),
);

export type TaskPropertiesOverride = typeof TaskPropertiesOverride.Type;

export const ComputeResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: CRType,
    allocationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CRAllocationStrategy),
    ),
    minvCpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxvCpus: Schema_Number.check(Schema_isFinite()),
    desiredvCpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    instanceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    imageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subnets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ec2KeyPair: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    placementGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    bidPercentage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spotIamFleetRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    launchTemplate: Schema_optionalKey(
      optionalRestJsonMember(LaunchTemplateSpecification),
    ),
    ec2Configuration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Ec2Configuration)),
    ),
    scalingPolicy: Schema_optionalKey(
      optionalRestJsonMember(ComputeScalingPolicy),
    ),
    managedInstancesProvider: Schema_optionalKey(
      optionalRestJsonMember(ManagedInstancesProvider),
    ),
    capacityTags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "ComputeResource" }),
);

export type ComputeResource = typeof ComputeResource.Type;

export const ComputeResourceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minvCpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxvCpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    desiredvCpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    subnets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    allocationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CRUpdateAllocationStrategy),
    ),
    instanceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ec2KeyPair: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    placementGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    bidPercentage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    launchTemplate: Schema_optionalKey(
      optionalRestJsonMember(LaunchTemplateSpecification),
    ),
    ec2Configuration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Ec2Configuration)),
    ),
    updateToLatestImageVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(CRType)),
    imageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scalingPolicy: Schema_optionalKey(
      optionalRestJsonMember(ComputeScalingPolicy),
    ),
    managedInstancesProvider: Schema_optionalKey(
      optionalRestJsonMember(UpdateManagedInstancesProviderConfiguration),
    ),
    capacityTags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
  }).annotate({ identifier: "ComputeResourceUpdate" }),
);

export type ComputeResourceUpdate = typeof ComputeResourceUpdate.Type;

export const QueueSnapshotUtilizationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalCapacityUsage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QueueSnapshotCapacityUsage)),
      ),
      fairshareUtilization: Schema_optionalKey(
        optionalRestJsonMember(FairshareUtilizationDetail),
      ),
      quotaShareUtilization: Schema_optionalKey(
        optionalRestJsonMember(QuotaShareUtilizationDetail),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "QueueSnapshotUtilizationDetail" }),
);

export type QueueSnapshotUtilizationDetail =
  typeof QueueSnapshotUtilizationDetail.Type;

export const TaskContainerProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    dependsOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerDependency)),
    ),
    environment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    essential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    firelensConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FirelensConfiguration),
    ),
    image: Schema_String,
    linuxParameters: Schema_optionalKey(
      optionalRestJsonMember(LinuxParameters),
    ),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    mountPoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MountPoint)),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    readonlyRootFilesystem: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    repositoryCredentials: Schema_optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
    resourceRequirements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    secrets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    ulimits: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTimeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stopTimeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TaskContainerProperties" }),
);

export type TaskContainerProperties = typeof TaskContainerProperties.Type;

export const TaskContainerDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    dependsOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerDependency)),
    ),
    environment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    essential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    firelensConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FirelensConfiguration),
    ),
    image: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    linuxParameters: Schema_optionalKey(
      optionalRestJsonMember(LinuxParameters),
    ),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    mountPoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MountPoint)),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    readonlyRootFilesystem: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    repositoryCredentials: Schema_optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
    resourceRequirements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    secrets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    ulimits: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTimeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stopTimeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    exitCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logStreamName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
  }).annotate({ identifier: "TaskContainerDetails" }),
);

export type TaskContainerDetails = typeof TaskContainerDetails.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    host: Schema_optionalKey(optionalRestJsonMember(Host)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    efsVolumeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EFSVolumeConfiguration),
    ),
    s3filesVolumeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(S3FilesVolumeConfiguration),
    ),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = typeof Volume.Type;

export const EksPodProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceAccountName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    hostNetwork: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dnsPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imagePullSecrets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImagePullSecret)),
    ),
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainer)),
    ),
    initContainers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainer)),
    ),
    volumes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksVolume)),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(EksMetadata)),
    shareProcessNamespace: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "EksPodProperties" }),
);

export type EksPodProperties = typeof EksPodProperties.Type;

export const EksPodPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerOverride)),
    ),
    initContainers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerOverride)),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(EksMetadata)),
  }).annotate({ identifier: "EksPodPropertiesOverride" }),
);

export type EksPodPropertiesOverride = typeof EksPodPropertiesOverride.Type;

export const EksPodPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceAccountName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    hostNetwork: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dnsPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imagePullSecrets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImagePullSecret)),
    ),
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerDetail)),
    ),
    initContainers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksContainerDetail)),
    ),
    volumes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksVolume)),
    ),
    podName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nodeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    metadata: Schema_optionalKey(optionalRestJsonMember(EksMetadata)),
    shareProcessNamespace: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "EksPodPropertiesDetail" }),
);

export type EksPodPropertiesDetail = typeof EksPodPropertiesDetail.Type;

export const ListServiceJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobSummaryList: Schema_Array(ServiceJobSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListServiceJobsResponseContent =
  typeof ListServiceJobsResponseContent.Type;

export const DescribeServiceJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attempts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceJobAttemptDetail)),
      ),
      capacityUsage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceJobCapacityUsageDetail)),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      isTerminated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_String,
      jobName: Schema_String,
      jobQueue: Schema_String,
      latestAttempt: Schema_optionalKey(
        optionalRestJsonMember(LatestServiceJobAttempt),
      ),
      retryStrategy: Schema_optionalKey(
        optionalRestJsonMember(ServiceJobRetryStrategy),
      ),
      scheduledAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      schedulingPriority: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      serviceRequestPayload: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceJobType: ServiceJobType,
      shareIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      quotaShareName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      preemptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ServiceJobPreemptionConfiguration),
      ),
      preemptionSummary: Schema_optionalKey(
        optionalRestJsonMember(ServiceJobPreemptionSummary),
      ),
      startedAt: Schema_Number.check(Schema_isFinite()),
      status: ServiceJobStatus,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stoppedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
      timeoutConfig: Schema_optionalKey(
        optionalRestJsonMember(ServiceJobTimeout),
      ),
    }),
  );

export type DescribeServiceJobResponseContent =
  typeof DescribeServiceJobResponseContent.Type;

export const EcsPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskPropertiesOverride)),
    ),
  }).annotate({ identifier: "EcsPropertiesOverride" }),
);

export type EcsPropertiesOverride = typeof EcsPropertiesOverride.Type;

export const CreateComputeEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeEnvironmentName: Schema_String,
      type: CEType,
      state: Schema_optionalKey(optionalRestJsonMember(CEState)),
      unmanagedvCpus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      computeResources: Schema_optionalKey(
        optionalRestJsonMember(ComputeResource),
      ),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
      eksConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EksConfiguration),
      ),
      context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ecsSettings: Schema_optionalKey(optionalRestJsonMember(EcsSettings)),
    }),
);

export type CreateComputeEnvironmentRequest =
  typeof CreateComputeEnvironmentRequest.Type;

export const ComputeEnvironmentDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    computeEnvironmentName: Schema_String,
    computeEnvironmentArn: Schema_String,
    unmanagedvCpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ecsClusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    type: Schema_optionalKey(optionalRestJsonMember(CEType)),
    state: Schema_optionalKey(optionalRestJsonMember(CEState)),
    status: Schema_optionalKey(optionalRestJsonMember(CEStatus)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    computeResources: Schema_optionalKey(
      optionalRestJsonMember(ComputeResource),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatePolicy: Schema_optionalKey(optionalRestJsonMember(UpdatePolicy)),
    eksConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EksConfiguration),
    ),
    containerOrchestrationType: Schema_optionalKey(
      optionalRestJsonMember(OrchestrationType),
    ),
    uuid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ecsSettings: Schema_optionalKey(optionalRestJsonMember(EcsSettings)),
  }).annotate({ identifier: "ComputeEnvironmentDetail" }),
);

export type ComputeEnvironmentDetail = typeof ComputeEnvironmentDetail.Type;

export const UpdateComputeEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeEnvironment: Schema_String,
      state: Schema_optionalKey(optionalRestJsonMember(CEState)),
      unmanagedvCpus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      computeResources: Schema_optionalKey(
        optionalRestJsonMember(ComputeResourceUpdate),
      ),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      updatePolicy: Schema_optionalKey(optionalRestJsonMember(UpdatePolicy)),
      context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ecsSettings: Schema_optionalKey(optionalRestJsonMember(EcsSettings)),
      eksConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EksConfigurationUpdate),
      ),
    }),
);

export type UpdateComputeEnvironmentRequest =
  typeof UpdateComputeEnvironmentRequest.Type;

export const GetJobQueueSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frontOfQueue: Schema_optionalKey(
        optionalRestJsonMember(FrontOfQueueDetail),
      ),
      frontOfQuotaShares: Schema_optionalKey(
        optionalRestJsonMember(FrontOfQuotaSharesDetail),
      ),
      queueUtilization: Schema_optionalKey(
        optionalRestJsonMember(QueueSnapshotUtilizationDetail),
      ),
    }),
  );

export type GetJobQueueSnapshotResponseContent =
  typeof GetJobQueueSnapshotResponseContent.Type;

export const ContainerProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vcpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    jobRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executionRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    environment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    mountPoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MountPoint)),
    ),
    readonlyRootFilesystem: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ulimits: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRequirements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    linuxParameters: Schema_optionalKey(
      optionalRestJsonMember(LinuxParameters),
    ),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    secrets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    fargatePlatformConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FargatePlatformConfiguration),
    ),
    enableExecuteCommand: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ephemeralStorage: Schema_optionalKey(
      optionalRestJsonMember(EphemeralStorage),
    ),
    runtimePlatform: Schema_optionalKey(
      optionalRestJsonMember(RuntimePlatform),
    ),
    repositoryCredentials: Schema_optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
  }).annotate({ identifier: "ContainerProperties" }),
);

export type ContainerProperties = typeof ContainerProperties.Type;

export const ContainerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vcpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    command: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    jobRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executionRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    environment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    mountPoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MountPoint)),
    ),
    readonlyRootFilesystem: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ulimits: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Ulimit))),
    privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    exitCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    containerInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logStreamName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
    resourceRequirements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceRequirement)),
    ),
    linuxParameters: Schema_optionalKey(
      optionalRestJsonMember(LinuxParameters),
    ),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    secrets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Secret))),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    fargatePlatformConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FargatePlatformConfiguration),
    ),
    ephemeralStorage: Schema_optionalKey(
      optionalRestJsonMember(EphemeralStorage),
    ),
    runtimePlatform: Schema_optionalKey(
      optionalRestJsonMember(RuntimePlatform),
    ),
    repositoryCredentials: Schema_optionalKey(
      optionalRestJsonMember(RepositoryCredentials),
    ),
    enableExecuteCommand: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ContainerDetail" }),
);

export type ContainerDetail = typeof ContainerDetail.Type;

export const EcsTaskProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containers: Schema_Array(TaskContainerProperties),
    ephemeralStorage: Schema_optionalKey(
      optionalRestJsonMember(EphemeralStorage),
    ),
    executionRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platformVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ipcMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pidMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    runtimePlatform: Schema_optionalKey(
      optionalRestJsonMember(RuntimePlatform),
    ),
    volumes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    enableExecuteCommand: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    networkMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsTaskProperties" }),
);

export type EcsTaskProperties = typeof EcsTaskProperties.Type;

export const EcsTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskContainerDetails)),
    ),
    containerInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ephemeralStorage: Schema_optionalKey(
      optionalRestJsonMember(EphemeralStorage),
    ),
    executionRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platformVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ipcMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pidMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    runtimePlatform: Schema_optionalKey(
      optionalRestJsonMember(RuntimePlatform),
    ),
    volumes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    enableExecuteCommand: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    networkMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsTaskDetails" }),
);

export type EcsTaskDetails = typeof EcsTaskDetails.Type;

export const EksProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    podProperties: Schema_optionalKey(optionalRestJsonMember(EksPodProperties)),
  }).annotate({ identifier: "EksProperties" }),
);

export type EksProperties = typeof EksProperties.Type;

export const EksPropertiesOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    podProperties: Schema_optionalKey(
      optionalRestJsonMember(EksPodPropertiesOverride),
    ),
  }).annotate({ identifier: "EksPropertiesOverride" }),
);

export type EksPropertiesOverride = typeof EksPropertiesOverride.Type;

export const EksPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    podProperties: Schema_optionalKey(
      optionalRestJsonMember(EksPodPropertiesDetail),
    ),
  }).annotate({ identifier: "EksPropertiesDetail" }),
);

export type EksPropertiesDetail = typeof EksPropertiesDetail.Type;

export const DescribeComputeEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computeEnvironments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComputeEnvironmentDetail)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeComputeEnvironmentsResponseContent =
  typeof DescribeComputeEnvironmentsResponseContent.Type;

export const EcsProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskProperties: Schema_Array(EcsTaskProperties),
  }).annotate({ identifier: "EcsProperties" }),
);

export type EcsProperties = typeof EcsProperties.Type;

export const EcsPropertiesDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EcsTaskDetails)),
    ),
  }).annotate({ identifier: "EcsPropertiesDetail" }),
);

export type EcsPropertiesDetail = typeof EcsPropertiesDetail.Type;

export const NodePropertyOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetNodes: Schema_String,
    containerOverrides: Schema_optionalKey(
      optionalRestJsonMember(ContainerOverrides),
    ),
    ecsPropertiesOverride: Schema_optionalKey(
      optionalRestJsonMember(EcsPropertiesOverride),
    ),
    instanceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    eksPropertiesOverride: Schema_optionalKey(
      optionalRestJsonMember(EksPropertiesOverride),
    ),
    consumableResourcePropertiesOverride: Schema_optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "NodePropertyOverride" }),
);

export type NodePropertyOverride = typeof NodePropertyOverride.Type;

export const NodeRangeProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetNodes: Schema_String,
    container: Schema_optionalKey(optionalRestJsonMember(ContainerProperties)),
    instanceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ecsProperties: Schema_optionalKey(optionalRestJsonMember(EcsProperties)),
    eksProperties: Schema_optionalKey(optionalRestJsonMember(EksProperties)),
    consumableResourceProperties: Schema_optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "NodeRangeProperty" }),
);

export type NodeRangeProperty = typeof NodeRangeProperty.Type;

export const NodeOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodePropertyOverrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodePropertyOverride)),
    ),
  }).annotate({ identifier: "NodeOverrides" }),
);

export type NodeOverrides = typeof NodeOverrides.Type;

export const NodeProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numNodes: Schema_Number.check(Schema_isFinite()),
    mainNode: Schema_Number.check(Schema_isFinite()),
    nodeRangeProperties: Schema_Array(NodeRangeProperty),
  }).annotate({ identifier: "NodeProperties" }),
);

export type NodeProperties = typeof NodeProperties.Type;

export const SubmitJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_String,
    jobQueue: Schema_String,
    shareIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    schedulingPriorityOverride: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    arrayProperties: Schema_optionalKey(
      optionalRestJsonMember(ArrayProperties),
    ),
    dependsOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobDependency)),
    ),
    jobDefinition: Schema_String,
    parameters: Schema_optionalKey(optionalRestJsonMember(ParametersMap)),
    containerOverrides: Schema_optionalKey(
      optionalRestJsonMember(ContainerOverrides),
    ),
    nodeOverrides: Schema_optionalKey(optionalRestJsonMember(NodeOverrides)),
    retryStrategy: Schema_optionalKey(optionalRestJsonMember(RetryStrategy)),
    propagateTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeout: Schema_optionalKey(optionalRestJsonMember(JobTimeout)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    eksPropertiesOverride: Schema_optionalKey(
      optionalRestJsonMember(EksPropertiesOverride),
    ),
    ecsPropertiesOverride: Schema_optionalKey(
      optionalRestJsonMember(EcsPropertiesOverride),
    ),
    consumableResourcePropertiesOverride: Schema_optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }),
);

export type SubmitJobRequest = typeof SubmitJobRequest.Type;

export const RegisterJobDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobDefinitionName: Schema_String,
      type: JobDefinitionType,
      parameters: Schema_optionalKey(optionalRestJsonMember(ParametersMap)),
      schedulingPriority: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      containerProperties: Schema_optionalKey(
        optionalRestJsonMember(ContainerProperties),
      ),
      nodeProperties: Schema_optionalKey(
        optionalRestJsonMember(NodeProperties),
      ),
      retryStrategy: Schema_optionalKey(optionalRestJsonMember(RetryStrategy)),
      propagateTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeout: Schema_optionalKey(optionalRestJsonMember(JobTimeout)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
      platformCapabilities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PlatformCapability)),
      ),
      eksProperties: Schema_optionalKey(optionalRestJsonMember(EksProperties)),
      ecsProperties: Schema_optionalKey(optionalRestJsonMember(EcsProperties)),
      consumableResourceProperties: Schema_optionalKey(
        optionalRestJsonMember(ConsumableResourceProperties),
      ),
    }),
);

export type RegisterJobDefinitionRequest =
  typeof RegisterJobDefinitionRequest.Type;

export const JobDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobDefinitionName: Schema_String,
    jobDefinitionArn: Schema_String,
    revision: Schema_Number.check(Schema_isFinite()),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_String,
    schedulingPriority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(ParametersMap)),
    retryStrategy: Schema_optionalKey(optionalRestJsonMember(RetryStrategy)),
    containerProperties: Schema_optionalKey(
      optionalRestJsonMember(ContainerProperties),
    ),
    timeout: Schema_optionalKey(optionalRestJsonMember(JobTimeout)),
    nodeProperties: Schema_optionalKey(optionalRestJsonMember(NodeProperties)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    propagateTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    platformCapabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PlatformCapability)),
    ),
    ecsProperties: Schema_optionalKey(optionalRestJsonMember(EcsProperties)),
    eksProperties: Schema_optionalKey(optionalRestJsonMember(EksProperties)),
    containerOrchestrationType: Schema_optionalKey(
      optionalRestJsonMember(OrchestrationType),
    ),
    consumableResourceProperties: Schema_optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "JobDefinition" }),
);

export type JobDefinition = typeof JobDefinition.Type;

export const JobDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobName: Schema_String,
    jobId: Schema_String,
    jobQueue: Schema_String,
    status: JobStatus,
    shareIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    schedulingPriority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    attempts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttemptDetail)),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    retryStrategy: Schema_optionalKey(optionalRestJsonMember(RetryStrategy)),
    startedAt: Schema_Number.check(Schema_isFinite()),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    dependsOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobDependency)),
    ),
    jobDefinition: Schema_String,
    parameters: Schema_optionalKey(optionalRestJsonMember(ParametersMap)),
    container: Schema_optionalKey(optionalRestJsonMember(ContainerDetail)),
    nodeDetails: Schema_optionalKey(optionalRestJsonMember(NodeDetails)),
    nodeProperties: Schema_optionalKey(optionalRestJsonMember(NodeProperties)),
    arrayProperties: Schema_optionalKey(
      optionalRestJsonMember(ArrayPropertiesDetail),
    ),
    timeout: Schema_optionalKey(optionalRestJsonMember(JobTimeout)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagrisTagsMap)),
    propagateTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    platformCapabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PlatformCapability)),
    ),
    eksProperties: Schema_optionalKey(
      optionalRestJsonMember(EksPropertiesDetail),
    ),
    eksAttempts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksAttemptDetail)),
    ),
    ecsProperties: Schema_optionalKey(
      optionalRestJsonMember(EcsPropertiesDetail),
    ),
    isCancelled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isTerminated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    consumableResourceProperties: Schema_optionalKey(
      optionalRestJsonMember(ConsumableResourceProperties),
    ),
  }).annotate({ identifier: "JobDetail" }),
);

export type JobDetail = typeof JobDetail.Type;

export const DescribeJobDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobDefinition)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeJobDefinitionsResponseContent =
  typeof DescribeJobDefinitionsResponseContent.Type;

export const DescribeJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobs: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobDetail))),
    }),
);

export type DescribeJobsResponseContent =
  typeof DescribeJobsResponseContent.Type;
