import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ArgumentException as Schemas_ArgumentException,
  CannotDeleteException as Schemas_CannotDeleteException,
  CreateDevicePoolRequest as Schemas_CreateDevicePoolRequest,
  CreateDevicePoolResult as Schemas_CreateDevicePoolResult,
  CreateInstanceProfileRequest as Schemas_CreateInstanceProfileRequest,
  CreateInstanceProfileResult as Schemas_CreateInstanceProfileResult,
  CreateNetworkProfileRequest as Schemas_CreateNetworkProfileRequest,
  CreateNetworkProfileResult as Schemas_CreateNetworkProfileResult,
  CreateProjectRequest as Schemas_CreateProjectRequest,
  CreateProjectResult as Schemas_CreateProjectResult,
  CreateRemoteAccessSessionRequest as Schemas_CreateRemoteAccessSessionRequest,
  CreateRemoteAccessSessionResult as Schemas_CreateRemoteAccessSessionResult,
  CreateTestGridProjectRequest as Schemas_CreateTestGridProjectRequest,
  CreateTestGridProjectResult as Schemas_CreateTestGridProjectResult,
  CreateTestGridUrlRequest as Schemas_CreateTestGridUrlRequest,
  CreateTestGridUrlResult as Schemas_CreateTestGridUrlResult,
  CreateUploadRequest as Schemas_CreateUploadRequest,
  CreateUploadResult as Schemas_CreateUploadResult,
  CreateVPCEConfigurationRequest as Schemas_CreateVPCEConfigurationRequest,
  CreateVPCEConfigurationResult as Schemas_CreateVPCEConfigurationResult,
  DeleteDevicePoolRequest as Schemas_DeleteDevicePoolRequest,
  DeleteInstanceProfileRequest as Schemas_DeleteInstanceProfileRequest,
  DeleteNetworkProfileRequest as Schemas_DeleteNetworkProfileRequest,
  DeleteProjectRequest as Schemas_DeleteProjectRequest,
  DeleteRemoteAccessSessionRequest as Schemas_DeleteRemoteAccessSessionRequest,
  DeleteRunRequest as Schemas_DeleteRunRequest,
  DeleteTestGridProjectRequest as Schemas_DeleteTestGridProjectRequest,
  DeleteUploadRequest as Schemas_DeleteUploadRequest,
  DeleteVPCEConfigurationRequest as Schemas_DeleteVPCEConfigurationRequest,
  GetAccountSettingsRequest as Schemas_GetAccountSettingsRequest,
  GetAccountSettingsResult as Schemas_GetAccountSettingsResult,
  GetDeviceInstanceRequest as Schemas_GetDeviceInstanceRequest,
  GetDeviceInstanceResult as Schemas_GetDeviceInstanceResult,
  GetDevicePoolCompatibilityRequest as Schemas_GetDevicePoolCompatibilityRequest,
  GetDevicePoolCompatibilityResult as Schemas_GetDevicePoolCompatibilityResult,
  GetDevicePoolRequest as Schemas_GetDevicePoolRequest,
  GetDevicePoolResult as Schemas_GetDevicePoolResult,
  GetDeviceRequest as Schemas_GetDeviceRequest,
  GetDeviceResult as Schemas_GetDeviceResult,
  GetInstanceProfileRequest as Schemas_GetInstanceProfileRequest,
  GetInstanceProfileResult as Schemas_GetInstanceProfileResult,
  GetJobRequest as Schemas_GetJobRequest,
  GetJobResult as Schemas_GetJobResult,
  GetNetworkProfileRequest as Schemas_GetNetworkProfileRequest,
  GetNetworkProfileResult as Schemas_GetNetworkProfileResult,
  GetOfferingStatusRequest as Schemas_GetOfferingStatusRequest,
  GetOfferingStatusResult as Schemas_GetOfferingStatusResult,
  GetProjectRequest as Schemas_GetProjectRequest,
  GetProjectResult as Schemas_GetProjectResult,
  GetRemoteAccessSessionRequest as Schemas_GetRemoteAccessSessionRequest,
  GetRemoteAccessSessionResult as Schemas_GetRemoteAccessSessionResult,
  GetRunRequest as Schemas_GetRunRequest,
  GetRunResult as Schemas_GetRunResult,
  GetSuiteRequest as Schemas_GetSuiteRequest,
  GetSuiteResult as Schemas_GetSuiteResult,
  GetTestGridProjectRequest as Schemas_GetTestGridProjectRequest,
  GetTestGridProjectResult as Schemas_GetTestGridProjectResult,
  GetTestGridSessionRequest as Schemas_GetTestGridSessionRequest,
  GetTestGridSessionResult as Schemas_GetTestGridSessionResult,
  GetTestRequest as Schemas_GetTestRequest,
  GetTestResult as Schemas_GetTestResult,
  GetUploadRequest as Schemas_GetUploadRequest,
  GetUploadResult as Schemas_GetUploadResult,
  GetVPCEConfigurationRequest as Schemas_GetVPCEConfigurationRequest,
  GetVPCEConfigurationResult as Schemas_GetVPCEConfigurationResult,
  IdempotencyException as Schemas_IdempotencyException,
  InstallToRemoteAccessSessionRequest as Schemas_InstallToRemoteAccessSessionRequest,
  InstallToRemoteAccessSessionResult as Schemas_InstallToRemoteAccessSessionResult,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidOperationException as Schemas_InvalidOperationException,
  LimitExceededException as Schemas_LimitExceededException,
  ListArtifactsRequest as Schemas_ListArtifactsRequest,
  ListArtifactsResult as Schemas_ListArtifactsResult,
  ListDeviceInstancesRequest as Schemas_ListDeviceInstancesRequest,
  ListDeviceInstancesResult as Schemas_ListDeviceInstancesResult,
  ListDevicePoolsRequest as Schemas_ListDevicePoolsRequest,
  ListDevicePoolsResult as Schemas_ListDevicePoolsResult,
  ListDevicesRequest as Schemas_ListDevicesRequest,
  ListDevicesResult as Schemas_ListDevicesResult,
  ListInstanceProfilesRequest as Schemas_ListInstanceProfilesRequest,
  ListInstanceProfilesResult as Schemas_ListInstanceProfilesResult,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResult as Schemas_ListJobsResult,
  ListNetworkProfilesRequest as Schemas_ListNetworkProfilesRequest,
  ListNetworkProfilesResult as Schemas_ListNetworkProfilesResult,
  ListOfferingPromotionsRequest as Schemas_ListOfferingPromotionsRequest,
  ListOfferingPromotionsResult as Schemas_ListOfferingPromotionsResult,
  ListOfferingsRequest as Schemas_ListOfferingsRequest,
  ListOfferingsResult as Schemas_ListOfferingsResult,
  ListOfferingTransactionsRequest as Schemas_ListOfferingTransactionsRequest,
  ListOfferingTransactionsResult as Schemas_ListOfferingTransactionsResult,
  ListProjectsRequest as Schemas_ListProjectsRequest,
  ListProjectsResult as Schemas_ListProjectsResult,
  ListRemoteAccessSessionsRequest as Schemas_ListRemoteAccessSessionsRequest,
  ListRemoteAccessSessionsResult as Schemas_ListRemoteAccessSessionsResult,
  ListRunsRequest as Schemas_ListRunsRequest,
  ListRunsResult as Schemas_ListRunsResult,
  ListSamplesRequest as Schemas_ListSamplesRequest,
  ListSamplesResult as Schemas_ListSamplesResult,
  ListSuitesRequest as Schemas_ListSuitesRequest,
  ListSuitesResult as Schemas_ListSuitesResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTestGridProjectsRequest as Schemas_ListTestGridProjectsRequest,
  ListTestGridProjectsResult as Schemas_ListTestGridProjectsResult,
  ListTestGridSessionActionsRequest as Schemas_ListTestGridSessionActionsRequest,
  ListTestGridSessionActionsResult as Schemas_ListTestGridSessionActionsResult,
  ListTestGridSessionArtifactsRequest as Schemas_ListTestGridSessionArtifactsRequest,
  ListTestGridSessionArtifactsResult as Schemas_ListTestGridSessionArtifactsResult,
  ListTestGridSessionsRequest as Schemas_ListTestGridSessionsRequest,
  ListTestGridSessionsResult as Schemas_ListTestGridSessionsResult,
  ListTestsRequest as Schemas_ListTestsRequest,
  ListTestsResult as Schemas_ListTestsResult,
  ListUniqueProblemsRequest as Schemas_ListUniqueProblemsRequest,
  ListUniqueProblemsResult as Schemas_ListUniqueProblemsResult,
  ListUploadsRequest as Schemas_ListUploadsRequest,
  ListUploadsResult as Schemas_ListUploadsResult,
  ListVPCEConfigurationsRequest as Schemas_ListVPCEConfigurationsRequest,
  ListVPCEConfigurationsResult as Schemas_ListVPCEConfigurationsResult,
  NotEligibleException as Schemas_NotEligibleException,
  NotFoundException as Schemas_NotFoundException,
  PurchaseOfferingRequest as Schemas_PurchaseOfferingRequest,
  PurchaseOfferingResult as Schemas_PurchaseOfferingResult,
  RenewOfferingRequest as Schemas_RenewOfferingRequest,
  RenewOfferingResult as Schemas_RenewOfferingResult,
  ScheduleRunRequest as Schemas_ScheduleRunRequest,
  ScheduleRunResult as Schemas_ScheduleRunResult,
  ServiceAccountException as Schemas_ServiceAccountException,
  StopJobRequest as Schemas_StopJobRequest,
  StopJobResult as Schemas_StopJobResult,
  StopRemoteAccessSessionRequest as Schemas_StopRemoteAccessSessionRequest,
  StopRemoteAccessSessionResult as Schemas_StopRemoteAccessSessionResult,
  StopRunRequest as Schemas_StopRunRequest,
  StopRunResult as Schemas_StopRunResult,
  TagOperationException as Schemas_TagOperationException,
  TagPolicyException as Schemas_TagPolicyException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDeviceInstanceRequest as Schemas_UpdateDeviceInstanceRequest,
  UpdateDeviceInstanceResult as Schemas_UpdateDeviceInstanceResult,
  UpdateDevicePoolRequest as Schemas_UpdateDevicePoolRequest,
  UpdateDevicePoolResult as Schemas_UpdateDevicePoolResult,
  UpdateInstanceProfileRequest as Schemas_UpdateInstanceProfileRequest,
  UpdateInstanceProfileResult as Schemas_UpdateInstanceProfileResult,
  UpdateNetworkProfileRequest as Schemas_UpdateNetworkProfileRequest,
  UpdateNetworkProfileResult as Schemas_UpdateNetworkProfileResult,
  UpdateProjectRequest as Schemas_UpdateProjectRequest,
  UpdateProjectResult as Schemas_UpdateProjectResult,
  UpdateTestGridProjectRequest as Schemas_UpdateTestGridProjectRequest,
  UpdateTestGridProjectResult as Schemas_UpdateTestGridProjectResult,
  UpdateUploadRequest as Schemas_UpdateUploadRequest,
  UpdateUploadResult as Schemas_UpdateUploadResult,
  UpdateVPCEConfigurationRequest as Schemas_UpdateVPCEConfigurationRequest,
  UpdateVPCEConfigurationResult as Schemas_UpdateVPCEConfigurationResult,
} from "./schemas.js";

