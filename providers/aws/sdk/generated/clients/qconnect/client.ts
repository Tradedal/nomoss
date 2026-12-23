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
  ActivateMessageTemplateRequest,
  ActivateMessageTemplateResponseContent,
  ConflictException,
  CreateAIAgentRequest,
  CreateAIAgentResponseContent,
  CreateAIAgentVersionRequest,
  CreateAIAgentVersionResponseContent,
  CreateAIGuardrailRequest,
  CreateAIGuardrailResponseContent,
  CreateAIGuardrailVersionRequest,
  CreateAIGuardrailVersionResponseContent,
  CreateAIPromptRequest,
  CreateAIPromptResponseContent,
  CreateAIPromptVersionRequest,
  CreateAIPromptVersionResponseContent,
  CreateAssistantAssociationRequest,
  CreateAssistantAssociationResponseContent,
  CreateAssistantRequest,
  CreateAssistantResponseContent,
  CreateContentAssociationRequest,
  CreateContentAssociationResponseContent,
  CreateContentRequest,
  CreateContentResponseContent,
  CreateKnowledgeBaseRequest,
  CreateKnowledgeBaseResponseContent,
  CreateMessageTemplateAttachmentRequest,
  CreateMessageTemplateAttachmentResponseContent,
  CreateMessageTemplateRequest,
  CreateMessageTemplateResponseContent,
  CreateMessageTemplateVersionRequest,
  CreateMessageTemplateVersionResponseContent,
  CreateQuickResponseRequest,
  CreateQuickResponseResponseContent,
  CreateSessionRequest,
  CreateSessionResponseContent,
  DeactivateMessageTemplateRequest,
  DeactivateMessageTemplateResponseContent,
  DeleteAIAgentRequest,
  DeleteAIAgentVersionRequest,
  DeleteAIGuardrailRequest,
  DeleteAIGuardrailVersionRequest,
  DeleteAIPromptRequest,
  DeleteAIPromptVersionRequest,
  DeleteAssistantAssociationRequest,
  DeleteAssistantRequest,
  DeleteContentAssociationRequest,
  DeleteContentRequest,
  DeleteImportJobRequest,
  DeleteKnowledgeBaseRequest,
  DeleteMessageTemplateAttachmentRequest,
  DeleteMessageTemplateRequest,
  DeleteQuickResponseRequest,
  DependencyFailedException,
  GetAIAgentRequest,
  GetAIAgentResponseContent,
  GetAIGuardrailRequest,
  GetAIGuardrailResponseContent,
  GetAIPromptRequest,
  GetAIPromptResponseContent,
  GetAssistantAssociationRequest,
  GetAssistantAssociationResponseContent,
  GetAssistantRequest,
  GetAssistantResponseContent,
  GetContentAssociationRequest,
  GetContentAssociationResponseContent,
  GetContentRequest,
  GetContentResponseContent,
  GetContentSummaryRequest,
  GetContentSummaryResponseContent,
  GetImportJobRequest,
  GetImportJobResponseContent,
  GetKnowledgeBaseRequest,
  GetKnowledgeBaseResponseContent,
  GetMessageTemplateRequest,
  GetMessageTemplateResponseContent,
  GetNextMessageRequest,
  GetNextMessageResponseContent,
  GetQuickResponseRequest,
  GetQuickResponseResponseContent,
  GetRecommendationsRequest,
  GetRecommendationsResponseContent,
  GetSessionRequest,
  GetSessionResponseContent,
  ListAIAgentsRequest,
  ListAIAgentsResponseContent,
  ListAIAgentVersionsRequest,
  ListAIAgentVersionsResponseContent,
  ListAIGuardrailsRequest,
  ListAIGuardrailsResponseContent,
  ListAIGuardrailVersionsRequest,
  ListAIGuardrailVersionsResponseContent,
  ListAIPromptsRequest,
  ListAIPromptsResponseContent,
  ListAIPromptVersionsRequest,
  ListAIPromptVersionsResponseContent,
  ListAssistantAssociationsRequest,
  ListAssistantAssociationsResponseContent,
  ListAssistantsRequest,
  ListAssistantsResponseContent,
  ListContentAssociationsRequest,
  ListContentAssociationsResponseContent,
  ListContentsRequest,
  ListContentsResponseContent,
  ListImportJobsRequest,
  ListImportJobsResponseContent,
  ListKnowledgeBasesRequest,
  ListKnowledgeBasesResponseContent,
  ListMessagesRequest,
  ListMessagesResponseContent,
  ListMessageTemplatesRequest,
  ListMessageTemplatesResponseContent,
  ListMessageTemplateVersionsRequest,
  ListMessageTemplateVersionsResponseContent,
  ListModelsRequest,
  ListModelsResponseContent,
  ListQuickResponsesRequest,
  ListQuickResponsesResponseContent,
  ListSpansRequest,
  ListSpansResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  NotifyRecommendationsReceivedRequest,
  NotifyRecommendationsReceivedResponseContent,
  PreconditionFailedException,
  PutFeedbackRequest,
  PutFeedbackResponseContent,
  QueryAssistantRequest,
  QueryAssistantResponseContent,
  RegisterAssistantReplicaKeyRequest,
  RegisterAssistantReplicaKeyResponseContent,
  RegisterKnowledgeBaseReplicaKeyRequest,
  RegisterKnowledgeBaseReplicaKeyResponseContent,
  RemoveAssistantAIAgentRequest,
  RemoveKnowledgeBaseTemplateUriRequest,
  RenderMessageTemplateRequest,
  RenderMessageTemplateResponseContent,
  RequestTimeoutException,
  ResourceNotFoundException,
  RetrieveRequest,
  RetrieveResponseContent,
  SearchContentRequest,
  SearchContentResponseContent,
  SearchMessageTemplatesRequest,
  SearchMessageTemplatesResponseContent,
  SearchQuickResponsesRequest,
  SearchQuickResponsesResponseContent,
  SearchSessionsRequest,
  SearchSessionsResponseContent,
  SendMessageRequest,
  SendMessageResponseContent,
  ServiceQuotaExceededException,
  StartContentUploadRequest,
  StartContentUploadResponseContent,
  StartImportJobRequest,
  StartImportJobResponseContent,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  UnauthorizedException,
  UnprocessableContentException,
  UntagResourceRequest,
  UpdateAIAgentRequest,
  UpdateAIAgentResponseContent,
  UpdateAIGuardrailRequest,
  UpdateAIGuardrailResponseContent,
  UpdateAIPromptRequest,
  UpdateAIPromptResponseContent,
  UpdateAssistantAIAgentRequest,
  UpdateAssistantAIAgentResponseContent,
  UpdateContentRequest,
  UpdateContentResponseContent,
  UpdateKnowledgeBaseTemplateUriRequest,
  UpdateKnowledgeBaseTemplateUriResponseContent,
  UpdateMessageTemplateMetadataRequest,
  UpdateMessageTemplateMetadataResponseContent,
  UpdateMessageTemplateRequest,
  UpdateMessageTemplateResponseContent,
  UpdateQuickResponseRequest,
  UpdateQuickResponseResponseContent,
  UpdateSessionDataRequest,
  UpdateSessionDataResponseContent,
  UpdateSessionRequest,
  UpdateSessionResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const qConnectErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const qConnectErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const qConnectErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const qConnectErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const qConnectErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const qConnectErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const qConnectErrorDependencyFailedException = {
  name: "DependencyFailedException",
  retryable: null,
  schema: DependencyFailedException,
};

