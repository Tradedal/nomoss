import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  encodeTo as FxSchema_encodeTo,
} from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ActivitiesResponse as Schemas_ActivitiesResponse,
  ADMChannelResponse as Schemas_ADMChannelResponse,
  APNSChannelResponse as Schemas_APNSChannelResponse,
  APNSSandboxChannelResponse as Schemas_APNSSandboxChannelResponse,
  APNSVoipChannelResponse as Schemas_APNSVoipChannelResponse,
  APNSVoipSandboxChannelResponse as Schemas_APNSVoipSandboxChannelResponse,
  ApplicationDateRangeKpiResponse as Schemas_ApplicationDateRangeKpiResponse,
  ApplicationResponse1 as Schemas_ApplicationResponse1,
  ApplicationSettingsResource as Schemas_ApplicationSettingsResource,
  ApplicationsResponse as Schemas_ApplicationsResponse,
  AttributesResource as Schemas_AttributesResource,
  BadRequestException as Schemas_BadRequestException,
  BaiduChannelResponse as Schemas_BaiduChannelResponse,
  CampaignDateRangeKpiResponse as Schemas_CampaignDateRangeKpiResponse,
  CampaignResponse1 as Schemas_CampaignResponse1,
  CampaignsResponse as Schemas_CampaignsResponse,
  ChannelsResponse as Schemas_ChannelsResponse,
  ConflictException as Schemas_ConflictException,
  CreateAppRequest as Schemas_CreateAppRequest,
  CreateCampaignRequest as Schemas_CreateCampaignRequest,
  CreateEmailTemplateRequest as Schemas_CreateEmailTemplateRequest,
  CreateExportJobRequest as Schemas_CreateExportJobRequest,
  CreateImportJobRequest as Schemas_CreateImportJobRequest,
  CreateInAppTemplateRequest as Schemas_CreateInAppTemplateRequest,
  CreateJourneyRequest as Schemas_CreateJourneyRequest,
  CreatePushTemplateRequest as Schemas_CreatePushTemplateRequest,
  CreateRecommenderConfigurationRequest as Schemas_CreateRecommenderConfigurationRequest,
  CreateSegmentRequest as Schemas_CreateSegmentRequest,
  CreateSmsTemplateRequest as Schemas_CreateSmsTemplateRequest,
  CreateTemplateMessageBody as Schemas_CreateTemplateMessageBody,
  CreateVoiceTemplateRequest as Schemas_CreateVoiceTemplateRequest,
  DeleteAdmChannelRequest as Schemas_DeleteAdmChannelRequest,
  DeleteApnsChannelRequest as Schemas_DeleteApnsChannelRequest,
  DeleteApnsSandboxChannelRequest as Schemas_DeleteApnsSandboxChannelRequest,
  DeleteApnsVoipChannelRequest as Schemas_DeleteApnsVoipChannelRequest,
  DeleteApnsVoipSandboxChannelRequest as Schemas_DeleteApnsVoipSandboxChannelRequest,
  DeleteAppRequest as Schemas_DeleteAppRequest,
  DeleteBaiduChannelRequest as Schemas_DeleteBaiduChannelRequest,
  DeleteCampaignRequest as Schemas_DeleteCampaignRequest,
  DeleteEmailChannelRequest as Schemas_DeleteEmailChannelRequest,
  DeleteEmailTemplateRequest as Schemas_DeleteEmailTemplateRequest,
  DeleteEndpointRequest as Schemas_DeleteEndpointRequest,
  DeleteEventStreamRequest as Schemas_DeleteEventStreamRequest,
  DeleteGcmChannelRequest as Schemas_DeleteGcmChannelRequest,
  DeleteInAppTemplateRequest as Schemas_DeleteInAppTemplateRequest,
  DeleteJourneyRequest as Schemas_DeleteJourneyRequest,
  DeletePushTemplateRequest as Schemas_DeletePushTemplateRequest,
  DeleteRecommenderConfigurationRequest as Schemas_DeleteRecommenderConfigurationRequest,
  DeleteSegmentRequest as Schemas_DeleteSegmentRequest,
  DeleteSmsChannelRequest as Schemas_DeleteSmsChannelRequest,
  DeleteSmsTemplateRequest as Schemas_DeleteSmsTemplateRequest,
  DeleteUserEndpointsRequest as Schemas_DeleteUserEndpointsRequest,
  DeleteVoiceChannelRequest as Schemas_DeleteVoiceChannelRequest,
  DeleteVoiceTemplateRequest as Schemas_DeleteVoiceTemplateRequest,
  EmailChannelResponse as Schemas_EmailChannelResponse,
  EmailTemplateResponse as Schemas_EmailTemplateResponse,
  EndpointResponse1 as Schemas_EndpointResponse1,
  EndpointsResponse as Schemas_EndpointsResponse,
  EventStream as Schemas_EventStream,
  EventsResponse as Schemas_EventsResponse,
  ExportJobResponse1 as Schemas_ExportJobResponse1,
  ExportJobsResponse as Schemas_ExportJobsResponse,
  ForbiddenException as Schemas_ForbiddenException,
  GCMChannelResponse as Schemas_GCMChannelResponse,
  GetAdmChannelRequest as Schemas_GetAdmChannelRequest,
  GetApnsChannelRequest as Schemas_GetApnsChannelRequest,
  GetApnsSandboxChannelRequest as Schemas_GetApnsSandboxChannelRequest,
  GetApnsVoipChannelRequest as Schemas_GetApnsVoipChannelRequest,
  GetApnsVoipSandboxChannelRequest as Schemas_GetApnsVoipSandboxChannelRequest,
  GetApplicationDateRangeKpiRequest as Schemas_GetApplicationDateRangeKpiRequest,
  GetApplicationSettingsRequest as Schemas_GetApplicationSettingsRequest,
  GetAppRequest as Schemas_GetAppRequest,
  GetAppsRequest as Schemas_GetAppsRequest,
  GetBaiduChannelRequest as Schemas_GetBaiduChannelRequest,
  GetCampaignActivitiesRequest as Schemas_GetCampaignActivitiesRequest,
  GetCampaignDateRangeKpiRequest as Schemas_GetCampaignDateRangeKpiRequest,
  GetCampaignRequest as Schemas_GetCampaignRequest,
  GetCampaignsRequest as Schemas_GetCampaignsRequest,
  GetCampaignVersionRequest as Schemas_GetCampaignVersionRequest,
  GetCampaignVersionsRequest as Schemas_GetCampaignVersionsRequest,
  GetChannelsRequest as Schemas_GetChannelsRequest,
  GetEmailChannelRequest as Schemas_GetEmailChannelRequest,
  GetEmailTemplateRequest as Schemas_GetEmailTemplateRequest,
  GetEndpointRequest as Schemas_GetEndpointRequest,
  GetEventStreamRequest as Schemas_GetEventStreamRequest,
  GetExportJobRequest as Schemas_GetExportJobRequest,
  GetExportJobsRequest as Schemas_GetExportJobsRequest,
  GetGcmChannelRequest as Schemas_GetGcmChannelRequest,
  GetImportJobRequest as Schemas_GetImportJobRequest,
  GetImportJobsRequest as Schemas_GetImportJobsRequest,
  GetInAppMessagesRequest as Schemas_GetInAppMessagesRequest,
  GetInAppTemplateRequest as Schemas_GetInAppTemplateRequest,
  GetJourneyDateRangeKpiRequest as Schemas_GetJourneyDateRangeKpiRequest,
  GetJourneyExecutionActivityMetricsRequest as Schemas_GetJourneyExecutionActivityMetricsRequest,
  GetJourneyExecutionMetricsRequest as Schemas_GetJourneyExecutionMetricsRequest,
  GetJourneyRequest as Schemas_GetJourneyRequest,
  GetJourneyRunExecutionActivityMetricsRequest as Schemas_GetJourneyRunExecutionActivityMetricsRequest,
  GetJourneyRunExecutionMetricsRequest as Schemas_GetJourneyRunExecutionMetricsRequest,
  GetJourneyRunsRequest as Schemas_GetJourneyRunsRequest,
  GetPushTemplateRequest as Schemas_GetPushTemplateRequest,
  GetRecommenderConfigurationRequest as Schemas_GetRecommenderConfigurationRequest,
  GetRecommenderConfigurationsRequest as Schemas_GetRecommenderConfigurationsRequest,
  GetSegmentExportJobsRequest as Schemas_GetSegmentExportJobsRequest,
  GetSegmentImportJobsRequest as Schemas_GetSegmentImportJobsRequest,
  GetSegmentRequest as Schemas_GetSegmentRequest,
  GetSegmentsRequest as Schemas_GetSegmentsRequest,
  GetSegmentVersionRequest as Schemas_GetSegmentVersionRequest,
  GetSegmentVersionsRequest as Schemas_GetSegmentVersionsRequest,
  GetSmsChannelRequest as Schemas_GetSmsChannelRequest,
  GetSmsTemplateRequest as Schemas_GetSmsTemplateRequest,
  GetUserEndpointsRequest as Schemas_GetUserEndpointsRequest,
  GetVoiceChannelRequest as Schemas_GetVoiceChannelRequest,
  GetVoiceTemplateRequest as Schemas_GetVoiceTemplateRequest,
  ImportJobResponse1 as Schemas_ImportJobResponse1,
  ImportJobsResponse as Schemas_ImportJobsResponse,
  InAppMessagesResponse as Schemas_InAppMessagesResponse,
  InAppTemplateResponse as Schemas_InAppTemplateResponse,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  JourneyDateRangeKpiResponse as Schemas_JourneyDateRangeKpiResponse,
  JourneyExecutionActivityMetricsResponse as Schemas_JourneyExecutionActivityMetricsResponse,
  JourneyExecutionMetricsResponse as Schemas_JourneyExecutionMetricsResponse,
  JourneyResponse1 as Schemas_JourneyResponse1,
  JourneyRunExecutionActivityMetricsResponse as Schemas_JourneyRunExecutionActivityMetricsResponse,
  JourneyRunExecutionMetricsResponse as Schemas_JourneyRunExecutionMetricsResponse,
  JourneyRunsResponse as Schemas_JourneyRunsResponse,
  JourneysResponse as Schemas_JourneysResponse,
  ListJourneysRequest as Schemas_ListJourneysRequest,
  ListRecommenderConfigurationsResponse as Schemas_ListRecommenderConfigurationsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTemplatesRequest as Schemas_ListTemplatesRequest,
  ListTemplateVersionsRequest as Schemas_ListTemplateVersionsRequest,
  MessageBody as Schemas_MessageBody,
  MessageResponse as Schemas_MessageResponse,
  MethodNotAllowedException as Schemas_MethodNotAllowedException,
  NotFoundException as Schemas_NotFoundException,
  NumberValidateResponse as Schemas_NumberValidateResponse,
  PayloadTooLargeException as Schemas_PayloadTooLargeException,
  PhoneNumberValidateRequest as Schemas_PhoneNumberValidateRequest,
  PushNotificationTemplateResponse as Schemas_PushNotificationTemplateResponse,
  PutEventStreamRequest as Schemas_PutEventStreamRequest,
  PutEventsRequest as Schemas_PutEventsRequest,
  RecommenderConfigurationResponse1 as Schemas_RecommenderConfigurationResponse1,
  RemoveAttributesRequest as Schemas_RemoveAttributesRequest,
  SegmentResponse1 as Schemas_SegmentResponse1,
  SegmentsResponse as Schemas_SegmentsResponse,
  SendMessagesRequest as Schemas_SendMessagesRequest,
  SendOTPMessageRequest as Schemas_SendOTPMessageRequest,
  SendUsersMessageResponse as Schemas_SendUsersMessageResponse,
  SendUsersMessagesRequest as Schemas_SendUsersMessagesRequest,
  SMSChannelResponse as Schemas_SMSChannelResponse,
  SMSTemplateResponse as Schemas_SMSTemplateResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TagsModel1 as Schemas_TagsModel1,
  TemplateCreateMessageBody as Schemas_TemplateCreateMessageBody,
  TemplatesResponse as Schemas_TemplatesResponse,
  TemplateVersionsResponse as Schemas_TemplateVersionsResponse,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAdmChannelRequest as Schemas_UpdateAdmChannelRequest,
  UpdateApnsChannelRequest as Schemas_UpdateApnsChannelRequest,
  UpdateApnsSandboxChannelRequest as Schemas_UpdateApnsSandboxChannelRequest,
  UpdateApnsVoipChannelRequest as Schemas_UpdateApnsVoipChannelRequest,
  UpdateApnsVoipSandboxChannelRequest as Schemas_UpdateApnsVoipSandboxChannelRequest,
  UpdateApplicationSettingsRequest as Schemas_UpdateApplicationSettingsRequest,
  UpdateBaiduChannelRequest as Schemas_UpdateBaiduChannelRequest,
  UpdateCampaignRequest as Schemas_UpdateCampaignRequest,
  UpdateEmailChannelRequest as Schemas_UpdateEmailChannelRequest,
  UpdateEmailTemplateRequest as Schemas_UpdateEmailTemplateRequest,
  UpdateEndpointRequest as Schemas_UpdateEndpointRequest,
  UpdateEndpointsBatchRequest as Schemas_UpdateEndpointsBatchRequest,
  UpdateGcmChannelRequest as Schemas_UpdateGcmChannelRequest,
  UpdateInAppTemplateRequest as Schemas_UpdateInAppTemplateRequest,
  UpdateJourneyRequest as Schemas_UpdateJourneyRequest,
  UpdateJourneyStateRequest as Schemas_UpdateJourneyStateRequest,
  UpdatePushTemplateRequest as Schemas_UpdatePushTemplateRequest,
  UpdateRecommenderConfigurationRequest as Schemas_UpdateRecommenderConfigurationRequest,
  UpdateSegmentRequest as Schemas_UpdateSegmentRequest,
  UpdateSmsChannelRequest as Schemas_UpdateSmsChannelRequest,
  UpdateSmsTemplateRequest as Schemas_UpdateSmsTemplateRequest,
  UpdateTemplateActiveVersionRequest as Schemas_UpdateTemplateActiveVersionRequest,
  UpdateVoiceChannelRequest as Schemas_UpdateVoiceChannelRequest,
  UpdateVoiceTemplateRequest as Schemas_UpdateVoiceTemplateRequest,
  VerificationResponse as Schemas_VerificationResponse,
  VerifyOTPMessageRequest as Schemas_VerifyOTPMessageRequest,
  VoiceChannelResponse as Schemas_VoiceChannelResponse,
  VoiceTemplateResponse as Schemas_VoiceTemplateResponse,
} from "./schemas.js";

