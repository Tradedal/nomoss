import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Literal as FxSchema_Literal,
  requiredKey as FxSchema_requiredKey,
  Struct as FxSchema_Struct,
  toCodecStringTree as FxSchema_toCodecStringTree,
  toTaggedUnion as FxSchema_toTaggedUnion,
  Union as FxSchema_Union,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ActionReviewEvent as Schemas_ActionReviewEvent,
  AssociatePermissionRequest as Schemas_AssociatePermissionRequest,
  AssociatePermissionResponseContent as Schemas_AssociatePermissionResponseContent,
  AuthChallengeRequestEvent as Schemas_AuthChallengeRequestEvent,
  BatchDeleteDocumentRequest as Schemas_BatchDeleteDocumentRequest,
  BatchDeleteDocumentResponseContent as Schemas_BatchDeleteDocumentResponseContent,
  BatchPutDocumentRequest as Schemas_BatchPutDocumentRequest,
  BatchPutDocumentResponseContent as Schemas_BatchPutDocumentResponseContent,
  CancelSubscriptionRequest as Schemas_CancelSubscriptionRequest,
  CancelSubscriptionResponseContent as Schemas_CancelSubscriptionResponseContent,
  ChatInput as Schemas_ChatInput,
  ChatOutput as Schemas_ChatOutput,
  ChatSyncInput as Schemas_ChatSyncInput,
  ChatSyncResponseContent as Schemas_ChatSyncResponseContent,
  CheckDocumentAccessRequest as Schemas_CheckDocumentAccessRequest,
  CheckDocumentAccessResponseContent as Schemas_CheckDocumentAccessResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAnonymousWebExperienceUrlRequest as Schemas_CreateAnonymousWebExperienceUrlRequest,
  CreateAnonymousWebExperienceUrlResponseContent as Schemas_CreateAnonymousWebExperienceUrlResponseContent,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateChatResponseConfigurationRequest as Schemas_CreateChatResponseConfigurationRequest,
  CreateChatResponseConfigurationResponseContent as Schemas_CreateChatResponseConfigurationResponseContent,
  CreateDataAccessorRequest as Schemas_CreateDataAccessorRequest,
  CreateDataAccessorResponseContent as Schemas_CreateDataAccessorResponseContent,
  CreateDataSourceRequest as Schemas_CreateDataSourceRequest,
  CreateDataSourceResponseContent as Schemas_CreateDataSourceResponseContent,
  CreateIndexRequest as Schemas_CreateIndexRequest,
  CreateIndexResponseContent as Schemas_CreateIndexResponseContent,
  CreatePluginRequest as Schemas_CreatePluginRequest,
  CreatePluginResponseContent as Schemas_CreatePluginResponseContent,
  CreateRetrieverRequest as Schemas_CreateRetrieverRequest,
  CreateRetrieverResponseContent as Schemas_CreateRetrieverResponseContent,
  CreateSubscriptionRequest as Schemas_CreateSubscriptionRequest,
  CreateSubscriptionResponseContent as Schemas_CreateSubscriptionResponseContent,
  CreateUserRequest as Schemas_CreateUserRequest,
  CreateWebExperienceRequest as Schemas_CreateWebExperienceRequest,
  CreateWebExperienceResponseContent as Schemas_CreateWebExperienceResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteAttachmentRequest as Schemas_DeleteAttachmentRequest,
  DeleteChatControlsConfigurationRequest as Schemas_DeleteChatControlsConfigurationRequest,
  DeleteChatResponseConfigurationRequest as Schemas_DeleteChatResponseConfigurationRequest,
  DeleteConversationRequest as Schemas_DeleteConversationRequest,
  DeleteDataAccessorRequest as Schemas_DeleteDataAccessorRequest,
  DeleteDataSourceRequest as Schemas_DeleteDataSourceRequest,
  DeleteGroupRequest as Schemas_DeleteGroupRequest,
  DeleteIndexRequest as Schemas_DeleteIndexRequest,
  DeletePluginRequest as Schemas_DeletePluginRequest,
  DeleteRetrieverRequest as Schemas_DeleteRetrieverRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DeleteWebExperienceRequest as Schemas_DeleteWebExperienceRequest,
  DisassociatePermissionRequest as Schemas_DisassociatePermissionRequest,
  ExternalResourceException as Schemas_ExternalResourceException,
  FailedAttachmentEvent as Schemas_FailedAttachmentEvent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetChatControlsConfigurationRequest as Schemas_GetChatControlsConfigurationRequest,
  GetChatControlsConfigurationResponseContent as Schemas_GetChatControlsConfigurationResponseContent,
  GetChatResponseConfigurationRequest as Schemas_GetChatResponseConfigurationRequest,
  GetChatResponseConfigurationResponseContent as Schemas_GetChatResponseConfigurationResponseContent,
  GetDataAccessorRequest as Schemas_GetDataAccessorRequest,
  GetDataAccessorResponseContent as Schemas_GetDataAccessorResponseContent,
  GetDataSourceRequest as Schemas_GetDataSourceRequest,
  GetDataSourceResponseContent as Schemas_GetDataSourceResponseContent,
  GetDocumentContentRequest as Schemas_GetDocumentContentRequest,
  GetDocumentContentResponseContent as Schemas_GetDocumentContentResponseContent,
  GetGroupRequest as Schemas_GetGroupRequest,
  GetGroupResponseContent as Schemas_GetGroupResponseContent,
  GetIndexRequest as Schemas_GetIndexRequest,
  GetIndexResponseContent as Schemas_GetIndexResponseContent,
  GetMediaRequest as Schemas_GetMediaRequest,
  GetMediaResponseContent as Schemas_GetMediaResponseContent,
  GetPluginRequest as Schemas_GetPluginRequest,
  GetPluginResponseContent as Schemas_GetPluginResponseContent,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetRetrieverRequest as Schemas_GetRetrieverRequest,
  GetRetrieverResponseContent as Schemas_GetRetrieverResponseContent,
  GetUserRequest as Schemas_GetUserRequest,
  GetUserResponseContent as Schemas_GetUserResponseContent,
  GetWebExperienceRequest as Schemas_GetWebExperienceRequest,
  GetWebExperienceResponseContent as Schemas_GetWebExperienceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  LicenseNotFoundException as Schemas_LicenseNotFoundException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListAttachmentsRequest as Schemas_ListAttachmentsRequest,
  ListAttachmentsResponseContent as Schemas_ListAttachmentsResponseContent,
  ListChatResponseConfigurationsRequest as Schemas_ListChatResponseConfigurationsRequest,
  ListChatResponseConfigurationsResponseContent as Schemas_ListChatResponseConfigurationsResponseContent,
  ListConversationsRequest as Schemas_ListConversationsRequest,
  ListConversationsResponseContent as Schemas_ListConversationsResponseContent,
  ListDataAccessorsRequest as Schemas_ListDataAccessorsRequest,
  ListDataAccessorsResponseContent as Schemas_ListDataAccessorsResponseContent,
  ListDataSourceSyncJobsRequest as Schemas_ListDataSourceSyncJobsRequest,
  ListDataSourceSyncJobsResponseContent as Schemas_ListDataSourceSyncJobsResponseContent,
  ListDataSourcesRequest as Schemas_ListDataSourcesRequest,
  ListDataSourcesResponseContent as Schemas_ListDataSourcesResponseContent,
  ListDocumentsRequest as Schemas_ListDocumentsRequest,
  ListDocumentsResponseContent as Schemas_ListDocumentsResponseContent,
  ListGroupsRequest as Schemas_ListGroupsRequest,
  ListGroupsResponseContent as Schemas_ListGroupsResponseContent,
  ListIndicesRequest as Schemas_ListIndicesRequest,
  ListIndicesResponseContent as Schemas_ListIndicesResponseContent,
  ListMessagesRequest as Schemas_ListMessagesRequest,
  ListMessagesResponseContent as Schemas_ListMessagesResponseContent,
  ListPluginActionsRequest as Schemas_ListPluginActionsRequest,
  ListPluginActionsResponseContent as Schemas_ListPluginActionsResponseContent,
  ListPluginsRequest as Schemas_ListPluginsRequest,
  ListPluginsResponseContent as Schemas_ListPluginsResponseContent,
  ListPluginTypeActionsRequest as Schemas_ListPluginTypeActionsRequest,
  ListPluginTypeActionsResponseContent as Schemas_ListPluginTypeActionsResponseContent,
  ListPluginTypeMetadataRequest as Schemas_ListPluginTypeMetadataRequest,
  ListPluginTypeMetadataResponseContent as Schemas_ListPluginTypeMetadataResponseContent,
  ListRetrieversRequest as Schemas_ListRetrieversRequest,
  ListRetrieversResponseContent as Schemas_ListRetrieversResponseContent,
  ListSubscriptionsRequest as Schemas_ListSubscriptionsRequest,
  ListSubscriptionsResponseContent as Schemas_ListSubscriptionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWebExperiencesRequest as Schemas_ListWebExperiencesRequest,
  ListWebExperiencesResponseContent as Schemas_ListWebExperiencesResponseContent,
  MediaTooLargeException as Schemas_MediaTooLargeException,
  MetadataEvent as Schemas_MetadataEvent,
  PutFeedbackRequest as Schemas_PutFeedbackRequest,
  PutGroupRequest as Schemas_PutGroupRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchRelevantContentRequest as Schemas_SearchRelevantContentRequest,
  SearchRelevantContentResponseContent as Schemas_SearchRelevantContentResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDataSourceSyncJobRequest as Schemas_StartDataSourceSyncJobRequest,
  StartDataSourceSyncJobResponseContent as Schemas_StartDataSourceSyncJobResponseContent,
  StopDataSourceSyncJobRequest as Schemas_StopDataSourceSyncJobRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TextOutputEvent as Schemas_TextOutputEvent,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateChatControlsConfigurationRequest as Schemas_UpdateChatControlsConfigurationRequest,
  UpdateChatResponseConfigurationRequest as Schemas_UpdateChatResponseConfigurationRequest,
  UpdateDataAccessorRequest as Schemas_UpdateDataAccessorRequest,
  UpdateDataSourceRequest as Schemas_UpdateDataSourceRequest,
  UpdateIndexRequest as Schemas_UpdateIndexRequest,
  UpdatePluginRequest as Schemas_UpdatePluginRequest,
  UpdateRetrieverRequest as Schemas_UpdateRetrieverRequest,
  UpdateSubscriptionRequest as Schemas_UpdateSubscriptionRequest,
  UpdateSubscriptionResponseContent as Schemas_UpdateSubscriptionResponseContent,
  UpdateUserRequest as Schemas_UpdateUserRequest,
  UpdateUserResponseContent as Schemas_UpdateUserResponseContent,
  UpdateWebExperienceRequest as Schemas_UpdateWebExperienceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const qBusinessService: AwsServiceDefinition = {
  service: "com.amazonaws.qbusiness#ExpertQ",
  version: "2023-11-27",
  protocol: "restJson1",
  signingName: "qbusiness",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://qbusiness.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://qbusiness.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://qbusiness.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://qbusiness.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://qbusiness.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://qbusiness.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://qbusiness-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://qbusiness-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://qbusiness-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://qbusiness-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://qbusiness-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://qbusiness-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const qBusinessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const qBusinessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const qBusinessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const qBusinessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const qBusinessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const qBusinessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const qBusinessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const qBusinessErrorExternalResourceException = {
  name: "ExternalResourceException",
  retryable: null,
  schema: Schemas_ExternalResourceException,
};

