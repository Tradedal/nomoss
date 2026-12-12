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
  CreateAssistantAssociationRequest as Schemas_CreateAssistantAssociationRequest,
  CreateAssistantAssociationResponseContent as Schemas_CreateAssistantAssociationResponseContent,
  CreateAssistantRequest as Schemas_CreateAssistantRequest,
  CreateAssistantResponseContent as Schemas_CreateAssistantResponseContent,
  CreateContentRequest as Schemas_CreateContentRequest,
  CreateContentResponseContent as Schemas_CreateContentResponseContent,
  CreateKnowledgeBaseRequest as Schemas_CreateKnowledgeBaseRequest,
  CreateKnowledgeBaseResponseContent as Schemas_CreateKnowledgeBaseResponseContent,
  CreateQuickResponseRequest as Schemas_CreateQuickResponseRequest,
  CreateQuickResponseResponseContent as Schemas_CreateQuickResponseResponseContent,
  CreateSessionRequest as Schemas_CreateSessionRequest,
  CreateSessionResponseContent as Schemas_CreateSessionResponseContent,
  DeleteAssistantAssociationRequest as Schemas_DeleteAssistantAssociationRequest,
  DeleteAssistantRequest as Schemas_DeleteAssistantRequest,
  DeleteContentRequest as Schemas_DeleteContentRequest,
  DeleteImportJobRequest as Schemas_DeleteImportJobRequest,
  DeleteKnowledgeBaseRequest as Schemas_DeleteKnowledgeBaseRequest,
  DeleteQuickResponseRequest as Schemas_DeleteQuickResponseRequest,
  GetAssistantAssociationRequest as Schemas_GetAssistantAssociationRequest,
  GetAssistantAssociationResponseContent as Schemas_GetAssistantAssociationResponseContent,
  GetAssistantRequest as Schemas_GetAssistantRequest,
  GetAssistantResponseContent as Schemas_GetAssistantResponseContent,
  GetContentRequest as Schemas_GetContentRequest,
  GetContentResponseContent as Schemas_GetContentResponseContent,
  GetContentSummaryRequest as Schemas_GetContentSummaryRequest,
  GetContentSummaryResponseContent as Schemas_GetContentSummaryResponseContent,
  GetImportJobRequest as Schemas_GetImportJobRequest,
  GetImportJobResponseContent as Schemas_GetImportJobResponseContent,
  GetKnowledgeBaseRequest as Schemas_GetKnowledgeBaseRequest,
  GetKnowledgeBaseResponseContent as Schemas_GetKnowledgeBaseResponseContent,
  GetQuickResponseRequest as Schemas_GetQuickResponseRequest,
  GetQuickResponseResponseContent as Schemas_GetQuickResponseResponseContent,
  GetRecommendationsRequest as Schemas_GetRecommendationsRequest,
  GetRecommendationsResponseContent as Schemas_GetRecommendationsResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  ListAssistantAssociationsRequest as Schemas_ListAssistantAssociationsRequest,
  ListAssistantAssociationsResponseContent as Schemas_ListAssistantAssociationsResponseContent,
  ListAssistantsRequest as Schemas_ListAssistantsRequest,
  ListAssistantsResponseContent as Schemas_ListAssistantsResponseContent,
  ListContentsRequest as Schemas_ListContentsRequest,
  ListContentsResponseContent as Schemas_ListContentsResponseContent,
  ListImportJobsRequest as Schemas_ListImportJobsRequest,
  ListImportJobsResponseContent as Schemas_ListImportJobsResponseContent,
  ListKnowledgeBasesRequest as Schemas_ListKnowledgeBasesRequest,
  ListKnowledgeBasesResponseContent as Schemas_ListKnowledgeBasesResponseContent,
  ListQuickResponsesRequest as Schemas_ListQuickResponsesRequest,
  ListQuickResponsesResponseContent as Schemas_ListQuickResponsesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotifyRecommendationsReceivedRequest as Schemas_NotifyRecommendationsReceivedRequest,
  NotifyRecommendationsReceivedResponseContent as Schemas_NotifyRecommendationsReceivedResponseContent,
  PreconditionFailedException as Schemas_PreconditionFailedException,
  QueryAssistantRequest as Schemas_QueryAssistantRequest,
  QueryAssistantResponseContent as Schemas_QueryAssistantResponseContent,
  RemoveKnowledgeBaseTemplateUriRequest as Schemas_RemoveKnowledgeBaseTemplateUriRequest,
  RequestTimeoutException as Schemas_RequestTimeoutException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchContentRequest as Schemas_SearchContentRequest,
  SearchContentResponseContent as Schemas_SearchContentResponseContent,
  SearchQuickResponsesRequest as Schemas_SearchQuickResponsesRequest,
  SearchQuickResponsesResponseContent as Schemas_SearchQuickResponsesResponseContent,
  SearchSessionsRequest as Schemas_SearchSessionsRequest,
  SearchSessionsResponseContent as Schemas_SearchSessionsResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartContentUploadRequest as Schemas_StartContentUploadRequest,
  StartContentUploadResponseContent as Schemas_StartContentUploadResponseContent,
  StartImportJobRequest as Schemas_StartImportJobRequest,
  StartImportJobResponseContent as Schemas_StartImportJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateContentRequest as Schemas_UpdateContentRequest,
  UpdateContentResponseContent as Schemas_UpdateContentResponseContent,
  UpdateKnowledgeBaseTemplateUriRequest as Schemas_UpdateKnowledgeBaseTemplateUriRequest,
  UpdateKnowledgeBaseTemplateUriResponseContent as Schemas_UpdateKnowledgeBaseTemplateUriResponseContent,
  UpdateQuickResponseRequest as Schemas_UpdateQuickResponseRequest,
  UpdateQuickResponseResponseContent as Schemas_UpdateQuickResponseResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const wisdomService: AwsServiceDefinition = {
  service: "com.amazonaws.wisdom#WisdomService",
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

const wisdomErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const wisdomErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const wisdomErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const wisdomErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const wisdomErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const wisdomErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: {},
  schema: Schemas_RequestTimeoutException,
};

const wisdomErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const wisdomErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas_PreconditionFailedException,
};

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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorServiceQuotaExceededException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorServiceQuotaExceededException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorServiceQuotaExceededException,
      wisdomErrorValidationException,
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
          "knowledgeBaseType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateKnowledgeBaseRequest,
    output: Schemas_CreateKnowledgeBaseResponseContent,
    errors: [
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorServiceQuotaExceededException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorServiceQuotaExceededException,
      wisdomErrorValidationException,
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
        FxStruct_pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateSessionRequest,
    output: Schemas_CreateSessionResponseContent,
    errors: [
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
        FxStruct_pick(["waitTimeSeconds", "maxResults"]),
      ),
    },
    input: Schemas_GetRecommendationsRequest,
    output: Schemas_GetRecommendationsResponseContent,
    errors: [
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
    errors: [wisdomErrorAccessDeniedException, wisdomErrorValidationException],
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
    errors: [wisdomErrorAccessDeniedException, wisdomErrorValidationException],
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
    errors: [wisdomErrorAccessDeniedException, wisdomErrorValidationException],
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
    errors: [wisdomErrorResourceNotFoundException],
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
        FxStruct_pick(["nextToken", "maxResults", "queryText"]),
      ),
    },
    input: Schemas_QueryAssistantRequest,
    output: Schemas_QueryAssistantResponseContent,
    errors: [
      wisdomErrorAccessDeniedException,
      wisdomErrorRequestTimeoutException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorRequestTimeoutException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorServiceQuotaExceededException,
      wisdomErrorValidationException,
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
      wisdomErrorResourceNotFoundException,
      wisdomErrorTooManyTagsException,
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
    errors: [wisdomErrorResourceNotFoundException],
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
      wisdomErrorAccessDeniedException,
      wisdomErrorPreconditionFailedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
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
      wisdomErrorAccessDeniedException,
      wisdomErrorConflictException,
      wisdomErrorPreconditionFailedException,
      wisdomErrorResourceNotFoundException,
      wisdomErrorValidationException,
    ],
  }) as const;

/** Creates an Amazon Connect Wisdom assistant. */
export const makeCreateAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(createAssistantOperation()),
  );

/** Creates an association between an Amazon Connect Wisdom assistant and another resource. Currently, the only supported association is with a knowledge base. An assistant can have only a single association. */
export const makeCreateAssistantAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(createAssistantAssociationOperation()),
  );

/** Creates Wisdom content. Before to calling this API, use StartContentUpload to upload an asset. */
export const makeCreateContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(createContentOperation()),
  );

/** Creates a knowledge base. */
export const makeCreateKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(createKnowledgeBaseOperation()),
  );

/** Creates a Wisdom quick response. */
export const makeCreateQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(createQuickResponseOperation()),
  );

/** Creates a session. A session is a contextual container used for generating recommendations. Amazon Connect creates a new Wisdom session for each contact on which Wisdom is enabled. */
export const makeCreateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(createSessionOperation()),
  );