export const deviceFarmService: AwsServiceDefinition = {
  service: "com.amazonaws.devicefarm#DeviceFarm_20150623",
  version: "2015-06-23",
  protocol: "awsJson1_1",
  signingName: "devicefarm",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devicefarm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://devicefarm.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devicefarm.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devicefarm.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devicefarm.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devicefarm.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devicefarm-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://devicefarm-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devicefarm-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devicefarm-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devicefarm-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devicefarm-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devicefarm.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://devicefarm.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devicefarm.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devicefarm.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devicefarm.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devicefarm.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devicefarm-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://devicefarm-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devicefarm-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devicefarm-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devicefarm-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devicefarm-fips.{region}.api.amazonwebservices.eu",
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

const deviceFarmErrorArgumentException = {
  name: "ArgumentException",
  retryable: null,
  schema: Schemas_ArgumentException,
};

const deviceFarmErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const deviceFarmErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const deviceFarmErrorServiceAccountException = {
  name: "ServiceAccountException",
  retryable: null,
  schema: Schemas_ServiceAccountException,
};

const deviceFarmErrorTagOperationException = {
  name: "TagOperationException",
  retryable: null,
  schema: Schemas_TagOperationException,
};

const deviceFarmErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const deviceFarmErrorCannotDeleteException = {
  name: "CannotDeleteException",
  retryable: null,
  schema: Schemas_CannotDeleteException,
};

const deviceFarmErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: Schemas_InvalidOperationException,
};

