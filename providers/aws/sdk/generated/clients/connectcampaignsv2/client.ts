import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateCampaignRequest,
  CreateCampaignResponseContent,
  DeleteCampaignChannelSubtypeConfigRequest,
  DeleteCampaignCommunicationLimitsRequest,
  DeleteCampaignCommunicationTimeRequest,
  DeleteCampaignEntryLimitsRequest,
  DeleteCampaignRequest,
  DeleteConnectInstanceConfigRequest,
  DeleteConnectInstanceIntegrationRequest,
  DeleteInstanceOnboardingJobRequest,
  DescribeCampaignRequest,
  DescribeCampaignResponseContent,
  GetCampaignStateBatchRequest,
  GetCampaignStateBatchResponseContent,
  GetCampaignStateRequest,
  GetCampaignStateResponseContent,
  GetConnectInstanceConfigRequest,
  GetConnectInstanceConfigResponseContent,
  GetInstanceCommunicationLimitsRequest,
  GetInstanceCommunicationLimitsResponseContent,
  GetInstanceOnboardingJobStatusRequest,
  GetInstanceOnboardingJobStatusResponseContent,
  InternalServerException,
  InvalidCampaignStateException,
  InvalidStateException,
  ListCampaignsRequest,
  ListCampaignsResponseContent,
  ListConnectInstanceIntegrationsRequest,
  ListConnectInstanceIntegrationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PauseCampaignRequest,
  PutConnectInstanceIntegrationRequest,
  PutInstanceCommunicationLimitsRequest,
  PutOutboundRequestBatchRequest,
  PutOutboundRequestBatchResponseContent,
  PutProfileOutboundRequestBatchRequest,
  PutProfileOutboundRequestBatchResponseContent,
  ResourceNotFoundException,
  ResumeCampaignRequest,
  ServiceQuotaExceededException,
  StartCampaignRequest,
  StartInstanceOnboardingJobRequest,
  StartInstanceOnboardingJobResponseContent,
  StopCampaignRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateCampaignChannelSubtypeConfigRequest,
  UpdateCampaignCommunicationLimitsRequest,
  UpdateCampaignCommunicationTimeRequest,
  UpdateCampaignEntryLimitsRequest,
  UpdateCampaignFlowAssociationRequest,
  UpdateCampaignNameRequest,
  UpdateCampaignScheduleRequest,
  UpdateCampaignSourceRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const connectCampaignsV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const connectCampaignsV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const connectCampaignsV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const connectCampaignsV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const connectCampaignsV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const connectCampaignsV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const connectCampaignsV2ErrorInvalidCampaignStateException = {
  name: "InvalidCampaignStateException",
  retryable: null,
  schema: InvalidCampaignStateException,
};

