import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  Empty,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys,
  Literal,
  Struct,
  toCodecStringTree,
  toTaggedUnion,
  Union,
} from "effect/Schema";
import { assign, pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateServiceInput,
  AssociateServiceResponseContent,
  ConflictException,
  ContentSizeExceededException,
  CreateAgentSpaceInput,
  CreateAgentSpaceResponseContent,
  CreateAssetFileRequest,
  CreateAssetFileResponseContent,
  CreateAssetRequest,
  CreateAssetResponseContent,
  CreateBacklogTaskRequest,
  CreateBacklogTaskResponseContent,
  CreateChatRequest,
  CreateChatResponseContent,
  CreatePrivateConnectionInput,
  CreatePrivateConnectionResponseContent,
  CreateTriggerRequest,
  CreateTriggerResponseContent,
  DeleteAgentSpaceInput,
  DeleteAssetFileRequest,
  DeleteAssetRequest,
  DeletePrivateConnectionInput,
  DeletePrivateConnectionResponseContent,
  DeleteTriggerRequest,
  DeregisterServiceInput,
  DescribePrivateConnectionInput,
  DescribePrivateConnectionResponseContent,
  DisableOperatorAppInput,
  DisassociateServiceInput,
  EnableOperatorAppInput,
  EnableOperatorAppResponseContent,
  GetAccountUsageInput,
  GetAccountUsageResponseContent,
  GetAgentSpaceInput,
  GetAgentSpaceResponseContent,
  GetAssetContentRequest,
  GetAssetContentResponseContent,
  GetAssetFileRequest,
  GetAssetFileResponseContent,
  GetAssetRequest,
  GetAssetResponseContent,
  GetAssociationInput,
  GetAssociationResponseContent,
  GetBacklogTaskRequest,
  GetBacklogTaskResponseContent,
  GetChatRequest,
  GetChatResponseContent,
  GetOperatorAppInput,
  GetOperatorAppResponseContent,
  GetRecommendationRequest,
  GetRecommendationResponseContent,
  GetServiceInput,
  GetServiceResponseContent,
  GetTriggerRequest,
  GetTriggerResponseContent,
  IdentityCenterServiceException,
  InternalServerException,
  InvalidParameterException,
  ListAgentSpacesInput,
  ListAgentSpacesResponseContent,
  ListAssetFilesRequest,
  ListAssetFilesResponseContent,
  ListAssetsRequest,
  ListAssetsResponseContent,
  ListAssetTypesRequest,
  ListAssetTypesResponseContent,
  ListAssetVersionsRequest,
  ListAssetVersionsResponseContent,
  ListAssociationsInput,
  ListAssociationsResponseContent,
  ListBacklogTasksRequest,
  ListBacklogTasksResponseContent,
  ListChatsRequest,
  ListChatsResponseContent,
  ListExecutionsRequest,
  ListExecutionsResponseContent,
  ListGoalsRequest,
  ListGoalsResponseContent,
  ListJournalRecordsRequest,
  ListJournalRecordsResponseContent,
  ListPendingMessagesRequest,
  ListPendingMessagesResponseContent,
  ListPrivateConnectionsInput,
  ListPrivateConnectionsResponseContent,
  ListRecommendationsRequest,
  ListRecommendationsResponseContent,
  ListServicesInput,
  ListServicesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTriggersRequest,
  ListTriggersResponseContent,
  ListWebhooksInput,
  ListWebhooksResponseContent,
  RegisterServiceInput,
  RegisterServiceResponseContent,
  ResourceNotFoundException,
  SendMessageContentBlockDeltaEvent,
  SendMessageContentBlockStartEvent,
  SendMessageContentBlockStopEvent,
  SendMessageHeartbeatEvent,
  SendMessageRequest,
  SendMessageResponse,
  SendMessageResponseCompletedEvent,
  SendMessageResponseCreatedEvent,
  SendMessageResponseFailedEvent,
  SendMessageResponseInProgressEvent,
  SendMessageSummaryEvent,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAgentSpaceInput,
  UpdateAgentSpaceResponseContent,
  UpdateApprovalActionRequest,
  UpdateApprovalActionResponseContent,
  UpdateAssetFileRequest,
  UpdateAssetFileResponseContent,
  UpdateAssetRequest,
  UpdateAssetResponseContent,
  UpdateAssociationInput,
  UpdateAssociationResponseContent,
  UpdateBacklogTaskRequest,
  UpdateBacklogTaskResponseContent,
  UpdateChatRequest,
  UpdateChatResponseContent,
  UpdateGoalRequest,
  UpdateGoalResponseContent,
  UpdateOperatorAppIdpConfigInput,
  UpdateOperatorAppIdpConfigResponseContent,
  UpdatePrivateConnectionCertificateInput,
  UpdatePrivateConnectionCertificateResponseContent,
  UpdateRecommendationRequest,
  UpdateRecommendationResponseContent,
  UpdateTriggerRequest,
  UpdateTriggerResponseContent,
  ValidateAwsAssociationsInput,
  ValidationException,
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
  schema: ConflictException,
};

const devOpsAgentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const devOpsAgentErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const devOpsAgentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const devOpsAgentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const devOpsAgentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const devOpsAgentErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const devOpsAgentErrorContentSizeExceededException = {
  name: "ContentSizeExceededException",
  retryable: null,
  schema: ContentSizeExceededException,
};

const devOpsAgentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const devOpsAgentErrorIdentityCenterServiceException = {
  name: "IdentityCenterServiceException",
  retryable: null,
  schema: IdentityCenterServiceException,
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
      params: AssociateServiceInput.mapFields(pick(["agentSpaceId"])),
      payload: AssociateServiceInput.mapFields(
        pick([
          "notificationPolicy",
          "capabilities",
          "configuration",
          "serviceId",
        ]),
      ),
    },
    input: AssociateServiceInput,
    output: AssociateServiceResponseContent,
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
      payload: CreateAgentSpaceInput.mapFields(
        pick([
          "preferences",
          "kmsKeyArn",
          "clientToken",
          "name",
          "description",
          "locale",
          "awsSourceMode",
          "tags",
        ]),
      ),
    },
    input: CreateAgentSpaceInput,
    output: CreateAgentSpaceResponseContent,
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
      params: CreateAssetRequest.mapFields(pick(["agentSpaceId"])),
      payload: CreateAssetRequest.mapFields(
        pick(["metadata", "clientToken", "content", "assetType"]),
      ),
    },
    input: CreateAssetRequest,
    output: CreateAssetResponseContent,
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
      params: CreateAssetFileRequest.mapFields(
        pick(["path", "assetId", "agentSpaceId"]),
      ),
      payload: CreateAssetFileRequest.mapFields(
        pick(["metadata", "clientToken", "content"]),
      ),
    },
    input: CreateAssetFileRequest,
    output: CreateAssetFileResponseContent,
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
      params: CreateBacklogTaskRequest.mapFields(pick(["agentSpaceId"])),
      payload: CreateBacklogTaskRequest.mapFields(
        pick([
          "reference",
          "taskType",
          "clientToken",
          "description",
          "title",
          "priority",
        ]),
      ),
    },
    input: CreateBacklogTaskRequest,
    output: CreateBacklogTaskResponseContent,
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
      params: CreateChatRequest.mapFields(pick(["agentSpaceId"])),
      query: CreateChatRequest.mapFields(pick(["userType", "userId"])),
    },
    input: CreateChatRequest,
    output: CreateChatResponseContent,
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
      payload: CreatePrivateConnectionInput.mapFields(
        pick(["mode", "name", "tags"]),
      ),
    },
    input: CreatePrivateConnectionInput,
    output: CreatePrivateConnectionResponseContent,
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
      params: CreateTriggerRequest.mapFields(pick(["agentSpaceId"])),
      payload: CreateTriggerRequest.mapFields(
        pick(["condition", "clientToken", "action", "type", "status"]),
      ),
    },
    input: CreateTriggerRequest,
    output: CreateTriggerResponseContent,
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
      params: DeleteAgentSpaceInput.mapFields(pick(["agentSpaceId"])),
    },
    input: DeleteAgentSpaceInput,
    output: Empty(204),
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
      params: DeleteAssetRequest.mapFields(pick(["assetId", "agentSpaceId"])),
    },
    input: DeleteAssetRequest,
    output: Empty(200),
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
      params: DeleteAssetFileRequest.mapFields(
        pick(["path", "assetId", "agentSpaceId"]),
      ),
    },
    input: DeleteAssetFileRequest,
    output: Empty(200),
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
      params: DeletePrivateConnectionInput.mapFields(pick(["name"])),
    },
    input: DeletePrivateConnectionInput,
    output: DeletePrivateConnectionResponseContent,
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
      params: DeleteTriggerRequest.mapFields(
        pick(["triggerId", "agentSpaceId"]),
      ),
    },
    input: DeleteTriggerRequest,
    output: Empty(200),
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
      params: DeregisterServiceInput.mapFields(pick(["serviceId"])),
    },
    input: DeregisterServiceInput,
    output: Empty(200),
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
      params: DescribePrivateConnectionInput.mapFields(pick(["name"])),
    },
    input: DescribePrivateConnectionInput,
    output: DescribePrivateConnectionResponseContent,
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
      params: DisableOperatorAppInput.mapFields(pick(["agentSpaceId"])),
      headers: DisableOperatorAppInput.mapFields(pick(["authFlow"])).pipe(
        encodeKeys({
          authFlow: "x-amzn-app-auth-flow",
        }),
      ),
    },
    input: DisableOperatorAppInput,
    output: Empty(200),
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
      params: DisassociateServiceInput.mapFields(
        pick(["agentSpaceId", "associationId"]),
      ),
    },
    input: DisassociateServiceInput,
    output: Empty(204),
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
      params: EnableOperatorAppInput.mapFields(pick(["agentSpaceId"])),
      payload: EnableOperatorAppInput.mapFields(
        pick([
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
    input: EnableOperatorAppInput,
    output: EnableOperatorAppResponseContent,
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
    input: GetAccountUsageInput,
    output: GetAccountUsageResponseContent,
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
      params: GetAgentSpaceInput.mapFields(pick(["agentSpaceId"])),
      query: GetAgentSpaceInput.mapFields(pick(["includedData"])),
    },
    input: GetAgentSpaceInput,
    output: GetAgentSpaceResponseContent,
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
      params: GetAssetRequest.mapFields(pick(["assetId", "agentSpaceId"])),
      query: GetAssetRequest.mapFields(pick(["assetVersion"])),
    },
    input: GetAssetRequest,
    output: GetAssetResponseContent,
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
      params: GetAssetContentRequest.mapFields(
        pick(["assetId", "agentSpaceId"]),
      ),
      query: GetAssetContentRequest.mapFields(pick(["assetVersion"])),
    },
    input: GetAssetContentRequest,
    output: GetAssetContentResponseContent,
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
      params: GetAssetFileRequest.mapFields(
        pick(["path", "assetId", "agentSpaceId"]),
      ),
      query: GetAssetFileRequest.mapFields(pick(["assetVersion"])),
    },
    input: GetAssetFileRequest,
    output: GetAssetFileResponseContent,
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
      params: GetAssociationInput.mapFields(
        pick(["agentSpaceId", "associationId"]),
      ),
    },
    input: GetAssociationInput,
    output: GetAssociationResponseContent,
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
      params: GetBacklogTaskRequest.mapFields(pick(["agentSpaceId", "taskId"])),
    },
    input: GetBacklogTaskRequest,
    output: GetBacklogTaskResponseContent,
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

const getChatOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "GetChat",
    method: "GET",
    path: "/agents/agent-space/:agentSpaceId/chat/get/:executionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetChatRequest.mapFields(pick(["executionId", "agentSpaceId"])),
    },
    input: GetChatRequest,
    output: GetChatResponseContent,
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
      params: GetOperatorAppInput.mapFields(pick(["agentSpaceId"])),
    },
    input: GetOperatorAppInput,
    output: GetOperatorAppResponseContent,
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
      params: GetRecommendationRequest.mapFields(
        pick(["agentSpaceId", "recommendationId"]),
      ),
      query: GetRecommendationRequest.mapFields(
        pick(["recommendationVersion"]),
      ),
    },
    input: GetRecommendationRequest,
    output: GetRecommendationResponseContent,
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
      params: GetServiceInput.mapFields(pick(["serviceId"])),
    },
    input: GetServiceInput,
    output: GetServiceResponseContent,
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
      params: GetTriggerRequest.mapFields(pick(["triggerId", "agentSpaceId"])),
    },
    input: GetTriggerRequest,
    output: GetTriggerResponseContent,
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
      query: ListAgentSpacesInput.mapFields(
        pick(["maxResults", "nextToken", "includedData"]),
      ),
    },
    input: ListAgentSpacesInput,
    output: ListAgentSpacesResponseContent,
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
      params: ListAssetFilesRequest.mapFields(
        pick(["assetId", "agentSpaceId"]),
      ),
      query: ListAssetFilesRequest.mapFields(
        pick(["nextToken", "maxResults", "assetVersion"]),
      ),
    },
    input: ListAssetFilesRequest,
    output: ListAssetFilesResponseContent,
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
      query: ListAssetTypesRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListAssetTypesRequest,
    output: ListAssetTypesResponseContent,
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
      params: ListAssetVersionsRequest.mapFields(
        pick(["assetId", "agentSpaceId"]),
      ),
      query: ListAssetVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAssetVersionsRequest,
    output: ListAssetVersionsResponseContent,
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
      params: ListAssetsRequest.mapFields(pick(["agentSpaceId"])),
      query: ListAssetsRequest.mapFields(
        pick([
          "updatedBefore",
          "updatedAfter",
          "nextToken",
          "maxResults",
          "assetType",
        ]),
      ),
    },
    input: ListAssetsRequest,
    output: ListAssetsResponseContent,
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
      params: ListAssociationsInput.mapFields(pick(["agentSpaceId"])),
      query: ListAssociationsInput.mapFields(
        pick(["maxResults", "nextToken", "filterServiceTypes"]),
      ),
    },
    input: ListAssociationsInput,
    output: ListAssociationsResponseContent,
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
      params: ListBacklogTasksRequest.mapFields(pick(["agentSpaceId"])),
      payload: ListBacklogTasksRequest.mapFields(
        pick(["filter", "nextToken", "limit", "sortField", "order"]),
      ),
    },
    input: ListBacklogTasksRequest,
    output: ListBacklogTasksResponseContent,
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
      params: ListChatsRequest.mapFields(pick(["agentSpaceId"])),
      query: ListChatsRequest.mapFields(
        pick(["maxResults", "nextToken", "archiveStatus", "userId"]),
      ),
    },
    input: ListChatsRequest,
    output: ListChatsResponseContent,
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
      params: ListExecutionsRequest.mapFields(pick(["agentSpaceId"])),
      payload: ListExecutionsRequest.mapFields(
        pick(["nextToken", "limit", "taskId"]),
      ),
    },
    input: ListExecutionsRequest,
    output: ListExecutionsResponseContent,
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
      params: ListGoalsRequest.mapFields(pick(["agentSpaceId"])),
      payload: ListGoalsRequest.mapFields(
        pick(["goalType", "nextToken", "limit", "status"]),
      ),
    },
    input: ListGoalsRequest,
    output: ListGoalsResponseContent,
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
      params: ListJournalRecordsRequest.mapFields(pick(["agentSpaceId"])),
      payload: ListJournalRecordsRequest.mapFields(
        pick(["executionId", "nextToken", "recordType", "limit", "order"]),
      ),
    },
    input: ListJournalRecordsRequest,
    output: ListJournalRecordsResponseContent,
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
      params: ListPendingMessagesRequest.mapFields(pick(["agentSpaceId"])),
      payload: ListPendingMessagesRequest.mapFields(pick(["executionId"])),
    },
    input: ListPendingMessagesRequest,
    output: ListPendingMessagesResponseContent,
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
    input: ListPrivateConnectionsInput,
    output: ListPrivateConnectionsResponseContent,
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
      params: ListRecommendationsRequest.mapFields(pick(["agentSpaceId"])),
      payload: ListRecommendationsRequest.mapFields(
        pick(["goalId", "nextToken", "limit", "priority", "taskId", "status"]),
      ),
    },
    input: ListRecommendationsRequest,
    output: ListRecommendationsResponseContent,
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
      query: ListServicesInput.mapFields(
        pick(["maxResults", "nextToken", "filterServiceType"]),
      ),
    },
    input: ListServicesInput,
    output: ListServicesResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTriggersRequest.mapFields(pick(["agentSpaceId"])),
      query: ListTriggersRequest.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListTriggersRequest,
    output: ListTriggersResponseContent,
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
      params: ListWebhooksInput.mapFields(
        pick(["agentSpaceId", "associationId"]),
      ),
    },
    input: ListWebhooksInput,
    output: ListWebhooksResponseContent,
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
      params: RegisterServiceInput.mapFields(pick(["service"])),
      payload: RegisterServiceInput.mapFields(
        pick([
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
    input: RegisterServiceInput,
    output: RegisterServiceResponseContent,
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
      params: SendMessageRequest.mapFields(pick(["agentSpaceId"])),
      payload: SendMessageRequest.mapFields(
        pick([
          "executionId",
          "modelTier",
          "context",
          "assetIds",
          "userId",
          "content",
        ]),
      ),
    },
    input: SendMessageRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        SendMessageResponse.mapFields(pick([])).pipe(encodeKeys({})),
      ),
    ),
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateAgentSpaceInput.mapFields(pick(["agentSpaceId"])),
      payload: UpdateAgentSpaceInput.mapFields(
        pick(["preferences", "name", "description", "locale", "awsSourceMode"]),
      ),
    },
    input: UpdateAgentSpaceInput,
    output: UpdateAgentSpaceResponseContent,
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
      params: UpdateApprovalActionRequest.mapFields(
        pick(["agentSpaceId", "approvalId"]),
      ),
      payload: UpdateApprovalActionRequest.mapFields(
        pick(["reason", "singleUse", "finalPattern", "action", "ttlSeconds"]),
      ),
    },
    input: UpdateApprovalActionRequest,
    output: UpdateApprovalActionResponseContent,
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
      params: UpdateAssetRequest.mapFields(pick(["assetId", "agentSpaceId"])),
      payload: UpdateAssetRequest.mapFields(
        pick(["metadata", "clientToken", "content"]),
      ),
    },
    input: UpdateAssetRequest,
    output: UpdateAssetResponseContent,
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
      params: UpdateAssetFileRequest.mapFields(
        pick(["path", "assetId", "agentSpaceId"]),
      ),
      payload: UpdateAssetFileRequest.mapFields(
        pick(["metadata", "clientToken", "content"]),
      ),
    },
    input: UpdateAssetFileRequest,
    output: UpdateAssetFileResponseContent,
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
      params: UpdateAssociationInput.mapFields(
        pick(["agentSpaceId", "associationId"]),
      ),
      payload: UpdateAssociationInput.mapFields(
        pick(["notificationPolicy", "capabilities", "configuration"]),
      ),
    },
    input: UpdateAssociationInput,
    output: UpdateAssociationResponseContent,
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
      params: UpdateBacklogTaskRequest.mapFields(
        pick(["agentSpaceId", "taskId"]),
      ),
      payload: UpdateBacklogTaskRequest.mapFields(
        pick(["clientToken", "taskStatus"]),
      ),
    },
    input: UpdateBacklogTaskRequest,
    output: UpdateBacklogTaskResponseContent,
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

