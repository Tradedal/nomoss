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
  ActivateMessageTemplateRequest as Schemas_ActivateMessageTemplateRequest,
  ActivateMessageTemplateResponseContent as Schemas_ActivateMessageTemplateResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAIAgentRequest as Schemas_CreateAIAgentRequest,
  CreateAIAgentResponseContent as Schemas_CreateAIAgentResponseContent,
  CreateAIAgentVersionRequest as Schemas_CreateAIAgentVersionRequest,
  CreateAIAgentVersionResponseContent as Schemas_CreateAIAgentVersionResponseContent,
  CreateAIGuardrailRequest as Schemas_CreateAIGuardrailRequest,
  CreateAIGuardrailResponseContent as Schemas_CreateAIGuardrailResponseContent,
  CreateAIGuardrailVersionRequest as Schemas_CreateAIGuardrailVersionRequest,
  CreateAIGuardrailVersionResponseContent as Schemas_CreateAIGuardrailVersionResponseContent,
  CreateAIPromptRequest as Schemas_CreateAIPromptRequest,
  CreateAIPromptResponseContent as Schemas_CreateAIPromptResponseContent,
  CreateAIPromptVersionRequest as Schemas_CreateAIPromptVersionRequest,
  CreateAIPromptVersionResponseContent as Schemas_CreateAIPromptVersionResponseContent,
  CreateAssistantAssociationRequest as Schemas_CreateAssistantAssociationRequest,
  CreateAssistantAssociationResponseContent as Schemas_CreateAssistantAssociationResponseContent,
  CreateAssistantRequest as Schemas_CreateAssistantRequest,
  CreateAssistantResponseContent as Schemas_CreateAssistantResponseContent,
  CreateContentAssociationRequest as Schemas_CreateContentAssociationRequest,
  CreateContentAssociationResponseContent as Schemas_CreateContentAssociationResponseContent,
  CreateContentRequest as Schemas_CreateContentRequest,
  CreateContentResponseContent as Schemas_CreateContentResponseContent,
  CreateKnowledgeBaseRequest as Schemas_CreateKnowledgeBaseRequest,
  CreateKnowledgeBaseResponseContent as Schemas_CreateKnowledgeBaseResponseContent,
  CreateMessageTemplateAttachmentRequest as Schemas_CreateMessageTemplateAttachmentRequest,
  CreateMessageTemplateAttachmentResponseContent as Schemas_CreateMessageTemplateAttachmentResponseContent,
  CreateMessageTemplateRequest as Schemas_CreateMessageTemplateRequest,
  CreateMessageTemplateResponseContent as Schemas_CreateMessageTemplateResponseContent,
  CreateMessageTemplateVersionRequest as Schemas_CreateMessageTemplateVersionRequest,
  CreateMessageTemplateVersionResponseContent as Schemas_CreateMessageTemplateVersionResponseContent,
  CreateQuickResponseRequest as Schemas_CreateQuickResponseRequest,
  CreateQuickResponseResponseContent as Schemas_CreateQuickResponseResponseContent,
  CreateSessionRequest as Schemas_CreateSessionRequest,
  CreateSessionResponseContent as Schemas_CreateSessionResponseContent,
  DeactivateMessageTemplateRequest as Schemas_DeactivateMessageTemplateRequest,
  DeactivateMessageTemplateResponseContent as Schemas_DeactivateMessageTemplateResponseContent,
  DeleteAIAgentRequest as Schemas_DeleteAIAgentRequest,
  DeleteAIAgentVersionRequest as Schemas_DeleteAIAgentVersionRequest,
  DeleteAIGuardrailRequest as Schemas_DeleteAIGuardrailRequest,
  DeleteAIGuardrailVersionRequest as Schemas_DeleteAIGuardrailVersionRequest,
  DeleteAIPromptRequest as Schemas_DeleteAIPromptRequest,
  DeleteAIPromptVersionRequest as Schemas_DeleteAIPromptVersionRequest,
  DeleteAssistantAssociationRequest as Schemas_DeleteAssistantAssociationRequest,
  DeleteAssistantRequest as Schemas_DeleteAssistantRequest,
  DeleteContentAssociationRequest as Schemas_DeleteContentAssociationRequest,
  DeleteContentRequest as Schemas_DeleteContentRequest,
  DeleteImportJobRequest as Schemas_DeleteImportJobRequest,
  DeleteKnowledgeBaseRequest as Schemas_DeleteKnowledgeBaseRequest,
  DeleteMessageTemplateAttachmentRequest as Schemas_DeleteMessageTemplateAttachmentRequest,
  DeleteMessageTemplateRequest as Schemas_DeleteMessageTemplateRequest,
  DeleteQuickResponseRequest as Schemas_DeleteQuickResponseRequest,
  DependencyFailedException as Schemas_DependencyFailedException,
  GetAIAgentRequest as Schemas_GetAIAgentRequest,
  GetAIAgentResponseContent as Schemas_GetAIAgentResponseContent,
  GetAIGuardrailRequest as Schemas_GetAIGuardrailRequest,
  GetAIGuardrailResponseContent as Schemas_GetAIGuardrailResponseContent,
  GetAIPromptRequest as Schemas_GetAIPromptRequest,
  GetAIPromptResponseContent as Schemas_GetAIPromptResponseContent,
  GetAssistantAssociationRequest as Schemas_GetAssistantAssociationRequest,
  GetAssistantAssociationResponseContent as Schemas_GetAssistantAssociationResponseContent,
  GetAssistantRequest as Schemas_GetAssistantRequest,
  GetAssistantResponseContent as Schemas_GetAssistantResponseContent,
  GetContentAssociationRequest as Schemas_GetContentAssociationRequest,
  GetContentAssociationResponseContent as Schemas_GetContentAssociationResponseContent,
  GetContentRequest as Schemas_GetContentRequest,
  GetContentResponseContent as Schemas_GetContentResponseContent,
  GetContentSummaryRequest as Schemas_GetContentSummaryRequest,
  GetContentSummaryResponseContent as Schemas_GetContentSummaryResponseContent,
  GetImportJobRequest as Schemas_GetImportJobRequest,
  GetImportJobResponseContent as Schemas_GetImportJobResponseContent,
  GetKnowledgeBaseRequest as Schemas_GetKnowledgeBaseRequest,
  GetKnowledgeBaseResponseContent as Schemas_GetKnowledgeBaseResponseContent,
  GetMessageTemplateRequest as Schemas_GetMessageTemplateRequest,
  GetMessageTemplateResponseContent as Schemas_GetMessageTemplateResponseContent,
  GetNextMessageRequest as Schemas_GetNextMessageRequest,
  GetNextMessageResponseContent as Schemas_GetNextMessageResponseContent,
  GetQuickResponseRequest as Schemas_GetQuickResponseRequest,
  GetQuickResponseResponseContent as Schemas_GetQuickResponseResponseContent,
  GetRecommendationsRequest as Schemas_GetRecommendationsRequest,
  GetRecommendationsResponseContent as Schemas_GetRecommendationsResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  ListAIAgentsRequest as Schemas_ListAIAgentsRequest,
  ListAIAgentsResponseContent as Schemas_ListAIAgentsResponseContent,
  ListAIAgentVersionsRequest as Schemas_ListAIAgentVersionsRequest,
  ListAIAgentVersionsResponseContent as Schemas_ListAIAgentVersionsResponseContent,
  ListAIGuardrailsRequest as Schemas_ListAIGuardrailsRequest,
  ListAIGuardrailsResponseContent as Schemas_ListAIGuardrailsResponseContent,
  ListAIGuardrailVersionsRequest as Schemas_ListAIGuardrailVersionsRequest,
  ListAIGuardrailVersionsResponseContent as Schemas_ListAIGuardrailVersionsResponseContent,
  ListAIPromptsRequest as Schemas_ListAIPromptsRequest,
  ListAIPromptsResponseContent as Schemas_ListAIPromptsResponseContent,
  ListAIPromptVersionsRequest as Schemas_ListAIPromptVersionsRequest,
  ListAIPromptVersionsResponseContent as Schemas_ListAIPromptVersionsResponseContent,
  ListAssistantAssociationsRequest as Schemas_ListAssistantAssociationsRequest,
  ListAssistantAssociationsResponseContent as Schemas_ListAssistantAssociationsResponseContent,
  ListAssistantsRequest as Schemas_ListAssistantsRequest,
  ListAssistantsResponseContent as Schemas_ListAssistantsResponseContent,
  ListContentAssociationsRequest as Schemas_ListContentAssociationsRequest,
  ListContentAssociationsResponseContent as Schemas_ListContentAssociationsResponseContent,
  ListContentsRequest as Schemas_ListContentsRequest,
  ListContentsResponseContent as Schemas_ListContentsResponseContent,
  ListImportJobsRequest as Schemas_ListImportJobsRequest,
  ListImportJobsResponseContent as Schemas_ListImportJobsResponseContent,
  ListKnowledgeBasesRequest as Schemas_ListKnowledgeBasesRequest,
  ListKnowledgeBasesResponseContent as Schemas_ListKnowledgeBasesResponseContent,
  ListMessagesRequest as Schemas_ListMessagesRequest,
  ListMessagesResponseContent as Schemas_ListMessagesResponseContent,
  ListMessageTemplatesRequest as Schemas_ListMessageTemplatesRequest,
  ListMessageTemplatesResponseContent as Schemas_ListMessageTemplatesResponseContent,
  ListMessageTemplateVersionsRequest as Schemas_ListMessageTemplateVersionsRequest,
  ListMessageTemplateVersionsResponseContent as Schemas_ListMessageTemplateVersionsResponseContent,
  ListModelsRequest as Schemas_ListModelsRequest,
  ListModelsResponseContent as Schemas_ListModelsResponseContent,
  ListQuickResponsesRequest as Schemas_ListQuickResponsesRequest,
  ListQuickResponsesResponseContent as Schemas_ListQuickResponsesResponseContent,
  ListSpansRequest as Schemas_ListSpansRequest,
  ListSpansResponseContent as Schemas_ListSpansResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotifyRecommendationsReceivedRequest as Schemas_NotifyRecommendationsReceivedRequest,
  NotifyRecommendationsReceivedResponseContent as Schemas_NotifyRecommendationsReceivedResponseContent,
  PreconditionFailedException as Schemas_PreconditionFailedException,
  PutFeedbackRequest as Schemas_PutFeedbackRequest,
  PutFeedbackResponseContent as Schemas_PutFeedbackResponseContent,
  QueryAssistantRequest as Schemas_QueryAssistantRequest,
  QueryAssistantResponseContent as Schemas_QueryAssistantResponseContent,
  RemoveAssistantAIAgentRequest as Schemas_RemoveAssistantAIAgentRequest,
  RemoveKnowledgeBaseTemplateUriRequest as Schemas_RemoveKnowledgeBaseTemplateUriRequest,
  RenderMessageTemplateRequest as Schemas_RenderMessageTemplateRequest,
  RenderMessageTemplateResponseContent as Schemas_RenderMessageTemplateResponseContent,
  RequestTimeoutException as Schemas_RequestTimeoutException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RetrieveRequest as Schemas_RetrieveRequest,
  RetrieveResponseContent as Schemas_RetrieveResponseContent,
  SearchContentRequest as Schemas_SearchContentRequest,
  SearchContentResponseContent as Schemas_SearchContentResponseContent,
  SearchMessageTemplatesRequest as Schemas_SearchMessageTemplatesRequest,
  SearchMessageTemplatesResponseContent as Schemas_SearchMessageTemplatesResponseContent,
  SearchQuickResponsesRequest as Schemas_SearchQuickResponsesRequest,
  SearchQuickResponsesResponseContent as Schemas_SearchQuickResponsesResponseContent,
  SearchSessionsRequest as Schemas_SearchSessionsRequest,
  SearchSessionsResponseContent as Schemas_SearchSessionsResponseContent,
  SendMessageRequest as Schemas_SendMessageRequest,
  SendMessageResponseContent as Schemas_SendMessageResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartContentUploadRequest as Schemas_StartContentUploadRequest,
  StartContentUploadResponseContent as Schemas_StartContentUploadResponseContent,
  StartImportJobRequest as Schemas_StartImportJobRequest,
  StartImportJobResponseContent as Schemas_StartImportJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UnprocessableContentException as Schemas_UnprocessableContentException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAIAgentRequest as Schemas_UpdateAIAgentRequest,
  UpdateAIAgentResponseContent as Schemas_UpdateAIAgentResponseContent,
  UpdateAIGuardrailRequest as Schemas_UpdateAIGuardrailRequest,
  UpdateAIGuardrailResponseContent as Schemas_UpdateAIGuardrailResponseContent,
  UpdateAIPromptRequest as Schemas_UpdateAIPromptRequest,
  UpdateAIPromptResponseContent as Schemas_UpdateAIPromptResponseContent,
  UpdateAssistantAIAgentRequest as Schemas_UpdateAssistantAIAgentRequest,
  UpdateAssistantAIAgentResponseContent as Schemas_UpdateAssistantAIAgentResponseContent,
  UpdateContentRequest as Schemas_UpdateContentRequest,
  UpdateContentResponseContent as Schemas_UpdateContentResponseContent,
  UpdateKnowledgeBaseTemplateUriRequest as Schemas_UpdateKnowledgeBaseTemplateUriRequest,
  UpdateKnowledgeBaseTemplateUriResponseContent as Schemas_UpdateKnowledgeBaseTemplateUriResponseContent,
  UpdateMessageTemplateMetadataRequest as Schemas_UpdateMessageTemplateMetadataRequest,
  UpdateMessageTemplateMetadataResponseContent as Schemas_UpdateMessageTemplateMetadataResponseContent,
  UpdateMessageTemplateRequest as Schemas_UpdateMessageTemplateRequest,
  UpdateMessageTemplateResponseContent as Schemas_UpdateMessageTemplateResponseContent,
  UpdateQuickResponseRequest as Schemas_UpdateQuickResponseRequest,
  UpdateQuickResponseResponseContent as Schemas_UpdateQuickResponseResponseContent,
  UpdateSessionDataRequest as Schemas_UpdateSessionDataRequest,
  UpdateSessionDataResponseContent as Schemas_UpdateSessionDataResponseContent,
  UpdateSessionRequest as Schemas_UpdateSessionRequest,
  UpdateSessionResponseContent as Schemas_UpdateSessionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const qConnectService: AwsServiceDefinition = {
  service: "com.amazonaws.qconnect#WisdomService",
  version: "2020-10-19",
  protocol: "restJson1",
  signingName: "wisdom",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wisdom.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://wisdom.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wisdom.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wisdom.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wisdom.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wisdom.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wisdom-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://wisdom-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wisdom-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wisdom-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wisdom-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wisdom-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wisdom.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://wisdom.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wisdom.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wisdom.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wisdom.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wisdom.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wisdom-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://wisdom-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wisdom-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wisdom-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wisdom-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wisdom-fips.{region}.api.amazonwebservices.eu",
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

const qConnectErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const qConnectErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const qConnectErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const qConnectErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const qConnectErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const qConnectErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const qConnectErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const qConnectErrorDependencyFailedException = {
  name: "DependencyFailedException",
  retryable: null,
  schema: Schemas_DependencyFailedException,
};

const qConnectErrorUnprocessableContentException = {
  name: "UnprocessableContentException",
  retryable: null,
  schema: Schemas_UnprocessableContentException,
};

const qConnectErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: {},
  schema: Schemas_RequestTimeoutException,
};

const qConnectErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const qConnectErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas_PreconditionFailedException,
};

const activateMessageTemplateOperation = () =>
  ({
    name: "ActivateMessageTemplate",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/activate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ActivateMessageTemplateRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_ActivateMessageTemplateRequest.mapFields(
        FxStruct_pick(["versionNumber"]),
      ),
    },
    input: Schemas_ActivateMessageTemplateRequest,
    output: Schemas_ActivateMessageTemplateResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAIAgentOperation = () =>
  ({
    name: "CreateAIAgent",
    method: "POST",
    path: "/assistants/:assistantId/aiagents",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAIAgentRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_CreateAIAgentRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "clientToken",
          "visibilityStatus",
          "name",
          "description",
          "type",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAIAgentRequest,
    output: Schemas_CreateAIAgentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAIAgentVersionOperation = () =>
  ({
    name: "CreateAIAgentVersion",
    method: "POST",
    path: "/assistants/:assistantId/aiagents/:aiAgentId/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAIAgentVersionRequest.mapFields(
        FxStruct_pick(["assistantId", "aiAgentId"]),
      ),
      payload: Schemas_CreateAIAgentVersionRequest.mapFields(
        FxStruct_pick(["modifiedTime", "clientToken"]),
      ),
    },
    input: Schemas_CreateAIAgentVersionRequest,
    output: Schemas_CreateAIAgentVersionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAIGuardrailOperation = () =>
  ({
    name: "CreateAIGuardrail",
    method: "POST",
    path: "/assistants/:assistantId/aiguardrails",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAIGuardrailRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_CreateAIGuardrailRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "blockedOutputsMessaging",
          "visibilityStatus",
          "blockedInputMessaging",
          "description",
          "tags",
          "sensitiveInformationPolicyConfig",
          "contentPolicyConfig",
          "wordPolicyConfig",
          "name",
          "topicPolicyConfig",
          "contextualGroundingPolicyConfig",
        ]),
      ),
    },
    input: Schemas_CreateAIGuardrailRequest,
    output: Schemas_CreateAIGuardrailResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAIGuardrailVersionOperation = () =>
  ({
    name: "CreateAIGuardrailVersion",
    method: "POST",
    path: "/assistants/:assistantId/aiguardrails/:aiGuardrailId/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAIGuardrailVersionRequest.mapFields(
        FxStruct_pick(["assistantId", "aiGuardrailId"]),
      ),
      payload: Schemas_CreateAIGuardrailVersionRequest.mapFields(
        FxStruct_pick(["modifiedTime", "clientToken"]),
      ),
    },
    input: Schemas_CreateAIGuardrailVersionRequest,
    output: Schemas_CreateAIGuardrailVersionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAIPromptOperation = () =>
  ({
    name: "CreateAIPrompt",
    method: "POST",
    path: "/assistants/:assistantId/aiprompts",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAIPromptRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_CreateAIPromptRequest.mapFields(
        FxStruct_pick([
          "templateType",
          "inferenceConfiguration",
          "modelId",
          "apiFormat",
          "clientToken",
          "visibilityStatus",
          "name",
          "templateConfiguration",
          "description",
          "type",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAIPromptRequest,
    output: Schemas_CreateAIPromptResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAIPromptVersionOperation = () =>
  ({
    name: "CreateAIPromptVersion",
    method: "POST",
    path: "/assistants/:assistantId/aiprompts/:aiPromptId/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAIPromptVersionRequest.mapFields(
        FxStruct_pick(["assistantId", "aiPromptId"]),
      ),
      payload: Schemas_CreateAIPromptVersionRequest.mapFields(
        FxStruct_pick(["modifiedTime", "clientToken"]),
      ),
    },
    input: Schemas_CreateAIPromptVersionRequest,
    output: Schemas_CreateAIPromptVersionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAssistantOperation = () =>
  ({
    name: "CreateAssistant",
    method: "POST",
    path: "/assistants",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAssistantRequest.mapFields(
        FxStruct_pick([
          "serverSideEncryptionConfiguration",
          "clientToken",
          "name",
          "description",
          "type",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAssistantRequest,
    output: Schemas_CreateAssistantResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createAssistantAssociationOperation = () =>
  ({
    name: "CreateAssistantAssociation",
    method: "POST",
    path: "/assistants/:assistantId/associations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAssistantAssociationRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_CreateAssistantAssociationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "associationType",
          "association",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAssistantAssociationRequest,
    output: Schemas_CreateAssistantAssociationResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createContentOperation = () =>
  ({
    name: "CreateContent",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/contents",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateContentRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_CreateContentRequest.mapFields(
        FxStruct_pick([
          "metadata",
          "overrideLinkOutUri",
          "uploadId",
          "clientToken",
          "name",
          "title",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateContentRequest,
    output: Schemas_CreateContentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createContentAssociationOperation = () =>
  ({
    name: "CreateContentAssociation",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId/associations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateContentAssociationRequest.mapFields(
        FxStruct_pick(["contentId", "knowledgeBaseId"]),
      ),
      payload: Schemas_CreateContentAssociationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "associationType",
          "association",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateContentAssociationRequest,
    output: Schemas_CreateContentAssociationResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createKnowledgeBaseOperation = () =>
  ({
    name: "CreateKnowledgeBase",
    method: "POST",
    path: "/knowledgeBases",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateKnowledgeBaseRequest.mapFields(
        FxStruct_pick([
          "renderingConfiguration",
          "serverSideEncryptionConfiguration",
          "sourceConfiguration",
          "clientToken",
          "name",
          "description",
          "vectorIngestionConfiguration",
          "knowledgeBaseType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateKnowledgeBaseRequest,
    output: Schemas_CreateKnowledgeBaseResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createMessageTemplateOperation = () =>
  ({
    name: "CreateMessageTemplate",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMessageTemplateRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_CreateMessageTemplateRequest.mapFields(
        FxStruct_pick([
          "sourceConfiguration",
          "clientToken",
          "groupingConfiguration",
          "name",
          "description",
          "defaultAttributes",
          "language",
          "content",
          "channelSubtype",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMessageTemplateRequest,
    output: Schemas_CreateMessageTemplateResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createMessageTemplateAttachmentOperation = () =>
  ({
    name: "CreateMessageTemplateAttachment",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/attachments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMessageTemplateAttachmentRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_CreateMessageTemplateAttachmentRequest.mapFields(
        FxStruct_pick(["clientToken", "contentDisposition", "name", "body"]),
      ),
    },
    input: Schemas_CreateMessageTemplateAttachmentRequest,
    output: Schemas_CreateMessageTemplateAttachmentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createMessageTemplateVersionOperation = () =>
  ({
    name: "CreateMessageTemplateVersion",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMessageTemplateVersionRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_CreateMessageTemplateVersionRequest.mapFields(
        FxStruct_pick(["messageTemplateContentSha256"]),
      ),
    },
    input: Schemas_CreateMessageTemplateVersionRequest,
    output: Schemas_CreateMessageTemplateVersionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createQuickResponseOperation = () =>
  ({
    name: "CreateQuickResponse",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/quickResponses",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateQuickResponseRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_CreateQuickResponseRequest.mapFields(
        FxStruct_pick([
          "shortcutKey",
          "channels",
          "clientToken",
          "groupingConfiguration",
          "name",
          "description",
          "language",
          "isActive",
          "contentType",
          "content",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateQuickResponseRequest,
    output: Schemas_CreateQuickResponseResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const createSessionOperation = () =>
  ({
    name: "CreateSession",
    method: "POST",
    path: "/assistants/:assistantId/sessions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSessionRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_CreateSessionRequest.mapFields(
        FxStruct_pick([
          "removeOrchestratorConfigurationList",
          "tagFilter",
          "aiAgentConfiguration",
          "clientToken",
          "name",
          "contactArn",
          "orchestratorConfigurationList",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSessionRequest,
    output: Schemas_CreateSessionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorDependencyFailedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deactivateMessageTemplateOperation = () =>
  ({
    name: "DeactivateMessageTemplate",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/deactivate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeactivateMessageTemplateRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_DeactivateMessageTemplateRequest.mapFields(
        FxStruct_pick(["versionNumber"]),
      ),
    },
    input: Schemas_DeactivateMessageTemplateRequest,
    output: Schemas_DeactivateMessageTemplateResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAIAgentOperation = () =>
  ({
    name: "DeleteAIAgent",
    method: "DELETE",
    path: "/assistants/:assistantId/aiagents/:aiAgentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAIAgentRequest.mapFields(
        FxStruct_pick(["assistantId", "aiAgentId"]),
      ),
    },
    input: Schemas_DeleteAIAgentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAIAgentVersionOperation = () =>
  ({
    name: "DeleteAIAgentVersion",
    method: "DELETE",
    path: "/assistants/:assistantId/aiagents/:aiAgentId/versions/:versionNumber",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAIAgentVersionRequest.mapFields(
        FxStruct_pick(["assistantId", "aiAgentId", "versionNumber"]),
      ),
    },
    input: Schemas_DeleteAIAgentVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAIGuardrailOperation = () =>
  ({
    name: "DeleteAIGuardrail",
    method: "DELETE",
    path: "/assistants/:assistantId/aiguardrails/:aiGuardrailId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAIGuardrailRequest.mapFields(
        FxStruct_pick(["assistantId", "aiGuardrailId"]),
      ),
    },
    input: Schemas_DeleteAIGuardrailRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAIGuardrailVersionOperation = () =>
  ({
    name: "DeleteAIGuardrailVersion",
    method: "DELETE",
    path: "/assistants/:assistantId/aiguardrails/:aiGuardrailId/versions/:versionNumber",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAIGuardrailVersionRequest.mapFields(
        FxStruct_pick(["assistantId", "aiGuardrailId", "versionNumber"]),
      ),
    },
    input: Schemas_DeleteAIGuardrailVersionRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAIPromptOperation = () =>
  ({
    name: "DeleteAIPrompt",
    method: "DELETE",
    path: "/assistants/:assistantId/aiprompts/:aiPromptId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAIPromptRequest.mapFields(
        FxStruct_pick(["assistantId", "aiPromptId"]),
      ),
    },
    input: Schemas_DeleteAIPromptRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAIPromptVersionOperation = () =>
  ({
    name: "DeleteAIPromptVersion",
    method: "DELETE",
    path: "/assistants/:assistantId/aiprompts/:aiPromptId/versions/:versionNumber",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAIPromptVersionRequest.mapFields(
        FxStruct_pick(["assistantId", "versionNumber", "aiPromptId"]),
      ),
    },
    input: Schemas_DeleteAIPromptVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAssistantOperation = () =>
  ({
    name: "DeleteAssistant",
    method: "DELETE",
    path: "/assistants/:assistantId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAssistantRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
    },
    input: Schemas_DeleteAssistantRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteAssistantAssociationOperation = () =>
  ({
    name: "DeleteAssistantAssociation",
    method: "DELETE",
    path: "/assistants/:assistantId/associations/:assistantAssociationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAssistantAssociationRequest.mapFields(
        FxStruct_pick(["assistantId", "assistantAssociationId"]),
      ),
    },
    input: Schemas_DeleteAssistantAssociationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteContentOperation = () =>
  ({
    name: "DeleteContent",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteContentRequest.mapFields(
        FxStruct_pick(["contentId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteContentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteContentAssociationOperation = () =>
  ({
    name: "DeleteContentAssociation",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId/associations/:contentAssociationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteContentAssociationRequest.mapFields(
        FxStruct_pick(["contentAssociationId", "contentId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteContentAssociationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteImportJobOperation = () =>
  ({
    name: "DeleteImportJob",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/importJobs/:importJobId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteImportJobRequest.mapFields(
        FxStruct_pick(["importJobId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteImportJobRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteKnowledgeBaseOperation = () =>
  ({
    name: "DeleteKnowledgeBase",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteKnowledgeBaseRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteMessageTemplateOperation = () =>
  ({
    name: "DeleteMessageTemplate",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMessageTemplateRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
    },
    input: Schemas_DeleteMessageTemplateRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteMessageTemplateAttachmentOperation = () =>
  ({
    name: "DeleteMessageTemplateAttachment",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/attachments/:attachmentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMessageTemplateAttachmentRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId", "attachmentId"]),
      ),
    },
    input: Schemas_DeleteMessageTemplateAttachmentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const deleteQuickResponseOperation = () =>
  ({
    name: "DeleteQuickResponse",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/quickResponses/:quickResponseId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteQuickResponseRequest.mapFields(
        FxStruct_pick(["quickResponseId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteQuickResponseRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getAIAgentOperation = () =>
  ({
    name: "GetAIAgent",
    method: "GET",
    path: "/assistants/:assistantId/aiagents/:aiAgentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAIAgentRequest.mapFields(
        FxStruct_pick(["assistantId", "aiAgentId"]),
      ),
    },
    input: Schemas_GetAIAgentRequest,
    output: Schemas_GetAIAgentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getAIGuardrailOperation = () =>
  ({
    name: "GetAIGuardrail",
    method: "GET",
    path: "/assistants/:assistantId/aiguardrails/:aiGuardrailId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAIGuardrailRequest.mapFields(
        FxStruct_pick(["assistantId", "aiGuardrailId"]),
      ),
    },
    input: Schemas_GetAIGuardrailRequest,
    output: Schemas_GetAIGuardrailResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getAIPromptOperation = () =>
  ({
    name: "GetAIPrompt",
    method: "GET",
    path: "/assistants/:assistantId/aiprompts/:aiPromptId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAIPromptRequest.mapFields(
        FxStruct_pick(["assistantId", "aiPromptId"]),
      ),
    },
    input: Schemas_GetAIPromptRequest,
    output: Schemas_GetAIPromptResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getAssistantOperation = () =>
  ({
    name: "GetAssistant",
    method: "GET",
    path: "/assistants/:assistantId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssistantRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
    },
    input: Schemas_GetAssistantRequest,
    output: Schemas_GetAssistantResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getAssistantAssociationOperation = () =>
  ({
    name: "GetAssistantAssociation",
    method: "GET",
    path: "/assistants/:assistantId/associations/:assistantAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssistantAssociationRequest.mapFields(
        FxStruct_pick(["assistantId", "assistantAssociationId"]),
      ),
    },
    input: Schemas_GetAssistantAssociationRequest,
    output: Schemas_GetAssistantAssociationResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getContentOperation = () =>
  ({
    name: "GetContent",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetContentRequest.mapFields(
        FxStruct_pick(["contentId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetContentRequest,
    output: Schemas_GetContentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getContentAssociationOperation = () =>
  ({
    name: "GetContentAssociation",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId/associations/:contentAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetContentAssociationRequest.mapFields(
        FxStruct_pick(["contentAssociationId", "contentId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetContentAssociationRequest,
    output: Schemas_GetContentAssociationResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getContentSummaryOperation = () =>
  ({
    name: "GetContentSummary",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId/summary",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetContentSummaryRequest.mapFields(
        FxStruct_pick(["contentId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetContentSummaryRequest,
    output: Schemas_GetContentSummaryResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getImportJobOperation = () =>
  ({
    name: "GetImportJob",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/importJobs/:importJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImportJobRequest.mapFields(
        FxStruct_pick(["importJobId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetImportJobRequest,
    output: Schemas_GetImportJobResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getKnowledgeBaseOperation = () =>
  ({
    name: "GetKnowledgeBase",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetKnowledgeBaseRequest,
    output: Schemas_GetKnowledgeBaseResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getMessageTemplateOperation = () =>
  ({
    name: "GetMessageTemplate",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMessageTemplateRequest.mapFields(
        FxStruct_pick(["messageTemplateId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetMessageTemplateRequest,
    output: Schemas_GetMessageTemplateResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getNextMessageOperation = () =>
  ({
    name: "GetNextMessage",
    method: "GET",
    path: "/assistants/:assistantId/sessions/:sessionId/messages/next",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNextMessageRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      query: Schemas_GetNextMessageRequest.mapFields(
        FxStruct_pick(["nextMessageToken"]),
      ),
    },
    input: Schemas_GetNextMessageRequest,
    output: Schemas_GetNextMessageResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnprocessableContentException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getQuickResponseOperation = () =>
  ({
    name: "GetQuickResponse",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/quickResponses/:quickResponseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetQuickResponseRequest.mapFields(
        FxStruct_pick(["quickResponseId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetQuickResponseRequest,
    output: Schemas_GetQuickResponseResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getRecommendationsOperation = () =>
  ({
    name: "GetRecommendations",
    method: "GET",
    path: "/assistants/:assistantId/sessions/:sessionId/recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendationsRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      query: Schemas_GetRecommendationsRequest.mapFields(
        FxStruct_pick([
          "waitTimeSeconds",
          "nextChunkToken",
          "maxResults",
          "recommendationType",
        ]),
      ),
    },
    input: Schemas_GetRecommendationsRequest,
    output: Schemas_GetRecommendationsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/assistants/:assistantId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAIAgentVersionsOperation = () =>
  ({
    name: "ListAIAgentVersions",
    method: "GET",
    path: "/assistants/:assistantId/aiagents/:aiAgentId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAIAgentVersionsRequest.mapFields(
        FxStruct_pick(["assistantId", "aiAgentId"]),
      ),
      query: Schemas_ListAIAgentVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: Schemas_ListAIAgentVersionsRequest,
    output: Schemas_ListAIAgentVersionsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAIAgentsOperation = () =>
  ({
    name: "ListAIAgents",
    method: "GET",
    path: "/assistants/:assistantId/aiagents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAIAgentsRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_ListAIAgentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: Schemas_ListAIAgentsRequest,
    output: Schemas_ListAIAgentsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAIGuardrailVersionsOperation = () =>
  ({
    name: "ListAIGuardrailVersions",
    method: "GET",
    path: "/assistants/:assistantId/aiguardrails/:aiGuardrailId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAIGuardrailVersionsRequest.mapFields(
        FxStruct_pick(["assistantId", "aiGuardrailId"]),
      ),
      query: Schemas_ListAIGuardrailVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAIGuardrailVersionsRequest,
    output: Schemas_ListAIGuardrailVersionsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAIGuardrailsOperation = () =>
  ({
    name: "ListAIGuardrails",
    method: "GET",
    path: "/assistants/:assistantId/aiguardrails",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAIGuardrailsRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_ListAIGuardrailsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAIGuardrailsRequest,
    output: Schemas_ListAIGuardrailsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAIPromptVersionsOperation = () =>
  ({
    name: "ListAIPromptVersions",
    method: "GET",
    path: "/assistants/:assistantId/aiprompts/:aiPromptId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAIPromptVersionsRequest.mapFields(
        FxStruct_pick(["assistantId", "aiPromptId"]),
      ),
      query: Schemas_ListAIPromptVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: Schemas_ListAIPromptVersionsRequest,
    output: Schemas_ListAIPromptVersionsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAIPromptsOperation = () =>
  ({
    name: "ListAIPrompts",
    method: "GET",
    path: "/assistants/:assistantId/aiprompts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAIPromptsRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_ListAIPromptsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: Schemas_ListAIPromptsRequest,
    output: Schemas_ListAIPromptsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAssistantAssociationsOperation = () =>
  ({
    name: "ListAssistantAssociations",
    method: "GET",
    path: "/assistants/:assistantId/associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssistantAssociationsRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_ListAssistantAssociationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssistantAssociationsRequest,
    output: Schemas_ListAssistantAssociationsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listAssistantsOperation = () =>
  ({
    name: "ListAssistants",
    method: "GET",
    path: "/assistants",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssistantsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssistantsRequest,
    output: Schemas_ListAssistantsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listContentAssociationsOperation = () =>
  ({
    name: "ListContentAssociations",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId/associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListContentAssociationsRequest.mapFields(
        FxStruct_pick(["contentId", "knowledgeBaseId"]),
      ),
      query: Schemas_ListContentAssociationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListContentAssociationsRequest,
    output: Schemas_ListContentAssociationsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listContentsOperation = () =>
  ({
    name: "ListContents",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/contents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListContentsRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_ListContentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListContentsRequest,
    output: Schemas_ListContentsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listImportJobsOperation = () =>
  ({
    name: "ListImportJobs",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/importJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListImportJobsRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_ListImportJobsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListImportJobsRequest,
    output: Schemas_ListImportJobsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listKnowledgeBasesOperation = () =>
  ({
    name: "ListKnowledgeBases",
    method: "GET",
    path: "/knowledgeBases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListKnowledgeBasesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListKnowledgeBasesRequest,
    output: Schemas_ListKnowledgeBasesResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listMessageTemplateVersionsOperation = () =>
  ({
    name: "ListMessageTemplateVersions",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMessageTemplateVersionsRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      query: Schemas_ListMessageTemplateVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMessageTemplateVersionsRequest,
    output: Schemas_ListMessageTemplateVersionsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listMessageTemplatesOperation = () =>
  ({
    name: "ListMessageTemplates",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMessageTemplatesRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_ListMessageTemplatesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMessageTemplatesRequest,
    output: Schemas_ListMessageTemplatesResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listMessagesOperation = () =>
  ({
    name: "ListMessages",
    method: "GET",
    path: "/assistants/:assistantId/sessions/:sessionId/messages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMessagesRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      query: Schemas_ListMessagesRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMessagesRequest,
    output: Schemas_ListMessagesResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listModelsOperation = () =>
  ({
    name: "ListModels",
    method: "GET",
    path: "/assistants/:assistantId/models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListModelsRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_ListModelsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "modelLifecycle",
          "aiPromptType",
        ]),
      ),
    },
    input: Schemas_ListModelsRequest,
    output: Schemas_ListModelsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listQuickResponsesOperation = () =>
  ({
    name: "ListQuickResponses",
    method: "GET",
    path: "/knowledgeBases/:knowledgeBaseId/quickResponses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListQuickResponsesRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_ListQuickResponsesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListQuickResponsesRequest,
    output: Schemas_ListQuickResponsesResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listSpansOperation = () =>
  ({
    name: "ListSpans",
    method: "GET",
    path: "/assistants/:assistantId/sessions/:sessionId/spans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSpansRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      query: Schemas_ListSpansRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSpansRequest,
    output: Schemas_ListSpansResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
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
    errors: [qConnectErrorResourceNotFoundException],
  }) as const;

const notifyRecommendationsReceivedOperation = () =>
  ({
    name: "NotifyRecommendationsReceived",
    method: "POST",
    path: "/assistants/:assistantId/sessions/:sessionId/recommendations/notify",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_NotifyRecommendationsReceivedRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      payload: Schemas_NotifyRecommendationsReceivedRequest.mapFields(
        FxStruct_pick(["recommendationIds"]),
      ),
    },
    input: Schemas_NotifyRecommendationsReceivedRequest,
    output: Schemas_NotifyRecommendationsReceivedResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const putFeedbackOperation = () =>
  ({
    name: "PutFeedback",
    method: "PUT",
    path: "/assistants/:assistantId/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutFeedbackRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_PutFeedbackRequest.mapFields(
        FxStruct_pick(["targetId", "contentFeedback", "targetType"]),
      ),
    },
    input: Schemas_PutFeedbackRequest,
    output: Schemas_PutFeedbackResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const queryAssistantOperation = () =>
  ({
    name: "QueryAssistant",
    method: "POST",
    path: "/assistants/:assistantId/query",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_QueryAssistantRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_QueryAssistantRequest.mapFields(
        FxStruct_pick([
          "queryCondition",
          "nextToken",
          "maxResults",
          "overrideKnowledgeBaseSearchType",
          "queryText",
          "queryInputData",
          "sessionId",
        ]),
      ),
    },
    input: Schemas_QueryAssistantRequest,
    output: Schemas_QueryAssistantResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorRequestTimeoutException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const removeAssistantAIAgentOperation = () =>
  ({
    name: "RemoveAssistantAIAgent",
    method: "DELETE",
    path: "/assistants/:assistantId/aiagentConfiguration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveAssistantAIAgentRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_RemoveAssistantAIAgentRequest.mapFields(
        FxStruct_pick(["aiAgentType", "orchestratorUseCase"]),
      ),
    },
    input: Schemas_RemoveAssistantAIAgentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const removeKnowledgeBaseTemplateUriOperation = () =>
  ({
    name: "RemoveKnowledgeBaseTemplateUri",
    method: "DELETE",
    path: "/knowledgeBases/:knowledgeBaseId/templateUri",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveKnowledgeBaseTemplateUriRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
    },
    input: Schemas_RemoveKnowledgeBaseTemplateUriRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const renderMessageTemplateOperation = () =>
  ({
    name: "RenderMessageTemplate",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/render",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RenderMessageTemplateRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_RenderMessageTemplateRequest.mapFields(
        FxStruct_pick(["attributes"]),
      ),
    },
    input: Schemas_RenderMessageTemplateRequest,
    output: Schemas_RenderMessageTemplateResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const retrieveOperation = () =>
  ({
    name: "Retrieve",
    method: "POST",
    path: "/assistants/:assistantId/retrieve",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RetrieveRequest.mapFields(FxStruct_pick(["assistantId"])),
      payload: Schemas_RetrieveRequest.mapFields(
        FxStruct_pick(["retrievalConfiguration", "retrievalQuery"]),
      ),
    },
    input: Schemas_RetrieveRequest,
    output: Schemas_RetrieveResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorDependencyFailedException,
      qConnectErrorRequestTimeoutException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const searchContentOperation = () =>
  ({
    name: "SearchContent",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchContentRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_SearchContentRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_SearchContentRequest.mapFields(
        FxStruct_pick(["searchExpression"]),
      ),
    },
    input: Schemas_SearchContentRequest,
    output: Schemas_SearchContentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const searchMessageTemplatesOperation = () =>
  ({
    name: "SearchMessageTemplates",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/search/messageTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchMessageTemplatesRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_SearchMessageTemplatesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_SearchMessageTemplatesRequest.mapFields(
        FxStruct_pick(["searchExpression"]),
      ),
    },
    input: Schemas_SearchMessageTemplatesRequest,
    output: Schemas_SearchMessageTemplatesResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const searchQuickResponsesOperation = () =>
  ({
    name: "SearchQuickResponses",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/search/quickResponses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchQuickResponsesRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_SearchQuickResponsesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_SearchQuickResponsesRequest.mapFields(
        FxStruct_pick(["searchExpression", "attributes"]),
      ),
    },
    input: Schemas_SearchQuickResponsesRequest,
    output: Schemas_SearchQuickResponsesResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorRequestTimeoutException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const searchSessionsOperation = () =>
  ({
    name: "SearchSessions",
    method: "POST",
    path: "/assistants/:assistantId/searchSessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchSessionsRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      query: Schemas_SearchSessionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_SearchSessionsRequest.mapFields(
        FxStruct_pick(["searchExpression"]),
      ),
    },
    input: Schemas_SearchSessionsRequest,
    output: Schemas_SearchSessionsResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const sendMessageOperation = () =>
  ({
    name: "SendMessage",
    method: "POST",
    path: "/assistants/:assistantId/sessions/:sessionId/message",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendMessageRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      payload: Schemas_SendMessageRequest.mapFields(
        FxStruct_pick([
          "conversationContext",
          "metadata",
          "configuration",
          "clientToken",
          "orchestratorUseCase",
          "type",
          "message",
          "aiAgentId",
          "originRequestId",
        ]),
      ),
    },
    input: Schemas_SendMessageRequest,
    output: Schemas_SendMessageResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorDependencyFailedException,
      qConnectErrorRequestTimeoutException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const startContentUploadOperation = () =>
  ({
    name: "StartContentUpload",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/upload",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartContentUploadRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_StartContentUploadRequest.mapFields(
        FxStruct_pick(["presignedUrlTimeToLive", "contentType"]),
      ),
    },
    input: Schemas_StartContentUploadRequest,
    output: Schemas_StartContentUploadResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const startImportJobOperation = () =>
  ({
    name: "StartImportJob",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/importJobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartImportJobRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_StartImportJobRequest.mapFields(
        FxStruct_pick([
          "metadata",
          "uploadId",
          "clientToken",
          "externalSourceConfiguration",
          "importJobType",
        ]),
      ),
    },
    input: Schemas_StartImportJobRequest,
    output: Schemas_StartImportJobResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorServiceQuotaExceededException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qConnectErrorResourceNotFoundException,
      qConnectErrorTooManyTagsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [qConnectErrorResourceNotFoundException],
  }) as const;

const updateAIAgentOperation = () =>
  ({
    name: "UpdateAIAgent",
    method: "POST",
    path: "/assistants/:assistantId/aiagents/:aiAgentId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAIAgentRequest.mapFields(
        FxStruct_pick(["assistantId", "aiAgentId"]),
      ),
      payload: Schemas_UpdateAIAgentRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "clientToken",
          "visibilityStatus",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateAIAgentRequest,
    output: Schemas_UpdateAIAgentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateAIGuardrailOperation = () =>
  ({
    name: "UpdateAIGuardrail",
    method: "POST",
    path: "/assistants/:assistantId/aiguardrails/:aiGuardrailId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAIGuardrailRequest.mapFields(
        FxStruct_pick(["assistantId", "aiGuardrailId"]),
      ),
      payload: Schemas_UpdateAIGuardrailRequest.mapFields(
        FxStruct_pick([
          "sensitiveInformationPolicyConfig",
          "contentPolicyConfig",
          "clientToken",
          "wordPolicyConfig",
          "visibilityStatus",
          "blockedOutputsMessaging",
          "blockedInputMessaging",
          "description",
          "topicPolicyConfig",
          "contextualGroundingPolicyConfig",
        ]),
      ),
    },
    input: Schemas_UpdateAIGuardrailRequest,
    output: Schemas_UpdateAIGuardrailResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateAIPromptOperation = () =>
  ({
    name: "UpdateAIPrompt",
    method: "POST",
    path: "/assistants/:assistantId/aiprompts/:aiPromptId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAIPromptRequest.mapFields(
        FxStruct_pick(["assistantId", "aiPromptId"]),
      ),
      payload: Schemas_UpdateAIPromptRequest.mapFields(
        FxStruct_pick([
          "inferenceConfiguration",
          "modelId",
          "clientToken",
          "visibilityStatus",
          "templateConfiguration",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateAIPromptRequest,
    output: Schemas_UpdateAIPromptResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateAssistantAIAgentOperation = () =>
  ({
    name: "UpdateAssistantAIAgent",
    method: "POST",
    path: "/assistants/:assistantId/aiagentConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssistantAIAgentRequest.mapFields(
        FxStruct_pick(["assistantId"]),
      ),
      payload: Schemas_UpdateAssistantAIAgentRequest.mapFields(
        FxStruct_pick(["aiAgentType", "configuration", "orchestratorUseCase"]),
      ),
    },
    input: Schemas_UpdateAssistantAIAgentRequest,
    output: Schemas_UpdateAssistantAIAgentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateContentOperation = () =>
  ({
    name: "UpdateContent",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/contents/:contentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateContentRequest.mapFields(
        FxStruct_pick(["contentId", "knowledgeBaseId"]),
      ),
      payload: Schemas_UpdateContentRequest.mapFields(
        FxStruct_pick([
          "revisionId",
          "metadata",
          "removeOverrideLinkOutUri",
          "overrideLinkOutUri",
          "uploadId",
          "title",
        ]),
      ),
    },
    input: Schemas_UpdateContentRequest,
    output: Schemas_UpdateContentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorPreconditionFailedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateKnowledgeBaseTemplateUriOperation = () =>
  ({
    name: "UpdateKnowledgeBaseTemplateUri",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/templateUri",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateKnowledgeBaseTemplateUriRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_UpdateKnowledgeBaseTemplateUriRequest.mapFields(
        FxStruct_pick(["templateUri"]),
      ),
    },
    input: Schemas_UpdateKnowledgeBaseTemplateUriRequest,
    output: Schemas_UpdateKnowledgeBaseTemplateUriResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateMessageTemplateOperation = () =>
  ({
    name: "UpdateMessageTemplate",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMessageTemplateRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_UpdateMessageTemplateRequest.mapFields(
        FxStruct_pick([
          "sourceConfiguration",
          "defaultAttributes",
          "language",
          "content",
        ]),
      ),
    },
    input: Schemas_UpdateMessageTemplateRequest,
    output: Schemas_UpdateMessageTemplateResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateMessageTemplateMetadataOperation = () =>
  ({
    name: "UpdateMessageTemplateMetadata",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/messageTemplates/:messageTemplateId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMessageTemplateMetadataRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: Schemas_UpdateMessageTemplateMetadataRequest.mapFields(
        FxStruct_pick(["groupingConfiguration", "name", "description"]),
      ),
    },
    input: Schemas_UpdateMessageTemplateMetadataRequest,
    output: Schemas_UpdateMessageTemplateMetadataResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateQuickResponseOperation = () =>
  ({
    name: "UpdateQuickResponse",
    method: "POST",
    path: "/knowledgeBases/:knowledgeBaseId/quickResponses/:quickResponseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateQuickResponseRequest.mapFields(
        FxStruct_pick(["quickResponseId", "knowledgeBaseId"]),
      ),
      payload: Schemas_UpdateQuickResponseRequest.mapFields(
        FxStruct_pick([
          "description",
          "language",
          "isActive",
          "content",
          "removeShortcutKey",
          "shortcutKey",
          "channels",
          "removeGroupingConfiguration",
          "groupingConfiguration",
          "name",
          "removeDescription",
          "contentType",
        ]),
      ),
    },
    input: Schemas_UpdateQuickResponseRequest,
    output: Schemas_UpdateQuickResponseResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorPreconditionFailedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateSessionOperation = () =>
  ({
    name: "UpdateSession",
    method: "POST",
    path: "/assistants/:assistantId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      payload: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick([
          "removeOrchestratorConfigurationList",
          "tagFilter",
          "aiAgentConfiguration",
          "orchestratorConfigurationList",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateSessionRequest,
    output: Schemas_UpdateSessionResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const updateSessionDataOperation = () =>
  ({
    name: "UpdateSessionData",
    method: "PATCH",
    path: "/assistants/:assistantId/sessions/:sessionId/data",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSessionDataRequest.mapFields(
        FxStruct_pick(["assistantId", "sessionId"]),
      ),
      payload: Schemas_UpdateSessionDataRequest.mapFields(
        FxStruct_pick(["data", "namespace"]),
      ),
    },
    input: Schemas_UpdateSessionDataRequest,
    output: Schemas_UpdateSessionDataResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

/** Activates a specific version of the Amazon Q in Connect message template. After the version is activated, the previous active version will be deactivated automatically. You can use the $ACTIVE_VERSION qualifier later to reference the version that is in active status. */
export const makeActivateMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(activateMessageTemplateOperation()),
  );

/** Creates an Amazon Q in Connect AI Agent. */
export const makeCreateAIAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIAgentOperation()),
  );

/** Creates and Amazon Q in Connect AI Agent version. */
export const makeCreateAIAgentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIAgentVersionOperation()),
  );

/** Creates an Amazon Q in Connect AI Guardrail. */
export const makeCreateAIGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIGuardrailOperation()),
  );

/** Creates an Amazon Q in Connect AI Guardrail version. */
export const makeCreateAIGuardrailVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIGuardrailVersionOperation()),
  );

/** Creates an Amazon Q in Connect AI Prompt. */
export const makeCreateAIPrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIPromptOperation()),
  );

/** Creates an Amazon Q in Connect AI Prompt version. */
export const makeCreateAIPromptVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIPromptVersionOperation()),
  );

/** Creates an Amazon Q in Connect assistant. */
export const makeCreateAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAssistantOperation()),
  );

/** Creates an association between an Amazon Q in Connect assistant and another resource. Currently, the only supported association is with a knowledge base. An assistant can have only a single association. */
export const makeCreateAssistantAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAssistantAssociationOperation()),
  );

/** Creates Amazon Q in Connect content. Before to calling this API, use StartContentUpload to upload an asset. */
export const makeCreateContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createContentOperation()),
  );

/** Creates an association between a content resource in a knowledge base and step-by-step guides. Step-by-step guides offer instructions to agents for resolving common customer issues. You create a content association to integrate Amazon Q in Connect and step-by-step guides. */
export const makeCreateContentAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createContentAssociationOperation()),
  );

/** Creates a knowledge base. */
export const makeCreateKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createKnowledgeBaseOperation()),
  );

/** Creates an Amazon Q in Connect message template. The name of the message template has to be unique for each knowledge base. The channel subtype of the message template is immutable and cannot be modified after creation. After the message template is created, you can use the $LATEST qualifier to reference the created message template. */
export const makeCreateMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createMessageTemplateOperation()),
  );

/** Uploads an attachment file to the specified Amazon Q in Connect message template. The name of the message template attachment has to be unique for each message template referenced by the $LATEST qualifier. The body of the attachment file should be encoded using base64 encoding. After the file is uploaded, you can use the pre-signed Amazon S3 URL returned in response to download the uploaded file. */
export const makeCreateMessageTemplateAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      createMessageTemplateAttachmentOperation(),
    ),
  );

/** Creates a new Amazon Q in Connect message template version from the current content and configuration of a message template. Versions are immutable and monotonically increasing. Once a version is created, you can reference a specific version of the message template by passing in &lt;message-template-id&gt;:&lt;versionNumber&gt; as the message template identifier. An error is displayed if the supplied messageTemplateContentSha256 is different from the messageTemplateContentSha256 of the message template with $LATEST qualifier. If multiple CreateMessageTemplateVersion requests are made while the message template remains the same, only the first invocation creates a new version and the succeeding requests will return the same response as the first invocation. */
export const makeCreateMessageTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createMessageTemplateVersionOperation()),
  );

/** Creates an Amazon Q in Connect quick response. */
export const makeCreateQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createQuickResponseOperation()),
  );

/** Creates a session. A session is a contextual container used for generating recommendations. Connect Customer creates a new Amazon Q in Connect session for each contact on which Amazon Q in Connect is enabled. */
export const makeCreateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createSessionOperation()),
  );

/** Deactivates a specific version of the Amazon Q in Connect message template . After the version is deactivated, you can no longer use the $ACTIVE_VERSION qualifier to reference the version in active status. */
export const makeDeactivateMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deactivateMessageTemplateOperation()),
  );

/** Deletes an Amazon Q in Connect AI Agent. Success means AWS accepted the request. */
export const makeDeleteAIAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIAgentOperation()),
  );

/** Deletes an Amazon Q in Connect AI Agent Version. Success means AWS accepted the request. */
export const makeDeleteAIAgentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIAgentVersionOperation()),
  );

/** Deletes an Amazon Q in Connect AI Guardrail. Success means AWS accepted the request. */
export const makeDeleteAIGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIGuardrailOperation()),
  );

/** Delete and Amazon Q in Connect AI Guardrail version. Success means AWS accepted the request. */
export const makeDeleteAIGuardrailVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIGuardrailVersionOperation()),
  );

/** Deletes an Amazon Q in Connect AI Prompt. Success means AWS accepted the request. */
export const makeDeleteAIPrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIPromptOperation()),
  );

/** Delete and Amazon Q in Connect AI Prompt version. Success means AWS accepted the request. */
export const makeDeleteAIPromptVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIPromptVersionOperation()),
  );

/** Deletes an assistant. Success means AWS accepted the request. */
export const makeDeleteAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAssistantOperation()),
  );

/** Deletes an assistant association. Success means AWS accepted the request. */
export const makeDeleteAssistantAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAssistantAssociationOperation()),
  );

/** Deletes the content. Success means AWS accepted the request. */
export const makeDeleteContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteContentOperation()),
  );

/** Deletes the content association. Success means AWS accepted the request. */
export const makeDeleteContentAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteContentAssociationOperation()),
  );

/** Deletes the quick response import job. Success means AWS accepted the request. */
export const makeDeleteImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteImportJobOperation()),
  );

/** Deletes the knowledge base. Success means AWS accepted the request. */
export const makeDeleteKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteKnowledgeBaseOperation()),
  );

/** Deletes an Amazon Q in Connect message template entirely or a specific version of the message template if version is supplied in the request. You can provide the message template identifier as &lt;message-template-id&gt;:&lt;versionNumber&gt; to delete a specific version of the message template. If it is not supplied, the message template and all available versions will be deleted. Success means AWS accepted the request. */
export const makeDeleteMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteMessageTemplateOperation()),
  );

/** Deletes the attachment file from the Amazon Q in Connect message template that is referenced by $LATEST qualifier. Attachments on available message template versions will remain unchanged. Success means AWS accepted the request. */
export const makeDeleteMessageTemplateAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      deleteMessageTemplateAttachmentOperation(),
    ),
  );

/** Deletes a quick response. Success means AWS accepted the request. */
export const makeDeleteQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteQuickResponseOperation()),
  );

/** Gets an Amazon Q in Connect AI Agent. */
export const makeGetAIAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAIAgentOperation()),
  );

/** Gets the Amazon Q in Connect AI Guardrail. */
export const makeGetAIGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAIGuardrailOperation()),
  );

/** Gets and Amazon Q in Connect AI Prompt. */
export const makeGetAIPrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAIPromptOperation()),
  );

/** Retrieves information about an assistant. */
export const makeGetAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAssistantOperation()),
  );

/** Retrieves information about an assistant association. */
export const makeGetAssistantAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAssistantAssociationOperation()),
  );

/** Retrieves content, including a pre-signed URL to download the content. */
export const makeGetContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getContentOperation()),
  );

/** Returns the content association. */
export const makeGetContentAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getContentAssociationOperation()),
  );

/** Retrieves summary information about the content. */
export const makeGetContentSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getContentSummaryOperation()),
  );

/** Retrieves the started import job. */
export const makeGetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getImportJobOperation()),
  );

/** Retrieves information about the knowledge base. */
export const makeGetKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getKnowledgeBaseOperation()),
  );

/** Retrieves the Amazon Q in Connect message template. The message template identifier can contain an optional qualifier, for example, &lt;message-template-id&gt;:&lt;qualifier&gt;, which is either an actual version number or an Amazon Q Connect managed qualifier $ACTIVE_VERSION | $LATEST. If it is not supplied, then $LATEST is assumed implicitly. */
export const makeGetMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getMessageTemplateOperation()),
  );

/** Retrieves next message on an Amazon Q in Connect session. */
export const makeGetNextMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getNextMessageOperation()),
  );

/** Retrieves the quick response. */
export const makeGetQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getQuickResponseOperation()),
  );

/** This API will be discontinued starting June 1, 2024. To receive generative responses after March 1, 2024, you will need to create a new Assistant in the Connect Customer console and integrate the Amazon Q in Connect JavaScript library (amazon-q-connectjs) into your applications. */
export const makeGetRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getRecommendationsOperation()),
  );

/** Retrieves information for a specified session. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getSessionOperation()),
  );

/** List AI Agent versions. This call returns one page. Use listAIAgentVersionsPages to read subsequent pages. */
export const makeListAIAgentVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIAgentVersionsOperation()),
  );

/** Lists AI Agents. This call returns one page. Use listAIAgentsPages to read subsequent pages. */
export const makeListAIAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIAgentsOperation()),
  );

/** Lists AI Guardrail versions. This call returns one page. Use listAIGuardrailVersionsPages to read subsequent pages. */
export const makeListAIGuardrailVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIGuardrailVersionsOperation()),
  );

/** Lists the AI Guardrails available on the Amazon Q in Connect assistant. This call returns one page. Use listAIGuardrailsPages to read subsequent pages. */
export const makeListAIGuardrails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIGuardrailsOperation()),
  );

/** Lists AI Prompt versions. This call returns one page. Use listAIPromptVersionsPages to read subsequent pages. */
export const makeListAIPromptVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIPromptVersionsOperation()),
  );

/** Lists the AI Prompts available on the Amazon Q in Connect assistant. This call returns one page. Use listAIPromptsPages to read subsequent pages. */
export const makeListAIPrompts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIPromptsOperation()),
  );

/** Lists information about assistant associations. This call returns one page. Use listAssistantAssociationsPages to read subsequent pages. */
export const makeListAssistantAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAssistantAssociationsOperation()),
  );

/** Lists information about assistants. This call returns one page. Use listAssistantsPages to read subsequent pages. */
export const makeListAssistants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAssistantsOperation()),
  );

/** Lists the content associations. This call returns one page. Use listContentAssociationsPages to read subsequent pages. */
export const makeListContentAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listContentAssociationsOperation()),
  );

/** Lists the content. This call returns one page. Use listContentsPages to read subsequent pages. */
export const makeListContents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listContentsOperation()),
  );

/** Lists information about import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
export const makeListImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listImportJobsOperation()),
  );

/** Lists the knowledge bases. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
export const makeListKnowledgeBases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listKnowledgeBasesOperation()),
  );

/** Lists all the available versions for the specified Amazon Q in Connect message template. This call returns one page. Use listMessageTemplateVersionsPages to read subsequent pages. */
export const makeListMessageTemplateVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listMessageTemplateVersionsOperation()),
  );

/** Lists all the available Amazon Q in Connect message templates for the specified knowledge base. This call returns one page. Use listMessageTemplatesPages to read subsequent pages. */
export const makeListMessageTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listMessageTemplatesOperation()),
  );

/** Lists messages on an Amazon Q in Connect session. This call returns one page. Use listMessagesPages to read subsequent pages. */
export const makeListMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listMessagesOperation()),
  );

/** Lists the models available to an Amazon Q in Connect assistant in the assistant's Amazon Web Services Region. The available models are determined by the region of the specified assistant. This call returns one page. Use listModelsPages to read subsequent pages. */
export const makeListModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listModelsOperation()),
  );

/** Lists information about quick response. This call returns one page. Use listQuickResponsesPages to read subsequent pages. */
export const makeListQuickResponses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listQuickResponsesOperation()),
  );

/** Retrieves AI agent execution traces for a session, providing granular visibility into agent orchestration flows, LLM interactions, and tool invocations. This call returns one page. Use listSpansPages to read subsequent pages. */
export const makeListSpans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listSpansOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listTagsForResourceOperation()),
  );

/** Removes the specified recommendations from the specified assistant's queue of newly available recommendations. You can use this API in conjunction with GetRecommendations and a waitTimeSeconds input for long-polling behavior and avoiding duplicate recommendations. */
export const makeNotifyRecommendationsReceived = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      notifyRecommendationsReceivedOperation(),
    ),
  );

/** Provides feedback against the specified assistant for the specified target. This API only supports generative targets. */
export const makePutFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(putFeedbackOperation()),
  );

/** This API will be discontinued starting June 1, 2024. To receive generative responses after March 1, 2024, you will need to create a new Assistant in the Connect Customer console and integrate the Amazon Q in Connect JavaScript library (amazon-q-connectjs) into your applications. This call returns one page. Use queryAssistantPages to read subsequent pages. */
export const makeQueryAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(queryAssistantOperation()),
  );

/** Removes the AI Agent that is set for use by default on an Amazon Q in Connect Assistant. Success means AWS accepted the request. */
export const makeRemoveAssistantAIAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(removeAssistantAIAgentOperation()),
  );

/** Removes a URI template from a knowledge base. Success means AWS accepted the request. */
export const makeRemoveKnowledgeBaseTemplateUri = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      removeKnowledgeBaseTemplateUriOperation(),
    ),
  );

/** Renders the Amazon Q in Connect message template based on the attribute values provided and generates the message content. For any variable present in the message template, if the attribute value is neither provided in the attribute request parameter nor the default attribute of the message template, the rendered message content will keep the variable placeholder as it is and return the attribute keys that are missing. */
export const makeRenderMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(renderMessageTemplateOperation()),
  );

/** Retrieves content from knowledge sources based on a query. */
export const makeRetrieve = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(retrieveOperation()),
  );

/** Searches for content in a specified knowledge base. Can be used to get a specific content resource by its name. This call returns one page. Use searchContentPages to read subsequent pages. */
export const makeSearchContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchContentOperation()),
  );

/** Searches for Amazon Q in Connect message templates in the specified knowledge base. This call returns one page. Use searchMessageTemplatesPages to read subsequent pages. */
export const makeSearchMessageTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchMessageTemplatesOperation()),
  );

/** Searches existing Amazon Q in Connect quick responses in an Amazon Q in Connect knowledge base. This call returns one page. Use searchQuickResponsesPages to read subsequent pages. */
export const makeSearchQuickResponses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchQuickResponsesOperation()),
  );

/** Searches for sessions. This call returns one page. Use searchSessionsPages to read subsequent pages. */
export const makeSearchSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchSessionsOperation()),
  );

/** Submits a message to the Amazon Q in Connect session. */
export const makeSendMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(sendMessageOperation()),
  );

/** Get a URL to upload content to a knowledge base. To upload content, first make a PUT request to the returned URL with your file, making sure to include the required headers. Then use CreateContent to finalize the content creation process or UpdateContent to modify an existing resource. You can only upload content to a knowledge base of type CUSTOM. */
export const makeStartContentUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(startContentUploadOperation()),
  );

/** Start an asynchronous job to import Amazon Q in Connect resources from an uploaded source file. Before calling this API, use StartContentUpload to upload an asset that contains the resource data. */
export const makeStartImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(startImportJobOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(untagResourceOperation()),
  );

/** Updates an AI Agent. */
export const makeUpdateAIAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAIAgentOperation()),
  );

