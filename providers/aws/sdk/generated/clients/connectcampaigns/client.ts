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
  ConflictException as Schemas_ConflictException,
  CreateCampaignRequest as Schemas_CreateCampaignRequest,
  CreateCampaignResponseContent as Schemas_CreateCampaignResponseContent,
  DeleteCampaignRequest as Schemas_DeleteCampaignRequest,
  DeleteConnectInstanceConfigRequest as Schemas_DeleteConnectInstanceConfigRequest,
  DeleteInstanceOnboardingJobRequest as Schemas_DeleteInstanceOnboardingJobRequest,
  DescribeCampaignRequest as Schemas_DescribeCampaignRequest,
  DescribeCampaignResponseContent as Schemas_DescribeCampaignResponseContent,
  GetCampaignStateBatchRequest as Schemas_GetCampaignStateBatchRequest,
  GetCampaignStateBatchResponseContent as Schemas_GetCampaignStateBatchResponseContent,
  GetCampaignStateRequest as Schemas_GetCampaignStateRequest,
  GetCampaignStateResponseContent as Schemas_GetCampaignStateResponseContent,
  GetConnectInstanceConfigRequest as Schemas_GetConnectInstanceConfigRequest,
  GetConnectInstanceConfigResponseContent as Schemas_GetConnectInstanceConfigResponseContent,
  GetInstanceOnboardingJobStatusRequest as Schemas_GetInstanceOnboardingJobStatusRequest,
  GetInstanceOnboardingJobStatusResponseContent as Schemas_GetInstanceOnboardingJobStatusResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidCampaignStateException as Schemas_InvalidCampaignStateException,
  InvalidStateException as Schemas_InvalidStateException,
  ListCampaignsRequest as Schemas_ListCampaignsRequest,
  ListCampaignsResponseContent as Schemas_ListCampaignsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PauseCampaignRequest as Schemas_PauseCampaignRequest,
  PutDialRequestBatchRequest as Schemas_PutDialRequestBatchRequest,
  PutDialRequestBatchResponseContent as Schemas_PutDialRequestBatchResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResumeCampaignRequest as Schemas_ResumeCampaignRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCampaignRequest as Schemas_StartCampaignRequest,
  StartInstanceOnboardingJobRequest as Schemas_StartInstanceOnboardingJobRequest,
  StartInstanceOnboardingJobResponseContent as Schemas_StartInstanceOnboardingJobResponseContent,
  StopCampaignRequest as Schemas_StopCampaignRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCampaignDialerConfigRequest as Schemas_UpdateCampaignDialerConfigRequest,
  UpdateCampaignNameRequest as Schemas_UpdateCampaignNameRequest,
  UpdateCampaignOutboundCallConfigRequest as Schemas_UpdateCampaignOutboundCallConfigRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const connectCampaignsService: AwsServiceDefinition = {
  service: "com.amazonaws.connectcampaigns#AmazonConnectCampaignService",
  version: "2021-01-30",
  protocol: "restJson1",
  signingName: "connect-campaigns",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-campaigns.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-campaigns.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-campaigns.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-campaigns.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-campaigns.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-campaigns.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-campaigns-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-campaigns-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-campaigns-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-campaigns-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-campaigns-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-campaigns-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-campaigns.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-campaigns.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-campaigns.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-campaigns.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-campaigns.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-campaigns.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-campaigns-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-campaigns-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-campaigns-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-campaigns-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-campaigns-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-campaigns-fips.{region}.api.amazonwebservices.eu",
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

const connectCampaignsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const connectCampaignsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const connectCampaignsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const connectCampaignsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const connectCampaignsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const connectCampaignsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const connectCampaignsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const connectCampaignsErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const connectCampaignsErrorInvalidCampaignStateException = {
  name: "InvalidCampaignStateException",
  retryable: null,
  schema: Schemas_InvalidCampaignStateException,
};

const createCampaignOperation = () =>
  ({
    name: "CreateCampaign",
    method: "PUT",
    path: "/campaigns",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCampaignRequest.mapFields(
        FxStruct_pick([
          "connectInstanceId",
          "name",
          "dialerConfig",
          "outboundCallConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCampaignRequest,
    output: Schemas_CreateCampaignResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorServiceQuotaExceededException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const deleteCampaignOperation = () =>
  ({
    name: "DeleteCampaign",
    method: "DELETE",
    path: "/campaigns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const deleteConnectInstanceConfigOperation = () =>
  ({
    name: "DeleteConnectInstanceConfig",
    method: "DELETE",
    path: "/connect-instance/:connectInstanceId/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectInstanceConfigRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
    },
    input: Schemas_DeleteConnectInstanceConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const deleteInstanceOnboardingJobOperation = () =>
  ({
    name: "DeleteInstanceOnboardingJob",
    method: "DELETE",
    path: "/connect-instance/:connectInstanceId/onboarding",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInstanceOnboardingJobRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
    },
    input: Schemas_DeleteInstanceOnboardingJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const describeCampaignOperation = () =>
  ({
    name: "DescribeCampaign",
    method: "GET",
    path: "/campaigns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DescribeCampaignRequest,
    output: Schemas_DescribeCampaignResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const getCampaignStateOperation = () =>
  ({
    name: "GetCampaignState",
    method: "GET",
    path: "/campaigns/:id/state",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignStateRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetCampaignStateRequest,
    output: Schemas_GetCampaignStateResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const getCampaignStateBatchOperation = () =>
  ({
    name: "GetCampaignStateBatch",
    method: "POST",
    path: "/campaigns-state",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCampaignStateBatchRequest.mapFields(
        FxStruct_pick(["campaignIds"]),
      ),
    },
    input: Schemas_GetCampaignStateBatchRequest,
    output: Schemas_GetCampaignStateBatchResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const getConnectInstanceConfigOperation = () =>
  ({
    name: "GetConnectInstanceConfig",
    method: "GET",
    path: "/connect-instance/:connectInstanceId/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectInstanceConfigRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
    },
    input: Schemas_GetConnectInstanceConfigRequest,
    output: Schemas_GetConnectInstanceConfigResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const getInstanceOnboardingJobStatusOperation = () =>
  ({
    name: "GetInstanceOnboardingJobStatus",
    method: "GET",
    path: "/connect-instance/:connectInstanceId/onboarding",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInstanceOnboardingJobStatusRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
    },
    input: Schemas_GetInstanceOnboardingJobStatusRequest,
    output: Schemas_GetInstanceOnboardingJobStatusResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const listCampaignsOperation = () =>
  ({
    name: "ListCampaigns",
    method: "POST",
    path: "/campaigns-summary",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCampaignsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListCampaignsRequest,
    output: Schemas_ListCampaignsResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const pauseCampaignOperation = () =>
  ({
    name: "PauseCampaign",
    method: "POST",
    path: "/campaigns/:id/pause",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PauseCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_PauseCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidCampaignStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const putDialRequestBatchOperation = () =>
  ({
    name: "PutDialRequestBatch",
    method: "PUT",
    path: "/campaigns/:id/dial-requests",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutDialRequestBatchRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_PutDialRequestBatchRequest.mapFields(
        FxStruct_pick(["dialRequests"]),
      ),
    },
    input: Schemas_PutDialRequestBatchRequest,
    output: Schemas_PutDialRequestBatchResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidCampaignStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const resumeCampaignOperation = () =>
  ({
    name: "ResumeCampaign",
    method: "POST",
    path: "/campaigns/:id/resume",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResumeCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_ResumeCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidCampaignStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const startCampaignOperation = () =>
  ({
    name: "StartCampaign",
    method: "POST",
    path: "/campaigns/:id/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_StartCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidCampaignStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const startInstanceOnboardingJobOperation = () =>
  ({
    name: "StartInstanceOnboardingJob",
    method: "PUT",
    path: "/connect-instance/:connectInstanceId/onboarding",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartInstanceOnboardingJobRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
      payload: Schemas_StartInstanceOnboardingJobRequest.mapFields(
        FxStruct_pick(["encryptionConfig"]),
      ),
    },
    input: Schemas_StartInstanceOnboardingJobRequest,
    output: Schemas_StartInstanceOnboardingJobResponseContent,
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const stopCampaignOperation = () =>
  ({
    name: "StopCampaign",
    method: "POST",
    path: "/campaigns/:id/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_StopCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorInvalidCampaignStateException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["arn"])),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["arn"])),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const updateCampaignDialerConfigOperation = () =>
  ({
    name: "UpdateCampaignDialerConfig",
    method: "POST",
    path: "/campaigns/:id/dialer-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignDialerConfigRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignDialerConfigRequest.mapFields(
        FxStruct_pick(["dialerConfig"]),
      ),
    },
    input: Schemas_UpdateCampaignDialerConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const updateCampaignNameOperation = () =>
  ({
    name: "UpdateCampaignName",
    method: "POST",
    path: "/campaigns/:id/name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignNameRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignNameRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_UpdateCampaignNameRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

const updateCampaignOutboundCallConfigOperation = () =>
  ({
    name: "UpdateCampaignOutboundCallConfig",
    method: "POST",
    path: "/campaigns/:id/outbound-call-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignOutboundCallConfigRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignOutboundCallConfigRequest.mapFields(
        FxStruct_pick([
          "connectSourcePhoneNumber",
          "answerMachineDetectionConfig",
          "connectContactFlowId",
        ]),
      ),
    },
    input: Schemas_UpdateCampaignOutboundCallConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsErrorAccessDeniedException,
      connectCampaignsErrorConflictException,
      connectCampaignsErrorInternalServerException,
      connectCampaignsErrorResourceNotFoundException,
      connectCampaignsErrorThrottlingException,
      connectCampaignsErrorValidationException,
    ],
  }) as const;

/** Creates a campaign for the specified Amazon Connect account. This API is idempotent. */
export const makeCreateCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(createCampaignOperation()),
  );

/** Deletes a campaign from the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeDeleteCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(deleteCampaignOperation()),
  );

/** Deletes a connect instance config from the specified AWS account. Success means AWS accepted the request. */
export const makeDeleteConnectInstanceConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      deleteConnectInstanceConfigOperation(),
    ),
  );

/** Delete the Connect Campaigns onboarding job for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeDeleteInstanceOnboardingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      deleteInstanceOnboardingJobOperation(),
    ),
  );

/** Describes the specific campaign. */
export const makeDescribeCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(describeCampaignOperation()),
  );

/** Get state of a campaign for the specified Amazon Connect account. */
export const makeGetCampaignState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(getCampaignStateOperation()),
  );

/** Get state of campaigns for the specified Amazon Connect account. */
export const makeGetCampaignStateBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      getCampaignStateBatchOperation(),
    ),
  );

/** Get the specific Connect instance config. */
export const makeGetConnectInstanceConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      getConnectInstanceConfigOperation(),
    ),
  );

/** Get the specific instance onboarding job status. */
export const makeGetInstanceOnboardingJobStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      getInstanceOnboardingJobStatusOperation(),
    ),
  );

/** Provides summary information about the campaigns under the specified Amazon Connect account. This call returns one page. Use listCampaignsPages to read subsequent pages. */
export const makeListCampaigns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(listCampaignsOperation()),
  );

/** List tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(listTagsForResourceOperation()),
  );

/** Pauses a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makePauseCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(pauseCampaignOperation()),
  );

/** Creates dials requests for the specified campaign Amazon Connect account. This API is idempotent. */
export const makePutDialRequestBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(putDialRequestBatchOperation()),
  );

/** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeResumeCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(resumeCampaignOperation()),
  );

/** Starts a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeStartCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(startCampaignOperation()),
  );

/** Onboard the specific Amazon Connect instance to Connect Campaigns. */
export const makeStartInstanceOnboardingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      startInstanceOnboardingJobOperation(),
    ),
  );

/** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeStopCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(stopCampaignOperation()),
  );

/** Tag a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(tagResourceOperation()),
  );

/** Untag a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(untagResourceOperation()),
  );

/** Updates the dialer config of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignDialerConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      updateCampaignDialerConfigOperation(),
    ),
  );

/** Updates the name of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(updateCampaignNameOperation()),
  );

/** Updates the outbound call config of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignOutboundCallConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsService)(
      updateCampaignOutboundCallConfigOperation(),
    ),
  );

/** The makeConnectCampaignsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectCampaignsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectCampaignsService);
    const bindOperationPages = aws.bindOperationPages(connectCampaignsService);
    const listCampaignsOperationDefinition = listCampaignsOperation();
    return {
      /** Creates a campaign for the specified Amazon Connect account. This API is idempotent. */
      createCampaign: bindOperation(createCampaignOperation()),
      /** Deletes a campaign from the specified Amazon Connect account. Success means AWS accepted the request. */
      deleteCampaign: bindOperation(deleteCampaignOperation()),
      /** Deletes a connect instance config from the specified AWS account. Success means AWS accepted the request. */
      deleteConnectInstanceConfig: bindOperation(
        deleteConnectInstanceConfigOperation(),
      ),
      /** Delete the Connect Campaigns onboarding job for the specified Amazon Connect instance. Success means AWS accepted the request. */
      deleteInstanceOnboardingJob: bindOperation(
        deleteInstanceOnboardingJobOperation(),
      ),
      /** Describes the specific campaign. */
      describeCampaign: bindOperation(describeCampaignOperation()),
      /** Get state of a campaign for the specified Amazon Connect account. */
      getCampaignState: bindOperation(getCampaignStateOperation()),
      /** Get state of campaigns for the specified Amazon Connect account. */
      getCampaignStateBatch: bindOperation(getCampaignStateBatchOperation()),
      /** Get the specific Connect instance config. */
      getConnectInstanceConfig: bindOperation(
        getConnectInstanceConfigOperation(),
      ),
      /** Get the specific instance onboarding job status. */
      getInstanceOnboardingJobStatus: bindOperation(
        getInstanceOnboardingJobStatusOperation(),
      ),
      /** Provides summary information about the campaigns under the specified Amazon Connect account. This call returns one page. Use listCampaignsPages to read subsequent pages. */
      listCampaigns: bindOperation(listCampaignsOperationDefinition),
      /** List tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Pauses a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
      pauseCampaign: bindOperation(pauseCampaignOperation()),
      /** Creates dials requests for the specified campaign Amazon Connect account. This API is idempotent. */
      putDialRequestBatch: bindOperation(putDialRequestBatchOperation()),
      /** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
      resumeCampaign: bindOperation(resumeCampaignOperation()),
      /** Starts a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
      startCampaign: bindOperation(startCampaignOperation()),
      /** Onboard the specific Amazon Connect instance to Connect Campaigns. */
      startInstanceOnboardingJob: bindOperation(
        startInstanceOnboardingJobOperation(),
      ),
      /** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
      stopCampaign: bindOperation(stopCampaignOperation()),
      /** Tag a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untag a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the dialer config of a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignDialerConfig: bindOperation(
        updateCampaignDialerConfigOperation(),
      ),
      /** Updates the name of a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignName: bindOperation(updateCampaignNameOperation()),
      /** Updates the outbound call config of a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignOutboundCallConfig: bindOperation(
        updateCampaignOutboundCallConfigOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCampaignsPages: bindOperationPages(listCampaignsOperationDefinition),
    };
  },
);