const updateChatOperation = () =>
  ({
    hostPrefix: "dp.",
    name: "UpdateChat",
    method: "PATCH",
    path: "/agents/agent-space/:agentSpaceId/chat/:executionId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateChatRequest.mapFields(
        pick(["executionId", "agentSpaceId"]),
      ),
      payload: UpdateChatRequest.mapFields(
        pick(["summary", "clientToken", "archiveStatus"]),
      ),
    },
    input: UpdateChatRequest,
    output: UpdateChatResponseContent,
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
      params: UpdateGoalRequest.mapFields(pick(["goalId", "agentSpaceId"])),
      payload: UpdateGoalRequest.mapFields(
        pick(["evaluationSchedule", "clientToken"]),
      ),
    },
    input: UpdateGoalRequest,
    output: UpdateGoalResponseContent,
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
      params: UpdateOperatorAppIdpConfigInput.mapFields(pick(["agentSpaceId"])),
      payload: UpdateOperatorAppIdpConfigInput.mapFields(
        pick(["idpClientSecret"]),
      ),
    },
    input: UpdateOperatorAppIdpConfigInput,
    output: UpdateOperatorAppIdpConfigResponseContent,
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
      params: UpdatePrivateConnectionCertificateInput.mapFields(pick(["name"])),
      payload: UpdatePrivateConnectionCertificateInput.mapFields(
        pick(["certificate"]),
      ),
    },
    input: UpdatePrivateConnectionCertificateInput,
    output: UpdatePrivateConnectionCertificateResponseContent,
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
      params: UpdateRecommendationRequest.mapFields(
        pick(["agentSpaceId", "recommendationId"]),
      ),
      payload: UpdateRecommendationRequest.mapFields(
        pick(["clientToken", "additionalContext", "status"]),
      ),
    },
    input: UpdateRecommendationRequest,
    output: UpdateRecommendationResponseContent,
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
      params: UpdateTriggerRequest.mapFields(
        pick(["triggerId", "agentSpaceId"]),
      ),
      payload: UpdateTriggerRequest.mapFields(pick(["clientToken", "status"])),
    },
    input: UpdateTriggerRequest,
    output: UpdateTriggerResponseContent,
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
      params: ValidateAwsAssociationsInput.mapFields(pick(["agentSpaceId"])),
    },
    input: ValidateAwsAssociationsInput,
    output: Empty(204),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(associateServiceOperation()),
  );