const qConnectErrorUnprocessableContentException = {
  name: "UnprocessableContentException",
  retryable: null,
  schema: UnprocessableContentException,
};

const qConnectErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: {},
  schema: RequestTimeoutException,
};

const qConnectErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const qConnectErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: PreconditionFailedException,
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
      params: ActivateMessageTemplateRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: ActivateMessageTemplateRequest.mapFields(
        pick(["versionNumber"]),
      ),
    },
    input: ActivateMessageTemplateRequest,
    output: ActivateMessageTemplateResponseContent,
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
      params: CreateAIAgentRequest.mapFields(pick(["assistantId"])),
      payload: CreateAIAgentRequest.mapFields(
        pick([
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
    input: CreateAIAgentRequest,
    output: CreateAIAgentResponseContent,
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
      params: CreateAIAgentVersionRequest.mapFields(
        pick(["assistantId", "aiAgentId"]),
      ),
      payload: CreateAIAgentVersionRequest.mapFields(
        pick(["modifiedTime", "clientToken"]),
      ),
    },
    input: CreateAIAgentVersionRequest,
    output: CreateAIAgentVersionResponseContent,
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
      params: CreateAIGuardrailRequest.mapFields(pick(["assistantId"])),
      payload: CreateAIGuardrailRequest.mapFields(
        pick([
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
    input: CreateAIGuardrailRequest,
    output: CreateAIGuardrailResponseContent,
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
      params: CreateAIGuardrailVersionRequest.mapFields(
        pick(["assistantId", "aiGuardrailId"]),
      ),
      payload: CreateAIGuardrailVersionRequest.mapFields(
        pick(["modifiedTime", "clientToken"]),
      ),
    },
    input: CreateAIGuardrailVersionRequest,
    output: CreateAIGuardrailVersionResponseContent,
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
      params: CreateAIPromptRequest.mapFields(pick(["assistantId"])),
      payload: CreateAIPromptRequest.mapFields(
        pick([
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
    input: CreateAIPromptRequest,
    output: CreateAIPromptResponseContent,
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
      params: CreateAIPromptVersionRequest.mapFields(
        pick(["assistantId", "aiPromptId"]),
      ),
      payload: CreateAIPromptVersionRequest.mapFields(
        pick(["modifiedTime", "clientToken"]),
      ),
    },
    input: CreateAIPromptVersionRequest,
    output: CreateAIPromptVersionResponseContent,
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
      payload: CreateAssistantRequest.mapFields(
        pick([
          "serverSideEncryptionConfiguration",
          "clientToken",
          "name",
          "description",
          "type",
          "tags",
        ]),
      ),
    },
    input: CreateAssistantRequest,
    output: CreateAssistantResponseContent,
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
      params: CreateAssistantAssociationRequest.mapFields(
        pick(["assistantId"]),
      ),
      payload: CreateAssistantAssociationRequest.mapFields(
        pick(["clientToken", "associationType", "association", "tags"]),
      ),
    },
    input: CreateAssistantAssociationRequest,
    output: CreateAssistantAssociationResponseContent,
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
      params: CreateContentRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: CreateContentRequest.mapFields(
        pick([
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
    input: CreateContentRequest,
    output: CreateContentResponseContent,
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
      params: CreateContentAssociationRequest.mapFields(
        pick(["contentId", "knowledgeBaseId"]),
      ),
      payload: CreateContentAssociationRequest.mapFields(
        pick(["clientToken", "associationType", "association", "tags"]),
      ),
    },
    input: CreateContentAssociationRequest,
    output: CreateContentAssociationResponseContent,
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
      payload: CreateKnowledgeBaseRequest.mapFields(
        pick([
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
    input: CreateKnowledgeBaseRequest,
    output: CreateKnowledgeBaseResponseContent,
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
      params: CreateMessageTemplateRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: CreateMessageTemplateRequest.mapFields(
        pick([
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
    input: CreateMessageTemplateRequest,
    output: CreateMessageTemplateResponseContent,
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
      params: CreateMessageTemplateAttachmentRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: CreateMessageTemplateAttachmentRequest.mapFields(
        pick(["clientToken", "contentDisposition", "name", "body"]),
      ),
    },
    input: CreateMessageTemplateAttachmentRequest,
    output: CreateMessageTemplateAttachmentResponseContent,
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
      params: CreateMessageTemplateVersionRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: CreateMessageTemplateVersionRequest.mapFields(
        pick(["messageTemplateContentSha256"]),
      ),
    },
    input: CreateMessageTemplateVersionRequest,
    output: CreateMessageTemplateVersionResponseContent,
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
      params: CreateQuickResponseRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: CreateQuickResponseRequest.mapFields(
        pick([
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
    input: CreateQuickResponseRequest,
    output: CreateQuickResponseResponseContent,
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
      params: CreateSessionRequest.mapFields(pick(["assistantId"])),
      payload: CreateSessionRequest.mapFields(
        pick([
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
    input: CreateSessionRequest,
    output: CreateSessionResponseContent,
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
      params: DeactivateMessageTemplateRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: DeactivateMessageTemplateRequest.mapFields(
        pick(["versionNumber"]),
      ),
    },
    input: DeactivateMessageTemplateRequest,
    output: DeactivateMessageTemplateResponseContent,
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
      params: DeleteAIAgentRequest.mapFields(
        pick(["assistantId", "aiAgentId"]),
      ),
    },
    input: DeleteAIAgentRequest,
    output: Empty(204),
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
      params: DeleteAIAgentVersionRequest.mapFields(
        pick(["assistantId", "aiAgentId", "versionNumber"]),
      ),
    },
    input: DeleteAIAgentVersionRequest,
    output: Empty(204),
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
      params: DeleteAIGuardrailRequest.mapFields(
        pick(["assistantId", "aiGuardrailId"]),
      ),
    },
    input: DeleteAIGuardrailRequest,
    output: Empty(202),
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
      params: DeleteAIGuardrailVersionRequest.mapFields(
        pick(["assistantId", "aiGuardrailId", "versionNumber"]),
      ),
    },
    input: DeleteAIGuardrailVersionRequest,
    output: Empty(202),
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
      params: DeleteAIPromptRequest.mapFields(
        pick(["assistantId", "aiPromptId"]),
      ),
    },
    input: DeleteAIPromptRequest,
    output: Empty(204),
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
      params: DeleteAIPromptVersionRequest.mapFields(
        pick(["assistantId", "versionNumber", "aiPromptId"]),
      ),
    },
    input: DeleteAIPromptVersionRequest,
    output: Empty(204),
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
      params: DeleteAssistantRequest.mapFields(pick(["assistantId"])),
    },
    input: DeleteAssistantRequest,
    output: Empty(204),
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
      params: DeleteAssistantAssociationRequest.mapFields(
        pick(["assistantId", "assistantAssociationId"]),
      ),
    },
    input: DeleteAssistantAssociationRequest,
    output: Empty(204),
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
      params: DeleteContentRequest.mapFields(
        pick(["contentId", "knowledgeBaseId"]),
      ),
    },
    input: DeleteContentRequest,
    output: Empty(204),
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
      params: DeleteContentAssociationRequest.mapFields(
        pick(["contentAssociationId", "contentId", "knowledgeBaseId"]),
      ),
    },
    input: DeleteContentAssociationRequest,
    output: Empty(204),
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
      params: DeleteImportJobRequest.mapFields(
        pick(["importJobId", "knowledgeBaseId"]),
      ),
    },
    input: DeleteImportJobRequest,
    output: Empty(204),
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
      params: DeleteKnowledgeBaseRequest.mapFields(pick(["knowledgeBaseId"])),
    },
    input: DeleteKnowledgeBaseRequest,
    output: Empty(204),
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
      params: DeleteMessageTemplateRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
    },
    input: DeleteMessageTemplateRequest,
    output: Empty(204),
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
      params: DeleteMessageTemplateAttachmentRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId", "attachmentId"]),
      ),
    },
    input: DeleteMessageTemplateAttachmentRequest,
    output: Empty(204),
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
      params: DeleteQuickResponseRequest.mapFields(
        pick(["quickResponseId", "knowledgeBaseId"]),
      ),
    },
    input: DeleteQuickResponseRequest,
    output: Empty(204),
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
      params: GetAIAgentRequest.mapFields(pick(["assistantId", "aiAgentId"])),
    },
    input: GetAIAgentRequest,
    output: GetAIAgentResponseContent,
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
      params: GetAIGuardrailRequest.mapFields(
        pick(["assistantId", "aiGuardrailId"]),
      ),
    },
    input: GetAIGuardrailRequest,
    output: GetAIGuardrailResponseContent,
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
      params: GetAIPromptRequest.mapFields(pick(["assistantId", "aiPromptId"])),
    },
    input: GetAIPromptRequest,
    output: GetAIPromptResponseContent,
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
      params: GetAssistantRequest.mapFields(pick(["assistantId"])),
    },
    input: GetAssistantRequest,
    output: GetAssistantResponseContent,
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
      params: GetAssistantAssociationRequest.mapFields(
        pick(["assistantId", "assistantAssociationId"]),
      ),
    },
    input: GetAssistantAssociationRequest,
    output: GetAssistantAssociationResponseContent,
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
      params: GetContentRequest.mapFields(
        pick(["contentId", "knowledgeBaseId"]),
      ),
    },
    input: GetContentRequest,
    output: GetContentResponseContent,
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
      params: GetContentAssociationRequest.mapFields(
        pick(["contentAssociationId", "contentId", "knowledgeBaseId"]),
      ),
    },
    input: GetContentAssociationRequest,
    output: GetContentAssociationResponseContent,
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
      params: GetContentSummaryRequest.mapFields(
        pick(["contentId", "knowledgeBaseId"]),
      ),
    },
    input: GetContentSummaryRequest,
    output: GetContentSummaryResponseContent,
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
      params: GetImportJobRequest.mapFields(
        pick(["importJobId", "knowledgeBaseId"]),
      ),
    },
    input: GetImportJobRequest,
    output: GetImportJobResponseContent,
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
      params: GetKnowledgeBaseRequest.mapFields(pick(["knowledgeBaseId"])),
    },
    input: GetKnowledgeBaseRequest,
    output: GetKnowledgeBaseResponseContent,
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
      params: GetMessageTemplateRequest.mapFields(
        pick(["messageTemplateId", "knowledgeBaseId"]),
      ),
    },
    input: GetMessageTemplateRequest,
    output: GetMessageTemplateResponseContent,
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
      params: GetNextMessageRequest.mapFields(
        pick(["assistantId", "sessionId"]),
      ),
      query: GetNextMessageRequest.mapFields(pick(["nextMessageToken"])),
    },
    input: GetNextMessageRequest,
    output: GetNextMessageResponseContent,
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
      params: GetQuickResponseRequest.mapFields(
        pick(["quickResponseId", "knowledgeBaseId"]),
      ),
    },
    input: GetQuickResponseRequest,
    output: GetQuickResponseResponseContent,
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
      params: GetRecommendationsRequest.mapFields(
        pick(["assistantId", "sessionId"]),
      ),
      query: GetRecommendationsRequest.mapFields(
        pick([
          "waitTimeSeconds",
          "nextChunkToken",
          "maxResults",
          "recommendationType",
        ]),
      ),
    },
    input: GetRecommendationsRequest,
    output: GetRecommendationsResponseContent,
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
      params: GetSessionRequest.mapFields(pick(["assistantId", "sessionId"])),
    },
    input: GetSessionRequest,
    output: GetSessionResponseContent,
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
      params: ListAIAgentVersionsRequest.mapFields(
        pick(["assistantId", "aiAgentId"]),
      ),
      query: ListAIAgentVersionsRequest.mapFields(
        pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: ListAIAgentVersionsRequest,
    output: ListAIAgentVersionsResponseContent,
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
      params: ListAIAgentsRequest.mapFields(pick(["assistantId"])),
      query: ListAIAgentsRequest.mapFields(
        pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: ListAIAgentsRequest,
    output: ListAIAgentsResponseContent,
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
      params: ListAIGuardrailVersionsRequest.mapFields(
        pick(["assistantId", "aiGuardrailId"]),
      ),
      query: ListAIGuardrailVersionsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAIGuardrailVersionsRequest,
    output: ListAIGuardrailVersionsResponseContent,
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
      params: ListAIGuardrailsRequest.mapFields(pick(["assistantId"])),
      query: ListAIGuardrailsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAIGuardrailsRequest,
    output: ListAIGuardrailsResponseContent,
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
      params: ListAIPromptVersionsRequest.mapFields(
        pick(["assistantId", "aiPromptId"]),
      ),
      query: ListAIPromptVersionsRequest.mapFields(
        pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: ListAIPromptVersionsRequest,
    output: ListAIPromptVersionsResponseContent,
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
      params: ListAIPromptsRequest.mapFields(pick(["assistantId"])),
      query: ListAIPromptsRequest.mapFields(
        pick(["nextToken", "maxResults", "origin"]),
      ),
    },
    input: ListAIPromptsRequest,
    output: ListAIPromptsResponseContent,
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
      params: ListAssistantAssociationsRequest.mapFields(pick(["assistantId"])),
      query: ListAssistantAssociationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAssistantAssociationsRequest,
    output: ListAssistantAssociationsResponseContent,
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
      query: ListAssistantsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListAssistantsRequest,
    output: ListAssistantsResponseContent,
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
      params: ListContentAssociationsRequest.mapFields(
        pick(["contentId", "knowledgeBaseId"]),
      ),
      query: ListContentAssociationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListContentAssociationsRequest,
    output: ListContentAssociationsResponseContent,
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
      params: ListContentsRequest.mapFields(pick(["knowledgeBaseId"])),
      query: ListContentsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListContentsRequest,
    output: ListContentsResponseContent,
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
      params: ListImportJobsRequest.mapFields(pick(["knowledgeBaseId"])),
      query: ListImportJobsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListImportJobsRequest,
    output: ListImportJobsResponseContent,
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
      query: ListKnowledgeBasesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListKnowledgeBasesRequest,
    output: ListKnowledgeBasesResponseContent,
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
      params: ListMessageTemplateVersionsRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      query: ListMessageTemplateVersionsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListMessageTemplateVersionsRequest,
    output: ListMessageTemplateVersionsResponseContent,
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
      params: ListMessageTemplatesRequest.mapFields(pick(["knowledgeBaseId"])),
      query: ListMessageTemplatesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListMessageTemplatesRequest,
    output: ListMessageTemplatesResponseContent,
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
      params: ListMessagesRequest.mapFields(pick(["assistantId", "sessionId"])),
      query: ListMessagesRequest.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListMessagesRequest,
    output: ListMessagesResponseContent,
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
      params: ListModelsRequest.mapFields(pick(["assistantId"])),
      query: ListModelsRequest.mapFields(
        pick(["nextToken", "maxResults", "modelLifecycle", "aiPromptType"]),
      ),
    },
    input: ListModelsRequest,
    output: ListModelsResponseContent,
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
      params: ListQuickResponsesRequest.mapFields(pick(["knowledgeBaseId"])),
      query: ListQuickResponsesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListQuickResponsesRequest,
    output: ListQuickResponsesResponseContent,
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
      params: ListSpansRequest.mapFields(pick(["assistantId", "sessionId"])),
      query: ListSpansRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListSpansRequest,
    output: ListSpansResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: NotifyRecommendationsReceivedRequest.mapFields(
        pick(["assistantId", "sessionId"]),
      ),
      payload: NotifyRecommendationsReceivedRequest.mapFields(
        pick(["recommendationIds"]),
      ),
    },
    input: NotifyRecommendationsReceivedRequest,
    output: NotifyRecommendationsReceivedResponseContent,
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
      params: PutFeedbackRequest.mapFields(pick(["assistantId"])),
      payload: PutFeedbackRequest.mapFields(
        pick(["targetId", "contentFeedback", "targetType"]),
      ),
    },
    input: PutFeedbackRequest,
    output: PutFeedbackResponseContent,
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
      params: QueryAssistantRequest.mapFields(pick(["assistantId"])),
      payload: QueryAssistantRequest.mapFields(
        pick([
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
    input: QueryAssistantRequest,
    output: QueryAssistantResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorRequestTimeoutException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorValidationException,
    ],
  }) as const;

