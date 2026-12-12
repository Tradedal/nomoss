// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^a-z]*$", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const MethodNotAllowedException = BadRequestException;

export type MethodNotAllowedException = typeof MethodNotAllowedException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const PayloadTooLargeException = BadRequestException;

export type PayloadTooLargeException = typeof PayloadTooLargeException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateTemplateMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTemplateMessageBody = typeof CreateTemplateMessageBody.Type;

export const TemplateCreateMessageBody = CreateTemplateMessageBody;

export type TemplateCreateMessageBody = typeof TemplateCreateMessageBody.Type;

export const DeleteAdmChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
  }),
);

export type DeleteAdmChannelRequest = typeof DeleteAdmChannelRequest.Type;

export const ADMChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Platform: Schema_String,
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ADMChannelResponse = typeof ADMChannelResponse.Type;

export const DeleteApnsChannelRequest = DeleteAdmChannelRequest;

export type DeleteApnsChannelRequest = typeof DeleteApnsChannelRequest.Type;

export const APNSChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasTokenKey: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Platform: Schema_String,
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type APNSChannelResponse = typeof APNSChannelResponse.Type;

export const DeleteApnsSandboxChannelRequest = DeleteAdmChannelRequest;

export type DeleteApnsSandboxChannelRequest =
  typeof DeleteApnsSandboxChannelRequest.Type;

export const APNSSandboxChannelResponse = APNSChannelResponse;

export type APNSSandboxChannelResponse = typeof APNSSandboxChannelResponse.Type;

export const DeleteApnsVoipChannelRequest = DeleteAdmChannelRequest;

export type DeleteApnsVoipChannelRequest =
  typeof DeleteApnsVoipChannelRequest.Type;

export const APNSVoipChannelResponse = APNSChannelResponse;

export type APNSVoipChannelResponse = typeof APNSVoipChannelResponse.Type;

export const DeleteApnsVoipSandboxChannelRequest = DeleteAdmChannelRequest;

export type DeleteApnsVoipSandboxChannelRequest =
  typeof DeleteApnsVoipSandboxChannelRequest.Type;

export const APNSVoipSandboxChannelResponse = APNSChannelResponse;

export type APNSVoipSandboxChannelResponse =
  typeof APNSVoipSandboxChannelResponse.Type;

export const DeleteAppRequest = DeleteAdmChannelRequest;

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DeleteBaiduChannelRequest = DeleteAdmChannelRequest;

export type DeleteBaiduChannelRequest = typeof DeleteBaiduChannelRequest.Type;

export const BaiduChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Credential: Schema_String,
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Platform: Schema_String,
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type BaiduChannelResponse = typeof BaiduChannelResponse.Type;

export const DeleteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CampaignId: Schema_String,
  }),
);

export type DeleteCampaignRequest = typeof DeleteCampaignRequest.Type;

export const DeleteEmailChannelRequest = DeleteAdmChannelRequest;

export type DeleteEmailChannelRequest = typeof DeleteEmailChannelRequest.Type;

export const EmailChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ConfigurationSet: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Identity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MessagesPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Platform: Schema_String,
    RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OrchestrationSendingRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type EmailChannelResponse = typeof EmailChannelResponse.Type;

export const DeleteEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteEmailTemplateRequest = typeof DeleteEmailTemplateRequest.Type;

export const MessageBody = BadRequestException;

export type MessageBody = typeof MessageBody.Type;

export const DeleteEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    EndpointId: Schema_String,
  }),
);

export type DeleteEndpointRequest = typeof DeleteEndpointRequest.Type;

export const DeleteEventStreamRequest = DeleteAdmChannelRequest;

export type DeleteEventStreamRequest = typeof DeleteEventStreamRequest.Type;

export const EventStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    DestinationStreamArn: Schema_String,
    ExternalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RoleArn: Schema_String,
  }),
);

export type EventStream = typeof EventStream.Type;

export const DeleteGcmChannelRequest = DeleteAdmChannelRequest;

export type DeleteGcmChannelRequest = typeof DeleteGcmChannelRequest.Type;

export const GCMChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Credential: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasFcmServiceCredentials: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Platform: Schema_String,
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GCMChannelResponse = typeof GCMChannelResponse.Type;

export const DeleteInAppTemplateRequest = DeleteEmailTemplateRequest;

export type DeleteInAppTemplateRequest = typeof DeleteInAppTemplateRequest.Type;

export const DeleteJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    JourneyId: Schema_String,
  }),
);

export type DeleteJourneyRequest = typeof DeleteJourneyRequest.Type;

export const DeletePushTemplateRequest = DeleteEmailTemplateRequest;

export type DeletePushTemplateRequest = typeof DeletePushTemplateRequest.Type;

export const DeleteRecommenderConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommenderId: Schema_String,
    }),
  );

export type DeleteRecommenderConfigurationRequest =
  typeof DeleteRecommenderConfigurationRequest.Type;

export const DeleteSegmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SegmentId: Schema_String,
  }),
);

export type DeleteSegmentRequest = typeof DeleteSegmentRequest.Type;

export const DeleteSmsChannelRequest = DeleteAdmChannelRequest;

export type DeleteSmsChannelRequest = typeof DeleteSmsChannelRequest.Type;

export const SMSChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Platform: Schema_String,
    PromotionalMessagesPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ShortCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TransactionalMessagesPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SMSChannelResponse = typeof SMSChannelResponse.Type;

export const DeleteSmsTemplateRequest = DeleteEmailTemplateRequest;

export type DeleteSmsTemplateRequest = typeof DeleteSmsTemplateRequest.Type;

export const DeleteUserEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    UserId: Schema_String,
  }),
);

export type DeleteUserEndpointsRequest = typeof DeleteUserEndpointsRequest.Type;

export const DeleteVoiceChannelRequest = DeleteAdmChannelRequest;

export type DeleteVoiceChannelRequest = typeof DeleteVoiceChannelRequest.Type;

export const VoiceChannelResponse = ADMChannelResponse;

export type VoiceChannelResponse = typeof VoiceChannelResponse.Type;

export const DeleteVoiceTemplateRequest = DeleteEmailTemplateRequest;

export type DeleteVoiceTemplateRequest = typeof DeleteVoiceTemplateRequest.Type;

export const GetAdmChannelRequest = DeleteAdmChannelRequest;

export type GetAdmChannelRequest = typeof GetAdmChannelRequest.Type;

export const GetApnsChannelRequest = DeleteAdmChannelRequest;

export type GetApnsChannelRequest = typeof GetApnsChannelRequest.Type;

export const GetApnsSandboxChannelRequest = DeleteAdmChannelRequest;

export type GetApnsSandboxChannelRequest =
  typeof GetApnsSandboxChannelRequest.Type;

export const GetApnsVoipChannelRequest = DeleteAdmChannelRequest;

export type GetApnsVoipChannelRequest = typeof GetApnsVoipChannelRequest.Type;

export const GetApnsVoipSandboxChannelRequest = DeleteAdmChannelRequest;

export type GetApnsVoipSandboxChannelRequest =
  typeof GetApnsVoipSandboxChannelRequest.Type;

export const GetAppRequest = DeleteAdmChannelRequest;

export type GetAppRequest = typeof GetAppRequest.Type;

export const GetApplicationDateRangeKpiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      KpiName: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetApplicationDateRangeKpiRequest =
  typeof GetApplicationDateRangeKpiRequest.Type;

export const GetApplicationSettingsRequest = DeleteAdmChannelRequest;

export type GetApplicationSettingsRequest =
  typeof GetApplicationSettingsRequest.Type;

export const GetAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetAppsRequest = typeof GetAppsRequest.Type;

export const GetBaiduChannelRequest = DeleteAdmChannelRequest;

export type GetBaiduChannelRequest = typeof GetBaiduChannelRequest.Type;

export const GetCampaignRequest = DeleteCampaignRequest;

export type GetCampaignRequest = typeof GetCampaignRequest.Type;

export const GetCampaignActivitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      CampaignId: Schema_String,
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetCampaignActivitiesRequest =
  typeof GetCampaignActivitiesRequest.Type;

export const GetCampaignDateRangeKpiRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      CampaignId: Schema_String,
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      KpiName: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetCampaignDateRangeKpiRequest =
  typeof GetCampaignDateRangeKpiRequest.Type;

export const GetCampaignVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CampaignId: Schema_String,
    Version: Schema_String,
  }),
);

export type GetCampaignVersionRequest = typeof GetCampaignVersionRequest.Type;

export const GetCampaignVersionsRequest = GetCampaignActivitiesRequest;

export type GetCampaignVersionsRequest = typeof GetCampaignVersionsRequest.Type;

export const GetCampaignsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetCampaignsRequest = typeof GetCampaignsRequest.Type;

export const GetChannelsRequest = DeleteAdmChannelRequest;

export type GetChannelsRequest = typeof GetChannelsRequest.Type;

export const GetEmailChannelRequest = DeleteAdmChannelRequest;

export type GetEmailChannelRequest = typeof GetEmailChannelRequest.Type;

export const GetEmailTemplateRequest = DeleteEmailTemplateRequest;

export type GetEmailTemplateRequest = typeof GetEmailTemplateRequest.Type;

export const GetEndpointRequest = DeleteEndpointRequest;

export type GetEndpointRequest = typeof GetEndpointRequest.Type;

export const GetEventStreamRequest = DeleteAdmChannelRequest;

export type GetEventStreamRequest = typeof GetEventStreamRequest.Type;

export const GetExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    JobId: Schema_String,
  }),
);

export type GetExportJobRequest = typeof GetExportJobRequest.Type;

export const GetExportJobsRequest = GetCampaignsRequest;

export type GetExportJobsRequest = typeof GetExportJobsRequest.Type;

export const GetGcmChannelRequest = DeleteAdmChannelRequest;

export type GetGcmChannelRequest = typeof GetGcmChannelRequest.Type;

export const GetImportJobRequest = GetExportJobRequest;

export type GetImportJobRequest = typeof GetImportJobRequest.Type;

export const GetImportJobsRequest = GetCampaignsRequest;

export type GetImportJobsRequest = typeof GetImportJobsRequest.Type;

export const GetInAppMessagesRequest = DeleteEndpointRequest;

export type GetInAppMessagesRequest = typeof GetInAppMessagesRequest.Type;

export const GetInAppTemplateRequest = DeleteEmailTemplateRequest;

export type GetInAppTemplateRequest = typeof GetInAppTemplateRequest.Type;

export const GetJourneyRequest = DeleteJourneyRequest;

export type GetJourneyRequest = typeof GetJourneyRequest.Type;

export const GetJourneyDateRangeKpiRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      JourneyId: Schema_String,
      KpiName: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetJourneyDateRangeKpiRequest =
  typeof GetJourneyDateRangeKpiRequest.Type;

export const GetJourneyExecutionActivityMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      JourneyActivityId: Schema_String,
      JourneyId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetJourneyExecutionActivityMetricsRequest =
  typeof GetJourneyExecutionActivityMetricsRequest.Type;

export const GetJourneyExecutionMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      JourneyId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetJourneyExecutionMetricsRequest =
  typeof GetJourneyExecutionMetricsRequest.Type;

export const GetJourneyRunExecutionActivityMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      JourneyActivityId: Schema_String,
      JourneyId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RunId: Schema_String,
    }),
  );

export type GetJourneyRunExecutionActivityMetricsRequest =
  typeof GetJourneyRunExecutionActivityMetricsRequest.Type;

export const GetJourneyRunExecutionMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      JourneyId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RunId: Schema_String,
    }),
  );

export type GetJourneyRunExecutionMetricsRequest =
  typeof GetJourneyRunExecutionMetricsRequest.Type;

export const GetJourneyRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    JourneyId: Schema_String,
    PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetJourneyRunsRequest = typeof GetJourneyRunsRequest.Type;

export const GetPushTemplateRequest = DeleteEmailTemplateRequest;

export type GetPushTemplateRequest = typeof GetPushTemplateRequest.Type;

export const GetRecommenderConfigurationRequest =
  DeleteRecommenderConfigurationRequest;

export type GetRecommenderConfigurationRequest =
  typeof GetRecommenderConfigurationRequest.Type;

export const GetRecommenderConfigurationsRequest = GetAppsRequest;

export type GetRecommenderConfigurationsRequest =
  typeof GetRecommenderConfigurationsRequest.Type;

export const GetSegmentRequest = DeleteSegmentRequest;

export type GetSegmentRequest = typeof GetSegmentRequest.Type;

export const GetSegmentExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SegmentId: Schema_String,
      Token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetSegmentExportJobsRequest =
  typeof GetSegmentExportJobsRequest.Type;

export const GetSegmentImportJobsRequest = GetSegmentExportJobsRequest;

export type GetSegmentImportJobsRequest =
  typeof GetSegmentImportJobsRequest.Type;

export const GetSegmentVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SegmentId: Schema_String,
    Version: Schema_String,
  }),
);

export type GetSegmentVersionRequest = typeof GetSegmentVersionRequest.Type;

export const GetSegmentVersionsRequest = GetSegmentExportJobsRequest;

export type GetSegmentVersionsRequest = typeof GetSegmentVersionsRequest.Type;

export const GetSegmentsRequest = GetCampaignsRequest;

export type GetSegmentsRequest = typeof GetSegmentsRequest.Type;

export const GetSmsChannelRequest = DeleteAdmChannelRequest;

export type GetSmsChannelRequest = typeof GetSmsChannelRequest.Type;

export const GetSmsTemplateRequest = DeleteEmailTemplateRequest;

export type GetSmsTemplateRequest = typeof GetSmsTemplateRequest.Type;

export const GetUserEndpointsRequest = DeleteUserEndpointsRequest;

export type GetUserEndpointsRequest = typeof GetUserEndpointsRequest.Type;

export const GetVoiceChannelRequest = DeleteAdmChannelRequest;

export type GetVoiceChannelRequest = typeof GetVoiceChannelRequest.Type;

export const GetVoiceTemplateRequest = DeleteEmailTemplateRequest;

export type GetVoiceTemplateRequest = typeof GetVoiceTemplateRequest.Type;

export const ListJourneysRequest = GetCampaignsRequest;

export type ListJourneysRequest = typeof ListJourneysRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTemplateVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TemplateName: Schema_String,
      TemplateType: Schema_String.check(schemaPattern),
    }),
);

export type ListTemplateVersionsRequest =
  typeof ListTemplateVersionsRequest.Type;

export const ListTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTemplatesRequest = typeof ListTemplatesRequest.Type;

export const NumberValidateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Carrier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    City: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CleansedPhoneNumberE164: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CleansedPhoneNumberNational: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Country: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CountryCodeIso2: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CountryCodeNumeric: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    County: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OriginalCountryCodeIso2: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    OriginalPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    PhoneType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PhoneTypeCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Timezone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ZipCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type NumberValidateResponse = typeof NumberValidateResponse.Type;

export const AttributesResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    AttributeType: Schema_String,
    Attributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type AttributesResource = typeof AttributesResource.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const VerificationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Valid: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type VerificationResponse = typeof VerificationResponse.Type;

export const MapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOf__string = typeof MapOf__string.Type;

export const CampaignLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Daily: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MaximumDuration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MessagesPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Total: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Session: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CampaignLimits" }),
);

export type CampaignLimits = typeof CampaignLimits.Type;

export const ExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String,
    S3UrlPrefix: Schema_String,
    SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExportJobRequest" }),
);

export type ExportJobRequest = typeof ExportJobRequest.Type;

export const ExportJobResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String,
    S3UrlPrefix: Schema_String,
    SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExportJobResource" }),
);

export type ExportJobResource = typeof ExportJobResource.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const QuietTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    End: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Start: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QuietTime" }),
);

export type QuietTime = typeof QuietTime.Type;

export const JourneySchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Timezone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JourneySchedule" }),
);

export type JourneySchedule = typeof JourneySchedule.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const JourneyChannelSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectCampaignArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ConnectCampaignExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "JourneyChannelSettings" }),
);

export type JourneyChannelSettings = typeof JourneyChannelSettings.Type;

export const __TimezoneEstimationMethodsElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "__TimezoneEstimationMethodsElement",
    }),
  );

export type __TimezoneEstimationMethodsElement =
  typeof __TimezoneEstimationMethodsElement.Type;

export const SegmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentType" }),
);

export type SegmentType = typeof SegmentType.Type;

export const MapOfListOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfListOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfListOf__string = typeof MapOfListOf__string.Type;

export const ChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelType" }),
);

export type ChannelType = typeof ChannelType.Type;

export const EndpointDemographic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Locale: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Make: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ModelVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Platform: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PlatformVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Timezone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EndpointDemographic" }),
);

export type EndpointDemographic = typeof EndpointDemographic.Type;

export const EndpointLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    City: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Country: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Latitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Longitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PostalCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EndpointLocation" }),
);

export type EndpointLocation = typeof EndpointLocation.Type;

export const MapOf__double = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOf__double",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOf__double = typeof MapOf__double.Type;

export const MessageHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MessageHeader" }),
);

export type MessageHeader = typeof MessageHeader.Type;

export const TemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateType" }),
);

export type TemplateType = typeof TemplateType.Type;

export const Layout = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Layout" }),
);

export type Layout = typeof Layout.Type;

export const TemplateVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDate: Schema_String,
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LastModifiedDate: Schema_String,
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TemplateName: Schema_String,
    TemplateType: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TemplateVersionResponse" }),
);

export type TemplateVersionResponse = typeof TemplateVersionResponse.Type;

export const NumberValidateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsoCountryCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PhoneNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NumberValidateRequest" }),
);

export type NumberValidateRequest = typeof NumberValidateRequest.Type;

export const WriteEventStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationStreamArn: Schema_String,
    RoleArn: Schema_String,
  }).annotate({ identifier: "WriteEventStream" }),
);

export type WriteEventStream = typeof WriteEventStream.Type;

export const UpdateAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blacklist: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "UpdateAttributesRequest" }),
);

export type UpdateAttributesRequest = typeof UpdateAttributesRequest.Type;

export const SendOTPMessageRequestParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowedAttempts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      BrandName: Schema_String,
      Channel: Schema_String,
      CodeLength: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DestinationIdentity: Schema_String,
      EntityId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Language: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      OriginationIdentity: Schema_String,
      ReferenceId: Schema_String,
      TemplateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ValidityPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendOTPMessageRequestParameters" }),
);

export type SendOTPMessageRequestParameters =
  typeof SendOTPMessageRequestParameters.Type;

export const ADMChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientId: Schema_String,
    ClientSecret: Schema_String,
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ADMChannelRequest" }),
);

export type ADMChannelRequest = typeof ADMChannelRequest.Type;

export const APNSChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BundleId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Certificate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PrivateKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TeamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TokenKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TokenKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "APNSChannelRequest" }),
);

export type APNSChannelRequest = typeof APNSChannelRequest.Type;

export const APNSSandboxChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BundleId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Certificate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PrivateKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TeamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TokenKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TokenKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "APNSSandboxChannelRequest" }),
);

export type APNSSandboxChannelRequest = typeof APNSSandboxChannelRequest.Type;

export const APNSVoipChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BundleId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Certificate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PrivateKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TeamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TokenKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TokenKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "APNSVoipChannelRequest" }),
);

export type APNSVoipChannelRequest = typeof APNSVoipChannelRequest.Type;

export const APNSVoipSandboxChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BundleId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Certificate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DefaultAuthenticationMethod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      PrivateKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TeamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TokenKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TokenKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "APNSVoipSandboxChannelRequest" }),
);

export type APNSVoipSandboxChannelRequest =
  typeof APNSVoipSandboxChannelRequest.Type;

export const BaiduChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApiKey: Schema_String,
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SecretKey: Schema_String,
  }).annotate({ identifier: "BaiduChannelRequest" }),
);

export type BaiduChannelRequest = typeof BaiduChannelRequest.Type;

export const EmailChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationSet: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    FromAddress: Schema_String,
    Identity: Schema_String,
    RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OrchestrationSendingRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "EmailChannelRequest" }),
);

export type EmailChannelRequest = typeof EmailChannelRequest.Type;

export const GCMChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApiKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ServiceJson: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GCMChannelRequest" }),
);

export type GCMChannelRequest = typeof GCMChannelRequest.Type;

export const SMSChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ShortCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SMSChannelRequest" }),
);

export type SMSChannelRequest = typeof SMSChannelRequest.Type;

export const TemplateActiveVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TemplateActiveVersionRequest" }),
);

export type TemplateActiveVersionRequest =
  typeof TemplateActiveVersionRequest.Type;

export const VoiceChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VoiceChannelRequest" }),
);

export type VoiceChannelRequest = typeof VoiceChannelRequest.Type;

export const VerifyOTPMessageRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationIdentity: Schema_String,
      Otp: Schema_String,
      ReferenceId: Schema_String,
    }).annotate({ identifier: "VerifyOTPMessageRequestParameters" }),
  );

export type VerifyOTPMessageRequestParameters =
  typeof VerifyOTPMessageRequestParameters.Type;

export const __EndpointTypesElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "__EndpointTypesElement" }),
);

export type __EndpointTypesElement = typeof __EndpointTypesElement.Type;

export const CampaignStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CampaignStatus" }),
);

export type CampaignStatus = typeof CampaignStatus.Type;

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mode" }),
);

export type Mode = typeof Mode.Type;

export const CampaignCustomMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CampaignCustomMessage" }),
);

export type CampaignCustomMessage = typeof CampaignCustomMessage.Type;