export const pinpointService: AwsServiceDefinition = {
  service: "com.amazonaws.pinpoint#Pinpoint",
  version: "2016-12-01",
  protocol: "restJson1",
  signingName: "mobiletargeting",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pinpoint.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pinpoint.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pinpoint.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pinpoint.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pinpoint.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pinpoint.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pinpoint-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pinpoint-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pinpoint-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pinpoint-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pinpoint-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pinpoint-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pinpoint.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pinpoint.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pinpoint.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pinpoint.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pinpoint.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pinpoint.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pinpoint-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pinpoint-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pinpoint-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pinpoint-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pinpoint-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pinpoint-fips.{region}.api.amazonwebservices.eu",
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

const pinpointErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const pinpointErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const pinpointErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const pinpointErrorMethodNotAllowedException = {
  name: "MethodNotAllowedException",
  retryable: null,
  schema: Schemas_MethodNotAllowedException,
};

const pinpointErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const pinpointErrorPayloadTooLargeException = {
  name: "PayloadTooLargeException",
  retryable: null,
  schema: Schemas_PayloadTooLargeException,
};

const pinpointErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const pinpointErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const createAppOperation = () =>
  ({
    name: "CreateApp",
    method: "POST",
    path: "/v1/apps",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAppRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateAppRequest.fields.CreateApplicationRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.CreateApplicationRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateAppRequest,
    output: Schemas_ApplicationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createCampaignOperation = () =>
  ({
    name: "CreateCampaign",
    method: "POST",
    path: "/v1/apps/:ApplicationId/campaigns",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateCampaignRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateCampaignRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateCampaignRequest.fields.WriteCampaignRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteCampaignRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateCampaignRequest,
    output: Schemas_CampaignResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createEmailTemplateOperation = () =>
  ({
    name: "CreateEmailTemplate",
    method: "POST",
    path: "/v1/templates/:TemplateName/email",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_CreateEmailTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateEmailTemplateRequest.fields.EmailTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.EmailTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateEmailTemplateRequest,
    output: Schemas_CreateTemplateMessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createExportJobOperation = () =>
  ({
    name: "CreateExportJob",
    method: "POST",
    path: "/v1/apps/:ApplicationId/jobs/export",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateExportJobRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateExportJobRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateExportJobRequest.fields.ExportJobRequest,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.ExportJobRequest),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateExportJobRequest,
    output: Schemas_ExportJobResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createImportJobOperation = () =>
  ({
    name: "CreateImportJob",
    method: "POST",
    path: "/v1/apps/:ApplicationId/jobs/import",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateImportJobRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateImportJobRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateImportJobRequest.fields.ImportJobRequest,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.ImportJobRequest),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateImportJobRequest,
    output: Schemas_ImportJobResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createInAppTemplateOperation = () =>
  ({
    name: "CreateInAppTemplate",
    method: "POST",
    path: "/v1/templates/:TemplateName/inapp",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateInAppTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_CreateInAppTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateInAppTemplateRequest.fields.InAppTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.InAppTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateInAppTemplateRequest,
    output: Schemas_TemplateCreateMessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createJourneyOperation = () =>
  ({
    name: "CreateJourney",
    method: "POST",
    path: "/v1/apps/:ApplicationId/journeys",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateJourneyRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateJourneyRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateJourneyRequest.fields.WriteJourneyRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteJourneyRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateJourneyRequest,
    output: Schemas_JourneyResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createPushTemplateOperation = () =>
  ({
    name: "CreatePushTemplate",
    method: "POST",
    path: "/v1/templates/:TemplateName/push",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreatePushTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_CreatePushTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreatePushTemplateRequest.fields
              .PushNotificationTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.PushNotificationTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreatePushTemplateRequest,
    output: Schemas_CreateTemplateMessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createRecommenderConfigurationOperation = () =>
  ({
    name: "CreateRecommenderConfiguration",
    method: "POST",
    path: "/v1/recommenders",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRecommenderConfigurationRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateRecommenderConfigurationRequest.fields
              .CreateRecommenderConfiguration,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.CreateRecommenderConfiguration,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateRecommenderConfigurationRequest,
    output: Schemas_RecommenderConfigurationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createSegmentOperation = () =>
  ({
    name: "CreateSegment",
    method: "POST",
    path: "/v1/apps/:ApplicationId/segments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSegmentRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateSegmentRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateSegmentRequest.fields.WriteSegmentRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteSegmentRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateSegmentRequest,
    output: Schemas_SegmentResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createSmsTemplateOperation = () =>
  ({
    name: "CreateSmsTemplate",
    method: "POST",
    path: "/v1/templates/:TemplateName/sms",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSmsTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_CreateSmsTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateSmsTemplateRequest.fields.SMSTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.SMSTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateSmsTemplateRequest,
    output: Schemas_CreateTemplateMessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const createVoiceTemplateOperation = () =>
  ({
    name: "CreateVoiceTemplate",
    method: "POST",
    path: "/v1/templates/:TemplateName/voice",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateVoiceTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_CreateVoiceTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateVoiceTemplateRequest.fields.VoiceTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.VoiceTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateVoiceTemplateRequest,
    output: Schemas_CreateTemplateMessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteAdmChannelOperation = () =>
  ({
    name: "DeleteAdmChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/adm",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAdmChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteAdmChannelRequest,
    output: Schemas_ADMChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApnsChannelOperation = () =>
  ({
    name: "DeleteApnsChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/apns",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApnsChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteApnsChannelRequest,
    output: Schemas_APNSChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApnsSandboxChannelOperation = () =>
  ({
    name: "DeleteApnsSandboxChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/apns_sandbox",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApnsSandboxChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteApnsSandboxChannelRequest,
    output: Schemas_APNSSandboxChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApnsVoipChannelOperation = () =>
  ({
    name: "DeleteApnsVoipChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/apns_voip",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApnsVoipChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteApnsVoipChannelRequest,
    output: Schemas_APNSVoipChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApnsVoipSandboxChannelOperation = () =>
  ({
    name: "DeleteApnsVoipSandboxChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/apns_voip_sandbox",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApnsVoipSandboxChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteApnsVoipSandboxChannelRequest,
    output: Schemas_APNSVoipSandboxChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAppRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteAppRequest,
    output: Schemas_ApplicationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteBaiduChannelOperation = () =>
  ({
    name: "DeleteBaiduChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/baidu",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBaiduChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteBaiduChannelRequest,
    output: Schemas_BaiduChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCampaignOperation = () =>
  ({
    name: "DeleteCampaign",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCampaignRequest.mapFields(
        FxStruct_pick(["CampaignId", "ApplicationId"]),
      ),
    },
    input: Schemas_DeleteCampaignRequest,
    output: Schemas_CampaignResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEmailChannelOperation = () =>
  ({
    name: "DeleteEmailChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/email",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEmailChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteEmailChannelRequest,
    output: Schemas_EmailChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEmailTemplateOperation = () =>
  ({
    name: "DeleteEmailTemplate",
    method: "DELETE",
    path: "/v1/templates/:TemplateName/email",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_DeleteEmailTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_DeleteEmailTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEndpointOperation = () =>
  ({
    name: "DeleteEndpoint",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/endpoints/:EndpointId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteEndpointRequest.mapFields(
        FxStruct_pick(["EndpointId", "ApplicationId"]),
      ),
    },
    input: Schemas_DeleteEndpointRequest,
    output: Schemas_EndpointResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEventStreamOperation = () =>
  ({
    name: "DeleteEventStream",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/eventstream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventStreamRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteEventStreamRequest,
    output: Schemas_EventStream,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteGcmChannelOperation = () =>
  ({
    name: "DeleteGcmChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/gcm",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGcmChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteGcmChannelRequest,
    output: Schemas_GCMChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteInAppTemplateOperation = () =>
  ({
    name: "DeleteInAppTemplate",
    method: "DELETE",
    path: "/v1/templates/:TemplateName/inapp",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteInAppTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_DeleteInAppTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_DeleteInAppTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteJourneyOperation = () =>
  ({
    name: "DeleteJourney",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJourneyRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId"]),
      ),
    },
    input: Schemas_DeleteJourneyRequest,
    output: Schemas_JourneyResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deletePushTemplateOperation = () =>
  ({
    name: "DeletePushTemplate",
    method: "DELETE",
    path: "/v1/templates/:TemplateName/push",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeletePushTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_DeletePushTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_DeletePushTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRecommenderConfigurationOperation = () =>
  ({
    name: "DeleteRecommenderConfiguration",
    method: "DELETE",
    path: "/v1/recommenders/:RecommenderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRecommenderConfigurationRequest.mapFields(
        FxStruct_pick(["RecommenderId"]),
      ),
    },
    input: Schemas_DeleteRecommenderConfigurationRequest,
    output: Schemas_RecommenderConfigurationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteSegmentOperation = () =>
  ({
    name: "DeleteSegment",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSegmentRequest.mapFields(
        FxStruct_pick(["SegmentId", "ApplicationId"]),
      ),
    },
    input: Schemas_DeleteSegmentRequest,
    output: Schemas_SegmentResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteSmsChannelOperation = () =>
  ({
    name: "DeleteSmsChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/sms",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSmsChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteSmsChannelRequest,
    output: Schemas_SMSChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteSmsTemplateOperation = () =>
  ({
    name: "DeleteSmsTemplate",
    method: "DELETE",
    path: "/v1/templates/:TemplateName/sms",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteSmsTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_DeleteSmsTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_DeleteSmsTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteUserEndpointsOperation = () =>
  ({
    name: "DeleteUserEndpoints",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/users/:UserId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteUserEndpointsRequest.mapFields(
        FxStruct_pick(["UserId", "ApplicationId"]),
      ),
    },
    input: Schemas_DeleteUserEndpointsRequest,
    output: Schemas_EndpointsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVoiceChannelOperation = () =>
  ({
    name: "DeleteVoiceChannel",
    method: "DELETE",
    path: "/v1/apps/:ApplicationId/channels/voice",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVoiceChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteVoiceChannelRequest,
    output: Schemas_VoiceChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVoiceTemplateOperation = () =>
  ({
    name: "DeleteVoiceTemplate",
    method: "DELETE",
    path: "/v1/templates/:TemplateName/voice",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteVoiceTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_DeleteVoiceTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_DeleteVoiceTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getAdmChannelOperation = () =>
  ({
    name: "GetAdmChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/adm",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAdmChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetAdmChannelRequest,
    output: Schemas_ADMChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getApnsChannelOperation = () =>
  ({
    name: "GetApnsChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/apns",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApnsChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApnsChannelRequest,
    output: Schemas_APNSChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getApnsSandboxChannelOperation = () =>
  ({
    name: "GetApnsSandboxChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/apns_sandbox",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApnsSandboxChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApnsSandboxChannelRequest,
    output: Schemas_APNSSandboxChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getApnsVoipChannelOperation = () =>
  ({
    name: "GetApnsVoipChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/apns_voip",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApnsVoipChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApnsVoipChannelRequest,
    output: Schemas_APNSVoipChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getApnsVoipSandboxChannelOperation = () =>
  ({
    name: "GetApnsVoipSandboxChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/apns_voip_sandbox",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApnsVoipSandboxChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApnsVoipSandboxChannelRequest,
    output: Schemas_APNSVoipSandboxChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getAppOperation = () =>
  ({
    name: "GetApp",
    method: "GET",
    path: "/v1/apps/:ApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppRequest.mapFields(FxStruct_pick(["ApplicationId"])),
    },
    input: Schemas_GetAppRequest,
    output: Schemas_ApplicationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getApplicationDateRangeKpiOperation = () =>
  ({
    name: "GetApplicationDateRangeKpi",
    method: "GET",
    path: "/v1/apps/:ApplicationId/kpis/daterange/:KpiName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationDateRangeKpiRequest.mapFields(
        FxStruct_pick(["KpiName", "ApplicationId"]),
      ),
      query: Schemas_GetApplicationDateRangeKpiRequest.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "PageSize", "StartTime"]),
      ).pipe(
        FxSchema_encodeKeys({
          EndTime: "end-time",
          NextToken: "next-token",
          PageSize: "page-size",
          StartTime: "start-time",
        }),
      ),
    },
    input: Schemas_GetApplicationDateRangeKpiRequest,
    output: Schemas_ApplicationDateRangeKpiResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getApplicationSettingsOperation = () =>
  ({
    name: "GetApplicationSettings",
    method: "GET",
    path: "/v1/apps/:ApplicationId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationSettingsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApplicationSettingsRequest,
    output: Schemas_ApplicationSettingsResource,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getAppsOperation = () =>
  ({
    name: "GetApps",
    method: "GET",
    path: "/v1/apps",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAppsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetAppsRequest,
    output: Schemas_ApplicationsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getBaiduChannelOperation = () =>
  ({
    name: "GetBaiduChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/baidu",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBaiduChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetBaiduChannelRequest,
    output: Schemas_BaiduChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getCampaignOperation = () =>
  ({
    name: "GetCampaign",
    method: "GET",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignRequest.mapFields(
        FxStruct_pick(["CampaignId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetCampaignRequest,
    output: Schemas_CampaignResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getCampaignActivitiesOperation = () =>
  ({
    name: "GetCampaignActivities",
    method: "GET",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId/activities",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignActivitiesRequest.mapFields(
        FxStruct_pick(["CampaignId", "ApplicationId"]),
      ),
      query: Schemas_GetCampaignActivitiesRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetCampaignActivitiesRequest,
    output: Schemas_ActivitiesResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getCampaignDateRangeKpiOperation = () =>
  ({
    name: "GetCampaignDateRangeKpi",
    method: "GET",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId/kpis/daterange/:KpiName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignDateRangeKpiRequest.mapFields(
        FxStruct_pick(["KpiName", "CampaignId", "ApplicationId"]),
      ),
      query: Schemas_GetCampaignDateRangeKpiRequest.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "PageSize", "StartTime"]),
      ).pipe(
        FxSchema_encodeKeys({
          EndTime: "end-time",
          NextToken: "next-token",
          PageSize: "page-size",
          StartTime: "start-time",
        }),
      ),
    },
    input: Schemas_GetCampaignDateRangeKpiRequest,
    output: Schemas_CampaignDateRangeKpiResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getCampaignVersionOperation = () =>
  ({
    name: "GetCampaignVersion",
    method: "GET",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId/versions/:Version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignVersionRequest.mapFields(
        FxStruct_pick(["CampaignId", "Version", "ApplicationId"]),
      ),
    },
    input: Schemas_GetCampaignVersionRequest,
    output: Schemas_CampaignResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getCampaignVersionsOperation = () =>
  ({
    name: "GetCampaignVersions",
    method: "GET",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignVersionsRequest.mapFields(
        FxStruct_pick(["CampaignId", "ApplicationId"]),
      ),
      query: Schemas_GetCampaignVersionsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetCampaignVersionsRequest,
    output: Schemas_CampaignsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getCampaignsOperation = () =>
  ({
    name: "GetCampaigns",
    method: "GET",
    path: "/v1/apps/:ApplicationId/campaigns",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCampaignsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_GetCampaignsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetCampaignsRequest,
    output: Schemas_CampaignsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getChannelsOperation = () =>
  ({
    name: "GetChannels",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetChannelsRequest,
    output: Schemas_ChannelsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getEmailChannelOperation = () =>
  ({
    name: "GetEmailChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/email",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEmailChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetEmailChannelRequest,
    output: Schemas_EmailChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getEmailTemplateOperation = () =>
  ({
    name: "GetEmailTemplate",
    method: "GET",
    path: "/v1/templates/:TemplateName/email",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_GetEmailTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_GetEmailTemplateRequest,
    output: Schemas_EmailTemplateResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getEndpointOperation = () =>
  ({
    name: "GetEndpoint",
    method: "GET",
    path: "/v1/apps/:ApplicationId/endpoints/:EndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEndpointRequest.mapFields(
        FxStruct_pick(["EndpointId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetEndpointRequest,
    output: Schemas_EndpointResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getEventStreamOperation = () =>
  ({
    name: "GetEventStream",
    method: "GET",
    path: "/v1/apps/:ApplicationId/eventstream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventStreamRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetEventStreamRequest,
    output: Schemas_EventStream,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getExportJobOperation = () =>
  ({
    name: "GetExportJob",
    method: "GET",
    path: "/v1/apps/:ApplicationId/jobs/export/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExportJobRequest.mapFields(
        FxStruct_pick(["ApplicationId", "JobId"]),
      ),
    },
    input: Schemas_GetExportJobRequest,
    output: Schemas_ExportJobResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getExportJobsOperation = () =>
  ({
    name: "GetExportJobs",
    method: "GET",
    path: "/v1/apps/:ApplicationId/jobs/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExportJobsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_GetExportJobsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetExportJobsRequest,
    output: Schemas_ExportJobsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getGcmChannelOperation = () =>
  ({
    name: "GetGcmChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/gcm",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGcmChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetGcmChannelRequest,
    output: Schemas_GCMChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getImportJobOperation = () =>
  ({
    name: "GetImportJob",
    method: "GET",
    path: "/v1/apps/:ApplicationId/jobs/import/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImportJobRequest.mapFields(
        FxStruct_pick(["ApplicationId", "JobId"]),
      ),
    },
    input: Schemas_GetImportJobRequest,
    output: Schemas_ImportJobResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getImportJobsOperation = () =>
  ({
    name: "GetImportJobs",
    method: "GET",
    path: "/v1/apps/:ApplicationId/jobs/import",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImportJobsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_GetImportJobsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetImportJobsRequest,
    output: Schemas_ImportJobsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getInAppMessagesOperation = () =>
  ({
    name: "GetInAppMessages",
    method: "GET",
    path: "/v1/apps/:ApplicationId/endpoints/:EndpointId/inappmessages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInAppMessagesRequest.mapFields(
        FxStruct_pick(["EndpointId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetInAppMessagesRequest,
    output: Schemas_InAppMessagesResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getInAppTemplateOperation = () =>
  ({
    name: "GetInAppTemplate",
    method: "GET",
    path: "/v1/templates/:TemplateName/inapp",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInAppTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_GetInAppTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_GetInAppTemplateRequest,
    output: Schemas_InAppTemplateResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyOperation = () =>
  ({
    name: "GetJourney",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetJourneyRequest,
    output: Schemas_JourneyResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyDateRangeKpiOperation = () =>
  ({
    name: "GetJourneyDateRangeKpi",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/kpis/daterange/:KpiName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyDateRangeKpiRequest.mapFields(
        FxStruct_pick(["KpiName", "JourneyId", "ApplicationId"]),
      ),
      query: Schemas_GetJourneyDateRangeKpiRequest.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "PageSize", "StartTime"]),
      ).pipe(
        FxSchema_encodeKeys({
          EndTime: "end-time",
          NextToken: "next-token",
          PageSize: "page-size",
          StartTime: "start-time",
        }),
      ),
    },
    input: Schemas_GetJourneyDateRangeKpiRequest,
    output: Schemas_JourneyDateRangeKpiResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyExecutionActivityMetricsOperation = () =>
  ({
    name: "GetJourneyExecutionActivityMetrics",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/activities/:JourneyActivityId/execution-metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyExecutionActivityMetricsRequest.mapFields(
        FxStruct_pick(["JourneyId", "JourneyActivityId", "ApplicationId"]),
      ),
      query: Schemas_GetJourneyExecutionActivityMetricsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          PageSize: "page-size",
        }),
      ),
    },
    input: Schemas_GetJourneyExecutionActivityMetricsRequest,
    output: Schemas_JourneyExecutionActivityMetricsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyExecutionMetricsOperation = () =>
  ({
    name: "GetJourneyExecutionMetrics",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/execution-metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyExecutionMetricsRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId"]),
      ),
      query: Schemas_GetJourneyExecutionMetricsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          PageSize: "page-size",
        }),
      ),
    },
    input: Schemas_GetJourneyExecutionMetricsRequest,
    output: Schemas_JourneyExecutionMetricsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyRunExecutionActivityMetricsOperation = () =>
  ({
    name: "GetJourneyRunExecutionActivityMetrics",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/runs/:RunId/activities/:JourneyActivityId/execution-metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyRunExecutionActivityMetricsRequest.mapFields(
        FxStruct_pick([
          "JourneyId",
          "JourneyActivityId",
          "ApplicationId",
          "RunId",
        ]),
      ),
      query: Schemas_GetJourneyRunExecutionActivityMetricsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          PageSize: "page-size",
        }),
      ),
    },
    input: Schemas_GetJourneyRunExecutionActivityMetricsRequest,
    output: Schemas_JourneyRunExecutionActivityMetricsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyRunExecutionMetricsOperation = () =>
  ({
    name: "GetJourneyRunExecutionMetrics",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/runs/:RunId/execution-metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyRunExecutionMetricsRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId", "RunId"]),
      ),
      query: Schemas_GetJourneyRunExecutionMetricsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          PageSize: "page-size",
        }),
      ),
    },
    input: Schemas_GetJourneyRunExecutionMetricsRequest,
    output: Schemas_JourneyRunExecutionMetricsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getJourneyRunsOperation = () =>
  ({
    name: "GetJourneyRuns",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/runs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJourneyRunsRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId"]),
      ),
      query: Schemas_GetJourneyRunsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetJourneyRunsRequest,
    output: Schemas_JourneyRunsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getPushTemplateOperation = () =>
  ({
    name: "GetPushTemplate",
    method: "GET",
    path: "/v1/templates/:TemplateName/push",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPushTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_GetPushTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_GetPushTemplateRequest,
    output: Schemas_PushNotificationTemplateResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getRecommenderConfigurationOperation = () =>
  ({
    name: "GetRecommenderConfiguration",
    method: "GET",
    path: "/v1/recommenders/:RecommenderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommenderConfigurationRequest.mapFields(
        FxStruct_pick(["RecommenderId"]),
      ),
    },
    input: Schemas_GetRecommenderConfigurationRequest,
    output: Schemas_RecommenderConfigurationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getRecommenderConfigurationsOperation = () =>
  ({
    name: "GetRecommenderConfigurations",
    method: "GET",
    path: "/v1/recommenders",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetRecommenderConfigurationsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetRecommenderConfigurationsRequest,
    output: Schemas_ListRecommenderConfigurationsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSegmentOperation = () =>
  ({
    name: "GetSegment",
    method: "GET",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentRequest.mapFields(
        FxStruct_pick(["SegmentId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetSegmentRequest,
    output: Schemas_SegmentResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSegmentExportJobsOperation = () =>
  ({
    name: "GetSegmentExportJobs",
    method: "GET",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId/jobs/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentExportJobsRequest.mapFields(
        FxStruct_pick(["SegmentId", "ApplicationId"]),
      ),
      query: Schemas_GetSegmentExportJobsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetSegmentExportJobsRequest,
    output: Schemas_ExportJobsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSegmentImportJobsOperation = () =>
  ({
    name: "GetSegmentImportJobs",
    method: "GET",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId/jobs/import",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentImportJobsRequest.mapFields(
        FxStruct_pick(["SegmentId", "ApplicationId"]),
      ),
      query: Schemas_GetSegmentImportJobsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetSegmentImportJobsRequest,
    output: Schemas_ImportJobsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSegmentVersionOperation = () =>
  ({
    name: "GetSegmentVersion",
    method: "GET",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId/versions/:Version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentVersionRequest.mapFields(
        FxStruct_pick(["SegmentId", "Version", "ApplicationId"]),
      ),
    },
    input: Schemas_GetSegmentVersionRequest,
    output: Schemas_SegmentResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSegmentVersionsOperation = () =>
  ({
    name: "GetSegmentVersions",
    method: "GET",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentVersionsRequest.mapFields(
        FxStruct_pick(["SegmentId", "ApplicationId"]),
      ),
      query: Schemas_GetSegmentVersionsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetSegmentVersionsRequest,
    output: Schemas_SegmentsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSegmentsOperation = () =>
  ({
    name: "GetSegments",
    method: "GET",
    path: "/v1/apps/:ApplicationId/segments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_GetSegmentsRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_GetSegmentsRequest,
    output: Schemas_SegmentsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSmsChannelOperation = () =>
  ({
    name: "GetSmsChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/sms",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSmsChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetSmsChannelRequest,
    output: Schemas_SMSChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getSmsTemplateOperation = () =>
  ({
    name: "GetSmsTemplate",
    method: "GET",
    path: "/v1/templates/:TemplateName/sms",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSmsTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_GetSmsTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_GetSmsTemplateRequest,
    output: Schemas_SMSTemplateResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getUserEndpointsOperation = () =>
  ({
    name: "GetUserEndpoints",
    method: "GET",
    path: "/v1/apps/:ApplicationId/users/:UserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserEndpointsRequest.mapFields(
        FxStruct_pick(["UserId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetUserEndpointsRequest,
    output: Schemas_EndpointsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getVoiceChannelOperation = () =>
  ({
    name: "GetVoiceChannel",
    method: "GET",
    path: "/v1/apps/:ApplicationId/channels/voice",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetVoiceChannelRequest,
    output: Schemas_VoiceChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const getVoiceTemplateOperation = () =>
  ({
    name: "GetVoiceTemplate",
    method: "GET",
    path: "/v1/templates/:TemplateName/voice",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_GetVoiceTemplateRequest.mapFields(
        FxStruct_pick(["Version"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
        }),
      ),
    },
    input: Schemas_GetVoiceTemplateRequest,
    output: Schemas_VoiceTemplateResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const listJourneysOperation = () =>
  ({
    name: "ListJourneys",
    method: "GET",
    path: "/v1/apps/:ApplicationId/journeys",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJourneysRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_ListJourneysRequest.mapFields(
        FxStruct_pick(["PageSize", "Token"]),
      ).pipe(
        FxSchema_encodeKeys({
          PageSize: "page-size",
          Token: "token",
        }),
      ),
    },
    input: Schemas_ListJourneysRequest,
    output: Schemas_JourneysResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_TagsModel1,
    errors: [],
  }) as const;

const listTemplateVersionsOperation = () =>
  ({
    name: "ListTemplateVersions",
    method: "GET",
    path: "/v1/templates/:TemplateName/:TemplateType/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTemplateVersionsRequest.mapFields(
        FxStruct_pick(["TemplateName", "TemplateType"]),
      ),
      query: Schemas_ListTemplateVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          PageSize: "page-size",
        }),
      ),
    },
    input: Schemas_ListTemplateVersionsRequest,
    output: Schemas_TemplateVersionsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const listTemplatesOperation = () =>
  ({
    name: "ListTemplates",
    method: "GET",
    path: "/v1/templates",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTemplatesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "Prefix", "TemplateType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          PageSize: "page-size",
          Prefix: "prefix",
          TemplateType: "template-type",
        }),
      ),
    },
    input: Schemas_ListTemplatesRequest,
    output: Schemas_TemplatesResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const phoneNumberValidateOperation = () =>
  ({
    name: "PhoneNumberValidate",
    method: "POST",
    path: "/v1/phone/number/validate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PhoneNumberValidateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_PhoneNumberValidateRequest.fields.NumberValidateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.NumberValidateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_PhoneNumberValidateRequest,
    output: Schemas_NumberValidateResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const putEventStreamOperation = () =>
  ({
    name: "PutEventStream",
    method: "POST",
    path: "/v1/apps/:ApplicationId/eventstream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutEventStreamRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_PutEventStreamRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_PutEventStreamRequest.fields.WriteEventStream,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.WriteEventStream),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_PutEventStreamRequest,
    output: Schemas_EventStream,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const putEventsOperation = () =>
  ({
    name: "PutEvents",
    method: "POST",
    path: "/v1/apps/:ApplicationId/events",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PutEventsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_PutEventsRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_PutEventsRequest.fields.EventsRequest),
          {
            encode: FxSchemaGetter_transform((value) => value.EventsRequest),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_PutEventsRequest,
    output: Schemas_EventsResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const removeAttributesOperation = () =>
  ({
    name: "RemoveAttributes",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/attributes/:AttributeType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveAttributesRequest.mapFields(
        FxStruct_pick(["AttributeType", "ApplicationId"]),
      ),
      payload: Schemas_RemoveAttributesRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_RemoveAttributesRequest.fields.UpdateAttributesRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.UpdateAttributesRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_RemoveAttributesRequest,
    output: Schemas_AttributesResource,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const sendMessagesOperation = () =>
  ({
    name: "SendMessages",
    method: "POST",
    path: "/v1/apps/:ApplicationId/messages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendMessagesRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_SendMessagesRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_SendMessagesRequest.fields.MessageRequest),
          {
            encode: FxSchemaGetter_transform((value) => value.MessageRequest),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SendMessagesRequest,
    output: Schemas_MessageResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const sendOTPMessageOperation = () =>
  ({
    name: "SendOTPMessage",
    method: "POST",
    path: "/v1/apps/:ApplicationId/otp",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendOTPMessageRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_SendOTPMessageRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_SendOTPMessageRequest.fields
              .SendOTPMessageRequestParameters,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.SendOTPMessageRequestParameters,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SendOTPMessageRequest,
    output: Schemas_MessageResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const sendUsersMessagesOperation = () =>
  ({
    name: "SendUsersMessages",
    method: "POST",
    path: "/v1/apps/:ApplicationId/users-messages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendUsersMessagesRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_SendUsersMessagesRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_SendUsersMessagesRequest.fields.SendUsersMessageRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.SendUsersMessageRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SendUsersMessagesRequest,
    output: Schemas_SendUsersMessageResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_TagResourceRequest.fields.TagsModel),
          {
            encode: FxSchemaGetter_transform((value) => value.TagsModel),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const updateAdmChannelOperation = () =>
  ({
    name: "UpdateAdmChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/adm",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAdmChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateAdmChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateAdmChannelRequest.fields.ADMChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.ADMChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateAdmChannelRequest,
    output: Schemas_ADMChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateApnsChannelOperation = () =>
  ({
    name: "UpdateApnsChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/apns",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApnsChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApnsChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateApnsChannelRequest.fields.APNSChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.APNSChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateApnsChannelRequest,
    output: Schemas_APNSChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateApnsSandboxChannelOperation = () =>
  ({
    name: "UpdateApnsSandboxChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/apns_sandbox",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApnsSandboxChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApnsSandboxChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateApnsSandboxChannelRequest.fields
              .APNSSandboxChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.APNSSandboxChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateApnsSandboxChannelRequest,
    output: Schemas_APNSSandboxChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateApnsVoipChannelOperation = () =>
  ({
    name: "UpdateApnsVoipChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/apns_voip",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApnsVoipChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApnsVoipChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateApnsVoipChannelRequest.fields.APNSVoipChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.APNSVoipChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateApnsVoipChannelRequest,
    output: Schemas_APNSVoipChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateApnsVoipSandboxChannelOperation = () =>
  ({
    name: "UpdateApnsVoipSandboxChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/apns_voip_sandbox",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApnsVoipSandboxChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApnsVoipSandboxChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateApnsVoipSandboxChannelRequest.fields
              .APNSVoipSandboxChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.APNSVoipSandboxChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateApnsVoipSandboxChannelRequest,
    output: Schemas_APNSVoipSandboxChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateApplicationSettingsOperation = () =>
  ({
    name: "UpdateApplicationSettings",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationSettingsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApplicationSettingsRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateApplicationSettingsRequest.fields
              .WriteApplicationSettingsRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteApplicationSettingsRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateApplicationSettingsRequest,
    output: Schemas_ApplicationSettingsResource,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateBaiduChannelOperation = () =>
  ({
    name: "UpdateBaiduChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/baidu",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBaiduChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateBaiduChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateBaiduChannelRequest.fields.BaiduChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.BaiduChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateBaiduChannelRequest,
    output: Schemas_BaiduChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateCampaignOperation = () =>
  ({
    name: "UpdateCampaign",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/campaigns/:CampaignId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCampaignRequest.mapFields(
        FxStruct_pick(["CampaignId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateCampaignRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateCampaignRequest.fields.WriteCampaignRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteCampaignRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateCampaignRequest,
    output: Schemas_CampaignResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateEmailChannelOperation = () =>
  ({
    name: "UpdateEmailChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/email",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEmailChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateEmailChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateEmailChannelRequest.fields.EmailChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.EmailChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateEmailChannelRequest,
    output: Schemas_EmailChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateEmailTemplateOperation = () =>
  ({
    name: "UpdateEmailTemplate",
    method: "PUT",
    path: "/v1/templates/:TemplateName/email",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_UpdateEmailTemplateRequest.mapFields(
        FxStruct_pick(["Version", "CreateNewVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
          CreateNewVersion: "create-new-version",
        }),
      ),
      payload: Schemas_UpdateEmailTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateEmailTemplateRequest.fields.EmailTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.EmailTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateEmailTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateEndpointOperation = () =>
  ({
    name: "UpdateEndpoint",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/endpoints/:EndpointId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateEndpointRequest.mapFields(
        FxStruct_pick(["EndpointId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateEndpointRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateEndpointRequest.fields.EndpointRequest,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.EndpointRequest),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateEndpointRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateEndpointsBatchOperation = () =>
  ({
    name: "UpdateEndpointsBatch",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/endpoints",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateEndpointsBatchRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateEndpointsBatchRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateEndpointsBatchRequest.fields.EndpointBatchRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.EndpointBatchRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateEndpointsBatchRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateGcmChannelOperation = () =>
  ({
    name: "UpdateGcmChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/gcm",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGcmChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateGcmChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateGcmChannelRequest.fields.GCMChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.GCMChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateGcmChannelRequest,
    output: Schemas_GCMChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateInAppTemplateOperation = () =>
  ({
    name: "UpdateInAppTemplate",
    method: "PUT",
    path: "/v1/templates/:TemplateName/inapp",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateInAppTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_UpdateInAppTemplateRequest.mapFields(
        FxStruct_pick(["Version", "CreateNewVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
          CreateNewVersion: "create-new-version",
        }),
      ),
      payload: Schemas_UpdateInAppTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateInAppTemplateRequest.fields.InAppTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.InAppTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateInAppTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateJourneyOperation = () =>
  ({
    name: "UpdateJourney",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateJourneyRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateJourneyRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateJourneyRequest.fields.WriteJourneyRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteJourneyRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateJourneyRequest,
    output: Schemas_JourneyResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorConflictException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateJourneyStateOperation = () =>
  ({
    name: "UpdateJourneyState",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/journeys/:JourneyId/state",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateJourneyStateRequest.mapFields(
        FxStruct_pick(["JourneyId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateJourneyStateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateJourneyStateRequest.fields.JourneyStateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.JourneyStateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateJourneyStateRequest,
    output: Schemas_JourneyResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updatePushTemplateOperation = () =>
  ({
    name: "UpdatePushTemplate",
    method: "PUT",
    path: "/v1/templates/:TemplateName/push",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdatePushTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_UpdatePushTemplateRequest.mapFields(
        FxStruct_pick(["Version", "CreateNewVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
          CreateNewVersion: "create-new-version",
        }),
      ),
      payload: Schemas_UpdatePushTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdatePushTemplateRequest.fields
              .PushNotificationTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.PushNotificationTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdatePushTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateRecommenderConfigurationOperation = () =>
  ({
    name: "UpdateRecommenderConfiguration",
    method: "PUT",
    path: "/v1/recommenders/:RecommenderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecommenderConfigurationRequest.mapFields(
        FxStruct_pick(["RecommenderId"]),
      ),
      payload: Schemas_UpdateRecommenderConfigurationRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateRecommenderConfigurationRequest.fields
              .UpdateRecommenderConfiguration,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.UpdateRecommenderConfiguration,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateRecommenderConfigurationRequest,
    output: Schemas_RecommenderConfigurationResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateSegmentOperation = () =>
  ({
    name: "UpdateSegment",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/segments/:SegmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSegmentRequest.mapFields(
        FxStruct_pick(["SegmentId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateSegmentRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateSegmentRequest.fields.WriteSegmentRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.WriteSegmentRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateSegmentRequest,
    output: Schemas_SegmentResponse1,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateSmsChannelOperation = () =>
  ({
    name: "UpdateSmsChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/sms",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSmsChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateSmsChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateSmsChannelRequest.fields.SMSChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.SMSChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateSmsChannelRequest,
    output: Schemas_SMSChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateSmsTemplateOperation = () =>
  ({
    name: "UpdateSmsTemplate",
    method: "PUT",
    path: "/v1/templates/:TemplateName/sms",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateSmsTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_UpdateSmsTemplateRequest.mapFields(
        FxStruct_pick(["Version", "CreateNewVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
          CreateNewVersion: "create-new-version",
        }),
      ),
      payload: Schemas_UpdateSmsTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateSmsTemplateRequest.fields.SMSTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.SMSTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateSmsTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateTemplateActiveVersionOperation = () =>
  ({
    name: "UpdateTemplateActiveVersion",
    method: "PUT",
    path: "/v1/templates/:TemplateName/:TemplateType/active-version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTemplateActiveVersionRequest.mapFields(
        FxStruct_pick(["TemplateName", "TemplateType"]),
      ),
      payload: Schemas_UpdateTemplateActiveVersionRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateTemplateActiveVersionRequest.fields
              .TemplateActiveVersionRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.TemplateActiveVersionRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateTemplateActiveVersionRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateVoiceChannelOperation = () =>
  ({
    name: "UpdateVoiceChannel",
    method: "PUT",
    path: "/v1/apps/:ApplicationId/channels/voice",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVoiceChannelRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateVoiceChannelRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateVoiceChannelRequest.fields.VoiceChannelRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.VoiceChannelRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateVoiceChannelRequest,
    output: Schemas_VoiceChannelResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const updateVoiceTemplateOperation = () =>
  ({
    name: "UpdateVoiceTemplate",
    method: "PUT",
    path: "/v1/templates/:TemplateName/voice",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateVoiceTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      query: Schemas_UpdateVoiceTemplateRequest.mapFields(
        FxStruct_pick(["Version", "CreateNewVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          Version: "version",
          CreateNewVersion: "create-new-version",
        }),
      ),
      payload: Schemas_UpdateVoiceTemplateRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateVoiceTemplateRequest.fields.VoiceTemplateRequest,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.VoiceTemplateRequest,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateVoiceTemplateRequest,
    output: Schemas_MessageBody,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

const verifyOTPMessageOperation = () =>
  ({
    name: "VerifyOTPMessage",
    method: "POST",
    path: "/v1/apps/:ApplicationId/verify-otp",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_VerifyOTPMessageRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_VerifyOTPMessageRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_VerifyOTPMessageRequest.fields
              .VerifyOTPMessageRequestParameters,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.VerifyOTPMessageRequestParameters,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_VerifyOTPMessageRequest,
    output: Schemas_VerificationResponse,
    errors: [
      pinpointErrorBadRequestException,
      pinpointErrorForbiddenException,
      pinpointErrorInternalServerErrorException,
      pinpointErrorMethodNotAllowedException,
      pinpointErrorNotFoundException,
      pinpointErrorPayloadTooLargeException,
      pinpointErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates an application. */
export const makeCreateApp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createAppOperation()),
  );

/** Creates a new campaign for an application or updates the settings of an existing campaign for an application. */
export const makeCreateCampaign = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createCampaignOperation()),
  );

/** Creates a message template for messages that are sent through the email channel. */
export const makeCreateEmailTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createEmailTemplateOperation()),
  );

/** Creates an export job for an application. */
export const makeCreateExportJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createExportJobOperation()),
  );

/** Creates an import job for an application. */
export const makeCreateImportJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createImportJobOperation()),
  );

/** Creates a new message template for messages using the in-app message channel. */
export const makeCreateInAppTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createInAppTemplateOperation()),
  );

/** Creates a journey for an application. */
export const makeCreateJourney = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createJourneyOperation()),
  );

/** Creates a message template for messages that are sent through a push notification channel. */
export const makeCreatePushTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createPushTemplateOperation()),
  );

/** Creates an Amazon Pinpoint configuration for a recommender model. */
export const makeCreateRecommenderConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(
      createRecommenderConfigurationOperation(),
    ),
  );

/** Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application. */
export const makeCreateSegment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createSegmentOperation()),
  );

/** Creates a message template for messages that are sent through the SMS channel. */
export const makeCreateSmsTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createSmsTemplateOperation()),
  );

/** Creates a message template for messages that are sent through the voice channel. */
export const makeCreateVoiceTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(createVoiceTemplateOperation()),
  );

/** Disables the ADM channel for an application and deletes any existing settings for the channel. */
export const makeDeleteAdmChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteAdmChannelOperation()),
  );

/** Disables the APNs channel for an application and deletes any existing settings for the channel. */
export const makeDeleteApnsChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteApnsChannelOperation()),
  );

/** Disables the APNs sandbox channel for an application and deletes any existing settings for the channel. */
export const makeDeleteApnsSandboxChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteApnsSandboxChannelOperation()),
  );

/** Disables the APNs VoIP channel for an application and deletes any existing settings for the channel. */
export const makeDeleteApnsVoipChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteApnsVoipChannelOperation()),
  );

/** Disables the APNs VoIP sandbox channel for an application and deletes any existing settings for the channel. */
export const makeDeleteApnsVoipSandboxChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteApnsVoipSandboxChannelOperation()),
  );

/** Deletes an application. */
export const makeDeleteApp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteAppOperation()),
  );

/** Disables the Baidu channel for an application and deletes any existing settings for the channel. */
export const makeDeleteBaiduChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteBaiduChannelOperation()),
  );

/** Deletes a campaign from an application. */
export const makeDeleteCampaign = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteCampaignOperation()),
  );

/** Disables the email channel for an application and deletes any existing settings for the channel. */
export const makeDeleteEmailChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteEmailChannelOperation()),
  );

/** Deletes a message template for messages that were sent through the email channel. */
export const makeDeleteEmailTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteEmailTemplateOperation()),
  );

/** Deletes an endpoint from an application. */
export const makeDeleteEndpoint = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteEndpointOperation()),
  );

/** Deletes the event stream for an application. */
export const makeDeleteEventStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteEventStreamOperation()),
  );

/** Disables the GCM channel for an application and deletes any existing settings for the channel. */
export const makeDeleteGcmChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteGcmChannelOperation()),
  );

/** Deletes a message template for messages sent using the in-app message channel. */
export const makeDeleteInAppTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteInAppTemplateOperation()),
  );

/** Deletes a journey from an application. */
export const makeDeleteJourney = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteJourneyOperation()),
  );

/** Deletes a message template for messages that were sent through a push notification channel. */
export const makeDeletePushTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deletePushTemplateOperation()),
  );

/** Deletes an Amazon Pinpoint configuration for a recommender model. */
export const makeDeleteRecommenderConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(
      deleteRecommenderConfigurationOperation(),
    ),
  );

/** Deletes a segment from an application. */
export const makeDeleteSegment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteSegmentOperation()),
  );

/** Disables the SMS channel for an application and deletes any existing settings for the channel. */
export const makeDeleteSmsChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteSmsChannelOperation()),
  );

/** Deletes a message template for messages that were sent through the SMS channel. */
export const makeDeleteSmsTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteSmsTemplateOperation()),
  );

/** Deletes all the endpoints that are associated with a specific user ID. */
export const makeDeleteUserEndpoints = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteUserEndpointsOperation()),
  );

/** Disables the voice channel for an application and deletes any existing settings for the channel. */
export const makeDeleteVoiceChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteVoiceChannelOperation()),
  );

/** Deletes a message template for messages that were sent through the voice channel. */
export const makeDeleteVoiceTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(deleteVoiceTemplateOperation()),
  );

/** Retrieves information about the status and settings of the ADM channel for an application. */
export const makeGetAdmChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getAdmChannelOperation()),
  );

/** Retrieves information about the status and settings of the APNs channel for an application. */
export const makeGetApnsChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getApnsChannelOperation()),
  );

/** Retrieves information about the status and settings of the APNs sandbox channel for an application. */
export const makeGetApnsSandboxChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getApnsSandboxChannelOperation()),
  );

/** Retrieves information about the status and settings of the APNs VoIP channel for an application. */
export const makeGetApnsVoipChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getApnsVoipChannelOperation()),
  );

/** Retrieves information about the status and settings of the APNs VoIP sandbox channel for an application. */
export const makeGetApnsVoipSandboxChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getApnsVoipSandboxChannelOperation()),
  );

/** Retrieves information about an application. */
export const makeGetApp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getAppOperation()),
  );

/** Retrieves (queries) pre-aggregated data for a standard metric that applies to an application. */
export const makeGetApplicationDateRangeKpi = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getApplicationDateRangeKpiOperation()),
  );

/** Retrieves information about the settings for an application. */
export const makeGetApplicationSettings = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getApplicationSettingsOperation()),
  );

/** Retrieves information about all the applications that are associated with your Amazon Pinpoint account. */
export const makeGetApps = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getAppsOperation()),
  );

/** Retrieves information about the status and settings of the Baidu channel for an application. */
export const makeGetBaiduChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getBaiduChannelOperation()),
  );

/** Retrieves information about the status, configuration, and other settings for a campaign. */
export const makeGetCampaign = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getCampaignOperation()),
  );

/** Retrieves information about all the activities for a campaign. */
export const makeGetCampaignActivities = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getCampaignActivitiesOperation()),
  );

/** Retrieves (queries) pre-aggregated data for a standard metric that applies to a campaign. */
export const makeGetCampaignDateRangeKpi = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getCampaignDateRangeKpiOperation()),
  );

/** Retrieves information about the status, configuration, and other settings for a specific version of a campaign. */
export const makeGetCampaignVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getCampaignVersionOperation()),
  );

/** Retrieves information about the status, configuration, and other settings for all versions of a campaign. */
export const makeGetCampaignVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getCampaignVersionsOperation()),
  );

/** Retrieves information about the status, configuration, and other settings for all the campaigns that are associated with an application. */
export const makeGetCampaigns = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getCampaignsOperation()),
  );

/** Retrieves information about the history and status of each channel for an application. */
export const makeGetChannels = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getChannelsOperation()),
  );

/** Retrieves information about the status and settings of the email channel for an application. */
export const makeGetEmailChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getEmailChannelOperation()),
  );

/** Retrieves the content and settings of a message template for messages that are sent through the email channel. */
export const makeGetEmailTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getEmailTemplateOperation()),
  );

/** Retrieves information about the settings and attributes of a specific endpoint for an application. */
export const makeGetEndpoint = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getEndpointOperation()),
  );

/** Retrieves information about the event stream settings for an application. */
export const makeGetEventStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getEventStreamOperation()),
  );

/** Retrieves information about the status and settings of a specific export job for an application. */
export const makeGetExportJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getExportJobOperation()),
  );

/** Retrieves information about the status and settings of all the export jobs for an application. */
export const makeGetExportJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getExportJobsOperation()),
  );

/** Retrieves information about the status and settings of the GCM channel for an application. */
export const makeGetGcmChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getGcmChannelOperation()),
  );

/** Retrieves information about the status and settings of a specific import job for an application. */
export const makeGetImportJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getImportJobOperation()),
  );

/** Retrieves information about the status and settings of all the import jobs for an application. */
export const makeGetImportJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getImportJobsOperation()),
  );

/** Retrieves the in-app messages targeted for the provided endpoint ID. */
export const makeGetInAppMessages = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getInAppMessagesOperation()),
  );

/** Retrieves the content and settings of a message template for messages sent through the in-app channel. */
export const makeGetInAppTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getInAppTemplateOperation()),
  );

/** Retrieves information about the status, configuration, and other settings for a journey. */
export const makeGetJourney = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getJourneyOperation()),
  );

/** Retrieves (queries) pre-aggregated data for a standard engagement metric that applies to a journey. */
export const makeGetJourneyDateRangeKpi = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getJourneyDateRangeKpiOperation()),
  );

/** Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey activity. */
export const makeGetJourneyExecutionActivityMetrics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(
      getJourneyExecutionActivityMetricsOperation(),
    ),
  );

/** Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey. */
export const makeGetJourneyExecutionMetrics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getJourneyExecutionMetricsOperation()),
  );

/** Retrieves (queries) pre-aggregated data for a standard run execution metric that applies to a journey activity. */
export const makeGetJourneyRunExecutionActivityMetrics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(
      getJourneyRunExecutionActivityMetricsOperation(),
    ),
  );

/** Retrieves (queries) pre-aggregated data for a standard run execution metric that applies to a journey. */
export const makeGetJourneyRunExecutionMetrics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(
      getJourneyRunExecutionMetricsOperation(),
    ),
  );

/** Provides information about the runs of a journey. */
export const makeGetJourneyRuns = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getJourneyRunsOperation()),
  );

/** Retrieves the content and settings of a message template for messages that are sent through a push notification channel. */
export const makeGetPushTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getPushTemplateOperation()),
  );

/** Retrieves information about an Amazon Pinpoint configuration for a recommender model. */
export const makeGetRecommenderConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getRecommenderConfigurationOperation()),
  );

/** Retrieves information about all the recommender model configurations that are associated with your Amazon Pinpoint account. */
export const makeGetRecommenderConfigurations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getRecommenderConfigurationsOperation()),
  );

/** Retrieves information about the configuration, dimension, and other settings for a specific segment that's associated with an application. */
export const makeGetSegment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSegmentOperation()),
  );

/** Retrieves information about the status and settings of the export jobs for a segment. */
export const makeGetSegmentExportJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSegmentExportJobsOperation()),
  );

/** Retrieves information about the status and settings of the import jobs for a segment. */
export const makeGetSegmentImportJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSegmentImportJobsOperation()),
  );

/** Retrieves information about the configuration, dimension, and other settings for a specific version of a segment that's associated with an application. */
export const makeGetSegmentVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSegmentVersionOperation()),
  );

/** Retrieves information about the configuration, dimension, and other settings for all the versions of a specific segment that's associated with an application. */
export const makeGetSegmentVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSegmentVersionsOperation()),
  );

/** Retrieves information about the configuration, dimension, and other settings for all the segments that are associated with an application. */
export const makeGetSegments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSegmentsOperation()),
  );

/** Retrieves information about the status and settings of the SMS channel for an application. */
export const makeGetSmsChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSmsChannelOperation()),
  );

/** Retrieves the content and settings of a message template for messages that are sent through the SMS channel. */
export const makeGetSmsTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getSmsTemplateOperation()),
  );

/** Retrieves information about all the endpoints that are associated with a specific user ID. */
export const makeGetUserEndpoints = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getUserEndpointsOperation()),
  );

/** Retrieves information about the status and settings of the voice channel for an application. */
export const makeGetVoiceChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getVoiceChannelOperation()),
  );

/** Retrieves the content and settings of a message template for messages that are sent through the voice channel. */
export const makeGetVoiceTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(getVoiceTemplateOperation()),
  );

/** Retrieves information about the status, configuration, and other settings for all the journeys that are associated with an application. */
export const makeListJourneys = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(listJourneysOperation()),
  );

/** Retrieves all the tags (keys and values) that are associated with an application, campaign, message template, or segment. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(listTagsForResourceOperation()),
  );

/** Retrieves information about all the versions of a specific message template. */
export const makeListTemplateVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(listTemplateVersionsOperation()),
  );

/** Retrieves information about all the message templates that are associated with your Amazon Pinpoint account. */
export const makeListTemplates = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(listTemplatesOperation()),
  );

/** Retrieves information about a phone number. */
export const makePhoneNumberValidate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(phoneNumberValidateOperation()),
  );

/** Creates a new event stream for an application or updates the settings of an existing event stream for an application. */
export const makePutEventStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(putEventStreamOperation()),
  );

/** Creates a new event to record for endpoints, or creates or updates endpoint data that existing events are associated with. */
export const makePutEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(putEventsOperation()),
  );

/** Removes one or more custom attributes, of the same attribute type, from the application. Existing endpoints still have the attributes but Amazon Pinpoint will stop capturing new or changed values for these attributes. */
export const makeRemoveAttributes = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(removeAttributesOperation()),
  );

/** Creates and sends a direct message. */
export const makeSendMessages = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(sendMessagesOperation()),
  );

/** Send an OTP message */
export const makeSendOTPMessage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(sendOTPMessageOperation()),
  );

/** Creates and sends a message to a list of users. */
export const makeSendUsersMessages = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(sendUsersMessagesOperation()),
  );

/** Adds one or more tags (keys and values) to an application, campaign, message template, or segment. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(tagResourceOperation()),
  );

/** Removes one or more tags (keys and values) from an application, campaign, message template, or segment. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(untagResourceOperation()),
  );

/** Enables the ADM channel for an application or updates the status and settings of the ADM channel for an application. */
export const makeUpdateAdmChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateAdmChannelOperation()),
  );

/** Enables the APNs channel for an application or updates the status and settings of the APNs channel for an application. */
export const makeUpdateApnsChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateApnsChannelOperation()),
  );

/** Enables the APNs sandbox channel for an application or updates the status and settings of the APNs sandbox channel for an application. */
export const makeUpdateApnsSandboxChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateApnsSandboxChannelOperation()),
  );

/** Enables the APNs VoIP channel for an application or updates the status and settings of the APNs VoIP channel for an application. */
export const makeUpdateApnsVoipChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateApnsVoipChannelOperation()),
  );

/** Enables the APNs VoIP sandbox channel for an application or updates the status and settings of the APNs VoIP sandbox channel for an application. */
export const makeUpdateApnsVoipSandboxChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateApnsVoipSandboxChannelOperation()),
  );

/** Updates the settings for an application. */
export const makeUpdateApplicationSettings = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateApplicationSettingsOperation()),
  );

/** Enables the Baidu channel for an application or updates the status and settings of the Baidu channel for an application. */
export const makeUpdateBaiduChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateBaiduChannelOperation()),
  );

/** Updates the configuration and other settings for a campaign. */
export const makeUpdateCampaign = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateCampaignOperation()),
  );

/** Enables the email channel for an application or updates the status and settings of the email channel for an application. */
export const makeUpdateEmailChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateEmailChannelOperation()),
  );

/** Updates an existing message template for messages that are sent through the email channel. */
export const makeUpdateEmailTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateEmailTemplateOperation()),
  );

/** Creates a new endpoint for an application or updates the settings and attributes of an existing endpoint for an application. You can also use this operation to define custom attributes for an endpoint. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values. */
export const makeUpdateEndpoint = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateEndpointOperation()),
  );

/** Creates a new batch of endpoints for an application or updates the settings and attributes of a batch of existing endpoints for an application. You can also use this operation to define custom attributes for a batch of endpoints. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values. */
export const makeUpdateEndpointsBatch = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateEndpointsBatchOperation()),
  );