const qBusinessErrorLicenseNotFoundException = {
  name: "LicenseNotFoundException",
  retryable: null,
  schema: Schemas_LicenseNotFoundException,
};

const qBusinessErrorMediaTooLargeException = {
  name: "MediaTooLargeException",
  retryable: null,
  schema: Schemas_MediaTooLargeException,
};

const associatePermissionOperation = () =>
  ({
    name: "AssociatePermission",
    method: "POST",
    path: "/applications/:applicationId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociatePermissionRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_AssociatePermissionRequest.mapFields(
        FxStruct_pick(["principal", "statementId", "conditions", "actions"]),
      ),
    },
    input: Schemas_AssociatePermissionRequest,
    output: Schemas_AssociatePermissionResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const batchDeleteDocumentOperation = () =>
  ({
    name: "BatchDeleteDocument",
    method: "POST",
    path: "/applications/:applicationId/indices/:indexId/documents/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteDocumentRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      payload: Schemas_BatchDeleteDocumentRequest.mapFields(
        FxStruct_pick(["documents", "dataSourceSyncId"]),
      ),
    },
    input: Schemas_BatchDeleteDocumentRequest,
    output: Schemas_BatchDeleteDocumentResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const batchPutDocumentOperation = () =>
  ({
    name: "BatchPutDocument",
    method: "POST",
    path: "/applications/:applicationId/indices/:indexId/documents",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchPutDocumentRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      payload: Schemas_BatchPutDocumentRequest.mapFields(
        FxStruct_pick(["documents", "roleArn", "dataSourceSyncId"]),
      ),
    },
    input: Schemas_BatchPutDocumentRequest,
    output: Schemas_BatchPutDocumentResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const cancelSubscriptionOperation = () =>
  ({
    name: "CancelSubscription",
    method: "DELETE",
    path: "/applications/:applicationId/subscriptions/:subscriptionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelSubscriptionRequest.mapFields(
        FxStruct_pick(["applicationId", "subscriptionId"]),
      ),
    },
    input: Schemas_CancelSubscriptionRequest,
    output: Schemas_CancelSubscriptionResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const chatOperation = () =>
  ({
    name: "Chat",
    httpVersion: "h2",
    method: "POST",
    path: "/applications/:applicationId/conversations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ChatInput.mapFields(FxStruct_pick(["applicationId"])),
      query: Schemas_ChatInput.mapFields(
        FxStruct_pick([
          "userGroups",
          "conversationId",
          "clientToken",
          "parentMessageId",
          "userId",
        ]),
      ),
      streamPayload: {
        member: "inputStream",
        input: Schemas_ChatInput,
        events: FxSchema_requiredKey(Schemas_ChatInput.fields.inputStream)
          .event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_ChatInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_ChatOutput.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
      ),
    ),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorExternalResourceException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const chatSyncOperation = () =>
  ({
    name: "ChatSync",
    method: "POST",
    path: "/applications/:applicationId/conversations?sync",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ChatSyncInput.mapFields(FxStruct_pick(["applicationId"])),
      query: Schemas_ChatSyncInput.mapFields(
        FxStruct_pick(["userId", "userGroups"]),
      ),
      payload: Schemas_ChatSyncInput.mapFields(
        FxStruct_pick([
          "attachments",
          "actionExecution",
          "conversationId",
          "clientToken",
          "attributeFilter",
          "userMessage",
          "chatMode",
          "authChallengeResponse",
          "chatModeConfiguration",
          "parentMessageId",
        ]),
      ),
    },
    input: Schemas_ChatSyncInput,
    output: Schemas_ChatSyncResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorExternalResourceException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const checkDocumentAccessOperation = () =>
  ({
    name: "CheckDocumentAccess",
    method: "GET",
    path: "/applications/:applicationId/index/:indexId/users/:userId/documents/:documentId/check-document-access",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CheckDocumentAccessRequest.mapFields(
        FxStruct_pick(["indexId", "documentId", "applicationId", "userId"]),
      ),
      query: Schemas_CheckDocumentAccessRequest.mapFields(
        FxStruct_pick(["dataSourceId"]),
      ),
    },
    input: Schemas_CheckDocumentAccessRequest,
    output: Schemas_CheckDocumentAccessResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createAnonymousWebExperienceUrlOperation = () =>
  ({
    name: "CreateAnonymousWebExperienceUrl",
    method: "POST",
    path: "/applications/:applicationId/experiences/:webExperienceId/anonymous-url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAnonymousWebExperienceUrlRequest.mapFields(
        FxStruct_pick(["webExperienceId", "applicationId"]),
      ),
      payload: Schemas_CreateAnonymousWebExperienceUrlRequest.mapFields(
        FxStruct_pick(["sessionDurationInMinutes"]),
      ),
    },
    input: Schemas_CreateAnonymousWebExperienceUrlRequest,
    output: Schemas_CreateAnonymousWebExperienceUrlResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "clientIdsForOIDC",
          "displayName",
          "clientToken",
          "description",
          "quickSightConfiguration",
          "tags",
          "personalizationConfiguration",
          "identityType",
          "identityCenterInstanceArn",
          "roleArn",
          "iamIdentityProviderArn",
          "encryptionConfiguration",
          "qAppsConfiguration",
          "attachmentsConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createChatResponseConfigurationOperation = () =>
  ({
    name: "CreateChatResponseConfiguration",
    method: "POST",
    path: "/applications/:applicationId/chatresponseconfigurations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateChatResponseConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateChatResponseConfigurationRequest.mapFields(
        FxStruct_pick([
          "responseConfigurations",
          "displayName",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateChatResponseConfigurationRequest,
    output: Schemas_CreateChatResponseConfigurationResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createDataAccessorOperation = () =>
  ({
    name: "CreateDataAccessor",
    method: "POST",
    path: "/applications/:applicationId/dataaccessors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataAccessorRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateDataAccessorRequest.mapFields(
        FxStruct_pick([
          "principal",
          "actionConfigurations",
          "clientToken",
          "displayName",
          "authenticationDetail",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDataAccessorRequest,
    output: Schemas_CreateDataAccessorResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createDataSourceOperation = () =>
  ({
    name: "CreateDataSource",
    method: "POST",
    path: "/applications/:applicationId/indices/:indexId/datasources",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataSourceRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      payload: Schemas_CreateDataSourceRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "displayName",
          "roleArn",
          "clientToken",
          "mediaExtractionConfiguration",
          "description",
          "syncSchedule",
          "documentEnrichmentConfiguration",
          "vpcConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDataSourceRequest,
    output: Schemas_CreateDataSourceResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "POST",
    path: "/applications/:applicationId/indices",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateIndexRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateIndexRequest.mapFields(
        FxStruct_pick([
          "displayName",
          "clientToken",
          "description",
          "type",
          "capacityConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIndexRequest,
    output: Schemas_CreateIndexResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createPluginOperation = () =>
  ({
    name: "CreatePlugin",
    method: "POST",
    path: "/applications/:applicationId/plugins",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePluginRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreatePluginRequest.mapFields(
        FxStruct_pick([
          "displayName",
          "clientToken",
          "serverUrl",
          "customPluginConfiguration",
          "type",
          "authConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePluginRequest,
    output: Schemas_CreatePluginResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createRetrieverOperation = () =>
  ({
    name: "CreateRetriever",
    method: "POST",
    path: "/applications/:applicationId/retrievers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRetrieverRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateRetrieverRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "displayName",
          "roleArn",
          "clientToken",
          "type",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRetrieverRequest,
    output: Schemas_CreateRetrieverResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createSubscriptionOperation = () =>
  ({
    name: "CreateSubscription",
    method: "POST",
    path: "/applications/:applicationId/subscriptions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSubscriptionRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateSubscriptionRequest.mapFields(
        FxStruct_pick(["principal", "clientToken", "type"]),
      ),
    },
    input: Schemas_CreateSubscriptionRequest,
    output: Schemas_CreateSubscriptionResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/applications/:applicationId/users",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick(["clientToken", "userAliases", "userId"]),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const createWebExperienceOperation = () =>
  ({
    name: "CreateWebExperience",
    method: "POST",
    path: "/applications/:applicationId/experiences",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWebExperienceRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateWebExperienceRequest.mapFields(
        FxStruct_pick([
          "browserExtensionConfiguration",
          "customizationConfiguration",
          "samplePromptsControlMode",
          "roleArn",
          "clientToken",
          "subtitle",
          "welcomeMessage",
          "origins",
          "title",
          "tags",
          "identityProviderConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateWebExperienceRequest,
    output: Schemas_CreateWebExperienceResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:applicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteAttachmentOperation = () =>
  ({
    name: "DeleteAttachment",
    method: "DELETE",
    path: "/applications/:applicationId/conversations/:conversationId/attachments/:attachmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAttachmentRequest.mapFields(
        FxStruct_pick(["conversationId", "attachmentId", "applicationId"]),
      ),
      query: Schemas_DeleteAttachmentRequest.mapFields(
        FxStruct_pick(["userId"]),
      ),
    },
    input: Schemas_DeleteAttachmentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteChatControlsConfigurationOperation = () =>
  ({
    name: "DeleteChatControlsConfiguration",
    method: "DELETE",
    path: "/applications/:applicationId/chatcontrols",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteChatControlsConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_DeleteChatControlsConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteChatResponseConfigurationOperation = () =>
  ({
    name: "DeleteChatResponseConfiguration",
    method: "DELETE",
    path: "/applications/:applicationId/chatresponseconfigurations/:chatResponseConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteChatResponseConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId", "chatResponseConfigurationId"]),
      ),
    },
    input: Schemas_DeleteChatResponseConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteConversationOperation = () =>
  ({
    name: "DeleteConversation",
    method: "DELETE",
    path: "/applications/:applicationId/conversations/:conversationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConversationRequest.mapFields(
        FxStruct_pick(["conversationId", "applicationId"]),
      ),
      query: Schemas_DeleteConversationRequest.mapFields(
        FxStruct_pick(["userId"]),
      ),
    },
    input: Schemas_DeleteConversationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteDataAccessorOperation = () =>
  ({
    name: "DeleteDataAccessor",
    method: "DELETE",
    path: "/applications/:applicationId/dataaccessors/:dataAccessorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataAccessorRequest.mapFields(
        FxStruct_pick(["dataAccessorId", "applicationId"]),
      ),
    },
    input: Schemas_DeleteDataAccessorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "DELETE",
    path: "/applications/:applicationId/indices/:indexId/datasources/:dataSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceId", "indexId", "applicationId"]),
      ),
    },
    input: Schemas_DeleteDataSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "DELETE",
    path: "/applications/:applicationId/indices/:indexId/groups/:groupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGroupRequest.mapFields(
        FxStruct_pick(["groupName", "indexId", "applicationId"]),
      ),
      query: Schemas_DeleteGroupRequest.mapFields(
        FxStruct_pick(["dataSourceId"]),
      ),
    },
    input: Schemas_DeleteGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteIndexOperation = () =>
  ({
    name: "DeleteIndex",
    method: "DELETE",
    path: "/applications/:applicationId/indices/:indexId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIndexRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
    },
    input: Schemas_DeleteIndexRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deletePluginOperation = () =>
  ({
    name: "DeletePlugin",
    method: "DELETE",
    path: "/applications/:applicationId/plugins/:pluginId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePluginRequest.mapFields(
        FxStruct_pick(["pluginId", "applicationId"]),
      ),
    },
    input: Schemas_DeletePluginRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteRetrieverOperation = () =>
  ({
    name: "DeleteRetriever",
    method: "DELETE",
    path: "/applications/:applicationId/retrievers/:retrieverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRetrieverRequest.mapFields(
        FxStruct_pick(["applicationId", "retrieverId"]),
      ),
    },
    input: Schemas_DeleteRetrieverRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "DELETE",
    path: "/applications/:applicationId/users/:userId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteUserRequest.mapFields(
        FxStruct_pick(["applicationId", "userId"]),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const deleteWebExperienceOperation = () =>
  ({
    name: "DeleteWebExperience",
    method: "DELETE",
    path: "/applications/:applicationId/experiences/:webExperienceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWebExperienceRequest.mapFields(
        FxStruct_pick(["webExperienceId", "applicationId"]),
      ),
    },
    input: Schemas_DeleteWebExperienceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const disassociatePermissionOperation = () =>
  ({
    name: "DisassociatePermission",
    method: "DELETE",
    path: "/applications/:applicationId/policy/:statementId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociatePermissionRequest.mapFields(
        FxStruct_pick(["statementId", "applicationId"]),
      ),
    },
    input: Schemas_DisassociatePermissionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:applicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getChatControlsConfigurationOperation = () =>
  ({
    name: "GetChatControlsConfiguration",
    method: "GET",
    path: "/applications/:applicationId/chatcontrols",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChatControlsConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_GetChatControlsConfigurationRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetChatControlsConfigurationRequest,
    output: Schemas_GetChatControlsConfigurationResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getChatResponseConfigurationOperation = () =>
  ({
    name: "GetChatResponseConfiguration",
    method: "GET",
    path: "/applications/:applicationId/chatresponseconfigurations/:chatResponseConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChatResponseConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId", "chatResponseConfigurationId"]),
      ),
    },
    input: Schemas_GetChatResponseConfigurationRequest,
    output: Schemas_GetChatResponseConfigurationResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getDataAccessorOperation = () =>
  ({
    name: "GetDataAccessor",
    method: "GET",
    path: "/applications/:applicationId/dataaccessors/:dataAccessorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataAccessorRequest.mapFields(
        FxStruct_pick(["dataAccessorId", "applicationId"]),
      ),
    },
    input: Schemas_GetDataAccessorRequest,
    output: Schemas_GetDataAccessorResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getDataSourceOperation = () =>
  ({
    name: "GetDataSource",
    method: "GET",
    path: "/applications/:applicationId/indices/:indexId/datasources/:dataSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceId", "indexId", "applicationId"]),
      ),
    },
    input: Schemas_GetDataSourceRequest,
    output: Schemas_GetDataSourceResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getDocumentContentOperation = () =>
  ({
    name: "GetDocumentContent",
    method: "GET",
    path: "/applications/:applicationId/index/:indexId/documents/:documentId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDocumentContentRequest.mapFields(
        FxStruct_pick(["indexId", "documentId", "applicationId"]),
      ),
      query: Schemas_GetDocumentContentRequest.mapFields(
        FxStruct_pick(["dataSourceId", "outputFormat"]),
      ),
    },
    input: Schemas_GetDocumentContentRequest,
    output: Schemas_GetDocumentContentResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getGroupOperation = () =>
  ({
    name: "GetGroup",
    method: "GET",
    path: "/applications/:applicationId/indices/:indexId/groups/:groupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupRequest.mapFields(
        FxStruct_pick(["groupName", "indexId", "applicationId"]),
      ),
      query: Schemas_GetGroupRequest.mapFields(FxStruct_pick(["dataSourceId"])),
    },
    input: Schemas_GetGroupRequest,
    output: Schemas_GetGroupResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getIndexOperation = () =>
  ({
    name: "GetIndex",
    method: "GET",
    path: "/applications/:applicationId/indices/:indexId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIndexRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
    },
    input: Schemas_GetIndexRequest,
    output: Schemas_GetIndexResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getMediaOperation = () =>
  ({
    name: "GetMedia",
    method: "GET",
    path: "/applications/:applicationId/conversations/:conversationId/messages/:messageId/media/:mediaId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMediaRequest.mapFields(
        FxStruct_pick([
          "conversationId",
          "messageId",
          "applicationId",
          "mediaId",
        ]),
      ),
    },
    input: Schemas_GetMediaRequest,
    output: Schemas_GetMediaResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorMediaTooLargeException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getPluginOperation = () =>
  ({
    name: "GetPlugin",
    method: "GET",
    path: "/applications/:applicationId/plugins/:pluginId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPluginRequest.mapFields(
        FxStruct_pick(["pluginId", "applicationId"]),
      ),
    },
    input: Schemas_GetPluginRequest,
    output: Schemas_GetPluginResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/applications/:applicationId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getRetrieverOperation = () =>
  ({
    name: "GetRetriever",
    method: "GET",
    path: "/applications/:applicationId/retrievers/:retrieverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRetrieverRequest.mapFields(
        FxStruct_pick(["applicationId", "retrieverId"]),
      ),
    },
    input: Schemas_GetRetrieverRequest,
    output: Schemas_GetRetrieverResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getUserOperation = () =>
  ({
    name: "GetUser",
    method: "GET",
    path: "/applications/:applicationId/users/:userId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserRequest.mapFields(
        FxStruct_pick(["applicationId", "userId"]),
      ),
    },
    input: Schemas_GetUserRequest,
    output: Schemas_GetUserResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const getWebExperienceOperation = () =>
  ({
    name: "GetWebExperience",
    method: "GET",
    path: "/applications/:applicationId/experiences/:webExperienceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWebExperienceRequest.mapFields(
        FxStruct_pick(["webExperienceId", "applicationId"]),
      ),
    },
    input: Schemas_GetWebExperienceRequest,
    output: Schemas_GetWebExperienceResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listAttachmentsOperation = () =>
  ({
    name: "ListAttachments",
    method: "GET",
    path: "/applications/:applicationId/attachments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAttachmentsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListAttachmentsRequest.mapFields(
        FxStruct_pick(["conversationId", "nextToken", "maxResults", "userId"]),
      ),
    },
    input: Schemas_ListAttachmentsRequest,
    output: Schemas_ListAttachmentsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listChatResponseConfigurationsOperation = () =>
  ({
    name: "ListChatResponseConfigurations",
    method: "GET",
    path: "/applications/:applicationId/chatresponseconfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChatResponseConfigurationsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListChatResponseConfigurationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListChatResponseConfigurationsRequest,
    output: Schemas_ListChatResponseConfigurationsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listConversationsOperation = () =>
  ({
    name: "ListConversations",
    method: "GET",
    path: "/applications/:applicationId/conversations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConversationsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListConversationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "userId"]),
      ),
    },
    input: Schemas_ListConversationsRequest,
    output: Schemas_ListConversationsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listDataAccessorsOperation = () =>
  ({
    name: "ListDataAccessors",
    method: "GET",
    path: "/applications/:applicationId/dataaccessors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataAccessorsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListDataAccessorsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataAccessorsRequest,
    output: Schemas_ListDataAccessorsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listDataSourceSyncJobsOperation = () =>
  ({
    name: "ListDataSourceSyncJobs",
    method: "GET",
    path: "/applications/:applicationId/indices/:indexId/datasources/:dataSourceId/syncjobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourceSyncJobsRequest.mapFields(
        FxStruct_pick(["dataSourceId", "indexId", "applicationId"]),
      ),
      query: Schemas_ListDataSourceSyncJobsRequest.mapFields(
        FxStruct_pick([
          "statusFilter",
          "nextToken",
          "maxResults",
          "startTime",
          "endTime",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          statusFilter: "syncStatus",
        }),
      ),
    },
    input: Schemas_ListDataSourceSyncJobsRequest,
    output: Schemas_ListDataSourceSyncJobsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
    name: "ListDataSources",
    method: "GET",
    path: "/applications/:applicationId/indices/:indexId/datasources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourcesRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      query: Schemas_ListDataSourcesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataSourcesRequest,
    output: Schemas_ListDataSourcesResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listDocumentsOperation = () =>
  ({
    name: "ListDocuments",
    method: "GET",
    path: "/applications/:applicationId/index/:indexId/documents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDocumentsRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      query: Schemas_ListDocumentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "dataSourceIds"]),
      ),
    },
    input: Schemas_ListDocumentsRequest,
    output: Schemas_ListDocumentsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "GET",
    path: "/applications/:applicationId/indices/:indexId/groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGroupsRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      query: Schemas_ListGroupsRequest.mapFields(
        FxStruct_pick([
          "updatedEarlierThan",
          "dataSourceId",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListGroupsRequest,
    output: Schemas_ListGroupsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listIndicesOperation = () =>
  ({
    name: "ListIndices",
    method: "GET",
    path: "/applications/:applicationId/indices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIndicesRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListIndicesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIndicesRequest,
    output: Schemas_ListIndicesResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listMessagesOperation = () =>
  ({
    name: "ListMessages",
    method: "GET",
    path: "/applications/:applicationId/conversations/:conversationId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMessagesRequest.mapFields(
        FxStruct_pick(["conversationId", "applicationId"]),
      ),
      query: Schemas_ListMessagesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "userId"]),
      ),
    },
    input: Schemas_ListMessagesRequest,
    output: Schemas_ListMessagesResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listPluginActionsOperation = () =>
  ({
    name: "ListPluginActions",
    method: "GET",
    path: "/applications/:applicationId/plugins/:pluginId/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPluginActionsRequest.mapFields(
        FxStruct_pick(["pluginId", "applicationId"]),
      ),
      query: Schemas_ListPluginActionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPluginActionsRequest,
    output: Schemas_ListPluginActionsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listPluginTypeActionsOperation = () =>
  ({
    name: "ListPluginTypeActions",
    method: "GET",
    path: "/pluginTypes/:pluginType/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPluginTypeActionsRequest.mapFields(
        FxStruct_pick(["pluginType"]),
      ),
      query: Schemas_ListPluginTypeActionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPluginTypeActionsRequest,
    output: Schemas_ListPluginTypeActionsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listPluginTypeMetadataOperation = () =>
  ({
    name: "ListPluginTypeMetadata",
    method: "GET",
    path: "/pluginTypeMetadata",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPluginTypeMetadataRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPluginTypeMetadataRequest,
    output: Schemas_ListPluginTypeMetadataResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listPluginsOperation = () =>
  ({
    name: "ListPlugins",
    method: "GET",
    path: "/applications/:applicationId/plugins",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPluginsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListPluginsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPluginsRequest,
    output: Schemas_ListPluginsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listRetrieversOperation = () =>
  ({
    name: "ListRetrievers",
    method: "GET",
    path: "/applications/:applicationId/retrievers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRetrieversRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListRetrieversRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListRetrieversRequest,
    output: Schemas_ListRetrieversResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listSubscriptionsOperation = () =>
  ({
    name: "ListSubscriptions",
    method: "GET",
    path: "/applications/:applicationId/subscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListSubscriptionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSubscriptionsRequest,
    output: Schemas_ListSubscriptionsResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const listWebExperiencesOperation = () =>
  ({
    name: "ListWebExperiences",
    method: "GET",
    path: "/applications/:applicationId/experiences",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWebExperiencesRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListWebExperiencesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListWebExperiencesRequest,
    output: Schemas_ListWebExperiencesResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const putFeedbackOperation = () =>
  ({
    name: "PutFeedback",
    method: "POST",
    path: "/applications/:applicationId/conversations/:conversationId/messages/:messageId/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutFeedbackRequest.mapFields(
        FxStruct_pick(["conversationId", "messageId", "applicationId"]),
      ),
      query: Schemas_PutFeedbackRequest.mapFields(FxStruct_pick(["userId"])),
      payload: Schemas_PutFeedbackRequest.mapFields(
        FxStruct_pick(["messageCopiedAt", "messageUsefulness"]),
      ),
    },
    input: Schemas_PutFeedbackRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const putGroupOperation = () =>
  ({
    name: "PutGroup",
    method: "PUT",
    path: "/applications/:applicationId/indices/:indexId/groups",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutGroupRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      payload: Schemas_PutGroupRequest.mapFields(
        FxStruct_pick([
          "groupMembers",
          "groupName",
          "dataSourceId",
          "roleArn",
          "type",
        ]),
      ),
    },
    input: Schemas_PutGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const searchRelevantContentOperation = () =>
  ({
    name: "SearchRelevantContent",
    method: "POST",
    path: "/applications/:applicationId/relevant-content",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchRelevantContentRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_SearchRelevantContentRequest.mapFields(
        FxStruct_pick([
          "contentSource",
          "maxResults",
          "nextToken",
          "queryText",
          "attributeFilter",
        ]),
      ),
    },
    input: Schemas_SearchRelevantContentRequest,
    output: Schemas_SearchRelevantContentResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorLicenseNotFoundException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const startDataSourceSyncJobOperation = () =>
  ({
    name: "StartDataSourceSyncJob",
    method: "POST",
    path: "/applications/:applicationId/indices/:indexId/datasources/:dataSourceId/startsync",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDataSourceSyncJobRequest.mapFields(
        FxStruct_pick(["dataSourceId", "indexId", "applicationId"]),
      ),
    },
    input: Schemas_StartDataSourceSyncJobRequest,
    output: Schemas_StartDataSourceSyncJobResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const stopDataSourceSyncJobOperation = () =>
  ({
    name: "StopDataSourceSyncJob",
    method: "POST",
    path: "/applications/:applicationId/indices/:indexId/datasources/:dataSourceId/stopsync",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopDataSourceSyncJobRequest.mapFields(
        FxStruct_pick(["dataSourceId", "indexId", "applicationId"]),
      ),
    },
    input: Schemas_StopDataSourceSyncJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PUT",
    path: "/applications/:applicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick([
          "personalizationConfiguration",
          "identityCenterInstanceArn",
          "autoSubscriptionConfiguration",
          "displayName",
          "roleArn",
          "description",
          "qAppsConfiguration",
          "attachmentsConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateChatControlsConfigurationOperation = () =>
  ({
    name: "UpdateChatControlsConfiguration",
    method: "PATCH",
    path: "/applications/:applicationId/chatcontrols",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChatControlsConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_UpdateChatControlsConfigurationRequest.mapFields(
        FxStruct_pick([
          "responseScope",
          "topicConfigurationsToCreateOrUpdate",
          "creatorModeConfiguration",
          "orchestrationConfiguration",
          "blockedPhrasesConfigurationUpdate",
          "clientToken",
          "topicConfigurationsToDelete",
          "hallucinationReductionConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateChatControlsConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateChatResponseConfigurationOperation = () =>
  ({
    name: "UpdateChatResponseConfiguration",
    method: "PUT",
    path: "/applications/:applicationId/chatresponseconfigurations/:chatResponseConfigurationId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChatResponseConfigurationRequest.mapFields(
        FxStruct_pick(["applicationId", "chatResponseConfigurationId"]),
      ),
      payload: Schemas_UpdateChatResponseConfigurationRequest.mapFields(
        FxStruct_pick(["responseConfigurations", "displayName", "clientToken"]),
      ),
    },
    input: Schemas_UpdateChatResponseConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateDataAccessorOperation = () =>
  ({
    name: "UpdateDataAccessor",
    method: "PUT",
    path: "/applications/:applicationId/dataaccessors/:dataAccessorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataAccessorRequest.mapFields(
        FxStruct_pick(["dataAccessorId", "applicationId"]),
      ),
      payload: Schemas_UpdateDataAccessorRequest.mapFields(
        FxStruct_pick([
          "actionConfigurations",
          "displayName",
          "authenticationDetail",
        ]),
      ),
    },
    input: Schemas_UpdateDataAccessorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "PUT",
    path: "/applications/:applicationId/indices/:indexId/datasources/:dataSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceId", "indexId", "applicationId"]),
      ),
      payload: Schemas_UpdateDataSourceRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "displayName",
          "roleArn",
          "mediaExtractionConfiguration",
          "description",
          "syncSchedule",
          "documentEnrichmentConfiguration",
          "vpcConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateDataSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateIndexOperation = () =>
  ({
    name: "UpdateIndex",
    method: "PUT",
    path: "/applications/:applicationId/indices/:indexId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIndexRequest.mapFields(
        FxStruct_pick(["indexId", "applicationId"]),
      ),
      payload: Schemas_UpdateIndexRequest.mapFields(
        FxStruct_pick([
          "documentAttributeConfigurations",
          "displayName",
          "description",
          "capacityConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateIndexRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updatePluginOperation = () =>
  ({
    name: "UpdatePlugin",
    method: "PUT",
    path: "/applications/:applicationId/plugins/:pluginId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePluginRequest.mapFields(
        FxStruct_pick(["pluginId", "applicationId"]),
      ),
      payload: Schemas_UpdatePluginRequest.mapFields(
        FxStruct_pick([
          "displayName",
          "serverUrl",
          "state",
          "customPluginConfiguration",
          "authConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdatePluginRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateRetrieverOperation = () =>
  ({
    name: "UpdateRetriever",
    method: "PUT",
    path: "/applications/:applicationId/retrievers/:retrieverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRetrieverRequest.mapFields(
        FxStruct_pick(["applicationId", "retrieverId"]),
      ),
      payload: Schemas_UpdateRetrieverRequest.mapFields(
        FxStruct_pick(["configuration", "displayName", "roleArn"]),
      ),
    },
    input: Schemas_UpdateRetrieverRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateSubscriptionOperation = () =>
  ({
    name: "UpdateSubscription",
    method: "PUT",
    path: "/applications/:applicationId/subscriptions/:subscriptionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriptionRequest.mapFields(
        FxStruct_pick(["applicationId", "subscriptionId"]),
      ),
      payload: Schemas_UpdateSubscriptionRequest.mapFields(
        FxStruct_pick(["type"]),
      ),
    },
    input: Schemas_UpdateSubscriptionRequest,
    output: Schemas_UpdateSubscriptionResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "PUT",
    path: "/applications/:applicationId/users/:userId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["applicationId", "userId"]),
      ),
      payload: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["userAliasesToUpdate", "userAliasesToDelete"]),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: Schemas_UpdateUserResponseContent,
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorServiceQuotaExceededException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

const updateWebExperienceOperation = () =>
  ({
    name: "UpdateWebExperience",
    method: "PUT",
    path: "/applications/:applicationId/experiences/:webExperienceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWebExperienceRequest.mapFields(
        FxStruct_pick(["webExperienceId", "applicationId"]),
      ),
      payload: Schemas_UpdateWebExperienceRequest.mapFields(
        FxStruct_pick([
          "browserExtensionConfiguration",
          "customizationConfiguration",
          "samplePromptsControlMode",
          "roleArn",
          "subtitle",
          "welcomeMessage",
          "origins",
          "title",
          "authenticationConfiguration",
          "identityProviderConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateWebExperienceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qBusinessErrorAccessDeniedException,
      qBusinessErrorConflictException,
      qBusinessErrorInternalServerException,
      qBusinessErrorResourceNotFoundException,
      qBusinessErrorThrottlingException,
      qBusinessErrorValidationException,
    ],
  }) as const;

/** Adds or updates a permission policy for a Amazon Q Business application, allowing cross-account access for an ISV. This operation creates a new policy statement for the specified Amazon Q Business application. The policy statement defines the IAM actions that the ISV is allowed to perform on the Amazon Q Business application's resources. */
export const makeAssociatePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(associatePermissionOperation()),
  );

/** Asynchronously deletes one or more documents added using the BatchPutDocument API from an Amazon Q Business index. */
export const makeBatchDeleteDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(batchDeleteDocumentOperation()),
  );

/** Adds one or more documents to an Amazon Q Business index. */
export const makeBatchPutDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(batchPutDocumentOperation()),
  );

/** Unsubscribes a user or a group from their pricing tier in an Amazon Q Business application. An unsubscribed user or group loses all Amazon Q Business feature access at the start of next month. */
export const makeCancelSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(cancelSubscriptionOperation()),
  );

/** Starts or continues a streaming Amazon Q Business conversation. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeChat = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(qBusinessService)(
        chatOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("actionReviewEvent"),
            payload: awsJsonEventPayload(Schemas_ActionReviewEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("authChallengeRequestEvent"),
            payload: awsJsonEventPayload(Schemas_AuthChallengeRequestEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("failedAttachmentEvent"),
            payload: awsJsonEventPayload(Schemas_FailedAttachmentEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("metadataEvent"),
            payload: awsJsonEventPayload(Schemas_MetadataEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("textEvent"),
            payload: awsJsonEventPayload(Schemas_TextOutputEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { outputStream: response.body }),
      ),
    ),
  );

/** Starts or continues a non-streaming Amazon Q Business conversation. */
export const makeChatSync = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(chatSyncOperation()),
  );

/** Verifies if a user has access permissions for a specified document and returns the actual ACL attached to the document. Resolves user access on the document via user aliases and groups when verifying user access. */
export const makeCheckDocumentAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(checkDocumentAccessOperation()),
  );

/** Creates a unique URL for anonymous Amazon Q Business web experience. This URL can only be used once and must be used within 5 minutes after it's generated. */
export const makeCreateAnonymousWebExperienceUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      createAnonymousWebExperienceUrlOperation(),
    ),
  );

/** Creates an Amazon Q Business application. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createApplicationOperation()),
  );

/** Creates a new chat response configuration for an Amazon Q Business application. This operation establishes a set of parameters that define how the system generates and formats responses to user queries in chat interactions. */
export const makeCreateChatResponseConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      createChatResponseConfigurationOperation(),
    ),
  );

/** Creates a new data accessor for an ISV to access data from a Amazon Q Business application. The data accessor is an entity that represents the ISV's access to the Amazon Q Business application's data. It includes the IAM role ARN for the ISV, a friendly name, and a set of action configurations that define the specific actions the ISV is allowed to perform and any associated data filters. When the data accessor is created, an IAM Identity Center application is also created to manage the ISV's identity and authentication for accessing the Amazon Q Business application. */
export const makeCreateDataAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createDataAccessorOperation()),
  );

/** Creates a data source connector for an Amazon Q Business application. */
export const makeCreateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createDataSourceOperation()),
  );

/** Creates an Amazon Q Business index. */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createIndexOperation()),
  );

/** Creates an Amazon Q Business plugin. */
export const makeCreatePlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createPluginOperation()),
  );

/** Adds a retriever to your Amazon Q Business application. */
export const makeCreateRetriever = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createRetrieverOperation()),
  );

/** Subscribes an IAM Identity Center user or a group to a pricing tier for an Amazon Q Business application. */
export const makeCreateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createSubscriptionOperation()),
  );

/** Creates a universally unique identifier (UUID) mapped to a list of local user ids within an application. Success means AWS accepted the request. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createUserOperation()),
  );

/** Creates an Amazon Q Business web experience. */
export const makeCreateWebExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(createWebExperienceOperation()),
  );

/** Deletes an Amazon Q Business application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteApplicationOperation()),
  );

/** Deletes an attachment associated with a specific Amazon Q Business conversation. Success means AWS accepted the request. */
export const makeDeleteAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteAttachmentOperation()),
  );

/** Deletes chat controls configured for an existing Amazon Q Business application. Success means AWS accepted the request. */
export const makeDeleteChatControlsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      deleteChatControlsConfigurationOperation(),
    ),
  );

/** Deletes a specified chat response configuration from an Amazon Q Business application. Success means AWS accepted the request. */
export const makeDeleteChatResponseConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      deleteChatResponseConfigurationOperation(),
    ),
  );

/** Deletes an Amazon Q Business web experience conversation. Success means AWS accepted the request. */
export const makeDeleteConversation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteConversationOperation()),
  );

/** Deletes a specified data accessor. This operation permanently removes the data accessor and its associated IAM Identity Center application. Any access granted to the ISV through this data accessor will be revoked. Success means AWS accepted the request. */
export const makeDeleteDataAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteDataAccessorOperation()),
  );

/** Deletes an Amazon Q Business data source connector. While the data source is being deleted, the Status field returned by a call to the DescribeDataSource API is set to DELETING. Success means AWS accepted the request. */
export const makeDeleteDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteDataSourceOperation()),
  );

/** Deletes a group so that all users and sub groups that belong to the group can no longer access documents only available to that group. For example, after deleting the group "Summer Interns", all interns who belonged to that group no longer see intern-only documents in their chat results. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteGroupOperation()),
  );

/** Deletes an Amazon Q Business index. Success means AWS accepted the request. */
export const makeDeleteIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteIndexOperation()),
  );

/** Deletes an Amazon Q Business plugin. Success means AWS accepted the request. */
export const makeDeletePlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deletePluginOperation()),
  );

/** Deletes the retriever used by an Amazon Q Business application. Success means AWS accepted the request. */
export const makeDeleteRetriever = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteRetrieverOperation()),
  );

/** Deletes a user by email id. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteUserOperation()),
  );

/** Deletes an Amazon Q Business web experience. Success means AWS accepted the request. */
export const makeDeleteWebExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(deleteWebExperienceOperation()),
  );

/** Removes a permission policy from a Amazon Q Business application, revoking the cross-account access that was previously granted to an ISV. This operation deletes the specified policy statement from the application's permission policy. Success means AWS accepted the request. */
export const makeDisassociatePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(disassociatePermissionOperation()),
  );

/** Gets information about an existing Amazon Q Business application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getApplicationOperation()),
  );

/** Gets information about chat controls configured for an existing Amazon Q Business application. This call returns one page. Use getChatControlsConfigurationPages to read subsequent pages. */
export const makeGetChatControlsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      getChatControlsConfigurationOperation(),
    ),
  );

/** Retrieves detailed information about a specific chat response configuration from an Amazon Q Business application. This operation returns the complete configuration settings and metadata. */
export const makeGetChatResponseConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      getChatResponseConfigurationOperation(),
    ),
  );

/** Retrieves information about a specified data accessor. This operation returns details about the data accessor, including its display name, unique identifier, Amazon Resource Name (ARN), the associated Amazon Q Business application and IAM Identity Center application, the IAM role for the ISV, the action configurations, and the timestamps for when the data accessor was created and last updated. */
export const makeGetDataAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getDataAccessorOperation()),
  );

/** Gets information about an existing Amazon Q Business data source connector. */
export const makeGetDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getDataSourceOperation()),
  );

/** Retrieves the content of a document that was ingested into Amazon Q Business. This API validates user authorization against document ACLs before returning a pre-signed URL for secure document access. You can download or view source documents referenced in chat responses through the URL. */
export const makeGetDocumentContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getDocumentContentOperation()),
  );