export const Frequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Frequency" }),
);

export type Frequency = typeof Frequency.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Format.Type;

export const JourneyTimeframeCap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Days: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JourneyTimeframeCap" }),
);

export type JourneyTimeframeCap = typeof JourneyTimeframeCap.Type;

export const SegmentCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SegmentId: Schema_String,
  }).annotate({ identifier: "SegmentCondition" }),
);

export type SegmentCondition = typeof SegmentCondition.Type;

export const ClosedDaysRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartDateTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndDateTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClosedDaysRule" }),
);

export type ClosedDaysRule = typeof ClosedDaysRule.Type;

export const MapOf__integer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOf__integer",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOf__integer = typeof MapOf__integer.Type;

export const Include = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Include" }),
);

export type Include = typeof Include.Type;

export const ChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasCredential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ChannelResponse" }),
);

export type ChannelResponse = typeof ChannelResponse.Type;

export const JourneyRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JourneyRunStatus" }),
);

export type JourneyRunStatus = typeof JourneyRunStatus.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const FilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterType" }),
);

export type FilterType = typeof FilterType.Type;

export const HoldoutActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Percentage: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "HoldoutActivity" }),
);

export type HoldoutActivity = typeof HoldoutActivity.Type;

export const ContactCenterActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ContactCenterActivity" }),
);

export type ContactCenterActivity = typeof ContactCenterActivity.Type;

export const OpenHoursRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OpenHoursRule" }),
);

export type OpenHoursRule = typeof OpenHoursRule.Type;

export const MetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComparisonOperator: Schema_String,
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MetricDimension" }),
);

export type MetricDimension = typeof MetricDimension.Type;

export const SegmentReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SegmentReference" }),
);

export type SegmentReference = typeof SegmentReference.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const ResultRowValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String,
    Type: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "ResultRowValue" }),
);

export type ResultRowValue = typeof ResultRowValue.Type;

export const Alignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Alignment" }),
);

export type Alignment = typeof Alignment.Type;

export const EndpointItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EndpointItemResponse" }),
);

export type EndpointItemResponse = typeof EndpointItemResponse.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const JourneyCustomMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JourneyCustomMessage" }),
);

export type JourneyCustomMessage = typeof JourneyCustomMessage.Type;

export const WaitTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WaitFor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    WaitUntil: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WaitTime" }),
);

export type WaitTime = typeof WaitTime.Type;

export const JourneyEmailMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JourneyEmailMessage" }),
);

export type JourneyEmailMessage = typeof JourneyEmailMessage.Type;

export const JourneyPushMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeToLive: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JourneyPushMessage" }),
);

export type JourneyPushMessage = typeof JourneyPushMessage.Type;

export const RandomSplitEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Percentage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RandomSplitEntry" }),
);

export type RandomSplitEntry = typeof RandomSplitEntry.Type;

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof AttributeType.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Duration" }),
);

export type Duration = typeof Duration.Type;

export const RecencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecencyType" }),
);

export type RecencyType = typeof RecencyType.Type;

export const DimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionType" }),
);

export type DimensionType = typeof DimensionType.Type;

export const GPSCoordinates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "GPSCoordinates" }),
);

export type GPSCoordinates = typeof GPSCoordinates.Type;

export const ButtonAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ButtonAction" }),
);

export type ButtonAction = typeof ButtonAction.Type;

export const EventItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EventItemResponse" }),
);

export type EventItemResponse = typeof EventItemResponse.Type;

export const RawEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RawEmail" }),
);

export type RawEmail = typeof RawEmail.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const SimpleEmailPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Charset: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SimpleEmailPart" }),
);

export type SimpleEmailPart = typeof SimpleEmailPart.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Id: Schema_String,
    StartTimestamp: Schema_String,
    StopTimestamp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const ApplicationResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    Id: Schema_String,
    Name: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ApplicationResponse1 = typeof ApplicationResponse1.Type;

export const RecommenderConfigurationResponse1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      CreationDate: Schema_String,
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_String,
      LastModifiedDate: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RecommendationProviderIdType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationProviderRoleArn: Schema_String,
      RecommendationProviderUri: Schema_String,
      RecommendationTransformerUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsPerMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type RecommenderConfigurationResponse1 =
  typeof RecommenderConfigurationResponse1.Type;

export const JourneyExecutionActivityMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActivityType: Schema_String,
      ApplicationId: Schema_String,
      JourneyActivityId: Schema_String,
      JourneyId: Schema_String,
      LastEvaluatedTime: Schema_String,
      Metrics: MapOf__string,
    }),
  );

export type JourneyExecutionActivityMetricsResponse =
  typeof JourneyExecutionActivityMetricsResponse.Type;

export const JourneyExecutionMetricsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      JourneyId: Schema_String,
      LastEvaluatedTime: Schema_String,
      Metrics: MapOf__string,
    }),
);

export type JourneyExecutionMetricsResponse =
  typeof JourneyExecutionMetricsResponse.Type;

export const JourneyRunExecutionActivityMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActivityType: Schema_String,
      ApplicationId: Schema_String,
      JourneyActivityId: Schema_String,
      JourneyId: Schema_String,
      LastEvaluatedTime: Schema_String,
      Metrics: MapOf__string,
      RunId: Schema_String,
    }),
  );

export type JourneyRunExecutionActivityMetricsResponse =
  typeof JourneyRunExecutionActivityMetricsResponse.Type;

export const JourneyRunExecutionMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      JourneyId: Schema_String,
      LastEvaluatedTime: Schema_String,
      Metrics: MapOf__string,
      RunId: Schema_String,
    }),
  );

export type JourneyRunExecutionMetricsResponse =
  typeof JourneyRunExecutionMetricsResponse.Type;

export const TagsModel1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: MapOf__string,
  }),
);

export type TagsModel1 = typeof TagsModel1.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }).annotate({ identifier: "CreateApplicationRequest" }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateRecommenderConfigurationShape =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RecommendationProviderIdType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationProviderRoleArn: Schema_String,
      RecommendationProviderUri: Schema_String,
      RecommendationTransformerUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsPerMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "CreateRecommenderConfigurationShape" }),
  );

export type CreateRecommenderConfigurationShape =
  typeof CreateRecommenderConfigurationShape.Type;

export const SMSTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    RecommenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "SMSTemplateRequest" }),
);

export type SMSTemplateRequest = typeof SMSTemplateRequest.Type;

export const VoiceTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VoiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VoiceTemplateRequest" }),
);

export type VoiceTemplateRequest = typeof VoiceTemplateRequest.Type;

export const ApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    Id: Schema_String,
    Name: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApplicationResponse" }),
);

export type ApplicationResponse = typeof ApplicationResponse.Type;

export const ActivityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CampaignId: Schema_String,
    End: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_String,
    Result: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ScheduledStart: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Start: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SuccessfulEndpointCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TimezonesCompletedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TimezonesTotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalEndpointCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TreatmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ExecutionMetrics: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }).annotate({ identifier: "ActivityResponse" }),
);

export type ActivityResponse = typeof ActivityResponse.Type;

export const RecommenderConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      CreationDate: Schema_String,
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_String,
      LastModifiedDate: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RecommendationProviderIdType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationProviderRoleArn: Schema_String,
      RecommendationProviderUri: Schema_String,
      RecommendationTransformerUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsPerMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "RecommenderConfigurationResponse" }),
  );

export type RecommenderConfigurationResponse =
  typeof RecommenderConfigurationResponse.Type;

export const TagsModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: MapOf__string,
  }).annotate({ identifier: "TagsModel" }),
);

export type TagsModel = typeof TagsModel.Type;

export const UpdateRecommenderConfigurationShape =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RecommendationProviderIdType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationProviderRoleArn: Schema_String,
      RecommendationProviderUri: Schema_String,
      RecommendationTransformerUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RecommendationsPerMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "UpdateRecommenderConfigurationShape" }),
  );

export type UpdateRecommenderConfigurationShape =
  typeof UpdateRecommenderConfigurationShape.Type;

export const CreateExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    ExportJobRequest: ExportJobRequest,
  }),
);

export type CreateExportJobRequest = typeof CreateExportJobRequest.Type;

export const ExportJobResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CompletedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompletionDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    Definition: ExportJobResource,
    FailedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Failures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Id: Schema_String,
    JobStatus: JobStatus,
    TotalFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_String,
  }),
);

export type ExportJobResponse1 = typeof ExportJobResponse1.Type;

export const ExportJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CompletedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompletionDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    Definition: ExportJobResource,
    FailedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Failures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Id: Schema_String,
    JobStatus: JobStatus,
    TotalFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_String,
  }).annotate({ identifier: "ExportJobResponse" }),
);

export type ExportJobResponse = typeof ExportJobResponse.Type;

export const JourneyStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(optionalRestJsonMember(State)),
  }).annotate({ identifier: "JourneyStateRequest" }),
);

export type JourneyStateRequest = typeof JourneyStateRequest.Type;

export const EndpointUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserAttributes: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    UserId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EndpointUser" }),
);

export type EndpointUser = typeof EndpointUser.Type;

export const EndpointSendConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BodyOverride: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Context: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    TitleOverride: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EndpointSendConfiguration" }),
);

export type EndpointSendConfiguration = typeof EndpointSendConfiguration.Type;

export const DefaultMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
  }).annotate({ identifier: "DefaultMessage" }),
);

export type DefaultMessage = typeof DefaultMessage.Type;

export const VoiceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OriginationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    VoiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VoiceMessage" }),
);

export type VoiceMessage = typeof VoiceMessage.Type;

export const AddressConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BodyOverride: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    Context: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    TitleOverride: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AddressConfiguration" }),
);

export type AddressConfiguration = typeof AddressConfiguration.Type;

export const EmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    HtmlPart: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RecommenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageHeader)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TextPart: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EmailTemplateRequest" }),
);

export type EmailTemplateRequest = typeof EmailTemplateRequest.Type;

export const CampaignEmailMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageHeader)),
    ),
    HtmlBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CampaignEmailMessage" }),
);

export type CampaignEmailMessage = typeof CampaignEmailMessage.Type;

export const EmailTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    HtmlPart: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_String,
    RecommenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageHeader)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TemplateName: Schema_String,
    TemplateType: TemplateType,
    TextPart: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type EmailTemplateResponse = typeof EmailTemplateResponse.Type;

export const SMSTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LastModifiedDate: Schema_String,
    RecommenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TemplateName: Schema_String,
    TemplateType: TemplateType,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SMSTemplateResponse = typeof SMSTemplateResponse.Type;

export const VoiceTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TemplateName: Schema_String,
    TemplateType: TemplateType,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VoiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type VoiceTemplateResponse = typeof VoiceTemplateResponse.Type;

export const TemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    DefaultSubstitutions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LastModifiedDate: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TemplateName: Schema_String,
    TemplateType: TemplateType,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TemplateResponse" }),
);

