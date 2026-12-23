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
  AccessDeniedException,
  AssociateMemberToFarmRequest,
  AssociateMemberToFleetRequest,
  AssociateMemberToJobRequest,
  AssociateMemberToQueueRequest,
  AssumeFleetRoleForReadRequest,
  AssumeFleetRoleForReadResponseContent,
  AssumeFleetRoleForWorkerRequest,
  AssumeFleetRoleForWorkerResponseContent,
  AssumeQueueRoleForReadRequest,
  AssumeQueueRoleForReadResponseContent,
  AssumeQueueRoleForUserRequest,
  AssumeQueueRoleForUserResponseContent,
  AssumeQueueRoleForWorkerRequest,
  AssumeQueueRoleForWorkerResponseContent,
  BatchGetJobEntityRequest,
  BatchGetJobEntityResponseContent,
  BatchGetJobRequest,
  BatchGetJobResponseContent,
  BatchGetSessionActionRequest,
  BatchGetSessionActionResponseContent,
  BatchGetSessionRequest,
  BatchGetSessionResponseContent,
  BatchGetStepRequest,
  BatchGetStepResponseContent,
  BatchGetTaskRequest,
  BatchGetTaskResponseContent,
  BatchGetWorkerRequest,
  BatchGetWorkerResponseContent,
  BatchUpdateJobRequest,
  BatchUpdateJobResponseContent,
  BatchUpdateTaskRequest,
  BatchUpdateTaskResponseContent,
  ConflictException,
  CopyJobTemplateRequest,
  CopyJobTemplateResponseContent,
  CreateBudgetRequest,
  CreateBudgetResponseContent,
  CreateFarmRequest,
  CreateFarmResponseContent,
  CreateFleetRequest,
  CreateFleetResponseContent,
  CreateJobRequest,
  CreateJobResponseContent,
  CreateLicenseEndpointRequest,
  CreateLicenseEndpointResponseContent,
  CreateLimitRequest,
  CreateLimitResponseContent,
  CreateMonitorRequest,
  CreateMonitorResponseContent,
  CreateQueueEnvironmentRequest,
  CreateQueueEnvironmentResponseContent,
  CreateQueueFleetAssociationRequest,
  CreateQueueLimitAssociationRequest,
  CreateQueueRequest,
  CreateQueueResponseContent,
  CreateStorageProfileRequest,
  CreateStorageProfileResponseContent,
  CreateWorkerRequest,
  CreateWorkerResponseContent,
  DeleteBudgetRequest,
  DeleteFarmRequest,
  DeleteFleetRequest,
  DeleteLicenseEndpointRequest,
  DeleteLimitRequest,
  DeleteMeteredProductRequest,
  DeleteMonitorRequest,
  DeleteQueueEnvironmentRequest,
  DeleteQueueFleetAssociationRequest,
  DeleteQueueLimitAssociationRequest,
  DeleteQueueRequest,
  DeleteStorageProfileRequest,
  DeleteVolumeRequest,
  DeleteWorkerRequest,
  DisassociateMemberFromFarmRequest,
  DisassociateMemberFromFleetRequest,
  DisassociateMemberFromJobRequest,
  DisassociateMemberFromQueueRequest,
  GetBudgetRequest,
  GetBudgetResponseContent,
  GetFarmRequest,
  GetFarmResponseContent,
  GetFleetRequest,
  GetFleetResponseContent,
  GetJobRequest,
  GetJobResponseContent,
  GetLicenseEndpointRequest,
  GetLicenseEndpointResponseContent,
  GetLimitRequest,
  GetLimitResponseContent,
  GetMonitorRequest,
  GetMonitorResponseContent,
  GetMonitorSettingsRequest,
  GetMonitorSettingsResponseContent,
  GetQueueEnvironmentRequest,
  GetQueueEnvironmentResponseContent,
  GetQueueFleetAssociationRequest,
  GetQueueFleetAssociationResponseContent,
  GetQueueLimitAssociationRequest,
  GetQueueLimitAssociationResponseContent,
  GetQueueRequest,
  GetQueueResponseContent,
  GetSessionActionRequest,
  GetSessionActionResponseContent,
  GetSessionRequest,
  GetSessionResponseContent,
  GetSessionsStatisticsAggregationRequest,
  GetSessionsStatisticsAggregationResponseContent,
  GetStepRequest,
  GetStepResponseContent,
  GetStorageProfileForQueueRequest,
  GetStorageProfileForQueueResponseContent,
  GetStorageProfileRequest,
  GetStorageProfileResponseContent,
  GetTaskRequest,
  GetTaskResponseContent,
  GetVolumeRequest,
  GetVolumeResponseContent,
  GetWorkerRequest,
  GetWorkerResponseContent,
  InternalServerErrorException,
  ListAvailableMeteredProductsRequest,
  ListAvailableMeteredProductsResponseContent,
  ListBudgetsRequest,
  ListBudgetsResponseContent,
  ListFarmMembersRequest,
  ListFarmMembersResponseContent,
  ListFarmsRequest,
  ListFarmsResponseContent,
  ListFleetMembersRequest,
  ListFleetMembersResponseContent,
  ListFleetsRequest,
  ListFleetsResponseContent,
  ListJobMembersRequest,
  ListJobMembersResponseContent,
  ListJobParameterDefinitionsRequest,
  ListJobParameterDefinitionsResponseContent,
  ListJobsRequest,
  ListJobsResponseContent,
  ListLicenseEndpointsRequest,
  ListLicenseEndpointsResponseContent,
  ListLimitsRequest,
  ListLimitsResponseContent,
  ListMembershipsRequest,
  ListMembershipsResponseContent,
  ListMeteredProductsRequest,
  ListMeteredProductsResponseContent,
  ListMonitorsRequest,
  ListMonitorsResponseContent,
  ListQueueEnvironmentsRequest,
  ListQueueEnvironmentsResponseContent,
  ListQueueFleetAssociationsRequest,
  ListQueueFleetAssociationsResponseContent,
  ListQueueLimitAssociationsRequest,
  ListQueueLimitAssociationsResponseContent,
  ListQueueMembersRequest,
  ListQueueMembersResponseContent,
  ListQueuesRequest,
  ListQueuesResponseContent,
  ListSessionActionsRequest,
  ListSessionActionsResponseContent,
  ListSessionsForWorkerRequest,
  ListSessionsForWorkerResponseContent,
  ListSessionsRequest,
  ListSessionsResponseContent,
  ListStepConsumersRequest,
  ListStepConsumersResponseContent,
  ListStepDependenciesRequest,
  ListStepDependenciesResponseContent,
  ListStepsRequest,
  ListStepsResponseContent,
  ListStorageProfilesForQueueRequest,
  ListStorageProfilesForQueueResponseContent,
  ListStorageProfilesRequest,
  ListStorageProfilesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTasksRequest,
  ListTasksResponseContent,
  ListVolumesRequest,
  ListVolumesResponseContent,
  ListWorkersRequest,
  ListWorkersResponseContent,
  PutMeteredProductRequest,
  ResourceNotFoundException,
  SearchJobsRequest,
  SearchJobsResponseContent,
  SearchStepsRequest,
  SearchStepsResponseContent,
  SearchTasksRequest,
  SearchTasksResponseContent,
  SearchWorkersRequest,
  SearchWorkersResponseContent,
  ServiceQuotaExceededException,
  StartSessionsStatisticsAggregationRequest,
  StartSessionsStatisticsAggregationResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateBudgetRequest,
  UpdateFarmRequest,
  UpdateFleetRequest,
  UpdateJobRequest,
  UpdateLimitRequest,
  UpdateMonitorRequest,
  UpdateMonitorSettingsRequest,
  UpdateQueueEnvironmentRequest,
  UpdateQueueFleetAssociationRequest,
  UpdateQueueLimitAssociationRequest,
  UpdateQueueRequest,
  UpdateSessionRequest,
  UpdateStepRequest,
  UpdateStorageProfileRequest,
  UpdateTaskRequest,
  UpdateWorkerRequest,
  UpdateWorkerResponseContent,
  UpdateWorkerScheduleRequest,
  UpdateWorkerScheduleResponseContent,
  ValidationException,
} from "./schemas.js";

export const deadlineService: AwsServiceDefinition = {
  service: "com.amazonaws.deadline#Deadline",
  version: "2023-10-12",
  protocol: "restJson1",
  signingName: "deadline",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deadline.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://deadline.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deadline.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deadline.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deadline.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deadline.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deadline-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://deadline-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deadline-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deadline-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deadline-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deadline-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deadline.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://deadline.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deadline.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deadline.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deadline.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deadline.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deadline-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://deadline-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deadline-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deadline-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deadline-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deadline-fips.{region}.api.amazonwebservices.eu",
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

const deadlineErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const deadlineErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: InternalServerErrorException,
};

const deadlineErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const deadlineErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const deadlineErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const deadlineErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const deadlineErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const associateMemberToFarmOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssociateMemberToFarm",
    method: "PUT",
    path: "/2023-10-12/farms/:farmId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateMemberToFarmRequest.mapFields(
        pick(["principalId", "farmId"]),
      ),
      payload: AssociateMemberToFarmRequest.mapFields(
        pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: AssociateMemberToFarmRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const associateMemberToFleetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssociateMemberToFleet",
    method: "PUT",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateMemberToFleetRequest.mapFields(
        pick(["principalId", "farmId", "fleetId"]),
      ),
      payload: AssociateMemberToFleetRequest.mapFields(
        pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: AssociateMemberToFleetRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const associateMemberToJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssociateMemberToJob",
    method: "PUT",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateMemberToJobRequest.mapFields(
        pick(["queueId", "jobId", "principalId", "farmId"]),
      ),
      payload: AssociateMemberToJobRequest.mapFields(
        pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: AssociateMemberToJobRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const associateMemberToQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssociateMemberToQueue",
    method: "PUT",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateMemberToQueueRequest.mapFields(
        pick(["queueId", "principalId", "farmId"]),
      ),
      payload: AssociateMemberToQueueRequest.mapFields(
        pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: AssociateMemberToQueueRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const assumeFleetRoleForReadOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssumeFleetRoleForRead",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/read-roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssumeFleetRoleForReadRequest.mapFields(
        pick(["farmId", "fleetId"]),
      ),
    },
    input: AssumeFleetRoleForReadRequest,
    output: AssumeFleetRoleForReadResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const assumeFleetRoleForWorkerOperation = () =>
  ({
    hostPrefix: "scheduling.",
    name: "AssumeFleetRoleForWorker",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId/fleet-roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssumeFleetRoleForWorkerRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
    },
    input: AssumeFleetRoleForWorkerRequest,
    output: AssumeFleetRoleForWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const assumeQueueRoleForReadOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssumeQueueRoleForRead",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/read-roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssumeQueueRoleForReadRequest.mapFields(
        pick(["queueId", "farmId"]),
      ),
    },
    input: AssumeQueueRoleForReadRequest,
    output: AssumeQueueRoleForReadResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const assumeQueueRoleForUserOperation = () =>
  ({
    hostPrefix: "management.",
    name: "AssumeQueueRoleForUser",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/user-roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssumeQueueRoleForUserRequest.mapFields(
        pick(["queueId", "farmId"]),
      ),
    },
    input: AssumeQueueRoleForUserRequest,
    output: AssumeQueueRoleForUserResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const assumeQueueRoleForWorkerOperation = () =>
  ({
    hostPrefix: "scheduling.",
    name: "AssumeQueueRoleForWorker",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId/queue-roles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssumeQueueRoleForWorkerRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
      query: AssumeQueueRoleForWorkerRequest.mapFields(pick(["queueId"])),
    },
    input: AssumeQueueRoleForWorkerRequest,
    output: AssumeQueueRoleForWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchGetJob",
    method: "POST",
    path: "/2023-10-12/batch-get-job",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetJobRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetJobRequest,
    output: BatchGetJobResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetJobEntityOperation = () =>
  ({
    hostPrefix: "scheduling.",
    name: "BatchGetJobEntity",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId/batchGetJobEntity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetJobEntityRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
      payload: BatchGetJobEntityRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetJobEntityRequest,
    output: BatchGetJobEntityResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetSessionOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchGetSession",
    method: "POST",
    path: "/2023-10-12/batch-get-session",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetSessionRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetSessionRequest,
    output: BatchGetSessionResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetSessionActionOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchGetSessionAction",
    method: "POST",
    path: "/2023-10-12/batch-get-session-action",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetSessionActionRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetSessionActionRequest,
    output: BatchGetSessionActionResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetStepOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchGetStep",
    method: "POST",
    path: "/2023-10-12/batch-get-step",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetStepRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetStepRequest,
    output: BatchGetStepResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetTaskOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchGetTask",
    method: "POST",
    path: "/2023-10-12/batch-get-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetTaskRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetTaskRequest,
    output: BatchGetTaskResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchGetWorkerOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchGetWorker",
    method: "POST",
    path: "/2023-10-12/batch-get-worker",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetWorkerRequest.mapFields(pick(["identifiers"])),
    },
    input: BatchGetWorkerRequest,
    output: BatchGetWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchUpdateJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchUpdateJob",
    method: "PATCH",
    path: "/2023-10-12/batch-update-job",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: BatchUpdateJobRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: BatchUpdateJobRequest.mapFields(pick(["jobs"])),
    },
    input: BatchUpdateJobRequest,
    output: BatchUpdateJobResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const batchUpdateTaskOperation = () =>
  ({
    hostPrefix: "management.",
    name: "BatchUpdateTask",
    method: "PATCH",
    path: "/2023-10-12/batch-update-task",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: BatchUpdateTaskRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: BatchUpdateTaskRequest.mapFields(pick(["tasks"])),
    },
    input: BatchUpdateTaskRequest,
    output: BatchUpdateTaskResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const copyJobTemplateOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CopyJobTemplate",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/template",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CopyJobTemplateRequest.mapFields(
        pick(["queueId", "jobId", "farmId"]),
      ),
      payload: CopyJobTemplateRequest.mapFields(pick(["targetS3Location"])),
    },
    input: CopyJobTemplateRequest,
    output: CopyJobTemplateResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createBudgetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateBudget",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/budgets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateBudgetRequest.mapFields(pick(["farmId"])),
      headers: CreateBudgetRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateBudgetRequest.mapFields(
        pick([
          "schedule",
          "usageTrackingResource",
          "approximateDollarLimit",
          "displayName",
          "description",
          "actions",
          "tags",
        ]),
      ),
    },
    input: CreateBudgetRequest,
    output: CreateBudgetResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createFarmOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateFarm",
    method: "POST",
    path: "/2023-10-12/farms",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CreateFarmRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateFarmRequest.mapFields(
        pick([
          "displayName",
          "kmsKeyArn",
          "description",
          "costScaleFactor",
          "tags",
        ]),
      ),
    },
    input: CreateFarmRequest,
    output: CreateFarmResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createFleetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateFleet",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/fleets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateFleetRequest.mapFields(pick(["farmId"])),
      headers: CreateFleetRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateFleetRequest.mapFields(
        pick([
          "minWorkerCount",
          "configuration",
          "displayName",
          "roleArn",
          "description",
          "maxWorkerCount",
          "hostConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateFleetRequest,
    output: CreateFleetResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateJob",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateJobRequest.mapFields(pick(["queueId", "farmId"])),
      headers: CreateJobRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateJobRequest.mapFields(
        pick([
          "template",
          "templateType",
          "storageProfileId",
          "attachments",
          "nameOverride",
          "maxRetriesPerTask",
          "maxWorkerCount",
          "priority",
          "maxFailedTasksCount",
          "tags",
          "targetTaskRunStatus",
          "sourceJobId",
          "descriptionOverride",
          "parameters",
        ]),
      ),
    },
    input: CreateJobRequest,
    output: CreateJobResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createLicenseEndpointOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateLicenseEndpoint",
    method: "POST",
    path: "/2023-10-12/license-endpoints",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CreateLicenseEndpointRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateLicenseEndpointRequest.mapFields(
        pick(["securityGroupIds", "vpcId", "subnetIds", "tags"]),
      ),
    },
    input: CreateLicenseEndpointRequest,
    output: CreateLicenseEndpointResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createLimitOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateLimit",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/limits",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateLimitRequest.mapFields(pick(["farmId"])),
      headers: CreateLimitRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateLimitRequest.mapFields(
        pick([
          "amountRequirementName",
          "displayName",
          "description",
          "maxCount",
        ]),
      ),
    },
    input: CreateLimitRequest,
    output: CreateLimitResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createMonitorOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateMonitor",
    method: "POST",
    path: "/2023-10-12/monitors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CreateMonitorRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateMonitorRequest.mapFields(
        pick([
          "identityCenterRegion",
          "identityCenterInstanceArn",
          "displayName",
          "roleArn",
          "subdomain",
          "tags",
        ]),
      ),
    },
    input: CreateMonitorRequest,
    output: CreateMonitorResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateQueue",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/queues",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQueueRequest.mapFields(pick(["farmId"])),
      headers: CreateQueueRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateQueueRequest.mapFields(
        pick([
          "requiredFileSystemLocationNames",
          "jobRunAsUser",
          "displayName",
          "jobAttachmentSettings",
          "roleArn",
          "allowedStorageProfileIds",
          "schedulingConfiguration",
          "description",
          "defaultBudgetAction",
          "tags",
        ]),
      ),
    },
    input: CreateQueueRequest,
    output: CreateQueueResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createQueueEnvironmentOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateQueueEnvironment",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/environments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQueueEnvironmentRequest.mapFields(
        pick(["queueId", "farmId"]),
      ),
      headers: CreateQueueEnvironmentRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateQueueEnvironmentRequest.mapFields(
        pick(["templateType", "template", "priority"]),
      ),
    },
    input: CreateQueueEnvironmentRequest,
    output: CreateQueueEnvironmentResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createQueueFleetAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateQueueFleetAssociation",
    method: "PUT",
    path: "/2023-10-12/farms/:farmId/queue-fleet-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQueueFleetAssociationRequest.mapFields(pick(["farmId"])),
      payload: CreateQueueFleetAssociationRequest.mapFields(
        pick(["queueId", "fleetId"]),
      ),
    },
    input: CreateQueueFleetAssociationRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createQueueLimitAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateQueueLimitAssociation",
    method: "PUT",
    path: "/2023-10-12/farms/:farmId/queue-limit-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQueueLimitAssociationRequest.mapFields(pick(["farmId"])),
      payload: CreateQueueLimitAssociationRequest.mapFields(
        pick(["queueId", "limitId"]),
      ),
    },
    input: CreateQueueLimitAssociationRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createStorageProfileOperation = () =>
  ({
    hostPrefix: "management.",
    name: "CreateStorageProfile",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/storage-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateStorageProfileRequest.mapFields(pick(["farmId"])),
      headers: CreateStorageProfileRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateStorageProfileRequest.mapFields(
        pick(["osFamily", "fileSystemLocations", "displayName"]),
      ),
    },
    input: CreateStorageProfileRequest,
    output: CreateStorageProfileResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const createWorkerOperation = () =>
  ({
    hostPrefix: "scheduling.",
    name: "CreateWorker",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateWorkerRequest.mapFields(pick(["farmId", "fleetId"])),
      headers: CreateWorkerRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: CreateWorkerRequest.mapFields(pick(["hostProperties", "tags"])),
    },
    input: CreateWorkerRequest,
    output: CreateWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteBudgetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteBudget",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/budgets/:budgetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteBudgetRequest.mapFields(pick(["farmId", "budgetId"])),
    },
    input: DeleteBudgetRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteFarmOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteFarm",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFarmRequest.mapFields(pick(["farmId"])),
    },
    input: DeleteFarmRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteFleetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteFleet",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFleetRequest.mapFields(pick(["farmId", "fleetId"])),
      headers: DeleteFleetRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
    },
    input: DeleteFleetRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteLicenseEndpointOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteLicenseEndpoint",
    method: "DELETE",
    path: "/2023-10-12/license-endpoints/:licenseEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteLicenseEndpointRequest.mapFields(
        pick(["licenseEndpointId"]),
      ),
    },
    input: DeleteLicenseEndpointRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteLimitOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteLimit",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/limits/:limitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteLimitRequest.mapFields(pick(["limitId", "farmId"])),
    },
    input: DeleteLimitRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteMeteredProductOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteMeteredProduct",
    method: "DELETE",
    path: "/2023-10-12/license-endpoints/:licenseEndpointId/metered-products/:productId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteMeteredProductRequest.mapFields(
        pick(["productId", "licenseEndpointId"]),
      ),
    },
    input: DeleteMeteredProductRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteMonitorOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteMonitor",
    method: "DELETE",
    path: "/2023-10-12/monitors/:monitorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteMonitorRequest.mapFields(pick(["monitorId"])),
    },
    input: DeleteMonitorRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteQueue",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/queues/:queueId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQueueRequest.mapFields(pick(["queueId", "farmId"])),
    },
    input: DeleteQueueRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteQueueEnvironmentOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteQueueEnvironment",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/environments/:queueEnvironmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQueueEnvironmentRequest.mapFields(
        pick(["queueId", "queueEnvironmentId", "farmId"]),
      ),
    },
    input: DeleteQueueEnvironmentRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteQueueFleetAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteQueueFleetAssociation",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/queue-fleet-associations/:queueId/:fleetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQueueFleetAssociationRequest.mapFields(
        pick(["queueId", "farmId", "fleetId"]),
      ),
    },
    input: DeleteQueueFleetAssociationRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteQueueLimitAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteQueueLimitAssociation",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/queue-limit-associations/:queueId/:limitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQueueLimitAssociationRequest.mapFields(
        pick(["queueId", "limitId", "farmId"]),
      ),
    },
    input: DeleteQueueLimitAssociationRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteStorageProfileOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteStorageProfile",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/storage-profiles/:storageProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteStorageProfileRequest.mapFields(
        pick(["storageProfileId", "farmId"]),
      ),
    },
    input: DeleteStorageProfileRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteVolumeOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteVolume",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/volumes/:volumeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteVolumeRequest.mapFields(
        pick(["volumeId", "farmId", "fleetId"]),
      ),
    },
    input: DeleteVolumeRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const deleteWorkerOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DeleteWorker",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkerRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
    },
    input: DeleteWorkerRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const disassociateMemberFromFarmOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DisassociateMemberFromFarm",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateMemberFromFarmRequest.mapFields(
        pick(["principalId", "farmId"]),
      ),
    },
    input: DisassociateMemberFromFarmRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const disassociateMemberFromFleetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DisassociateMemberFromFleet",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateMemberFromFleetRequest.mapFields(
        pick(["principalId", "farmId", "fleetId"]),
      ),
    },
    input: DisassociateMemberFromFleetRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const disassociateMemberFromJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DisassociateMemberFromJob",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateMemberFromJobRequest.mapFields(
        pick(["queueId", "jobId", "principalId", "farmId"]),
      ),
    },
    input: DisassociateMemberFromJobRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const disassociateMemberFromQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "DisassociateMemberFromQueue",
    method: "DELETE",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/members/:principalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateMemberFromQueueRequest.mapFields(
        pick(["queueId", "principalId", "farmId"]),
      ),
    },
    input: DisassociateMemberFromQueueRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getBudgetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetBudget",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/budgets/:budgetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBudgetRequest.mapFields(pick(["farmId", "budgetId"])),
    },
    input: GetBudgetRequest,
    output: GetBudgetResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getFarmOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetFarm",
    method: "GET",
    path: "/2023-10-12/farms/:farmId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFarmRequest.mapFields(pick(["farmId"])),
    },
    input: GetFarmRequest,
    output: GetFarmResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getFleetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetFleet",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFleetRequest.mapFields(pick(["farmId", "fleetId"])),
    },
    input: GetFleetRequest,
    output: GetFleetResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetJob",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetJobRequest.mapFields(pick(["queueId", "jobId", "farmId"])),
    },
    input: GetJobRequest,
    output: GetJobResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getLicenseEndpointOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetLicenseEndpoint",
    method: "GET",
    path: "/2023-10-12/license-endpoints/:licenseEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLicenseEndpointRequest.mapFields(pick(["licenseEndpointId"])),
    },
    input: GetLicenseEndpointRequest,
    output: GetLicenseEndpointResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getLimitOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetLimit",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/limits/:limitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLimitRequest.mapFields(pick(["limitId", "farmId"])),
    },
    input: GetLimitRequest,
    output: GetLimitResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getMonitorOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetMonitor",
    method: "GET",
    path: "/2023-10-12/monitors/:monitorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMonitorRequest.mapFields(pick(["monitorId"])),
    },
    input: GetMonitorRequest,
    output: GetMonitorResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getMonitorSettingsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetMonitorSettings",
    method: "GET",
    path: "/2023-10-12/monitors/:monitorId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMonitorSettingsRequest.mapFields(pick(["monitorId"])),
    },
    input: GetMonitorSettingsRequest,
    output: GetMonitorSettingsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetQueue",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueueRequest.mapFields(pick(["queueId", "farmId"])),
    },
    input: GetQueueRequest,
    output: GetQueueResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getQueueEnvironmentOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetQueueEnvironment",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/environments/:queueEnvironmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueueEnvironmentRequest.mapFields(
        pick(["queueId", "queueEnvironmentId", "farmId"]),
      ),
    },
    input: GetQueueEnvironmentRequest,
    output: GetQueueEnvironmentResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getQueueFleetAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetQueueFleetAssociation",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queue-fleet-associations/:queueId/:fleetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueueFleetAssociationRequest.mapFields(
        pick(["queueId", "farmId", "fleetId"]),
      ),
    },
    input: GetQueueFleetAssociationRequest,
    output: GetQueueFleetAssociationResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getQueueLimitAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetQueueLimitAssociation",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queue-limit-associations/:queueId/:limitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueueLimitAssociationRequest.mapFields(
        pick(["queueId", "limitId", "farmId"]),
      ),
    },
    input: GetQueueLimitAssociationRequest,
    output: GetQueueLimitAssociationResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetSession",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSessionRequest.mapFields(
        pick(["queueId", "jobId", "farmId", "sessionId"]),
      ),
    },
    input: GetSessionRequest,
    output: GetSessionResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getSessionActionOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetSessionAction",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/session-actions/:sessionActionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSessionActionRequest.mapFields(
        pick(["queueId", "jobId", "farmId", "sessionActionId"]),
      ),
    },
    input: GetSessionActionRequest,
    output: GetSessionActionResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getSessionsStatisticsAggregationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetSessionsStatisticsAggregation",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/sessions-statistics-aggregation",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSessionsStatisticsAggregationRequest.mapFields(
        pick(["farmId"]),
      ),
      query: GetSessionsStatisticsAggregationRequest.mapFields(
        pick(["nextToken", "maxResults", "aggregationId"]),
      ),
    },
    input: GetSessionsStatisticsAggregationRequest,
    output: GetSessionsStatisticsAggregationResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getStepOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetStep",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetStepRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
    },
    input: GetStepRequest,
    output: GetStepResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getStorageProfileOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetStorageProfile",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/storage-profiles/:storageProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetStorageProfileRequest.mapFields(
        pick(["storageProfileId", "farmId"]),
      ),
    },
    input: GetStorageProfileRequest,
    output: GetStorageProfileResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getStorageProfileForQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetStorageProfileForQueue",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/storage-profiles/:storageProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetStorageProfileForQueueRequest.mapFields(
        pick(["queueId", "storageProfileId", "farmId"]),
      ),
    },
    input: GetStorageProfileForQueueRequest,
    output: GetStorageProfileForQueueResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getTaskOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetTask",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId/tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTaskRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId", "taskId"]),
      ),
    },
    input: GetTaskRequest,
    output: GetTaskResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getVolumeOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetVolume",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/volumes/:volumeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetVolumeRequest.mapFields(
        pick(["volumeId", "farmId", "fleetId"]),
      ),
    },
    input: GetVolumeRequest,
    output: GetVolumeResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const getWorkerOperation = () =>
  ({
    hostPrefix: "management.",
    name: "GetWorker",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetWorkerRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
    },
    input: GetWorkerRequest,
    output: GetWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listAvailableMeteredProductsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListAvailableMeteredProducts",
    method: "GET",
    path: "/2023-10-12/metered-products",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAvailableMeteredProductsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAvailableMeteredProductsRequest,
    output: ListAvailableMeteredProductsResponseContent,
    errors: [
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
    ],
  }) as const;

const listBudgetsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListBudgets",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/budgets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListBudgetsRequest.mapFields(pick(["farmId"])),
      query: ListBudgetsRequest.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListBudgetsRequest,
    output: ListBudgetsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listFarmMembersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListFarmMembers",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/members",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListFarmMembersRequest.mapFields(pick(["farmId"])),
      query: ListFarmMembersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListFarmMembersRequest,
    output: ListFarmMembersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listFarmsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListFarms",
    method: "GET",
    path: "/2023-10-12/farms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListFarmsRequest.mapFields(
        pick(["nextToken", "maxResults", "principalId"]),
      ),
    },
    input: ListFarmsRequest,
    output: ListFarmsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listFleetMembersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListFleetMembers",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/members",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListFleetMembersRequest.mapFields(pick(["farmId", "fleetId"])),
      query: ListFleetMembersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListFleetMembersRequest,
    output: ListFleetMembersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listFleetsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListFleets",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListFleetsRequest.mapFields(pick(["farmId"])),
      query: ListFleetsRequest.mapFields(
        pick([
          "nextToken",
          "maxResults",
          "displayName",
          "principalId",
          "status",
        ]),
      ),
    },
    input: ListFleetsRequest,
    output: ListFleetsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listJobMembersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListJobMembers",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/members",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListJobMembersRequest.mapFields(
        pick(["queueId", "jobId", "farmId"]),
      ),
      query: ListJobMembersRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListJobMembersRequest,
    output: ListJobMembersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listJobParameterDefinitionsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListJobParameterDefinitions",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/parameter-definitions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListJobParameterDefinitionsRequest.mapFields(
        pick(["queueId", "jobId", "farmId"]),
      ),
      query: ListJobParameterDefinitionsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListJobParameterDefinitionsRequest,
    output: ListJobParameterDefinitionsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListJobs",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListJobsRequest.mapFields(pick(["queueId", "farmId"])),
      query: ListJobsRequest.mapFields(
        pick(["nextToken", "maxResults", "principalId"]),
      ),
    },
    input: ListJobsRequest,
    output: ListJobsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listLicenseEndpointsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListLicenseEndpoints",
    method: "GET",
    path: "/2023-10-12/license-endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListLicenseEndpointsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListLicenseEndpointsRequest,
    output: ListLicenseEndpointsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listLimitsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListLimits",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/limits",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLimitsRequest.mapFields(pick(["farmId"])),
      query: ListLimitsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListLimitsRequest,
    output: ListLimitsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listMembershipsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListMemberships",
    method: "GET",
    path: "/2023-10-12/memberships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListMembershipsRequest.mapFields(
        pick([
          "resourceTypes",
          "identityCenterRegion",
          "nextToken",
          "maxResults",
          "principalId",
          "identityStoreId",
        ]),
      ),
    },
    input: ListMembershipsRequest,
    output: ListMembershipsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listMeteredProductsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListMeteredProducts",
    method: "GET",
    path: "/2023-10-12/license-endpoints/:licenseEndpointId/metered-products",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListMeteredProductsRequest.mapFields(pick(["licenseEndpointId"])),
      query: ListMeteredProductsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListMeteredProductsRequest,
    output: ListMeteredProductsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listMonitorsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListMonitors",
    method: "GET",
    path: "/2023-10-12/monitors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListMonitorsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListMonitorsRequest,
    output: ListMonitorsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listQueueEnvironmentsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListQueueEnvironments",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/environments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueueEnvironmentsRequest.mapFields(
        pick(["queueId", "farmId"]),
      ),
      query: ListQueueEnvironmentsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListQueueEnvironmentsRequest,
    output: ListQueueEnvironmentsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listQueueFleetAssociationsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListQueueFleetAssociations",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queue-fleet-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueueFleetAssociationsRequest.mapFields(pick(["farmId"])),
      query: ListQueueFleetAssociationsRequest.mapFields(
        pick(["queueId", "nextToken", "maxResults", "fleetId"]),
      ),
    },
    input: ListQueueFleetAssociationsRequest,
    output: ListQueueFleetAssociationsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
    ],
  }) as const;

const listQueueLimitAssociationsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListQueueLimitAssociations",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queue-limit-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueueLimitAssociationsRequest.mapFields(pick(["farmId"])),
      query: ListQueueLimitAssociationsRequest.mapFields(
        pick(["queueId", "nextToken", "maxResults", "limitId"]),
      ),
    },
    input: ListQueueLimitAssociationsRequest,
    output: ListQueueLimitAssociationsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
    ],
  }) as const;

const listQueueMembersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListQueueMembers",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/members",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueueMembersRequest.mapFields(pick(["queueId", "farmId"])),
      query: ListQueueMembersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListQueueMembersRequest,
    output: ListQueueMembersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listQueuesOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListQueues",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueuesRequest.mapFields(pick(["farmId"])),
      query: ListQueuesRequest.mapFields(
        pick(["nextToken", "maxResults", "principalId", "status"]),
      ),
    },
    input: ListQueuesRequest,
    output: ListQueuesResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listSessionActionsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListSessionActions",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/session-actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSessionActionsRequest.mapFields(
        pick(["queueId", "jobId", "farmId"]),
      ),
      query: ListSessionActionsRequest.mapFields(
        pick(["nextToken", "maxResults", "sessionId", "taskId"]),
      ),
    },
    input: ListSessionActionsRequest,
    output: ListSessionActionsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListSessions",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSessionsRequest.mapFields(
        pick(["queueId", "jobId", "farmId"]),
      ),
      query: ListSessionsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listSessionsForWorkerOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListSessionsForWorker",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSessionsForWorkerRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
      query: ListSessionsForWorkerRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListSessionsForWorkerRequest,
    output: ListSessionsForWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listStepConsumersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListStepConsumers",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId/consumers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListStepConsumersRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      query: ListStepConsumersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListStepConsumersRequest,
    output: ListStepConsumersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listStepDependenciesOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListStepDependencies",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId/dependencies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListStepDependenciesRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      query: ListStepDependenciesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListStepDependenciesRequest,
    output: ListStepDependenciesResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listStepsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListSteps",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListStepsRequest.mapFields(pick(["queueId", "jobId", "farmId"])),
      query: ListStepsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListStepsRequest,
    output: ListStepsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listStorageProfilesOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListStorageProfiles",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/storage-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListStorageProfilesRequest.mapFields(pick(["farmId"])),
      query: ListStorageProfilesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListStorageProfilesRequest,
    output: ListStorageProfilesResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listStorageProfilesForQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListStorageProfilesForQueue",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/storage-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListStorageProfilesForQueueRequest.mapFields(
        pick(["queueId", "farmId"]),
      ),
      query: ListStorageProfilesForQueueRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListStorageProfilesForQueueRequest,
    output: ListStorageProfilesForQueueResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListTagsForResource",
    method: "GET",
    path: "/2023-10-12/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listTasksOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListTasks",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTasksRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      query: ListTasksRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListTasksRequest,
    output: ListTasksResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listVolumesOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListVolumes",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/volumes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListVolumesRequest.mapFields(pick(["farmId", "fleetId"])),
      query: ListVolumesRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListVolumesRequest,
    output: ListVolumesResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const listWorkersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "ListWorkers",
    method: "GET",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListWorkersRequest.mapFields(pick(["farmId", "fleetId"])),
      query: ListWorkersRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListWorkersRequest,
    output: ListWorkersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const putMeteredProductOperation = () =>
  ({
    hostPrefix: "management.",
    name: "PutMeteredProduct",
    method: "PUT",
    path: "/2023-10-12/license-endpoints/:licenseEndpointId/metered-products/:productId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutMeteredProductRequest.mapFields(
        pick(["productId", "licenseEndpointId"]),
      ),
    },
    input: PutMeteredProductRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const searchJobsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "SearchJobs",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/search/jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchJobsRequest.mapFields(pick(["farmId"])),
      payload: SearchJobsRequest.mapFields(
        pick([
          "queueIds",
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "sortExpressions",
        ]),
      ),
    },
    input: SearchJobsRequest,
    output: SearchJobsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const searchStepsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "SearchSteps",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/search/steps",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchStepsRequest.mapFields(pick(["farmId"])),
      payload: SearchStepsRequest.mapFields(
        pick([
          "queueIds",
          "jobId",
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "sortExpressions",
        ]),
      ),
    },
    input: SearchStepsRequest,
    output: SearchStepsResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const searchTasksOperation = () =>
  ({
    hostPrefix: "management.",
    name: "SearchTasks",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/search/tasks",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchTasksRequest.mapFields(pick(["farmId"])),
      payload: SearchTasksRequest.mapFields(
        pick([
          "queueIds",
          "jobId",
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "sortExpressions",
        ]),
      ),
    },
    input: SearchTasksRequest,
    output: SearchTasksResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const searchWorkersOperation = () =>
  ({
    hostPrefix: "management.",
    name: "SearchWorkers",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/search/workers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchWorkersRequest.mapFields(pick(["farmId"])),
      payload: SearchWorkersRequest.mapFields(
        pick([
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "fleetIds",
          "sortExpressions",
        ]),
      ),
    },
    input: SearchWorkersRequest,
    output: SearchWorkersResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const startSessionsStatisticsAggregationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "StartSessionsStatisticsAggregation",
    method: "POST",
    path: "/2023-10-12/farms/:farmId/sessions-statistics-aggregation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartSessionsStatisticsAggregationRequest.mapFields(
        pick(["farmId"]),
      ),
      payload: StartSessionsStatisticsAggregationRequest.mapFields(
        pick([
          "period",
          "timezone",
          "startTime",
          "endTime",
          "groupBy",
          "resourceIds",
          "statistics",
        ]),
      ),
    },
    input: StartSessionsStatisticsAggregationRequest,
    output: StartSessionsStatisticsAggregationResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "management.",
    name: "TagResource",
    method: "POST",
    path: "/2023-10-12/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UntagResource",
    method: "DELETE",
    path: "/2023-10-12/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateBudgetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateBudget",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/budgets/:budgetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBudgetRequest.mapFields(pick(["farmId", "budgetId"])),
      headers: UpdateBudgetRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateBudgetRequest.mapFields(
        pick([
          "actionsToAdd",
          "schedule",
          "approximateDollarLimit",
          "displayName",
          "description",
          "actionsToRemove",
          "status",
        ]),
      ),
    },
    input: UpdateBudgetRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateFarmOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateFarm",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFarmRequest.mapFields(pick(["farmId"])),
      payload: UpdateFarmRequest.mapFields(
        pick(["displayName", "description", "costScaleFactor"]),
      ),
    },
    input: UpdateFarmRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateFleetOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateFleet",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFleetRequest.mapFields(pick(["farmId", "fleetId"])),
      headers: UpdateFleetRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateFleetRequest.mapFields(
        pick([
          "minWorkerCount",
          "configuration",
          "displayName",
          "roleArn",
          "description",
          "maxWorkerCount",
          "hostConfiguration",
        ]),
      ),
    },
    input: UpdateFleetRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorServiceQuotaExceededException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateJobOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateJob",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateJobRequest.mapFields(pick(["queueId", "jobId", "farmId"])),
      headers: UpdateJobRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateJobRequest.mapFields(
        pick([
          "lifecycleStatus",
          "targetTaskRunStatus",
          "maxRetriesPerTask",
          "name",
          "maxWorkerCount",
          "description",
          "priority",
          "maxFailedTasksCount",
        ]),
      ),
    },
    input: UpdateJobRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateLimitOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateLimit",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/limits/:limitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateLimitRequest.mapFields(pick(["limitId", "farmId"])),
      payload: UpdateLimitRequest.mapFields(
        pick(["displayName", "description", "maxCount"]),
      ),
    },
    input: UpdateLimitRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateMonitorOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateMonitor",
    method: "PATCH",
    path: "/2023-10-12/monitors/:monitorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMonitorRequest.mapFields(pick(["monitorId"])),
      payload: UpdateMonitorRequest.mapFields(
        pick(["displayName", "roleArn", "subdomain"]),
      ),
    },
    input: UpdateMonitorRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateMonitorSettingsOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateMonitorSettings",
    method: "PATCH",
    path: "/2023-10-12/monitors/:monitorId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMonitorSettingsRequest.mapFields(pick(["monitorId"])),
      payload: UpdateMonitorSettingsRequest.mapFields(pick(["settings"])),
    },
    input: UpdateMonitorSettingsRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateQueueOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateQueue",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queues/:queueId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueRequest.mapFields(pick(["queueId", "farmId"])),
      headers: UpdateQueueRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateQueueRequest.mapFields(
        pick([
          "allowedStorageProfileIdsToRemove",
          "allowedStorageProfileIdsToAdd",
          "displayName",
          "jobAttachmentSettings",
          "schedulingConfiguration",
          "description",
          "defaultBudgetAction",
          "requiredFileSystemLocationNamesToAdd",
          "requiredFileSystemLocationNamesToRemove",
          "jobRunAsUser",
          "roleArn",
        ]),
      ),
    },
    input: UpdateQueueRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateQueueEnvironmentOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateQueueEnvironment",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/environments/:queueEnvironmentId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueEnvironmentRequest.mapFields(
        pick(["queueId", "queueEnvironmentId", "farmId"]),
      ),
      headers: UpdateQueueEnvironmentRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateQueueEnvironmentRequest.mapFields(
        pick(["templateType", "template", "priority"]),
      ),
    },
    input: UpdateQueueEnvironmentRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateQueueFleetAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateQueueFleetAssociation",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queue-fleet-associations/:queueId/:fleetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueFleetAssociationRequest.mapFields(
        pick(["queueId", "farmId", "fleetId"]),
      ),
      payload: UpdateQueueFleetAssociationRequest.mapFields(pick(["status"])),
    },
    input: UpdateQueueFleetAssociationRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateQueueLimitAssociationOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateQueueLimitAssociation",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queue-limit-associations/:queueId/:limitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueLimitAssociationRequest.mapFields(
        pick(["queueId", "limitId", "farmId"]),
      ),
      payload: UpdateQueueLimitAssociationRequest.mapFields(pick(["status"])),
    },
    input: UpdateQueueLimitAssociationRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateSessionOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateSession",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/sessions/:sessionId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSessionRequest.mapFields(
        pick(["queueId", "jobId", "farmId", "sessionId"]),
      ),
      headers: UpdateSessionRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateSessionRequest.mapFields(pick(["targetLifecycleStatus"])),
    },
    input: UpdateSessionRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateStepOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateStep",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateStepRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      headers: UpdateStepRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateStepRequest.mapFields(pick(["targetTaskRunStatus"])),
    },
    input: UpdateStepRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateStorageProfileOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateStorageProfile",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/storage-profiles/:storageProfileId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateStorageProfileRequest.mapFields(
        pick(["storageProfileId", "farmId"]),
      ),
      headers: UpdateStorageProfileRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateStorageProfileRequest.mapFields(
        pick([
          "fileSystemLocationsToAdd",
          "fileSystemLocationsToRemove",
          "osFamily",
          "displayName",
        ]),
      ),
    },
    input: UpdateStorageProfileRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateTaskOperation = () =>
  ({
    hostPrefix: "management.",
    name: "UpdateTask",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/queues/:queueId/jobs/:jobId/steps/:stepId/tasks/:taskId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTaskRequest.mapFields(
        pick(["queueId", "jobId", "stepId", "farmId", "taskId"]),
      ),
      headers: UpdateTaskRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: UpdateTaskRequest.mapFields(pick(["targetRunStatus"])),
    },
    input: UpdateTaskRequest,
    output: Empty(200),
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateWorkerOperation = () =>
  ({
    hostPrefix: "scheduling.",
    name: "UpdateWorker",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkerRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
      payload: UpdateWorkerRequest.mapFields(
        pick(["capabilities", "hostProperties", "status"]),
      ),
    },
    input: UpdateWorkerRequest,
    output: UpdateWorkerResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

const updateWorkerScheduleOperation = () =>
  ({
    hostPrefix: "scheduling.",
    name: "UpdateWorkerSchedule",
    method: "PATCH",
    path: "/2023-10-12/farms/:farmId/fleets/:fleetId/workers/:workerId/schedule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkerScheduleRequest.mapFields(
        pick(["workerId", "farmId", "fleetId"]),
      ),
      payload: UpdateWorkerScheduleRequest.mapFields(
        pick(["updatedSessionActions"]),
      ),
    },
    input: UpdateWorkerScheduleRequest,
    output: UpdateWorkerScheduleResponseContent,
    errors: [
      deadlineErrorAccessDeniedException,
      deadlineErrorConflictException,
      deadlineErrorInternalServerErrorException,
      deadlineErrorResourceNotFoundException,
      deadlineErrorThrottlingException,
      deadlineErrorValidationException,
    ],
  }) as const;

