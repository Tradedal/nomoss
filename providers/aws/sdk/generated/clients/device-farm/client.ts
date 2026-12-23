import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  ArgumentException,
  CannotDeleteException,
  CreateDevicePoolRequest,
  CreateDevicePoolResult,
  CreateInstanceProfileRequest,
  CreateInstanceProfileResult,
  CreateNetworkProfileRequest,
  CreateNetworkProfileResult,
  CreateProjectRequest,
  CreateProjectResult,
  CreateRemoteAccessSessionRequest,
  CreateRemoteAccessSessionResult,
  CreateTestGridProjectRequest,
  CreateTestGridProjectResult,
  CreateTestGridUrlRequest,
  CreateTestGridUrlResult,
  CreateUploadRequest,
  CreateUploadResult,
  CreateVPCEConfigurationRequest,
  CreateVPCEConfigurationResult,
  DeleteDevicePoolRequest,
  DeleteInstanceProfileRequest,
  DeleteNetworkProfileRequest,
  DeleteProjectRequest,
  DeleteRemoteAccessSessionRequest,
  DeleteRunRequest,
  DeleteTestGridProjectRequest,
  DeleteUploadRequest,
  DeleteVPCEConfigurationRequest,
  GetAccountSettingsRequest,
  GetAccountSettingsResult,
  GetDeviceInstanceRequest,
  GetDeviceInstanceResult,
  GetDevicePoolCompatibilityRequest,
  GetDevicePoolCompatibilityResult,
  GetDevicePoolRequest,
  GetDevicePoolResult,
  GetDeviceRequest,
  GetDeviceResult,
  GetInstanceProfileRequest,
  GetInstanceProfileResult,
  GetJobRequest,
  GetJobResult,
  GetNetworkProfileRequest,
  GetNetworkProfileResult,
  GetOfferingStatusRequest,
  GetOfferingStatusResult,
  GetProjectRequest,
  GetProjectResult,
  GetRemoteAccessSessionRequest,
  GetRemoteAccessSessionResult,
  GetRunRequest,
  GetRunResult,
  GetSuiteRequest,
  GetSuiteResult,
  GetTestGridProjectRequest,
  GetTestGridProjectResult,
  GetTestGridSessionRequest,
  GetTestGridSessionResult,
  GetTestRequest,
  GetTestResult,
  GetUploadRequest,
  GetUploadResult,
  GetVPCEConfigurationRequest,
  GetVPCEConfigurationResult,
  IdempotencyException,
  InstallToRemoteAccessSessionRequest,
  InstallToRemoteAccessSessionResult,
  InternalServiceException,
  InvalidOperationException,
  LimitExceededException,
  ListArtifactsRequest,
  ListArtifactsResult,
  ListDeviceInstancesRequest,
  ListDeviceInstancesResult,
  ListDevicePoolsRequest,
  ListDevicePoolsResult,
  ListDevicesRequest,
  ListDevicesResult,
  ListInstanceProfilesRequest,
  ListInstanceProfilesResult,
  ListJobsRequest,
  ListJobsResult,
  ListNetworkProfilesRequest,
  ListNetworkProfilesResult,
  ListOfferingPromotionsRequest,
  ListOfferingPromotionsResult,
  ListOfferingsRequest,
  ListOfferingsResult,
  ListOfferingTransactionsRequest,
  ListOfferingTransactionsResult,
  ListProjectsRequest,
  ListProjectsResult,
  ListRemoteAccessSessionsRequest,
  ListRemoteAccessSessionsResult,
  ListRunsRequest,
  ListRunsResult,
  ListSamplesRequest,
  ListSamplesResult,
  ListSuitesRequest,
  ListSuitesResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTestGridProjectsRequest,
  ListTestGridProjectsResult,
  ListTestGridSessionActionsRequest,
  ListTestGridSessionActionsResult,
  ListTestGridSessionArtifactsRequest,
  ListTestGridSessionArtifactsResult,
  ListTestGridSessionsRequest,
  ListTestGridSessionsResult,
  ListTestsRequest,
  ListTestsResult,
  ListUniqueProblemsRequest,
  ListUniqueProblemsResult,
  ListUploadsRequest,
  ListUploadsResult,
  ListVPCEConfigurationsRequest,
  ListVPCEConfigurationsResult,
  NotEligibleException,
  NotFoundException,
  PurchaseOfferingRequest,
  PurchaseOfferingResult,
  RenewOfferingRequest,
  RenewOfferingResult,
  ScheduleRunRequest,
  ScheduleRunResult,
  ServiceAccountException,
  StopJobRequest,
  StopJobResult,
  StopRemoteAccessSessionRequest,
  StopRemoteAccessSessionResult,
  StopRunRequest,
  StopRunResult,
  TagOperationException,
  TagPolicyException,
  TagResourceRequest,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateDeviceInstanceRequest,
  UpdateDeviceInstanceResult,
  UpdateDevicePoolRequest,
  UpdateDevicePoolResult,
  UpdateInstanceProfileRequest,
  UpdateInstanceProfileResult,
  UpdateNetworkProfileRequest,
  UpdateNetworkProfileResult,
  UpdateProjectRequest,
  UpdateProjectResult,
  UpdateTestGridProjectRequest,
  UpdateTestGridProjectResult,
  UpdateUploadRequest,
  UpdateUploadResult,
  UpdateVPCEConfigurationRequest,
  UpdateVPCEConfigurationResult,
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
  schema: ArgumentException,
};

const deviceFarmErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const deviceFarmErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const deviceFarmErrorServiceAccountException = {
  name: "ServiceAccountException",
  retryable: null,
  schema: ServiceAccountException,
};

const deviceFarmErrorTagOperationException = {
  name: "TagOperationException",
  retryable: null,
  schema: TagOperationException,
};

const deviceFarmErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const deviceFarmErrorCannotDeleteException = {
  name: "CannotDeleteException",
  retryable: null,
  schema: CannotDeleteException,
};

const deviceFarmErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: InvalidOperationException,
};

const deviceFarmErrorNotEligibleException = {
  name: "NotEligibleException",
  retryable: null,
  schema: NotEligibleException,
};

const deviceFarmErrorIdempotencyException = {
  name: "IdempotencyException",
  retryable: null,
  schema: IdempotencyException,
};

const deviceFarmErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: TagPolicyException,
};

const deviceFarmErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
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
      payload: CreateDevicePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDevicePoolRequest,
    output: CreateDevicePoolResult,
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
      payload: CreateInstanceProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInstanceProfileRequest,
    output: CreateInstanceProfileResult,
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
      payload: CreateNetworkProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateNetworkProfileRequest,
    output: CreateNetworkProfileResult,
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
      payload: CreateProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProjectRequest,
    output: CreateProjectResult,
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
      payload: CreateRemoteAccessSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRemoteAccessSessionRequest,
    output: CreateRemoteAccessSessionResult,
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
      payload: CreateTestGridProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTestGridProjectRequest,
    output: CreateTestGridProjectResult,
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
      payload: CreateTestGridUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTestGridUrlRequest,
    output: CreateTestGridUrlResult,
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
      payload: CreateUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUploadRequest,
    output: CreateUploadResult,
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
      payload: CreateVPCEConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVPCEConfigurationRequest,
    output: CreateVPCEConfigurationResult,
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
      payload: DeleteDevicePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDevicePoolRequest,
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
      payload: DeleteInstanceProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInstanceProfileRequest,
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
      payload: DeleteNetworkProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteNetworkProfileRequest,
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
      payload: DeleteProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProjectRequest,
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
      payload: DeleteRemoteAccessSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRemoteAccessSessionRequest,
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
      payload: DeleteRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRunRequest,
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
      payload: DeleteTestGridProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTestGridProjectRequest,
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
      payload: DeleteUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUploadRequest,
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
      payload: DeleteVPCEConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteVPCEConfigurationRequest,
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
      payload: GetAccountSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAccountSettingsRequest,
    output: GetAccountSettingsResult,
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
      payload: GetDeviceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeviceRequest,
    output: GetDeviceResult,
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
      payload: GetDeviceInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeviceInstanceRequest,
    output: GetDeviceInstanceResult,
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
      payload: GetDevicePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDevicePoolRequest,
    output: GetDevicePoolResult,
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
      payload: GetDevicePoolCompatibilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDevicePoolCompatibilityRequest,
    output: GetDevicePoolCompatibilityResult,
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
      payload: GetInstanceProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceProfileRequest,
    output: GetInstanceProfileResult,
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
      payload: GetJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobRequest,
    output: GetJobResult,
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
      payload: GetNetworkProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetNetworkProfileRequest,
    output: GetNetworkProfileResult,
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
      payload: GetOfferingStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOfferingStatusRequest,
    output: GetOfferingStatusResult,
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
      payload: GetProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetProjectRequest,
    output: GetProjectResult,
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
      payload: GetRemoteAccessSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRemoteAccessSessionRequest,
    output: GetRemoteAccessSessionResult,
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
      payload: GetRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRunRequest,
    output: GetRunResult,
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
      payload: GetSuiteRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSuiteRequest,
    output: GetSuiteResult,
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
      payload: GetTestRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTestRequest,
    output: GetTestResult,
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
      payload: GetTestGridProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTestGridProjectRequest,
    output: GetTestGridProjectResult,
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
      payload: GetTestGridSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTestGridSessionRequest,
    output: GetTestGridSessionResult,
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
      payload: GetUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUploadRequest,
    output: GetUploadResult,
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
      payload: GetVPCEConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetVPCEConfigurationRequest,
    output: GetVPCEConfigurationResult,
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
      payload: InstallToRemoteAccessSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: InstallToRemoteAccessSessionRequest,
    output: InstallToRemoteAccessSessionResult,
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
      payload: ListArtifactsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListArtifactsRequest,
    output: ListArtifactsResult,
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
      payload: ListDeviceInstancesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeviceInstancesRequest,
    output: ListDeviceInstancesResult,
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
      payload: ListDevicePoolsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDevicePoolsRequest,
    output: ListDevicePoolsResult,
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
      payload: ListDevicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDevicesRequest,
    output: ListDevicesResult,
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
      payload: ListInstanceProfilesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInstanceProfilesRequest,
    output: ListInstanceProfilesResult,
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
      payload: ListJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListJobsRequest,
    output: ListJobsResult,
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
      payload: ListNetworkProfilesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNetworkProfilesRequest,
    output: ListNetworkProfilesResult,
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
      payload: ListOfferingPromotionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOfferingPromotionsRequest,
    output: ListOfferingPromotionsResult,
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
      payload: ListOfferingTransactionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOfferingTransactionsRequest,
    output: ListOfferingTransactionsResult,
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
      payload: ListOfferingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOfferingsRequest,
    output: ListOfferingsResult,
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
      payload: ListProjectsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProjectsRequest,
    output: ListProjectsResult,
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
      payload: ListRemoteAccessSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRemoteAccessSessionsRequest,
    output: ListRemoteAccessSessionsResult,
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
      payload: ListRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRunsRequest,
    output: ListRunsResult,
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
      payload: ListSamplesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSamplesRequest,
    output: ListSamplesResult,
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
      payload: ListSuitesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSuitesRequest,
    output: ListSuitesResult,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListTestGridProjectsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTestGridProjectsRequest,
    output: ListTestGridProjectsResult,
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
      payload: ListTestGridSessionActionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTestGridSessionActionsRequest,
    output: ListTestGridSessionActionsResult,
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
      payload: ListTestGridSessionArtifactsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTestGridSessionArtifactsRequest,
    output: ListTestGridSessionArtifactsResult,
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
      payload: ListTestGridSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTestGridSessionsRequest,
    output: ListTestGridSessionsResult,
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
      payload: ListTestsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTestsRequest,
    output: ListTestsResult,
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
      payload: ListUniqueProblemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUniqueProblemsRequest,
    output: ListUniqueProblemsResult,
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
      payload: ListUploadsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUploadsRequest,
    output: ListUploadsResult,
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
      payload: ListVPCEConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListVPCEConfigurationsRequest,
    output: ListVPCEConfigurationsResult,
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
      payload: PurchaseOfferingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PurchaseOfferingRequest,
    output: PurchaseOfferingResult,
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
      payload: RenewOfferingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RenewOfferingRequest,
    output: RenewOfferingResult,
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
      payload: ScheduleRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ScheduleRunRequest,
    output: ScheduleRunResult,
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
      payload: StopJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopJobRequest,
    output: StopJobResult,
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
      payload: StopRemoteAccessSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopRemoteAccessSessionRequest,
    output: StopRemoteAccessSessionResult,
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
      payload: StopRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopRunRequest,
    output: StopRunResult,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateDeviceInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDeviceInstanceRequest,
    output: UpdateDeviceInstanceResult,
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
      payload: UpdateDevicePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDevicePoolRequest,
    output: UpdateDevicePoolResult,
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
      payload: UpdateInstanceProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInstanceProfileRequest,
    output: UpdateInstanceProfileResult,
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
      payload: UpdateNetworkProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateNetworkProfileRequest,
    output: UpdateNetworkProfileResult,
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
      payload: UpdateProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProjectRequest,
    output: UpdateProjectResult,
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
      payload: UpdateTestGridProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTestGridProjectRequest,
    output: UpdateTestGridProjectResult,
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
      payload: UpdateUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUploadRequest,
    output: UpdateUploadResult,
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
      payload: UpdateVPCEConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateVPCEConfigurationRequest,
    output: UpdateVPCEConfigurationResult,
    errors: [
      deviceFarmErrorArgumentException,
      deviceFarmErrorInvalidOperationException,
      deviceFarmErrorNotFoundException,
      deviceFarmErrorServiceAccountException,
    ],
  }) as const;