const deviceFarmErrorNotEligibleException = {
  name: "NotEligibleException",
  retryable: null,
  schema: Schemas_NotEligibleException,
};

const deviceFarmErrorIdempotencyException = {
  name: "IdempotencyException",
  retryable: null,
  schema: Schemas_IdempotencyException,
};

const deviceFarmErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: Schemas_TagPolicyException,
};

const deviceFarmErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const createDevicePoolOperation = () =>
  ({
    name: "CreateDevicePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateDevicePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDevicePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDevicePoolRequest,
    output: Schemas_CreateDevicePoolResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const createInstanceProfileOperation = () =>
  ({
    name: "CreateInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateInstanceProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateInstanceProfileRequest,
    output: Schemas_CreateInstanceProfileResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const createNetworkProfileOperation = () =>
  ({
    name: "CreateNetworkProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateNetworkProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateNetworkProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateNetworkProfileRequest,
    output: Schemas_CreateNetworkProfileResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProjectRequest,
    output: Schemas_CreateProjectResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
      deviceFarmErrorTagOperationException,
    ],
  }) as const;

const createRemoteAccessSessionOperation = () =>
  ({
    name: "CreateRemoteAccessSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateRemoteAccessSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRemoteAccessSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRemoteAccessSessionRequest,
    output: Schemas_CreateRemoteAccessSessionResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const createTestGridProjectOperation = () =>
  ({
    name: "CreateTestGridProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateTestGridProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateTestGridProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTestGridProjectRequest,
    output: Schemas_CreateTestGridProjectResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const createTestGridUrlOperation = () =>
  ({
    name: "CreateTestGridUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateTestGridUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateTestGridUrlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTestGridUrlRequest,
    output: Schemas_CreateTestGridUrlResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const createUploadOperation = () =>
  ({
    name: "CreateUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUploadRequest,
    output: Schemas_CreateUploadResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const createVPCEConfigurationOperation = () =>
  ({
    name: "CreateVPCEConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.CreateVPCEConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateVPCEConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateVPCEConfigurationRequest,
    output: Schemas_CreateVPCEConfigurationResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteDevicePoolOperation = () =>
  ({
    name: "DeleteDevicePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteDevicePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDevicePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDevicePoolRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteInstanceProfileOperation = () =>
  ({
    name: "DeleteInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteInstanceProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteInstanceProfileRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteNetworkProfileOperation = () =>
  ({
    name: "DeleteNetworkProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteNetworkProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteNetworkProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNetworkProfileRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProjectRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteRemoteAccessSessionOperation = () =>
  ({
    name: "DeleteRemoteAccessSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteRemoteAccessSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRemoteAccessSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRemoteAccessSessionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteRunOperation = () =>
  ({
    name: "DeleteRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteTestGridProjectOperation = () =>
  ({
    name: "DeleteTestGridProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteTestGridProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTestGridProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTestGridProjectRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorCannotDeleteException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const deleteUploadOperation = () =>
  ({
    name: "DeleteUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteUploadRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const deleteVPCEConfigurationOperation = () =>
  ({
    name: "DeleteVPCEConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.DeleteVPCEConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteVPCEConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteVPCEConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorInvalidOperationException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetAccountSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAccountSettingsRequest,
    output: Schemas_GetAccountSettingsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getDeviceOperation = () =>
  ({
    name: "GetDevice",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDeviceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDeviceRequest,
    output: Schemas_GetDeviceResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getDeviceInstanceOperation = () =>
  ({
    name: "GetDeviceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetDeviceInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDeviceInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDeviceInstanceRequest,
    output: Schemas_GetDeviceInstanceResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getDevicePoolOperation = () =>
  ({
    name: "GetDevicePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetDevicePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDevicePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDevicePoolRequest,
    output: Schemas_GetDevicePoolResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getDevicePoolCompatibilityOperation = () =>
  ({
    name: "GetDevicePoolCompatibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetDevicePoolCompatibility",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDevicePoolCompatibilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDevicePoolCompatibilityRequest,
    output: Schemas_GetDevicePoolCompatibilityResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getInstanceProfileOperation = () =>
  ({
    name: "GetInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceProfileRequest,
    output: Schemas_GetInstanceProfileResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetJobRequest,
    output: Schemas_GetJobResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getNetworkProfileOperation = () =>
  ({
    name: "GetNetworkProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetNetworkProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNetworkProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNetworkProfileRequest,
    output: Schemas_GetNetworkProfileResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getOfferingStatusOperation = () =>
  ({
    name: "GetOfferingStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetOfferingStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetOfferingStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetOfferingStatusRequest,
    output: Schemas_GetOfferingStatusResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotEligibleException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getProjectOperation = () =>
  ({
    name: "GetProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetProjectRequest,
    output: Schemas_GetProjectResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getRemoteAccessSessionOperation = () =>
  ({
    name: "GetRemoteAccessSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetRemoteAccessSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRemoteAccessSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRemoteAccessSessionRequest,
    output: Schemas_GetRemoteAccessSessionResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getRunOperation = () =>
  ({
    name: "GetRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRunRequest,
    output: Schemas_GetRunResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getSuiteOperation = () =>
  ({
    name: "GetSuite",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetSuite",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSuiteRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSuiteRequest,
    output: Schemas_GetSuiteResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getTestOperation = () =>
  ({
    name: "GetTest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetTest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTestRequest,
    output: Schemas_GetTestResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getTestGridProjectOperation = () =>
  ({
    name: "GetTestGridProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetTestGridProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTestGridProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTestGridProjectRequest,
    output: Schemas_GetTestGridProjectResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const getTestGridSessionOperation = () =>
  ({
    name: "GetTestGridSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetTestGridSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTestGridSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTestGridSessionRequest,
    output: Schemas_GetTestGridSessionResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const getUploadOperation = () =>
  ({
    name: "GetUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetUploadRequest,
    output: Schemas_GetUploadResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const getVPCEConfigurationOperation = () =>
  ({
    name: "GetVPCEConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.GetVPCEConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetVPCEConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetVPCEConfigurationRequest,
    output: Schemas_GetVPCEConfigurationResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const installToRemoteAccessSessionOperation = () =>
  ({
    name: "InstallToRemoteAccessSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.InstallToRemoteAccessSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_InstallToRemoteAccessSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InstallToRemoteAccessSessionRequest,
    output: Schemas_InstallToRemoteAccessSessionResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listArtifactsOperation = () =>
  ({
    name: "ListArtifacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListArtifacts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListArtifactsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListArtifactsRequest,
    output: Schemas_ListArtifactsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listDeviceInstancesOperation = () =>
  ({
    name: "ListDeviceInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListDeviceInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListDeviceInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDeviceInstancesRequest,
    output: Schemas_ListDeviceInstancesResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listDevicePoolsOperation = () =>
  ({
    name: "ListDevicePools",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListDevicePools",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDevicePoolsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDevicePoolsRequest,
    output: Schemas_ListDevicePoolsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listDevicesOperation = () =>
  ({
    name: "ListDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDevicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDevicesRequest,
    output: Schemas_ListDevicesResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listInstanceProfilesOperation = () =>
  ({
    name: "ListInstanceProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListInstanceProfiles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListInstanceProfilesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListInstanceProfilesRequest,
    output: Schemas_ListInstanceProfilesResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listNetworkProfilesOperation = () =>
  ({
    name: "ListNetworkProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListNetworkProfiles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListNetworkProfilesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListNetworkProfilesRequest,
    output: Schemas_ListNetworkProfilesResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listOfferingPromotionsOperation = () =>
  ({
    name: "ListOfferingPromotions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListOfferingPromotions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListOfferingPromotionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListOfferingPromotionsRequest,
    output: Schemas_ListOfferingPromotionsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotEligibleException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listOfferingTransactionsOperation = () =>
  ({
    name: "ListOfferingTransactions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListOfferingTransactions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListOfferingTransactionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListOfferingTransactionsRequest,
    output: Schemas_ListOfferingTransactionsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotEligibleException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listOfferingsOperation = () =>
  ({
    name: "ListOfferings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListOfferings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListOfferingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListOfferingsRequest,
    output: Schemas_ListOfferingsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotEligibleException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListProjectsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProjectsRequest,
    output: Schemas_ListProjectsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listRemoteAccessSessionsOperation = () =>
  ({
    name: "ListRemoteAccessSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListRemoteAccessSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRemoteAccessSessionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRemoteAccessSessionsRequest,
    output: Schemas_ListRemoteAccessSessionsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listRunsOperation = () =>
  ({
    name: "ListRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRunsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRunsRequest,
    output: Schemas_ListRunsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listSamplesOperation = () =>
  ({
    name: "ListSamples",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListSamples",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSamplesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSamplesRequest,
    output: Schemas_ListSamplesResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listSuitesOperation = () =>
  ({
    name: "ListSuites",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListSuites",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSuitesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSuitesRequest,
    output: Schemas_ListSuitesResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorTagOperationException,
    ],
  }) as const;

const listTestGridProjectsOperation = () =>
  ({
    name: "ListTestGridProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListTestGridProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTestGridProjectsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTestGridProjectsRequest,
    output: Schemas_ListTestGridProjectsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const listTestGridSessionActionsOperation = () =>
  ({
    name: "ListTestGridSessionActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListTestGridSessionActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTestGridSessionActionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTestGridSessionActionsRequest,
    output: Schemas_ListTestGridSessionActionsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const listTestGridSessionArtifactsOperation = () =>
  ({
    name: "ListTestGridSessionArtifacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListTestGridSessionArtifacts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTestGridSessionArtifactsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTestGridSessionArtifactsRequest,
    output: Schemas_ListTestGridSessionArtifactsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const listTestGridSessionsOperation = () =>
  ({
    name: "ListTestGridSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListTestGridSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTestGridSessionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTestGridSessionsRequest,
    output: Schemas_ListTestGridSessionsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const listTestsOperation = () =>
  ({
    name: "ListTests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListTests",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTestsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTestsRequest,
    output: Schemas_ListTestsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listUniqueProblemsOperation = () =>
  ({
    name: "ListUniqueProblems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListUniqueProblems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListUniqueProblemsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListUniqueProblemsRequest,
    output: Schemas_ListUniqueProblemsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listUploadsOperation = () =>
  ({
    name: "ListUploads",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListUploads",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListUploadsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListUploadsRequest,
    output: Schemas_ListUploadsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const listVPCEConfigurationsOperation = () =>
  ({
    name: "ListVPCEConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ListVPCEConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListVPCEConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListVPCEConfigurationsRequest,
    output: Schemas_ListVPCEConfigurationsResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const purchaseOfferingOperation = () =>
  ({
    name: "PurchaseOffering",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.PurchaseOffering",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PurchaseOfferingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PurchaseOfferingRequest,
    output: Schemas_PurchaseOfferingResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotEligibleException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const renewOfferingOperation = () =>
  ({
    name: "RenewOffering",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.RenewOffering",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RenewOfferingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RenewOfferingRequest,
    output: Schemas_RenewOfferingResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotEligibleException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const scheduleRunOperation = () =>
  ({
    name: "ScheduleRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.ScheduleRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ScheduleRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ScheduleRunRequest,
    output: Schemas_ScheduleRunResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorIdempotencyException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const stopJobOperation = () =>
  ({
    name: "StopJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.StopJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopJobRequest,
    output: Schemas_StopJobResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const stopRemoteAccessSessionOperation = () =>
  ({
    name: "StopRemoteAccessSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.StopRemoteAccessSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopRemoteAccessSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopRemoteAccessSessionRequest,
    output: Schemas_StopRemoteAccessSessionResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const stopRunOperation = () =>
  ({
    name: "StopRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.StopRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopRunRequest,
    output: Schemas_StopRunResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorTagOperationException,
      deviceFarmErrorTagPolicyException,
      deviceFarmErrorTooManyTagsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorTagOperationException,
    ],
  }) as const;

const updateDeviceInstanceOperation = () =>
  ({
    name: "UpdateDeviceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateDeviceInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDeviceInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDeviceInstanceRequest,
    output: Schemas_UpdateDeviceInstanceResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const updateDevicePoolOperation = () =>
  ({
    name: "UpdateDevicePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateDevicePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDevicePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDevicePoolRequest,
    output: Schemas_UpdateDevicePoolResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const updateInstanceProfileOperation = () =>
  ({
    name: "UpdateInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateInstanceProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateInstanceProfileRequest,
    output: Schemas_UpdateInstanceProfileResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const updateNetworkProfileOperation = () =>
  ({
    name: "UpdateNetworkProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateNetworkProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNetworkProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNetworkProfileRequest,
    output: Schemas_UpdateNetworkProfileResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProjectRequest,
    output: Schemas_UpdateProjectResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const updateTestGridProjectOperation = () =>
  ({
    name: "UpdateTestGridProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateTestGridProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateTestGridProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateTestGridProjectRequest,
    output: Schemas_UpdateTestGridProjectResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorInternalServiceException,
    ],
  }) as const;

const updateUploadOperation = () =>
  ({
    name: "UpdateUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateUploadRequest,
    output: Schemas_UpdateUploadResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorLimitExceededException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

const updateVPCEConfigurationOperation = () =>
  ({
    name: "UpdateVPCEConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DeviceFarm_20150623.UpdateVPCEConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateVPCEConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateVPCEConfigurationRequest,
    output: Schemas_UpdateVPCEConfigurationResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorInvalidOperationException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

/** Creates a device pool. */
export const makeCreateDevicePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createDevicePoolOperation()),
  );

/** Creates a profile that can be applied to one or more private fleet device instances. */
export const makeCreateInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createInstanceProfileOperation()),
  );

/** Creates a network profile. */
export const makeCreateNetworkProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createNetworkProfileOperation()),
  );

/** Creates a project. */
export const makeCreateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createProjectOperation()),
  );

/** Specifies and starts a remote access session. */
export const makeCreateRemoteAccessSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createRemoteAccessSessionOperation()),
  );

/** Creates a Selenium testing project. Projects are used to track TestGridSession instances. */
export const makeCreateTestGridProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createTestGridProjectOperation()),
  );

/** Creates a signed, short-term URL that can be passed to a Selenium RemoteWebDriver constructor. */
export const makeCreateTestGridUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createTestGridUrlOperation()),
  );

/** Uploads an app or test scripts. */
export const makeCreateUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createUploadOperation()),
  );

/** Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint. */
export const makeCreateVPCEConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createVPCEConfigurationOperation()),
  );

/** Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system. Success means AWS accepted the request. */
export const makeDeleteDevicePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteDevicePoolOperation()),
  );

/** Deletes a profile that can be applied to one or more private device instances. Success means AWS accepted the request. */
export const makeDeleteInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteInstanceProfileOperation()),
  );

/** Deletes a network profile. Success means AWS accepted the request. */
export const makeDeleteNetworkProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteNetworkProfileOperation()),
  );

/** Deletes an AWS Device Farm project, given the project ARN. You cannot delete a project if it has an active run or session. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteProjectOperation()),
  );

/** Deletes a completed remote access session and its results. You cannot delete a remote access session if it is still active. Success means AWS accepted the request. */
export const makeDeleteRemoteAccessSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteRemoteAccessSessionOperation()),
  );

/** Deletes the run, given the run ARN. You cannot delete a run if it is still active. Success means AWS accepted the request. */
export const makeDeleteRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteRunOperation()),
  );

/** Deletes a Selenium testing project and all content generated under it. You cannot delete a project if it has active sessions. Success means AWS accepted the request. */
export const makeDeleteTestGridProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteTestGridProjectOperation()),
  );

/** Deletes an upload given the upload ARN. Success means AWS accepted the request. */
export const makeDeleteUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteUploadOperation()),
  );

/** Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint. Success means AWS accepted the request. */
export const makeDeleteVPCEConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteVPCEConfigurationOperation()),
  );

/** Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getAccountSettingsOperation()),
  );

/** Gets information about a unique device type. */
export const makeGetDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDeviceOperation()),
  );

/** Returns information about a device instance that belongs to a private device fleet. */
export const makeGetDeviceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDeviceInstanceOperation()),
  );

/** Gets information about a device pool. */
export const makeGetDevicePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDevicePoolOperation()),
  );

/** Gets information about compatibility with a device pool. */
export const makeGetDevicePoolCompatibility = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDevicePoolCompatibilityOperation()),
  );

/** Returns information about the specified instance profile. */
export const makeGetInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getInstanceProfileOperation()),
  );

/** Gets information about a job. */
export const makeGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getJobOperation()),
  );

/** Returns information about a network profile. */
export const makeGetNetworkProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getNetworkProfileOperation()),
  );

/** Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use getOfferingStatusPages to read subsequent pages. */
export const makeGetOfferingStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getOfferingStatusOperation()),
  );

/** Gets information about a project. */
export const makeGetProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getProjectOperation()),
  );

/** Returns a link to a currently running remote access session. */
export const makeGetRemoteAccessSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getRemoteAccessSessionOperation()),
  );

/** Gets information about a run. */
export const makeGetRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getRunOperation()),
  );

/** Gets information about a suite. */
export const makeGetSuite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getSuiteOperation()),
  );

/** Gets information about a test. */
export const makeGetTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getTestOperation()),
  );

/** Retrieves information about a Selenium testing project. */
export const makeGetTestGridProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getTestGridProjectOperation()),
  );

/** A session is an instance of a browser created through a RemoteWebDriver with the URL from CreateTestGridUrlResult. You can use the following to look up sessions: */
export const makeGetTestGridSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getTestGridSessionOperation()),
  );

/** Gets information about an upload. */
export const makeGetUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getUploadOperation()),
  );

/** Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint. */
export const makeGetVPCEConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getVPCEConfigurationOperation()),
  );

/** Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format. */
export const makeInstallToRemoteAccessSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(
      installToRemoteAccessSessionOperation(),
    ),
  );

/** Gets information about artifacts. This call returns one page. Use listArtifactsPages to read subsequent pages. */
export const makeListArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listArtifactsOperation()),
  );

/** Returns information about the private device instances associated with one or more AWS accounts. */
export const makeListDeviceInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listDeviceInstancesOperation()),
  );

/** Gets information about device pools. This call returns one page. Use listDevicePoolsPages to read subsequent pages. */
export const makeListDevicePools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listDevicePoolsOperation()),
  );

/** Gets information about unique device types. This call returns one page. Use listDevicesPages to read subsequent pages. */
export const makeListDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listDevicesOperation()),
  );

/** Returns information about all the instance profiles in an AWS account. */
export const makeListInstanceProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listInstanceProfilesOperation()),
  );

/** Gets information about jobs for a given test run. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listJobsOperation()),
  );

/** Returns the list of available network profiles. */
export const makeListNetworkProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listNetworkProfilesOperation()),
  );

/** Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a NotEligible error if the caller is not permitted to invoke the operation. Contact aws-devicefarm-support@amazon.com if you must be able to invoke this operation. */
export const makeListOfferingPromotions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listOfferingPromotionsOperation()),
  );

/** Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use listOfferingTransactionsPages to read subsequent pages. */
export const makeListOfferingTransactions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listOfferingTransactionsOperation()),
  );

/** Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use listOfferingsPages to read subsequent pages. */
export const makeListOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listOfferingsOperation()),
  );

/** Gets information about projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listProjectsOperation()),
  );

/** Returns a list of all currently running remote access sessions. */
export const makeListRemoteAccessSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listRemoteAccessSessionsOperation()),
  );

/** Gets information about runs, given an AWS Device Farm project ARN. This call returns one page. Use listRunsPages to read subsequent pages. */
export const makeListRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listRunsOperation()),
  );

/** Gets information about samples, given an AWS Device Farm job ARN. This call returns one page. Use listSamplesPages to read subsequent pages. */
export const makeListSamples = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listSamplesOperation()),
  );

/** Gets information about test suites for a given job. This call returns one page. Use listSuitesPages to read subsequent pages. */
export const makeListSuites = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listSuitesOperation()),
  );

/** List the tags for an AWS Device Farm resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTagsForResourceOperation()),
  );

/** Gets a list of all Selenium testing projects in your account. This call returns one page. Use listTestGridProjectsPages to read subsequent pages. */
export const makeListTestGridProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestGridProjectsOperation()),
  );

/** Returns a list of the actions taken in a TestGridSession. This call returns one page. Use listTestGridSessionActionsPages to read subsequent pages. */
export const makeListTestGridSessionActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestGridSessionActionsOperation()),
  );

/** Retrieves a list of artifacts created during the session. This call returns one page. Use listTestGridSessionArtifactsPages to read subsequent pages. */
export const makeListTestGridSessionArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(
      listTestGridSessionArtifactsOperation(),
    ),
  );

/** Retrieves a list of sessions for a TestGridProject. This call returns one page. Use listTestGridSessionsPages to read subsequent pages. */
export const makeListTestGridSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestGridSessionsOperation()),
  );

/** Gets information about tests in a given test suite. This call returns one page. Use listTestsPages to read subsequent pages. */
export const makeListTests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestsOperation()),
  );

/** Gets information about unique problems, such as exceptions or crashes. This call returns one page. Use listUniqueProblemsPages to read subsequent pages. */
export const makeListUniqueProblems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listUniqueProblemsOperation()),
  );

/** Gets information about uploads, given an AWS Device Farm project ARN. This call returns one page. Use listUploadsPages to read subsequent pages. */
export const makeListUploads = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listUploadsOperation()),
  );

/** Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account. */
export const makeListVPCEConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listVPCEConfigurationsOperation()),
  );

/** Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. */
export const makePurchaseOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(purchaseOfferingOperation()),
  );

/** Explicitly sets the quantity of devices to renew for an offering, starting from the effectiveDate of the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. */
export const makeRenewOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(renewOfferingOperation()),
  );

/** Schedules a run. */
export const makeScheduleRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(scheduleRunOperation()),
  );

/** Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed. */
export const makeStopJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(stopJobOperation()),
  );

/** Ends a specified remote access session. */
export const makeStopRemoteAccessSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(stopRemoteAccessSessionOperation()),
  );

/** Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on devices where tests have not started. You are not billed for these devices. On devices where tests have started executing, setup suite and teardown suite tests run to completion on those devices. You are billed for setup, teardown, and any tests that were in progress or already completed. */
export const makeStopRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(stopRunOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(tagResourceOperation()),
  );

/** Deletes the specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(untagResourceOperation()),
  );

/** Updates information about a private device instance. */
export const makeUpdateDeviceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateDeviceInstanceOperation()),
  );

/** Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all). */
export const makeUpdateDevicePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateDevicePoolOperation()),
  );

/** Updates information about an existing private device instance profile. */
export const makeUpdateInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateInstanceProfileOperation()),
  );

/** Updates the network profile. */
export const makeUpdateNetworkProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateNetworkProfileOperation()),
  );