/** Assigns a farm membership level to a member. Success means AWS accepted the request. */
export const makeAssociateMemberToFarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToFarmOperation()),
  );

/** Assigns a fleet membership level to a member. Success means AWS accepted the request. */
export const makeAssociateMemberToFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToFleetOperation()),
  );

/** Assigns a job membership level to a member Success means AWS accepted the request. */
export const makeAssociateMemberToJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToJobOperation()),
  );

/** Assigns a queue membership level to a member Success means AWS accepted the request. */
export const makeAssociateMemberToQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToQueueOperation()),
  );

/** Get Amazon Web Services credentials from the fleet role. The IAM permissions of the credentials are scoped down to have read-only access. */
export const makeAssumeFleetRoleForRead = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeFleetRoleForReadOperation()),
  );

/** Get credentials from the fleet role for a worker. */
export const makeAssumeFleetRoleForWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeFleetRoleForWorkerOperation()),
  );

/** Gets Amazon Web Services credentials from the queue role. The IAM permissions of the credentials are scoped down to have read-only access. */
export const makeAssumeQueueRoleForRead = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeQueueRoleForReadOperation()),
  );

/** Allows a user to assume a role for a queue. */
export const makeAssumeQueueRoleForUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeQueueRoleForUserOperation()),
  );

/** Allows a worker to assume a queue role. */
export const makeAssumeQueueRoleForWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeQueueRoleForWorkerOperation()),
  );

/** Retrieves multiple jobs in a single request. This is a batch version of the GetJob API. The result of getting each job is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetJobOperation()),
  );

/** Get batched job details for a worker. */
export const makeBatchGetJobEntity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetJobEntityOperation()),
  );

/** Retrieves multiple sessions in a single request. This is a batch version of the GetSession API. The result of getting each session is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetSessionOperation()),
  );

/** Retrieves multiple session actions in a single request. This is a batch version of the GetSessionAction API. The result of getting each session action is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetSessionAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetSessionActionOperation()),
  );

/** Retrieves multiple steps in a single request. This is a batch version of the GetStep API. The result of getting each step is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetStepOperation()),
  );

/** Retrieves multiple tasks in a single request. This is a batch version of the GetTask API. The result of getting each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetTaskOperation()),
  );

/** Retrieves multiple workers in a single request. This is a batch version of the GetWorker API. The result of getting each worker is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetWorkerOperation()),
  );

/** Updates multiple jobs in a single request. This is a batch version of the UpdateJob API. */
export const makeBatchUpdateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchUpdateJobOperation()),
  );

/** Updates multiple tasks in a single request. This is a batch version of the UpdateTask API. The result of updating each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchUpdateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchUpdateTaskOperation()),
  );

/** Copies a job template to an Amazon S3 bucket. */
export const makeCopyJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(copyJobTemplateOperation()),
  );

/** Creates a budget to set spending thresholds for your rendering activity. */
export const makeCreateBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createBudgetOperation()),
  );

/** Creates a farm to allow space for queues and fleets. Farms are the space where the components of your renders gather and are pieced together in the cloud. Farms contain budgets and allow you to enforce permissions. Deadline Cloud farms are a useful container for large projects. */
export const makeCreateFarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createFarmOperation()),
  );

/** Creates a fleet. Fleets gather information relating to compute, or capacity, for renders within your farms. You can choose to manage your own capacity or opt to have fleets fully managed by Deadline Cloud. */
export const makeCreateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createFleetOperation()),
  );

/** Creates a job. A job is a set of instructions that Deadline Cloud uses to schedule and run work on available workers. For more information, see Deadline Cloud jobs. */
export const makeCreateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createJobOperation()),
  );

/** Creates a license endpoint to integrate your various licensed software used for rendering on Deadline Cloud. */
export const makeCreateLicenseEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createLicenseEndpointOperation()),
  );

/** Creates a limit that manages the distribution of shared resources, such as floating licenses. A limit can throttle work assignments, help manage workloads, and track current usage. Before you use a limit, you must associate the limit with one or more queues. */
export const makeCreateLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createLimitOperation()),
  );

/** Creates an Amazon Web Services Deadline Cloud monitor that you can use to view your farms, queues, and fleets. After you submit a job, you can track the progress of the tasks and steps that make up the job, and then download the job's results. */
export const makeCreateMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createMonitorOperation()),
  );

/** Creates a queue to coordinate the order in which jobs run on a farm. A queue can also specify where to pull resources and indicate where to output completed jobs. */
export const makeCreateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueOperation()),
  );

/** Creates an environment for a queue that defines how jobs in the queue run. */
export const makeCreateQueueEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueEnvironmentOperation()),
  );

/** Creates an association between a queue and a fleet. Success means AWS accepted the request. */
export const makeCreateQueueFleetAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueFleetAssociationOperation()),
  );

/** Associates a limit with a particular queue. After the limit is associated, all workers for jobs that specify the limit associated with the queue are subject to the limit. You can't associate two limits with the same amountRequirementName to the same queue. Success means AWS accepted the request. */
export const makeCreateQueueLimitAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueLimitAssociationOperation()),
  );

/** Creates a storage profile that specifies the operating system, file type, and file location of resources used on a farm. */
export const makeCreateStorageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createStorageProfileOperation()),
  );

/** Creates a worker. A worker tells your instance how much processing power (vCPU), and memory (GiB) you'll need to assemble the digital assets held within a particular instance. You can specify certain instance types to use, or let the worker know which instances types to exclude. */
export const makeCreateWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createWorkerOperation()),
  );

/** Deletes a budget. Success means AWS accepted the request. */
export const makeDeleteBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteBudgetOperation()),
  );

/** Deletes a farm. Success means AWS accepted the request. */
export const makeDeleteFarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteFarmOperation()),
  );

/** Deletes a fleet. Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteFleetOperation()),
  );

/** Deletes a license endpoint. Success means AWS accepted the request. */
export const makeDeleteLicenseEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteLicenseEndpointOperation()),
  );

/** Removes a limit from the specified farm. Before you delete a limit you must use the DeleteQueueLimitAssociation operation to remove the association with any queues. Success means AWS accepted the request. */
export const makeDeleteLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteLimitOperation()),
  );

/** Deletes a metered product. Success means AWS accepted the request. */
export const makeDeleteMeteredProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteMeteredProductOperation()),
  );

/** Removes a Deadline Cloud monitor. After you delete a monitor, you can create a new one and attach farms to the monitor. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteMonitorOperation()),
  );

/** Deletes a queue. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueOperation()),
  );

/** Deletes a queue environment. Success means AWS accepted the request. */
export const makeDeleteQueueEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueEnvironmentOperation()),
  );

/** Deletes a queue-fleet association. Success means AWS accepted the request. */
export const makeDeleteQueueFleetAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueFleetAssociationOperation()),
  );

/** Removes the association between a queue and a limit. You must use the UpdateQueueLimitAssociation operation to set the status to STOP_LIMIT_USAGE_AND_COMPLETE_TASKS or STOP_LIMIT_USAGE_AND_CANCEL_TASKS. The status does not change immediately. Use the GetQueueLimitAssociation operation to see if the status changed to STOPPED before deleting the association. Success means AWS accepted the request. */
export const makeDeleteQueueLimitAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueLimitAssociationOperation()),
  );

/** Deletes a storage profile. Success means AWS accepted the request. */
export const makeDeleteStorageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteStorageProfileOperation()),
  );

/** Deletes a persistent volume. Success means AWS accepted the request. */
export const makeDeleteVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteVolumeOperation()),
  );

/** Deletes a worker. Success means AWS accepted the request. */
export const makeDeleteWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteWorkerOperation()),
  );

/** Disassociates a member from a farm. Success means AWS accepted the request. */
export const makeDisassociateMemberFromFarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromFarmOperation()),
  );

/** Disassociates a member from a fleet. Success means AWS accepted the request. */
export const makeDisassociateMemberFromFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromFleetOperation()),
  );

/** Disassociates a member from a job. Success means AWS accepted the request. */
export const makeDisassociateMemberFromJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromJobOperation()),
  );

/** Disassociates a member from a queue. Success means AWS accepted the request. */
export const makeDisassociateMemberFromQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromQueueOperation()),
  );

/** Get a budget. */
export const makeGetBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getBudgetOperation()),
  );

/** Get a farm. */
export const makeGetFarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getFarmOperation()),
  );

/** Get a fleet. */
export const makeGetFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getFleetOperation()),
  );

/** Gets a Deadline Cloud job. */
export const makeGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getJobOperation()),
  );

/** Gets a licence endpoint. */
export const makeGetLicenseEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getLicenseEndpointOperation()),
  );

/** Gets information about a specific limit. */
export const makeGetLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getLimitOperation()),
  );

/** Gets information about the specified monitor. */
export const makeGetMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getMonitorOperation()),
  );

/** Gets the settings for a Deadline Cloud monitor. */
export const makeGetMonitorSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getMonitorSettingsOperation()),
  );

/** Gets a queue. */
export const makeGetQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueOperation()),
  );

/** Gets a queue environment. */
export const makeGetQueueEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueEnvironmentOperation()),
  );

/** Gets a queue-fleet association. */
export const makeGetQueueFleetAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueFleetAssociationOperation()),
  );

/** Gets information about a specific association between a queue and a limit. */
export const makeGetQueueLimitAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueLimitAssociationOperation()),
  );

/** Gets a session. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getSessionOperation()),
  );

/** Gets a session action for the job. */
export const makeGetSessionAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getSessionActionOperation()),
  );

/** Gets a set of statistics for queues or farms. Before you can call the GetSessionStatisticsAggregation operation, you must first call the StartSessionsStatisticsAggregation operation. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation. This call returns one page. Use getSessionsStatisticsAggregationPages to read subsequent pages. */
export const makeGetSessionsStatisticsAggregation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(
      getSessionsStatisticsAggregationOperation(),
    ),
  );