/** Creates a device pool. */
export const makeCreateDevicePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createDevicePoolOperation()),
  );

/** Creates a profile that can be applied to one or more private fleet device instances. */
export const makeCreateInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createInstanceProfileOperation()),
  );

/** Creates a network profile. */
export const makeCreateNetworkProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createNetworkProfileOperation()),
  );

/** Creates a project. */
export const makeCreateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createProjectOperation()),
  );

/** Specifies and starts a remote access session. */
export const makeCreateRemoteAccessSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createRemoteAccessSessionOperation()),
  );

/** Creates a Selenium testing project. Projects are used to track TestGridSession instances. */
export const makeCreateTestGridProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createTestGridProjectOperation()),
  );

/** Creates a signed, short-term URL that can be passed to a Selenium RemoteWebDriver constructor. */
export const makeCreateTestGridUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createTestGridUrlOperation()),
  );

/** Uploads an app or test scripts. */
export const makeCreateUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createUploadOperation()),
  );

/** Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint. */
export const makeCreateVPCEConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(createVPCEConfigurationOperation()),
  );

/** Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system. Success means AWS accepted the request. */
export const makeDeleteDevicePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteDevicePoolOperation()),
  );

/** Deletes a profile that can be applied to one or more private device instances. Success means AWS accepted the request. */
export const makeDeleteInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteInstanceProfileOperation()),
  );