const registerAssistantReplicaKeyOperation = () =>
  ({
    name: "RegisterAssistantReplicaKey",
    method: "PUT",
    path: "/assistants/:assistantId/replicaKey",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: RegisterAssistantReplicaKeyRequest.mapFields(
        pick(["assistantId"]),
      ),
      payload: RegisterAssistantReplicaKeyRequest.mapFields(
        pick(["clientToken", "replicaKmsKey"]),
      ),
    },
    input: RegisterAssistantReplicaKeyRequest,
    output: RegisterAssistantReplicaKeyResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

const registerKnowledgeBaseReplicaKeyOperation = () =>
  ({
    name: "RegisterKnowledgeBaseReplicaKey",
    method: "PUT",
    path: "/knowledgeBases/:knowledgeBaseId/replicaKey",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: RegisterKnowledgeBaseReplicaKeyRequest.mapFields(
        pick(["knowledgeBaseId"]),
      ),
      payload: RegisterKnowledgeBaseReplicaKeyRequest.mapFields(
        pick(["clientToken", "replicaKmsKey"]),
      ),
    },
    input: RegisterKnowledgeBaseReplicaKeyRequest,
    output: RegisterKnowledgeBaseReplicaKeyResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorThrottlingException,
      qConnectErrorUnauthorizedException,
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
      params: RemoveAssistantAIAgentRequest.mapFields(pick(["assistantId"])),
      query: RemoveAssistantAIAgentRequest.mapFields(
        pick(["aiAgentType", "orchestratorUseCase"]),
      ),
    },
    input: RemoveAssistantAIAgentRequest,
    output: Empty(204),
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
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
      params: RemoveKnowledgeBaseTemplateUriRequest.mapFields(
        pick(["knowledgeBaseId"]),
      ),
    },
    input: RemoveKnowledgeBaseTemplateUriRequest,
    output: Empty(204),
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
      params: RenderMessageTemplateRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: RenderMessageTemplateRequest.mapFields(pick(["attributes"])),
    },
    input: RenderMessageTemplateRequest,
    output: RenderMessageTemplateResponseContent,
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
      params: RetrieveRequest.mapFields(pick(["assistantId"])),
      payload: RetrieveRequest.mapFields(
        pick(["retrievalConfiguration", "retrievalQuery"]),
      ),
    },
    input: RetrieveRequest,
    output: RetrieveResponseContent,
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
      params: SearchContentRequest.mapFields(pick(["knowledgeBaseId"])),
      query: SearchContentRequest.mapFields(pick(["nextToken", "maxResults"])),
      payload: SearchContentRequest.mapFields(pick(["searchExpression"])),
    },
    input: SearchContentRequest,
    output: SearchContentResponseContent,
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
      params: SearchMessageTemplatesRequest.mapFields(
        pick(["knowledgeBaseId"]),
      ),
      query: SearchMessageTemplatesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
      payload: SearchMessageTemplatesRequest.mapFields(
        pick(["searchExpression"]),
      ),
    },
    input: SearchMessageTemplatesRequest,
    output: SearchMessageTemplatesResponseContent,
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
      params: SearchQuickResponsesRequest.mapFields(pick(["knowledgeBaseId"])),
      query: SearchQuickResponsesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
      payload: SearchQuickResponsesRequest.mapFields(
        pick(["searchExpression", "attributes"]),
      ),
    },
    input: SearchQuickResponsesRequest,
    output: SearchQuickResponsesResponseContent,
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
      params: SearchSessionsRequest.mapFields(pick(["assistantId"])),
      query: SearchSessionsRequest.mapFields(pick(["nextToken", "maxResults"])),
      payload: SearchSessionsRequest.mapFields(pick(["searchExpression"])),
    },
    input: SearchSessionsRequest,
    output: SearchSessionsResponseContent,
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
      params: SendMessageRequest.mapFields(pick(["assistantId", "sessionId"])),
      payload: SendMessageRequest.mapFields(
        pick([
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
    input: SendMessageRequest,
    output: SendMessageResponseContent,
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
      params: StartContentUploadRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: StartContentUploadRequest.mapFields(
        pick(["presignedUrlTimeToLive", "contentType"]),
      ),
    },
    input: StartContentUploadRequest,
    output: StartContentUploadResponseContent,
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
      params: StartImportJobRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: StartImportJobRequest.mapFields(
        pick([
          "metadata",
          "uploadId",
          "clientToken",
          "externalSourceConfiguration",
          "importJobType",
        ]),
      ),
    },
    input: StartImportJobRequest,
    output: StartImportJobResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAIAgentRequest.mapFields(
        pick(["assistantId", "aiAgentId"]),
      ),
      payload: UpdateAIAgentRequest.mapFields(
        pick([
          "configuration",
          "clientToken",
          "visibilityStatus",
          "description",
        ]),
      ),
    },
    input: UpdateAIAgentRequest,
    output: UpdateAIAgentResponseContent,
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
      params: UpdateAIGuardrailRequest.mapFields(
        pick(["assistantId", "aiGuardrailId"]),
      ),
      payload: UpdateAIGuardrailRequest.mapFields(
        pick([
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
    input: UpdateAIGuardrailRequest,
    output: UpdateAIGuardrailResponseContent,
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
      params: UpdateAIPromptRequest.mapFields(
        pick(["assistantId", "aiPromptId"]),
      ),
      payload: UpdateAIPromptRequest.mapFields(
        pick([
          "inferenceConfiguration",
          "modelId",
          "clientToken",
          "visibilityStatus",
          "templateConfiguration",
          "description",
        ]),
      ),
    },
    input: UpdateAIPromptRequest,
    output: UpdateAIPromptResponseContent,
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
      params: UpdateAssistantAIAgentRequest.mapFields(pick(["assistantId"])),
      payload: UpdateAssistantAIAgentRequest.mapFields(
        pick(["aiAgentType", "configuration", "orchestratorUseCase"]),
      ),
    },
    input: UpdateAssistantAIAgentRequest,
    output: UpdateAssistantAIAgentResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorConflictException,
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
      params: UpdateContentRequest.mapFields(
        pick(["contentId", "knowledgeBaseId"]),
      ),
      payload: UpdateContentRequest.mapFields(
        pick([
          "revisionId",
          "metadata",
          "removeOverrideLinkOutUri",
          "overrideLinkOutUri",
          "uploadId",
          "title",
        ]),
      ),
    },
    input: UpdateContentRequest,
    output: UpdateContentResponseContent,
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
      params: UpdateKnowledgeBaseTemplateUriRequest.mapFields(
        pick(["knowledgeBaseId"]),
      ),
      payload: UpdateKnowledgeBaseTemplateUriRequest.mapFields(
        pick(["templateUri"]),
      ),
    },
    input: UpdateKnowledgeBaseTemplateUriRequest,
    output: UpdateKnowledgeBaseTemplateUriResponseContent,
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
      params: UpdateMessageTemplateRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: UpdateMessageTemplateRequest.mapFields(
        pick([
          "sourceConfiguration",
          "defaultAttributes",
          "language",
          "content",
        ]),
      ),
    },
    input: UpdateMessageTemplateRequest,
    output: UpdateMessageTemplateResponseContent,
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
      params: UpdateMessageTemplateMetadataRequest.mapFields(
        pick(["knowledgeBaseId", "messageTemplateId"]),
      ),
      payload: UpdateMessageTemplateMetadataRequest.mapFields(
        pick(["groupingConfiguration", "name", "description"]),
      ),
    },
    input: UpdateMessageTemplateMetadataRequest,
    output: UpdateMessageTemplateMetadataResponseContent,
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
      params: UpdateQuickResponseRequest.mapFields(
        pick(["quickResponseId", "knowledgeBaseId"]),
      ),
      payload: UpdateQuickResponseRequest.mapFields(
        pick([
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
    input: UpdateQuickResponseRequest,
    output: UpdateQuickResponseResponseContent,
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
      params: UpdateSessionRequest.mapFields(
        pick(["assistantId", "sessionId"]),
      ),
      payload: UpdateSessionRequest.mapFields(
        pick([
          "removeOrchestratorConfigurationList",
          "tagFilter",
          "aiAgentConfiguration",
          "orchestratorConfigurationList",
          "description",
        ]),
      ),
    },
    input: UpdateSessionRequest,
    output: UpdateSessionResponseContent,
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
      params: UpdateSessionDataRequest.mapFields(
        pick(["assistantId", "sessionId"]),
      ),
      payload: UpdateSessionDataRequest.mapFields(pick(["data", "namespace"])),
    },
    input: UpdateSessionDataRequest,
    output: UpdateSessionDataResponseContent,
    errors: [
      qConnectErrorAccessDeniedException,
      qConnectErrorResourceNotFoundException,
      qConnectErrorUnauthorizedException,
      qConnectErrorValidationException,
    ],
  }) as const;