/** Describes a group by group name. */
export const makeGetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getGroupOperation()),
  );

/** Gets information about an existing Amazon Q Business index. */
export const makeGetIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getIndexOperation()),
  );

/** Returns the image bytes corresponding to a media object. If you have implemented your own application with the Chat and ChatSync APIs, and have enabled content extraction from visual data in Amazon Q Business, you use the GetMedia API operation to download the images so you can show them in your UI with responses. */
export const makeGetMedia = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getMediaOperation()),
  );

/** Gets information about an existing Amazon Q Business plugin. */
export const makeGetPlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getPluginOperation()),
  );

/** Retrieves the current permission policy for a Amazon Q Business application. The policy is returned as a JSON-formatted string and defines the IAM actions that are allowed or denied for the application's resources. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getPolicyOperation()),
  );

/** Gets information about an existing retriever used by an Amazon Q Business application. */
export const makeGetRetriever = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getRetrieverOperation()),
  );

/** Describes the universally unique identifier (UUID) associated with a local user in a data source. */
export const makeGetUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getUserOperation()),
  );

/** Gets information about an existing Amazon Q Business web experience. */
export const makeGetWebExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(getWebExperienceOperation()),
  );

/** Lists Amazon Q Business applications. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listApplicationsOperation()),
  );

/** Gets a list of attachments associated with an Amazon Q Business web experience or a list of attachements associated with a specific Amazon Q Business conversation. This call returns one page. Use listAttachmentsPages to read subsequent pages. */
export const makeListAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listAttachmentsOperation()),
  );