/** Creates a new AgentSpace with the specified name and description. Duplicate space names are allowed. */
export const makeCreateAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createAgentSpaceOperation()),
  );

/** Creates a new asset in the specified agent space */
export const makeCreateAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createAssetOperation()),
  );

/** Creates a file in an asset */
export const makeCreateAssetFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createAssetFileOperation()),
  );

/** Creates a new backlog task in the specified agent space */
export const makeCreateBacklogTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createBacklogTaskOperation()),
  );

/** Creates a new chat execution in the specified agent space */
export const makeCreateChat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createChatOperation()),
  );

/** Creates a Private Connection to a target resource. */
export const makeCreatePrivateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createPrivateConnectionOperation()),
  );

/** Creates a new Trigger in the specified agent space */
export const makeCreateTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(createTriggerOperation()),
  );

/** Deletes an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
export const makeDeleteAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteAgentSpaceOperation()),
  );

/** Deletes an asset and all its files from the specified agent space Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteAssetOperation()),
  );

/** Deletes a file from an asset Success means AWS accepted the request. */
export const makeDeleteAssetFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteAssetFileOperation()),
  );

/** Deletes a Private Connection. The deletion is asynchronous and returns DELETE_IN_PROGRESS status. */
export const makeDeletePrivateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deletePrivateConnectionOperation()),
  );

