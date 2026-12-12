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
  AssociateServiceInput as Schemas_AssociateServiceInput,
  AssociateServiceResponseContent as Schemas_AssociateServiceResponseContent,
  ConflictException as Schemas_ConflictException,
  ContentSizeExceededException as Schemas_ContentSizeExceededException,
  CreateAgentSpaceInput as Schemas_CreateAgentSpaceInput,
  CreateAgentSpaceResponseContent as Schemas_CreateAgentSpaceResponseContent,
  CreateAssetFileRequest as Schemas_CreateAssetFileRequest,
  CreateAssetFileResponseContent as Schemas_CreateAssetFileResponseContent,
  CreateAssetRequest as Schemas_CreateAssetRequest,
  CreateAssetResponseContent as Schemas_CreateAssetResponseContent,
  CreateBacklogTaskRequest as Schemas_CreateBacklogTaskRequest,
  CreateBacklogTaskResponseContent as Schemas_CreateBacklogTaskResponseContent,
  CreateChatRequest as Schemas_CreateChatRequest,
  CreateChatResponseContent as Schemas_CreateChatResponseContent,
  CreatePrivateConnectionInput as Schemas_CreatePrivateConnectionInput,
  CreatePrivateConnectionResponseContent as Schemas_CreatePrivateConnectionResponseContent,
  CreateTriggerRequest as Schemas_CreateTriggerRequest,
  CreateTriggerResponseContent as Schemas_CreateTriggerResponseContent,
  DeleteAgentSpaceInput as Schemas_DeleteAgentSpaceInput,
  DeleteAssetFileRequest as Schemas_DeleteAssetFileRequest,
  DeleteAssetRequest as Schemas_DeleteAssetRequest,
  DeletePrivateConnectionInput as Schemas_DeletePrivateConnectionInput,
  DeletePrivateConnectionResponseContent as Schemas_DeletePrivateConnectionResponseContent,
  DeleteTriggerRequest as Schemas_DeleteTriggerRequest,
  DeregisterServiceInput as Schemas_DeregisterServiceInput,
  DescribePrivateConnectionInput as Schemas_DescribePrivateConnectionInput,
  DescribePrivateConnectionResponseContent as Schemas_DescribePrivateConnectionResponseContent,
  DisableOperatorAppInput as Schemas_DisableOperatorAppInput,
  DisassociateServiceInput as Schemas_DisassociateServiceInput,
  EnableOperatorAppInput as Schemas_EnableOperatorAppInput,
  EnableOperatorAppResponseContent as Schemas_EnableOperatorAppResponseContent,
  GetAccountUsageInput as Schemas_GetAccountUsageInput,
  GetAccountUsageResponseContent as Schemas_GetAccountUsageResponseContent,
  GetAgentSpaceInput as Schemas_GetAgentSpaceInput,
  GetAgentSpaceResponseContent as Schemas_GetAgentSpaceResponseContent,
  GetAssetContentRequest as Schemas_GetAssetContentRequest,
  GetAssetContentResponseContent as Schemas_GetAssetContentResponseContent,
  GetAssetFileRequest as Schemas_GetAssetFileRequest,
  GetAssetFileResponseContent as Schemas_GetAssetFileResponseContent,
  GetAssetRequest as Schemas_GetAssetRequest,
  GetAssetResponseContent as Schemas_GetAssetResponseContent,
  GetAssociationInput as Schemas_GetAssociationInput,
  GetAssociationResponseContent as Schemas_GetAssociationResponseContent,
  GetBacklogTaskRequest as Schemas_GetBacklogTaskRequest,
  GetBacklogTaskResponseContent as Schemas_GetBacklogTaskResponseContent,
  GetOperatorAppInput as Schemas_GetOperatorAppInput,
  GetOperatorAppResponseContent as Schemas_GetOperatorAppResponseContent,
  GetRecommendationRequest as Schemas_GetRecommendationRequest,
  GetRecommendationResponseContent as Schemas_GetRecommendationResponseContent,
  GetServiceInput as Schemas_GetServiceInput,
  GetServiceResponseContent as Schemas_GetServiceResponseContent,
  GetTriggerRequest as Schemas_GetTriggerRequest,
  GetTriggerResponseContent as Schemas_GetTriggerResponseContent,
  IdentityCenterServiceException as Schemas_IdentityCenterServiceException,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListAgentSpacesInput as Schemas_ListAgentSpacesInput,
  ListAgentSpacesResponseContent as Schemas_ListAgentSpacesResponseContent,
  ListAssetFilesRequest as Schemas_ListAssetFilesRequest,
  ListAssetFilesResponseContent as Schemas_ListAssetFilesResponseContent,
  ListAssetsRequest as Schemas_ListAssetsRequest,
  ListAssetsResponseContent as Schemas_ListAssetsResponseContent,
  ListAssetTypesRequest as Schemas_ListAssetTypesRequest,
  ListAssetTypesResponseContent as Schemas_ListAssetTypesResponseContent,
  ListAssetVersionsRequest as Schemas_ListAssetVersionsRequest,
  ListAssetVersionsResponseContent as Schemas_ListAssetVersionsResponseContent,
  ListAssociationsInput as Schemas_ListAssociationsInput,
  ListAssociationsResponseContent as Schemas_ListAssociationsResponseContent,
  ListBacklogTasksRequest as Schemas_ListBacklogTasksRequest,
  ListBacklogTasksResponseContent as Schemas_ListBacklogTasksResponseContent,
  ListChatsRequest as Schemas_ListChatsRequest,
  ListChatsResponseContent as Schemas_ListChatsResponseContent,
  ListExecutionsRequest as Schemas_ListExecutionsRequest,
  ListExecutionsResponseContent as Schemas_ListExecutionsResponseContent,
  ListGoalsRequest as Schemas_ListGoalsRequest,
  ListGoalsResponseContent as Schemas_ListGoalsResponseContent,
  ListJournalRecordsRequest as Schemas_ListJournalRecordsRequest,
  ListJournalRecordsResponseContent as Schemas_ListJournalRecordsResponseContent,
  ListPendingMessagesRequest as Schemas_ListPendingMessagesRequest,
  ListPendingMessagesResponseContent as Schemas_ListPendingMessagesResponseContent,
  ListPrivateConnectionsInput as Schemas_ListPrivateConnectionsInput,
  ListPrivateConnectionsResponseContent as Schemas_ListPrivateConnectionsResponseContent,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponseContent as Schemas_ListRecommendationsResponseContent,
  ListServicesInput as Schemas_ListServicesInput,
  ListServicesResponseContent as Schemas_ListServicesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTriggersRequest as Schemas_ListTriggersRequest,
  ListTriggersResponseContent as Schemas_ListTriggersResponseContent,
  ListWebhooksInput as Schemas_ListWebhooksInput,
  ListWebhooksResponseContent as Schemas_ListWebhooksResponseContent,
  RegisterServiceInput as Schemas_RegisterServiceInput,
  RegisterServiceResponseContent as Schemas_RegisterServiceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendMessageContentBlockDeltaEvent as Schemas_SendMessageContentBlockDeltaEvent,
  SendMessageContentBlockStartEvent as Schemas_SendMessageContentBlockStartEvent,
  SendMessageContentBlockStopEvent as Schemas_SendMessageContentBlockStopEvent,
  SendMessageHeartbeatEvent as Schemas_SendMessageHeartbeatEvent,
  SendMessageRequest as Schemas_SendMessageRequest,
  SendMessageResponse as Schemas_SendMessageResponse,
  SendMessageResponseCompletedEvent as Schemas_SendMessageResponseCompletedEvent,
  SendMessageResponseCreatedEvent as Schemas_SendMessageResponseCreatedEvent,
  SendMessageResponseFailedEvent as Schemas_SendMessageResponseFailedEvent,
  SendMessageResponseInProgressEvent as Schemas_SendMessageResponseInProgressEvent,
  SendMessageSummaryEvent as Schemas_SendMessageSummaryEvent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAgentSpaceInput as Schemas_UpdateAgentSpaceInput,
  UpdateAgentSpaceResponseContent as Schemas_UpdateAgentSpaceResponseContent,
  UpdateApprovalActionRequest as Schemas_UpdateApprovalActionRequest,
  UpdateApprovalActionResponseContent as Schemas_UpdateApprovalActionResponseContent,
  UpdateAssetFileRequest as Schemas_UpdateAssetFileRequest,
  UpdateAssetFileResponseContent as Schemas_UpdateAssetFileResponseContent,
  UpdateAssetRequest as Schemas_UpdateAssetRequest,
  UpdateAssetResponseContent as Schemas_UpdateAssetResponseContent,
  UpdateAssociationInput as Schemas_UpdateAssociationInput,
  UpdateAssociationResponseContent as Schemas_UpdateAssociationResponseContent,
  UpdateBacklogTaskRequest as Schemas_UpdateBacklogTaskRequest,
  UpdateBacklogTaskResponseContent as Schemas_UpdateBacklogTaskResponseContent,
  UpdateGoalRequest as Schemas_UpdateGoalRequest,
  UpdateGoalResponseContent as Schemas_UpdateGoalResponseContent,
  UpdateOperatorAppIdpConfigInput as Schemas_UpdateOperatorAppIdpConfigInput,
  UpdateOperatorAppIdpConfigResponseContent as Schemas_UpdateOperatorAppIdpConfigResponseContent,
  UpdatePrivateConnectionCertificateInput as Schemas_UpdatePrivateConnectionCertificateInput,
  UpdatePrivateConnectionCertificateResponseContent as Schemas_UpdatePrivateConnectionCertificateResponseContent,
  UpdateRecommendationRequest as Schemas_UpdateRecommendationRequest,
  UpdateRecommendationResponseContent as Schemas_UpdateRecommendationResponseContent,
  UpdateTriggerRequest as Schemas_UpdateTriggerRequest,
  UpdateTriggerResponseContent as Schemas_UpdateTriggerResponseContent,
  ValidateAwsAssociationsInput as Schemas_ValidateAwsAssociationsInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const devOpsAgentService: AwsServiceDefinition = {
  service: "com.amazonaws.devopsagent#DevOpsAgent",
  version: "2026-01-01",
  protocol: "restJson1",
  signingName: "aidevops",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aidevops.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aidevops.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aidevops.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aidevops.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aidevops.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aidevops.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aidevops-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aidevops-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aidevops-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aidevops-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aidevops-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aidevops-fips.{region}.api.amazonwebservices.eu",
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

const devOpsAgentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const devOpsAgentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const devOpsAgentErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const devOpsAgentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const devOpsAgentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const devOpsAgentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const devOpsAgentErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const devOpsAgentErrorContentSizeExceededException = {
  name: "ContentSizeExceededException",
  retryable: null,
  schema: Schemas_ContentSizeExceededException,
};

const devOpsAgentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const devOpsAgentErrorIdentityCenterServiceException = {
  name: "IdentityCenterServiceException",
  retryable: null,
  schema: Schemas_IdentityCenterServiceException,
};

const associateServiceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "AssociateService",
    method: "POST",
    path: "/v1/agentspaces/:agentSpaceId/associations",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AssociateServiceInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_AssociateServiceInput.mapFields(
        FxStruct_pick(["capabilities", "configuration", "serviceId"]),
      ),
    },
    input: Schemas_AssociateServiceInput,
    output: Schemas_AssociateServiceResponseContent,
    errors: [
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const createAgentSpaceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "CreateAgentSpace",
    method: "POST",
    path: "/v1/agentspaces",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAgentSpaceInput.mapFields(
        FxStruct_pick([
          "preferences",
          "kmsKeyArn",
          "clientToken",
          "name",
          "description",
          "locale",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAgentSpaceInput,
    output: Schemas_CreateAgentSpaceResponseContent,
    errors: [
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const createAssetOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "CreateAsset",
    method: "POST",
    path: "/asset/agent-space/:agentSpaceId/assets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAssetRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_CreateAssetRequest.mapFields(
        FxStruct_pick(["metadata", "clientToken", "content", "assetType"]),
      ),
    },
    input: Schemas_CreateAssetRequest,
    output: Schemas_CreateAssetResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const createAssetFileOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "CreateAssetFile",
    method: "POST",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/files/{path+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAssetFileRequest.mapFields(
        FxStruct_pick(["path", "assetId", "agentSpaceId"]),
      ),
      payload: Schemas_CreateAssetFileRequest.mapFields(
        FxStruct_pick(["metadata", "clientToken", "content"]),
      ),
    },
    input: Schemas_CreateAssetFileRequest,
    output: Schemas_CreateAssetFileResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const createBacklogTaskOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "CreateBacklogTask",
    method: "POST",
    path: "/backlog/agent-space/:agentSpaceId/tasks",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateBacklogTaskRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_CreateBacklogTaskRequest.mapFields(
        FxStruct_pick([
          "reference",
          "taskType",
          "clientToken",
          "description",
          "title",
          "priority",
        ]),
      ),
    },
    input: Schemas_CreateBacklogTaskRequest,
    output: Schemas_CreateBacklogTaskResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const createChatOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "CreateChat",
    method: "POST",
    path: "/agents/agent-space/:agentSpaceId/chat/create",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateChatRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      query: Schemas_CreateChatRequest.mapFields(
        FxStruct_pick(["userType", "userId"]),
      ),
    },
    input: Schemas_CreateChatRequest,
    output: Schemas_CreateChatResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const createPrivateConnectionOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "CreatePrivateConnection",
    method: "POST",
    path: "/v1/private-connections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePrivateConnectionInput.mapFields(
        FxStruct_pick(["mode", "name", "tags"]),
      ),
    },
    input: Schemas_CreatePrivateConnectionInput,
    output: Schemas_CreatePrivateConnectionResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const createTriggerOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "CreateTrigger",
    method: "POST",
    path: "/trigger/agent-space/:agentSpaceId/triggers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateTriggerRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_CreateTriggerRequest.mapFields(
        FxStruct_pick(["condition", "clientToken", "action", "type", "status"]),
      ),
    },
    input: Schemas_CreateTriggerRequest,
    output: Schemas_CreateTriggerResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteAgentSpaceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "DeleteAgentSpace",
    method: "DELETE",
    path: "/v1/agentspaces/:agentSpaceId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAgentSpaceInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
    },
    input: Schemas_DeleteAgentSpaceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const deleteAssetOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "DeleteAsset",
    method: "DELETE",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAssetRequest.mapFields(
        FxStruct_pick(["assetId", "agentSpaceId"]),
      ),
    },
    input: Schemas_DeleteAssetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteAssetFileOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "DeleteAssetFile",
    method: "DELETE",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/files/{path+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAssetFileRequest.mapFields(
        FxStruct_pick(["path", "assetId", "agentSpaceId"]),
      ),
    },
    input: Schemas_DeleteAssetFileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const deletePrivateConnectionOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "DeletePrivateConnection",
    method: "DELETE",
    path: "/v1/private-connections/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePrivateConnectionInput.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DeletePrivateConnectionInput,
    output: Schemas_DeletePrivateConnectionResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const deleteTriggerOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "DeleteTrigger",
    method: "DELETE",
    path: "/trigger/agent-space/:agentSpaceId/triggers/:triggerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTriggerRequest.mapFields(
        FxStruct_pick(["triggerId", "agentSpaceId"]),
      ),
    },
    input: Schemas_DeleteTriggerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const deregisterServiceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "DeregisterService",
    method: "DELETE",
    path: "/v1/services/:serviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterServiceInput.mapFields(
        FxStruct_pick(["serviceId"]),
      ),
    },
    input: Schemas_DeregisterServiceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const describePrivateConnectionOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "DescribePrivateConnection",
    method: "GET",
    path: "/v1/private-connections/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePrivateConnectionInput.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DescribePrivateConnectionInput,
    output: Schemas_DescribePrivateConnectionResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const disableOperatorAppOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "DisableOperatorApp",
    method: "DELETE",
    path: "/v1/agentspaces/:agentSpaceId/operator",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisableOperatorAppInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      headers: Schemas_DisableOperatorAppInput.mapFields(
        FxStruct_pick(["authFlow"]),
      ).pipe(
        FxSchema_encodeKeys({
          authFlow: "x-amzn-app-auth-flow",
        }),
      ),
    },
    input: Schemas_DisableOperatorAppInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsAgentErrorIdentityCenterServiceException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const disassociateServiceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "DisassociateService",
    method: "DELETE",
    path: "/v1/agentspaces/:agentSpaceId/associations/:associationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateServiceInput.mapFields(
        FxStruct_pick(["agentSpaceId", "associationId"]),
      ),
    },
    input: Schemas_DisassociateServiceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const enableOperatorAppOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "EnableOperatorApp",
    method: "POST",
    path: "/v1/agentspaces/:agentSpaceId/operator",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_EnableOperatorAppInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_EnableOperatorAppInput.mapFields(
        FxStruct_pick([
          "idpClientSecret",
          "operatorAppRoleArn",
          "provider",
          "issuerUrl",
          "idpClientId",
          "idcInstanceArn",
          "authFlow",
        ]),
      ),
    },
    input: Schemas_EnableOperatorAppInput,
    output: Schemas_EnableOperatorAppResponseContent,
    errors: [
      devOpsAgentErrorIdentityCenterServiceException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const getAccountUsageOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetAccountUsage",
    method: "GET",
    path: "/usage/account",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountUsageInput,
    output: Schemas_GetAccountUsageResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const getAgentSpaceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "GetAgentSpace",
    method: "GET",
    path: "/v1/agentspaces/:agentSpaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentSpaceInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      query: Schemas_GetAgentSpaceInput.mapFields(
        FxStruct_pick(["includedData"]),
      ),
    },
    input: Schemas_GetAgentSpaceInput,
    output: Schemas_GetAgentSpaceResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const getAssetOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetAsset",
    method: "GET",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetRequest.mapFields(
        FxStruct_pick(["assetId", "agentSpaceId"]),
      ),
      query: Schemas_GetAssetRequest.mapFields(FxStruct_pick(["assetVersion"])),
    },
    input: Schemas_GetAssetRequest,
    output: Schemas_GetAssetResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const getAssetContentOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetAssetContent",
    method: "GET",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetContentRequest.mapFields(
        FxStruct_pick(["assetId", "agentSpaceId"]),
      ),
      query: Schemas_GetAssetContentRequest.mapFields(
        FxStruct_pick(["assetVersion"]),
      ),
    },
    input: Schemas_GetAssetContentRequest,
    output: Schemas_GetAssetContentResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const getAssetFileOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetAssetFile",
    method: "GET",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/files/{path+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetFileRequest.mapFields(
        FxStruct_pick(["path", "assetId", "agentSpaceId"]),
      ),
      query: Schemas_GetAssetFileRequest.mapFields(
        FxStruct_pick(["assetVersion"]),
      ),
    },
    input: Schemas_GetAssetFileRequest,
    output: Schemas_GetAssetFileResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const getAssociationOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "GetAssociation",
    method: "GET",
    path: "/v1/agentspaces/:agentSpaceId/associations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssociationInput.mapFields(
        FxStruct_pick(["agentSpaceId", "associationId"]),
      ),
    },
    input: Schemas_GetAssociationInput,
    output: Schemas_GetAssociationResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const getBacklogTaskOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetBacklogTask",
    method: "GET",
    path: "/backlog/agent-space/:agentSpaceId/tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBacklogTaskRequest.mapFields(
        FxStruct_pick(["agentSpaceId", "taskId"]),
      ),
    },
    input: Schemas_GetBacklogTaskRequest,
    output: Schemas_GetBacklogTaskResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const getOperatorAppOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "GetOperatorApp",
    method: "GET",
    path: "/v2/agentspaces/:agentSpaceId/operator",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOperatorAppInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
    },
    input: Schemas_GetOperatorAppInput,
    output: Schemas_GetOperatorAppResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const getRecommendationOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetRecommendation",
    method: "GET",
    path: "/backlog/agent-space/:agentSpaceId/recommendations/:recommendationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendationRequest.mapFields(
        FxStruct_pick(["agentSpaceId", "recommendationId"]),
      ),
      query: Schemas_GetRecommendationRequest.mapFields(
        FxStruct_pick(["recommendationVersion"]),
      ),
    },
    input: Schemas_GetRecommendationRequest,
    output: Schemas_GetRecommendationResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "GetService",
    method: "GET",
    path: "/v1/services/:serviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceInput.mapFields(FxStruct_pick(["serviceId"])),
    },
    input: Schemas_GetServiceInput,
    output: Schemas_GetServiceResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const getTriggerOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetTrigger",
    method: "GET",
    path: "/trigger/agent-space/:agentSpaceId/triggers/:triggerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTriggerRequest.mapFields(
        FxStruct_pick(["triggerId", "agentSpaceId"]),
      ),
    },
    input: Schemas_GetTriggerRequest,
    output: Schemas_GetTriggerResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listAgentSpacesOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "ListAgentSpaces",
    method: "POST",
    path: "/v1/agentspaces/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAgentSpacesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "includedData"]),
      ),
    },
    input: Schemas_ListAgentSpacesInput,
    output: Schemas_ListAgentSpacesResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const listAssetFilesOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListAssetFiles",
    method: "GET",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/files",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetFilesRequest.mapFields(
        FxStruct_pick(["assetId", "agentSpaceId"]),
      ),
      query: Schemas_ListAssetFilesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assetVersion"]),
      ),
    },
    input: Schemas_ListAssetFilesRequest,
    output: Schemas_ListAssetFilesResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listAssetTypesOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListAssetTypes",
    method: "GET",
    path: "/asset/types",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssetTypesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssetTypesRequest,
    output: Schemas_ListAssetTypesResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listAssetVersionsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListAssetVersions",
    method: "GET",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetVersionsRequest.mapFields(
        FxStruct_pick(["assetId", "agentSpaceId"]),
      ),
      query: Schemas_ListAssetVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAssetVersionsRequest,
    output: Schemas_ListAssetVersionsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listAssetsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListAssets",
    method: "GET",
    path: "/asset/agent-space/:agentSpaceId/assets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetsRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      query: Schemas_ListAssetsRequest.mapFields(
        FxStruct_pick([
          "updatedBefore",
          "updatedAfter",
          "nextToken",
          "maxResults",
          "assetType",
        ]),
      ),
    },
    input: Schemas_ListAssetsRequest,
    output: Schemas_ListAssetsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listAssociationsOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "ListAssociations",
    method: "POST",
    path: "/v1/agentspaces/:agentSpaceId/associations/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssociationsInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      query: Schemas_ListAssociationsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filterServiceTypes"]),
      ),
    },
    input: Schemas_ListAssociationsInput,
    output: Schemas_ListAssociationsResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const listBacklogTasksOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListBacklogTasks",
    method: "POST",
    path: "/backlog/agent-space/:agentSpaceId/tasks/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBacklogTasksRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_ListBacklogTasksRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "limit", "sortField", "order"]),
      ),
    },
    input: Schemas_ListBacklogTasksRequest,
    output: Schemas_ListBacklogTasksResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listChatsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListChats",
    method: "GET",
    path: "/agents/agent-space/:agentSpaceId/chat/list",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChatsRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      query: Schemas_ListChatsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "userId"]),
      ),
    },
    input: Schemas_ListChatsRequest,
    output: Schemas_ListChatsResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listExecutionsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListExecutions",
    method: "POST",
    path: "/journal/agent-space/:agentSpaceId/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListExecutionsRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_ListExecutionsRequest.mapFields(
        FxStruct_pick(["nextToken", "limit", "taskId"]),
      ),
    },
    input: Schemas_ListExecutionsRequest,
    output: Schemas_ListExecutionsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listGoalsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListGoals",
    method: "POST",
    path: "/backlog/agent-space/:agentSpaceId/goals/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGoalsRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_ListGoalsRequest.mapFields(
        FxStruct_pick(["goalType", "nextToken", "limit", "status"]),
      ),
    },
    input: Schemas_ListGoalsRequest,
    output: Schemas_ListGoalsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listJournalRecordsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListJournalRecords",
    method: "POST",
    path: "/journal/agent-space/:agentSpaceId/journalRecords",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJournalRecordsRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_ListJournalRecordsRequest.mapFields(
        FxStruct_pick([
          "executionId",
          "nextToken",
          "recordType",
          "limit",
          "order",
        ]),
      ),
    },
    input: Schemas_ListJournalRecordsRequest,
    output: Schemas_ListJournalRecordsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listPendingMessagesOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListPendingMessages",
    method: "POST",
    path: "/agents/agent-space/:agentSpaceId/pendingMessages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPendingMessagesRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_ListPendingMessagesRequest.mapFields(
        FxStruct_pick(["executionId"]),
      ),
    },
    input: Schemas_ListPendingMessagesRequest,
    output: Schemas_ListPendingMessagesResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listPrivateConnectionsOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "ListPrivateConnections",
    method: "GET",
    path: "/v1/private-connections",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_ListPrivateConnectionsInput,
    output: Schemas_ListPrivateConnectionsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListRecommendations",
    method: "POST",
    path: "/backlog/agent-space/:agentSpaceId/recommendations/list",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick([
          "goalId",
          "nextToken",
          "limit",
          "priority",
          "taskId",
          "status",
        ]),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "ListServices",
    method: "POST",
    path: "/v1/services/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServicesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filterServiceType"]),
      ),
    },
    input: Schemas_ListServicesInput,
    output: Schemas_ListServicesResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "cp.",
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
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const listTriggersOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "ListTriggers",
    method: "GET",
    path: "/trigger/agent-space/:agentSpaceId/triggers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTriggersRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      query: Schemas_ListTriggersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListTriggersRequest,
    output: Schemas_ListTriggersResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const listWebhooksOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "ListWebhooks",
    method: "POST",
    path: "/v1/agentspaces/:agentSpaceId/associations/:associationId/webhooks/list",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWebhooksInput.mapFields(
        FxStruct_pick(["agentSpaceId", "associationId"]),
      ),
    },
    input: Schemas_ListWebhooksInput,
    output: Schemas_ListWebhooksResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const registerServiceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "RegisterService",
    method: "POST",
    path: "/v1/register/:service",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_RegisterServiceInput.mapFields(
        FxStruct_pick(["service"]),
      ),
      payload: Schemas_RegisterServiceInput.mapFields(
        FxStruct_pick([
          "privateConnectionName",
          "targetUrlPrivateConnectionName",
          "kmsKeyArn",
          "name",
          "serviceDetails",
          "exchangeUrlPrivateConnectionName",
          "tags",
        ]),
      ),
    },
    input: Schemas_RegisterServiceInput,
    output: Schemas_RegisterServiceResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const sendMessageOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "SendMessage",
    method: "POST",
    path: "/agents/agent-space/:agentSpaceId/chat/sendMessage",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendMessageRequest.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_SendMessageRequest.mapFields(
        FxStruct_pick([
          "executionId",
          "modelTier",
          "context",
          "assetIds",
          "userId",
          "content",
        ]),
      ),
    },
    input: Schemas_SendMessageRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_SendMessageResponse.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
      ),
    ),
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const updateAgentSpaceOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "UpdateAgentSpace",
    method: "PATCH",
    path: "/v1/agentspaces/:agentSpaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAgentSpaceInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_UpdateAgentSpaceInput.mapFields(
        FxStruct_pick(["preferences", "name", "description", "locale"]),
      ),
    },
    input: Schemas_UpdateAgentSpaceInput,
    output: Schemas_UpdateAgentSpaceResponseContent,
    errors: [
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const updateApprovalActionOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateApprovalAction",
    method: "POST",
    path: "/agents/agent-space/:agentSpaceId/approvals/:approvalId/update-action",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApprovalActionRequest.mapFields(
        FxStruct_pick(["agentSpaceId", "approvalId"]),
      ),
      payload: Schemas_UpdateApprovalActionRequest.mapFields(
        FxStruct_pick([
          "reason",
          "singleUse",
          "finalPattern",
          "action",
          "ttlSeconds",
        ]),
      ),
    },
    input: Schemas_UpdateApprovalActionRequest,
    output: Schemas_UpdateApprovalActionResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
    ],
  }) as const;

const updateAssetOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateAsset",
    method: "PATCH",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssetRequest.mapFields(
        FxStruct_pick(["assetId", "agentSpaceId"]),
      ),
      payload: Schemas_UpdateAssetRequest.mapFields(
        FxStruct_pick(["metadata", "clientToken", "content"]),
      ),
    },
    input: Schemas_UpdateAssetRequest,
    output: Schemas_UpdateAssetResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateAssetFileOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateAssetFile",
    method: "PATCH",
    path: "/asset/agent-space/:agentSpaceId/assets/:assetId/files/{path+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssetFileRequest.mapFields(
        FxStruct_pick(["path", "assetId", "agentSpaceId"]),
      ),
      payload: Schemas_UpdateAssetFileRequest.mapFields(
        FxStruct_pick(["metadata", "clientToken", "content"]),
      ),
    },
    input: Schemas_UpdateAssetFileRequest,
    output: Schemas_UpdateAssetFileResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateAssociationOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "UpdateAssociation",
    method: "PATCH",
    path: "/v1/agentspaces/:agentSpaceId/associations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssociationInput.mapFields(
        FxStruct_pick(["agentSpaceId", "associationId"]),
      ),
      payload: Schemas_UpdateAssociationInput.mapFields(
        FxStruct_pick(["capabilities", "configuration"]),
      ),
    },
    input: Schemas_UpdateAssociationInput,
    output: Schemas_UpdateAssociationResponseContent,
    errors: [
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const updateBacklogTaskOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateBacklogTask",
    method: "PATCH",
    path: "/backlog/agent-space/:agentSpaceId/tasks/:taskId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBacklogTaskRequest.mapFields(
        FxStruct_pick(["agentSpaceId", "taskId"]),
      ),
      payload: Schemas_UpdateBacklogTaskRequest.mapFields(
        FxStruct_pick(["clientToken", "taskStatus"]),
      ),
    },
    input: Schemas_UpdateBacklogTaskRequest,
    output: Schemas_UpdateBacklogTaskResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateGoalOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateGoal",
    method: "PATCH",
    path: "/backlog/agent-space/:agentSpaceId/goals/:goalId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGoalRequest.mapFields(
        FxStruct_pick(["goalId", "agentSpaceId"]),
      ),
      payload: Schemas_UpdateGoalRequest.mapFields(
        FxStruct_pick(["evaluationSchedule", "clientToken"]),
      ),
    },
    input: Schemas_UpdateGoalRequest,
    output: Schemas_UpdateGoalResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateOperatorAppIdpConfigOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "UpdateOperatorAppIdpConfig",
    method: "PATCH",
    path: "/v1/agentspaces/:agentSpaceId/operator/idp",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateOperatorAppIdpConfigInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
      payload: Schemas_UpdateOperatorAppIdpConfigInput.mapFields(
        FxStruct_pick(["idpClientSecret"]),
      ),
    },
    input: Schemas_UpdateOperatorAppIdpConfigInput,
    output: Schemas_UpdateOperatorAppIdpConfigResponseContent,
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const updatePrivateConnectionCertificateOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "UpdatePrivateConnectionCertificate",
    method: "POST",
    path: "/v1/private-connections/:name/certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePrivateConnectionCertificateInput.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_UpdatePrivateConnectionCertificateInput.mapFields(
        FxStruct_pick(["certificate"]),
      ),
    },
    input: Schemas_UpdatePrivateConnectionCertificateInput,
    output: Schemas_UpdatePrivateConnectionCertificateResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

const updateRecommendationOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateRecommendation",
    method: "PATCH",
    path: "/backlog/agent-space/:agentSpaceId/recommendations/:recommendationId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecommendationRequest.mapFields(
        FxStruct_pick(["agentSpaceId", "recommendationId"]),
      ),
      payload: Schemas_UpdateRecommendationRequest.mapFields(
        FxStruct_pick(["clientToken", "additionalContext", "status"]),
      ),
    },
    input: Schemas_UpdateRecommendationRequest,
    output: Schemas_UpdateRecommendationResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateTriggerOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateTrigger",
    method: "PATCH",
    path: "/trigger/agent-space/:agentSpaceId/triggers/:triggerId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTriggerRequest.mapFields(
        FxStruct_pick(["triggerId", "agentSpaceId"]),
      ),
      payload: Schemas_UpdateTriggerRequest.mapFields(
        FxStruct_pick(["clientToken", "status"]),
      ),
    },
    input: Schemas_UpdateTriggerRequest,
    output: Schemas_UpdateTriggerResponseContent,
    errors: [
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorThrottlingException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
    ],
  }) as const;

const validateAwsAssociationsOperation = () =>
  ({
    hostPrefix: "cp.",
    name: "ValidateAwsAssociations",
    method: "POST",
    path: "/v1/agentspaces/:agentSpaceId/associations/validate",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_ValidateAwsAssociationsInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
    },
    input: Schemas_ValidateAwsAssociationsInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      devOpsAgentErrorInternalServerException,
      devOpsAgentErrorResourceNotFoundException,
      devOpsAgentErrorValidationException,
      devOpsAgentErrorAccessDeniedException,
      devOpsAgentErrorConflictException,
      devOpsAgentErrorContentSizeExceededException,
      devOpsAgentErrorInvalidParameterException,
      devOpsAgentErrorServiceQuotaExceededException,
      devOpsAgentErrorThrottlingException,
    ],
  }) as const;