/** Activates a specific version of the Amazon Q in Connect message template. After the version is activated, the previous active version will be deactivated automatically. You can use the $ACTIVE_VERSION qualifier later to reference the version that is in active status. */
export const makeActivateMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(activateMessageTemplateOperation()),
  );

/** Creates an Amazon Q in Connect AI Agent. */
export const makeCreateAIAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIAgentOperation()),
  );

/** Creates and Amazon Q in Connect AI Agent version. */
export const makeCreateAIAgentVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIAgentVersionOperation()),
  );

/** Creates an Amazon Q in Connect AI Guardrail. */
export const makeCreateAIGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIGuardrailOperation()),
  );

/** Creates an Amazon Q in Connect AI Guardrail version. */
export const makeCreateAIGuardrailVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIGuardrailVersionOperation()),
  );

/** Creates an Amazon Q in Connect AI Prompt. */
export const makeCreateAIPrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIPromptOperation()),
  );

/** Creates an Amazon Q in Connect AI Prompt version. */
export const makeCreateAIPromptVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAIPromptVersionOperation()),
  );

/** Creates an Amazon Q in Connect assistant. */
export const makeCreateAssistant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAssistantOperation()),
  );

/** Creates an association between an Amazon Q in Connect assistant and another resource. Currently, the only supported association is with a knowledge base. An assistant can have only a single association. */
export const makeCreateAssistantAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createAssistantAssociationOperation()),
  );