/** Retrieves a list of all chat response configurations available in a specified Amazon Q Business application. This operation returns summary information about each configuration to help administrators manage and select appropriate response settings. This call returns one page. Use listChatResponseConfigurationsPages to read subsequent pages. */
export const makeListChatResponseConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      listChatResponseConfigurationsOperation(),
    ),
  );

/** Lists one or more Amazon Q Business conversations. This call returns one page. Use listConversationsPages to read subsequent pages. */
export const makeListConversations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listConversationsOperation()),
  );

/** Lists the data accessors for a Amazon Q Business application. This operation returns a paginated list of data accessor summaries, including the friendly name, unique identifier, ARN, associated IAM role, and creation/update timestamps for each data accessor. This call returns one page. Use listDataAccessorsPages to read subsequent pages. */
export const makeListDataAccessors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listDataAccessorsOperation()),
  );

/** Get information about an Amazon Q Business data source connector synchronization. This call returns one page. Use listDataSourceSyncJobsPages to read subsequent pages. */
export const makeListDataSourceSyncJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listDataSourceSyncJobsOperation()),
  );

/** Lists the Amazon Q Business data source connectors that you have created. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listDataSourcesOperation()),
  );

/** A list of documents attached to an index. This call returns one page. Use listDocumentsPages to read subsequent pages. */
export const makeListDocuments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listDocumentsOperation()),
  );

