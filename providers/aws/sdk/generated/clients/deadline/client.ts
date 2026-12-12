import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateMemberToFarmRequest as Schemas_AssociateMemberToFarmRequest,
  AssociateMemberToFleetRequest as Schemas_AssociateMemberToFleetRequest,
  AssociateMemberToJobRequest as Schemas_AssociateMemberToJobRequest,
  AssociateMemberToQueueRequest as Schemas_AssociateMemberToQueueRequest,
  AssumeFleetRoleForReadRequest as Schemas_AssumeFleetRoleForReadRequest,
  AssumeFleetRoleForReadResponseContent as Schemas_AssumeFleetRoleForReadResponseContent,
  AssumeFleetRoleForWorkerRequest as Schemas_AssumeFleetRoleForWorkerRequest,
  AssumeFleetRoleForWorkerResponseContent as Schemas_AssumeFleetRoleForWorkerResponseContent,
  AssumeQueueRoleForReadRequest as Schemas_AssumeQueueRoleForReadRequest,
  AssumeQueueRoleForReadResponseContent as Schemas_AssumeQueueRoleForReadResponseContent,
  AssumeQueueRoleForUserRequest as Schemas_AssumeQueueRoleForUserRequest,
  AssumeQueueRoleForUserResponseContent as Schemas_AssumeQueueRoleForUserResponseContent,
  AssumeQueueRoleForWorkerRequest as Schemas_AssumeQueueRoleForWorkerRequest,
  AssumeQueueRoleForWorkerResponseContent as Schemas_AssumeQueueRoleForWorkerResponseContent,
  BatchGetJobEntityRequest as Schemas_BatchGetJobEntityRequest,
  BatchGetJobEntityResponseContent as Schemas_BatchGetJobEntityResponseContent,
  BatchGetJobRequest as Schemas_BatchGetJobRequest,
  BatchGetJobResponseContent as Schemas_BatchGetJobResponseContent,
  BatchGetSessionActionRequest as Schemas_BatchGetSessionActionRequest,
  BatchGetSessionActionResponseContent as Schemas_BatchGetSessionActionResponseContent,
  BatchGetSessionRequest as Schemas_BatchGetSessionRequest,
  BatchGetSessionResponseContent as Schemas_BatchGetSessionResponseContent,
  BatchGetStepRequest as Schemas_BatchGetStepRequest,
  BatchGetStepResponseContent as Schemas_BatchGetStepResponseContent,
  BatchGetTaskRequest as Schemas_BatchGetTaskRequest,
  BatchGetTaskResponseContent as Schemas_BatchGetTaskResponseContent,
  BatchGetWorkerRequest as Schemas_BatchGetWorkerRequest,
  BatchGetWorkerResponseContent as Schemas_BatchGetWorkerResponseContent,
  BatchUpdateJobRequest as Schemas_BatchUpdateJobRequest,
  BatchUpdateJobResponseContent as Schemas_BatchUpdateJobResponseContent,
  BatchUpdateTaskRequest as Schemas_BatchUpdateTaskRequest,
  BatchUpdateTaskResponseContent as Schemas_BatchUpdateTaskResponseContent,
  ConflictException as Schemas_ConflictException,
  CopyJobTemplateRequest as Schemas_CopyJobTemplateRequest,
  CopyJobTemplateResponseContent as Schemas_CopyJobTemplateResponseContent,
  CreateBudgetRequest as Schemas_CreateBudgetRequest,
  CreateBudgetResponseContent as Schemas_CreateBudgetResponseContent,
  CreateFarmRequest as Schemas_CreateFarmRequest,
  CreateFarmResponseContent as Schemas_CreateFarmResponseContent,
  CreateFleetRequest as Schemas_CreateFleetRequest,
  CreateFleetResponseContent as Schemas_CreateFleetResponseContent,
  CreateJobRequest as Schemas_CreateJobRequest,
  CreateJobResponseContent as Schemas_CreateJobResponseContent,
  CreateLicenseEndpointRequest as Schemas_CreateLicenseEndpointRequest,
  CreateLicenseEndpointResponseContent as Schemas_CreateLicenseEndpointResponseContent,
  CreateLimitRequest as Schemas_CreateLimitRequest,
  CreateLimitResponseContent as Schemas_CreateLimitResponseContent,
  CreateMonitorRequest as Schemas_CreateMonitorRequest,
  CreateMonitorResponseContent as Schemas_CreateMonitorResponseContent,
  CreateQueueEnvironmentRequest as Schemas_CreateQueueEnvironmentRequest,
  CreateQueueEnvironmentResponseContent as Schemas_CreateQueueEnvironmentResponseContent,
  CreateQueueFleetAssociationRequest as Schemas_CreateQueueFleetAssociationRequest,
  CreateQueueLimitAssociationRequest as Schemas_CreateQueueLimitAssociationRequest,
  CreateQueueRequest as Schemas_CreateQueueRequest,
  CreateQueueResponseContent as Schemas_CreateQueueResponseContent,
  CreateStorageProfileRequest as Schemas_CreateStorageProfileRequest,
  CreateStorageProfileResponseContent as Schemas_CreateStorageProfileResponseContent,
  CreateWorkerRequest as Schemas_CreateWorkerRequest,
  CreateWorkerResponseContent as Schemas_CreateWorkerResponseContent,
  DeleteBudgetRequest as Schemas_DeleteBudgetRequest,
  DeleteFarmRequest as Schemas_DeleteFarmRequest,
  DeleteFleetRequest as Schemas_DeleteFleetRequest,
  DeleteLicenseEndpointRequest as Schemas_DeleteLicenseEndpointRequest,
  DeleteLimitRequest as Schemas_DeleteLimitRequest,
  DeleteMeteredProductRequest as Schemas_DeleteMeteredProductRequest,
  DeleteMonitorRequest as Schemas_DeleteMonitorRequest,
  DeleteQueueEnvironmentRequest as Schemas_DeleteQueueEnvironmentRequest,
  DeleteQueueFleetAssociationRequest as Schemas_DeleteQueueFleetAssociationRequest,
  DeleteQueueLimitAssociationRequest as Schemas_DeleteQueueLimitAssociationRequest,
  DeleteQueueRequest as Schemas_DeleteQueueRequest,
  DeleteStorageProfileRequest as Schemas_DeleteStorageProfileRequest,
  DeleteVolumeRequest as Schemas_DeleteVolumeRequest,
  DeleteWorkerRequest as Schemas_DeleteWorkerRequest,
  DisassociateMemberFromFarmRequest as Schemas_DisassociateMemberFromFarmRequest,
  DisassociateMemberFromFleetRequest as Schemas_DisassociateMemberFromFleetRequest,
  DisassociateMemberFromJobRequest as Schemas_DisassociateMemberFromJobRequest,
  DisassociateMemberFromQueueRequest as Schemas_DisassociateMemberFromQueueRequest,
  GetBudgetRequest as Schemas_GetBudgetRequest,
  GetBudgetResponseContent as Schemas_GetBudgetResponseContent,
  GetFarmRequest as Schemas_GetFarmRequest,
  GetFarmResponseContent as Schemas_GetFarmResponseContent,
  GetFleetRequest as Schemas_GetFleetRequest,
  GetFleetResponseContent as Schemas_GetFleetResponseContent,
  GetJobRequest as Schemas_GetJobRequest,
  GetJobResponseContent as Schemas_GetJobResponseContent,
  GetLicenseEndpointRequest as Schemas_GetLicenseEndpointRequest,
  GetLicenseEndpointResponseContent as Schemas_GetLicenseEndpointResponseContent,
  GetLimitRequest as Schemas_GetLimitRequest,
  GetLimitResponseContent as Schemas_GetLimitResponseContent,
  GetMonitorRequest as Schemas_GetMonitorRequest,
  GetMonitorResponseContent as Schemas_GetMonitorResponseContent,
  GetMonitorSettingsRequest as Schemas_GetMonitorSettingsRequest,
  GetMonitorSettingsResponseContent as Schemas_GetMonitorSettingsResponseContent,
  GetQueueEnvironmentRequest as Schemas_GetQueueEnvironmentRequest,
  GetQueueEnvironmentResponseContent as Schemas_GetQueueEnvironmentResponseContent,
  GetQueueFleetAssociationRequest as Schemas_GetQueueFleetAssociationRequest,
  GetQueueFleetAssociationResponseContent as Schemas_GetQueueFleetAssociationResponseContent,
  GetQueueLimitAssociationRequest as Schemas_GetQueueLimitAssociationRequest,
  GetQueueLimitAssociationResponseContent as Schemas_GetQueueLimitAssociationResponseContent,
  GetQueueRequest as Schemas_GetQueueRequest,
  GetQueueResponseContent as Schemas_GetQueueResponseContent,
  GetSessionActionRequest as Schemas_GetSessionActionRequest,
  GetSessionActionResponseContent as Schemas_GetSessionActionResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  GetSessionsStatisticsAggregationRequest as Schemas_GetSessionsStatisticsAggregationRequest,
  GetSessionsStatisticsAggregationResponseContent as Schemas_GetSessionsStatisticsAggregationResponseContent,
  GetStepRequest as Schemas_GetStepRequest,
  GetStepResponseContent as Schemas_GetStepResponseContent,
  GetStorageProfileForQueueRequest as Schemas_GetStorageProfileForQueueRequest,
  GetStorageProfileForQueueResponseContent as Schemas_GetStorageProfileForQueueResponseContent,
  GetStorageProfileRequest as Schemas_GetStorageProfileRequest,
  GetStorageProfileResponseContent as Schemas_GetStorageProfileResponseContent,
  GetTaskRequest as Schemas_GetTaskRequest,
  GetTaskResponseContent as Schemas_GetTaskResponseContent,
  GetVolumeRequest as Schemas_GetVolumeRequest,
  GetVolumeResponseContent as Schemas_GetVolumeResponseContent,
  GetWorkerRequest as Schemas_GetWorkerRequest,
  GetWorkerResponseContent as Schemas_GetWorkerResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListAvailableMeteredProductsRequest as Schemas_ListAvailableMeteredProductsRequest,
  ListAvailableMeteredProductsResponseContent as Schemas_ListAvailableMeteredProductsResponseContent,
  ListBudgetsRequest as Schemas_ListBudgetsRequest,
  ListBudgetsResponseContent as Schemas_ListBudgetsResponseContent,
  ListFarmMembersRequest as Schemas_ListFarmMembersRequest,
  ListFarmMembersResponseContent as Schemas_ListFarmMembersResponseContent,
  ListFarmsRequest as Schemas_ListFarmsRequest,
  ListFarmsResponseContent as Schemas_ListFarmsResponseContent,
  ListFleetMembersRequest as Schemas_ListFleetMembersRequest,
  ListFleetMembersResponseContent as Schemas_ListFleetMembersResponseContent,
  ListFleetsRequest as Schemas_ListFleetsRequest,
  ListFleetsResponseContent as Schemas_ListFleetsResponseContent,
  ListJobMembersRequest as Schemas_ListJobMembersRequest,
  ListJobMembersResponseContent as Schemas_ListJobMembersResponseContent,
  ListJobParameterDefinitionsRequest as Schemas_ListJobParameterDefinitionsRequest,
  ListJobParameterDefinitionsResponseContent as Schemas_ListJobParameterDefinitionsResponseContent,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListLicenseEndpointsRequest as Schemas_ListLicenseEndpointsRequest,
  ListLicenseEndpointsResponseContent as Schemas_ListLicenseEndpointsResponseContent,
  ListLimitsRequest as Schemas_ListLimitsRequest,
  ListLimitsResponseContent as Schemas_ListLimitsResponseContent,
  ListMembershipsRequest as Schemas_ListMembershipsRequest,
  ListMembershipsResponseContent as Schemas_ListMembershipsResponseContent,
  ListMeteredProductsRequest as Schemas_ListMeteredProductsRequest,
  ListMeteredProductsResponseContent as Schemas_ListMeteredProductsResponseContent,
  ListMonitorsRequest as Schemas_ListMonitorsRequest,
  ListMonitorsResponseContent as Schemas_ListMonitorsResponseContent,
  ListQueueEnvironmentsRequest as Schemas_ListQueueEnvironmentsRequest,
  ListQueueEnvironmentsResponseContent as Schemas_ListQueueEnvironmentsResponseContent,
  ListQueueFleetAssociationsRequest as Schemas_ListQueueFleetAssociationsRequest,
  ListQueueFleetAssociationsResponseContent as Schemas_ListQueueFleetAssociationsResponseContent,
  ListQueueLimitAssociationsRequest as Schemas_ListQueueLimitAssociationsRequest,
  ListQueueLimitAssociationsResponseContent as Schemas_ListQueueLimitAssociationsResponseContent,
  ListQueueMembersRequest as Schemas_ListQueueMembersRequest,
  ListQueueMembersResponseContent as Schemas_ListQueueMembersResponseContent,
  ListQueuesRequest as Schemas_ListQueuesRequest,
  ListQueuesResponseContent as Schemas_ListQueuesResponseContent,
  ListSessionActionsRequest as Schemas_ListSessionActionsRequest,
  ListSessionActionsResponseContent as Schemas_ListSessionActionsResponseContent,
  ListSessionsForWorkerRequest as Schemas_ListSessionsForWorkerRequest,
  ListSessionsForWorkerResponseContent as Schemas_ListSessionsForWorkerResponseContent,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ListStepConsumersRequest as Schemas_ListStepConsumersRequest,
  ListStepConsumersResponseContent as Schemas_ListStepConsumersResponseContent,
  ListStepDependenciesRequest as Schemas_ListStepDependenciesRequest,
  ListStepDependenciesResponseContent as Schemas_ListStepDependenciesResponseContent,
  ListStepsRequest as Schemas_ListStepsRequest,
  ListStepsResponseContent as Schemas_ListStepsResponseContent,
  ListStorageProfilesForQueueRequest as Schemas_ListStorageProfilesForQueueRequest,
  ListStorageProfilesForQueueResponseContent as Schemas_ListStorageProfilesForQueueResponseContent,
  ListStorageProfilesRequest as Schemas_ListStorageProfilesRequest,
  ListStorageProfilesResponseContent as Schemas_ListStorageProfilesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTasksRequest as Schemas_ListTasksRequest,
  ListTasksResponseContent as Schemas_ListTasksResponseContent,
  ListVolumesRequest as Schemas_ListVolumesRequest,
  ListVolumesResponseContent as Schemas_ListVolumesResponseContent,
  ListWorkersRequest as Schemas_ListWorkersRequest,
  ListWorkersResponseContent as Schemas_ListWorkersResponseContent,
  PutMeteredProductRequest as Schemas_PutMeteredProductRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchJobsRequest as Schemas_SearchJobsRequest,
  SearchJobsResponseContent as Schemas_SearchJobsResponseContent,
  SearchStepsRequest as Schemas_SearchStepsRequest,
  SearchStepsResponseContent as Schemas_SearchStepsResponseContent,
  SearchTasksRequest as Schemas_SearchTasksRequest,
  SearchTasksResponseContent as Schemas_SearchTasksResponseContent,
  SearchWorkersRequest as Schemas_SearchWorkersRequest,
  SearchWorkersResponseContent as Schemas_SearchWorkersResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartSessionsStatisticsAggregationRequest as Schemas_StartSessionsStatisticsAggregationRequest,
  StartSessionsStatisticsAggregationResponseContent as Schemas_StartSessionsStatisticsAggregationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBudgetRequest as Schemas_UpdateBudgetRequest,
  UpdateFarmRequest as Schemas_UpdateFarmRequest,
  UpdateFleetRequest as Schemas_UpdateFleetRequest,
  UpdateJobRequest as Schemas_UpdateJobRequest,
  UpdateLimitRequest as Schemas_UpdateLimitRequest,
  UpdateMonitorRequest as Schemas_UpdateMonitorRequest,
  UpdateMonitorSettingsRequest as Schemas_UpdateMonitorSettingsRequest,
  UpdateQueueEnvironmentRequest as Schemas_UpdateQueueEnvironmentRequest,
  UpdateQueueFleetAssociationRequest as Schemas_UpdateQueueFleetAssociationRequest,
  UpdateQueueLimitAssociationRequest as Schemas_UpdateQueueLimitAssociationRequest,
  UpdateQueueRequest as Schemas_UpdateQueueRequest,
  UpdateSessionRequest as Schemas_UpdateSessionRequest,
  UpdateStepRequest as Schemas_UpdateStepRequest,
  UpdateStorageProfileRequest as Schemas_UpdateStorageProfileRequest,
  UpdateTaskRequest as Schemas_UpdateTaskRequest,
  UpdateWorkerRequest as Schemas_UpdateWorkerRequest,
  UpdateWorkerResponseContent as Schemas_UpdateWorkerResponseContent,
  UpdateWorkerScheduleRequest as Schemas_UpdateWorkerScheduleRequest,
  UpdateWorkerScheduleResponseContent as Schemas_UpdateWorkerScheduleResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const deadlineErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: Schemas_InternalServerErrorException,
};

const deadlineErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const deadlineErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const deadlineErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const deadlineErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const deadlineErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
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
      params: Schemas_AssociateMemberToFarmRequest.mapFields(
        FxStruct_pick(["principalId", "farmId"]),
      ),
      payload: Schemas_AssociateMemberToFarmRequest.mapFields(
        FxStruct_pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: Schemas_AssociateMemberToFarmRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_AssociateMemberToFleetRequest.mapFields(
        FxStruct_pick(["principalId", "farmId", "fleetId"]),
      ),
      payload: Schemas_AssociateMemberToFleetRequest.mapFields(
        FxStruct_pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: Schemas_AssociateMemberToFleetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_AssociateMemberToJobRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "principalId", "farmId"]),
      ),
      payload: Schemas_AssociateMemberToJobRequest.mapFields(
        FxStruct_pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: Schemas_AssociateMemberToJobRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_AssociateMemberToQueueRequest.mapFields(
        FxStruct_pick(["queueId", "principalId", "farmId"]),
      ),
      payload: Schemas_AssociateMemberToQueueRequest.mapFields(
        FxStruct_pick([
          "membershipLevel",
          "identityCenterRegion",
          "principalType",
          "identityStoreId",
        ]),
      ),
    },
    input: Schemas_AssociateMemberToQueueRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_AssumeFleetRoleForReadRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
    },
    input: Schemas_AssumeFleetRoleForReadRequest,
    output: Schemas_AssumeFleetRoleForReadResponseContent,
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
      params: Schemas_AssumeFleetRoleForWorkerRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_AssumeFleetRoleForWorkerRequest,
    output: Schemas_AssumeFleetRoleForWorkerResponseContent,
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
      params: Schemas_AssumeQueueRoleForReadRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
    },
    input: Schemas_AssumeQueueRoleForReadRequest,
    output: Schemas_AssumeQueueRoleForReadResponseContent,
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
      params: Schemas_AssumeQueueRoleForUserRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
    },
    input: Schemas_AssumeQueueRoleForUserRequest,
    output: Schemas_AssumeQueueRoleForUserResponseContent,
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
      params: Schemas_AssumeQueueRoleForWorkerRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
      query: Schemas_AssumeQueueRoleForWorkerRequest.mapFields(
        FxStruct_pick(["queueId"]),
      ),
    },
    input: Schemas_AssumeQueueRoleForWorkerRequest,
    output: Schemas_AssumeQueueRoleForWorkerResponseContent,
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
      payload: Schemas_BatchGetJobRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetJobRequest,
    output: Schemas_BatchGetJobResponseContent,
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
      params: Schemas_BatchGetJobEntityRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
      payload: Schemas_BatchGetJobEntityRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetJobEntityRequest,
    output: Schemas_BatchGetJobEntityResponseContent,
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
      payload: Schemas_BatchGetSessionRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetSessionRequest,
    output: Schemas_BatchGetSessionResponseContent,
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
      payload: Schemas_BatchGetSessionActionRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetSessionActionRequest,
    output: Schemas_BatchGetSessionActionResponseContent,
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
      payload: Schemas_BatchGetStepRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetStepRequest,
    output: Schemas_BatchGetStepResponseContent,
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
      payload: Schemas_BatchGetTaskRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetTaskRequest,
    output: Schemas_BatchGetTaskResponseContent,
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
      payload: Schemas_BatchGetWorkerRequest.mapFields(
        FxStruct_pick(["identifiers"]),
      ),
    },
    input: Schemas_BatchGetWorkerRequest,
    output: Schemas_BatchGetWorkerResponseContent,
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
      headers: Schemas_BatchUpdateJobRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_BatchUpdateJobRequest.mapFields(FxStruct_pick(["jobs"])),
    },
    input: Schemas_BatchUpdateJobRequest,
    output: Schemas_BatchUpdateJobResponseContent,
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
      headers: Schemas_BatchUpdateTaskRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_BatchUpdateTaskRequest.mapFields(
        FxStruct_pick(["tasks"]),
      ),
    },
    input: Schemas_BatchUpdateTaskRequest,
    output: Schemas_BatchUpdateTaskResponseContent,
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
      params: Schemas_CopyJobTemplateRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      payload: Schemas_CopyJobTemplateRequest.mapFields(
        FxStruct_pick(["targetS3Location"]),
      ),
    },
    input: Schemas_CopyJobTemplateRequest,
    output: Schemas_CopyJobTemplateResponseContent,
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
      params: Schemas_CreateBudgetRequest.mapFields(FxStruct_pick(["farmId"])),
      headers: Schemas_CreateBudgetRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateBudgetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateBudgetRequest,
    output: Schemas_CreateBudgetResponseContent,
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
      headers: Schemas_CreateFarmRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateFarmRequest.mapFields(
        FxStruct_pick([
          "displayName",
          "kmsKeyArn",
          "description",
          "costScaleFactor",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFarmRequest,
    output: Schemas_CreateFarmResponseContent,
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
      params: Schemas_CreateFleetRequest.mapFields(FxStruct_pick(["farmId"])),
      headers: Schemas_CreateFleetRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateFleetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateFleetRequest,
    output: Schemas_CreateFleetResponseContent,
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
      params: Schemas_CreateJobRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      headers: Schemas_CreateJobRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateJobRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateJobRequest,
    output: Schemas_CreateJobResponseContent,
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
      headers: Schemas_CreateLicenseEndpointRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateLicenseEndpointRequest.mapFields(
        FxStruct_pick(["securityGroupIds", "vpcId", "subnetIds", "tags"]),
      ),
    },
    input: Schemas_CreateLicenseEndpointRequest,
    output: Schemas_CreateLicenseEndpointResponseContent,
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
      params: Schemas_CreateLimitRequest.mapFields(FxStruct_pick(["farmId"])),
      headers: Schemas_CreateLimitRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateLimitRequest.mapFields(
        FxStruct_pick([
          "amountRequirementName",
          "displayName",
          "description",
          "maxCount",
        ]),
      ),
    },
    input: Schemas_CreateLimitRequest,
    output: Schemas_CreateLimitResponseContent,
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
      headers: Schemas_CreateMonitorRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateMonitorRequest.mapFields(
        FxStruct_pick([
          "identityCenterRegion",
          "identityCenterInstanceArn",
          "displayName",
          "roleArn",
          "subdomain",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMonitorRequest,
    output: Schemas_CreateMonitorResponseContent,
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
      params: Schemas_CreateQueueRequest.mapFields(FxStruct_pick(["farmId"])),
      headers: Schemas_CreateQueueRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateQueueRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateQueueRequest,
    output: Schemas_CreateQueueResponseContent,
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
      params: Schemas_CreateQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      headers: Schemas_CreateQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["templateType", "template", "priority"]),
      ),
    },
    input: Schemas_CreateQueueEnvironmentRequest,
    output: Schemas_CreateQueueEnvironmentResponseContent,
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
      params: Schemas_CreateQueueFleetAssociationRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      payload: Schemas_CreateQueueFleetAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "fleetId"]),
      ),
    },
    input: Schemas_CreateQueueFleetAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_CreateQueueLimitAssociationRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      payload: Schemas_CreateQueueLimitAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "limitId"]),
      ),
    },
    input: Schemas_CreateQueueLimitAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_CreateStorageProfileRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      headers: Schemas_CreateStorageProfileRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateStorageProfileRequest.mapFields(
        FxStruct_pick(["osFamily", "fileSystemLocations", "displayName"]),
      ),
    },
    input: Schemas_CreateStorageProfileRequest,
    output: Schemas_CreateStorageProfileResponseContent,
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
      params: Schemas_CreateWorkerRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
      headers: Schemas_CreateWorkerRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_CreateWorkerRequest.mapFields(
        FxStruct_pick(["hostProperties", "tags"]),
      ),
    },
    input: Schemas_CreateWorkerRequest,
    output: Schemas_CreateWorkerResponseContent,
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
      params: Schemas_DeleteBudgetRequest.mapFields(
        FxStruct_pick(["farmId", "budgetId"]),
      ),
    },
    input: Schemas_DeleteBudgetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteFarmRequest.mapFields(FxStruct_pick(["farmId"])),
    },
    input: Schemas_DeleteFarmRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteFleetRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
      headers: Schemas_DeleteFleetRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
    },
    input: Schemas_DeleteFleetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteLicenseEndpointRequest.mapFields(
        FxStruct_pick(["licenseEndpointId"]),
      ),
    },
    input: Schemas_DeleteLicenseEndpointRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteLimitRequest.mapFields(
        FxStruct_pick(["limitId", "farmId"]),
      ),
    },
    input: Schemas_DeleteLimitRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteMeteredProductRequest.mapFields(
        FxStruct_pick(["productId", "licenseEndpointId"]),
      ),
    },
    input: Schemas_DeleteMeteredProductRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteMonitorRequest.mapFields(
        FxStruct_pick(["monitorId"]),
      ),
    },
    input: Schemas_DeleteMonitorRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteQueueRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
    },
    input: Schemas_DeleteQueueRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["queueId", "queueEnvironmentId", "farmId"]),
      ),
    },
    input: Schemas_DeleteQueueEnvironmentRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteQueueFleetAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_DeleteQueueFleetAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteQueueLimitAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "limitId", "farmId"]),
      ),
    },
    input: Schemas_DeleteQueueLimitAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteStorageProfileRequest.mapFields(
        FxStruct_pick(["storageProfileId", "farmId"]),
      ),
    },
    input: Schemas_DeleteStorageProfileRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteVolumeRequest.mapFields(
        FxStruct_pick(["volumeId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_DeleteVolumeRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteWorkerRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_DeleteWorkerRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DisassociateMemberFromFarmRequest.mapFields(
        FxStruct_pick(["principalId", "farmId"]),
      ),
    },
    input: Schemas_DisassociateMemberFromFarmRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DisassociateMemberFromFleetRequest.mapFields(
        FxStruct_pick(["principalId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_DisassociateMemberFromFleetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DisassociateMemberFromJobRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "principalId", "farmId"]),
      ),
    },
    input: Schemas_DisassociateMemberFromJobRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DisassociateMemberFromQueueRequest.mapFields(
        FxStruct_pick(["queueId", "principalId", "farmId"]),
      ),
    },
    input: Schemas_DisassociateMemberFromQueueRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_GetBudgetRequest.mapFields(
        FxStruct_pick(["farmId", "budgetId"]),
      ),
    },
    input: Schemas_GetBudgetRequest,
    output: Schemas_GetBudgetResponseContent,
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
      params: Schemas_GetFarmRequest.mapFields(FxStruct_pick(["farmId"])),
    },
    input: Schemas_GetFarmRequest,
    output: Schemas_GetFarmResponseContent,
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
      params: Schemas_GetFleetRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
    },
    input: Schemas_GetFleetRequest,
    output: Schemas_GetFleetResponseContent,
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
      params: Schemas_GetJobRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
    },
    input: Schemas_GetJobRequest,
    output: Schemas_GetJobResponseContent,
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
      params: Schemas_GetLicenseEndpointRequest.mapFields(
        FxStruct_pick(["licenseEndpointId"]),
      ),
    },
    input: Schemas_GetLicenseEndpointRequest,
    output: Schemas_GetLicenseEndpointResponseContent,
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
      params: Schemas_GetLimitRequest.mapFields(
        FxStruct_pick(["limitId", "farmId"]),
      ),
    },
    input: Schemas_GetLimitRequest,
    output: Schemas_GetLimitResponseContent,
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
      params: Schemas_GetMonitorRequest.mapFields(FxStruct_pick(["monitorId"])),
    },
    input: Schemas_GetMonitorRequest,
    output: Schemas_GetMonitorResponseContent,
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
      params: Schemas_GetMonitorSettingsRequest.mapFields(
        FxStruct_pick(["monitorId"]),
      ),
    },
    input: Schemas_GetMonitorSettingsRequest,
    output: Schemas_GetMonitorSettingsResponseContent,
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
      params: Schemas_GetQueueRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
    },
    input: Schemas_GetQueueRequest,
    output: Schemas_GetQueueResponseContent,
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
      params: Schemas_GetQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["queueId", "queueEnvironmentId", "farmId"]),
      ),
    },
    input: Schemas_GetQueueEnvironmentRequest,
    output: Schemas_GetQueueEnvironmentResponseContent,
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
      params: Schemas_GetQueueFleetAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_GetQueueFleetAssociationRequest,
    output: Schemas_GetQueueFleetAssociationResponseContent,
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
      params: Schemas_GetQueueLimitAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "limitId", "farmId"]),
      ),
    },
    input: Schemas_GetQueueLimitAssociationRequest,
    output: Schemas_GetQueueLimitAssociationResponseContent,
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
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId", "sessionId"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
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
      params: Schemas_GetSessionActionRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId", "sessionActionId"]),
      ),
    },
    input: Schemas_GetSessionActionRequest,
    output: Schemas_GetSessionActionResponseContent,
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
      params: Schemas_GetSessionsStatisticsAggregationRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      query: Schemas_GetSessionsStatisticsAggregationRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "aggregationId"]),
      ),
    },
    input: Schemas_GetSessionsStatisticsAggregationRequest,
    output: Schemas_GetSessionsStatisticsAggregationResponseContent,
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
      params: Schemas_GetStepRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
    },
    input: Schemas_GetStepRequest,
    output: Schemas_GetStepResponseContent,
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
      params: Schemas_GetStorageProfileRequest.mapFields(
        FxStruct_pick(["storageProfileId", "farmId"]),
      ),
    },
    input: Schemas_GetStorageProfileRequest,
    output: Schemas_GetStorageProfileResponseContent,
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
      params: Schemas_GetStorageProfileForQueueRequest.mapFields(
        FxStruct_pick(["queueId", "storageProfileId", "farmId"]),
      ),
    },
    input: Schemas_GetStorageProfileForQueueRequest,
    output: Schemas_GetStorageProfileForQueueResponseContent,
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
      params: Schemas_GetTaskRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId", "taskId"]),
      ),
    },
    input: Schemas_GetTaskRequest,
    output: Schemas_GetTaskResponseContent,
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
      params: Schemas_GetVolumeRequest.mapFields(
        FxStruct_pick(["volumeId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_GetVolumeRequest,
    output: Schemas_GetVolumeResponseContent,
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
      params: Schemas_GetWorkerRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
    },
    input: Schemas_GetWorkerRequest,
    output: Schemas_GetWorkerResponseContent,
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
      query: Schemas_ListAvailableMeteredProductsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAvailableMeteredProductsRequest,
    output: Schemas_ListAvailableMeteredProductsResponseContent,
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
      params: Schemas_ListBudgetsRequest.mapFields(FxStruct_pick(["farmId"])),
      query: Schemas_ListBudgetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListBudgetsRequest,
    output: Schemas_ListBudgetsResponseContent,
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
      params: Schemas_ListFarmMembersRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      query: Schemas_ListFarmMembersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListFarmMembersRequest,
    output: Schemas_ListFarmMembersResponseContent,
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
      query: Schemas_ListFarmsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "principalId"]),
      ),
    },
    input: Schemas_ListFarmsRequest,
    output: Schemas_ListFarmsResponseContent,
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
      params: Schemas_ListFleetMembersRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
      query: Schemas_ListFleetMembersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListFleetMembersRequest,
    output: Schemas_ListFleetMembersResponseContent,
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
      params: Schemas_ListFleetsRequest.mapFields(FxStruct_pick(["farmId"])),
      query: Schemas_ListFleetsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "displayName",
          "principalId",
          "status",
        ]),
      ),
    },
    input: Schemas_ListFleetsRequest,
    output: Schemas_ListFleetsResponseContent,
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
      params: Schemas_ListJobMembersRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      query: Schemas_ListJobMembersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListJobMembersRequest,
    output: Schemas_ListJobMembersResponseContent,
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
      params: Schemas_ListJobParameterDefinitionsRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      query: Schemas_ListJobParameterDefinitionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListJobParameterDefinitionsRequest,
    output: Schemas_ListJobParameterDefinitionsResponseContent,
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
      params: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      query: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "principalId"]),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResponseContent,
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
      query: Schemas_ListLicenseEndpointsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLicenseEndpointsRequest,
    output: Schemas_ListLicenseEndpointsResponseContent,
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
      params: Schemas_ListLimitsRequest.mapFields(FxStruct_pick(["farmId"])),
      query: Schemas_ListLimitsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLimitsRequest,
    output: Schemas_ListLimitsResponseContent,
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
      query: Schemas_ListMembershipsRequest.mapFields(
        FxStruct_pick([
          "resourceTypes",
          "identityCenterRegion",
          "nextToken",
          "maxResults",
          "principalId",
          "identityStoreId",
        ]),
      ),
    },
    input: Schemas_ListMembershipsRequest,
    output: Schemas_ListMembershipsResponseContent,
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
      params: Schemas_ListMeteredProductsRequest.mapFields(
        FxStruct_pick(["licenseEndpointId"]),
      ),
      query: Schemas_ListMeteredProductsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMeteredProductsRequest,
    output: Schemas_ListMeteredProductsResponseContent,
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
      query: Schemas_ListMonitorsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMonitorsRequest,
    output: Schemas_ListMonitorsResponseContent,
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
      params: Schemas_ListQueueEnvironmentsRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      query: Schemas_ListQueueEnvironmentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListQueueEnvironmentsRequest,
    output: Schemas_ListQueueEnvironmentsResponseContent,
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
      params: Schemas_ListQueueFleetAssociationsRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      query: Schemas_ListQueueFleetAssociationsRequest.mapFields(
        FxStruct_pick(["queueId", "nextToken", "maxResults", "fleetId"]),
      ),
    },
    input: Schemas_ListQueueFleetAssociationsRequest,
    output: Schemas_ListQueueFleetAssociationsResponseContent,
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
      params: Schemas_ListQueueLimitAssociationsRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      query: Schemas_ListQueueLimitAssociationsRequest.mapFields(
        FxStruct_pick(["queueId", "nextToken", "maxResults", "limitId"]),
      ),
    },
    input: Schemas_ListQueueLimitAssociationsRequest,
    output: Schemas_ListQueueLimitAssociationsResponseContent,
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
      params: Schemas_ListQueueMembersRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      query: Schemas_ListQueueMembersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListQueueMembersRequest,
    output: Schemas_ListQueueMembersResponseContent,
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
      params: Schemas_ListQueuesRequest.mapFields(FxStruct_pick(["farmId"])),
      query: Schemas_ListQueuesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "principalId", "status"]),
      ),
    },
    input: Schemas_ListQueuesRequest,
    output: Schemas_ListQueuesResponseContent,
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
      params: Schemas_ListSessionActionsRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      query: Schemas_ListSessionActionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "sessionId", "taskId"]),
      ),
    },
    input: Schemas_ListSessionActionsRequest,
    output: Schemas_ListSessionActionsResponseContent,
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
      params: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      query: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponseContent,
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
      params: Schemas_ListSessionsForWorkerRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
      query: Schemas_ListSessionsForWorkerRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSessionsForWorkerRequest,
    output: Schemas_ListSessionsForWorkerResponseContent,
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
      params: Schemas_ListStepConsumersRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      query: Schemas_ListStepConsumersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStepConsumersRequest,
    output: Schemas_ListStepConsumersResponseContent,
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
      params: Schemas_ListStepDependenciesRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      query: Schemas_ListStepDependenciesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStepDependenciesRequest,
    output: Schemas_ListStepDependenciesResponseContent,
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
      params: Schemas_ListStepsRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      query: Schemas_ListStepsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStepsRequest,
    output: Schemas_ListStepsResponseContent,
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
      params: Schemas_ListStorageProfilesRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      query: Schemas_ListStorageProfilesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStorageProfilesRequest,
    output: Schemas_ListStorageProfilesResponseContent,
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
      params: Schemas_ListStorageProfilesForQueueRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      query: Schemas_ListStorageProfilesForQueueRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStorageProfilesForQueueRequest,
    output: Schemas_ListStorageProfilesForQueueResponseContent,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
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
      params: Schemas_ListTasksRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      query: Schemas_ListTasksRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTasksRequest,
    output: Schemas_ListTasksResponseContent,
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
      params: Schemas_ListVolumesRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
      query: Schemas_ListVolumesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListVolumesRequest,
    output: Schemas_ListVolumesResponseContent,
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
      params: Schemas_ListWorkersRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
      query: Schemas_ListWorkersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListWorkersRequest,
    output: Schemas_ListWorkersResponseContent,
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
      params: Schemas_PutMeteredProductRequest.mapFields(
        FxStruct_pick(["productId", "licenseEndpointId"]),
      ),
    },
    input: Schemas_PutMeteredProductRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_SearchJobsRequest.mapFields(FxStruct_pick(["farmId"])),
      payload: Schemas_SearchJobsRequest.mapFields(
        FxStruct_pick([
          "queueIds",
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "sortExpressions",
        ]),
      ),
    },
    input: Schemas_SearchJobsRequest,
    output: Schemas_SearchJobsResponseContent,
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
      params: Schemas_SearchStepsRequest.mapFields(FxStruct_pick(["farmId"])),
      payload: Schemas_SearchStepsRequest.mapFields(
        FxStruct_pick([
          "queueIds",
          "jobId",
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "sortExpressions",
        ]),
      ),
    },
    input: Schemas_SearchStepsRequest,
    output: Schemas_SearchStepsResponseContent,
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
      params: Schemas_SearchTasksRequest.mapFields(FxStruct_pick(["farmId"])),
      payload: Schemas_SearchTasksRequest.mapFields(
        FxStruct_pick([
          "queueIds",
          "jobId",
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "sortExpressions",
        ]),
      ),
    },
    input: Schemas_SearchTasksRequest,
    output: Schemas_SearchTasksResponseContent,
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
      params: Schemas_SearchWorkersRequest.mapFields(FxStruct_pick(["farmId"])),
      payload: Schemas_SearchWorkersRequest.mapFields(
        FxStruct_pick([
          "filterExpressions",
          "pageSize",
          "itemOffset",
          "fleetIds",
          "sortExpressions",
        ]),
      ),
    },
    input: Schemas_SearchWorkersRequest,
    output: Schemas_SearchWorkersResponseContent,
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
      params: Schemas_StartSessionsStatisticsAggregationRequest.mapFields(
        FxStruct_pick(["farmId"]),
      ),
      payload: Schemas_StartSessionsStatisticsAggregationRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_StartSessionsStatisticsAggregationRequest,
    output: Schemas_StartSessionsStatisticsAggregationResponseContent,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UpdateBudgetRequest.mapFields(
        FxStruct_pick(["farmId", "budgetId"]),
      ),
      headers: Schemas_UpdateBudgetRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateBudgetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateBudgetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateFarmRequest.mapFields(FxStruct_pick(["farmId"])),
      payload: Schemas_UpdateFarmRequest.mapFields(
        FxStruct_pick(["displayName", "description", "costScaleFactor"]),
      ),
    },
    input: Schemas_UpdateFarmRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateFleetRequest.mapFields(
        FxStruct_pick(["farmId", "fleetId"]),
      ),
      headers: Schemas_UpdateFleetRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateFleetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateFleetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateJobRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId"]),
      ),
      headers: Schemas_UpdateJobRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateJobRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateJobRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateLimitRequest.mapFields(
        FxStruct_pick(["limitId", "farmId"]),
      ),
      payload: Schemas_UpdateLimitRequest.mapFields(
        FxStruct_pick(["displayName", "description", "maxCount"]),
      ),
    },
    input: Schemas_UpdateLimitRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateMonitorRequest.mapFields(
        FxStruct_pick(["monitorId"]),
      ),
      payload: Schemas_UpdateMonitorRequest.mapFields(
        FxStruct_pick(["displayName", "roleArn", "subdomain"]),
      ),
    },
    input: Schemas_UpdateMonitorRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateMonitorSettingsRequest.mapFields(
        FxStruct_pick(["monitorId"]),
      ),
      payload: Schemas_UpdateMonitorSettingsRequest.mapFields(
        FxStruct_pick(["settings"]),
      ),
    },
    input: Schemas_UpdateMonitorSettingsRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateQueueRequest.mapFields(
        FxStruct_pick(["queueId", "farmId"]),
      ),
      headers: Schemas_UpdateQueueRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateQueueRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateQueueRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["queueId", "queueEnvironmentId", "farmId"]),
      ),
      headers: Schemas_UpdateQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateQueueEnvironmentRequest.mapFields(
        FxStruct_pick(["templateType", "template", "priority"]),
      ),
    },
    input: Schemas_UpdateQueueEnvironmentRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateQueueFleetAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "farmId", "fleetId"]),
      ),
      payload: Schemas_UpdateQueueFleetAssociationRequest.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateQueueFleetAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateQueueLimitAssociationRequest.mapFields(
        FxStruct_pick(["queueId", "limitId", "farmId"]),
      ),
      payload: Schemas_UpdateQueueLimitAssociationRequest.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateQueueLimitAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "farmId", "sessionId"]),
      ),
      headers: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick(["targetLifecycleStatus"]),
      ),
    },
    input: Schemas_UpdateSessionRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateStepRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId"]),
      ),
      headers: Schemas_UpdateStepRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateStepRequest.mapFields(
        FxStruct_pick(["targetTaskRunStatus"]),
      ),
    },
    input: Schemas_UpdateStepRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateStorageProfileRequest.mapFields(
        FxStruct_pick(["storageProfileId", "farmId"]),
      ),
      headers: Schemas_UpdateStorageProfileRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateStorageProfileRequest.mapFields(
        FxStruct_pick([
          "fileSystemLocationsToAdd",
          "fileSystemLocationsToRemove",
          "osFamily",
          "displayName",
        ]),
      ),
    },
    input: Schemas_UpdateStorageProfileRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateTaskRequest.mapFields(
        FxStruct_pick(["queueId", "jobId", "stepId", "farmId", "taskId"]),
      ),
      headers: Schemas_UpdateTaskRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Amz-Client-Token",
        }),
      ),
      payload: Schemas_UpdateTaskRequest.mapFields(
        FxStruct_pick(["targetRunStatus"]),
      ),
    },
    input: Schemas_UpdateTaskRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateWorkerRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
      payload: Schemas_UpdateWorkerRequest.mapFields(
        FxStruct_pick(["capabilities", "hostProperties", "status"]),
      ),
    },
    input: Schemas_UpdateWorkerRequest,
    output: Schemas_UpdateWorkerResponseContent,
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
      params: Schemas_UpdateWorkerScheduleRequest.mapFields(
        FxStruct_pick(["workerId", "farmId", "fleetId"]),
      ),
      payload: Schemas_UpdateWorkerScheduleRequest.mapFields(
        FxStruct_pick(["updatedSessionActions"]),
      ),
    },
    input: Schemas_UpdateWorkerScheduleRequest,
    output: Schemas_UpdateWorkerScheduleResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToFarmOperation()),
  );