/** Creates Amazon Q in Connect content. Before to calling this API, use StartContentUpload to upload an asset. */
export const makeCreateContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createContentOperation()),
  );

/** Creates an association between a content resource in a knowledge base and step-by-step guides. Step-by-step guides offer instructions to agents for resolving common customer issues. You create a content association to integrate Amazon Q in Connect and step-by-step guides. */
export const makeCreateContentAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createContentAssociationOperation()),
  );

/** Creates a knowledge base. */
export const makeCreateKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createKnowledgeBaseOperation()),
  );

/** Creates an Amazon Q in Connect message template. The name of the message template has to be unique for each knowledge base. The channel subtype of the message template is immutable and cannot be modified after creation. After the message template is created, you can use the $LATEST qualifier to reference the created message template. */
export const makeCreateMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createMessageTemplateOperation()),
  );

/** Uploads an attachment file to the specified Amazon Q in Connect message template. The name of the message template attachment has to be unique for each message template referenced by the $LATEST qualifier. The body of the attachment file should be encoded using base64 encoding. After the file is uploaded, you can use the pre-signed Amazon S3 URL returned in response to download the uploaded file. */
export const makeCreateMessageTemplateAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      createMessageTemplateAttachmentOperation(),
    ),
  );

/** Creates a new Amazon Q in Connect message template version from the current content and configuration of a message template. Versions are immutable and monotonically increasing. Once a version is created, you can reference a specific version of the message template by passing in &lt;message-template-id&gt;:&lt;versionNumber&gt; as the message template identifier. An error is displayed if the supplied messageTemplateContentSha256 is different from the messageTemplateContentSha256 of the message template with $LATEST qualifier. If multiple CreateMessageTemplateVersion requests are made while the message template remains the same, only the first invocation creates a new version and the succeeding requests will return the same response as the first invocation. */
export const makeCreateMessageTemplateVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createMessageTemplateVersionOperation()),
  );