const connectCampaignsV2ErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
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
      payload: CreateCampaignRequest.mapFields(
        pick([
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
    input: CreateCampaignRequest,
    output: CreateCampaignResponseContent,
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
      params: DeleteCampaignRequest.mapFields(pick(["id"])),
    },
    input: DeleteCampaignRequest,
    output: Empty(200),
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
      params: DeleteCampaignChannelSubtypeConfigRequest.mapFields(pick(["id"])),
      query: DeleteCampaignChannelSubtypeConfigRequest.mapFields(
        pick(["channelSubtype"]),
      ),
    },
    input: DeleteCampaignChannelSubtypeConfigRequest,
    output: Empty(200),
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
      params: DeleteCampaignCommunicationLimitsRequest.mapFields(pick(["id"])),
      query: DeleteCampaignCommunicationLimitsRequest.mapFields(
        pick(["config"]),
      ),
    },
    input: DeleteCampaignCommunicationLimitsRequest,
    output: Empty(200),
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
      params: DeleteCampaignCommunicationTimeRequest.mapFields(pick(["id"])),
      query: DeleteCampaignCommunicationTimeRequest.mapFields(pick(["config"])),
    },
    input: DeleteCampaignCommunicationTimeRequest,
    output: Empty(200),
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
      params: DeleteCampaignEntryLimitsRequest.mapFields(pick(["id"])),
    },
    input: DeleteCampaignEntryLimitsRequest,
    output: Empty(200),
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
      params: DeleteConnectInstanceConfigRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
      query: DeleteConnectInstanceConfigRequest.mapFields(
        pick(["campaignDeletionPolicy"]),
      ),
    },
    input: DeleteConnectInstanceConfigRequest,
    output: Empty(200),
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
      params: DeleteConnectInstanceIntegrationRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
      payload: DeleteConnectInstanceIntegrationRequest.mapFields(
        pick(["integrationIdentifier"]),
      ),
    },
    input: DeleteConnectInstanceIntegrationRequest,
    output: Empty(200),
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
      params: DeleteInstanceOnboardingJobRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
    },
    input: DeleteInstanceOnboardingJobRequest,
    output: Empty(200),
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
      params: DescribeCampaignRequest.mapFields(pick(["id"])),
    },
    input: DescribeCampaignRequest,
    output: DescribeCampaignResponseContent,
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
      params: GetCampaignStateRequest.mapFields(pick(["id"])),
    },
    input: GetCampaignStateRequest,
    output: GetCampaignStateResponseContent,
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
      payload: GetCampaignStateBatchRequest.mapFields(pick(["campaignIds"])),
    },
    input: GetCampaignStateBatchRequest,
    output: GetCampaignStateBatchResponseContent,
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
      params: GetConnectInstanceConfigRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
    },
    input: GetConnectInstanceConfigRequest,
    output: GetConnectInstanceConfigResponseContent,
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
      params: GetInstanceCommunicationLimitsRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
    },
    input: GetInstanceCommunicationLimitsRequest,
    output: GetInstanceCommunicationLimitsResponseContent,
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
      params: GetInstanceOnboardingJobStatusRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
    },
    input: GetInstanceOnboardingJobStatusRequest,
    output: GetInstanceOnboardingJobStatusResponseContent,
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
      payload: ListCampaignsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListCampaignsRequest,
    output: ListCampaignsResponseContent,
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
      params: ListConnectInstanceIntegrationsRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
      query: ListConnectInstanceIntegrationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListConnectInstanceIntegrationsRequest,
    output: ListConnectInstanceIntegrationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["arn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: PauseCampaignRequest.mapFields(pick(["id"])),
    },
    input: PauseCampaignRequest,
    output: Empty(200),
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
      params: PutConnectInstanceIntegrationRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
      payload: PutConnectInstanceIntegrationRequest.mapFields(
        pick(["integrationConfig"]),
      ),
    },
    input: PutConnectInstanceIntegrationRequest,
    output: Empty(200),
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
      params: PutInstanceCommunicationLimitsRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
      payload: PutInstanceCommunicationLimitsRequest.mapFields(
        pick(["communicationLimitsConfig"]),
      ),
    },
    input: PutInstanceCommunicationLimitsRequest,
    output: Empty(200),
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
      params: PutOutboundRequestBatchRequest.mapFields(pick(["id"])),
      payload: PutOutboundRequestBatchRequest.mapFields(
        pick(["outboundRequests"]),
      ),
    },
    input: PutOutboundRequestBatchRequest,
    output: PutOutboundRequestBatchResponseContent,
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
      params: PutProfileOutboundRequestBatchRequest.mapFields(pick(["id"])),
      payload: PutProfileOutboundRequestBatchRequest.mapFields(
        pick(["profileOutboundRequests"]),
      ),
    },
    input: PutProfileOutboundRequestBatchRequest,
    output: PutProfileOutboundRequestBatchResponseContent,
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
      params: ResumeCampaignRequest.mapFields(pick(["id"])),
    },
    input: ResumeCampaignRequest,
    output: Empty(200),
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
      params: StartCampaignRequest.mapFields(pick(["id"])),
    },
    input: StartCampaignRequest,
    output: Empty(200),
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
      params: StartInstanceOnboardingJobRequest.mapFields(
        pick(["connectInstanceId"]),
      ),
      payload: StartInstanceOnboardingJobRequest.mapFields(
        pick(["encryptionConfig"]),
      ),
    },
    input: StartInstanceOnboardingJobRequest,
    output: StartInstanceOnboardingJobResponseContent,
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
      params: StopCampaignRequest.mapFields(pick(["id"])),
    },
    input: StopCampaignRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["arn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["arn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateCampaignChannelSubtypeConfigRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignChannelSubtypeConfigRequest.mapFields(
        pick(["channelSubtypeConfig"]),
      ),
    },
    input: UpdateCampaignChannelSubtypeConfigRequest,
    output: Empty(200),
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
      params: UpdateCampaignCommunicationLimitsRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignCommunicationLimitsRequest.mapFields(
        pick(["communicationLimitsOverride"]),
      ),
    },
    input: UpdateCampaignCommunicationLimitsRequest,
    output: Empty(200),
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
      params: UpdateCampaignCommunicationTimeRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignCommunicationTimeRequest.mapFields(
        pick(["communicationTimeConfig"]),
      ),
    },
    input: UpdateCampaignCommunicationTimeRequest,
    output: Empty(200),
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
      params: UpdateCampaignEntryLimitsRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignEntryLimitsRequest.mapFields(
        pick(["entryLimitsConfig"]),
      ),
    },
    input: UpdateCampaignEntryLimitsRequest,
    output: Empty(200),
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
      params: UpdateCampaignFlowAssociationRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignFlowAssociationRequest.mapFields(
        pick(["connectCampaignFlowArn"]),
      ),
    },
    input: UpdateCampaignFlowAssociationRequest,
    output: Empty(200),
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
      params: UpdateCampaignNameRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignNameRequest.mapFields(pick(["name"])),
    },
    input: UpdateCampaignNameRequest,
    output: Empty(200),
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
      params: UpdateCampaignScheduleRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignScheduleRequest.mapFields(pick(["schedule"])),
    },
    input: UpdateCampaignScheduleRequest,
    output: Empty(200),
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
      params: UpdateCampaignSourceRequest.mapFields(pick(["id"])),
      payload: UpdateCampaignSourceRequest.mapFields(pick(["source"])),
    },
    input: UpdateCampaignSourceRequest,
    output: Empty(200),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(createCampaignOperation()),
  );