/** Assigns a fleet membership level to a member. Success means AWS accepted the request. */
export const makeAssociateMemberToFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToFleetOperation()),
  );

/** Assigns a job membership level to a member Success means AWS accepted the request. */
export const makeAssociateMemberToJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToJobOperation()),
  );

/** Assigns a queue membership level to a member Success means AWS accepted the request. */
export const makeAssociateMemberToQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(associateMemberToQueueOperation()),
  );

/** Get Amazon Web Services credentials from the fleet role. The IAM permissions of the credentials are scoped down to have read-only access. */
export const makeAssumeFleetRoleForRead = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeFleetRoleForReadOperation()),
  );

/** Get credentials from the fleet role for a worker. */
export const makeAssumeFleetRoleForWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeFleetRoleForWorkerOperation()),
  );

/** Gets Amazon Web Services credentials from the queue role. The IAM permissions of the credentials are scoped down to have read-only access. */
export const makeAssumeQueueRoleForRead = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeQueueRoleForReadOperation()),
  );

/** Allows a user to assume a role for a queue. */
export const makeAssumeQueueRoleForUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeQueueRoleForUserOperation()),
  );

/** Allows a worker to assume a queue role. */
export const makeAssumeQueueRoleForWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(assumeQueueRoleForWorkerOperation()),
  );