/** Updates an AI Guardrail. */
export const makeUpdateAIGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAIGuardrailOperation()),
  );

/** Updates an AI Prompt. */
export const makeUpdateAIPrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAIPromptOperation()),
  );

/** Updates the AI Agent that is set for use by default on an Amazon Q in Connect Assistant. */
export const makeUpdateAssistantAIAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAssistantAIAgentOperation()),
  );

/** Updates information about the content. */
export const makeUpdateContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateContentOperation()),
  );

/** Updates the template URI of a knowledge base. This is only supported for knowledge bases of type EXTERNAL. Include a single variable in ${variable} format; this interpolated by Amazon Q in Connect using ingested content. For example, if you ingest a Salesforce article, it has an Id value, and you can set the template URI to https://myInstanceName.lightning.force.com/lightning/r/Knowledge__kav/*${Id}* /view. */
export const makeUpdateKnowledgeBaseTemplateUri = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      updateKnowledgeBaseTemplateUriOperation(),
    ),
  );

/** Updates the Amazon Q in Connect message template. Partial update is supported. If any field is not supplied, it will remain unchanged for the message template that is referenced by the $LATEST qualifier. Any modification will only apply to the message template that is referenced by the $LATEST qualifier. The fields for all available versions will remain unchanged. */
export const makeUpdateMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateMessageTemplateOperation()),
  );

