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
  DeleteCampaignChannelSubtypeConfigRequest as Schemas_DeleteCampaignChannelSubtypeConfigRequest,
  DeleteCampaignCommunicationLimitsRequest as Schemas_DeleteCampaignCommunicationLimitsRequest,
  DeleteCampaignCommunicationTimeRequest as Schemas_DeleteCampaignCommunicationTimeRequest,
  DeleteCampaignEntryLimitsRequest as Schemas_DeleteCampaignEntryLimitsRequest,
  DeleteCampaignRequest as Schemas_DeleteCampaignRequest,
  DeleteConnectInstanceConfigRequest as Schemas_DeleteConnectInstanceConfigRequest,
  DeleteConnectInstanceIntegrationRequest as Schemas_DeleteConnectInstanceIntegrationRequest,
  DeleteInstanceOnboardingJobRequest as Schemas_DeleteInstanceOnboardingJobRequest,
  DescribeCampaignRequest as Schemas_DescribeCampaignRequest,
  DescribeCampaignResponseContent as Schemas_DescribeCampaignResponseContent,
  GetCampaignStateBatchRequest as Schemas_GetCampaignStateBatchRequest,
  GetCampaignStateBatchResponseContent as Schemas_GetCampaignStateBatchResponseContent,
  GetCampaignStateRequest as Schemas_GetCampaignStateRequest,
  GetCampaignStateResponseContent as Schemas_GetCampaignStateResponseContent,
  GetConnectInstanceConfigRequest as Schemas_GetConnectInstanceConfigRequest,
  GetConnectInstanceConfigResponseContent as Schemas_GetConnectInstanceConfigResponseContent,
  GetInstanceCommunicationLimitsRequest as Schemas_GetInstanceCommunicationLimitsRequest,
  GetInstanceCommunicationLimitsResponseContent as Schemas_GetInstanceCommunicationLimitsResponseContent,
  GetInstanceOnboardingJobStatusRequest as Schemas_GetInstanceOnboardingJobStatusRequest,
  GetInstanceOnboardingJobStatusResponseContent as Schemas_GetInstanceOnboardingJobStatusResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidCampaignStateException as Schemas_InvalidCampaignStateException,
  InvalidStateException as Schemas_InvalidStateException,
  ListCampaignsRequest as Schemas_ListCampaignsRequest,
  ListCampaignsResponseContent as Schemas_ListCampaignsResponseContent,
  ListConnectInstanceIntegrationsRequest as Schemas_ListConnectInstanceIntegrationsRequest,
  ListConnectInstanceIntegrationsResponseContent as Schemas_ListConnectInstanceIntegrationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PauseCampaignRequest as Schemas_PauseCampaignRequest,
  PutConnectInstanceIntegrationRequest as Schemas_PutConnectInstanceIntegrationRequest,
  PutInstanceCommunicationLimitsRequest as Schemas_PutInstanceCommunicationLimitsRequest,
  PutOutboundRequestBatchRequest as Schemas_PutOutboundRequestBatchRequest,
  PutOutboundRequestBatchResponseContent as Schemas_PutOutboundRequestBatchResponseContent,
  PutProfileOutboundRequestBatchRequest as Schemas_PutProfileOutboundRequestBatchRequest,
  PutProfileOutboundRequestBatchResponseContent as Schemas_PutProfileOutboundRequestBatchResponseContent,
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
  UpdateCampaignChannelSubtypeConfigRequest as Schemas_UpdateCampaignChannelSubtypeConfigRequest,
  UpdateCampaignCommunicationLimitsRequest as Schemas_UpdateCampaignCommunicationLimitsRequest,
  UpdateCampaignCommunicationTimeRequest as Schemas_UpdateCampaignCommunicationTimeRequest,
  UpdateCampaignEntryLimitsRequest as Schemas_UpdateCampaignEntryLimitsRequest,
  UpdateCampaignFlowAssociationRequest as Schemas_UpdateCampaignFlowAssociationRequest,
  UpdateCampaignNameRequest as Schemas_UpdateCampaignNameRequest,
  UpdateCampaignScheduleRequest as Schemas_UpdateCampaignScheduleRequest,
  UpdateCampaignSourceRequest as Schemas_UpdateCampaignSourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const connectCampaignsV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.connectcampaignsv2#AmazonConnectCampaignServiceV2",
  version: "2024-04-23",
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