/** Deletes a Trigger from the specified agent space Success means AWS accepted the request. */
export const makeDeleteTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deleteTriggerOperation()),
  );

/** Deregister a service Success means AWS accepted the request. */
export const makeDeregisterService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(deregisterServiceOperation()),
  );

/** Retrieves details of an existing Private Connection. */
export const makeDescribePrivateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(describePrivateConnectionOperation()),
  );

/** Disable the Operator App for the specified AgentSpace Success means AWS accepted the request. */
export const makeDisableOperatorApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(disableOperatorAppOperation()),
  );

/** Deletes a specific service association from an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
export const makeDisassociateService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(disassociateServiceOperation()),
  );

/** Enable the Operator App to access the given AgentSpace */
export const makeEnableOperatorApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(enableOperatorAppOperation()),
  );

/** Retrieves monthly account usage metrics and limits for the AWS account. */
export const makeGetAccountUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAccountUsageOperation()),
  );

/** Retrieves detailed information about a specific AgentSpace. */
export const makeGetAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAgentSpaceOperation()),
  );

/** Gets an asset from the specified agent space */
export const makeGetAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssetOperation()),
  );

/** Gets an asset's content as a zip bundle */
export const makeGetAssetContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssetContentOperation()),
  );

/** Gets a file from an asset */
export const makeGetAssetFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssetFileOperation()),
  );

/** Retrieves given associations configured for a specific AgentSpace. */
export const makeGetAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getAssociationOperation()),
  );

/** Gets a backlog task for the specified agent space and task id */
export const makeGetBacklogTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getBacklogTaskOperation()),
  );

/** Retrieves the details of a chat execution, including its execution ID, summary, timestamps, and archive status. */
export const makeGetChat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getChatOperation()),
  );

/** Get the full auth configuration of operator including any enabled auth flow */
export const makeGetOperatorApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getOperatorAppOperation()),
  );

/** Retrieves a specific recommendation by its ID */
export const makeGetRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getRecommendationOperation()),
  );

/** Retrieves given service by it's unique identifier */
export const makeGetService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getServiceOperation()),
  );

/** Gets a Trigger from the specified agent space */
export const makeGetTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(getTriggerOperation()),
  );

/** Lists all AgentSpaces with optional pagination. This call returns one page. Use listAgentSpacesPages to read subsequent pages. */
export const makeListAgentSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAgentSpacesOperation()),
  );

/** Lists files in an asset This call returns one page. Use listAssetFilesPages to read subsequent pages. */
export const makeListAssetFiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetFilesOperation()),
  );

/** Lists the supported asset types This call returns one page. Use listAssetTypesPages to read subsequent pages. */
export const makeListAssetTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetTypesOperation()),
  );

/** Lists versions of an asset in the specified agent space This call returns one page. Use listAssetVersionsPages to read subsequent pages. */
export const makeListAssetVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetVersionsOperation()),
  );