/** Updates the Amazon Q in Connect message template metadata. Note that any modification to the message template’s name, description and grouping configuration will applied to the message template pointed by the $LATEST qualifier and all available versions. Partial update is supported. If any field is not supplied, it will remain unchanged for the message template. */
export const makeUpdateMessageTemplateMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      updateMessageTemplateMetadataOperation(),
    ),
  );

/** Updates an existing Amazon Q in Connect quick response. */
export const makeUpdateQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateQuickResponseOperation()),
  );

/** Updates a session. A session is a contextual container used for generating recommendations. Connect Customer updates the existing Amazon Q in Connect session for each contact on which Amazon Q in Connect is enabled. */
export const makeUpdateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateSessionOperation()),
  );

/** Updates the data stored on an Amazon Q in Connect Session. */
export const makeUpdateSessionData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateSessionDataOperation()),
  );

/** The makeQConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeQConnectClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(qConnectService);
    const bindOperationPages = aws.bindOperationPages(qConnectService);
    const listAIAgentVersionsOperationDefinition =
      listAIAgentVersionsOperation();
    const listAIAgentsOperationDefinition = listAIAgentsOperation();
    const listAIGuardrailVersionsOperationDefinition =
      listAIGuardrailVersionsOperation();
    const listAIGuardrailsOperationDefinition = listAIGuardrailsOperation();
    const listAIPromptVersionsOperationDefinition =
      listAIPromptVersionsOperation();
    const listAIPromptsOperationDefinition = listAIPromptsOperation();
    const listAssistantAssociationsOperationDefinition =
      listAssistantAssociationsOperation();
    const listAssistantsOperationDefinition = listAssistantsOperation();
    const listContentAssociationsOperationDefinition =
      listContentAssociationsOperation();
    const listContentsOperationDefinition = listContentsOperation();
    const listImportJobsOperationDefinition = listImportJobsOperation();
    const listKnowledgeBasesOperationDefinition = listKnowledgeBasesOperation();
    const listMessageTemplateVersionsOperationDefinition =
      listMessageTemplateVersionsOperation();
    const listMessageTemplatesOperationDefinition =
      listMessageTemplatesOperation();
    const listMessagesOperationDefinition = listMessagesOperation();
    const listModelsOperationDefinition = listModelsOperation();
    const listQuickResponsesOperationDefinition = listQuickResponsesOperation();
    const listSpansOperationDefinition = listSpansOperation();
    const queryAssistantOperationDefinition = queryAssistantOperation();
    const searchContentOperationDefinition = searchContentOperation();
    const searchMessageTemplatesOperationDefinition =
      searchMessageTemplatesOperation();
    const searchQuickResponsesOperationDefinition =
      searchQuickResponsesOperation();
    const searchSessionsOperationDefinition = searchSessionsOperation();
    return {
      /** Activates a specific version of the Amazon Q in Connect message template. After the version is activated, the previous active version will be deactivated automatically. You can use the $ACTIVE_VERSION qualifier later to reference the version that is in active status. */
      activateMessageTemplate: bindOperation(
        activateMessageTemplateOperation(),
      ),
      /** Creates an Amazon Q in Connect AI Agent. */
      createAIAgent: bindOperation(createAIAgentOperation()),
      /** Creates and Amazon Q in Connect AI Agent version. */
      createAIAgentVersion: bindOperation(createAIAgentVersionOperation()),
      /** Creates an Amazon Q in Connect AI Guardrail. */
      createAIGuardrail: bindOperation(createAIGuardrailOperation()),
      /** Creates an Amazon Q in Connect AI Guardrail version. */
      createAIGuardrailVersion: bindOperation(
        createAIGuardrailVersionOperation(),
      ),
      /** Creates an Amazon Q in Connect AI Prompt. */
      createAIPrompt: bindOperation(createAIPromptOperation()),
      /** Creates an Amazon Q in Connect AI Prompt version. */
      createAIPromptVersion: bindOperation(createAIPromptVersionOperation()),
      /** Creates an Amazon Q in Connect assistant. */
      createAssistant: bindOperation(createAssistantOperation()),
      /** Creates an association between an Amazon Q in Connect assistant and another resource. Currently, the only supported association is with a knowledge base. An assistant can have only a single association. */
      createAssistantAssociation: bindOperation(
        createAssistantAssociationOperation(),
      ),
      /** Creates Amazon Q in Connect content. Before to calling this API, use StartContentUpload to upload an asset. */
      createContent: bindOperation(createContentOperation()),
      /** Creates an association between a content resource in a knowledge base and step-by-step guides. Step-by-step guides offer instructions to agents for resolving common customer issues. You create a content association to integrate Amazon Q in Connect and step-by-step guides. */
      createContentAssociation: bindOperation(
        createContentAssociationOperation(),
      ),
      /** Creates a knowledge base. */
      createKnowledgeBase: bindOperation(createKnowledgeBaseOperation()),
      /** Creates an Amazon Q in Connect message template. The name of the message template has to be unique for each knowledge base. The channel subtype of the message template is immutable and cannot be modified after creation. After the message template is created, you can use the $LATEST qualifier to reference the created message template. */
      createMessageTemplate: bindOperation(createMessageTemplateOperation()),
      /** Uploads an attachment file to the specified Amazon Q in Connect message template. The name of the message template attachment has to be unique for each message template referenced by the $LATEST qualifier. The body of the attachment file should be encoded using base64 encoding. After the file is uploaded, you can use the pre-signed Amazon S3 URL returned in response to download the uploaded file. */
      createMessageTemplateAttachment: bindOperation(
        createMessageTemplateAttachmentOperation(),
      ),
      /** Creates a new Amazon Q in Connect message template version from the current content and configuration of a message template. Versions are immutable and monotonically increasing. Once a version is created, you can reference a specific version of the message template by passing in &lt;message-template-id&gt;:&lt;versionNumber&gt; as the message template identifier. An error is displayed if the supplied messageTemplateContentSha256 is different from the messageTemplateContentSha256 of the message template with $LATEST qualifier. If multiple CreateMessageTemplateVersion requests are made while the message template remains the same, only the first invocation creates a new version and the succeeding requests will return the same response as the first invocation. */
      createMessageTemplateVersion: bindOperation(
        createMessageTemplateVersionOperation(),
      ),
      /** Creates an Amazon Q in Connect quick response. */
      createQuickResponse: bindOperation(createQuickResponseOperation()),
      /** Creates a session. A session is a contextual container used for generating recommendations. Connect Customer creates a new Amazon Q in Connect session for each contact on which Amazon Q in Connect is enabled. */
      createSession: bindOperation(createSessionOperation()),
      /** Deactivates a specific version of the Amazon Q in Connect message template . After the version is deactivated, you can no longer use the $ACTIVE_VERSION qualifier to reference the version in active status. */
      deactivateMessageTemplate: bindOperation(
        deactivateMessageTemplateOperation(),
      ),
      /** Deletes an Amazon Q in Connect AI Agent. Success means AWS accepted the request. */
      deleteAIAgent: bindOperation(deleteAIAgentOperation()),
      /** Deletes an Amazon Q in Connect AI Agent Version. Success means AWS accepted the request. */
      deleteAIAgentVersion: bindOperation(deleteAIAgentVersionOperation()),
      /** Deletes an Amazon Q in Connect AI Guardrail. Success means AWS accepted the request. */
      deleteAIGuardrail: bindOperation(deleteAIGuardrailOperation()),
      /** Delete and Amazon Q in Connect AI Guardrail version. Success means AWS accepted the request. */
      deleteAIGuardrailVersion: bindOperation(
        deleteAIGuardrailVersionOperation(),
      ),
      /** Deletes an Amazon Q in Connect AI Prompt. Success means AWS accepted the request. */
      deleteAIPrompt: bindOperation(deleteAIPromptOperation()),
      /** Delete and Amazon Q in Connect AI Prompt version. Success means AWS accepted the request. */
      deleteAIPromptVersion: bindOperation(deleteAIPromptVersionOperation()),
      /** Deletes an assistant. Success means AWS accepted the request. */
      deleteAssistant: bindOperation(deleteAssistantOperation()),
      /** Deletes an assistant association. Success means AWS accepted the request. */
      deleteAssistantAssociation: bindOperation(
        deleteAssistantAssociationOperation(),
      ),
      /** Deletes the content. Success means AWS accepted the request. */
      deleteContent: bindOperation(deleteContentOperation()),
      /** Deletes the content association. Success means AWS accepted the request. */
      deleteContentAssociation: bindOperation(
        deleteContentAssociationOperation(),
      ),
      /** Deletes the quick response import job. Success means AWS accepted the request. */
      deleteImportJob: bindOperation(deleteImportJobOperation()),
      /** Deletes the knowledge base. Success means AWS accepted the request. */
      deleteKnowledgeBase: bindOperation(deleteKnowledgeBaseOperation()),
      /** Deletes an Amazon Q in Connect message template entirely or a specific version of the message template if version is supplied in the request. You can provide the message template identifier as &lt;message-template-id&gt;:&lt;versionNumber&gt; to delete a specific version of the message template. If it is not supplied, the message template and all available versions will be deleted. Success means AWS accepted the request. */
      deleteMessageTemplate: bindOperation(deleteMessageTemplateOperation()),
      /** Deletes the attachment file from the Amazon Q in Connect message template that is referenced by $LATEST qualifier. Attachments on available message template versions will remain unchanged. Success means AWS accepted the request. */
      deleteMessageTemplateAttachment: bindOperation(
        deleteMessageTemplateAttachmentOperation(),
      ),
      /** Deletes a quick response. Success means AWS accepted the request. */
      deleteQuickResponse: bindOperation(deleteQuickResponseOperation()),
      /** Gets an Amazon Q in Connect AI Agent. */
      getAIAgent: bindOperation(getAIAgentOperation()),
      /** Gets the Amazon Q in Connect AI Guardrail. */
      getAIGuardrail: bindOperation(getAIGuardrailOperation()),
      /** Gets and Amazon Q in Connect AI Prompt. */
      getAIPrompt: bindOperation(getAIPromptOperation()),
      /** Retrieves information about an assistant. */
      getAssistant: bindOperation(getAssistantOperation()),
      /** Retrieves information about an assistant association. */
      getAssistantAssociation: bindOperation(
        getAssistantAssociationOperation(),
      ),
      /** Retrieves content, including a pre-signed URL to download the content. */
      getContent: bindOperation(getContentOperation()),
      /** Returns the content association. */
      getContentAssociation: bindOperation(getContentAssociationOperation()),
      /** Retrieves summary information about the content. */
      getContentSummary: bindOperation(getContentSummaryOperation()),
      /** Retrieves the started import job. */
      getImportJob: bindOperation(getImportJobOperation()),
      /** Retrieves information about the knowledge base. */
      getKnowledgeBase: bindOperation(getKnowledgeBaseOperation()),
      /** Retrieves the Amazon Q in Connect message template. The message template identifier can contain an optional qualifier, for example, &lt;message-template-id&gt;:&lt;qualifier&gt;, which is either an actual version number or an Amazon Q Connect managed qualifier $ACTIVE_VERSION | $LATEST. If it is not supplied, then $LATEST is assumed implicitly. */
      getMessageTemplate: bindOperation(getMessageTemplateOperation()),
      /** Retrieves next message on an Amazon Q in Connect session. */
      getNextMessage: bindOperation(getNextMessageOperation()),
      /** Retrieves the quick response. */
      getQuickResponse: bindOperation(getQuickResponseOperation()),
      /** This API will be discontinued starting June 1, 2024. To receive generative responses after March 1, 2024, you will need to create a new Assistant in the Connect Customer console and integrate the Amazon Q in Connect JavaScript library (amazon-q-connectjs) into your applications. */
      getRecommendations: bindOperation(getRecommendationsOperation()),
      /** Retrieves information for a specified session. */
      getSession: bindOperation(getSessionOperation()),
      /** List AI Agent versions. This call returns one page. Use listAIAgentVersionsPages to read subsequent pages. */
      listAIAgentVersions: bindOperation(
        listAIAgentVersionsOperationDefinition,
      ),
      /** Lists AI Agents. This call returns one page. Use listAIAgentsPages to read subsequent pages. */
      listAIAgents: bindOperation(listAIAgentsOperationDefinition),
      /** Lists AI Guardrail versions. This call returns one page. Use listAIGuardrailVersionsPages to read subsequent pages. */
      listAIGuardrailVersions: bindOperation(
        listAIGuardrailVersionsOperationDefinition,
      ),
      /** Lists the AI Guardrails available on the Amazon Q in Connect assistant. This call returns one page. Use listAIGuardrailsPages to read subsequent pages. */
      listAIGuardrails: bindOperation(listAIGuardrailsOperationDefinition),
      /** Lists AI Prompt versions. This call returns one page. Use listAIPromptVersionsPages to read subsequent pages. */
      listAIPromptVersions: bindOperation(
        listAIPromptVersionsOperationDefinition,
      ),
      /** Lists the AI Prompts available on the Amazon Q in Connect assistant. This call returns one page. Use listAIPromptsPages to read subsequent pages. */
      listAIPrompts: bindOperation(listAIPromptsOperationDefinition),
      /** Lists information about assistant associations. This call returns one page. Use listAssistantAssociationsPages to read subsequent pages. */
      listAssistantAssociations: bindOperation(
        listAssistantAssociationsOperationDefinition,
      ),
      /** Lists information about assistants. This call returns one page. Use listAssistantsPages to read subsequent pages. */
      listAssistants: bindOperation(listAssistantsOperationDefinition),
      /** Lists the content associations. This call returns one page. Use listContentAssociationsPages to read subsequent pages. */
      listContentAssociations: bindOperation(
        listContentAssociationsOperationDefinition,
      ),
      /** Lists the content. This call returns one page. Use listContentsPages to read subsequent pages. */
      listContents: bindOperation(listContentsOperationDefinition),
      /** Lists information about import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
      listImportJobs: bindOperation(listImportJobsOperationDefinition),
      /** Lists the knowledge bases. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
      listKnowledgeBases: bindOperation(listKnowledgeBasesOperationDefinition),
      /** Lists all the available versions for the specified Amazon Q in Connect message template. This call returns one page. Use listMessageTemplateVersionsPages to read subsequent pages. */
      listMessageTemplateVersions: bindOperation(
        listMessageTemplateVersionsOperationDefinition,
      ),
      /** Lists all the available Amazon Q in Connect message templates for the specified knowledge base. This call returns one page. Use listMessageTemplatesPages to read subsequent pages. */
      listMessageTemplates: bindOperation(
        listMessageTemplatesOperationDefinition,
      ),
      /** Lists messages on an Amazon Q in Connect session. This call returns one page. Use listMessagesPages to read subsequent pages. */
      listMessages: bindOperation(listMessagesOperationDefinition),
      /** Lists the models available to an Amazon Q in Connect assistant in the assistant's Amazon Web Services Region. The available models are determined by the region of the specified assistant. This call returns one page. Use listModelsPages to read subsequent pages. */
      listModels: bindOperation(listModelsOperationDefinition),
      /** Lists information about quick response. This call returns one page. Use listQuickResponsesPages to read subsequent pages. */
      listQuickResponses: bindOperation(listQuickResponsesOperationDefinition),
      /** Retrieves AI agent execution traces for a session, providing granular visibility into agent orchestration flows, LLM interactions, and tool invocations. This call returns one page. Use listSpansPages to read subsequent pages. */
      listSpans: bindOperation(listSpansOperationDefinition),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Removes the specified recommendations from the specified assistant's queue of newly available recommendations. You can use this API in conjunction with GetRecommendations and a waitTimeSeconds input for long-polling behavior and avoiding duplicate recommendations. */
      notifyRecommendationsReceived: bindOperation(
        notifyRecommendationsReceivedOperation(),
      ),
      /** Provides feedback against the specified assistant for the specified target. This API only supports generative targets. */
      putFeedback: bindOperation(putFeedbackOperation()),
      /** This API will be discontinued starting June 1, 2024. To receive generative responses after March 1, 2024, you will need to create a new Assistant in the Connect Customer console and integrate the Amazon Q in Connect JavaScript library (amazon-q-connectjs) into your applications. This call returns one page. Use queryAssistantPages to read subsequent pages. */
      queryAssistant: bindOperation(queryAssistantOperationDefinition),
      /** Removes the AI Agent that is set for use by default on an Amazon Q in Connect Assistant. Success means AWS accepted the request. */
      removeAssistantAIAgent: bindOperation(removeAssistantAIAgentOperation()),
      /** Removes a URI template from a knowledge base. Success means AWS accepted the request. */
      removeKnowledgeBaseTemplateUri: bindOperation(
        removeKnowledgeBaseTemplateUriOperation(),
      ),
      /** Renders the Amazon Q in Connect message template based on the attribute values provided and generates the message content. For any variable present in the message template, if the attribute value is neither provided in the attribute request parameter nor the default attribute of the message template, the rendered message content will keep the variable placeholder as it is and return the attribute keys that are missing. */
      renderMessageTemplate: bindOperation(renderMessageTemplateOperation()),
      /** Retrieves content from knowledge sources based on a query. */
      retrieve: bindOperation(retrieveOperation()),
      /** Searches for content in a specified knowledge base. Can be used to get a specific content resource by its name. This call returns one page. Use searchContentPages to read subsequent pages. */
      searchContent: bindOperation(searchContentOperationDefinition),
      /** Searches for Amazon Q in Connect message templates in the specified knowledge base. This call returns one page. Use searchMessageTemplatesPages to read subsequent pages. */
      searchMessageTemplates: bindOperation(
        searchMessageTemplatesOperationDefinition,
      ),
      /** Searches existing Amazon Q in Connect quick responses in an Amazon Q in Connect knowledge base. This call returns one page. Use searchQuickResponsesPages to read subsequent pages. */
      searchQuickResponses: bindOperation(
        searchQuickResponsesOperationDefinition,
      ),
      /** Searches for sessions. This call returns one page. Use searchSessionsPages to read subsequent pages. */
      searchSessions: bindOperation(searchSessionsOperationDefinition),
      /** Submits a message to the Amazon Q in Connect session. */
      sendMessage: bindOperation(sendMessageOperation()),
      /** Get a URL to upload content to a knowledge base. To upload content, first make a PUT request to the returned URL with your file, making sure to include the required headers. Then use CreateContent to finalize the content creation process or UpdateContent to modify an existing resource. You can only upload content to a knowledge base of type CUSTOM. */
      startContentUpload: bindOperation(startContentUploadOperation()),
      /** Start an asynchronous job to import Amazon Q in Connect resources from an uploaded source file. Before calling this API, use StartContentUpload to upload an asset that contains the resource data. */
      startImportJob: bindOperation(startImportJobOperation()),
      /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an AI Agent. */
      updateAIAgent: bindOperation(updateAIAgentOperation()),
      /** Updates an AI Guardrail. */
      updateAIGuardrail: bindOperation(updateAIGuardrailOperation()),
      /** Updates an AI Prompt. */
      updateAIPrompt: bindOperation(updateAIPromptOperation()),
      /** Updates the AI Agent that is set for use by default on an Amazon Q in Connect Assistant. */
      updateAssistantAIAgent: bindOperation(updateAssistantAIAgentOperation()),
      /** Updates information about the content. */
      updateContent: bindOperation(updateContentOperation()),
      /** Updates the template URI of a knowledge base. This is only supported for knowledge bases of type EXTERNAL. Include a single variable in ${variable} format; this interpolated by Amazon Q in Connect using ingested content. For example, if you ingest a Salesforce article, it has an Id value, and you can set the template URI to https://myInstanceName.lightning.force.com/lightning/r/Knowledge__kav/*${Id}* /view. */
      updateKnowledgeBaseTemplateUri: bindOperation(
        updateKnowledgeBaseTemplateUriOperation(),
      ),
      /** Updates the Amazon Q in Connect message template. Partial update is supported. If any field is not supplied, it will remain unchanged for the message template that is referenced by the $LATEST qualifier. Any modification will only apply to the message template that is referenced by the $LATEST qualifier. The fields for all available versions will remain unchanged. */
      updateMessageTemplate: bindOperation(updateMessageTemplateOperation()),
      /** Updates the Amazon Q in Connect message template metadata. Note that any modification to the message template’s name, description and grouping configuration will applied to the message template pointed by the $LATEST qualifier and all available versions. Partial update is supported. If any field is not supplied, it will remain unchanged for the message template. */
      updateMessageTemplateMetadata: bindOperation(
        updateMessageTemplateMetadataOperation(),
      ),
      /** Updates an existing Amazon Q in Connect quick response. */
      updateQuickResponse: bindOperation(updateQuickResponseOperation()),
      /** Updates a session. A session is a contextual container used for generating recommendations. Connect Customer updates the existing Amazon Q in Connect session for each contact on which Amazon Q in Connect is enabled. */
      updateSession: bindOperation(updateSessionOperation()),
      /** Updates the data stored on an Amazon Q in Connect Session. */
      updateSessionData: bindOperation(updateSessionDataOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAIAgentVersionsPages: bindOperationPages(
        listAIAgentVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAIAgentsPages: bindOperationPages(listAIAgentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAIGuardrailVersionsPages: bindOperationPages(
        listAIGuardrailVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAIGuardrailsPages: bindOperationPages(
        listAIGuardrailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAIPromptVersionsPages: bindOperationPages(
        listAIPromptVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAIPromptsPages: bindOperationPages(listAIPromptsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssistantAssociationsPages: bindOperationPages(
        listAssistantAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssistantsPages: bindOperationPages(
        listAssistantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContentAssociationsPages: bindOperationPages(
        listContentAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContentsPages: bindOperationPages(listContentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportJobsPages: bindOperationPages(
        listImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKnowledgeBasesPages: bindOperationPages(
        listKnowledgeBasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMessageTemplateVersionsPages: bindOperationPages(
        listMessageTemplateVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMessageTemplatesPages: bindOperationPages(
        listMessageTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMessagesPages: bindOperationPages(listMessagesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelsPages: bindOperationPages(listModelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQuickResponsesPages: bindOperationPages(
        listQuickResponsesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpansPages: bindOperationPages(listSpansOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryAssistantPages: bindOperationPages(
        queryAssistantOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchContentPages: bindOperationPages(searchContentOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchMessageTemplatesPages: bindOperationPages(
        searchMessageTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchQuickResponsesPages: bindOperationPages(
        searchQuickResponsesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchSessionsPages: bindOperationPages(
        searchSessionsOperationDefinition,
      ),
    };
  },
);