/** Modifies the specified project name, given the project ARN and a new name. */
export const makeUpdateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateProjectOperation()),
  );

/** Change details of a project. */
export const makeUpdateTestGridProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateTestGridProjectOperation()),
  );

/** Updates an uploaded test spec. */
export const makeUpdateUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateUploadOperation()),
  );

/** Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration. */
export const makeUpdateVPCEConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateVPCEConfigurationOperation()),
  );

/** The makeDeviceFarmClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDeviceFarmClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(deviceFarmService);
    const bindOperationPages = aws.bindOperationPages(deviceFarmService);
    const getOfferingStatusOperationDefinition = getOfferingStatusOperation();
    const listArtifactsOperationDefinition = listArtifactsOperation();
    const listDevicePoolsOperationDefinition = listDevicePoolsOperation();
    const listDevicesOperationDefinition = listDevicesOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listOfferingTransactionsOperationDefinition =
      listOfferingTransactionsOperation();
    const listOfferingsOperationDefinition = listOfferingsOperation();
    const listProjectsOperationDefinition = listProjectsOperation();
    const listRunsOperationDefinition = listRunsOperation();
    const listSamplesOperationDefinition = listSamplesOperation();
    const listSuitesOperationDefinition = listSuitesOperation();
    const listTestGridProjectsOperationDefinition =
      listTestGridProjectsOperation();
    const listTestGridSessionActionsOperationDefinition =
      listTestGridSessionActionsOperation();
    const listTestGridSessionArtifactsOperationDefinition =
      listTestGridSessionArtifactsOperation();
    const listTestGridSessionsOperationDefinition =
      listTestGridSessionsOperation();
    const listTestsOperationDefinition = listTestsOperation();
    const listUniqueProblemsOperationDefinition = listUniqueProblemsOperation();
    const listUploadsOperationDefinition = listUploadsOperation();
    return {
      /** Creates a device pool. */
      createDevicePool: bindOperation(createDevicePoolOperation()),
      /** Creates a profile that can be applied to one or more private fleet device instances. */
      createInstanceProfile: bindOperation(createInstanceProfileOperation()),
      /** Creates a network profile. */
      createNetworkProfile: bindOperation(createNetworkProfileOperation()),
      /** Creates a project. */
      createProject: bindOperation(createProjectOperation()),
      /** Specifies and starts a remote access session. */
      createRemoteAccessSession: bindOperation(
        createRemoteAccessSessionOperation(),
      ),
      /** Creates a Selenium testing project. Projects are used to track TestGridSession instances. */
      createTestGridProject: bindOperation(createTestGridProjectOperation()),
      /** Creates a signed, short-term URL that can be passed to a Selenium RemoteWebDriver constructor. */
      createTestGridUrl: bindOperation(createTestGridUrlOperation()),
      /** Uploads an app or test scripts. */
      createUpload: bindOperation(createUploadOperation()),
      /** Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint. */
      createVPCEConfiguration: bindOperation(
        createVPCEConfigurationOperation(),
      ),
      /** Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system. Success means AWS accepted the request. */
      deleteDevicePool: bindOperation(deleteDevicePoolOperation()),
      /** Deletes a profile that can be applied to one or more private device instances. Success means AWS accepted the request. */
      deleteInstanceProfile: bindOperation(deleteInstanceProfileOperation()),
      /** Deletes a network profile. Success means AWS accepted the request. */
      deleteNetworkProfile: bindOperation(deleteNetworkProfileOperation()),
      /** Deletes an AWS Device Farm project, given the project ARN. You cannot delete a project if it has an active run or session. Success means AWS accepted the request. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** Deletes a completed remote access session and its results. You cannot delete a remote access session if it is still active. Success means AWS accepted the request. */
      deleteRemoteAccessSession: bindOperation(
        deleteRemoteAccessSessionOperation(),
      ),
      /** Deletes the run, given the run ARN. You cannot delete a run if it is still active. Success means AWS accepted the request. */
      deleteRun: bindOperation(deleteRunOperation()),
      /** Deletes a Selenium testing project and all content generated under it. You cannot delete a project if it has active sessions. Success means AWS accepted the request. */
      deleteTestGridProject: bindOperation(deleteTestGridProjectOperation()),
      /** Deletes an upload given the upload ARN. Success means AWS accepted the request. */
      deleteUpload: bindOperation(deleteUploadOperation()),
      /** Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint. Success means AWS accepted the request. */
      deleteVPCEConfiguration: bindOperation(
        deleteVPCEConfigurationOperation(),
      ),
      /** Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Gets information about a unique device type. */
      getDevice: bindOperation(getDeviceOperation()),
      /** Returns information about a device instance that belongs to a private device fleet. */
      getDeviceInstance: bindOperation(getDeviceInstanceOperation()),
      /** Gets information about a device pool. */
      getDevicePool: bindOperation(getDevicePoolOperation()),
      /** Gets information about compatibility with a device pool. */
      getDevicePoolCompatibility: bindOperation(
        getDevicePoolCompatibilityOperation(),
      ),
      /** Returns information about the specified instance profile. */
      getInstanceProfile: bindOperation(getInstanceProfileOperation()),
      /** Gets information about a job. */
      getJob: bindOperation(getJobOperation()),
      /** Returns information about a network profile. */
      getNetworkProfile: bindOperation(getNetworkProfileOperation()),
      /** Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use getOfferingStatusPages to read subsequent pages. */
      getOfferingStatus: bindOperation(getOfferingStatusOperationDefinition),
      /** Gets information about a project. */
      getProject: bindOperation(getProjectOperation()),
      /** Returns a link to a currently running remote access session. */
      getRemoteAccessSession: bindOperation(getRemoteAccessSessionOperation()),
      /** Gets information about a run. */
      getRun: bindOperation(getRunOperation()),
      /** Gets information about a suite. */
      getSuite: bindOperation(getSuiteOperation()),
      /** Gets information about a test. */
      getTest: bindOperation(getTestOperation()),
      /** Retrieves information about a Selenium testing project. */
      getTestGridProject: bindOperation(getTestGridProjectOperation()),
      /** A session is an instance of a browser created through a RemoteWebDriver with the URL from CreateTestGridUrlResult. You can use the following to look up sessions: */
      getTestGridSession: bindOperation(getTestGridSessionOperation()),
      /** Gets information about an upload. */
      getUpload: bindOperation(getUploadOperation()),
      /** Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint. */
      getVPCEConfiguration: bindOperation(getVPCEConfigurationOperation()),
      /** Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format. */
      installToRemoteAccessSession: bindOperation(
        installToRemoteAccessSessionOperation(),
      ),
      /** Gets information about artifacts. This call returns one page. Use listArtifactsPages to read subsequent pages. */
      listArtifacts: bindOperation(listArtifactsOperationDefinition),
      /** Returns information about the private device instances associated with one or more AWS accounts. */
      listDeviceInstances: bindOperation(listDeviceInstancesOperation()),
      /** Gets information about device pools. This call returns one page. Use listDevicePoolsPages to read subsequent pages. */
      listDevicePools: bindOperation(listDevicePoolsOperationDefinition),
      /** Gets information about unique device types. This call returns one page. Use listDevicesPages to read subsequent pages. */
      listDevices: bindOperation(listDevicesOperationDefinition),
      /** Returns information about all the instance profiles in an AWS account. */
      listInstanceProfiles: bindOperation(listInstanceProfilesOperation()),
      /** Gets information about jobs for a given test run. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** Returns the list of available network profiles. */
      listNetworkProfiles: bindOperation(listNetworkProfilesOperation()),
      /** Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a NotEligible error if the caller is not permitted to invoke the operation. Contact aws-devicefarm-support@amazon.com if you must be able to invoke this operation. */
      listOfferingPromotions: bindOperation(listOfferingPromotionsOperation()),
      /** Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use listOfferingTransactionsPages to read subsequent pages. */
      listOfferingTransactions: bindOperation(
        listOfferingTransactionsOperationDefinition,
      ),
      /** Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use listOfferingsPages to read subsequent pages. */
      listOfferings: bindOperation(listOfferingsOperationDefinition),
      /** Gets information about projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
      listProjects: bindOperation(listProjectsOperationDefinition),
      /** Returns a list of all currently running remote access sessions. */
      listRemoteAccessSessions: bindOperation(
        listRemoteAccessSessionsOperation(),
      ),
      /** Gets information about runs, given an AWS Device Farm project ARN. This call returns one page. Use listRunsPages to read subsequent pages. */
      listRuns: bindOperation(listRunsOperationDefinition),
      /** Gets information about samples, given an AWS Device Farm job ARN. This call returns one page. Use listSamplesPages to read subsequent pages. */
      listSamples: bindOperation(listSamplesOperationDefinition),
      /** Gets information about test suites for a given job. This call returns one page. Use listSuitesPages to read subsequent pages. */
      listSuites: bindOperation(listSuitesOperationDefinition),
      /** List the tags for an AWS Device Farm resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Gets a list of all Selenium testing projects in your account. This call returns one page. Use listTestGridProjectsPages to read subsequent pages. */
      listTestGridProjects: bindOperation(
        listTestGridProjectsOperationDefinition,
      ),
      /** Returns a list of the actions taken in a TestGridSession. This call returns one page. Use listTestGridSessionActionsPages to read subsequent pages. */
      listTestGridSessionActions: bindOperation(
        listTestGridSessionActionsOperationDefinition,
      ),
      /** Retrieves a list of artifacts created during the session. This call returns one page. Use listTestGridSessionArtifactsPages to read subsequent pages. */
      listTestGridSessionArtifacts: bindOperation(
        listTestGridSessionArtifactsOperationDefinition,
      ),
      /** Retrieves a list of sessions for a TestGridProject. This call returns one page. Use listTestGridSessionsPages to read subsequent pages. */
      listTestGridSessions: bindOperation(
        listTestGridSessionsOperationDefinition,
      ),
      /** Gets information about tests in a given test suite. This call returns one page. Use listTestsPages to read subsequent pages. */
      listTests: bindOperation(listTestsOperationDefinition),
      /** Gets information about unique problems, such as exceptions or crashes. This call returns one page. Use listUniqueProblemsPages to read subsequent pages. */
      listUniqueProblems: bindOperation(listUniqueProblemsOperationDefinition),
      /** Gets information about uploads, given an AWS Device Farm project ARN. This call returns one page. Use listUploadsPages to read subsequent pages. */
      listUploads: bindOperation(listUploadsOperationDefinition),
      /** Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account. */
      listVPCEConfigurations: bindOperation(listVPCEConfigurationsOperation()),
      /** Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. */
      purchaseOffering: bindOperation(purchaseOfferingOperation()),
      /** Explicitly sets the quantity of devices to renew for an offering, starting from the effectiveDate of the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. */
      renewOffering: bindOperation(renewOfferingOperation()),
      /** Schedules a run. */
      scheduleRun: bindOperation(scheduleRunOperation()),
      /** Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed. */
      stopJob: bindOperation(stopJobOperation()),
      /** Ends a specified remote access session. */
      stopRemoteAccessSession: bindOperation(
        stopRemoteAccessSessionOperation(),
      ),
      /** Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on devices where tests have not started. You are not billed for these devices. On devices where tests have started executing, setup suite and teardown suite tests run to completion on those devices. You are billed for setup, teardown, and any tests that were in progress or already completed. */
      stopRun: bindOperation(stopRunOperation()),
      /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes the specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates information about a private device instance. */
      updateDeviceInstance: bindOperation(updateDeviceInstanceOperation()),
      /** Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all). */
      updateDevicePool: bindOperation(updateDevicePoolOperation()),
      /** Updates information about an existing private device instance profile. */
      updateInstanceProfile: bindOperation(updateInstanceProfileOperation()),
      /** Updates the network profile. */
      updateNetworkProfile: bindOperation(updateNetworkProfileOperation()),
      /** Modifies the specified project name, given the project ARN and a new name. */
      updateProject: bindOperation(updateProjectOperation()),
      /** Change details of a project. */
      updateTestGridProject: bindOperation(updateTestGridProjectOperation()),
      /** Updates an uploaded test spec. */
      updateUpload: bindOperation(updateUploadOperation()),
      /** Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration. */
      updateVPCEConfiguration: bindOperation(
        updateVPCEConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOfferingStatusPages: bindOperationPages(
        getOfferingStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listArtifactsPages: bindOperationPages(listArtifactsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevicePoolsPages: bindOperationPages(
        listDevicePoolsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevicesPages: bindOperationPages(listDevicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOfferingTransactionsPages: bindOperationPages(
        listOfferingTransactionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOfferingsPages: bindOperationPages(listOfferingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRunsPages: bindOperationPages(listRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSamplesPages: bindOperationPages(listSamplesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSuitesPages: bindOperationPages(listSuitesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestGridProjectsPages: bindOperationPages(
        listTestGridProjectsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestGridSessionActionsPages: bindOperationPages(
        listTestGridSessionActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestGridSessionArtifactsPages: bindOperationPages(
        listTestGridSessionArtifactsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestGridSessionsPages: bindOperationPages(
        listTestGridSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestsPages: bindOperationPages(listTestsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUniqueProblemsPages: bindOperationPages(
        listUniqueProblemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUploadsPages: bindOperationPages(listUploadsOperationDefinition),
    };
  },
);