/** Retrieves multiple jobs in a single request. This is a batch version of the GetJob API. The result of getting each job is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetJobOperation()),
  );

/** Get batched job details for a worker. */
export const makeBatchGetJobEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetJobEntityOperation()),
  );

/** Retrieves multiple sessions in a single request. This is a batch version of the GetSession API. The result of getting each session is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetSessionOperation()),
  );

/** Retrieves multiple session actions in a single request. This is a batch version of the GetSessionAction API. The result of getting each session action is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetSessionAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetSessionActionOperation()),
  );

/** Retrieves multiple steps in a single request. This is a batch version of the GetStep API. The result of getting each step is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetStepOperation()),
  );

/** Retrieves multiple tasks in a single request. This is a batch version of the GetTask API. The result of getting each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetTaskOperation()),
  );

/** Retrieves multiple workers in a single request. This is a batch version of the GetWorker API. The result of getting each worker is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchGetWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchGetWorkerOperation()),
  );

/** Updates multiple jobs in a single request. This is a batch version of the UpdateJob API. */
export const makeBatchUpdateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchUpdateJobOperation()),
  );

/** Updates multiple tasks in a single request. This is a batch version of the UpdateTask API. The result of updating each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. */
export const makeBatchUpdateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(batchUpdateTaskOperation()),
  );