/** Lists assets in the specified agent space This call returns one page. Use listAssetsPages to read subsequent pages. */
export const makeListAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssetsOperation()),
  );

/** List all associations for given AgentSpace This call returns one page. Use listAssociationsPages to read subsequent pages. */
export const makeListAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listAssociationsOperation()),
  );

/** Lists backlog tasks in the specified agent space with optional filtering and sorting This call returns one page. Use listBacklogTasksPages to read subsequent pages. */
export const makeListBacklogTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listBacklogTasksOperation()),
  );

/** Retrieves a paginated list of the user's recent chat executions */
export const makeListChats = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listChatsOperation()),
  );

/** List executions This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listExecutionsOperation()),
  );

/** Lists goals in the specified agent space with optional filtering This call returns one page. Use listGoalsPages to read subsequent pages. */
export const makeListGoals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listGoalsOperation()),
  );

/** List journal records for a specific execution This call returns one page. Use listJournalRecordsPages to read subsequent pages. */
export const makeListJournalRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listJournalRecordsOperation()),
  );

/** List pending messages for a specific execution. */
export const makeListPendingMessages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listPendingMessagesOperation()),
  );

/** Lists all Private Connections in the caller's account. */
export const makeListPrivateConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listPrivateConnectionsOperation()),
  );

/** Lists recommendations for the specified agent space */
export const makeListRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listRecommendationsOperation()),
  );

/** List a list of registered service on the account level. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listServicesOperation()),
  );

/** Lists tags for the specified AWS Ops Agent resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listTagsForResourceOperation()),
  );

/** Lists Triggers in the specified agent space This call returns one page. Use listTriggersPages to read subsequent pages. */
export const makeListTriggers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listTriggersOperation()),
  );

/** List all webhooks for given Association */
export const makeListWebhooks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(listWebhooksOperation()),
  );

/** This operation registers the specified service */
export const makeRegisterService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(registerServiceOperation()),
  );

/** Sends a chat message and streams the response for the specified agent space execution The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeSendMessage = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(devOpsAgentService)(
        sendMessageOperation(),
        Union([
          Struct({
            eventType: Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(SendMessageContentBlockDeltaEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStart"),
            payload: awsJsonEventPayload(SendMessageContentBlockStartEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStop"),
            payload: awsJsonEventPayload(SendMessageContentBlockStopEvent),
          }),
          Struct({
            eventType: Literal("heartbeat"),
            payload: awsJsonEventPayload(SendMessageHeartbeatEvent),
          }),
          Struct({
            eventType: Literal("responseCompleted"),
            payload: awsJsonEventPayload(SendMessageResponseCompletedEvent),
          }),
          Struct({
            eventType: Literal("responseCreated"),
            payload: awsJsonEventPayload(SendMessageResponseCreatedEvent),
          }),
          Struct({
            eventType: Literal("responseFailed"),
            payload: awsJsonEventPayload(SendMessageResponseFailedEvent),
          }),
          Struct({
            eventType: Literal("responseInProgress"),
            payload: awsJsonEventPayload(SendMessageResponseInProgressEvent),
          }),
          Struct({
            eventType: Literal("summary"),
            payload: awsJsonEventPayload(SendMessageSummaryEvent),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { events: response.body })),
    ),
  );

/** Adds or overwrites tags for the specified AWS Ops Agent resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(tagResourceOperation()),
  );

/** Removes tags from the specified AWS Ops Agent resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(untagResourceOperation()),
  );

/** Updates the information of an existing AgentSpace. */
export const makeUpdateAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAgentSpaceOperation()),
  );

/** Updates an approval request with the terminal decision (APPROVED or REJECTED). A single operation handles both verbs via the action enum. */
export const makeUpdateApprovalAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateApprovalActionOperation()),
  );

/** Updates an asset in the specified agent space */
export const makeUpdateAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAssetOperation()),
  );

/** Updates a file in an asset */
export const makeUpdateAssetFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAssetFileOperation()),
  );

/** Partially updates the configuration of an existing service association for an AgentSpace. Present fields are fully replaced; absent fields are left unchanged. Returns 200 OK on success. */
export const makeUpdateAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateAssociationOperation()),
  );

/** Update an existing backlog task. */
export const makeUpdateBacklogTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateBacklogTaskOperation()),
  );

/** Updates a chat execution. You can use this operation to change the chat execution's summary or to archive or unarchive it. */
export const makeUpdateChat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateChatOperation()),
  );