/** Provides a list of groups that are mapped to users. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listGroupsOperation()),
  );

/** Lists the Amazon Q Business indices you have created. This call returns one page. Use listIndicesPages to read subsequent pages. */
export const makeListIndices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listIndicesOperation()),
  );

/** Gets a list of messages associated with an Amazon Q Business web experience. This call returns one page. Use listMessagesPages to read subsequent pages. */
export const makeListMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listMessagesOperation()),
  );

/** Lists configured Amazon Q Business actions for a specific plugin in an Amazon Q Business application. This call returns one page. Use listPluginActionsPages to read subsequent pages. */
export const makeListPluginActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listPluginActionsOperation()),
  );

/** Lists configured Amazon Q Business actions for any plugin type—both built-in and custom. This call returns one page. Use listPluginTypeActionsPages to read subsequent pages. */
export const makeListPluginTypeActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listPluginTypeActionsOperation()),
  );

/** Lists metadata for all Amazon Q Business plugin types. This call returns one page. Use listPluginTypeMetadataPages to read subsequent pages. */
export const makeListPluginTypeMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listPluginTypeMetadataOperation()),
  );

/** Lists configured Amazon Q Business plugins. This call returns one page. Use listPluginsPages to read subsequent pages. */
export const makeListPlugins = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listPluginsOperation()),
  );