/** Adds a specific service association to an AgentSpace. It overwrites the existing association of the same service. Returns 201 Created on success. */
export const makeAssociateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(associateServiceOperation()),
  );

/** Creates a new AgentSpace with the specified name and description. Duplicate space names are allowed. */
export const makeCreateAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createAgentSpaceOperation()),
  );

/** Creates a new asset in the specified agent space */
export const makeCreateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createAssetOperation()),
  );

/** Creates a file in an asset */
export const makeCreateAssetFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createAssetFileOperation()),
  );

/** Creates a new backlog task in the specified agent space */
export const makeCreateBacklogTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createBacklogTaskOperation()),
  );

/** Creates a new chat execution in the specified agent space */
export const makeCreateChat = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createChatOperation()),
  );

/** Creates a Private Connection to a target resource. */
export const makeCreatePrivateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createPrivateConnectionOperation()),
  );

/** Creates a new Trigger in the specified agent space */
export const makeCreateTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createTriggerOperation()),
  );

/** Deletes an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
export const makeDeleteAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteAgentSpaceOperation()),
  );

/** Deletes an asset and all its files from the specified agent space Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteAssetOperation()),
  );

/** Deletes a file from an asset Success means AWS accepted the request. */
export const makeDeleteAssetFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteAssetFileOperation()),
  );