/** Deletes a campaign from the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeDeleteCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(deleteCampaignOperation()),
  );

/** Deletes the channel subtype config of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignChannelSubtypeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignChannelSubtypeConfigOperation(),
    ),
  );

/** Deletes the communication limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignCommunicationLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignCommunicationLimitsOperation(),
    ),
  );

/** Deletes the communication time config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignCommunicationTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignCommunicationTimeOperation(),
    ),
  );

/** Deletes the entry limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeDeleteCampaignEntryLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteCampaignEntryLimitsOperation(),
    ),
  );

/** Deletes a connect instance config from the specified AWS account. Success means AWS accepted the request. */
export const makeDeleteConnectInstanceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteConnectInstanceConfigOperation(),
    ),
  );

/** Delete the integration for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeDeleteConnectInstanceIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteConnectInstanceIntegrationOperation(),
    ),
  );

/** Delete the Connect Campaigns onboarding job for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeDeleteInstanceOnboardingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      deleteInstanceOnboardingJobOperation(),
    ),
  );

/** Describes the specific campaign. */
export const makeDescribeCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(describeCampaignOperation()),
  );

/** Get state of a campaign for the specified Amazon Connect account. */
export const makeGetCampaignState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(getCampaignStateOperation()),
  );

/** Get state of campaigns for the specified Amazon Connect account. */
export const makeGetCampaignStateBatch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getCampaignStateBatchOperation(),
    ),
  );

/** Get the specific Connect instance config. */
export const makeGetConnectInstanceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getConnectInstanceConfigOperation(),
    ),
  );

/** Get the instance communication limits. */
export const makeGetInstanceCommunicationLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getInstanceCommunicationLimitsOperation(),
    ),
  );

/** Get the specific instance onboarding job status. */
export const makeGetInstanceOnboardingJobStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      getInstanceOnboardingJobStatusOperation(),
    ),
  );

/** Provides summary information about the campaigns under the specified Amazon Connect account. This call returns one page. Use listCampaignsPages to read subsequent pages. */
export const makeListCampaigns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(listCampaignsOperation()),
  );

/** Provides summary information about the integration under the specified Connect instance. This call returns one page. Use listConnectInstanceIntegrationsPages to read subsequent pages. */
export const makeListConnectInstanceIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      listConnectInstanceIntegrationsOperation(),
    ),
  );

/** List tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      listTagsForResourceOperation(),
    ),
  );

/** Pauses a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makePauseCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(pauseCampaignOperation()),
  );

/** Put or update the integration for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makePutConnectInstanceIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putConnectInstanceIntegrationOperation(),
    ),
  );

/** Put the instance communication limits. This API is idempotent. Success means AWS accepted the request. */
export const makePutInstanceCommunicationLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putInstanceCommunicationLimitsOperation(),
    ),
  );

/** Creates outbound requests for the specified campaign Amazon Connect account. This API is idempotent. */
export const makePutOutboundRequestBatch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putOutboundRequestBatchOperation(),
    ),
  );

/** Takes in a list of profile outbound requests to be placed as part of an outbound campaign. This API is idempotent. */
export const makePutProfileOutboundRequestBatch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      putProfileOutboundRequestBatchOperation(),
    ),
  );

/** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeResumeCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(resumeCampaignOperation()),
  );

/** Starts a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeStartCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(startCampaignOperation()),
  );

/** Onboard the specific Amazon Connect instance to Connect Campaigns. */
export const makeStartInstanceOnboardingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      startInstanceOnboardingJobOperation(),
    ),
  );

/** Stops a campaign for the specified Amazon Connect account. Success means AWS accepted the request. */
export const makeStopCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(stopCampaignOperation()),
  );

/** Tag a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(tagResourceOperation()),
  );

/** Untag a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(untagResourceOperation()),
  );

/** Updates the channel subtype config of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignChannelSubtypeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignChannelSubtypeConfigOperation(),
    ),
  );

/** Updates the communication limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignCommunicationLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignCommunicationLimitsOperation(),
    ),
  );

/** Updates the communication time config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignCommunicationTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignCommunicationTimeOperation(),
    ),
  );

/** Updates the entry limits config for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignEntryLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignEntryLimitsOperation(),
    ),
  );

/** Updates the campaign flow associated with a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignFlowAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignFlowAssociationOperation(),
    ),
  );

/** Updates the name of a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(updateCampaignNameOperation()),
  );

/** Updates the schedule for a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignScheduleOperation(),
    ),
  );

/** Updates the campaign source with a campaign. This API is idempotent. Success means AWS accepted the request. */
export const makeUpdateCampaignSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCampaignsV2Service)(
      updateCampaignSourceOperation(),
    ),
  );

/** The makeConnectCampaignsV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectCampaignsV2Client = /* @__PURE__ */ map(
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