/** Deletes an assistant. Success means AWS accepted the request. */
export const makeDeleteAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(deleteAssistantOperation()),
  );

/** Deletes an assistant association. Success means AWS accepted the request. */
export const makeDeleteAssistantAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(deleteAssistantAssociationOperation()),
  );

/** Deletes the content. Success means AWS accepted the request. */
export const makeDeleteContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(deleteContentOperation()),
  );

/** Deletes the quick response import job. Success means AWS accepted the request. */
export const makeDeleteImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(deleteImportJobOperation()),
  );

/** Deletes the knowledge base. Success means AWS accepted the request. */
export const makeDeleteKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(deleteKnowledgeBaseOperation()),
  );

/** Deletes a quick response. Success means AWS accepted the request. */
export const makeDeleteQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(deleteQuickResponseOperation()),
  );

/** Retrieves information about an assistant. */
export const makeGetAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getAssistantOperation()),
  );

/** Retrieves information about an assistant association. */
export const makeGetAssistantAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getAssistantAssociationOperation()),
  );

/** Retrieves content, including a pre-signed URL to download the content. */
export const makeGetContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getContentOperation()),
  );

/** Retrieves summary information about the content. */
export const makeGetContentSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getContentSummaryOperation()),
  );

/** Retrieves the started import job. */
export const makeGetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getImportJobOperation()),
  );

/** Retrieves information about the knowledge base. */
export const makeGetKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getKnowledgeBaseOperation()),
  );

/** Retrieves the quick response. */
export const makeGetQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getQuickResponseOperation()),
  );

/** Retrieves recommendations for the specified session. To avoid retrieving the same recommendations in subsequent calls, use NotifyRecommendationsReceived. This API supports long-polling behavior with the waitTimeSeconds parameter. Short poll is the default behavior and only returns recommendations already available. To perform a manual query against an assistant, use QueryAssistant. */
export const makeGetRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getRecommendationsOperation()),
  );

/** Retrieves information for a specified session. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(getSessionOperation()),
  );

/** Lists information about assistant associations. This call returns one page. Use listAssistantAssociationsPages to read subsequent pages. */
export const makeListAssistantAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listAssistantAssociationsOperation()),
  );

/** Lists information about assistants. This call returns one page. Use listAssistantsPages to read subsequent pages. */
export const makeListAssistants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listAssistantsOperation()),
  );

/** Lists the content. This call returns one page. Use listContentsPages to read subsequent pages. */
export const makeListContents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listContentsOperation()),
  );

/** Lists information about import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
export const makeListImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listImportJobsOperation()),
  );

/** Lists the knowledge bases. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
export const makeListKnowledgeBases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listKnowledgeBasesOperation()),
  );

/** Lists information about quick response. This call returns one page. Use listQuickResponsesPages to read subsequent pages. */
export const makeListQuickResponses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listQuickResponsesOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(listTagsForResourceOperation()),
  );

/** Removes the specified recommendations from the specified assistant's queue of newly available recommendations. You can use this API in conjunction with GetRecommendations and a waitTimeSeconds input for long-polling behavior and avoiding duplicate recommendations. */
export const makeNotifyRecommendationsReceived = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(notifyRecommendationsReceivedOperation()),
  );

/** Performs a manual search against the specified assistant. To retrieve recommendations for an assistant, use GetRecommendations. This call returns one page. Use queryAssistantPages to read subsequent pages. */
export const makeQueryAssistant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(queryAssistantOperation()),
  );

/** Removes a URI template from a knowledge base. Success means AWS accepted the request. */
export const makeRemoveKnowledgeBaseTemplateUri = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(removeKnowledgeBaseTemplateUriOperation()),
  );

/** Searches for content in a specified knowledge base. Can be used to get a specific content resource by its name. This call returns one page. Use searchContentPages to read subsequent pages. */
export const makeSearchContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(searchContentOperation()),
  );

/** Searches existing Wisdom quick responses in a Wisdom knowledge base. This call returns one page. Use searchQuickResponsesPages to read subsequent pages. */
export const makeSearchQuickResponses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(searchQuickResponsesOperation()),
  );

/** Searches for sessions. This call returns one page. Use searchSessionsPages to read subsequent pages. */
export const makeSearchSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(searchSessionsOperation()),
  );

/** Get a URL to upload content to a knowledge base. To upload content, first make a PUT request to the returned URL with your file, making sure to include the required headers. Then use CreateContent to finalize the content creation process or UpdateContent to modify an existing resource. You can only upload content to a knowledge base of type CUSTOM. */
export const makeStartContentUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(startContentUploadOperation()),
  );