/** Copies a job template to an Amazon S3 bucket. */
export const makeCopyJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(copyJobTemplateOperation()),
  );

/** Creates a budget to set spending thresholds for your rendering activity. */
export const makeCreateBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createBudgetOperation()),
  );

/** Creates a farm to allow space for queues and fleets. Farms are the space where the components of your renders gather and are pieced together in the cloud. Farms contain budgets and allow you to enforce permissions. Deadline Cloud farms are a useful container for large projects. */
export const makeCreateFarm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createFarmOperation()),
  );

/** Creates a fleet. Fleets gather information relating to compute, or capacity, for renders within your farms. You can choose to manage your own capacity or opt to have fleets fully managed by Deadline Cloud. */
export const makeCreateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createFleetOperation()),
  );

/** Creates a job. A job is a set of instructions that Deadline Cloud uses to schedule and run work on available workers. For more information, see Deadline Cloud jobs. */
export const makeCreateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createJobOperation()),
  );

/** Creates a license endpoint to integrate your various licensed software used for rendering on Deadline Cloud. */
export const makeCreateLicenseEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createLicenseEndpointOperation()),
  );

/** Creates a limit that manages the distribution of shared resources, such as floating licenses. A limit can throttle work assignments, help manage workloads, and track current usage. Before you use a limit, you must associate the limit with one or more queues. */
export const makeCreateLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createLimitOperation()),
  );