/** Deletes a Private Connection. The deletion is asynchronous and returns DELETE_IN_PROGRESS status. */
export const makeDeletePrivateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deletePrivateConnectionOperation()),
  );

/** Deletes a Trigger from the specified agent space Success means AWS accepted the request. */
export const makeDeleteTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteTriggerOperation()),
  );

/** Deregister a service Success means AWS accepted the request. */
export const makeDeregisterService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deregisterServiceOperation()),
  );

/** Retrieves details of an existing Private Connection. */
export const makeDescribePrivateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(describePrivateConnectionOperation()),
  );

/** Disable the Operator App for the specified AgentSpace Success means AWS accepted the request. */
export const makeDisableOperatorApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(disableOperatorAppOperation()),
  );

/** Deletes a specific service association from an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
export const makeDisassociateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(disassociateServiceOperation()),
  );

/** Enable the Operator App to access the given AgentSpace */
export const makeEnableOperatorApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(enableOperatorAppOperation()),
  );

/** Retrieves monthly account usage metrics and limits for the AWS account. */
export const makeGetAccountUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAccountUsageOperation()),
  );

/** Retrieves detailed information about a specific AgentSpace. */
export const makeGetAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAgentSpaceOperation()),
  );

/** Gets an asset from the specified agent space */
export const makeGetAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssetOperation()),
  );