/** Start an asynchronous job to import Wisdom resources from an uploaded source file. Before calling this API, use StartContentUpload to upload an asset that contains the resource data. */
export const makeStartImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(startImportJobOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(untagResourceOperation()),
  );

/** Updates information about the content. */
export const makeUpdateContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(updateContentOperation()),
  );

/** Updates the template URI of a knowledge base. This is only supported for knowledge bases of type EXTERNAL. Include a single variable in ${variable} format; this interpolated by Wisdom using ingested content. For example, if you ingest a Salesforce article, it has an Id value, and you can set the template URI to https://myInstanceName.lightning.force.com/lightning/r/Knowledge__kav/*${Id}* /view. */
export const makeUpdateKnowledgeBaseTemplateUri = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(updateKnowledgeBaseTemplateUriOperation()),
  );

/** Updates an existing Wisdom quick response. */
export const makeUpdateQuickResponse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wisdomService)(updateQuickResponseOperation()),
  );

/** The makeWisdomClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWisdomClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(wisdomService);
    const bindOperationPages = aws.bindOperationPages(wisdomService);
    const listAssistantAssociationsOperationDefinition =
      listAssistantAssociationsOperation();
    const listAssistantsOperationDefinition = listAssistantsOperation();
    const listContentsOperationDefinition = listContentsOperation();
    const listImportJobsOperationDefinition = listImportJobsOperation();
    const listKnowledgeBasesOperationDefinition = listKnowledgeBasesOperation();
    const listQuickResponsesOperationDefinition = listQuickResponsesOperation();
    const queryAssistantOperationDefinition = queryAssistantOperation();
    const searchContentOperationDefinition = searchContentOperation();
    const searchQuickResponsesOperationDefinition =
      searchQuickResponsesOperation();
    const searchSessionsOperationDefinition = searchSessionsOperation();
    return {
      /** Creates an Amazon Connect Wisdom assistant. */
      createAssistant: bindOperation(createAssistantOperation()),
      /** Creates an association between an Amazon Connect Wisdom assistant and another resource. Currently, the only supported association is with a knowledge base. An assistant can have only a single association. */
      createAssistantAssociation: bindOperation(
        createAssistantAssociationOperation(),
      ),
      /** Creates Wisdom content. Before to calling this API, use StartContentUpload to upload an asset. */
      createContent: bindOperation(createContentOperation()),
      /** Creates a knowledge base. */
      createKnowledgeBase: bindOperation(createKnowledgeBaseOperation()),
      /** Creates a Wisdom quick response. */
      createQuickResponse: bindOperation(createQuickResponseOperation()),
      /** Creates a session. A session is a contextual container used for generating recommendations. Amazon Connect creates a new Wisdom session for each contact on which Wisdom is enabled. */
      createSession: bindOperation(createSessionOperation()),
      /** Deletes an assistant. Success means AWS accepted the request. */
      deleteAssistant: bindOperation(deleteAssistantOperation()),
      /** Deletes an assistant association. Success means AWS accepted the request. */
      deleteAssistantAssociation: bindOperation(
        deleteAssistantAssociationOperation(),
      ),
      /** Deletes the content. Success means AWS accepted the request. */
      deleteContent: bindOperation(deleteContentOperation()),
      /** Deletes the quick response import job. Success means AWS accepted the request. */
      deleteImportJob: bindOperation(deleteImportJobOperation()),
      /** Deletes the knowledge base. Success means AWS accepted the request. */
      deleteKnowledgeBase: bindOperation(deleteKnowledgeBaseOperation()),
      /** Deletes a quick response. Success means AWS accepted the request. */
      deleteQuickResponse: bindOperation(deleteQuickResponseOperation()),
      /** Retrieves information about an assistant. */
      getAssistant: bindOperation(getAssistantOperation()),
      /** Retrieves information about an assistant association. */
      getAssistantAssociation: bindOperation(
        getAssistantAssociationOperation(),
      ),
      /** Retrieves content, including a pre-signed URL to download the content. */
      getContent: bindOperation(getContentOperation()),
      /** Retrieves summary information about the content. */
      getContentSummary: bindOperation(getContentSummaryOperation()),
      /** Retrieves the started import job. */
      getImportJob: bindOperation(getImportJobOperation()),
      /** Retrieves information about the knowledge base. */
      getKnowledgeBase: bindOperation(getKnowledgeBaseOperation()),
      /** Retrieves the quick response. */
      getQuickResponse: bindOperation(getQuickResponseOperation()),
      /** Retrieves recommendations for the specified session. To avoid retrieving the same recommendations in subsequent calls, use NotifyRecommendationsReceived. This API supports long-polling behavior with the waitTimeSeconds parameter. Short poll is the default behavior and only returns recommendations already available. To perform a manual query against an assistant, use QueryAssistant. */
      getRecommendations: bindOperation(getRecommendationsOperation()),
      /** Retrieves information for a specified session. */
      getSession: bindOperation(getSessionOperation()),
      /** Lists information about assistant associations. This call returns one page. Use listAssistantAssociationsPages to read subsequent pages. */
      listAssistantAssociations: bindOperation(
        listAssistantAssociationsOperationDefinition,
      ),
      /** Lists information about assistants. This call returns one page. Use listAssistantsPages to read subsequent pages. */
      listAssistants: bindOperation(listAssistantsOperationDefinition),
      /** Lists the content. This call returns one page. Use listContentsPages to read subsequent pages. */
      listContents: bindOperation(listContentsOperationDefinition),
      /** Lists information about import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
      listImportJobs: bindOperation(listImportJobsOperationDefinition),
      /** Lists the knowledge bases. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
      listKnowledgeBases: bindOperation(listKnowledgeBasesOperationDefinition),
      /** Lists information about quick response. This call returns one page. Use listQuickResponsesPages to read subsequent pages. */
      listQuickResponses: bindOperation(listQuickResponsesOperationDefinition),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Removes the specified recommendations from the specified assistant's queue of newly available recommendations. You can use this API in conjunction with GetRecommendations and a waitTimeSeconds input for long-polling behavior and avoiding duplicate recommendations. */
      notifyRecommendationsReceived: bindOperation(
        notifyRecommendationsReceivedOperation(),
      ),
      /** Performs a manual search against the specified assistant. To retrieve recommendations for an assistant, use GetRecommendations. This call returns one page. Use queryAssistantPages to read subsequent pages. */
      queryAssistant: bindOperation(queryAssistantOperationDefinition),
      /** Removes a URI template from a knowledge base. Success means AWS accepted the request. */
      removeKnowledgeBaseTemplateUri: bindOperation(
        removeKnowledgeBaseTemplateUriOperation(),
      ),
      /** Searches for content in a specified knowledge base. Can be used to get a specific content resource by its name. This call returns one page. Use searchContentPages to read subsequent pages. */
      searchContent: bindOperation(searchContentOperationDefinition),
      /** Searches existing Wisdom quick responses in a Wisdom knowledge base. This call returns one page. Use searchQuickResponsesPages to read subsequent pages. */
      searchQuickResponses: bindOperation(
        searchQuickResponsesOperationDefinition,
      ),
      /** Searches for sessions. This call returns one page. Use searchSessionsPages to read subsequent pages. */
      searchSessions: bindOperation(searchSessionsOperationDefinition),
      /** Get a URL to upload content to a knowledge base. To upload content, first make a PUT request to the returned URL with your file, making sure to include the required headers. Then use CreateContent to finalize the content creation process or UpdateContent to modify an existing resource. You can only upload content to a knowledge base of type CUSTOM. */
      startContentUpload: bindOperation(startContentUploadOperation()),
      /** Start an asynchronous job to import Wisdom resources from an uploaded source file. Before calling this API, use StartContentUpload to upload an asset that contains the resource data. */
      startImportJob: bindOperation(startImportJobOperation()),
      /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates information about the content. */
      updateContent: bindOperation(updateContentOperation()),
      /** Updates the template URI of a knowledge base. This is only supported for knowledge bases of type EXTERNAL. Include a single variable in ${variable} format; this interpolated by Wisdom using ingested content. For example, if you ingest a Salesforce article, it has an Id value, and you can set the template URI to https://myInstanceName.lightning.force.com/lightning/r/Knowledge__kav/*${Id}* /view. */
      updateKnowledgeBaseTemplateUri: bindOperation(
        updateKnowledgeBaseTemplateUriOperation(),
      ),
      /** Updates an existing Wisdom quick response. */
      updateQuickResponse: bindOperation(updateQuickResponseOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssistantAssociationsPages: bindOperationPages(
        listAssistantAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssistantsPages: bindOperationPages(
        listAssistantsOperationDefinition,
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
      listQuickResponsesPages: bindOperationPages(
        listQuickResponsesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryAssistantPages: bindOperationPages(
        queryAssistantOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchContentPages: bindOperationPages(searchContentOperationDefinition),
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