/** Lists the retriever used by an Amazon Q Business application. This call returns one page. Use listRetrieversPages to read subsequent pages. */
export const makeListRetrievers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listRetrieversOperation()),
  );

/** Lists all subscriptions created in an Amazon Q Business application. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listSubscriptionsOperation()),
  );

/** Gets a list of tags associated with a specified resource. Amazon Q Business applications and data sources can have tags associated with them. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listTagsForResourceOperation()),
  );

/** Lists one or more Amazon Q Business Web Experiences. This call returns one page. Use listWebExperiencesPages to read subsequent pages. */
export const makeListWebExperiences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(listWebExperiencesOperation()),
  );

/** Enables your end user to provide feedback on their Amazon Q Business generated chat responses. Success means AWS accepted the request. */
export const makePutFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(putFeedbackOperation()),
  );

/** Create, or updates, a mapping of users—who have access to a document—to groups. Success means AWS accepted the request. */
export const makePutGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(putGroupOperation()),
  );

/** Searches for relevant content in a Amazon Q Business application based on a query. This operation takes a search query text, the Amazon Q Business application identifier, and optional filters (such as content source and maximum results) as input. It returns a list of relevant content items, where each item includes the content text, the unique document identifier, the document title, the document URI, any relevant document attributes, and score attributes indicating the confidence level of the relevance. This call returns one page. Use searchRelevantContentPages to read subsequent pages. */
export const makeSearchRelevantContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(searchRelevantContentOperation()),
  );

/** Starts a data source connector synchronization job. If a synchronization job is already in progress, Amazon Q Business returns a ConflictException. */
export const makeStartDataSourceSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(startDataSourceSyncJobOperation()),
  );

/** Stops an Amazon Q Business data source connector synchronization job already in progress. Success means AWS accepted the request. */
export const makeStopDataSourceSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(stopDataSourceSyncJobOperation()),
  );

/** Adds the specified tag to the specified Amazon Q Business application or data source resource. If the tag already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(tagResourceOperation()),
  );

/** Removes a tag from an Amazon Q Business application or a data source. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(untagResourceOperation()),
  );

/** Updates an existing Amazon Q Business application. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateApplicationOperation()),
  );

/** Updates a set of chat controls configured for an existing Amazon Q Business application. Success means AWS accepted the request. */
export const makeUpdateChatControlsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      updateChatControlsConfigurationOperation(),
    ),
  );

/** Updates an existing chat response configuration in an Amazon Q Business application. This operation allows administrators to modify configuration settings, display name, and response parameters to refine how the system generates responses. Success means AWS accepted the request. */
export const makeUpdateChatResponseConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(
      updateChatResponseConfigurationOperation(),
    ),
  );

/** Updates an existing data accessor. This operation allows modifying the action configurations (the allowed actions and associated filters) and the display name of the data accessor. It does not allow changing the IAM role associated with the data accessor or other core properties of the data accessor. Success means AWS accepted the request. */
export const makeUpdateDataAccessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateDataAccessorOperation()),
  );

/** Updates an existing Amazon Q Business data source connector. Success means AWS accepted the request. */
export const makeUpdateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateDataSourceOperation()),
  );

/** Updates an Amazon Q Business index. Success means AWS accepted the request. */
export const makeUpdateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateIndexOperation()),
  );

/** Updates an Amazon Q Business plugin. Success means AWS accepted the request. */
export const makeUpdatePlugin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updatePluginOperation()),
  );