/** Gets an asset's content as a zip bundle */
export const makeGetAssetContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssetContentOperation()),
  );

/** Gets a file from an asset */
export const makeGetAssetFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssetFileOperation()),
  );

/** Retrieves given associations configured for a specific AgentSpace. */
export const makeGetAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssociationOperation()),
  );

/** Gets a backlog task for the specified agent space and task id */
export const makeGetBacklogTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getBacklogTaskOperation()),
  );

/** Get the full auth configuration of operator including any enabled auth flow */
export const makeGetOperatorApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getOperatorAppOperation()),
  );

/** Retrieves a specific recommendation by its ID */
export const makeGetRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getRecommendationOperation()),
  );

/** Retrieves given service by it's unique identifier */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getServiceOperation()),
  );

/** Gets a Trigger from the specified agent space */
export const makeGetTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getTriggerOperation()),
  );

/** Lists all AgentSpaces with optional pagination. This call returns one page. Use listAgentSpacesPages to read subsequent pages. */
export const makeListAgentSpaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAgentSpacesOperation()),
  );

/** Lists files in an asset This call returns one page. Use listAssetFilesPages to read subsequent pages. */
export const makeListAssetFiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetFilesOperation()),
  );

/** Lists the supported asset types This call returns one page. Use listAssetTypesPages to read subsequent pages. */
export const makeListAssetTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetTypesOperation()),
  );

/** Lists versions of an asset in the specified agent space This call returns one page. Use listAssetVersionsPages to read subsequent pages. */
export const makeListAssetVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetVersionsOperation()),
  );

/** Lists assets in the specified agent space This call returns one page. Use listAssetsPages to read subsequent pages. */
export const makeListAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetsOperation()),
  );

/** List all associations for given AgentSpace This call returns one page. Use listAssociationsPages to read subsequent pages. */
export const makeListAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssociationsOperation()),
  );

/** Lists backlog tasks in the specified agent space with optional filtering and sorting This call returns one page. Use listBacklogTasksPages to read subsequent pages. */
export const makeListBacklogTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listBacklogTasksOperation()),
  );

/** Retrieves a paginated list of the user's recent chat executions */
export const makeListChats = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listChatsOperation()),
  );

/** List executions This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listExecutionsOperation()),
  );

/** Lists goals in the specified agent space with optional filtering This call returns one page. Use listGoalsPages to read subsequent pages. */
export const makeListGoals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listGoalsOperation()),
  );

/** List journal records for a specific execution This call returns one page. Use listJournalRecordsPages to read subsequent pages. */
export const makeListJournalRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listJournalRecordsOperation()),
  );

/** List pending messages for a specific execution. */
export const makeListPendingMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listPendingMessagesOperation()),
  );

/** Lists all Private Connections in the caller's account. */
export const makeListPrivateConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listPrivateConnectionsOperation()),
  );

/** Lists recommendations for the specified agent space */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listRecommendationsOperation()),
  );

/** List a list of registered service on the account level. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listServicesOperation()),
  );

/** Lists tags for the specified AWS DevOps Agent resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listTagsForResourceOperation()),
  );

/** Lists Triggers in the specified agent space This call returns one page. Use listTriggersPages to read subsequent pages. */
export const makeListTriggers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listTriggersOperation()),
  );

/** List all webhooks for given Association */
export const makeListWebhooks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listWebhooksOperation()),
  );

/** This operation registers the specified service */
export const makeRegisterService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(registerServiceOperation()),
  );