export type TemplateResponse = typeof TemplateResponse.Type;

export const TemplateVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(TemplateVersionResponse),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TemplateVersionsResponse = typeof TemplateVersionsResponse.Type;

export const PhoneNumberValidateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberValidateRequest: NumberValidateRequest,
  }),
);

export type PhoneNumberValidateRequest = typeof PhoneNumberValidateRequest.Type;

export const PutEventStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    WriteEventStream: WriteEventStream,
  }),
);

export type PutEventStreamRequest = typeof PutEventStreamRequest.Type;

export const RemoveAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    AttributeType: Schema_String,
    UpdateAttributesRequest: UpdateAttributesRequest,
  }),
);

export type RemoveAttributesRequest = typeof RemoveAttributesRequest.Type;

export const SendOTPMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SendOTPMessageRequestParameters: SendOTPMessageRequestParameters,
  }),
);

export type SendOTPMessageRequest = typeof SendOTPMessageRequest.Type;

export const UpdateAdmChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ADMChannelRequest: ADMChannelRequest,
    ApplicationId: Schema_String,
  }),
);

export type UpdateAdmChannelRequest = typeof UpdateAdmChannelRequest.Type;

export const UpdateApnsChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    APNSChannelRequest: APNSChannelRequest,
    ApplicationId: Schema_String,
  }),
);

export type UpdateApnsChannelRequest = typeof UpdateApnsChannelRequest.Type;

export const UpdateApnsSandboxChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      APNSSandboxChannelRequest: APNSSandboxChannelRequest,
      ApplicationId: Schema_String,
    }),
);

export type UpdateApnsSandboxChannelRequest =
  typeof UpdateApnsSandboxChannelRequest.Type;

export const UpdateApnsVoipChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      APNSVoipChannelRequest: APNSVoipChannelRequest,
      ApplicationId: Schema_String,
    }),
);

export type UpdateApnsVoipChannelRequest =
  typeof UpdateApnsVoipChannelRequest.Type;

export const UpdateApnsVoipSandboxChannelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      APNSVoipSandboxChannelRequest: APNSVoipSandboxChannelRequest,
      ApplicationId: Schema_String,
    }),
  );

export type UpdateApnsVoipSandboxChannelRequest =
  typeof UpdateApnsVoipSandboxChannelRequest.Type;

export const UpdateBaiduChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    BaiduChannelRequest: BaiduChannelRequest,
  }),
);

export type UpdateBaiduChannelRequest = typeof UpdateBaiduChannelRequest.Type;

export const UpdateEmailChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    EmailChannelRequest: EmailChannelRequest,
  }),
);

export type UpdateEmailChannelRequest = typeof UpdateEmailChannelRequest.Type;

export const UpdateGcmChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    GCMChannelRequest: GCMChannelRequest,
  }),
);

export type UpdateGcmChannelRequest = typeof UpdateGcmChannelRequest.Type;

export const UpdateSmsChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SMSChannelRequest: SMSChannelRequest,
  }),
);

export type UpdateSmsChannelRequest = typeof UpdateSmsChannelRequest.Type;

export const UpdateTemplateActiveVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateActiveVersionRequest: TemplateActiveVersionRequest,
      TemplateName: Schema_String,
      TemplateType: Schema_String.check(schemaPattern),
    }),
  );

export type UpdateTemplateActiveVersionRequest =
  typeof UpdateTemplateActiveVersionRequest.Type;

export const UpdateVoiceChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    VoiceChannelRequest: VoiceChannelRequest,
  }),
);

export type UpdateVoiceChannelRequest = typeof UpdateVoiceChannelRequest.Type;

export const VerifyOTPMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    VerifyOTPMessageRequestParameters: VerifyOTPMessageRequestParameters,
  }),
);

export type VerifyOTPMessageRequest = typeof VerifyOTPMessageRequest.Type;

export const CustomDeliveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeliveryUri: Schema_String,
      EndpointTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(__EndpointTypesElement)),
      ),
    }).annotate({ identifier: "CustomDeliveryConfiguration" }),
);

export type CustomDeliveryConfiguration =
  typeof CustomDeliveryConfiguration.Type;

export const CampaignState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CampaignStatus: Schema_optionalKey(optionalRestJsonMember(CampaignStatus)),
  }).annotate({ identifier: "CampaignState" }),
);

export type CampaignState = typeof CampaignState.Type;

export const CampaignHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LambdaFunctionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(Mode)),
    WebUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CampaignHook" }),
);

export type CampaignHook = typeof CampaignHook.Type;

export const TemplateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailTemplate: Schema_optionalKey(optionalRestJsonMember(Template)),
    PushTemplate: Schema_optionalKey(optionalRestJsonMember(Template)),
    SMSTemplate: Schema_optionalKey(optionalRestJsonMember(Template)),
    VoiceTemplate: Schema_optionalKey(optionalRestJsonMember(Template)),
    InAppTemplate: Schema_optionalKey(optionalRestJsonMember(Template)),
  }).annotate({ identifier: "TemplateConfiguration" }),
);

export type TemplateConfiguration = typeof TemplateConfiguration.Type;

export const ImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefineSegment: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExternalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Format: Format,
    RegisterEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RoleArn: Schema_String,
    S3Url: Schema_String,
    SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ImportJobRequest" }),
);

export type ImportJobRequest = typeof ImportJobRequest.Type;

export const ImportJobResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefineSegment: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExternalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Format: Format,
    RegisterEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RoleArn: Schema_String,
    S3Url: Schema_String,
    SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ImportJobResource" }),
);

export type ImportJobResource = typeof ImportJobResource.Type;

export const JourneyLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DailyCap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndpointReentryCap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MessagesPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndpointReentryInterval: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TimeframeCap: Schema_optionalKey(
      optionalRestJsonMember(JourneyTimeframeCap),
    ),
    TotalCap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JourneyLimits" }),
);

export type JourneyLimits = typeof JourneyLimits.Type;

export const ApplicationSettingsJourneyLimits =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DailyCap: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TimeframeCap: Schema_optionalKey(
        optionalRestJsonMember(JourneyTimeframeCap),
      ),
      TotalCap: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ApplicationSettingsJourneyLimits" }),
  );

export type ApplicationSettingsJourneyLimits =
  typeof ApplicationSettingsJourneyLimits.Type;

export const ClosedDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EMAIL: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClosedDaysRule)),
    ),
    SMS: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClosedDaysRule)),
    ),
    PUSH: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClosedDaysRule)),
    ),
    VOICE: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClosedDaysRule)),
    ),
    CUSTOM: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClosedDaysRule)),
    ),
  }).annotate({ identifier: "ClosedDays" }),
);

export type ClosedDays = typeof ClosedDays.Type;

export const SegmentImportResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelCounts: Schema_optionalKey(optionalRestJsonMember(MapOf__integer)),
    ExternalId: Schema_String,
    Format: Format,
    RoleArn: Schema_String,
    S3Url: Schema_String,
    Size: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SegmentImportResource" }),
);

export type SegmentImportResource = typeof SegmentImportResource.Type;

export const MapOfChannelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ChannelResponse).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfChannelResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfChannelResponse = typeof MapOfChannelResponse.Type;

export const JourneyRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTime: Schema_String,
    LastUpdateTime: Schema_String,
    RunId: Schema_String,
    Status: JourneyRunStatus,
  }).annotate({ identifier: "JourneyRunResponse" }),
);

export type JourneyRunResponse = typeof JourneyRunResponse.Type;

export const AndroidPushNotificationTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Action: Schema_optionalKey(optionalRestJsonMember(Action)),
      Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ImageIconUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SmallImageIconUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AndroidPushNotificationTemplate" }),
);

export type AndroidPushNotificationTemplate =
  typeof AndroidPushNotificationTemplate.Type;

export const APNSPushNotificationTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Action: Schema_optionalKey(optionalRestJsonMember(Action)),
      Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MediaUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "APNSPushNotificationTemplate" }),
);

export type APNSPushNotificationTemplate =
  typeof APNSPushNotificationTemplate.Type;

export const DefaultPushNotificationTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Action: Schema_optionalKey(optionalRestJsonMember(Action)),
      Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DefaultPushNotificationTemplate" }),
);

export type DefaultPushNotificationTemplate =
  typeof DefaultPushNotificationTemplate.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageIconUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageSmallIconUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    JsonBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MediaUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SilentPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TimeToLive: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const ADMMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ConsolidationKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Data: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    ExpiresAfter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IconReference: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageIconUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MD5: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SilentPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SmallImageIconUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ADMMessage" }),
);

export type ADMMessage = typeof ADMMessage.Type;

export const APNSMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    APNSPushType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
    Badge: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Category: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CollapseId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Data: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    MediaUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PreferredAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Priority: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SilentPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    ThreadId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TimeToLive: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "APNSMessage" }),
);

export type APNSMessage = typeof APNSMessage.Type;

export const BaiduMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Data: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    IconReference: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageIconUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SilentPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SmallImageIconUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    TimeToLive: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BaiduMessage" }),
);

export type BaiduMessage = typeof BaiduMessage.Type;

export const DefaultPushNotificationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Action: Schema_optionalKey(optionalRestJsonMember(Action)),
      Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Data: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      SilentPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Substitutions: Schema_optionalKey(
        optionalRestJsonMember(MapOfListOf__string),
      ),
      Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DefaultPushNotificationMessage" }),
);

export type DefaultPushNotificationMessage =
  typeof DefaultPushNotificationMessage.Type;

export const GCMMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CollapseKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Data: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    IconReference: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageIconUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PreferredAuthenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Priority: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RawContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RestrictedPackageName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SilentPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SmallImageIconUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Sound: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    TimeToLive: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GCMMessage" }),
);

export type GCMMessage = typeof GCMMessage.Type;

export const CampaignSmsMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MessageType: Schema_optionalKey(optionalRestJsonMember(MessageType)),
    OriginationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EntityId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CampaignSmsMessage" }),
);

export type CampaignSmsMessage = typeof CampaignSmsMessage.Type;

export const SMSMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Keyword: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MediaUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MessageType: Schema_optionalKey(optionalRestJsonMember(MessageType)),
    OriginationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
    EntityId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SMSMessage" }),
);

export type SMSMessage = typeof SMSMessage.Type;

export const JourneySMSMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageType: Schema_optionalKey(optionalRestJsonMember(MessageType)),
    OriginationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EntityId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JourneySMSMessage" }),
);

export type JourneySMSMessage = typeof JourneySMSMessage.Type;

export const MapOfListOfOpenHoursRules = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(OpenHoursRule)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfListOfOpenHoursRules",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfListOfOpenHoursRules = typeof MapOfListOfOpenHoursRules.Type;

export const MapOfMetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetricDimension).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfMetricDimension",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMetricDimension = typeof MapOfMetricDimension.Type;