/** Deletes a network profile. Success means AWS accepted the request. */
export const makeDeleteNetworkProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteNetworkProfileOperation()),
  );

/** Deletes an AWS Device Farm project, given the project ARN. You cannot delete a project if it has an active run or session. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteProjectOperation()),
  );

/** Deletes a completed remote access session and its results. You cannot delete a remote access session if it is still active. Success means AWS accepted the request. */
export const makeDeleteRemoteAccessSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteRemoteAccessSessionOperation()),
  );

/** Deletes the run, given the run ARN. You cannot delete a run if it is still active. Success means AWS accepted the request. */
export const makeDeleteRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteRunOperation()),
  );

/** Deletes a Selenium testing project and all content generated under it. You cannot delete a project if it has active sessions. Success means AWS accepted the request. */
export const makeDeleteTestGridProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteTestGridProjectOperation()),
  );

/** Deletes an upload given the upload ARN. Success means AWS accepted the request. */
export const makeDeleteUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteUploadOperation()),
  );

/** Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint. Success means AWS accepted the request. */
export const makeDeleteVPCEConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(deleteVPCEConfigurationOperation()),
  );

/** Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account. */
export const makeGetAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getAccountSettingsOperation()),
  );

/** Gets information about a unique device type. */
export const makeGetDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDeviceOperation()),
  );