/** Sends a chat message and streams the response for the specified agent space execution The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeSendMessage = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(devOpsAgentService)(
        sendMessageOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageContentBlockDeltaEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockStart"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageContentBlockStartEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockStop"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageContentBlockStopEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("heartbeat"),
            payload: awsJsonEventPayload(Schemas_SendMessageHeartbeatEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("responseCompleted"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageResponseCompletedEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("responseCreated"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageResponseCreatedEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("responseFailed"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageResponseFailedEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("responseInProgress"),
            payload: awsJsonEventPayload(
              Schemas_SendMessageResponseInProgressEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("summary"),
            payload: awsJsonEventPayload(Schemas_SendMessageSummaryEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { events: response.body }),
      ),
    ),
  );

/** Adds or overwrites tags for the specified AWS DevOps Agent resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(tagResourceOperation()),
  );

/** Removes tags from the specified AWS DevOps Agent resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(untagResourceOperation()),
  );

/** Updates the information of an existing AgentSpace. */
export const makeUpdateAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAgentSpaceOperation()),
  );

/** Updates an approval request with the terminal decision (APPROVED or REJECTED). A single operation handles both verbs via the action enum. */
export const makeUpdateApprovalAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateApprovalActionOperation()),
  );

/** Updates an asset in the specified agent space */
export const makeUpdateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAssetOperation()),
  );

/** Updates a file in an asset */
export const makeUpdateAssetFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAssetFileOperation()),
  );

/** Partially updates the configuration of an existing service association for an AgentSpace. Present fields are fully replaced; absent fields are left unchanged. Returns 200 OK on success. */
export const makeUpdateAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAssociationOperation()),
  );

/** Update an existing backlog task. */
export const makeUpdateBacklogTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateBacklogTaskOperation()),
  );

/** Update an existing goal */
export const makeUpdateGoal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateGoalOperation()),
  );

/** Update the external Identity Provider configuration for the Operator App */
export const makeUpdateOperatorAppIdpConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(
      updateOperatorAppIdpConfigOperation(),
    ),
  );

/** Updates the certificate associated with a Private Connection. */
export const makeUpdatePrivateConnectionCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(
      updatePrivateConnectionCertificateOperation(),
    ),
  );

/** Updates an existing recommendation with new content, status, or metadata */
export const makeUpdateRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateRecommendationOperation()),
  );

/** Updates the status of an existing Trigger */
export const makeUpdateTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateTriggerOperation()),
  );

/** Validates an aws association and set status and returns a 204 No Content response on success. Success means AWS accepted the request. */
export const makeValidateAwsAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(validateAwsAssociationsOperation()),
  );