/** Creates an Amazon Q in Connect quick response. */
export const makeCreateQuickResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createQuickResponseOperation()),
  );

/** Creates a session. A session is a contextual container used for generating recommendations. Connect Customer creates a new Amazon Q in Connect session for each contact on which Amazon Q in Connect is enabled. */
export const makeCreateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(createSessionOperation()),
  );

/** Deactivates a specific version of the Amazon Q in Connect message template . After the version is deactivated, you can no longer use the $ACTIVE_VERSION qualifier to reference the version in active status. */
export const makeDeactivateMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deactivateMessageTemplateOperation()),
  );

/** Deletes an Amazon Q in Connect AI Agent. Success means AWS accepted the request. */
export const makeDeleteAIAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIAgentOperation()),
  );

/** Deletes an Amazon Q in Connect AI Agent Version. Success means AWS accepted the request. */
export const makeDeleteAIAgentVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIAgentVersionOperation()),
  );

/** Deletes an Amazon Q in Connect AI Guardrail. Success means AWS accepted the request. */
export const makeDeleteAIGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIGuardrailOperation()),
  );

/** Delete and Amazon Q in Connect AI Guardrail version. Success means AWS accepted the request. */
export const makeDeleteAIGuardrailVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIGuardrailVersionOperation()),
  );

/** Deletes an Amazon Q in Connect AI Prompt. Success means AWS accepted the request. */
export const makeDeleteAIPrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIPromptOperation()),
  );

/** Delete and Amazon Q in Connect AI Prompt version. Success means AWS accepted the request. */
export const makeDeleteAIPromptVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAIPromptVersionOperation()),
  );

/** Deletes an assistant. Success means AWS accepted the request. */
export const makeDeleteAssistant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAssistantOperation()),
  );

/** Deletes an assistant association. Success means AWS accepted the request. */
export const makeDeleteAssistantAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteAssistantAssociationOperation()),
  );

/** Deletes the content. Success means AWS accepted the request. */
export const makeDeleteContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteContentOperation()),
  );

/** Deletes the content association. Success means AWS accepted the request. */
export const makeDeleteContentAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteContentAssociationOperation()),
  );

/** Deletes the quick response import job. Success means AWS accepted the request. */
export const makeDeleteImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteImportJobOperation()),
  );

/** Deletes the knowledge base. Success means AWS accepted the request. */
export const makeDeleteKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteKnowledgeBaseOperation()),
  );

/** Deletes an Amazon Q in Connect message template entirely or a specific version of the message template if version is supplied in the request. You can provide the message template identifier as &lt;message-template-id&gt;:&lt;versionNumber&gt; to delete a specific version of the message template. If it is not supplied, the message template and all available versions will be deleted. Success means AWS accepted the request. */
export const makeDeleteMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteMessageTemplateOperation()),
  );

/** Deletes the attachment file from the Amazon Q in Connect message template that is referenced by $LATEST qualifier. Attachments on available message template versions will remain unchanged. Success means AWS accepted the request. */
export const makeDeleteMessageTemplateAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      deleteMessageTemplateAttachmentOperation(),
    ),
  );

/** Deletes a quick response. Success means AWS accepted the request. */
export const makeDeleteQuickResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(deleteQuickResponseOperation()),
  );