export const ResultRow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupedBys: Schema_Array(ResultRowValue),
    Values: Schema_Array(ResultRowValue),
  }).annotate({ identifier: "ResultRow" }),
);

export type ResultRow = typeof ResultRow.Type;

export const InAppMessageBodyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Alignment: Alignment,
    Body: Schema_String,
    TextColor: Schema_String,
  }).annotate({ identifier: "InAppMessageBodyConfig" }),
);

export type InAppMessageBodyConfig = typeof InAppMessageBodyConfig.Type;

export const InAppMessageHeaderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Alignment: Alignment,
    Header: Schema_String,
    TextColor: Schema_String,
  }).annotate({ identifier: "InAppMessageHeaderConfig" }),
);

export type InAppMessageHeaderConfig = typeof InAppMessageHeaderConfig.Type;

export const EndpointMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeliveryStatus: DeliveryStatus,
    MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StatusCode: Schema_Number.check(Schema_isFinite()),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EndpointMessageResult" }),
);

export type EndpointMessageResult = typeof EndpointMessageResult.Type;

export const MessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStatus: DeliveryStatus,
    MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StatusCode: Schema_Number.check(Schema_isFinite()),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MessageResult" }),
);

export type MessageResult = typeof MessageResult.Type;

export const CustomMessageActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryUri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__EndpointTypesElement)),
    ),
    MessageConfig: Schema_optionalKey(
      optionalRestJsonMember(JourneyCustomMessage),
    ),
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CustomMessageActivity" }),
);

export type CustomMessageActivity = typeof CustomMessageActivity.Type;

export const WaitActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    WaitTime: Schema_optionalKey(optionalRestJsonMember(WaitTime)),
  }).annotate({ identifier: "WaitActivity" }),
);

export type WaitActivity = typeof WaitActivity.Type;

export const EmailMessageActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageConfig: Schema_optionalKey(
      optionalRestJsonMember(JourneyEmailMessage),
    ),
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EmailMessageActivity" }),
);

export type EmailMessageActivity = typeof EmailMessageActivity.Type;

export const PushMessageActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageConfig: Schema_optionalKey(
      optionalRestJsonMember(JourneyPushMessage),
    ),
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PushMessageActivity" }),
);

export type PushMessageActivity = typeof PushMessageActivity.Type;

export const RandomSplitActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Branches: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RandomSplitEntry)),
    ),
  }).annotate({ identifier: "RandomSplitActivity" }),
);

export type RandomSplitActivity = typeof RandomSplitActivity.Type;

export const AttributeDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeType: Schema_optionalKey(optionalRestJsonMember(AttributeType)),
    Values: Schema_Array(Schema_String),
  }).annotate({ identifier: "AttributeDimension" }),
);

export type AttributeDimension = typeof AttributeDimension.Type;

export const RecencyDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Duration: Duration,
    RecencyType: RecencyType,
  }).annotate({ identifier: "RecencyDimension" }),
);

export type RecencyDimension = typeof RecencyDimension.Type;

export const SetDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DimensionType: Schema_optionalKey(optionalRestJsonMember(DimensionType)),
    Values: Schema_Array(Schema_String),
  }).annotate({ identifier: "SetDimension" }),
);

export type SetDimension = typeof SetDimension.Type;

export const GPSPointDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Coordinates: GPSCoordinates,
    RangeInKilometers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GPSPointDimension" }),
);

export type GPSPointDimension = typeof GPSPointDimension.Type;

export const OverrideButtonConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ButtonAction: ButtonAction,
      Link: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "OverrideButtonConfiguration" }),
);

export type OverrideButtonConfiguration =
  typeof OverrideButtonConfiguration.Type;

export const DefaultButtonConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackgroundColor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    BorderRadius: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ButtonAction: ButtonAction,
    Link: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Text: Schema_String,
    TextColor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DefaultButtonConfiguration" }),
);

export type DefaultButtonConfiguration = typeof DefaultButtonConfiguration.Type;

export const MapOfEventItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EventItemResponse).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfEventItemResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfEventItemResponse = typeof MapOfEventItemResponse.Type;

export const SimpleEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HtmlPart: Schema_optionalKey(optionalRestJsonMember(SimpleEmailPart)),
    Subject: Schema_optionalKey(optionalRestJsonMember(SimpleEmailPart)),
    TextPart: Schema_optionalKey(optionalRestJsonMember(SimpleEmailPart)),
    Headers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageHeader)),
    ),
  }).annotate({ identifier: "SimpleEmail" }),
);

export type SimpleEmail = typeof SimpleEmail.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppPackageName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AppTitle: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AppVersionCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attributes: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    ClientSdkVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventType: Schema_String,
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOf__double)),
    SdkName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Session: Schema_optionalKey(optionalRestJsonMember(Session)),
    Timestamp: Schema_String,
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateApplicationRequest: CreateApplicationRequest,
  }),
);

export type CreateAppRequest = typeof CreateAppRequest.Type;

export const CreateRecommenderConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreateRecommenderConfiguration: CreateRecommenderConfigurationShape,
    }),
  );

export type CreateRecommenderConfigurationRequest =
  typeof CreateRecommenderConfigurationRequest.Type;

export const CreateSmsTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SMSTemplateRequest: SMSTemplateRequest,
    TemplateName: Schema_String,
  }),
);

export type CreateSmsTemplateRequest = typeof CreateSmsTemplateRequest.Type;

export const UpdateSmsTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateNewVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SMSTemplateRequest: SMSTemplateRequest,
    TemplateName: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateSmsTemplateRequest = typeof UpdateSmsTemplateRequest.Type;

export const CreateVoiceTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String,
    VoiceTemplateRequest: VoiceTemplateRequest,
  }),
);

export type CreateVoiceTemplateRequest = typeof CreateVoiceTemplateRequest.Type;

export const UpdateVoiceTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateNewVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    TemplateName: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VoiceTemplateRequest: VoiceTemplateRequest,
  }),
);

export type UpdateVoiceTemplateRequest = typeof UpdateVoiceTemplateRequest.Type;

export const ApplicationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationResponse)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ApplicationsResponse = typeof ApplicationsResponse.Type;

export const ActivitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(ActivityResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ActivitiesResponse = typeof ActivitiesResponse.Type;

export const ListRecommenderConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Item: Schema_Array(RecommenderConfigurationResponse),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecommenderConfigurationsResponse =
  typeof ListRecommenderConfigurationsResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagsModel: TagsModel,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateRecommenderConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommenderId: Schema_String,
      UpdateRecommenderConfiguration: UpdateRecommenderConfigurationShape,
    }),
  );

export type UpdateRecommenderConfigurationRequest =
  typeof UpdateRecommenderConfigurationRequest.Type;

export const ExportJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(ExportJobResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ExportJobsResponse = typeof ExportJobsResponse.Type;

export const UpdateJourneyStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    JourneyId: Schema_String,
    JourneyStateRequest: JourneyStateRequest,
  }),
);

export type UpdateJourneyStateRequest = typeof UpdateJourneyStateRequest.Type;

export const EndpointResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attributes: Schema_optionalKey(optionalRestJsonMember(MapOfListOf__string)),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    CohortId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Demographic: Schema_optionalKey(
      optionalRestJsonMember(EndpointDemographic),
    ),
    EffectiveDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Location: Schema_optionalKey(optionalRestJsonMember(EndpointLocation)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOf__double)),
    OptOut: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    User: Schema_optionalKey(optionalRestJsonMember(EndpointUser)),
  }),
);

export type EndpointResponse1 = typeof EndpointResponse1.Type;

export const EndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attributes: Schema_optionalKey(optionalRestJsonMember(MapOfListOf__string)),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    CohortId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Demographic: Schema_optionalKey(
      optionalRestJsonMember(EndpointDemographic),
    ),
    EffectiveDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Location: Schema_optionalKey(optionalRestJsonMember(EndpointLocation)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOf__double)),
    OptOut: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    User: Schema_optionalKey(optionalRestJsonMember(EndpointUser)),
  }).annotate({ identifier: "EndpointResponse" }),
);

export type EndpointResponse = typeof EndpointResponse.Type;

export const EndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attributes: Schema_optionalKey(optionalRestJsonMember(MapOfListOf__string)),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    Demographic: Schema_optionalKey(
      optionalRestJsonMember(EndpointDemographic),
    ),
    EffectiveDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Location: Schema_optionalKey(optionalRestJsonMember(EndpointLocation)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOf__double)),
    OptOut: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    User: Schema_optionalKey(optionalRestJsonMember(EndpointUser)),
  }).annotate({ identifier: "EndpointRequest" }),
);

export type EndpointRequest = typeof EndpointRequest.Type;

export const EndpointBatchItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attributes: Schema_optionalKey(optionalRestJsonMember(MapOfListOf__string)),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    Demographic: Schema_optionalKey(
      optionalRestJsonMember(EndpointDemographic),
    ),
    EffectiveDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Location: Schema_optionalKey(optionalRestJsonMember(EndpointLocation)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOf__double)),
    OptOut: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    User: Schema_optionalKey(optionalRestJsonMember(EndpointUser)),
  }).annotate({ identifier: "EndpointBatchItem" }),
);

export type EndpointBatchItem = typeof EndpointBatchItem.Type;

export const PublicEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attributes: Schema_optionalKey(optionalRestJsonMember(MapOfListOf__string)),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    Demographic: Schema_optionalKey(
      optionalRestJsonMember(EndpointDemographic),
    ),
    EffectiveDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Location: Schema_optionalKey(optionalRestJsonMember(EndpointLocation)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOf__double)),
    OptOut: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    User: Schema_optionalKey(optionalRestJsonMember(EndpointUser)),
  }).annotate({ identifier: "PublicEndpoint" }),
);

export type PublicEndpoint = typeof PublicEndpoint.Type;

export const MapOfEndpointSendConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, EndpointSendConfiguration).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "MapOfEndpointSendConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapOfEndpointSendConfiguration =
  typeof MapOfEndpointSendConfiguration.Type;

export const MapOfAddressConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AddressConfiguration).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfAddressConfiguration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfAddressConfiguration = typeof MapOfAddressConfiguration.Type;

export const CreateEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailTemplateRequest: EmailTemplateRequest,
    TemplateName: Schema_String,
  }),
);

export type CreateEmailTemplateRequest = typeof CreateEmailTemplateRequest.Type;

export const UpdateEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateNewVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    EmailTemplateRequest: EmailTemplateRequest,
    TemplateName: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateEmailTemplateRequest = typeof UpdateEmailTemplateRequest.Type;

export const TemplatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(TemplateResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TemplatesResponse = typeof TemplatesResponse.Type;

export const CreateImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    ImportJobRequest: ImportJobRequest,
  }),
);

export type CreateImportJobRequest = typeof CreateImportJobRequest.Type;