/** Updates the retriever used for your Amazon Q Business application. Success means AWS accepted the request. */
export const makeUpdateRetriever = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateRetrieverOperation()),
  );

/** Updates the pricing tier for an Amazon Q Business subscription. Upgrades are instant. Downgrades apply at the start of the next month. Subscription tier determines feature access for the user. For more information on subscriptions and pricing tiers, see Amazon Q Business pricing. */
export const makeUpdateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateSubscriptionOperation()),
  );

/** Updates a information associated with a user id. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateUserOperation()),
  );

/** Updates an Amazon Q Business web experience. Success means AWS accepted the request. */
export const makeUpdateWebExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qBusinessService)(updateWebExperienceOperation()),
  );

/** The makeQBusinessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeQBusinessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(qBusinessService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(qBusinessService);
    const bindOperationPages = aws.bindOperationPages(qBusinessService);
    const getChatControlsConfigurationOperationDefinition =
      getChatControlsConfigurationOperation();
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listAttachmentsOperationDefinition = listAttachmentsOperation();
    const listChatResponseConfigurationsOperationDefinition =
      listChatResponseConfigurationsOperation();
    const listConversationsOperationDefinition = listConversationsOperation();
    const listDataAccessorsOperationDefinition = listDataAccessorsOperation();
    const listDataSourceSyncJobsOperationDefinition =
      listDataSourceSyncJobsOperation();
    const listDataSourcesOperationDefinition = listDataSourcesOperation();
    const listDocumentsOperationDefinition = listDocumentsOperation();
    const listGroupsOperationDefinition = listGroupsOperation();
    const listIndicesOperationDefinition = listIndicesOperation();
    const listMessagesOperationDefinition = listMessagesOperation();
    const listPluginActionsOperationDefinition = listPluginActionsOperation();
    const listPluginTypeActionsOperationDefinition =
      listPluginTypeActionsOperation();
    const listPluginTypeMetadataOperationDefinition =
      listPluginTypeMetadataOperation();
    const listPluginsOperationDefinition = listPluginsOperation();
    const listRetrieversOperationDefinition = listRetrieversOperation();
    const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
    const listWebExperiencesOperationDefinition = listWebExperiencesOperation();
    const searchRelevantContentOperationDefinition =
      searchRelevantContentOperation();
    return {
      /** Adds or updates a permission policy for a Amazon Q Business application, allowing cross-account access for an ISV. This operation creates a new policy statement for the specified Amazon Q Business application. The policy statement defines the IAM actions that the ISV is allowed to perform on the Amazon Q Business application's resources. */
      associatePermission: bindOperation(associatePermissionOperation()),
      /** Asynchronously deletes one or more documents added using the BatchPutDocument API from an Amazon Q Business index. */
      batchDeleteDocument: bindOperation(batchDeleteDocumentOperation()),
      /** Adds one or more documents to an Amazon Q Business index. */
      batchPutDocument: bindOperation(batchPutDocumentOperation()),
      /** Unsubscribes a user or a group from their pricing tier in an Amazon Q Business application. An unsubscribed user or group loses all Amazon Q Business feature access at the start of next month. */
      cancelSubscription: bindOperation(cancelSubscriptionOperation()),
      /** Starts or continues a streaming Amazon Q Business conversation. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      chat: FxFunction_flow(
        bindEventStreamResponseOperation(
          chatOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("actionReviewEvent"),
              payload: awsJsonEventPayload(Schemas_ActionReviewEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("authChallengeRequestEvent"),
              payload: awsJsonEventPayload(Schemas_AuthChallengeRequestEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("failedAttachmentEvent"),
              payload: awsJsonEventPayload(Schemas_FailedAttachmentEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("metadataEvent"),
              payload: awsJsonEventPayload(Schemas_MetadataEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("textEvent"),
              payload: awsJsonEventPayload(Schemas_TextOutputEvent),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { outputStream: response.body }),
        ),
      ),
      /** Starts or continues a non-streaming Amazon Q Business conversation. */
      chatSync: bindOperation(chatSyncOperation()),
      /** Verifies if a user has access permissions for a specified document and returns the actual ACL attached to the document. Resolves user access on the document via user aliases and groups when verifying user access. */
      checkDocumentAccess: bindOperation(checkDocumentAccessOperation()),
      /** Creates a unique URL for anonymous Amazon Q Business web experience. This URL can only be used once and must be used within 5 minutes after it's generated. */
      createAnonymousWebExperienceUrl: bindOperation(
        createAnonymousWebExperienceUrlOperation(),
      ),
      /** Creates an Amazon Q Business application. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates a new chat response configuration for an Amazon Q Business application. This operation establishes a set of parameters that define how the system generates and formats responses to user queries in chat interactions. */
      createChatResponseConfiguration: bindOperation(
        createChatResponseConfigurationOperation(),
      ),
      /** Creates a new data accessor for an ISV to access data from a Amazon Q Business application. The data accessor is an entity that represents the ISV's access to the Amazon Q Business application's data. It includes the IAM role ARN for the ISV, a friendly name, and a set of action configurations that define the specific actions the ISV is allowed to perform and any associated data filters. When the data accessor is created, an IAM Identity Center application is also created to manage the ISV's identity and authentication for accessing the Amazon Q Business application. */
      createDataAccessor: bindOperation(createDataAccessorOperation()),
      /** Creates a data source connector for an Amazon Q Business application. */
      createDataSource: bindOperation(createDataSourceOperation()),
      /** Creates an Amazon Q Business index. */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates an Amazon Q Business plugin. */
      createPlugin: bindOperation(createPluginOperation()),
      /** Adds a retriever to your Amazon Q Business application. */
      createRetriever: bindOperation(createRetrieverOperation()),
      /** Subscribes an IAM Identity Center user or a group to a pricing tier for an Amazon Q Business application. */
      createSubscription: bindOperation(createSubscriptionOperation()),
      /** Creates a universally unique identifier (UUID) mapped to a list of local user ids within an application. Success means AWS accepted the request. */
      createUser: bindOperation(createUserOperation()),
      /** Creates an Amazon Q Business web experience. */
      createWebExperience: bindOperation(createWebExperienceOperation()),
      /** Deletes an Amazon Q Business application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes an attachment associated with a specific Amazon Q Business conversation. Success means AWS accepted the request. */
      deleteAttachment: bindOperation(deleteAttachmentOperation()),
      /** Deletes chat controls configured for an existing Amazon Q Business application. Success means AWS accepted the request. */
      deleteChatControlsConfiguration: bindOperation(
        deleteChatControlsConfigurationOperation(),
      ),
      /** Deletes a specified chat response configuration from an Amazon Q Business application. Success means AWS accepted the request. */
      deleteChatResponseConfiguration: bindOperation(
        deleteChatResponseConfigurationOperation(),
      ),
      /** Deletes an Amazon Q Business web experience conversation. Success means AWS accepted the request. */
      deleteConversation: bindOperation(deleteConversationOperation()),
      /** Deletes a specified data accessor. This operation permanently removes the data accessor and its associated IAM Identity Center application. Any access granted to the ISV through this data accessor will be revoked. Success means AWS accepted the request. */
      deleteDataAccessor: bindOperation(deleteDataAccessorOperation()),
      /** Deletes an Amazon Q Business data source connector. While the data source is being deleted, the Status field returned by a call to the DescribeDataSource API is set to DELETING. Success means AWS accepted the request. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Deletes a group so that all users and sub groups that belong to the group can no longer access documents only available to that group. For example, after deleting the group "Summer Interns", all interns who belonged to that group no longer see intern-only documents in their chat results. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** Deletes an Amazon Q Business index. Success means AWS accepted the request. */
      deleteIndex: bindOperation(deleteIndexOperation()),
      /** Deletes an Amazon Q Business plugin. Success means AWS accepted the request. */
      deletePlugin: bindOperation(deletePluginOperation()),
      /** Deletes the retriever used by an Amazon Q Business application. Success means AWS accepted the request. */
      deleteRetriever: bindOperation(deleteRetrieverOperation()),
      /** Deletes a user by email id. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Deletes an Amazon Q Business web experience. Success means AWS accepted the request. */
      deleteWebExperience: bindOperation(deleteWebExperienceOperation()),
      /** Removes a permission policy from a Amazon Q Business application, revoking the cross-account access that was previously granted to an ISV. This operation deletes the specified policy statement from the application's permission policy. Success means AWS accepted the request. */
      disassociatePermission: bindOperation(disassociatePermissionOperation()),
      /** Gets information about an existing Amazon Q Business application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Gets information about chat controls configured for an existing Amazon Q Business application. This call returns one page. Use getChatControlsConfigurationPages to read subsequent pages. */
      getChatControlsConfiguration: bindOperation(
        getChatControlsConfigurationOperationDefinition,
      ),
      /** Retrieves detailed information about a specific chat response configuration from an Amazon Q Business application. This operation returns the complete configuration settings and metadata. */
      getChatResponseConfiguration: bindOperation(
        getChatResponseConfigurationOperation(),
      ),
      /** Retrieves information about a specified data accessor. This operation returns details about the data accessor, including its display name, unique identifier, Amazon Resource Name (ARN), the associated Amazon Q Business application and IAM Identity Center application, the IAM role for the ISV, the action configurations, and the timestamps for when the data accessor was created and last updated. */
      getDataAccessor: bindOperation(getDataAccessorOperation()),
      /** Gets information about an existing Amazon Q Business data source connector. */
      getDataSource: bindOperation(getDataSourceOperation()),
      /** Retrieves the content of a document that was ingested into Amazon Q Business. This API validates user authorization against document ACLs before returning a pre-signed URL for secure document access. You can download or view source documents referenced in chat responses through the URL. */
      getDocumentContent: bindOperation(getDocumentContentOperation()),
      /** Describes a group by group name. */
      getGroup: bindOperation(getGroupOperation()),
      /** Gets information about an existing Amazon Q Business index. */
      getIndex: bindOperation(getIndexOperation()),
      /** Returns the image bytes corresponding to a media object. If you have implemented your own application with the Chat and ChatSync APIs, and have enabled content extraction from visual data in Amazon Q Business, you use the GetMedia API operation to download the images so you can show them in your UI with responses. */
      getMedia: bindOperation(getMediaOperation()),
      /** Gets information about an existing Amazon Q Business plugin. */
      getPlugin: bindOperation(getPluginOperation()),
      /** Retrieves the current permission policy for a Amazon Q Business application. The policy is returned as a JSON-formatted string and defines the IAM actions that are allowed or denied for the application's resources. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Gets information about an existing retriever used by an Amazon Q Business application. */
      getRetriever: bindOperation(getRetrieverOperation()),
      /** Describes the universally unique identifier (UUID) associated with a local user in a data source. */
      getUser: bindOperation(getUserOperation()),
      /** Gets information about an existing Amazon Q Business web experience. */
      getWebExperience: bindOperation(getWebExperienceOperation()),
      /** Lists Amazon Q Business applications. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Gets a list of attachments associated with an Amazon Q Business web experience or a list of attachements associated with a specific Amazon Q Business conversation. This call returns one page. Use listAttachmentsPages to read subsequent pages. */
      listAttachments: bindOperation(listAttachmentsOperationDefinition),
      /** Retrieves a list of all chat response configurations available in a specified Amazon Q Business application. This operation returns summary information about each configuration to help administrators manage and select appropriate response settings. This call returns one page. Use listChatResponseConfigurationsPages to read subsequent pages. */
      listChatResponseConfigurations: bindOperation(
        listChatResponseConfigurationsOperationDefinition,
      ),
      /** Lists one or more Amazon Q Business conversations. This call returns one page. Use listConversationsPages to read subsequent pages. */
      listConversations: bindOperation(listConversationsOperationDefinition),
      /** Lists the data accessors for a Amazon Q Business application. This operation returns a paginated list of data accessor summaries, including the friendly name, unique identifier, ARN, associated IAM role, and creation/update timestamps for each data accessor. This call returns one page. Use listDataAccessorsPages to read subsequent pages. */
      listDataAccessors: bindOperation(listDataAccessorsOperationDefinition),
      /** Get information about an Amazon Q Business data source connector synchronization. This call returns one page. Use listDataSourceSyncJobsPages to read subsequent pages. */
      listDataSourceSyncJobs: bindOperation(
        listDataSourceSyncJobsOperationDefinition,
      ),
      /** Lists the Amazon Q Business data source connectors that you have created. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
      listDataSources: bindOperation(listDataSourcesOperationDefinition),
      /** A list of documents attached to an index. This call returns one page. Use listDocumentsPages to read subsequent pages. */
      listDocuments: bindOperation(listDocumentsOperationDefinition),
      /** Provides a list of groups that are mapped to users. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperationDefinition),
      /** Lists the Amazon Q Business indices you have created. This call returns one page. Use listIndicesPages to read subsequent pages. */
      listIndices: bindOperation(listIndicesOperationDefinition),
      /** Gets a list of messages associated with an Amazon Q Business web experience. This call returns one page. Use listMessagesPages to read subsequent pages. */
      listMessages: bindOperation(listMessagesOperationDefinition),
      /** Lists configured Amazon Q Business actions for a specific plugin in an Amazon Q Business application. This call returns one page. Use listPluginActionsPages to read subsequent pages. */
      listPluginActions: bindOperation(listPluginActionsOperationDefinition),
      /** Lists configured Amazon Q Business actions for any plugin type—both built-in and custom. This call returns one page. Use listPluginTypeActionsPages to read subsequent pages. */
      listPluginTypeActions: bindOperation(
        listPluginTypeActionsOperationDefinition,
      ),
      /** Lists metadata for all Amazon Q Business plugin types. This call returns one page. Use listPluginTypeMetadataPages to read subsequent pages. */
      listPluginTypeMetadata: bindOperation(
        listPluginTypeMetadataOperationDefinition,
      ),
      /** Lists configured Amazon Q Business plugins. This call returns one page. Use listPluginsPages to read subsequent pages. */
      listPlugins: bindOperation(listPluginsOperationDefinition),
      /** Lists the retriever used by an Amazon Q Business application. This call returns one page. Use listRetrieversPages to read subsequent pages. */
      listRetrievers: bindOperation(listRetrieversOperationDefinition),
      /** Lists all subscriptions created in an Amazon Q Business application. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
      listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
      /** Gets a list of tags associated with a specified resource. Amazon Q Business applications and data sources can have tags associated with them. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists one or more Amazon Q Business Web Experiences. This call returns one page. Use listWebExperiencesPages to read subsequent pages. */
      listWebExperiences: bindOperation(listWebExperiencesOperationDefinition),
      /** Enables your end user to provide feedback on their Amazon Q Business generated chat responses. Success means AWS accepted the request. */
      putFeedback: bindOperation(putFeedbackOperation()),
      /** Create, or updates, a mapping of users—who have access to a document—to groups. Success means AWS accepted the request. */
      putGroup: bindOperation(putGroupOperation()),
      /** Searches for relevant content in a Amazon Q Business application based on a query. This operation takes a search query text, the Amazon Q Business application identifier, and optional filters (such as content source and maximum results) as input. It returns a list of relevant content items, where each item includes the content text, the unique document identifier, the document title, the document URI, any relevant document attributes, and score attributes indicating the confidence level of the relevance. This call returns one page. Use searchRelevantContentPages to read subsequent pages. */
      searchRelevantContent: bindOperation(
        searchRelevantContentOperationDefinition,
      ),
      /** Starts a data source connector synchronization job. If a synchronization job is already in progress, Amazon Q Business returns a ConflictException. */
      startDataSourceSyncJob: bindOperation(startDataSourceSyncJobOperation()),
      /** Stops an Amazon Q Business data source connector synchronization job already in progress. Success means AWS accepted the request. */
      stopDataSourceSyncJob: bindOperation(stopDataSourceSyncJobOperation()),
      /** Adds the specified tag to the specified Amazon Q Business application or data source resource. If the tag already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from an Amazon Q Business application or a data source. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Amazon Q Business application. Success means AWS accepted the request. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates a set of chat controls configured for an existing Amazon Q Business application. Success means AWS accepted the request. */
      updateChatControlsConfiguration: bindOperation(
        updateChatControlsConfigurationOperation(),
      ),
      /** Updates an existing chat response configuration in an Amazon Q Business application. This operation allows administrators to modify configuration settings, display name, and response parameters to refine how the system generates responses. Success means AWS accepted the request. */
      updateChatResponseConfiguration: bindOperation(
        updateChatResponseConfigurationOperation(),
      ),
      /** Updates an existing data accessor. This operation allows modifying the action configurations (the allowed actions and associated filters) and the display name of the data accessor. It does not allow changing the IAM role associated with the data accessor or other core properties of the data accessor. Success means AWS accepted the request. */
      updateDataAccessor: bindOperation(updateDataAccessorOperation()),
      /** Updates an existing Amazon Q Business data source connector. Success means AWS accepted the request. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Updates an Amazon Q Business index. Success means AWS accepted the request. */
      updateIndex: bindOperation(updateIndexOperation()),
      /** Updates an Amazon Q Business plugin. Success means AWS accepted the request. */
      updatePlugin: bindOperation(updatePluginOperation()),
      /** Updates the retriever used for your Amazon Q Business application. Success means AWS accepted the request. */
      updateRetriever: bindOperation(updateRetrieverOperation()),
      /** Updates the pricing tier for an Amazon Q Business subscription. Upgrades are instant. Downgrades apply at the start of the next month. Subscription tier determines feature access for the user. For more information on subscriptions and pricing tiers, see Amazon Q Business pricing. */
      updateSubscription: bindOperation(updateSubscriptionOperation()),
      /** Updates a information associated with a user id. */
      updateUser: bindOperation(updateUserOperation()),
      /** Updates an Amazon Q Business web experience. Success means AWS accepted the request. */
      updateWebExperience: bindOperation(updateWebExperienceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getChatControlsConfigurationPages: bindOperationPages(
        getChatControlsConfigurationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttachmentsPages: bindOperationPages(
        listAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChatResponseConfigurationsPages: bindOperationPages(
        listChatResponseConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConversationsPages: bindOperationPages(
        listConversationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataAccessorsPages: bindOperationPages(
        listDataAccessorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourceSyncJobsPages: bindOperationPages(
        listDataSourceSyncJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourcesPages: bindOperationPages(
        listDataSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDocumentsPages: bindOperationPages(listDocumentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndicesPages: bindOperationPages(listIndicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMessagesPages: bindOperationPages(listMessagesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPluginActionsPages: bindOperationPages(
        listPluginActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPluginTypeActionsPages: bindOperationPages(
        listPluginTypeActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPluginTypeMetadataPages: bindOperationPages(
        listPluginTypeMetadataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPluginsPages: bindOperationPages(listPluginsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRetrieversPages: bindOperationPages(
        listRetrieversOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionsPages: bindOperationPages(
        listSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWebExperiencesPages: bindOperationPages(
        listWebExperiencesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchRelevantContentPages: bindOperationPages(
        searchRelevantContentOperationDefinition,
      ),
    };
  },
);