/** Update an existing goal */
export const makeUpdateGoal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateGoalOperation()),
  );

/** Update the external Identity Provider configuration for the Operator App */
export const makeUpdateOperatorAppIdpConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(
      updateOperatorAppIdpConfigOperation(),
    ),
  );

/** Updates the certificate associated with a Private Connection. */
export const makeUpdatePrivateConnectionCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(
      updatePrivateConnectionCertificateOperation(),
    ),
  );

/** Updates an existing recommendation with new content, status, or metadata */
export const makeUpdateRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateRecommendationOperation()),
  );

/** Updates the status of an existing Trigger */
export const makeUpdateTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(updateTriggerOperation()),
  );

/** Validates an aws association and set status and returns a 204 No Content response on success. Success means AWS accepted the request. */
export const makeValidateAwsAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsAgentService)(validateAwsAssociationsOperation()),
  );

/** The makeDevOpsAgentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDevOpsAgentClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    createPrivateConnection: bindOperation(createPrivateConnectionOperation()),
    /** Creates a new Trigger in the specified agent space */
    createTrigger: bindOperation(createTriggerOperation()),
    /** Deletes an AgentSpace. This operation is idempotent and returns a 204 No Content response on success. Success means AWS accepted the request. */
    deleteAgentSpace: bindOperation(deleteAgentSpaceOperation()),
    /** Deletes an asset and all its files from the specified agent space Success means AWS accepted the request. */
    deleteAsset: bindOperation(deleteAssetOperation()),
    /** Deletes a file from an asset Success means AWS accepted the request. */
    deleteAssetFile: bindOperation(deleteAssetFileOperation()),
    /** Deletes a Private Connection. The deletion is asynchronous and returns DELETE_IN_PROGRESS status. */
    deletePrivateConnection: bindOperation(deletePrivateConnectionOperation()),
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
    /** Retrieves the details of a chat execution, including its execution ID, summary, timestamps, and archive status. */
    getChat: bindOperation(getChatOperation()),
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
    /** Lists tags for the specified AWS Ops Agent resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists Triggers in the specified agent space This call returns one page. Use listTriggersPages to read subsequent pages. */
    listTriggers: bindOperation(listTriggersOperationDefinition),
    /** List all webhooks for given Association */
    listWebhooks: bindOperation(listWebhooksOperation()),
    /** This operation registers the specified service */
    registerService: bindOperation(registerServiceOperation()),
    /** Sends a chat message and streams the response for the specified agent space execution The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
    sendMessage: flow(
      bindEventStreamResponseOperation(
        sendMessageOperation(),
        Union([
          Struct({
            eventType: Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(SendMessageContentBlockDeltaEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStart"),
            payload: awsJsonEventPayload(SendMessageContentBlockStartEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStop"),
            payload: awsJsonEventPayload(SendMessageContentBlockStopEvent),
          }),
          Struct({
            eventType: Literal("heartbeat"),
            payload: awsJsonEventPayload(SendMessageHeartbeatEvent),
          }),
          Struct({
            eventType: Literal("responseCompleted"),
            payload: awsJsonEventPayload(SendMessageResponseCompletedEvent),
          }),
          Struct({
            eventType: Literal("responseCreated"),
            payload: awsJsonEventPayload(SendMessageResponseCreatedEvent),
          }),
          Struct({
            eventType: Literal("responseFailed"),
            payload: awsJsonEventPayload(SendMessageResponseFailedEvent),
          }),
          Struct({
            eventType: Literal("responseInProgress"),
            payload: awsJsonEventPayload(SendMessageResponseInProgressEvent),
          }),
          Struct({
            eventType: Literal("summary"),
            payload: awsJsonEventPayload(SendMessageSummaryEvent),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { events: response.body })),
    ),
    /** Adds or overwrites tags for the specified AWS Ops Agent resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from the specified AWS Ops Agent resource. Success means AWS accepted the request. */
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
    /** Updates a chat execution. You can use this operation to change the chat execution's summary or to archive or unarchive it. */
    updateChat: bindOperation(updateChatOperation()),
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
    validateAwsAssociations: bindOperation(validateAwsAssociationsOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgentSpacesPages: bindOperationPages(
      listAgentSpacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssetFilesPages: bindOperationPages(listAssetFilesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssetTypesPages: bindOperationPages(listAssetTypesOperationDefinition),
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
    listExecutionsPages: bindOperationPages(listExecutionsOperationDefinition),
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
});