export const ImportJobResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CompletedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompletionDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    Definition: ImportJobResource,
    FailedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Failures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Id: Schema_String,
    JobStatus: JobStatus,
    TotalFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_String,
  }),
);

export type ImportJobResponse1 = typeof ImportJobResponse1.Type;

export const ImportJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CompletedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompletionDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_String,
    Definition: ImportJobResource,
    FailedPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Failures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Id: Schema_String,
    JobStatus: JobStatus,
    TotalFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalPieces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_String,
  }).annotate({ identifier: "ImportJobResponse" }),
);

export type ImportJobResponse = typeof ImportJobResponse.Type;

export const ApplicationSettingsResource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      CampaignHook: Schema_optionalKey(optionalRestJsonMember(CampaignHook)),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Limits: Schema_optionalKey(optionalRestJsonMember(CampaignLimits)),
      QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
      JourneyLimits: Schema_optionalKey(
        optionalRestJsonMember(ApplicationSettingsJourneyLimits),
      ),
    }),
);

export type ApplicationSettingsResource =
  typeof ApplicationSettingsResource.Type;

export const WriteApplicationSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CampaignHook: Schema_optionalKey(optionalRestJsonMember(CampaignHook)),
      CloudWatchMetricsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      EventTaggingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Limits: Schema_optionalKey(optionalRestJsonMember(CampaignLimits)),
      QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
      JourneyLimits: Schema_optionalKey(
        optionalRestJsonMember(ApplicationSettingsJourneyLimits),
      ),
    }).annotate({ identifier: "WriteApplicationSettingsRequest" }),
);

export type WriteApplicationSettingsRequest =
  typeof WriteApplicationSettingsRequest.Type;

export const ChannelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Channels: MapOfChannelResponse,
  }),
);

export type ChannelsResponse = typeof ChannelsResponse.Type;

export const JourneyRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(JourneyRunResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type JourneyRunsResponse = typeof JourneyRunsResponse.Type;

export const PushNotificationTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ADM: Schema_optionalKey(
        optionalRestJsonMember(AndroidPushNotificationTemplate),
      ),
      APNS: Schema_optionalKey(
        optionalRestJsonMember(APNSPushNotificationTemplate),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Baidu: Schema_optionalKey(
        optionalRestJsonMember(AndroidPushNotificationTemplate),
      ),
      CreationDate: Schema_String,
      Default: Schema_optionalKey(
        optionalRestJsonMember(DefaultPushNotificationTemplate),
      ),
      DefaultSubstitutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GCM: Schema_optionalKey(
        optionalRestJsonMember(AndroidPushNotificationTemplate),
      ),
      LastModifiedDate: Schema_String,
      RecommenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      TemplateDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TemplateName: Schema_String,
      TemplateType: TemplateType,
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PushNotificationTemplateResponse =
  typeof PushNotificationTemplateResponse.Type;

export const PushNotificationTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ADM: Schema_optionalKey(
        optionalRestJsonMember(AndroidPushNotificationTemplate),
      ),
      APNS: Schema_optionalKey(
        optionalRestJsonMember(APNSPushNotificationTemplate),
      ),
      Baidu: Schema_optionalKey(
        optionalRestJsonMember(AndroidPushNotificationTemplate),
      ),
      Default: Schema_optionalKey(
        optionalRestJsonMember(DefaultPushNotificationTemplate),
      ),
      DefaultSubstitutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GCM: Schema_optionalKey(
        optionalRestJsonMember(AndroidPushNotificationTemplate),
      ),
      RecommenderId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      TemplateDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "PushNotificationTemplateRequest" }),
);

export type PushNotificationTemplateRequest =
  typeof PushNotificationTemplateRequest.Type;

export const SMSMessageActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageConfig: Schema_optionalKey(
      optionalRestJsonMember(JourneySMSMessage),
    ),
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SMSMessageActivity" }),
);

export type SMSMessageActivity = typeof SMSMessageActivity.Type;

export const OpenHours = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EMAIL: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOfOpenHoursRules),
    ),
    SMS: Schema_optionalKey(optionalRestJsonMember(MapOfListOfOpenHoursRules)),
    PUSH: Schema_optionalKey(optionalRestJsonMember(MapOfListOfOpenHoursRules)),
    VOICE: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOfOpenHoursRules),
    ),
    CUSTOM: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOfOpenHoursRules),
    ),
  }).annotate({ identifier: "OpenHours" }),
);

export type OpenHours = typeof OpenHours.Type;

export const BaseKpiResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rows: Schema_Array(ResultRow),
  }).annotate({ identifier: "BaseKpiResult" }),
);

export type BaseKpiResult = typeof BaseKpiResult.Type;

export const MapOfEndpointMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EndpointMessageResult).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfEndpointMessageResult",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfEndpointMessageResult = typeof MapOfEndpointMessageResult.Type;

export const MapOfMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MessageResult).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfMessageResult",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMessageResult = typeof MapOfMessageResult.Type;

export const MapOfAttributeDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeDimension).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfAttributeDimension",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfAttributeDimension = typeof MapOfAttributeDimension.Type;

export const SegmentBehaviors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Recency: Schema_optionalKey(optionalRestJsonMember(RecencyDimension)),
  }).annotate({ identifier: "SegmentBehaviors" }),
);

export type SegmentBehaviors = typeof SegmentBehaviors.Type;

export const SegmentDemographics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppVersion: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    Channel: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    DeviceType: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    Make: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    Model: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    Platform: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
  }).annotate({ identifier: "SegmentDemographics" }),
);

export type SegmentDemographics = typeof SegmentDemographics.Type;

export const SegmentLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    GPSPoint: Schema_optionalKey(optionalRestJsonMember(GPSPointDimension)),
  }).annotate({ identifier: "SegmentLocation" }),
);

export type SegmentLocation = typeof SegmentLocation.Type;

export const InAppMessageButton = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Android: Schema_optionalKey(
      optionalRestJsonMember(OverrideButtonConfiguration),
    ),
    DefaultConfig: Schema_optionalKey(
      optionalRestJsonMember(DefaultButtonConfiguration),
    ),
    IOS: Schema_optionalKey(
      optionalRestJsonMember(OverrideButtonConfiguration),
    ),
    Web: Schema_optionalKey(
      optionalRestJsonMember(OverrideButtonConfiguration),
    ),
  }).annotate({ identifier: "InAppMessageButton" }),
);

export type InAppMessageButton = typeof InAppMessageButton.Type;

export const ItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointItemResponse: Schema_optionalKey(
      optionalRestJsonMember(EndpointItemResponse),
    ),
    EventsItemResponse: Schema_optionalKey(
      optionalRestJsonMember(MapOfEventItemResponse),
    ),
  }).annotate({ identifier: "ItemResponse" }),
);

export type ItemResponse = typeof ItemResponse.Type;

export const EmailMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FeedbackForwardingAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RawEmail: Schema_optionalKey(optionalRestJsonMember(RawEmail)),
    ReplyToAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SimpleEmail: Schema_optionalKey(optionalRestJsonMember(SimpleEmail)),
    Substitutions: Schema_optionalKey(
      optionalRestJsonMember(MapOfListOf__string),
    ),
  }).annotate({ identifier: "EmailMessage" }),
);

export type EmailMessage = typeof EmailMessage.Type;

export const MapOfEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Event).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfEvent",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfEvent = typeof MapOfEvent.Type;

export const EndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(EndpointResponse),
  }),
);

export type EndpointsResponse = typeof EndpointsResponse.Type;

export const UpdateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    EndpointId: Schema_String,
    EndpointRequest: EndpointRequest,
  }),
);

export type UpdateEndpointRequest = typeof UpdateEndpointRequest.Type;

export const EndpointBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(EndpointBatchItem),
  }).annotate({ identifier: "EndpointBatchRequest" }),
);

export type EndpointBatchRequest = typeof EndpointBatchRequest.Type;

export const ImportJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(ImportJobResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ImportJobsResponse = typeof ImportJobsResponse.Type;

export const UpdateApplicationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      WriteApplicationSettingsRequest: WriteApplicationSettingsRequest,
    }),
  );

export type UpdateApplicationSettingsRequest =
  typeof UpdateApplicationSettingsRequest.Type;

export const CreatePushTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PushNotificationTemplateRequest: PushNotificationTemplateRequest,
    TemplateName: Schema_String,
  }),
);

export type CreatePushTemplateRequest = typeof CreatePushTemplateRequest.Type;

export const UpdatePushTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateNewVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    PushNotificationTemplateRequest: PushNotificationTemplateRequest,
    TemplateName: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdatePushTemplateRequest = typeof UpdatePushTemplateRequest.Type;

export const ApplicationDateRangeKpiResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      EndTime: Schema_String.annotate({ format: "date-time" }),
      KpiName: Schema_String,
      KpiResult: BaseKpiResult,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type ApplicationDateRangeKpiResponse =
  typeof ApplicationDateRangeKpiResponse.Type;

export const CampaignDateRangeKpiResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      CampaignId: Schema_String,
      EndTime: Schema_String.annotate({ format: "date-time" }),
      KpiName: Schema_String,
      KpiResult: BaseKpiResult,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CampaignDateRangeKpiResponse =
  typeof CampaignDateRangeKpiResponse.Type;

export const JourneyDateRangeKpiResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      EndTime: Schema_String.annotate({ format: "date-time" }),
      JourneyId: Schema_String,
      KpiName: Schema_String,
      KpiResult: BaseKpiResult,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type JourneyDateRangeKpiResponse =
  typeof JourneyDateRangeKpiResponse.Type;

export const MapOfMapOfEndpointMessageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, MapOfEndpointMessageResult).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "MapOfMapOfEndpointMessageResult",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapOfMapOfEndpointMessageResult =
  typeof MapOfMapOfEndpointMessageResult.Type;

export const MessageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    EndpointResult: Schema_optionalKey(
      optionalRestJsonMember(MapOfEndpointMessageResult),
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Result: Schema_optionalKey(optionalRestJsonMember(MapOfMessageResult)),
  }),
);

export type MessageResponse = typeof MessageResponse.Type;

export const EventDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attributes: Schema_optionalKey(
      optionalRestJsonMember(MapOfAttributeDimension),
    ),
    EventType: Schema_optionalKey(optionalRestJsonMember(SetDimension)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOfMetricDimension)),
  }).annotate({ identifier: "EventDimensions" }),
);

export type EventDimensions = typeof EventDimensions.Type;

export const SegmentDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attributes: Schema_optionalKey(
      optionalRestJsonMember(MapOfAttributeDimension),
    ),
    Behavior: Schema_optionalKey(optionalRestJsonMember(SegmentBehaviors)),
    Demographic: Schema_optionalKey(
      optionalRestJsonMember(SegmentDemographics),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(SegmentLocation)),
    Metrics: Schema_optionalKey(optionalRestJsonMember(MapOfMetricDimension)),
    UserAttributes: Schema_optionalKey(
      optionalRestJsonMember(MapOfAttributeDimension),
    ),
  }).annotate({ identifier: "SegmentDimensions" }),
);