/** The makeDevOpsAgentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDevOpsAgentClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(devOpsAgentService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(devOpsAgentService);
    const bindOperationPages = aws.bindOperationPages(devOpsAgentService);
    const listAgentSpacesOperationDefinition = listAgentSpacesOperation();
    const listAssetFilesOperationDefinition = listAssetFilesOperation();
    const listAssetTypesOperationDefinition = listAssetTypesOperation();
    const listAssetVersionsOperationDefinition = listAssetVersionsOperation();
    const listAssetsOperationDefinition = listAssetsOperation();
    const listAssociationsOperationDefinition = listAssociationsOperation();
    const listBacklogTasksOperationDefinition = listBacklogTasksOperation();
    const listExecutionsOperationDefinition = listExecutionsOperation();
    const listGoalsOperationDefinition = listGoalsOperation();
    const listJournalRecordsOperationDefinition = listJournalRecordsOperation();
    const listServicesOperationDefinition = listServicesOperation();
    const listTriggersOperationDefinition = listTriggersOperation();
    return {
      /** Adds a specific service association to an AgentSpace. It overwrites the existing association of the same service. Returns 201 Created on success. */
      associateService: bindOperation(associateServiceOperation()),
      /** Creates a new AgentSpace with the specified name and description. Duplicate space names are allowed. */
      createAgentSpace: bindOperation(createAgentSpaceOperation()),
      /** Creates a new asset in the specified agent space */
      createAsset: bindOperation(createAssetOperation()),
      /** Creates a file in an asset */
      createAssetFile: bindOperation(createAssetFileOperation()),
      /** Creates a new backlog task in the specified agent space */
      createBacklogTask: bindOperation(createBacklogTaskOperation()),
      /** Creates a new chat execution in the specified agent space */
      createChat: bindOperation(createChatOperation()),
      /** Creates a Private Connection to a target resource. */
      createPrivateConnection: bindOperation(
        createPrivateConnectionOperation(),
      ),
      /** Creates a new Trigger in the specified agent space */
      createTrigger: bindOperation(createTriggerOperation()),
      /** Deletes an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
      deleteAgentSpace: bindOperation(deleteAgentSpaceOperation()),
      /** Deletes an asset and all its files from the specified agent space Success means AWS accepted the request. */
      deleteAsset: bindOperation(deleteAssetOperation()),
      /** Deletes a file from an asset Success means AWS accepted the request. */
      deleteAssetFile: bindOperation(deleteAssetFileOperation()),
      /** Deletes a Private Connection. The deletion is asynchronous and returns DELETE_IN_PROGRESS status. */
      deletePrivateConnection: bindOperation(
        deletePrivateConnectionOperation(),
      ),
      /** Deletes a Trigger from the specified agent space Success means AWS accepted the request. */
      deleteTrigger: bindOperation(deleteTriggerOperation()),
      /** Deregister a service Success means AWS accepted the request. */
      deregisterService: bindOperation(deregisterServiceOperation()),
      /** Retrieves details of an existing Private Connection. */
      describePrivateConnection: bindOperation(
        describePrivateConnectionOperation(),
      ),
      /** Disable the Operator App for the specified AgentSpace Success means AWS accepted the request. */
      disableOperatorApp: bindOperation(disableOperatorAppOperation()),
      /** Deletes a specific service association from an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
      disassociateService: bindOperation(disassociateServiceOperation()),
      /** Enable the Operator App to access the given AgentSpace */
      enableOperatorApp: bindOperation(enableOperatorAppOperation()),
      /** Retrieves monthly account usage metrics and limits for the AWS account. */
      getAccountUsage: bindOperation(getAccountUsageOperation()),
      /** Retrieves detailed information about a specific AgentSpace. */
      getAgentSpace: bindOperation(getAgentSpaceOperation()),
      /** Gets an asset from the specified agent space */
      getAsset: bindOperation(getAssetOperation()),
      /** Gets an asset's content as a zip bundle */
      getAssetContent: bindOperation(getAssetContentOperation()),
      /** Gets a file from an asset */
      getAssetFile: bindOperation(getAssetFileOperation()),
      /** Retrieves given associations configured for a specific AgentSpace. */
      getAssociation: bindOperation(getAssociationOperation()),
      /** Gets a backlog task for the specified agent space and task id */
      getBacklogTask: bindOperation(getBacklogTaskOperation()),
      /** Get the full auth configuration of operator including any enabled auth flow */
      getOperatorApp: bindOperation(getOperatorAppOperation()),
      /** Retrieves a specific recommendation by its ID */
      getRecommendation: bindOperation(getRecommendationOperation()),
      /** Retrieves given service by it's unique identifier */
      getService: bindOperation(getServiceOperation()),
      /** Gets a Trigger from the specified agent space */
      getTrigger: bindOperation(getTriggerOperation()),
      /** Lists all AgentSpaces with optional pagination. This call returns one page. Use listAgentSpacesPages to read subsequent pages. */
      listAgentSpaces: bindOperation(listAgentSpacesOperationDefinition),
      /** Lists files in an asset This call returns one page. Use listAssetFilesPages to read subsequent pages. */
      listAssetFiles: bindOperation(listAssetFilesOperationDefinition),
      /** Lists the supported asset types This call returns one page. Use listAssetTypesPages to read subsequent pages. */
      listAssetTypes: bindOperation(listAssetTypesOperationDefinition),
      /** Lists versions of an asset in the specified agent space This call returns one page. Use listAssetVersionsPages to read subsequent pages. */
      listAssetVersions: bindOperation(listAssetVersionsOperationDefinition),
      /** Lists assets in the specified agent space This call returns one page. Use listAssetsPages to read subsequent pages. */
      listAssets: bindOperation(listAssetsOperationDefinition),
      /** List all associations for given AgentSpace This call returns one page. Use listAssociationsPages to read subsequent pages. */
      listAssociations: bindOperation(listAssociationsOperationDefinition),
      /** Lists backlog tasks in the specified agent space with optional filtering and sorting This call returns one page. Use listBacklogTasksPages to read subsequent pages. */
      listBacklogTasks: bindOperation(listBacklogTasksOperationDefinition),
      /** Retrieves a paginated list of the user's recent chat executions */
      listChats: bindOperation(listChatsOperation()),
      /** List executions This call returns one page. Use listExecutionsPages to read subsequent pages. */
      listExecutions: bindOperation(listExecutionsOperationDefinition),
      /** Lists goals in the specified agent space with optional filtering This call returns one page. Use listGoalsPages to read subsequent pages. */
      listGoals: bindOperation(listGoalsOperationDefinition),
      /** List journal records for a specific execution This call returns one page. Use listJournalRecordsPages to read subsequent pages. */
      listJournalRecords: bindOperation(listJournalRecordsOperationDefinition),
      /** List pending messages for a specific execution. */
      listPendingMessages: bindOperation(listPendingMessagesOperation()),
      /** Lists all Private Connections in the caller's account. */
      listPrivateConnections: bindOperation(listPrivateConnectionsOperation()),
      /** Lists recommendations for the specified agent space */
      listRecommendations: bindOperation(listRecommendationsOperation()),
      /** List a list of registered service on the account level. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Lists tags for the specified AWS DevOps Agent resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists Triggers in the specified agent space This call returns one page. Use listTriggersPages to read subsequent pages. */
      listTriggers: bindOperation(listTriggersOperationDefinition),
      /** List all webhooks for given Association */
      listWebhooks: bindOperation(listWebhooksOperation()),
      /** This operation registers the specified service */
      registerService: bindOperation(registerServiceOperation()),
      /** Sends a chat message and streams the response for the specified agent space execution The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      sendMessage: FxFunction_flow(
        bindEventStreamResponseOperation(
          sendMessageOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockDelta"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageContentBlockDeltaEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockStart"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageContentBlockStartEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockStop"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageContentBlockStopEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("heartbeat"),
              payload: awsJsonEventPayload(Schemas_SendMessageHeartbeatEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("responseCompleted"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageResponseCompletedEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("responseCreated"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageResponseCreatedEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("responseFailed"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageResponseFailedEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("responseInProgress"),
              payload: awsJsonEventPayload(
                Schemas_SendMessageResponseInProgressEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("summary"),
              payload: awsJsonEventPayload(Schemas_SendMessageSummaryEvent),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { events: response.body }),
        ),
      ),
      /** Adds or overwrites tags for the specified AWS DevOps Agent resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified AWS DevOps Agent resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the information of an existing AgentSpace. */
      updateAgentSpace: bindOperation(updateAgentSpaceOperation()),
      /** Updates an approval request with the terminal decision (APPROVED or REJECTED). A single operation handles both verbs via the action enum. */
      updateApprovalAction: bindOperation(updateApprovalActionOperation()),
      /** Updates an asset in the specified agent space */
      updateAsset: bindOperation(updateAssetOperation()),
      /** Updates a file in an asset */
      updateAssetFile: bindOperation(updateAssetFileOperation()),
      /** Partially updates the configuration of an existing service association for an AgentSpace. Present fields are fully replaced; absent fields are left unchanged. Returns 200 OK on success. */
      updateAssociation: bindOperation(updateAssociationOperation()),
      /** Update an existing backlog task. */
      updateBacklogTask: bindOperation(updateBacklogTaskOperation()),
      /** Update an existing goal */
      updateGoal: bindOperation(updateGoalOperation()),
      /** Update the external Identity Provider configuration for the Operator App */
      updateOperatorAppIdpConfig: bindOperation(
        updateOperatorAppIdpConfigOperation(),
      ),
      /** Updates the certificate associated with a Private Connection. */
      updatePrivateConnectionCertificate: bindOperation(
        updatePrivateConnectionCertificateOperation(),
      ),
      /** Updates an existing recommendation with new content, status, or metadata */
      updateRecommendation: bindOperation(updateRecommendationOperation()),
      /** Updates the status of an existing Trigger */
      updateTrigger: bindOperation(updateTriggerOperation()),
      /** Validates an aws association and set status and returns a 204 No Content response on success. Success means AWS accepted the request. */
      validateAwsAssociations: bindOperation(
        validateAwsAssociationsOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentSpacesPages: bindOperationPages(
        listAgentSpacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetFilesPages: bindOperationPages(
        listAssetFilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetTypesPages: bindOperationPages(
        listAssetTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetVersionsPages: bindOperationPages(
        listAssetVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetsPages: bindOperationPages(listAssetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociationsPages: bindOperationPages(
        listAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBacklogTasksPages: bindOperationPages(
        listBacklogTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutionsPages: bindOperationPages(
        listExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGoalsPages: bindOperationPages(listGoalsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJournalRecordsPages: bindOperationPages(
        listJournalRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTriggersPages: bindOperationPages(listTriggersOperationDefinition),
    };
  },
);