/** Returns information about a device instance that belongs to a private device fleet. */
export const makeGetDeviceInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDeviceInstanceOperation()),
  );

/** Gets information about a device pool. */
export const makeGetDevicePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDevicePoolOperation()),
  );

/** Gets information about compatibility with a device pool. */
export const makeGetDevicePoolCompatibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getDevicePoolCompatibilityOperation()),
  );

/** Returns information about the specified instance profile. */
export const makeGetInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getInstanceProfileOperation()),
  );

/** Gets information about a job. */
export const makeGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getJobOperation()),
  );

/** Returns information about a network profile. */
export const makeGetNetworkProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getNetworkProfileOperation()),
  );

/** Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use getOfferingStatusPages to read subsequent pages. */
export const makeGetOfferingStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getOfferingStatusOperation()),
  );

/** Gets information about a project. */
export const makeGetProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getProjectOperation()),
  );

/** Returns a link to a currently running remote access session. */
export const makeGetRemoteAccessSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getRemoteAccessSessionOperation()),
  );

/** Gets information about a run. */
export const makeGetRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getRunOperation()),
  );

/** Gets information about a suite. */
export const makeGetSuite = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getSuiteOperation()),
  );

/** Gets information about a test. */
export const makeGetTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getTestOperation()),
  );

/** Retrieves information about a Selenium testing project. */
export const makeGetTestGridProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getTestGridProjectOperation()),
  );

/** A session is an instance of a browser created through a RemoteWebDriver with the URL from CreateTestGridUrlResult. You can use the following to look up sessions: */
export const makeGetTestGridSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getTestGridSessionOperation()),
  );

/** Gets information about an upload. */
export const makeGetUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getUploadOperation()),
  );

/** Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint. */
export const makeGetVPCEConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(getVPCEConfigurationOperation()),
  );

/** Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format. */
export const makeInstallToRemoteAccessSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(
      installToRemoteAccessSessionOperation(),
    ),
  );

/** Gets information about artifacts. This call returns one page. Use listArtifactsPages to read subsequent pages. */
export const makeListArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listArtifactsOperation()),
  );

/** Returns information about the private device instances associated with one or more AWS accounts. */
export const makeListDeviceInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listDeviceInstancesOperation()),
  );

/** Gets information about device pools. This call returns one page. Use listDevicePoolsPages to read subsequent pages. */
export const makeListDevicePools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listDevicePoolsOperation()),
  );

/** Gets information about unique device types. This call returns one page. Use listDevicesPages to read subsequent pages. */
export const makeListDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listDevicesOperation()),
  );

/** Returns information about all the instance profiles in an AWS account. */
export const makeListInstanceProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listInstanceProfilesOperation()),
  );

/** Gets information about jobs for a given test run. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listJobsOperation()),
  );

/** Returns the list of available network profiles. */
export const makeListNetworkProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listNetworkProfilesOperation()),
  );

/** Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a NotEligible error if the caller is not permitted to invoke the operation. Contact aws-devicefarm-support@amazon.com if you must be able to invoke this operation. */
export const makeListOfferingPromotions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listOfferingPromotionsOperation()),
  );

/** Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use listOfferingTransactionsPages to read subsequent pages. */
export const makeListOfferingTransactions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listOfferingTransactionsOperation()),
  );

/** Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. This call returns one page. Use listOfferingsPages to read subsequent pages. */
export const makeListOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listOfferingsOperation()),
  );

/** Gets information about projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listProjectsOperation()),
  );

/** Returns a list of all currently running remote access sessions. */
export const makeListRemoteAccessSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listRemoteAccessSessionsOperation()),
  );

/** Gets information about runs, given an AWS Device Farm project ARN. This call returns one page. Use listRunsPages to read subsequent pages. */
export const makeListRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listRunsOperation()),
  );

/** Gets information about samples, given an AWS Device Farm job ARN. This call returns one page. Use listSamplesPages to read subsequent pages. */
export const makeListSamples = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listSamplesOperation()),
  );