/** Gets an Amazon Q in Connect AI Agent. */
export const makeGetAIAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAIAgentOperation()),
  );

/** Gets the Amazon Q in Connect AI Guardrail. */
export const makeGetAIGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAIGuardrailOperation()),
  );

/** Gets and Amazon Q in Connect AI Prompt. */
export const makeGetAIPrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAIPromptOperation()),
  );

/** Retrieves information about an assistant. */
export const makeGetAssistant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAssistantOperation()),
  );

/** Retrieves information about an assistant association. */
export const makeGetAssistantAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getAssistantAssociationOperation()),
  );

/** Retrieves content, including a pre-signed URL to download the content. */
export const makeGetContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getContentOperation()),
  );

/** Returns the content association. */
export const makeGetContentAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getContentAssociationOperation()),
  );

/** Retrieves summary information about the content. */
export const makeGetContentSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getContentSummaryOperation()),
  );

/** Retrieves the started import job. */
export const makeGetImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getImportJobOperation()),
  );

/** Retrieves information about the knowledge base. */
export const makeGetKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getKnowledgeBaseOperation()),
  );

/** Retrieves the Amazon Q in Connect message template. The message template identifier can contain an optional qualifier, for example, &lt;message-template-id&gt;:&lt;qualifier&gt;, which is either an actual version number or an Amazon Q Connect managed qualifier $ACTIVE_VERSION | $LATEST. If it is not supplied, then $LATEST is assumed implicitly. */
export const makeGetMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getMessageTemplateOperation()),
  );

/** Retrieves next message on an Amazon Q in Connect session. */
export const makeGetNextMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getNextMessageOperation()),
  );

/** Retrieves the quick response. */
export const makeGetQuickResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getQuickResponseOperation()),
  );

/** This API will be discontinued starting June 1, 2024. To receive generative responses after March 1, 2024, you will need to create a new Assistant in the Connect Customer console and integrate the Amazon Q in Connect JavaScript library (amazon-q-connectjs) into your applications. */
export const makeGetRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getRecommendationsOperation()),
  );

/** Retrieves information for a specified session. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(getSessionOperation()),
  );

/** List AI Agent versions. This call returns one page. Use listAIAgentVersionsPages to read subsequent pages. */
export const makeListAIAgentVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIAgentVersionsOperation()),
  );

/** Lists AI Agents. This call returns one page. Use listAIAgentsPages to read subsequent pages. */
export const makeListAIAgents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIAgentsOperation()),
  );

/** Lists AI Guardrail versions. This call returns one page. Use listAIGuardrailVersionsPages to read subsequent pages. */
export const makeListAIGuardrailVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIGuardrailVersionsOperation()),
  );

/** Lists the AI Guardrails available on the Amazon Q in Connect assistant. This call returns one page. Use listAIGuardrailsPages to read subsequent pages. */
export const makeListAIGuardrails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIGuardrailsOperation()),
  );

/** Lists AI Prompt versions. This call returns one page. Use listAIPromptVersionsPages to read subsequent pages. */
export const makeListAIPromptVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIPromptVersionsOperation()),
  );

/** Lists the AI Prompts available on the Amazon Q in Connect assistant. This call returns one page. Use listAIPromptsPages to read subsequent pages. */
export const makeListAIPrompts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAIPromptsOperation()),
  );

/** Lists information about assistant associations. This call returns one page. Use listAssistantAssociationsPages to read subsequent pages. */
export const makeListAssistantAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAssistantAssociationsOperation()),
  );

/** Lists information about assistants. This call returns one page. Use listAssistantsPages to read subsequent pages. */
export const makeListAssistants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listAssistantsOperation()),
  );

/** Lists the content associations. This call returns one page. Use listContentAssociationsPages to read subsequent pages. */
export const makeListContentAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listContentAssociationsOperation()),
  );

/** Lists the content. This call returns one page. Use listContentsPages to read subsequent pages. */
export const makeListContents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listContentsOperation()),
  );

/** Lists information about import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
export const makeListImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listImportJobsOperation()),
  );

/** Lists the knowledge bases. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
export const makeListKnowledgeBases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listKnowledgeBasesOperation()),
  );

/** Lists all the available versions for the specified Amazon Q in Connect message template. This call returns one page. Use listMessageTemplateVersionsPages to read subsequent pages. */
export const makeListMessageTemplateVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listMessageTemplateVersionsOperation()),
  );

/** Lists all the available Amazon Q in Connect message templates for the specified knowledge base. This call returns one page. Use listMessageTemplatesPages to read subsequent pages. */
export const makeListMessageTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listMessageTemplatesOperation()),
  );

/** Lists messages on an Amazon Q in Connect session. This call returns one page. Use listMessagesPages to read subsequent pages. */
export const makeListMessages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listMessagesOperation()),
  );

/** Lists the models available to an Amazon Q in Connect assistant in the assistant's Amazon Web Services Region. The available models are determined by the region of the specified assistant. This call returns one page. Use listModelsPages to read subsequent pages. */
export const makeListModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listModelsOperation()),
  );

/** Lists information about quick response. This call returns one page. Use listQuickResponsesPages to read subsequent pages. */
export const makeListQuickResponses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listQuickResponsesOperation()),
  );

/** Retrieves AI agent execution traces for a session, providing granular visibility into agent orchestration flows, LLM interactions, and tool invocations. This call returns one page. Use listSpansPages to read subsequent pages. */
export const makeListSpans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listSpansOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(listTagsForResourceOperation()),
  );

/** Removes the specified recommendations from the specified assistant's queue of newly available recommendations. You can use this API in conjunction with GetRecommendations and a waitTimeSeconds input for long-polling behavior and avoiding duplicate recommendations. */
export const makeNotifyRecommendationsReceived = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      notifyRecommendationsReceivedOperation(),
    ),
  );

/** Provides feedback against the specified assistant for the specified target. This API only supports generative targets. */
export const makePutFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(putFeedbackOperation()),
  );

/** This API will be discontinued starting June 1, 2024. To receive generative responses after March 1, 2024, you will need to create a new Assistant in the Connect Customer console and integrate the Amazon Q in Connect JavaScript library (amazon-q-connectjs) into your applications. This call returns one page. Use queryAssistantPages to read subsequent pages. */
export const makeQueryAssistant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(queryAssistantOperation()),
  );

/** Registers a replica Region KMS key for an Amazon Q in Connect assistant. To use this operation, you must have kms:GenerateDataKey permission on the replica key. */
export const makeRegisterAssistantReplicaKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(registerAssistantReplicaKeyOperation()),
  );