export type SegmentDimensions = typeof SegmentDimensions.Type;

export const InAppMessageContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackgroundColor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    BodyConfig: Schema_optionalKey(
      optionalRestJsonMember(InAppMessageBodyConfig),
    ),
    HeaderConfig: Schema_optionalKey(
      optionalRestJsonMember(InAppMessageHeaderConfig),
    ),
    ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PrimaryBtn: Schema_optionalKey(optionalRestJsonMember(InAppMessageButton)),
    SecondaryBtn: Schema_optionalKey(
      optionalRestJsonMember(InAppMessageButton),
    ),
  }).annotate({ identifier: "InAppMessageContent" }),
);

export type InAppMessageContent = typeof InAppMessageContent.Type;

export const MapOfItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ItemResponse).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfItemResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfItemResponse = typeof MapOfItemResponse.Type;

export const DirectMessageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ADMMessage: Schema_optionalKey(optionalRestJsonMember(ADMMessage)),
    APNSMessage: Schema_optionalKey(optionalRestJsonMember(APNSMessage)),
    BaiduMessage: Schema_optionalKey(optionalRestJsonMember(BaiduMessage)),
    DefaultMessage: Schema_optionalKey(optionalRestJsonMember(DefaultMessage)),
    DefaultPushNotificationMessage: Schema_optionalKey(
      optionalRestJsonMember(DefaultPushNotificationMessage),
    ),
    EmailMessage: Schema_optionalKey(optionalRestJsonMember(EmailMessage)),
    GCMMessage: Schema_optionalKey(optionalRestJsonMember(GCMMessage)),
    SMSMessage: Schema_optionalKey(optionalRestJsonMember(SMSMessage)),
    VoiceMessage: Schema_optionalKey(optionalRestJsonMember(VoiceMessage)),
  }).annotate({ identifier: "DirectMessageConfiguration" }),
);

export type DirectMessageConfiguration = typeof DirectMessageConfiguration.Type;

export const EventsBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: PublicEndpoint,
    Events: MapOfEvent,
  }).annotate({ identifier: "EventsBatch" }),
);

export type EventsBatch = typeof EventsBatch.Type;

export const UpdateEndpointsBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      EndpointBatchRequest: EndpointBatchRequest,
    }),
);

export type UpdateEndpointsBatchRequest =
  typeof UpdateEndpointsBatchRequest.Type;

export const SendUsersMessageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Result: Schema_optionalKey(
      optionalRestJsonMember(MapOfMapOfEndpointMessageResult),
    ),
  }),
);

export type SendUsersMessageResponse = typeof SendUsersMessageResponse.Type;

export const CampaignEventFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: EventDimensions,
    FilterType: FilterType,
  }).annotate({ identifier: "CampaignEventFilter" }),
);

export type CampaignEventFilter = typeof CampaignEventFilter.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: EventDimensions,
    FilterType: FilterType,
  }).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = typeof EventFilter.Type;

export const EventCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_optionalKey(optionalRestJsonMember(EventDimensions)),
    MessageActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EventCondition" }),
);

export type EventCondition = typeof EventCondition.Type;

export const SegmentGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentDimensions)),
    ),
    SourceSegments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentReference)),
    ),
    SourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
    Type: Schema_optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "SegmentGroup" }),
);

export type SegmentGroup = typeof SegmentGroup.Type;

export const InAppTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InAppMessageContent)),
    ),
    CreationDate: Schema_String,
    CustomConfig: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    LastModifiedDate: Schema_String,
    Layout: Schema_optionalKey(optionalRestJsonMember(Layout)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TemplateName: Schema_String,
    TemplateType: TemplateType,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InAppTemplateResponse = typeof InAppTemplateResponse.Type;

export const InAppTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InAppMessageContent)),
    ),
    CustomConfig: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Layout: Schema_optionalKey(optionalRestJsonMember(Layout)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "InAppTemplateRequest" }),
);

export type InAppTemplateRequest = typeof InAppTemplateRequest.Type;

export const CampaignInAppMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InAppMessageContent)),
    ),
    CustomConfig: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Layout: Schema_optionalKey(optionalRestJsonMember(Layout)),
  }).annotate({ identifier: "CampaignInAppMessage" }),
);

export type CampaignInAppMessage = typeof CampaignInAppMessage.Type;

export const InAppMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InAppMessageContent)),
    ),
    CustomConfig: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Layout: Schema_optionalKey(optionalRestJsonMember(Layout)),
  }).annotate({ identifier: "InAppMessage" }),
);

export type InAppMessage = typeof InAppMessage.Type;

export const EventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(optionalRestJsonMember(MapOfItemResponse)),
  }),
);

export type EventsResponse = typeof EventsResponse.Type;

export const MessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Addresses: Schema_optionalKey(
      optionalRestJsonMember(MapOfAddressConfiguration),
    ),
    Context: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Endpoints: Schema_optionalKey(
      optionalRestJsonMember(MapOfEndpointSendConfiguration),
    ),
    MessageConfiguration: DirectMessageConfiguration,
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TraceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MessageRequest" }),
);

export type MessageRequest = typeof MessageRequest.Type;

export const SendUsersMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Context: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    MessageConfiguration: DirectMessageConfiguration,
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TraceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Users: MapOfEndpointSendConfiguration,
  }).annotate({ identifier: "SendUsersMessageRequest" }),
);

export type SendUsersMessageRequest = typeof SendUsersMessageRequest.Type;

export const MapOfEventsBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EventsBatch).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfEventsBatch",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfEventsBatch = typeof MapOfEventsBatch.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventFilter: Schema_optionalKey(
      optionalRestJsonMember(CampaignEventFilter),
    ),
    Frequency: Schema_optionalKey(optionalRestJsonMember(Frequency)),
    IsLocalTime: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
    StartTime: Schema_String,
    Timezone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const InAppCampaignSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventFilter: Schema_optionalKey(
      optionalRestJsonMember(CampaignEventFilter),
    ),
    QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
  }).annotate({ identifier: "InAppCampaignSchedule" }),
);

export type InAppCampaignSchedule = typeof InAppCampaignSchedule.Type;

export const EventStartCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventFilter: Schema_optionalKey(optionalRestJsonMember(EventFilter)),
    SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EventStartCondition" }),
);

export type EventStartCondition = typeof EventStartCondition.Type;

export const SimpleCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventCondition: Schema_optionalKey(optionalRestJsonMember(EventCondition)),
    SegmentCondition: Schema_optionalKey(
      optionalRestJsonMember(SegmentCondition),
    ),
    segmentDimensions: Schema_optionalKey(
      optionalRestJsonMember(SegmentDimensions),
    ),
  }).annotate({ identifier: "SimpleCondition" }),
);

export type SimpleCondition = typeof SimpleCondition.Type;

export const SegmentGroupList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentGroup)),
    ),
    Include: Schema_optionalKey(optionalRestJsonMember(Include)),
  }).annotate({ identifier: "SegmentGroupList" }),
);

export type SegmentGroupList = typeof SegmentGroupList.Type;

export const CreateInAppTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InAppTemplateRequest: InAppTemplateRequest,
    TemplateName: Schema_String,
  }),
);

export type CreateInAppTemplateRequest = typeof CreateInAppTemplateRequest.Type;

export const UpdateInAppTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateNewVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    InAppTemplateRequest: InAppTemplateRequest,
    TemplateName: Schema_String,
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateInAppTemplateRequest = typeof UpdateInAppTemplateRequest.Type;

export const MessageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ADMMessage: Schema_optionalKey(optionalRestJsonMember(Message)),
    APNSMessage: Schema_optionalKey(optionalRestJsonMember(Message)),
    BaiduMessage: Schema_optionalKey(optionalRestJsonMember(Message)),
    CustomMessage: Schema_optionalKey(
      optionalRestJsonMember(CampaignCustomMessage),
    ),
    DefaultMessage: Schema_optionalKey(optionalRestJsonMember(Message)),
    EmailMessage: Schema_optionalKey(
      optionalRestJsonMember(CampaignEmailMessage),
    ),
    GCMMessage: Schema_optionalKey(optionalRestJsonMember(Message)),
    SMSMessage: Schema_optionalKey(optionalRestJsonMember(CampaignSmsMessage)),
    InAppMessage: Schema_optionalKey(
      optionalRestJsonMember(CampaignInAppMessage),
    ),
  }).annotate({ identifier: "MessageConfiguration" }),
);

export type MessageConfiguration = typeof MessageConfiguration.Type;

export const SendMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    MessageRequest: MessageRequest,
  }),
);

export type SendMessagesRequest = typeof SendMessagesRequest.Type;

export const SendUsersMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SendUsersMessageRequest: SendUsersMessageRequest,
  }),
);

export type SendUsersMessagesRequest = typeof SendUsersMessagesRequest.Type;

export const EventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchItem: MapOfEventsBatch,
  }).annotate({ identifier: "EventsRequest" }),
);

export type EventsRequest = typeof EventsRequest.Type;

export const InAppMessageCampaign = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CampaignId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DailyCap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InAppMessage: Schema_optionalKey(optionalRestJsonMember(InAppMessage)),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Schedule: Schema_optionalKey(optionalRestJsonMember(InAppCampaignSchedule)),
    SessionCap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalCap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TreatmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InAppMessageCampaign" }),
);

export type InAppMessageCampaign = typeof InAppMessageCampaign.Type;

export const StartCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventStartCondition: Schema_optionalKey(
      optionalRestJsonMember(EventStartCondition),
    ),
    SegmentStartCondition: Schema_optionalKey(
      optionalRestJsonMember(SegmentCondition),
    ),
  }).annotate({ identifier: "StartCondition" }),
);

export type StartCondition = typeof StartCondition.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Conditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SimpleCondition)),
    ),
    Operator: Schema_optionalKey(optionalRestJsonMember(Operator)),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const MultiConditionalBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Condition: Schema_optionalKey(optionalRestJsonMember(SimpleCondition)),
    NextActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MultiConditionalBranch" }),
);

export type MultiConditionalBranch = typeof MultiConditionalBranch.Type;

export const SegmentResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    Arn: Schema_String,
    CreationDate: Schema_String,
    Dimensions: Schema_optionalKey(optionalRestJsonMember(SegmentDimensions)),
    Id: Schema_String,
    ImportDefinition: Schema_optionalKey(
      optionalRestJsonMember(SegmentImportResource),
    ),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentGroups: Schema_optionalKey(optionalRestJsonMember(SegmentGroupList)),
    SegmentType: SegmentType,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SegmentResponse1 = typeof SegmentResponse1.Type;