const connectCampaignsV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const connectCampaignsV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const connectCampaignsV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const connectCampaignsV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const connectCampaignsV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const connectCampaignsV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const connectCampaignsV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const connectCampaignsV2ErrorInvalidCampaignStateException = {
  name: "InvalidCampaignStateException",
  retryable: null,
  schema: Schemas_InvalidCampaignStateException,
};

const connectCampaignsV2ErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const createCampaignOperation = () =>
  ({
    name: "CreateCampaign",
    method: "PUT",
    path: "/v2/campaigns",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCampaignRequest.mapFields(
        FxStruct_pick([
          "schedule",
          "communicationTimeConfig",
          "connectInstanceId",
          "entryLimitsConfig",
          "communicationLimitsOverride",
          "name",
          "connectCampaignFlowArn",
          "source",
          "type",
          "channelSubtypeConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCampaignRequest,
    output: Schemas_CreateCampaignResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorServiceQuotaExceededException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteCampaignOperation = () =>
  ({
    name: "DeleteCampaign",
    method: "DELETE",
    path: "/v2/campaigns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteCampaignChannelSubtypeConfigOperation = () =>
  ({
    name: "DeleteCampaignChannelSubtypeConfig",
    method: "DELETE",
    path: "/v2/campaigns/:id/channel-subtype-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignChannelSubtypeConfigRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_DeleteCampaignChannelSubtypeConfigRequest.mapFields(
        FxStruct_pick(["channelSubtype"]),
      ),
    },
    input: Schemas_DeleteCampaignChannelSubtypeConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteCampaignCommunicationLimitsOperation = () =>
  ({
    name: "DeleteCampaignCommunicationLimits",
    method: "DELETE",
    path: "/v2/campaigns/:id/communication-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_DeleteCampaignCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["config"]),
      ),
    },
    input: Schemas_DeleteCampaignCommunicationLimitsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteCampaignCommunicationTimeOperation = () =>
  ({
    name: "DeleteCampaignCommunicationTime",
    method: "DELETE",
    path: "/v2/campaigns/:id/communication-time",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignCommunicationTimeRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_DeleteCampaignCommunicationTimeRequest.mapFields(
        FxStruct_pick(["config"]),
      ),
    },
    input: Schemas_DeleteCampaignCommunicationTimeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteCampaignEntryLimitsOperation = () =>
  ({
    name: "DeleteCampaignEntryLimits",
    method: "DELETE",
    path: "/v2/campaigns/:id/entry-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignEntryLimitsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteCampaignEntryLimitsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteConnectInstanceConfigOperation = () =>
  ({
    name: "DeleteConnectInstanceConfig",
    method: "DELETE",
    path: "/v2/connect-instance/:connectInstanceId/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectInstanceConfigRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
      query: Schemas_DeleteConnectInstanceConfigRequest.mapFields(
        FxStruct_pick(["campaignDeletionPolicy"]),
      ),
    },
    input: Schemas_DeleteConnectInstanceConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteConnectInstanceIntegrationOperation = () =>
  ({
    name: "DeleteConnectInstanceIntegration",
    method: "POST",
    path: "/v2/connect-instance/:connectInstanceId/integrations/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectInstanceIntegrationRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
      payload: Schemas_DeleteConnectInstanceIntegrationRequest.mapFields(
        FxStruct_pick(["integrationIdentifier"]),
      ),
    },
    input: Schemas_DeleteConnectInstanceIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const deleteInstanceOnboardingJobOperation = () =>
  ({
    name: "DeleteInstanceOnboardingJob",
    method: "DELETE",
    path: "/v2/connect-instance/:connectInstanceId/onboarding",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const describeCampaignOperation = () =>
  ({
    name: "DescribeCampaign",
    method: "GET",
    path: "/v2/campaigns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DescribeCampaignRequest,
    output: Schemas_DescribeCampaignResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const getCampaignStateOperation = () =>
  ({
    name: "GetCampaignState",
    method: "GET",
    path: "/v2/campaigns/:id/state",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignStateRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetCampaignStateRequest,
    output: Schemas_GetCampaignStateResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const getCampaignStateBatchOperation = () =>
  ({
    name: "GetCampaignStateBatch",
    method: "POST",
    path: "/v2/campaigns-state",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const getConnectInstanceConfigOperation = () =>
  ({
    name: "GetConnectInstanceConfig",
    method: "GET",
    path: "/v2/connect-instance/:connectInstanceId/config",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const getInstanceCommunicationLimitsOperation = () =>
  ({
    name: "GetInstanceCommunicationLimits",
    method: "GET",
    path: "/v2/connect-instance/:connectInstanceId/communication-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInstanceCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
    },
    input: Schemas_GetInstanceCommunicationLimitsRequest,
    output: Schemas_GetInstanceCommunicationLimitsResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const getInstanceOnboardingJobStatusOperation = () =>
  ({
    name: "GetInstanceOnboardingJobStatus",
    method: "GET",
    path: "/v2/connect-instance/:connectInstanceId/onboarding",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const listCampaignsOperation = () =>
  ({
    name: "ListCampaigns",
    method: "POST",
    path: "/v2/campaigns-summary",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const listConnectInstanceIntegrationsOperation = () =>
  ({
    name: "ListConnectInstanceIntegrations",
    method: "GET",
    path: "/v2/connect-instance/:connectInstanceId/integrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConnectInstanceIntegrationsRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
      query: Schemas_ListConnectInstanceIntegrationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListConnectInstanceIntegrationsRequest,
    output: Schemas_ListConnectInstanceIntegrationsResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v2/tags/:arn",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const pauseCampaignOperation = () =>
  ({
    name: "PauseCampaign",
    method: "POST",
    path: "/v2/campaigns/:id/pause",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PauseCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_PauseCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const putConnectInstanceIntegrationOperation = () =>
  ({
    name: "PutConnectInstanceIntegration",
    method: "PUT",
    path: "/v2/connect-instance/:connectInstanceId/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutConnectInstanceIntegrationRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
      payload: Schemas_PutConnectInstanceIntegrationRequest.mapFields(
        FxStruct_pick(["integrationConfig"]),
      ),
    },
    input: Schemas_PutConnectInstanceIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const putInstanceCommunicationLimitsOperation = () =>
  ({
    name: "PutInstanceCommunicationLimits",
    method: "PUT",
    path: "/v2/connect-instance/:connectInstanceId/communication-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutInstanceCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["connectInstanceId"]),
      ),
      payload: Schemas_PutInstanceCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["communicationLimitsConfig"]),
      ),
    },
    input: Schemas_PutInstanceCommunicationLimitsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const putOutboundRequestBatchOperation = () =>
  ({
    name: "PutOutboundRequestBatch",
    method: "PUT",
    path: "/v2/campaigns/:id/outbound-requests",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutOutboundRequestBatchRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_PutOutboundRequestBatchRequest.mapFields(
        FxStruct_pick(["outboundRequests"]),
      ),
    },
    input: Schemas_PutOutboundRequestBatchRequest,
    output: Schemas_PutOutboundRequestBatchResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const putProfileOutboundRequestBatchOperation = () =>
  ({
    name: "PutProfileOutboundRequestBatch",
    method: "PUT",
    path: "/v2/campaigns/:id/profile-outbound-requests",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutProfileOutboundRequestBatchRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_PutProfileOutboundRequestBatchRequest.mapFields(
        FxStruct_pick(["profileOutboundRequests"]),
      ),
    },
    input: Schemas_PutProfileOutboundRequestBatchRequest,
    output: Schemas_PutProfileOutboundRequestBatchResponseContent,
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const resumeCampaignOperation = () =>
  ({
    name: "ResumeCampaign",
    method: "POST",
    path: "/v2/campaigns/:id/resume",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResumeCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_ResumeCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const startCampaignOperation = () =>
  ({
    name: "StartCampaign",
    method: "POST",
    path: "/v2/campaigns/:id/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_StartCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const startInstanceOnboardingJobOperation = () =>
  ({
    name: "StartInstanceOnboardingJob",
    method: "PUT",
    path: "/v2/connect-instance/:connectInstanceId/onboarding",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const stopCampaignOperation = () =>
  ({
    name: "StopCampaign",
    method: "POST",
    path: "/v2/campaigns/:id/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopCampaignRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_StopCampaignRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v2/tags/:arn",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v2/tags/:arn",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorThrottlingException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignChannelSubtypeConfigOperation = () =>
  ({
    name: "UpdateCampaignChannelSubtypeConfig",
    method: "POST",
    path: "/v2/campaigns/:id/channel-subtype-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignChannelSubtypeConfigRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignChannelSubtypeConfigRequest.mapFields(
        FxStruct_pick(["channelSubtypeConfig"]),
      ),
    },
    input: Schemas_UpdateCampaignChannelSubtypeConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignCommunicationLimitsOperation = () =>
  ({
    name: "UpdateCampaignCommunicationLimits",
    method: "POST",
    path: "/v2/campaigns/:id/communication-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignCommunicationLimitsRequest.mapFields(
        FxStruct_pick(["communicationLimitsOverride"]),
      ),
    },
    input: Schemas_UpdateCampaignCommunicationLimitsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignCommunicationTimeOperation = () =>
  ({
    name: "UpdateCampaignCommunicationTime",
    method: "POST",
    path: "/v2/campaigns/:id/communication-time",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignCommunicationTimeRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignCommunicationTimeRequest.mapFields(
        FxStruct_pick(["communicationTimeConfig"]),
      ),
    },
    input: Schemas_UpdateCampaignCommunicationTimeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignEntryLimitsOperation = () =>
  ({
    name: "UpdateCampaignEntryLimits",
    method: "POST",
    path: "/v2/campaigns/:id/entry-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignEntryLimitsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignEntryLimitsRequest.mapFields(
        FxStruct_pick(["entryLimitsConfig"]),
      ),
    },
    input: Schemas_UpdateCampaignEntryLimitsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignFlowAssociationOperation = () =>
  ({
    name: "UpdateCampaignFlowAssociation",
    method: "POST",
    path: "/v2/campaigns/:id/flow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignFlowAssociationRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignFlowAssociationRequest.mapFields(
        FxStruct_pick(["connectCampaignFlowArn"]),
      ),
    },
    input: Schemas_UpdateCampaignFlowAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignNameOperation = () =>
  ({
    name: "UpdateCampaignName",
    method: "POST",
    path: "/v2/campaigns/:id/name",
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
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignScheduleOperation = () =>
  ({
    name: "UpdateCampaignSchedule",
    method: "POST",
    path: "/v2/campaigns/:id/schedule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignScheduleRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignScheduleRequest.mapFields(
        FxStruct_pick(["schedule"]),
      ),
    },
    input: Schemas_UpdateCampaignScheduleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

const updateCampaignSourceOperation = () =>
  ({
    name: "UpdateCampaignSource",
    method: "POST",
    path: "/v2/campaigns/:id/source",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignSourceRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateCampaignSourceRequest.mapFields(
        FxStruct_pick(["source"]),
      ),
    },
    input: Schemas_UpdateCampaignSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCampaignsV2ErrorAccessDeniedException,
      connectCampaignsV2ErrorConflictException,
      connectCampaignsV2ErrorInternalServerException,
      connectCampaignsV2ErrorInvalidCampaignStateException,
      connectCampaignsV2ErrorResourceNotFoundException,
      connectCampaignsV2ErrorValidationException,
    ],
  }) as const;

/** Creates a campaign for the specified Amazon Connect account. This API is idempotent. */
export const makeCreateCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(createCampaignOperation()),
  );

/** Deletes a campaign from the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeDeleteCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(deleteCampaignOperation()),
  );

/** Deletes the channel subtype config of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignChannelSubtypeConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignChannelSubtypeConfigOperation(),
    ),
  );

/** Deletes the communication limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignCommunicationLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignCommunicationLimitsOperation(),
    ),
  );

/** Deletes the communication time config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignCommunicationTime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignCommunicationTimeOperation(),
    ),
  );

/** Deletes the entry limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignEntryLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignEntryLimitsOperation(),
    ),
  );

/** Deletes a connect instance config from the specified AWS account. Success means AWS accepted the request. */
export const makeDeleteConnectInstanceConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteConnectInstanceConfigOperation(),
    ),
  );

/** Delete the integration for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeDeleteConnectInstanceIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteConnectInstanceIntegrationOperation(),
    ),
  );

/** Delete the Connect Campaigns onboarding job for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeDeleteInstanceOnboardingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteInstanceOnboardingJobOperation(),
    ),
  );

/** Describes the specific campaign. */
export const makeDescribeCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(describeCampaignOperation()),
  );

/** Get state of a campaign for the specified Amazon Connect account. */
export const makeGetCampaignState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(getCampaignStateOperation()),
  );

/** Get state of campaigns for the specified Amazon Connect account. */
export const makeGetCampaignStateBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getCampaignStateBatchOperation(),
    ),
  );

/** Get the specific Connect instance config. */
export const makeGetConnectInstanceConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getConnectInstanceConfigOperation(),
    ),
  );

/** Get the instance communication limits. */
export const makeGetInstanceCommunicationLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getInstanceCommunicationLimitsOperation(),
    ),
  );

/** Get the specific instance onboarding job status. */
export const makeGetInstanceOnboardingJobStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getInstanceOnboardingJobStatusOperation(),
    ),
  );

/** Provides summary information about the campaigns under the specified Amazon Connect account. This call returns one page. Use listCampaignsPages to read subsequent pages. */
export const makeListCampaigns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(listCampaignsOperation()),
  );

/** Provides summary information about the integration under the specified Connect instance. This call returns one page. Use listConnectInstanceIntegrationsPages to read subsequent pages. */
export const makeListConnectInstanceIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      listConnectInstanceIntegrationsOperation(),
    ),
  );

/** List tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      listTagsForResourceOperation(),
    ),
  );

/** Pauses a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makePauseCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(pauseCampaignOperation()),
  );

/** Put or update the integration for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makePutConnectInstanceIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putConnectInstanceIntegrationOperation(),
    ),
  );

/** Put the instance communication limits. This API is idempotent. Success means AWS accepted the request. */
export const makePutInstanceCommunicationLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putInstanceCommunicationLimitsOperation(),
    ),
  );

/** Creates outbound requests for the specified campaign Amazon Connect account. This API is idempotent. */
export const makePutOutboundRequestBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putOutboundRequestBatchOperation(),
    ),
  );

/** Takes in a list of profile outbound requests to be placed as part of an outbound campaign. This API is idempotent. */
export const makePutProfileOutboundRequestBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putProfileOutboundRequestBatchOperation(),
    ),
  );

/** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeResumeCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(resumeCampaignOperation()),
  );

/** Starts a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeStartCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(startCampaignOperation()),
  );

/** Onboard the specific Amazon Connect instance to Connect Campaigns. */
export const makeStartInstanceOnboardingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      startInstanceOnboardingJobOperation(),
    ),
  );

/** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeStopCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(stopCampaignOperation()),
  );

/** Tag a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(tagResourceOperation()),
  );

/** Untag a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(untagResourceOperation()),
  );

/** Updates the channel subtype config of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignChannelSubtypeConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignChannelSubtypeConfigOperation(),
    ),
  );

/** Updates the communication limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignCommunicationLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignCommunicationLimitsOperation(),
    ),
  );

/** Updates the communication time config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignCommunicationTime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignCommunicationTimeOperation(),
    ),
  );

/** Updates the entry limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignEntryLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignEntryLimitsOperation(),
    ),
  );

/** Updates the campaign flow associated with a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignFlowAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignFlowAssociationOperation(),
    ),
  );

/** Updates the name of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(updateCampaignNameOperation()),
  );

/** Updates the schedule for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignScheduleOperation(),
    ),
  );

/** Updates the campaign source with a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignSourceOperation(),
    ),
  );

/** The makeConnectCampaignsV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectCampaignsV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectCampaignsV2Service);
    const bindOperationPages = aws.bindOperationPages(
      connectCampaignsV2Service,
    );
    const listCampaignsOperationDefinition = listCampaignsOperation();
    const listConnectInstanceIntegrationsOperationDefinition =
      listConnectInstanceIntegrationsOperation();
    return {
      /** Creates a campaign for the specified Amazon Connect account. This API is idempotent. */
      createCampaign: bindOperation(createCampaignOperation()),
      /** Deletes a campaign from the specified Amazon Connect account. Success means AWS accepted the request. */
      deleteCampaign: bindOperation(deleteCampaignOperation()),
      /** Deletes the channel subtype config of a campaign. This API is idempotent. Success means AWS accepted the request. */
      deleteCampaignChannelSubtypeConfig: bindOperation(
        deleteCampaignChannelSubtypeConfigOperation(),
      ),
      /** Deletes the communication limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
      deleteCampaignCommunicationLimits: bindOperation(
        deleteCampaignCommunicationLimitsOperation(),
      ),
      /** Deletes the communication time config for a campaign. This API is idempotent. Success means AWS accepted the request. */
      deleteCampaignCommunicationTime: bindOperation(
        deleteCampaignCommunicationTimeOperation(),
      ),
      /** Deletes the entry limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
      deleteCampaignEntryLimits: bindOperation(
        deleteCampaignEntryLimitsOperation(),
      ),
      /** Deletes a connect instance config from the specified AWS account. Success means AWS accepted the request. */
      deleteConnectInstanceConfig: bindOperation(
        deleteConnectInstanceConfigOperation(),
      ),
      /** Delete the integration for the specified Amazon Connect instance. Success means AWS accepted the request. */
      deleteConnectInstanceIntegration: bindOperation(
        deleteConnectInstanceIntegrationOperation(),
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
      /** Get the instance communication limits. */
      getInstanceCommunicationLimits: bindOperation(
        getInstanceCommunicationLimitsOperation(),
      ),
      /** Get the specific instance onboarding job status. */
      getInstanceOnboardingJobStatus: bindOperation(
        getInstanceOnboardingJobStatusOperation(),
      ),
      /** Provides summary information about the campaigns under the specified Amazon Connect account. This call returns one page. Use listCampaignsPages to read subsequent pages. */
      listCampaigns: bindOperation(listCampaignsOperationDefinition),
      /** Provides summary information about the integration under the specified Connect instance. This call returns one page. Use listConnectInstanceIntegrationsPages to read subsequent pages. */
      listConnectInstanceIntegrations: bindOperation(
        listConnectInstanceIntegrationsOperationDefinition,
      ),
      /** List tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Pauses a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
      pauseCampaign: bindOperation(pauseCampaignOperation()),
      /** Put or update the integration for the specified Amazon Connect instance. Success means AWS accepted the request. */
      putConnectInstanceIntegration: bindOperation(
        putConnectInstanceIntegrationOperation(),
      ),
      /** Put the instance communication limits. This API is idempotent. Success means AWS accepted the request. */
      putInstanceCommunicationLimits: bindOperation(
        putInstanceCommunicationLimitsOperation(),
      ),
      /** Creates outbound requests for the specified campaign Amazon Connect account. This API is idempotent. */
      putOutboundRequestBatch: bindOperation(
        putOutboundRequestBatchOperation(),
      ),
      /** Takes in a list of profile outbound requests to be placed as part of an outbound campaign. This API is idempotent. */
      putProfileOutboundRequestBatch: bindOperation(
        putProfileOutboundRequestBatchOperation(),
      ),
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
      /** Updates the channel subtype config of a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignChannelSubtypeConfig: bindOperation(
        updateCampaignChannelSubtypeConfigOperation(),
      ),
      /** Updates the communication limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignCommunicationLimits: bindOperation(
        updateCampaignCommunicationLimitsOperation(),
      ),
      /** Updates the communication time config for a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignCommunicationTime: bindOperation(
        updateCampaignCommunicationTimeOperation(),
      ),
      /** Updates the entry limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignEntryLimits: bindOperation(
        updateCampaignEntryLimitsOperation(),
      ),
      /** Updates the campaign flow associated with a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignFlowAssociation: bindOperation(
        updateCampaignFlowAssociationOperation(),
      ),
      /** Updates the name of a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignName: bindOperation(updateCampaignNameOperation()),
      /** Updates the schedule for a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignSchedule: bindOperation(updateCampaignScheduleOperation()),
      /** Updates the campaign source with a campaign. This API is idempotent. Success means AWS accepted the request. */
      updateCampaignSource: bindOperation(updateCampaignSourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCampaignsPages: bindOperationPages(listCampaignsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectInstanceIntegrationsPages: bindOperationPages(
        listConnectInstanceIntegrationsOperationDefinition,
      ),
    };
  },
);