/** Gets a step. */
export const makeGetStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getStepOperation()),
  );

/** Gets a storage profile. */
export const makeGetStorageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getStorageProfileOperation()),
  );

/** Gets a storage profile for a queue. */
export const makeGetStorageProfileForQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getStorageProfileForQueueOperation()),
  );

/** Gets a task. */
export const makeGetTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getTaskOperation()),
  );

/** Gets a persistent volume. */
export const makeGetVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getVolumeOperation()),
  );

/** Gets a worker. */
export const makeGetWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getWorkerOperation()),
  );

/** A list of the available metered products. This call returns one page. Use listAvailableMeteredProductsPages to read subsequent pages. */
export const makeListAvailableMeteredProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listAvailableMeteredProductsOperation()),
  );

/** A list of budgets in a farm. This call returns one page. Use listBudgetsPages to read subsequent pages. */
export const makeListBudgets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listBudgetsOperation()),
  );

/** Lists the members of a farm. This call returns one page. Use listFarmMembersPages to read subsequent pages. */
export const makeListFarmMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFarmMembersOperation()),
  );

/** Lists farms. This call returns one page. Use listFarmsPages to read subsequent pages. */
export const makeListFarms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFarmsOperation()),
  );

/** Lists fleet members. This call returns one page. Use listFleetMembersPages to read subsequent pages. */
export const makeListFleetMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFleetMembersOperation()),
  );

/** Lists fleets. This call returns one page. Use listFleetsPages to read subsequent pages. */
export const makeListFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFleetsOperation()),
  );

/** Lists members on a job. This call returns one page. Use listJobMembersPages to read subsequent pages. */
export const makeListJobMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listJobMembersOperation()),
  );

/** Lists parameter definitions of a job. This call returns one page. Use listJobParameterDefinitionsPages to read subsequent pages. */
export const makeListJobParameterDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listJobParameterDefinitionsOperation()),
  );

/** Lists jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listJobsOperation()),
  );

/** Lists license endpoints. This call returns one page. Use listLicenseEndpointsPages to read subsequent pages. */
export const makeListLicenseEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listLicenseEndpointsOperation()),
  );

/** Gets a list of limits defined in the specified farm. This call returns one page. Use listLimitsPages to read subsequent pages. */
export const makeListLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listLimitsOperation()),
  );

/** Lists the Deadline Cloud resource memberships associated with a specified IAM Identity Center principal, optionally filtered by the requested resource types. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listMembershipsOperation()),
  );

/** Lists metered products. This call returns one page. Use listMeteredProductsPages to read subsequent pages. */
export const makeListMeteredProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listMeteredProductsOperation()),
  );

/** Gets a list of your monitors in Deadline Cloud. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listMonitorsOperation()),
  );

/** Lists queue environments. This call returns one page. Use listQueueEnvironmentsPages to read subsequent pages. */
export const makeListQueueEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueEnvironmentsOperation()),
  );

/** Lists queue-fleet associations. This call returns one page. Use listQueueFleetAssociationsPages to read subsequent pages. */
export const makeListQueueFleetAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueFleetAssociationsOperation()),
  );

/** Gets a list of the associations between queues and limits defined in a farm. This call returns one page. Use listQueueLimitAssociationsPages to read subsequent pages. */
export const makeListQueueLimitAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueLimitAssociationsOperation()),
  );

/** Lists the members in a queue. This call returns one page. Use listQueueMembersPages to read subsequent pages. */
export const makeListQueueMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueMembersOperation()),
  );

/** Lists queues. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueuesOperation()),
  );

/** Lists session actions. This call returns one page. Use listSessionActionsPages to read subsequent pages. */
export const makeListSessionActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listSessionActionsOperation()),
  );

/** Lists sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listSessionsOperation()),
  );

/** Lists sessions for a worker. This call returns one page. Use listSessionsForWorkerPages to read subsequent pages. */
export const makeListSessionsForWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listSessionsForWorkerOperation()),
  );

/** Lists step consumers. This call returns one page. Use listStepConsumersPages to read subsequent pages. */
export const makeListStepConsumers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStepConsumersOperation()),
  );

/** Lists the dependencies for a step. This call returns one page. Use listStepDependenciesPages to read subsequent pages. */
export const makeListStepDependencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStepDependenciesOperation()),
  );

/** Lists steps for a job. This call returns one page. Use listStepsPages to read subsequent pages. */
export const makeListSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStepsOperation()),
  );

/** Lists storage profiles. This call returns one page. Use listStorageProfilesPages to read subsequent pages. */
export const makeListStorageProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStorageProfilesOperation()),
  );

/** Lists storage profiles for a queue. This call returns one page. Use listStorageProfilesForQueuePages to read subsequent pages. */
export const makeListStorageProfilesForQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStorageProfilesForQueueOperation()),
  );

/** Lists tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listTagsForResourceOperation()),
  );

/** Lists tasks for a job. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listTasksOperation()),
  );

/** Lists the persistent volumes in a fleet. This call returns one page. Use listVolumesPages to read subsequent pages. */
export const makeListVolumes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listVolumesOperation()),
  );

/** Lists workers. This call returns one page. Use listWorkersPages to read subsequent pages. */
export const makeListWorkers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listWorkersOperation()),
  );

/** Adds a metered product. Success means AWS accepted the request. */
export const makePutMeteredProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(putMeteredProductOperation()),
  );

/** Searches for jobs. */
export const makeSearchJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchJobsOperation()),
  );

/** Searches for steps. */
export const makeSearchSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchStepsOperation()),
  );

/** Searches for tasks. */
export const makeSearchTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchTasksOperation()),
  );

/** Searches for workers. */
export const makeSearchWorkers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchWorkersOperation()),
  );

/** Starts an asynchronous request for getting aggregated statistics about queues and farms. Get the statistics using the GetSessionsStatisticsAggregation operation. You can only have one running aggregation for your Deadline Cloud farm. Call the GetSessionsStatisticsAggregation operation and check the status field to see if an aggregation is running. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation. */
export const makeStartSessionsStatisticsAggregation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(
      startSessionsStatisticsAggregationOperation(),
    ),
  );

/** Tags a resource using the resource's ARN and desired tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(tagResourceOperation()),
  );

/** Removes a tag from a resource using the resource's ARN and tag to remove. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(untagResourceOperation()),
  );

/** Updates a budget that sets spending thresholds for rendering activity. Success means AWS accepted the request. */
export const makeUpdateBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateBudgetOperation()),
  );

/** Updates a farm. Success means AWS accepted the request. */
export const makeUpdateFarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateFarmOperation()),
  );

/** Updates a fleet. Success means AWS accepted the request. */
export const makeUpdateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateFleetOperation()),
  );

/** Updates a job. Success means AWS accepted the request. */
export const makeUpdateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateJobOperation()),
  );

/** Updates the properties of the specified limit. Success means AWS accepted the request. */
export const makeUpdateLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateLimitOperation()),
  );

/** Modifies the settings for a Deadline Cloud monitor. You can modify one or all of the settings when you call UpdateMonitor. Success means AWS accepted the request. */
export const makeUpdateMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateMonitorOperation()),
  );

/** Updates the settings for a Deadline Cloud monitor. Keys present in the request are upserted; keys absent are left unchanged. Send an empty string value to delete a key. Success means AWS accepted the request. */
export const makeUpdateMonitorSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateMonitorSettingsOperation()),
  );

/** Updates a queue. Success means AWS accepted the request. */
export const makeUpdateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueOperation()),
  );

/** Updates the queue environment. Success means AWS accepted the request. */
export const makeUpdateQueueEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueEnvironmentOperation()),
  );

/** Updates a queue-fleet association. Success means AWS accepted the request. */
export const makeUpdateQueueFleetAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueFleetAssociationOperation()),
  );

/** Updates the status of the queue. If you set the status to one of the STOP_LIMIT_USAGE* values, there will be a delay before the status transitions to the STOPPED state. Success means AWS accepted the request. */
export const makeUpdateQueueLimitAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueLimitAssociationOperation()),
  );

/** Updates a session. Success means AWS accepted the request. */
export const makeUpdateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateSessionOperation()),
  );

/** Updates a step. Success means AWS accepted the request. */
export const makeUpdateStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateStepOperation()),
  );

/** Updates a storage profile. Success means AWS accepted the request. */
export const makeUpdateStorageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateStorageProfileOperation()),
  );

/** Updates a task. Success means AWS accepted the request. */
export const makeUpdateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateTaskOperation()),
  );

/** Updates a worker. */
export const makeUpdateWorker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateWorkerOperation()),
  );

/** Updates the schedule for a worker. */
export const makeUpdateWorkerSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateWorkerScheduleOperation()),
  );