/** Enables the GCM channel for an application or updates the status and settings of the GCM channel for an application. */
export const makeUpdateGcmChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateGcmChannelOperation()),
  );

/** Updates an existing message template for messages sent through the in-app message channel. */
export const makeUpdateInAppTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateInAppTemplateOperation()),
  );

/** Updates the configuration and other settings for a journey. */
export const makeUpdateJourney = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateJourneyOperation()),
  );

/** Cancels (stops) an active journey. */
export const makeUpdateJourneyState = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateJourneyStateOperation()),
  );

/** Updates an existing message template for messages that are sent through a push notification channel. */
export const makeUpdatePushTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updatePushTemplateOperation()),
  );

/** Updates an Amazon Pinpoint configuration for a recommender model. */
export const makeUpdateRecommenderConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(
      updateRecommenderConfigurationOperation(),
    ),
  );

/** Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application. */
export const makeUpdateSegment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateSegmentOperation()),
  );

/** Enables the SMS channel for an application or updates the status and settings of the SMS channel for an application. */
export const makeUpdateSmsChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateSmsChannelOperation()),
  );

/** Updates an existing message template for messages that are sent through the SMS channel. */
export const makeUpdateSmsTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateSmsTemplateOperation()),
  );

/** Changes the status of a specific version of a message template to active. */
export const makeUpdateTemplateActiveVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateTemplateActiveVersionOperation()),
  );