/** Creates an Amazon Web Services Deadline Cloud monitor that you can use to view your farms, queues, and fleets. After you submit a job, you can track the progress of the tasks and steps that make up the job, and then download the job's results. */
export const makeCreateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createMonitorOperation()),
  );

/** Creates a queue to coordinate the order in which jobs run on a farm. A queue can also specify where to pull resources and indicate where to output completed jobs. */
export const makeCreateQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueOperation()),
  );

/** Creates an environment for a queue that defines how jobs in the queue run. */
export const makeCreateQueueEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueEnvironmentOperation()),
  );

/** Creates an association between a queue and a fleet. Success means AWS accepted the request. */
export const makeCreateQueueFleetAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueFleetAssociationOperation()),
  );

/** Associates a limit with a particular queue. After the limit is associated, all workers for jobs that specify the limit associated with the queue are subject to the limit. You can't associate two limits with the same amountRequirementName to the same queue. Success means AWS accepted the request. */
export const makeCreateQueueLimitAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createQueueLimitAssociationOperation()),
  );

/** Creates a storage profile that specifies the operating system, file type, and file location of resources used on a farm. */
export const makeCreateStorageProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createStorageProfileOperation()),
  );

/** Creates a worker. A worker tells your instance how much processing power (vCPU), and memory (GiB) you’ll need to assemble the digital assets held within a particular instance. You can specify certain instance types to use, or let the worker know which instances types to exclude. */
export const makeCreateWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(createWorkerOperation()),
  );