export const WriteSegmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_optionalKey(optionalRestJsonMember(SegmentDimensions)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentGroups: Schema_optionalKey(optionalRestJsonMember(SegmentGroupList)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }).annotate({ identifier: "WriteSegmentRequest" }),
);

export type WriteSegmentRequest = typeof WriteSegmentRequest.Type;

export const SegmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    Arn: Schema_String,
    CreationDate: Schema_String,
    Dimensions: Schema_optionalKey(optionalRestJsonMember(SegmentDimensions)),
    Id: Schema_String,
    ImportDefinition: Schema_optionalKey(
      optionalRestJsonMember(SegmentImportResource),
    ),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentGroups: Schema_optionalKey(optionalRestJsonMember(SegmentGroupList)),
    SegmentType: SegmentType,
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SegmentResponse" }),
);

export type SegmentResponse = typeof SegmentResponse.Type;

export const TreatmentResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomDeliveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomDeliveryConfiguration),
    ),
    Id: Schema_String,
    MessageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MessageConfiguration),
    ),
    Schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    SizePercent: Schema_Number.check(Schema_isFinite()),
    State: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TreatmentDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TreatmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TreatmentResource" }),
);

export type TreatmentResource = typeof TreatmentResource.Type;

export const WriteTreatmentResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomDeliveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomDeliveryConfiguration),
    ),
    MessageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MessageConfiguration),
    ),
    Schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    SizePercent: Schema_Number.check(Schema_isFinite()),
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TreatmentDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TreatmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WriteTreatmentResource" }),
);

export type WriteTreatmentResource = typeof WriteTreatmentResource.Type;

export const PutEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    EventsRequest: EventsRequest,
  }),
);

export type PutEventsRequest = typeof PutEventsRequest.Type;

export const InAppMessagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InAppMessageCampaigns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InAppMessageCampaign)),
    ),
  }),
);

export type InAppMessagesResponse = typeof InAppMessagesResponse.Type;

export const ConditionalSplitActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    EvaluationWaitTime: Schema_optionalKey(optionalRestJsonMember(WaitTime)),
    FalseActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TrueActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConditionalSplitActivity" }),
);

export type ConditionalSplitActivity = typeof ConditionalSplitActivity.Type;

export const MultiConditionalSplitActivity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Branches: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MultiConditionalBranch)),
      ),
      DefaultActivity: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      EvaluationWaitTime: Schema_optionalKey(optionalRestJsonMember(WaitTime)),
    }).annotate({ identifier: "MultiConditionalSplitActivity" }),
);

export type MultiConditionalSplitActivity =
  typeof MultiConditionalSplitActivity.Type;

export const CreateSegmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    WriteSegmentRequest: WriteSegmentRequest,
  }),
);

export type CreateSegmentRequest = typeof CreateSegmentRequest.Type;

export const UpdateSegmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SegmentId: Schema_String,
    WriteSegmentRequest: WriteSegmentRequest,
  }),
);

export type UpdateSegmentRequest = typeof UpdateSegmentRequest.Type;

export const SegmentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(SegmentResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SegmentsResponse = typeof SegmentsResponse.Type;

export const CampaignResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdditionalTreatments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TreatmentResource)),
    ),
    ApplicationId: Schema_String,
    Arn: Schema_String,
    CreationDate: Schema_String,
    CustomDeliveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomDeliveryConfiguration),
    ),
    DefaultState: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HoldoutPercent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Hook: Schema_optionalKey(optionalRestJsonMember(CampaignHook)),
    Id: Schema_String,
    IsPaused: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedDate: Schema_String,
    Limits: Schema_optionalKey(optionalRestJsonMember(CampaignLimits)),
    MessageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MessageConfiguration),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    SegmentId: Schema_String,
    SegmentVersion: Schema_Number.check(Schema_isFinite()),
    State: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TreatmentDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TreatmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type CampaignResponse1 = typeof CampaignResponse1.Type;

export const CampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdditionalTreatments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TreatmentResource)),
    ),
    ApplicationId: Schema_String,
    Arn: Schema_String,
    CreationDate: Schema_String,
    CustomDeliveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomDeliveryConfiguration),
    ),
    DefaultState: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HoldoutPercent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Hook: Schema_optionalKey(optionalRestJsonMember(CampaignHook)),
    Id: Schema_String,
    IsPaused: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LastModifiedDate: Schema_String,
    Limits: Schema_optionalKey(optionalRestJsonMember(CampaignLimits)),
    MessageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MessageConfiguration),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    SegmentId: Schema_String,
    SegmentVersion: Schema_Number.check(Schema_isFinite()),
    State: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TreatmentDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TreatmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CampaignResponse" }),
);

export type CampaignResponse = typeof CampaignResponse.Type;

export const WriteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdditionalTreatments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WriteTreatmentResource)),
    ),
    CustomDeliveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomDeliveryConfiguration),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HoldoutPercent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Hook: Schema_optionalKey(optionalRestJsonMember(CampaignHook)),
    IsPaused: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Limits: Schema_optionalKey(optionalRestJsonMember(CampaignLimits)),
    MessageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MessageConfiguration),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    TemplateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateConfiguration),
    ),
    TreatmentDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TreatmentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "WriteCampaignRequest" }),
);

export type WriteCampaignRequest = typeof WriteCampaignRequest.Type;

export const Activity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CUSTOM: Schema_optionalKey(optionalRestJsonMember(CustomMessageActivity)),
    ConditionalSplit: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSplitActivity),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EMAIL: Schema_optionalKey(optionalRestJsonMember(EmailMessageActivity)),
    Holdout: Schema_optionalKey(optionalRestJsonMember(HoldoutActivity)),
    MultiCondition: Schema_optionalKey(
      optionalRestJsonMember(MultiConditionalSplitActivity),
    ),
    PUSH: Schema_optionalKey(optionalRestJsonMember(PushMessageActivity)),
    RandomSplit: Schema_optionalKey(
      optionalRestJsonMember(RandomSplitActivity),
    ),
    SMS: Schema_optionalKey(optionalRestJsonMember(SMSMessageActivity)),
    Wait: Schema_optionalKey(optionalRestJsonMember(WaitActivity)),
    ContactCenter: Schema_optionalKey(
      optionalRestJsonMember(ContactCenterActivity),
    ),
  }).annotate({ identifier: "Activity" }),
);

export type Activity = typeof Activity.Type;

export const CampaignsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(CampaignResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CampaignsResponse = typeof CampaignsResponse.Type;

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    WriteCampaignRequest: WriteCampaignRequest,
  }),
);

export type CreateCampaignRequest = typeof CreateCampaignRequest.Type;

export const UpdateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    CampaignId: Schema_String,
    WriteCampaignRequest: WriteCampaignRequest,
  }),
);

export type UpdateCampaignRequest = typeof UpdateCampaignRequest.Type;

export const MapOfActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Activity).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOfActivity",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfActivity = typeof MapOfActivity.Type;

export const JourneyResponse1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Activities: Schema_optionalKey(optionalRestJsonMember(MapOfActivity)),
    ApplicationId: Schema_String,
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_String,
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Limits: Schema_optionalKey(optionalRestJsonMember(JourneyLimits)),
    LocalTime: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Name: Schema_String,
    QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
    RefreshFrequency: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schedule: Schema_optionalKey(optionalRestJsonMember(JourneySchedule)),
    StartActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartCondition: Schema_optionalKey(optionalRestJsonMember(StartCondition)),
    State: Schema_optionalKey(optionalRestJsonMember(State)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    WaitForQuietTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RefreshOnSegmentUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    JourneyChannelSettings: Schema_optionalKey(
      optionalRestJsonMember(JourneyChannelSettings),
    ),
    SendingSchedule: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OpenHours: Schema_optionalKey(optionalRestJsonMember(OpenHours)),
    ClosedDays: Schema_optionalKey(optionalRestJsonMember(ClosedDays)),
    TimezoneEstimationMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__TimezoneEstimationMethodsElement)),
    ),
  }),
);

export type JourneyResponse1 = typeof JourneyResponse1.Type;

export const WriteJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Activities: Schema_optionalKey(optionalRestJsonMember(MapOfActivity)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Limits: Schema_optionalKey(optionalRestJsonMember(JourneyLimits)),
    LocalTime: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Name: Schema_String,
    QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
    RefreshFrequency: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schedule: Schema_optionalKey(optionalRestJsonMember(JourneySchedule)),
    StartActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartCondition: Schema_optionalKey(optionalRestJsonMember(StartCondition)),
    State: Schema_optionalKey(optionalRestJsonMember(State)),
    WaitForQuietTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RefreshOnSegmentUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    JourneyChannelSettings: Schema_optionalKey(
      optionalRestJsonMember(JourneyChannelSettings),
    ),
    SendingSchedule: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OpenHours: Schema_optionalKey(optionalRestJsonMember(OpenHours)),
    ClosedDays: Schema_optionalKey(optionalRestJsonMember(ClosedDays)),
    TimezoneEstimationMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__TimezoneEstimationMethodsElement)),
    ),
  }).annotate({ identifier: "WriteJourneyRequest" }),
);

export type WriteJourneyRequest = typeof WriteJourneyRequest.Type;

export const JourneyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Activities: Schema_optionalKey(optionalRestJsonMember(MapOfActivity)),
    ApplicationId: Schema_String,
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_String,
    LastModifiedDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Limits: Schema_optionalKey(optionalRestJsonMember(JourneyLimits)),
    LocalTime: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Name: Schema_String,
    QuietTime: Schema_optionalKey(optionalRestJsonMember(QuietTime)),
    RefreshFrequency: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schedule: Schema_optionalKey(optionalRestJsonMember(JourneySchedule)),
    StartActivity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartCondition: Schema_optionalKey(optionalRestJsonMember(StartCondition)),
    State: Schema_optionalKey(optionalRestJsonMember(State)),
    tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    WaitForQuietTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RefreshOnSegmentUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    JourneyChannelSettings: Schema_optionalKey(
      optionalRestJsonMember(JourneyChannelSettings),
    ),
    SendingSchedule: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OpenHours: Schema_optionalKey(optionalRestJsonMember(OpenHours)),
    ClosedDays: Schema_optionalKey(optionalRestJsonMember(ClosedDays)),
    TimezoneEstimationMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__TimezoneEstimationMethodsElement)),
    ),
  }).annotate({ identifier: "JourneyResponse" }),
);

export type JourneyResponse = typeof JourneyResponse.Type;

export const CreateJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    WriteJourneyRequest: WriteJourneyRequest,
  }),
);

export type CreateJourneyRequest = typeof CreateJourneyRequest.Type;

export const UpdateJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    JourneyId: Schema_String,
    WriteJourneyRequest: WriteJourneyRequest,
  }),
);

export type UpdateJourneyRequest = typeof UpdateJourneyRequest.Type;

export const JourneysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Item: Schema_Array(JourneyResponse),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type JourneysResponse = typeof JourneysResponse.Type;