/** Registers a replica Region KMS key for an Amazon Q in Connect knowledge base. To use this operation, you must have kms:GenerateDataKey permission on the replica key. You must also have kms:CreateGrant permission on the primary key. */
export const makeRegisterKnowledgeBaseReplicaKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      registerKnowledgeBaseReplicaKeyOperation(),
    ),
  );

/** Removes the AI Agent that is set for use by default on an Amazon Q in Connect Assistant. Success means AWS accepted the request. */
export const makeRemoveAssistantAIAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(removeAssistantAIAgentOperation()),
  );

/** Removes a URI template from a knowledge base. Success means AWS accepted the request. */
export const makeRemoveKnowledgeBaseTemplateUri = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      removeKnowledgeBaseTemplateUriOperation(),
    ),
  );

/** Renders the Amazon Q in Connect message template based on the attribute values provided and generates the message content. For any variable present in the message template, if the attribute value is neither provided in the attribute request parameter nor the default attribute of the message template, the rendered message content will keep the variable placeholder as it is and return the attribute keys that are missing. */
export const makeRenderMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(renderMessageTemplateOperation()),
  );

/** Retrieves content from knowledge sources based on a query. */
export const makeRetrieve = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(retrieveOperation()),
  );

/** Searches for content in a specified knowledge base. Can be used to get a specific content resource by its name. This call returns one page. Use searchContentPages to read subsequent pages. */
export const makeSearchContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchContentOperation()),
  );

/** Searches for Amazon Q in Connect message templates in the specified knowledge base. This call returns one page. Use searchMessageTemplatesPages to read subsequent pages. */
export const makeSearchMessageTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchMessageTemplatesOperation()),
  );

/** Searches existing Amazon Q in Connect quick responses in an Amazon Q in Connect knowledge base. This call returns one page. Use searchQuickResponsesPages to read subsequent pages. */
export const makeSearchQuickResponses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchQuickResponsesOperation()),
  );

/** Searches for sessions. This call returns one page. Use searchSessionsPages to read subsequent pages. */
export const makeSearchSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(searchSessionsOperation()),
  );

/** Submits a message to the Amazon Q in Connect session. */
export const makeSendMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(sendMessageOperation()),
  );

/** Get a URL to upload content to a knowledge base. To upload content, first make a PUT request to the returned URL with your file, making sure to include the required headers. Then use CreateContent to finalize the content creation process or UpdateContent to modify an existing resource. You can only upload content to a knowledge base of type CUSTOM. */
export const makeStartContentUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(startContentUploadOperation()),
  );

/** Start an asynchronous job to import Amazon Q in Connect resources from an uploaded source file. Before calling this API, use StartContentUpload to upload an asset that contains the resource data. */
export const makeStartImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(startImportJobOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(untagResourceOperation()),
  );

/** Updates an AI Agent. */
export const makeUpdateAIAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAIAgentOperation()),
  );

/** Updates an AI Guardrail. */
export const makeUpdateAIGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAIGuardrailOperation()),
  );

/** Updates an AI Prompt. */
export const makeUpdateAIPrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAIPromptOperation()),
  );

/** Updates the AI Agent that is set for use by default on an Amazon Q in Connect Assistant. */
export const makeUpdateAssistantAIAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateAssistantAIAgentOperation()),
  );

/** Updates information about the content. */
export const makeUpdateContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateContentOperation()),
  );

/** Updates the template URI of a knowledge base. This is only supported for knowledge bases of type EXTERNAL. Include a single variable in ${variable} format; this interpolated by Amazon Q in Connect using ingested content. For example, if you ingest a Salesforce article, it has an Id value, and you can set the template URI to https://myInstanceName.lightning.force.com/lightning/r/Knowledge__kav/*${Id}* /view. */
export const makeUpdateKnowledgeBaseTemplateUri = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      updateKnowledgeBaseTemplateUriOperation(),
    ),
  );

/** Updates the Amazon Q in Connect message template. Partial update is supported. If any field is not supplied, it will remain unchanged for the message template that is referenced by the $LATEST qualifier. Any modification will only apply to the message template that is referenced by the $LATEST qualifier. The fields for all available versions will remain unchanged. */
export const makeUpdateMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateMessageTemplateOperation()),
  );

/** Updates the Amazon Q in Connect message template metadata. Note that any modification to the message template’s name, description and grouping configuration will applied to the message template pointed by the $LATEST qualifier and all available versions. Partial update is supported. If any field is not supplied, it will remain unchanged for the message template. */
export const makeUpdateMessageTemplateMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(
      updateMessageTemplateMetadataOperation(),
    ),
  );

/** Updates an existing Amazon Q in Connect quick response. */
export const makeUpdateQuickResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateQuickResponseOperation()),
  );

/** Updates a session. A session is a contextual container used for generating recommendations. Connect Customer updates the existing Amazon Q in Connect session for each contact on which Amazon Q in Connect is enabled. */
export const makeUpdateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateSessionOperation()),
  );

/** Updates the data stored on an Amazon Q in Connect Session. */
export const makeUpdateSessionData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(qConnectService)(updateSessionDataOperation()),
  );

/** The makeQConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeQConnectClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(qConnectService);
  const bindOperationPages = aws.bindOperationPages(qConnectService);
  const listAIAgentVersionsOperationDefinition = listAIAgentVersionsOperation();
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
    activateMessageTemplate: bindOperation(activateMessageTemplateOperation()),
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
    getAssistantAssociation: bindOperation(getAssistantAssociationOperation()),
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
    listAIAgentVersions: bindOperation(listAIAgentVersionsOperationDefinition),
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
    /** Registers a replica Region KMS key for an Amazon Q in Connect assistant. To use this operation, you must have kms:GenerateDataKey permission on the replica key. */
    registerAssistantReplicaKey: bindOperation(
      registerAssistantReplicaKeyOperation(),
    ),
    /** Registers a replica Region KMS key for an Amazon Q in Connect knowledge base. To use this operation, you must have kms:GenerateDataKey permission on the replica key. You must also have kms:CreateGrant permission on the primary key. */
    registerKnowledgeBaseReplicaKey: bindOperation(
      registerKnowledgeBaseReplicaKeyOperation(),
    ),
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
    listAssistantsPages: bindOperationPages(listAssistantsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContentAssociationsPages: bindOperationPages(
      listContentAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContentsPages: bindOperationPages(listContentsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportJobsPages: bindOperationPages(listImportJobsOperationDefinition),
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
    queryAssistantPages: bindOperationPages(queryAssistantOperationDefinition),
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
    searchSessionsPages: bindOperationPages(searchSessionsOperationDefinition),
  };
});