/** Deletes a budget. Success means AWS accepted the request. */
export const makeDeleteBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteBudgetOperation()),
  );

/** Deletes a farm. Success means AWS accepted the request. */
export const makeDeleteFarm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteFarmOperation()),
  );

/** Deletes a fleet. Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteFleetOperation()),
  );

/** Deletes a license endpoint. Success means AWS accepted the request. */
export const makeDeleteLicenseEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteLicenseEndpointOperation()),
  );

/** Removes a limit from the specified farm. Before you delete a limit you must use the DeleteQueueLimitAssociation operation to remove the association with any queues. Success means AWS accepted the request. */
export const makeDeleteLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteLimitOperation()),
  );

/** Deletes a metered product. Success means AWS accepted the request. */
export const makeDeleteMeteredProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteMeteredProductOperation()),
  );

/** Removes a Deadline Cloud monitor. After you delete a monitor, you can create a new one and attach farms to the monitor. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteMonitorOperation()),
  );

/** Deletes a queue. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueOperation()),
  );

/** Deletes a queue environment. Success means AWS accepted the request. */
export const makeDeleteQueueEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueEnvironmentOperation()),
  );

/** Deletes a queue-fleet association. Success means AWS accepted the request. */
export const makeDeleteQueueFleetAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueFleetAssociationOperation()),
  );

/** Removes the association between a queue and a limit. You must use the UpdateQueueLimitAssociation operation to set the status to STOP_LIMIT_USAGE_AND_COMPLETE_TASKS or STOP_LIMIT_USAGE_AND_CANCEL_TASKS. The status does not change immediately. Use the GetQueueLimitAssociation operation to see if the status changed to STOPPED before deleting the association. Success means AWS accepted the request. */
export const makeDeleteQueueLimitAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteQueueLimitAssociationOperation()),
  );

/** Deletes a storage profile. Success means AWS accepted the request. */
export const makeDeleteStorageProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteStorageProfileOperation()),
  );

/** Deletes a persistent volume. Success means AWS accepted the request. */
export const makeDeleteVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteVolumeOperation()),
  );

/** Deletes a worker. Success means AWS accepted the request. */
export const makeDeleteWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(deleteWorkerOperation()),
  );

/** Disassociates a member from a farm. Success means AWS accepted the request. */
export const makeDisassociateMemberFromFarm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromFarmOperation()),
  );

/** Disassociates a member from a fleet. Success means AWS accepted the request. */
export const makeDisassociateMemberFromFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromFleetOperation()),
  );

/** Disassociates a member from a job. Success means AWS accepted the request. */
export const makeDisassociateMemberFromJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromJobOperation()),
  );

/** Disassociates a member from a queue. Success means AWS accepted the request. */
export const makeDisassociateMemberFromQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(disassociateMemberFromQueueOperation()),
  );

/** Get a budget. */
export const makeGetBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getBudgetOperation()),
  );

/** Get a farm. */
export const makeGetFarm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getFarmOperation()),
  );

/** Get a fleet. */
export const makeGetFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getFleetOperation()),
  );

/** Gets a Deadline Cloud job. */
export const makeGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getJobOperation()),
  );

/** Gets a licence endpoint. */
export const makeGetLicenseEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getLicenseEndpointOperation()),
  );

/** Gets information about a specific limit. */
export const makeGetLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getLimitOperation()),
  );

/** Gets information about the specified monitor. */
export const makeGetMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getMonitorOperation()),
  );

/** Gets the settings for a Deadline Cloud monitor. */
export const makeGetMonitorSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getMonitorSettingsOperation()),
  );

/** Gets a queue. */
export const makeGetQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueOperation()),
  );

/** Gets a queue environment. */
export const makeGetQueueEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueEnvironmentOperation()),
  );

/** Gets a queue-fleet association. */
export const makeGetQueueFleetAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueFleetAssociationOperation()),
  );

/** Gets information about a specific association between a queue and a limit. */
export const makeGetQueueLimitAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getQueueLimitAssociationOperation()),
  );

/** Gets a session. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getSessionOperation()),
  );

/** Gets a session action for the job. */
export const makeGetSessionAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getSessionActionOperation()),
  );

/** Gets a set of statistics for queues or farms. Before you can call the GetSessionStatisticsAggregation operation, you must first call the StartSessionsStatisticsAggregation operation. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation. This call returns one page. Use getSessionsStatisticsAggregationPages to read subsequent pages. */
export const makeGetSessionsStatisticsAggregation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(
      getSessionsStatisticsAggregationOperation(),
    ),
  );

/** Gets a step. */
export const makeGetStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getStepOperation()),
  );

/** Gets a storage profile. */
export const makeGetStorageProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getStorageProfileOperation()),
  );

/** Gets a storage profile for a queue. */
export const makeGetStorageProfileForQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getStorageProfileForQueueOperation()),
  );

/** Gets a task. */
export const makeGetTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getTaskOperation()),
  );

/** Gets a persistent volume. */
export const makeGetVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getVolumeOperation()),
  );

/** Gets a worker. */
export const makeGetWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(getWorkerOperation()),
  );

/** A list of the available metered products. This call returns one page. Use listAvailableMeteredProductsPages to read subsequent pages. */
export const makeListAvailableMeteredProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listAvailableMeteredProductsOperation()),
  );

/** A list of budgets in a farm. This call returns one page. Use listBudgetsPages to read subsequent pages. */
export const makeListBudgets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listBudgetsOperation()),
  );

/** Lists the members of a farm. This call returns one page. Use listFarmMembersPages to read subsequent pages. */
export const makeListFarmMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFarmMembersOperation()),
  );

/** Lists farms. This call returns one page. Use listFarmsPages to read subsequent pages. */
export const makeListFarms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFarmsOperation()),
  );

/** Lists fleet members. This call returns one page. Use listFleetMembersPages to read subsequent pages. */
export const makeListFleetMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFleetMembersOperation()),
  );

/** Lists fleets. This call returns one page. Use listFleetsPages to read subsequent pages. */
export const makeListFleets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listFleetsOperation()),
  );