/** The makedeadlineClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makedeadlineClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(deadlineService);
  const bindOperationPages = aws.bindOperationPages(deadlineService);
  const getSessionsStatisticsAggregationOperationDefinition =
    getSessionsStatisticsAggregationOperation();
  const listAvailableMeteredProductsOperationDefinition =
    listAvailableMeteredProductsOperation();
  const listBudgetsOperationDefinition = listBudgetsOperation();
  const listFarmMembersOperationDefinition = listFarmMembersOperation();
  const listFarmsOperationDefinition = listFarmsOperation();
  const listFleetMembersOperationDefinition = listFleetMembersOperation();
  const listFleetsOperationDefinition = listFleetsOperation();
  const listJobMembersOperationDefinition = listJobMembersOperation();
  const listJobParameterDefinitionsOperationDefinition =
    listJobParameterDefinitionsOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listLicenseEndpointsOperationDefinition =
    listLicenseEndpointsOperation();
  const listLimitsOperationDefinition = listLimitsOperation();
  const listMembershipsOperationDefinition = listMembershipsOperation();
  const listMeteredProductsOperationDefinition = listMeteredProductsOperation();
  const listMonitorsOperationDefinition = listMonitorsOperation();
  const listQueueEnvironmentsOperationDefinition =
    listQueueEnvironmentsOperation();
  const listQueueFleetAssociationsOperationDefinition =
    listQueueFleetAssociationsOperation();
  const listQueueLimitAssociationsOperationDefinition =
    listQueueLimitAssociationsOperation();
  const listQueueMembersOperationDefinition = listQueueMembersOperation();
  const listQueuesOperationDefinition = listQueuesOperation();
  const listSessionActionsOperationDefinition = listSessionActionsOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  const listSessionsForWorkerOperationDefinition =
    listSessionsForWorkerOperation();
  const listStepConsumersOperationDefinition = listStepConsumersOperation();
  const listStepDependenciesOperationDefinition =
    listStepDependenciesOperation();
  const listStepsOperationDefinition = listStepsOperation();
  const listStorageProfilesOperationDefinition = listStorageProfilesOperation();
  const listStorageProfilesForQueueOperationDefinition =
    listStorageProfilesForQueueOperation();
  const listTasksOperationDefinition = listTasksOperation();
  const listVolumesOperationDefinition = listVolumesOperation();
  const listWorkersOperationDefinition = listWorkersOperation();
  return {
    /** Assigns a farm membership level to a member. Success means AWS accepted the request. */
    associateMemberToFarm: bindOperation(associateMemberToFarmOperation()),
    /** Assigns a fleet membership level to a member. Success means AWS accepted the request. */
    associateMemberToFleet: bindOperation(associateMemberToFleetOperation()),
    /** Assigns a job membership level to a member Success means AWS accepted the request. */
    associateMemberToJob: bindOperation(associateMemberToJobOperation()),
    /** Assigns a queue membership level to a member Success means AWS accepted the request. */
    associateMemberToQueue: bindOperation(associateMemberToQueueOperation()),
    /** Get Amazon Web Services credentials from the fleet role. The IAM permissions of the credentials are scoped down to have read-only access. */
    assumeFleetRoleForRead: bindOperation(assumeFleetRoleForReadOperation()),
    /** Get credentials from the fleet role for a worker. */
    assumeFleetRoleForWorker: bindOperation(
      assumeFleetRoleForWorkerOperation(),
    ),
    /** Gets Amazon Web Services credentials from the queue role. The IAM permissions of the credentials are scoped down to have read-only access. */
    assumeQueueRoleForRead: bindOperation(assumeQueueRoleForReadOperation()),
    /** Allows a user to assume a role for a queue. */
    assumeQueueRoleForUser: bindOperation(assumeQueueRoleForUserOperation()),
    /** Allows a worker to assume a queue role. */
    assumeQueueRoleForWorker: bindOperation(
      assumeQueueRoleForWorkerOperation(),
    ),
    /** Retrieves multiple jobs in a single request. This is a batch version of the GetJob API. The result of getting each job is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchGetJob: bindOperation(batchGetJobOperation()),
    /** Get batched job details for a worker. */
    batchGetJobEntity: bindOperation(batchGetJobEntityOperation()),
    /** Retrieves multiple sessions in a single request. This is a batch version of the GetSession API. The result of getting each session is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchGetSession: bindOperation(batchGetSessionOperation()),
    /** Retrieves multiple session actions in a single request. This is a batch version of the GetSessionAction API. The result of getting each session action is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchGetSessionAction: bindOperation(batchGetSessionActionOperation()),
    /** Retrieves multiple steps in a single request. This is a batch version of the GetStep API. The result of getting each step is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchGetStep: bindOperation(batchGetStepOperation()),
    /** Retrieves multiple tasks in a single request. This is a batch version of the GetTask API. The result of getting each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchGetTask: bindOperation(batchGetTaskOperation()),
    /** Retrieves multiple workers in a single request. This is a batch version of the GetWorker API. The result of getting each worker is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchGetWorker: bindOperation(batchGetWorkerOperation()),
    /** Updates multiple jobs in a single request. This is a batch version of the UpdateJob API. */
    batchUpdateJob: bindOperation(batchUpdateJobOperation()),
    /** Updates multiple tasks in a single request. This is a batch version of the UpdateTask API. The result of updating each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
    batchUpdateTask: bindOperation(batchUpdateTaskOperation()),
    /** Copies a job template to an Amazon S3 bucket. */
    copyJobTemplate: bindOperation(copyJobTemplateOperation()),
    /** Creates a budget to set spending thresholds for your rendering activity. */
    createBudget: bindOperation(createBudgetOperation()),
    /** Creates a farm to allow space for queues and fleets. Farms are the space where the components of your renders gather and are pieced together in the cloud. Farms contain budgets and allow you to enforce permissions. Deadline Cloud farms are a useful container for large projects. */
    createFarm: bindOperation(createFarmOperation()),
    /** Creates a fleet. Fleets gather information relating to compute, or capacity, for renders within your farms. You can choose to manage your own capacity or opt to have fleets fully managed by Deadline Cloud. */
    createFleet: bindOperation(createFleetOperation()),
    /** Creates a job. A job is a set of instructions that Deadline Cloud uses to schedule and run work on available workers. For more information, see Deadline Cloud jobs. */
    createJob: bindOperation(createJobOperation()),
    /** Creates a license endpoint to integrate your various licensed software used for rendering on Deadline Cloud. */
    createLicenseEndpoint: bindOperation(createLicenseEndpointOperation()),
    /** Creates a limit that manages the distribution of shared resources, such as floating licenses. A limit can throttle work assignments, help manage workloads, and track current usage. Before you use a limit, you must associate the limit with one or more queues. */
    createLimit: bindOperation(createLimitOperation()),
    /** Creates an Amazon Web Services Deadline Cloud monitor that you can use to view your farms, queues, and fleets. After you submit a job, you can track the progress of the tasks and steps that make up the job, and then download the job's results. */
    createMonitor: bindOperation(createMonitorOperation()),
    /** Creates a queue to coordinate the order in which jobs run on a farm. A queue can also specify where to pull resources and indicate where to output completed jobs. */
    createQueue: bindOperation(createQueueOperation()),
    /** Creates an environment for a queue that defines how jobs in the queue run. */
    createQueueEnvironment: bindOperation(createQueueEnvironmentOperation()),
    /** Creates an association between a queue and a fleet. Success means AWS accepted the request. */
    createQueueFleetAssociation: bindOperation(
      createQueueFleetAssociationOperation(),
    ),
    /** Associates a limit with a particular queue. After the limit is associated, all workers for jobs that specify the limit associated with the queue are subject to the limit. You can't associate two limits with the same amountRequirementName to the same queue. Success means AWS accepted the request. */
    createQueueLimitAssociation: bindOperation(
      createQueueLimitAssociationOperation(),
    ),
    /** Creates a storage profile that specifies the operating system, file type, and file location of resources used on a farm. */
    createStorageProfile: bindOperation(createStorageProfileOperation()),
    /** Creates a worker. A worker tells your instance how much processing power (vCPU), and memory (GiB) you'll need to assemble the digital assets held within a particular instance. You can specify certain instance types to use, or let the worker know which instances types to exclude. */
    createWorker: bindOperation(createWorkerOperation()),
    /** Deletes a budget. Success means AWS accepted the request. */
    deleteBudget: bindOperation(deleteBudgetOperation()),
    /** Deletes a farm. Success means AWS accepted the request. */
    deleteFarm: bindOperation(deleteFarmOperation()),
    /** Deletes a fleet. Success means AWS accepted the request. */
    deleteFleet: bindOperation(deleteFleetOperation()),
    /** Deletes a license endpoint. Success means AWS accepted the request. */
    deleteLicenseEndpoint: bindOperation(deleteLicenseEndpointOperation()),
    /** Removes a limit from the specified farm. Before you delete a limit you must use the DeleteQueueLimitAssociation operation to remove the association with any queues. Success means AWS accepted the request. */
    deleteLimit: bindOperation(deleteLimitOperation()),
    /** Deletes a metered product. Success means AWS accepted the request. */
    deleteMeteredProduct: bindOperation(deleteMeteredProductOperation()),
    /** Removes a Deadline Cloud monitor. After you delete a monitor, you can create a new one and attach farms to the monitor. Success means AWS accepted the request. */
    deleteMonitor: bindOperation(deleteMonitorOperation()),
    /** Deletes a queue. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation()),
    /** Deletes a queue environment. Success means AWS accepted the request. */
    deleteQueueEnvironment: bindOperation(deleteQueueEnvironmentOperation()),
    /** Deletes a queue-fleet association. Success means AWS accepted the request. */
    deleteQueueFleetAssociation: bindOperation(
      deleteQueueFleetAssociationOperation(),
    ),
    /** Removes the association between a queue and a limit. You must use the UpdateQueueLimitAssociation operation to set the status to STOP_LIMIT_USAGE_AND_COMPLETE_TASKS or STOP_LIMIT_USAGE_AND_CANCEL_TASKS. The status does not change immediately. Use the GetQueueLimitAssociation operation to see if the status changed to STOPPED before deleting the association. Success means AWS accepted the request. */
    deleteQueueLimitAssociation: bindOperation(
      deleteQueueLimitAssociationOperation(),
    ),
    /** Deletes a storage profile. Success means AWS accepted the request. */
    deleteStorageProfile: bindOperation(deleteStorageProfileOperation()),
    /** Deletes a persistent volume. Success means AWS accepted the request. */
    deleteVolume: bindOperation(deleteVolumeOperation()),
    /** Deletes a worker. Success means AWS accepted the request. */
    deleteWorker: bindOperation(deleteWorkerOperation()),
    /** Disassociates a member from a farm. Success means AWS accepted the request. */
    disassociateMemberFromFarm: bindOperation(
      disassociateMemberFromFarmOperation(),
    ),
    /** Disassociates a member from a fleet. Success means AWS accepted the request. */
    disassociateMemberFromFleet: bindOperation(
      disassociateMemberFromFleetOperation(),
    ),
    /** Disassociates a member from a job. Success means AWS accepted the request. */
    disassociateMemberFromJob: bindOperation(
      disassociateMemberFromJobOperation(),
    ),
    /** Disassociates a member from a queue. Success means AWS accepted the request. */
    disassociateMemberFromQueue: bindOperation(
      disassociateMemberFromQueueOperation(),
    ),
    /** Get a budget. */
    getBudget: bindOperation(getBudgetOperation()),
    /** Get a farm. */
    getFarm: bindOperation(getFarmOperation()),
    /** Get a fleet. */
    getFleet: bindOperation(getFleetOperation()),
    /** Gets a Deadline Cloud job. */
    getJob: bindOperation(getJobOperation()),
    /** Gets a licence endpoint. */
    getLicenseEndpoint: bindOperation(getLicenseEndpointOperation()),
    /** Gets information about a specific limit. */
    getLimit: bindOperation(getLimitOperation()),
    /** Gets information about the specified monitor. */
    getMonitor: bindOperation(getMonitorOperation()),
    /** Gets the settings for a Deadline Cloud monitor. */
    getMonitorSettings: bindOperation(getMonitorSettingsOperation()),
    /** Gets a queue. */
    getQueue: bindOperation(getQueueOperation()),
    /** Gets a queue environment. */
    getQueueEnvironment: bindOperation(getQueueEnvironmentOperation()),
    /** Gets a queue-fleet association. */
    getQueueFleetAssociation: bindOperation(
      getQueueFleetAssociationOperation(),
    ),
    /** Gets information about a specific association between a queue and a limit. */
    getQueueLimitAssociation: bindOperation(
      getQueueLimitAssociationOperation(),
    ),
    /** Gets a session. */
    getSession: bindOperation(getSessionOperation()),
    /** Gets a session action for the job. */
    getSessionAction: bindOperation(getSessionActionOperation()),
    /** Gets a set of statistics for queues or farms. Before you can call the GetSessionStatisticsAggregation operation, you must first call the StartSessionsStatisticsAggregation operation. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation. This call returns one page. Use getSessionsStatisticsAggregationPages to read subsequent pages. */
    getSessionsStatisticsAggregation: bindOperation(
      getSessionsStatisticsAggregationOperationDefinition,
    ),
    /** Gets a step. */
    getStep: bindOperation(getStepOperation()),
    /** Gets a storage profile. */
    getStorageProfile: bindOperation(getStorageProfileOperation()),
    /** Gets a storage profile for a queue. */
    getStorageProfileForQueue: bindOperation(
      getStorageProfileForQueueOperation(),
    ),
    /** Gets a task. */
    getTask: bindOperation(getTaskOperation()),
    /** Gets a persistent volume. */
    getVolume: bindOperation(getVolumeOperation()),
    /** Gets a worker. */
    getWorker: bindOperation(getWorkerOperation()),
    /** A list of the available metered products. This call returns one page. Use listAvailableMeteredProductsPages to read subsequent pages. */
    listAvailableMeteredProducts: bindOperation(
      listAvailableMeteredProductsOperationDefinition,
    ),
    /** A list of budgets in a farm. This call returns one page. Use listBudgetsPages to read subsequent pages. */
    listBudgets: bindOperation(listBudgetsOperationDefinition),
    /** Lists the members of a farm. This call returns one page. Use listFarmMembersPages to read subsequent pages. */
    listFarmMembers: bindOperation(listFarmMembersOperationDefinition),
    /** Lists farms. This call returns one page. Use listFarmsPages to read subsequent pages. */
    listFarms: bindOperation(listFarmsOperationDefinition),
    /** Lists fleet members. This call returns one page. Use listFleetMembersPages to read subsequent pages. */
    listFleetMembers: bindOperation(listFleetMembersOperationDefinition),
    /** Lists fleets. This call returns one page. Use listFleetsPages to read subsequent pages. */
    listFleets: bindOperation(listFleetsOperationDefinition),
    /** Lists members on a job. This call returns one page. Use listJobMembersPages to read subsequent pages. */
    listJobMembers: bindOperation(listJobMembersOperationDefinition),
    /** Lists parameter definitions of a job. This call returns one page. Use listJobParameterDefinitionsPages to read subsequent pages. */
    listJobParameterDefinitions: bindOperation(
      listJobParameterDefinitionsOperationDefinition,
    ),
    /** Lists jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** Lists license endpoints. This call returns one page. Use listLicenseEndpointsPages to read subsequent pages. */
    listLicenseEndpoints: bindOperation(
      listLicenseEndpointsOperationDefinition,
    ),
    /** Gets a list of limits defined in the specified farm. This call returns one page. Use listLimitsPages to read subsequent pages. */
    listLimits: bindOperation(listLimitsOperationDefinition),
    /** Lists the Deadline Cloud resource memberships associated with a specified IAM Identity Center principal, optionally filtered by the requested resource types. This call returns one page. Use listMembershipsPages to read subsequent pages. */
    listMemberships: bindOperation(listMembershipsOperationDefinition),
    /** Lists metered products. This call returns one page. Use listMeteredProductsPages to read subsequent pages. */
    listMeteredProducts: bindOperation(listMeteredProductsOperationDefinition),
    /** Gets a list of your monitors in Deadline Cloud. This call returns one page. Use listMonitorsPages to read subsequent pages. */
    listMonitors: bindOperation(listMonitorsOperationDefinition),
    /** Lists queue environments. This call returns one page. Use listQueueEnvironmentsPages to read subsequent pages. */
    listQueueEnvironments: bindOperation(
      listQueueEnvironmentsOperationDefinition,
    ),
    /** Lists queue-fleet associations. This call returns one page. Use listQueueFleetAssociationsPages to read subsequent pages. */
    listQueueFleetAssociations: bindOperation(
      listQueueFleetAssociationsOperationDefinition,
    ),
    /** Gets a list of the associations between queues and limits defined in a farm. This call returns one page. Use listQueueLimitAssociationsPages to read subsequent pages. */
    listQueueLimitAssociations: bindOperation(
      listQueueLimitAssociationsOperationDefinition,
    ),
    /** Lists the members in a queue. This call returns one page. Use listQueueMembersPages to read subsequent pages. */
    listQueueMembers: bindOperation(listQueueMembersOperationDefinition),
    /** Lists queues. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperationDefinition),
    /** Lists session actions. This call returns one page. Use listSessionActionsPages to read subsequent pages. */
    listSessionActions: bindOperation(listSessionActionsOperationDefinition),
    /** Lists sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
    /** Lists sessions for a worker. This call returns one page. Use listSessionsForWorkerPages to read subsequent pages. */
    listSessionsForWorker: bindOperation(
      listSessionsForWorkerOperationDefinition,
    ),
    /** Lists step consumers. This call returns one page. Use listStepConsumersPages to read subsequent pages. */
    listStepConsumers: bindOperation(listStepConsumersOperationDefinition),
    /** Lists the dependencies for a step. This call returns one page. Use listStepDependenciesPages to read subsequent pages. */
    listStepDependencies: bindOperation(
      listStepDependenciesOperationDefinition,
    ),
    /** Lists steps for a job. This call returns one page. Use listStepsPages to read subsequent pages. */
    listSteps: bindOperation(listStepsOperationDefinition),
    /** Lists storage profiles. This call returns one page. Use listStorageProfilesPages to read subsequent pages. */
    listStorageProfiles: bindOperation(listStorageProfilesOperationDefinition),
    /** Lists storage profiles for a queue. This call returns one page. Use listStorageProfilesForQueuePages to read subsequent pages. */
    listStorageProfilesForQueue: bindOperation(
      listStorageProfilesForQueueOperationDefinition,
    ),
    /** Lists tags for a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists tasks for a job. This call returns one page. Use listTasksPages to read subsequent pages. */
    listTasks: bindOperation(listTasksOperationDefinition),
    /** Lists the persistent volumes in a fleet. This call returns one page. Use listVolumesPages to read subsequent pages. */
    listVolumes: bindOperation(listVolumesOperationDefinition),
    /** Lists workers. This call returns one page. Use listWorkersPages to read subsequent pages. */
    listWorkers: bindOperation(listWorkersOperationDefinition),
    /** Adds a metered product. Success means AWS accepted the request. */
    putMeteredProduct: bindOperation(putMeteredProductOperation()),
    /** Searches for jobs. */
    searchJobs: bindOperation(searchJobsOperation()),
    /** Searches for steps. */
    searchSteps: bindOperation(searchStepsOperation()),
    /** Searches for tasks. */
    searchTasks: bindOperation(searchTasksOperation()),
    /** Searches for workers. */
    searchWorkers: bindOperation(searchWorkersOperation()),
    /** Starts an asynchronous request for getting aggregated statistics about queues and farms. Get the statistics using the GetSessionsStatisticsAggregation operation. You can only have one running aggregation for your Deadline Cloud farm. Call the GetSessionsStatisticsAggregation operation and check the status field to see if an aggregation is running. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation. */
    startSessionsStatisticsAggregation: bindOperation(
      startSessionsStatisticsAggregationOperation(),
    ),
    /** Tags a resource using the resource's ARN and desired tags. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag from a resource using the resource's ARN and tag to remove. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a budget that sets spending thresholds for rendering activity. Success means AWS accepted the request. */
    updateBudget: bindOperation(updateBudgetOperation()),
    /** Updates a farm. Success means AWS accepted the request. */
    updateFarm: bindOperation(updateFarmOperation()),
    /** Updates a fleet. Success means AWS accepted the request. */
    updateFleet: bindOperation(updateFleetOperation()),
    /** Updates a job. Success means AWS accepted the request. */
    updateJob: bindOperation(updateJobOperation()),
    /** Updates the properties of the specified limit. Success means AWS accepted the request. */
    updateLimit: bindOperation(updateLimitOperation()),
    /** Modifies the settings for a Deadline Cloud monitor. You can modify one or all of the settings when you call UpdateMonitor. Success means AWS accepted the request. */
    updateMonitor: bindOperation(updateMonitorOperation()),
    /** Updates the settings for a Deadline Cloud monitor. Keys present in the request are upserted; keys absent are left unchanged. Send an empty string value to delete a key. Success means AWS accepted the request. */
    updateMonitorSettings: bindOperation(updateMonitorSettingsOperation()),
    /** Updates a queue. Success means AWS accepted the request. */
    updateQueue: bindOperation(updateQueueOperation()),
    /** Updates the queue environment. Success means AWS accepted the request. */
    updateQueueEnvironment: bindOperation(updateQueueEnvironmentOperation()),
    /** Updates a queue-fleet association. Success means AWS accepted the request. */
    updateQueueFleetAssociation: bindOperation(
      updateQueueFleetAssociationOperation(),
    ),
    /** Updates the status of the queue. If you set the status to one of the STOP_LIMIT_USAGE* values, there will be a delay before the status transitions to the STOPPED state. Success means AWS accepted the request. */
    updateQueueLimitAssociation: bindOperation(
      updateQueueLimitAssociationOperation(),
    ),
    /** Updates a session. Success means AWS accepted the request. */
    updateSession: bindOperation(updateSessionOperation()),
    /** Updates a step. Success means AWS accepted the request. */
    updateStep: bindOperation(updateStepOperation()),
    /** Updates a storage profile. Success means AWS accepted the request. */
    updateStorageProfile: bindOperation(updateStorageProfileOperation()),
    /** Updates a task. Success means AWS accepted the request. */
    updateTask: bindOperation(updateTaskOperation()),
    /** Updates a worker. */
    updateWorker: bindOperation(updateWorkerOperation()),
    /** Updates the schedule for a worker. */
    updateWorkerSchedule: bindOperation(updateWorkerScheduleOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSessionsStatisticsAggregationPages: bindOperationPages(
      getSessionsStatisticsAggregationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAvailableMeteredProductsPages: bindOperationPages(
      listAvailableMeteredProductsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBudgetsPages: bindOperationPages(listBudgetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFarmMembersPages: bindOperationPages(
      listFarmMembersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFarmsPages: bindOperationPages(listFarmsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFleetMembersPages: bindOperationPages(
      listFleetMembersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFleetsPages: bindOperationPages(listFleetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobMembersPages: bindOperationPages(listJobMembersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobParameterDefinitionsPages: bindOperationPages(
      listJobParameterDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLicenseEndpointsPages: bindOperationPages(
      listLicenseEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLimitsPages: bindOperationPages(listLimitsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMembershipsPages: bindOperationPages(
      listMembershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMeteredProductsPages: bindOperationPages(
      listMeteredProductsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMonitorsPages: bindOperationPages(listMonitorsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueueEnvironmentsPages: bindOperationPages(
      listQueueEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueueFleetAssociationsPages: bindOperationPages(
      listQueueFleetAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueueLimitAssociationsPages: bindOperationPages(
      listQueueLimitAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueueMembersPages: bindOperationPages(
      listQueueMembersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueuesPages: bindOperationPages(listQueuesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionActionsPages: bindOperationPages(
      listSessionActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsForWorkerPages: bindOperationPages(
      listSessionsForWorkerOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStepConsumersPages: bindOperationPages(
      listStepConsumersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStepDependenciesPages: bindOperationPages(
      listStepDependenciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStepsPages: bindOperationPages(listStepsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageProfilesPages: bindOperationPages(
      listStorageProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageProfilesForQueuePages: bindOperationPages(
      listStorageProfilesForQueueOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTasksPages: bindOperationPages(listTasksOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVolumesPages: bindOperationPages(listVolumesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkersPages: bindOperationPages(listWorkersOperationDefinition),
  };
});