/** Enables the voice channel for an application or updates the status and settings of the voice channel for an application. */
export const makeUpdateVoiceChannel = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateVoiceChannelOperation()),
  );

/** Updates an existing message template for messages that are sent through the voice channel. */
export const makeUpdateVoiceTemplate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(updateVoiceTemplateOperation()),
  );

/** Verify an OTP */
export const makeVerifyOTPMessage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointService)(verifyOTPMessageOperation()),
  );

/** The makePinpointClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePinpointClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pinpointService);
    return {
      /** Creates an application. */
      createApp: bindOperation(createAppOperation()),
      /** Creates a new campaign for an application or updates the settings of an existing campaign for an application. */
      createCampaign: bindOperation(createCampaignOperation()),
      /** Creates a message template for messages that are sent through the email channel. */
      createEmailTemplate: bindOperation(createEmailTemplateOperation()),
      /** Creates an export job for an application. */
      createExportJob: bindOperation(createExportJobOperation()),
      /** Creates an import job for an application. */
      createImportJob: bindOperation(createImportJobOperation()),
      /** Creates a new message template for messages using the in-app message channel. */
      createInAppTemplate: bindOperation(createInAppTemplateOperation()),
      /** Creates a journey for an application. */
      createJourney: bindOperation(createJourneyOperation()),
      /** Creates a message template for messages that are sent through a push notification channel. */
      createPushTemplate: bindOperation(createPushTemplateOperation()),
      /** Creates an Amazon Pinpoint configuration for a recommender model. */
      createRecommenderConfiguration: bindOperation(
        createRecommenderConfigurationOperation(),
      ),
      /** Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application. */
      createSegment: bindOperation(createSegmentOperation()),
      /** Creates a message template for messages that are sent through the SMS channel. */
      createSmsTemplate: bindOperation(createSmsTemplateOperation()),
      /** Creates a message template for messages that are sent through the voice channel. */
      createVoiceTemplate: bindOperation(createVoiceTemplateOperation()),
      /** Disables the ADM channel for an application and deletes any existing settings for the channel. */
      deleteAdmChannel: bindOperation(deleteAdmChannelOperation()),
      /** Disables the APNs channel for an application and deletes any existing settings for the channel. */
      deleteApnsChannel: bindOperation(deleteApnsChannelOperation()),
      /** Disables the APNs sandbox channel for an application and deletes any existing settings for the channel. */
      deleteApnsSandboxChannel: bindOperation(
        deleteApnsSandboxChannelOperation(),
      ),
      /** Disables the APNs VoIP channel for an application and deletes any existing settings for the channel. */
      deleteApnsVoipChannel: bindOperation(deleteApnsVoipChannelOperation()),
      /** Disables the APNs VoIP sandbox channel for an application and deletes any existing settings for the channel. */
      deleteApnsVoipSandboxChannel: bindOperation(
        deleteApnsVoipSandboxChannelOperation(),
      ),
      /** Deletes an application. */
      deleteApp: bindOperation(deleteAppOperation()),
      /** Disables the Baidu channel for an application and deletes any existing settings for the channel. */
      deleteBaiduChannel: bindOperation(deleteBaiduChannelOperation()),
      /** Deletes a campaign from an application. */
      deleteCampaign: bindOperation(deleteCampaignOperation()),
      /** Disables the email channel for an application and deletes any existing settings for the channel. */
      deleteEmailChannel: bindOperation(deleteEmailChannelOperation()),
      /** Deletes a message template for messages that were sent through the email channel. */
      deleteEmailTemplate: bindOperation(deleteEmailTemplateOperation()),
      /** Deletes an endpoint from an application. */
      deleteEndpoint: bindOperation(deleteEndpointOperation()),
      /** Deletes the event stream for an application. */
      deleteEventStream: bindOperation(deleteEventStreamOperation()),
      /** Disables the GCM channel for an application and deletes any existing settings for the channel. */
      deleteGcmChannel: bindOperation(deleteGcmChannelOperation()),
      /** Deletes a message template for messages sent using the in-app message channel. */
      deleteInAppTemplate: bindOperation(deleteInAppTemplateOperation()),
      /** Deletes a journey from an application. */
      deleteJourney: bindOperation(deleteJourneyOperation()),
      /** Deletes a message template for messages that were sent through a push notification channel. */
      deletePushTemplate: bindOperation(deletePushTemplateOperation()),
      /** Deletes an Amazon Pinpoint configuration for a recommender model. */
      deleteRecommenderConfiguration: bindOperation(
        deleteRecommenderConfigurationOperation(),
      ),
      /** Deletes a segment from an application. */
      deleteSegment: bindOperation(deleteSegmentOperation()),
      /** Disables the SMS channel for an application and deletes any existing settings for the channel. */
      deleteSmsChannel: bindOperation(deleteSmsChannelOperation()),
      /** Deletes a message template for messages that were sent through the SMS channel. */
      deleteSmsTemplate: bindOperation(deleteSmsTemplateOperation()),
      /** Deletes all the endpoints that are associated with a specific user ID. */
      deleteUserEndpoints: bindOperation(deleteUserEndpointsOperation()),
      /** Disables the voice channel for an application and deletes any existing settings for the channel. */
      deleteVoiceChannel: bindOperation(deleteVoiceChannelOperation()),
      /** Deletes a message template for messages that were sent through the voice channel. */
      deleteVoiceTemplate: bindOperation(deleteVoiceTemplateOperation()),
      /** Retrieves information about the status and settings of the ADM channel for an application. */
      getAdmChannel: bindOperation(getAdmChannelOperation()),
      /** Retrieves information about the status and settings of the APNs channel for an application. */
      getApnsChannel: bindOperation(getApnsChannelOperation()),
      /** Retrieves information about the status and settings of the APNs sandbox channel for an application. */
      getApnsSandboxChannel: bindOperation(getApnsSandboxChannelOperation()),
      /** Retrieves information about the status and settings of the APNs VoIP channel for an application. */
      getApnsVoipChannel: bindOperation(getApnsVoipChannelOperation()),
      /** Retrieves information about the status and settings of the APNs VoIP sandbox channel for an application. */
      getApnsVoipSandboxChannel: bindOperation(
        getApnsVoipSandboxChannelOperation(),
      ),
      /** Retrieves information about an application. */
      getApp: bindOperation(getAppOperation()),
      /** Retrieves (queries) pre-aggregated data for a standard metric that applies to an application. */
      getApplicationDateRangeKpi: bindOperation(
        getApplicationDateRangeKpiOperation(),
      ),
      /** Retrieves information about the settings for an application. */
      getApplicationSettings: bindOperation(getApplicationSettingsOperation()),
      /** Retrieves information about all the applications that are associated with your Amazon Pinpoint account. */
      getApps: bindOperation(getAppsOperation()),
      /** Retrieves information about the status and settings of the Baidu channel for an application. */
      getBaiduChannel: bindOperation(getBaiduChannelOperation()),
      /** Retrieves information about the status, configuration, and other settings for a campaign. */
      getCampaign: bindOperation(getCampaignOperation()),
      /** Retrieves information about all the activities for a campaign. */
      getCampaignActivities: bindOperation(getCampaignActivitiesOperation()),
      /** Retrieves (queries) pre-aggregated data for a standard metric that applies to a campaign. */
      getCampaignDateRangeKpi: bindOperation(
        getCampaignDateRangeKpiOperation(),
      ),
      /** Retrieves information about the status, configuration, and other settings for a specific version of a campaign. */
      getCampaignVersion: bindOperation(getCampaignVersionOperation()),
      /** Retrieves information about the status, configuration, and other settings for all versions of a campaign. */
      getCampaignVersions: bindOperation(getCampaignVersionsOperation()),
      /** Retrieves information about the status, configuration, and other settings for all the campaigns that are associated with an application. */
      getCampaigns: bindOperation(getCampaignsOperation()),
      /** Retrieves information about the history and status of each channel for an application. */
      getChannels: bindOperation(getChannelsOperation()),
      /** Retrieves information about the status and settings of the email channel for an application. */
      getEmailChannel: bindOperation(getEmailChannelOperation()),
      /** Retrieves the content and settings of a message template for messages that are sent through the email channel. */
      getEmailTemplate: bindOperation(getEmailTemplateOperation()),
      /** Retrieves information about the settings and attributes of a specific endpoint for an application. */
      getEndpoint: bindOperation(getEndpointOperation()),
      /** Retrieves information about the event stream settings for an application. */
      getEventStream: bindOperation(getEventStreamOperation()),
      /** Retrieves information about the status and settings of a specific export job for an application. */
      getExportJob: bindOperation(getExportJobOperation()),
      /** Retrieves information about the status and settings of all the export jobs for an application. */
      getExportJobs: bindOperation(getExportJobsOperation()),
      /** Retrieves information about the status and settings of the GCM channel for an application. */
      getGcmChannel: bindOperation(getGcmChannelOperation()),
      /** Retrieves information about the status and settings of a specific import job for an application. */
      getImportJob: bindOperation(getImportJobOperation()),
      /** Retrieves information about the status and settings of all the import jobs for an application. */
      getImportJobs: bindOperation(getImportJobsOperation()),
      /** Retrieves the in-app messages targeted for the provided endpoint ID. */
      getInAppMessages: bindOperation(getInAppMessagesOperation()),
      /** Retrieves the content and settings of a message template for messages sent through the in-app channel. */
      getInAppTemplate: bindOperation(getInAppTemplateOperation()),
      /** Retrieves information about the status, configuration, and other settings for a journey. */
      getJourney: bindOperation(getJourneyOperation()),
      /** Retrieves (queries) pre-aggregated data for a standard engagement metric that applies to a journey. */
      getJourneyDateRangeKpi: bindOperation(getJourneyDateRangeKpiOperation()),
      /** Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey activity. */
      getJourneyExecutionActivityMetrics: bindOperation(
        getJourneyExecutionActivityMetricsOperation(),
      ),
      /** Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey. */
      getJourneyExecutionMetrics: bindOperation(
        getJourneyExecutionMetricsOperation(),
      ),
      /** Retrieves (queries) pre-aggregated data for a standard run execution metric that applies to a journey activity. */
      getJourneyRunExecutionActivityMetrics: bindOperation(
        getJourneyRunExecutionActivityMetricsOperation(),
      ),
      /** Retrieves (queries) pre-aggregated data for a standard run execution metric that applies to a journey. */
      getJourneyRunExecutionMetrics: bindOperation(
        getJourneyRunExecutionMetricsOperation(),
      ),
      /** Provides information about the runs of a journey. */
      getJourneyRuns: bindOperation(getJourneyRunsOperation()),
      /** Retrieves the content and settings of a message template for messages that are sent through a push notification channel. */
      getPushTemplate: bindOperation(getPushTemplateOperation()),
      /** Retrieves information about an Amazon Pinpoint configuration for a recommender model. */
      getRecommenderConfiguration: bindOperation(
        getRecommenderConfigurationOperation(),
      ),
      /** Retrieves information about all the recommender model configurations that are associated with your Amazon Pinpoint account. */
      getRecommenderConfigurations: bindOperation(
        getRecommenderConfigurationsOperation(),
      ),
      /** Retrieves information about the configuration, dimension, and other settings for a specific segment that's associated with an application. */
      getSegment: bindOperation(getSegmentOperation()),
      /** Retrieves information about the status and settings of the export jobs for a segment. */
      getSegmentExportJobs: bindOperation(getSegmentExportJobsOperation()),
      /** Retrieves information about the status and settings of the import jobs for a segment. */
      getSegmentImportJobs: bindOperation(getSegmentImportJobsOperation()),
      /** Retrieves information about the configuration, dimension, and other settings for a specific version of a segment that's associated with an application. */
      getSegmentVersion: bindOperation(getSegmentVersionOperation()),
      /** Retrieves information about the configuration, dimension, and other settings for all the versions of a specific segment that's associated with an application. */
      getSegmentVersions: bindOperation(getSegmentVersionsOperation()),
      /** Retrieves information about the configuration, dimension, and other settings for all the segments that are associated with an application. */
      getSegments: bindOperation(getSegmentsOperation()),
      /** Retrieves information about the status and settings of the SMS channel for an application. */
      getSmsChannel: bindOperation(getSmsChannelOperation()),
      /** Retrieves the content and settings of a message template for messages that are sent through the SMS channel. */
      getSmsTemplate: bindOperation(getSmsTemplateOperation()),
      /** Retrieves information about all the endpoints that are associated with a specific user ID. */
      getUserEndpoints: bindOperation(getUserEndpointsOperation()),
      /** Retrieves information about the status and settings of the voice channel for an application. */
      getVoiceChannel: bindOperation(getVoiceChannelOperation()),
      /** Retrieves the content and settings of a message template for messages that are sent through the voice channel. */
      getVoiceTemplate: bindOperation(getVoiceTemplateOperation()),
      /** Retrieves information about the status, configuration, and other settings for all the journeys that are associated with an application. */
      listJourneys: bindOperation(listJourneysOperation()),
      /** Retrieves all the tags (keys and values) that are associated with an application, campaign, message template, or segment. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves information about all the versions of a specific message template. */
      listTemplateVersions: bindOperation(listTemplateVersionsOperation()),
      /** Retrieves information about all the message templates that are associated with your Amazon Pinpoint account. */
      listTemplates: bindOperation(listTemplatesOperation()),
      /** Retrieves information about a phone number. */
      phoneNumberValidate: bindOperation(phoneNumberValidateOperation()),
      /** Creates a new event stream for an application or updates the settings of an existing event stream for an application. */
      putEventStream: bindOperation(putEventStreamOperation()),
      /** Creates a new event to record for endpoints, or creates or updates endpoint data that existing events are associated with. */
      putEvents: bindOperation(putEventsOperation()),
      /** Removes one or more custom attributes, of the same attribute type, from the application. Existing endpoints still have the attributes but Amazon Pinpoint will stop capturing new or changed values for these attributes. */
      removeAttributes: bindOperation(removeAttributesOperation()),
      /** Creates and sends a direct message. */
      sendMessages: bindOperation(sendMessagesOperation()),
      /** Send an OTP message */
      sendOTPMessage: bindOperation(sendOTPMessageOperation()),
      /** Creates and sends a message to a list of users. */
      sendUsersMessages: bindOperation(sendUsersMessagesOperation()),
      /** Adds one or more tags (keys and values) to an application, campaign, message template, or segment. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags (keys and values) from an application, campaign, message template, or segment. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Enables the ADM channel for an application or updates the status and settings of the ADM channel for an application. */
      updateAdmChannel: bindOperation(updateAdmChannelOperation()),
      /** Enables the APNs channel for an application or updates the status and settings of the APNs channel for an application. */
      updateApnsChannel: bindOperation(updateApnsChannelOperation()),
      /** Enables the APNs sandbox channel for an application or updates the status and settings of the APNs sandbox channel for an application. */
      updateApnsSandboxChannel: bindOperation(
        updateApnsSandboxChannelOperation(),
      ),
      /** Enables the APNs VoIP channel for an application or updates the status and settings of the APNs VoIP channel for an application. */
      updateApnsVoipChannel: bindOperation(updateApnsVoipChannelOperation()),
      /** Enables the APNs VoIP sandbox channel for an application or updates the status and settings of the APNs VoIP sandbox channel for an application. */
      updateApnsVoipSandboxChannel: bindOperation(
        updateApnsVoipSandboxChannelOperation(),
      ),
      /** Updates the settings for an application. */
      updateApplicationSettings: bindOperation(
        updateApplicationSettingsOperation(),
      ),
      /** Enables the Baidu channel for an application or updates the status and settings of the Baidu channel for an application. */
      updateBaiduChannel: bindOperation(updateBaiduChannelOperation()),
      /** Updates the configuration and other settings for a campaign. */
      updateCampaign: bindOperation(updateCampaignOperation()),
      /** Enables the email channel for an application or updates the status and settings of the email channel for an application. */
      updateEmailChannel: bindOperation(updateEmailChannelOperation()),
      /** Updates an existing message template for messages that are sent through the email channel. */
      updateEmailTemplate: bindOperation(updateEmailTemplateOperation()),
      /** Creates a new endpoint for an application or updates the settings and attributes of an existing endpoint for an application. You can also use this operation to define custom attributes for an endpoint. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values. */
      updateEndpoint: bindOperation(updateEndpointOperation()),
      /** Creates a new batch of endpoints for an application or updates the settings and attributes of a batch of existing endpoints for an application. You can also use this operation to define custom attributes for a batch of endpoints. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values. */
      updateEndpointsBatch: bindOperation(updateEndpointsBatchOperation()),
      /** Enables the GCM channel for an application or updates the status and settings of the GCM channel for an application. */
      updateGcmChannel: bindOperation(updateGcmChannelOperation()),
      /** Updates an existing message template for messages sent through the in-app message channel. */
      updateInAppTemplate: bindOperation(updateInAppTemplateOperation()),
      /** Updates the configuration and other settings for a journey. */
      updateJourney: bindOperation(updateJourneyOperation()),
      /** Cancels (stops) an active journey. */
      updateJourneyState: bindOperation(updateJourneyStateOperation()),
      /** Updates an existing message template for messages that are sent through a push notification channel. */
      updatePushTemplate: bindOperation(updatePushTemplateOperation()),
      /** Updates an Amazon Pinpoint configuration for a recommender model. */
      updateRecommenderConfiguration: bindOperation(
        updateRecommenderConfigurationOperation(),
      ),
      /** Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application. */
      updateSegment: bindOperation(updateSegmentOperation()),
      /** Enables the SMS channel for an application or updates the status and settings of the SMS channel for an application. */
      updateSmsChannel: bindOperation(updateSmsChannelOperation()),
      /** Updates an existing message template for messages that are sent through the SMS channel. */
      updateSmsTemplate: bindOperation(updateSmsTemplateOperation()),
      /** Changes the status of a specific version of a message template to active. */
      updateTemplateActiveVersion: bindOperation(
        updateTemplateActiveVersionOperation(),
      ),
      /** Enables the voice channel for an application or updates the status and settings of the voice channel for an application. */
      updateVoiceChannel: bindOperation(updateVoiceChannelOperation()),
      /** Updates an existing message template for messages that are sent through the voice channel. */
      updateVoiceTemplate: bindOperation(updateVoiceTemplateOperation()),
      /** Verify an OTP */
      verifyOTPMessage: bindOperation(verifyOTPMessageOperation()),
    };
  },
);