/** Lists members on a job. This call returns one page. Use listJobMembersPages to read subsequent pages. */
export const makeListJobMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listJobMembersOperation()),
  );

/** Lists parameter definitions of a job. This call returns one page. Use listJobParameterDefinitionsPages to read subsequent pages. */
export const makeListJobParameterDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listJobParameterDefinitionsOperation()),
  );

/** Lists jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listJobsOperation()),
  );

/** Lists license endpoints. This call returns one page. Use listLicenseEndpointsPages to read subsequent pages. */
export const makeListLicenseEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listLicenseEndpointsOperation()),
  );

/** Gets a list of limits defined in the specified farm. This call returns one page. Use listLimitsPages to read subsequent pages. */
export const makeListLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listLimitsOperation()),
  );

/** Lists the Deadline Cloud resource memberships associated with a specified IAM Identity Center principal, optionally filtered by the requested resource types. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listMembershipsOperation()),
  );

/** Lists metered products. This call returns one page. Use listMeteredProductsPages to read subsequent pages. */
export const makeListMeteredProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listMeteredProductsOperation()),
  );

/** Gets a list of your monitors in Deadline Cloud. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listMonitorsOperation()),
  );

/** Lists queue environments. This call returns one page. Use listQueueEnvironmentsPages to read subsequent pages. */
export const makeListQueueEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueEnvironmentsOperation()),
  );

/** Lists queue-fleet associations. This call returns one page. Use listQueueFleetAssociationsPages to read subsequent pages. */
export const makeListQueueFleetAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueFleetAssociationsOperation()),
  );

/** Gets a list of the associations between queues and limits defined in a farm. This call returns one page. Use listQueueLimitAssociationsPages to read subsequent pages. */
export const makeListQueueLimitAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueLimitAssociationsOperation()),
  );

/** Lists the members in a queue. This call returns one page. Use listQueueMembersPages to read subsequent pages. */
export const makeListQueueMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueueMembersOperation()),
  );

/** Lists queues. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listQueuesOperation()),
  );

/** Lists session actions. This call returns one page. Use listSessionActionsPages to read subsequent pages. */
export const makeListSessionActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listSessionActionsOperation()),
  );

/** Lists sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listSessionsOperation()),
  );

/** Lists sessions for a worker. This call returns one page. Use listSessionsForWorkerPages to read subsequent pages. */
export const makeListSessionsForWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listSessionsForWorkerOperation()),
  );

/** Lists step consumers. This call returns one page. Use listStepConsumersPages to read subsequent pages. */
export const makeListStepConsumers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStepConsumersOperation()),
  );

/** Lists the dependencies for a step. This call returns one page. Use listStepDependenciesPages to read subsequent pages. */
export const makeListStepDependencies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStepDependenciesOperation()),
  );

/** Lists steps for a job. This call returns one page. Use listStepsPages to read subsequent pages. */
export const makeListSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStepsOperation()),
  );

/** Lists storage profiles. This call returns one page. Use listStorageProfilesPages to read subsequent pages. */
export const makeListStorageProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStorageProfilesOperation()),
  );

/** Lists storage profiles for a queue. This call returns one page. Use listStorageProfilesForQueuePages to read subsequent pages. */
export const makeListStorageProfilesForQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listStorageProfilesForQueueOperation()),
  );

/** Lists tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listTagsForResourceOperation()),
  );

/** Lists tasks for a job. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listTasksOperation()),
  );

/** Lists the persistent volumes in a fleet. This call returns one page. Use listVolumesPages to read subsequent pages. */
export const makeListVolumes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listVolumesOperation()),
  );

/** Lists workers. This call returns one page. Use listWorkersPages to read subsequent pages. */
export const makeListWorkers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(listWorkersOperation()),
  );

/** Adds a metered product. Success means AWS accepted the request. */
export const makePutMeteredProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(putMeteredProductOperation()),
  );

/** Searches for jobs. */
export const makeSearchJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchJobsOperation()),
  );

/** Searches for steps. */
export const makeSearchSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchStepsOperation()),
  );

/** Searches for tasks. */
export const makeSearchTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchTasksOperation()),
  );

/** Searches for workers. */
export const makeSearchWorkers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(searchWorkersOperation()),
  );

/** Starts an asynchronous request for getting aggregated statistics about queues and farms. Get the statistics using the GetSessionsStatisticsAggregation operation. You can only have one running aggregation for your Deadline Cloud farm. Call the GetSessionsStatisticsAggregation operation and check the status field to see if an aggregation is running. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation. */
export const makeStartSessionsStatisticsAggregation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(
      startSessionsStatisticsAggregationOperation(),
    ),
  );

/** Tags a resource using the resource's ARN and desired tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(tagResourceOperation()),
  );

/** Removes a tag from a resource using the resource's ARN and tag to remove. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(untagResourceOperation()),
  );

/** Updates a budget that sets spending thresholds for rendering activity. Success means AWS accepted the request. */
export const makeUpdateBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateBudgetOperation()),
  );

/** Updates a farm. Success means AWS accepted the request. */
export const makeUpdateFarm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateFarmOperation()),
  );

/** Updates a fleet. Success means AWS accepted the request. */
export const makeUpdateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateFleetOperation()),
  );

/** Updates a job. Success means AWS accepted the request. */
export const makeUpdateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateJobOperation()),
  );

/** Updates the properties of the specified limit. Success means AWS accepted the request. */
export const makeUpdateLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateLimitOperation()),
  );

/** Modifies the settings for a Deadline Cloud monitor. You can modify one or all of the settings when you call UpdateMonitor. Success means AWS accepted the request. */
export const makeUpdateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateMonitorOperation()),
  );

/** Updates the settings for a Deadline Cloud monitor. Keys present in the request are upserted; keys absent are left unchanged. Send an empty string value to delete a key. Success means AWS accepted the request. */
export const makeUpdateMonitorSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateMonitorSettingsOperation()),
  );

/** Updates a queue. Success means AWS accepted the request. */
export const makeUpdateQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueOperation()),
  );

/** Updates the queue environment. Success means AWS accepted the request. */
export const makeUpdateQueueEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueEnvironmentOperation()),
  );

/** Updates a queue-fleet association. Success means AWS accepted the request. */
export const makeUpdateQueueFleetAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueFleetAssociationOperation()),
  );

/** Updates the status of the queue. If you set the status to one of the STOP_LIMIT_USAGE* values, there will be a delay before the status transitions to the STOPPED state. Success means AWS accepted the request. */
export const makeUpdateQueueLimitAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateQueueLimitAssociationOperation()),
  );

/** Updates a session. Success means AWS accepted the request. */
export const makeUpdateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateSessionOperation()),
  );

/** Updates a step. Success means AWS accepted the request. */
export const makeUpdateStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateStepOperation()),
  );

/** Updates a storage profile. Success means AWS accepted the request. */
export const makeUpdateStorageProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateStorageProfileOperation()),
  );

/** Updates a task. Success means AWS accepted the request. */
export const makeUpdateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateTaskOperation()),
  );

/** Updates a worker. */
export const makeUpdateWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateWorkerOperation()),
  );

/** Updates the schedule for a worker. */
export const makeUpdateWorkerSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deadlineService)(updateWorkerScheduleOperation()),
  );

/** The makedeadlineClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makedeadlineClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
    const listMeteredProductsOperationDefinition =
      listMeteredProductsOperation();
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
    const listStorageProfilesOperationDefinition =
      listStorageProfilesOperation();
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
      /** Creates a worker. A worker tells your instance how much processing power (vCPU), and memory (GiB) you’ll need to assemble the digital assets held within a particular instance. You can specify certain instance types to use, or let the worker know which instances types to exclude. */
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
      listMeteredProducts: bindOperation(
        listMeteredProductsOperationDefinition,
      ),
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
      listStorageProfiles: bindOperation(
        listStorageProfilesOperationDefinition,
      ),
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
      listJobMembersPages: bindOperationPages(
        listJobMembersOperationDefinition,
      ),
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
  },
);