/** Gets information about test suites for a given job. This call returns one page. Use listSuitesPages to read subsequent pages. */
export const makeListSuites = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listSuitesOperation()),
  );

/** List the tags for an AWS Device Farm resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTagsForResourceOperation()),
  );

/** Gets a list of all Selenium testing projects in your account. This call returns one page. Use listTestGridProjectsPages to read subsequent pages. */
export const makeListTestGridProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestGridProjectsOperation()),
  );

/** Returns a list of the actions taken in a TestGridSession. This call returns one page. Use listTestGridSessionActionsPages to read subsequent pages. */
export const makeListTestGridSessionActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestGridSessionActionsOperation()),
  );

/** Retrieves a list of artifacts created during the session. This call returns one page. Use listTestGridSessionArtifactsPages to read subsequent pages. */
export const makeListTestGridSessionArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(
      listTestGridSessionArtifactsOperation(),
    ),
  );

/** Retrieves a list of sessions for a TestGridProject. This call returns one page. Use listTestGridSessionsPages to read subsequent pages. */
export const makeListTestGridSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestGridSessionsOperation()),
  );

/** Gets information about tests in a given test suite. This call returns one page. Use listTestsPages to read subsequent pages. */
export const makeListTests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listTestsOperation()),
  );

/** Gets information about unique problems, such as exceptions or crashes. This call returns one page. Use listUniqueProblemsPages to read subsequent pages. */
export const makeListUniqueProblems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listUniqueProblemsOperation()),
  );

/** Gets information about uploads, given an AWS Device Farm project ARN. This call returns one page. Use listUploadsPages to read subsequent pages. */
export const makeListUploads = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listUploadsOperation()),
  );

/** Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account. */
export const makeListVPCEConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(listVPCEConfigurationsOperation()),
  );

/** Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. */
export const makePurchaseOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(purchaseOfferingOperation()),
  );

/** Explicitly sets the quantity of devices to renew for an offering, starting from the effectiveDate of the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com. */
export const makeRenewOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(renewOfferingOperation()),
  );

/** Schedules a run. */
export const makeScheduleRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(scheduleRunOperation()),
  );

/** Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed. */
export const makeStopJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(stopJobOperation()),
  );

/** Ends a specified remote access session. */
export const makeStopRemoteAccessSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(stopRemoteAccessSessionOperation()),
  );

/** Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on devices where tests have not started. You are not billed for these devices. On devices where tests have started executing, setup suite and teardown suite tests run to completion on those devices. You are billed for setup, teardown, and any tests that were in progress or already completed. */
export const makeStopRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(stopRunOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(tagResourceOperation()),
  );

/** Deletes the specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(untagResourceOperation()),
  );

/** Updates information about a private device instance. */
export const makeUpdateDeviceInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateDeviceInstanceOperation()),
  );

/** Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all). */
export const makeUpdateDevicePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateDevicePoolOperation()),
  );

/** Updates information about an existing private device instance profile. */
export const makeUpdateInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateInstanceProfileOperation()),
  );

/** Updates the network profile. */
export const makeUpdateNetworkProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateNetworkProfileOperation()),
  );

/** Modifies the specified project name, given the project ARN and a new name. */
export const makeUpdateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateProjectOperation()),
  );

/** Change details of a project. */
export const makeUpdateTestGridProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateTestGridProjectOperation()),
  );

/** Updates an uploaded test spec. */
export const makeUpdateUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateUploadOperation()),
  );

/** Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration. */
export const makeUpdateVPCEConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(deviceFarmService)(updateVPCEConfigurationOperation()),
  );

/** The makeDeviceFarmClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDeviceFarmClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    createVPCEConfiguration: bindOperation(createVPCEConfigurationOperation()),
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
    deleteVPCEConfiguration: bindOperation(deleteVPCEConfigurationOperation()),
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
    stopRemoteAccessSession: bindOperation(stopRemoteAccessSessionOperation()),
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
    updateVPCEConfiguration: bindOperation(updateVPCEConfigurationOperation()),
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
});
