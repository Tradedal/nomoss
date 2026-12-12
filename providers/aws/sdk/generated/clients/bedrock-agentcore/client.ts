import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobRequest,
  awsJsonEventPayload,
  awsJsonPayloadText,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  encodeTo as FxSchema_encodeTo,
  Literal as FxSchema_Literal,
  Struct as FxSchema_Struct,
  toCodecStringTree as FxSchema_toCodecStringTree,
  toTaggedUnion as FxSchema_toTaggedUnion,
  Undefined as FxSchema_Undefined,
  Union as FxSchema_Union,
} from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchCreateMemoryRecordsInput as Schemas_BatchCreateMemoryRecordsInput,
  BatchCreateMemoryRecordsResponseContent as Schemas_BatchCreateMemoryRecordsResponseContent,
  BatchDeleteMemoryRecordsInput as Schemas_BatchDeleteMemoryRecordsInput,
  BatchDeleteMemoryRecordsResponseContent as Schemas_BatchDeleteMemoryRecordsResponseContent,
  BatchUpdateMemoryRecordsInput as Schemas_BatchUpdateMemoryRecordsInput,
  BatchUpdateMemoryRecordsResponseContent as Schemas_BatchUpdateMemoryRecordsResponseContent,
  CodeInterpreterResult as Schemas_CodeInterpreterResult,
  CompleteResourceTokenAuthRequest as Schemas_CompleteResourceTokenAuthRequest,
  ConflictException as Schemas_ConflictException,
  CreateABTestRequest as Schemas_CreateABTestRequest,
  CreateABTestResponseContent as Schemas_CreateABTestResponseContent,
  CreateEventInput as Schemas_CreateEventInput,
  CreateEventResponseContent as Schemas_CreateEventResponseContent,
  CreatePaymentInstrumentRequest as Schemas_CreatePaymentInstrumentRequest,
  CreatePaymentInstrumentResponseContent as Schemas_CreatePaymentInstrumentResponseContent,
  CreatePaymentSessionRequest as Schemas_CreatePaymentSessionRequest,
  CreatePaymentSessionResponseContent as Schemas_CreatePaymentSessionResponseContent,
  DeleteABTestRequest as Schemas_DeleteABTestRequest,
  DeleteABTestResponseContent as Schemas_DeleteABTestResponseContent,
  DeleteBatchEvaluationRequest as Schemas_DeleteBatchEvaluationRequest,
  DeleteBatchEvaluationResponseContent as Schemas_DeleteBatchEvaluationResponseContent,
  DeleteCapacityProviderSessionRequest as Schemas_DeleteCapacityProviderSessionRequest,
  DeleteCapacityProviderSessionResponseContent as Schemas_DeleteCapacityProviderSessionResponseContent,
  DeleteEventInput as Schemas_DeleteEventInput,
  DeleteEventResponseContent as Schemas_DeleteEventResponseContent,
  DeleteMemoryRecordInput as Schemas_DeleteMemoryRecordInput,
  DeleteMemoryRecordResponseContent as Schemas_DeleteMemoryRecordResponseContent,
  DeletePaymentInstrumentRequest as Schemas_DeletePaymentInstrumentRequest,
  DeletePaymentInstrumentResponseContent as Schemas_DeletePaymentInstrumentResponseContent,
  DeletePaymentSessionRequest as Schemas_DeletePaymentSessionRequest,
  DeletePaymentSessionResponseContent as Schemas_DeletePaymentSessionResponseContent,
  DeleteRecommendationRequest as Schemas_DeleteRecommendationRequest,
  DeleteRecommendationResponseContent as Schemas_DeleteRecommendationResponseContent,
  DuplicateIdException as Schemas_DuplicateIdException,
  EvaluateRequest as Schemas_EvaluateRequest,
  EvaluateResponseContent as Schemas_EvaluateResponseContent,
  GetABTestRequest as Schemas_GetABTestRequest,
  GetABTestResponseContent as Schemas_GetABTestResponseContent,
  GetAgentCardRequest as Schemas_GetAgentCardRequest,
  GetAgentCardResponse as Schemas_GetAgentCardResponse,
  GetBatchEvaluationRequest as Schemas_GetBatchEvaluationRequest,
  GetBatchEvaluationResponseContent as Schemas_GetBatchEvaluationResponseContent,
  GetBrowserSessionRequest as Schemas_GetBrowserSessionRequest,
  GetBrowserSessionResponseContent as Schemas_GetBrowserSessionResponseContent,
  GetCodeInterpreterSessionRequest as Schemas_GetCodeInterpreterSessionRequest,
  GetCodeInterpreterSessionResponseContent as Schemas_GetCodeInterpreterSessionResponseContent,
  GetEventInput as Schemas_GetEventInput,
  GetEventResponseContent as Schemas_GetEventResponseContent,
  GetMemoryRecordInput as Schemas_GetMemoryRecordInput,
  GetMemoryRecordResponseContent as Schemas_GetMemoryRecordResponseContent,
  GetPaymentInstrumentBalanceRequest as Schemas_GetPaymentInstrumentBalanceRequest,
  GetPaymentInstrumentBalanceResponseContent as Schemas_GetPaymentInstrumentBalanceResponseContent,
  GetPaymentInstrumentRequest as Schemas_GetPaymentInstrumentRequest,
  GetPaymentInstrumentResponseContent as Schemas_GetPaymentInstrumentResponseContent,
  GetPaymentSessionRequest as Schemas_GetPaymentSessionRequest,
  GetPaymentSessionResponseContent as Schemas_GetPaymentSessionResponseContent,
  GetRecommendationRequest as Schemas_GetRecommendationRequest,
  GetRecommendationResponseContent as Schemas_GetRecommendationResponseContent,
  GetResourceApiKeyRequest as Schemas_GetResourceApiKeyRequest,
  GetResourceApiKeyResponseContent as Schemas_GetResourceApiKeyResponseContent,
  GetResourceOauth2TokenRequest as Schemas_GetResourceOauth2TokenRequest,
  GetResourceOauth2TokenResponseContent as Schemas_GetResourceOauth2TokenResponseContent,
  GetResourcePaymentTokenRequest as Schemas_GetResourcePaymentTokenRequest,
  GetResourcePaymentTokenResponseContent as Schemas_GetResourcePaymentTokenResponseContent,
  GetWorkloadAccessTokenForJWTRequest as Schemas_GetWorkloadAccessTokenForJWTRequest,
  GetWorkloadAccessTokenForJWTResponseContent as Schemas_GetWorkloadAccessTokenForJWTResponseContent,
  GetWorkloadAccessTokenForUserIdRequest as Schemas_GetWorkloadAccessTokenForUserIdRequest,
  GetWorkloadAccessTokenForUserIdResponseContent as Schemas_GetWorkloadAccessTokenForUserIdResponseContent,
  GetWorkloadAccessTokenRequest as Schemas_GetWorkloadAccessTokenRequest,
  GetWorkloadAccessTokenResponseContent as Schemas_GetWorkloadAccessTokenResponseContent,
  HarnessContentBlockDeltaEvent as Schemas_HarnessContentBlockDeltaEvent,
  HarnessContentBlockStartEvent as Schemas_HarnessContentBlockStartEvent,
  HarnessContentBlockStopEvent as Schemas_HarnessContentBlockStopEvent,
  HarnessHookEvent as Schemas_HarnessHookEvent,
  HarnessMessageStartEvent as Schemas_HarnessMessageStartEvent,
  HarnessMessageStopEvent as Schemas_HarnessMessageStopEvent,
  HarnessMetadataEvent as Schemas_HarnessMetadataEvent,
  IngestDataInput as Schemas_IngestDataInput,
  IngestDataResponseContent as Schemas_IngestDataResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidInputException as Schemas_InvalidInputException,
  InvokeAgentRuntimeCommandRequest as Schemas_InvokeAgentRuntimeCommandRequest,
  InvokeAgentRuntimeCommandResponse as Schemas_InvokeAgentRuntimeCommandResponse,
  InvokeAgentRuntimeRequest as Schemas_InvokeAgentRuntimeRequest,
  InvokeAgentRuntimeResponse as Schemas_InvokeAgentRuntimeResponse,
  InvokeBrowserRequest as Schemas_InvokeBrowserRequest,
  InvokeBrowserResponseContent as Schemas_InvokeBrowserResponseContent,
  InvokeCodeInterpreterRequest as Schemas_InvokeCodeInterpreterRequest,
  InvokeCodeInterpreterResponse as Schemas_InvokeCodeInterpreterResponse,
  InvokeHarnessRequest as Schemas_InvokeHarnessRequest,
  InvokeHarnessResponse as Schemas_InvokeHarnessResponse,
  ListABTestsRequest as Schemas_ListABTestsRequest,
  ListABTestsResponseContent as Schemas_ListABTestsResponseContent,
  ListActorsInput as Schemas_ListActorsInput,
  ListActorsResponseContent as Schemas_ListActorsResponseContent,
  ListBatchEvaluationsRequest as Schemas_ListBatchEvaluationsRequest,
  ListBatchEvaluationsResponseContent as Schemas_ListBatchEvaluationsResponseContent,
  ListBrowserSessionsRequest as Schemas_ListBrowserSessionsRequest,
  ListBrowserSessionsResponseContent as Schemas_ListBrowserSessionsResponseContent,
  ListCodeInterpreterSessionsRequest as Schemas_ListCodeInterpreterSessionsRequest,
  ListCodeInterpreterSessionsResponseContent as Schemas_ListCodeInterpreterSessionsResponseContent,
  ListEventsInput as Schemas_ListEventsInput,
  ListEventsResponseContent as Schemas_ListEventsResponseContent,
  ListMemoryExtractionJobsInput as Schemas_ListMemoryExtractionJobsInput,
  ListMemoryExtractionJobsResponseContent as Schemas_ListMemoryExtractionJobsResponseContent,
  ListMemoryRecordsInput as Schemas_ListMemoryRecordsInput,
  ListMemoryRecordsResponseContent as Schemas_ListMemoryRecordsResponseContent,
  ListPaymentInstrumentsRequest as Schemas_ListPaymentInstrumentsRequest,
  ListPaymentInstrumentsResponseContent as Schemas_ListPaymentInstrumentsResponseContent,
  ListPaymentSessionsRequest as Schemas_ListPaymentSessionsRequest,
  ListPaymentSessionsResponseContent as Schemas_ListPaymentSessionsResponseContent,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponseContent as Schemas_ListRecommendationsResponseContent,
  ListSessionsInput as Schemas_ListSessionsInput,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ProcessPaymentRequest as Schemas_ProcessPaymentRequest,
  ProcessPaymentResponseContent as Schemas_ProcessPaymentResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResponseChunk as Schemas_ResponseChunk,
  RetrieveMemoryRecordsInput as Schemas_RetrieveMemoryRecordsInput,
  RetrieveMemoryRecordsResponseContent as Schemas_RetrieveMemoryRecordsResponseContent,
  RetryableConflictException as Schemas_RetryableConflictException,
  RuntimeClientError as Schemas_RuntimeClientError,
  SaveBrowserSessionProfileRequest as Schemas_SaveBrowserSessionProfileRequest,
  SaveBrowserSessionProfileResponseContent as Schemas_SaveBrowserSessionProfileResponseContent,
  SearchRegistryRecordsRequest as Schemas_SearchRegistryRecordsRequest,
  SearchRegistryRecordsResponseContent as Schemas_SearchRegistryRecordsResponseContent,
  ServiceException as Schemas_ServiceException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartBatchEvaluationRequest as Schemas_StartBatchEvaluationRequest,
  StartBatchEvaluationResponseContent as Schemas_StartBatchEvaluationResponseContent,
  StartBrowserSessionRequest as Schemas_StartBrowserSessionRequest,
  StartBrowserSessionResponseContent as Schemas_StartBrowserSessionResponseContent,
  StartCodeInterpreterSessionRequest as Schemas_StartCodeInterpreterSessionRequest,
  StartCodeInterpreterSessionResponseContent as Schemas_StartCodeInterpreterSessionResponseContent,
  StartMemoryExtractionJobInput as Schemas_StartMemoryExtractionJobInput,
  StartMemoryExtractionJobResponseContent as Schemas_StartMemoryExtractionJobResponseContent,
  StartRecommendationRequest as Schemas_StartRecommendationRequest,
  StartRecommendationResponseContent as Schemas_StartRecommendationResponseContent,
  StopBatchEvaluationRequest as Schemas_StopBatchEvaluationRequest,
  StopBatchEvaluationResponseContent as Schemas_StopBatchEvaluationResponseContent,
  StopBrowserSessionRequest as Schemas_StopBrowserSessionRequest,
  StopBrowserSessionResponseContent as Schemas_StopBrowserSessionResponseContent,
  StopCodeInterpreterSessionRequest as Schemas_StopCodeInterpreterSessionRequest,
  StopCodeInterpreterSessionResponseContent as Schemas_StopCodeInterpreterSessionResponseContent,
  StopRuntimeSessionRequest as Schemas_StopRuntimeSessionRequest,
  StopRuntimeSessionResponse as Schemas_StopRuntimeSessionResponse,
  SubscriptionRequiredException as Schemas_SubscriptionRequiredException,
  ThrottledException as Schemas_ThrottledException,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UpdateABTestRequest as Schemas_UpdateABTestRequest,
  UpdateABTestResponseContent as Schemas_UpdateABTestResponseContent,
  UpdateBrowserStreamRequest as Schemas_UpdateBrowserStreamRequest,
  UpdateBrowserStreamResponseContent as Schemas_UpdateBrowserStreamResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bedrockAgentCoreService: AwsServiceDefinition = {
  service: "com.amazonaws.bedrockagentcore#AmazonBedrockAgentCore",
  version: "2024-02-28",
  protocol: "restJson1",
  signingName: "bedrock-agentcore",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore-fips.{region}.api.amazonwebservices.eu",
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

const bedrockAgentCoreErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bedrockAgentCoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockAgentCoreErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas_ServiceException,
};

const bedrockAgentCoreErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bedrockAgentCoreErrorThrottledException = {
  name: "ThrottledException",
  retryable: null,
  schema: Schemas_ThrottledException,
};

const bedrockAgentCoreErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockAgentCoreErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockAgentCoreErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockAgentCoreErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const bedrockAgentCoreErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bedrockAgentCoreErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const bedrockAgentCoreErrorRetryableConflictException = {
  name: "RetryableConflictException",
  retryable: {},
  schema: Schemas_RetryableConflictException,
};

const bedrockAgentCoreErrorSubscriptionRequiredException = {
  name: "SubscriptionRequiredException",
  retryable: null,
  schema: Schemas_SubscriptionRequiredException,
};

const bedrockAgentCoreErrorDuplicateIdException = {
  name: "DuplicateIdException",
  retryable: null,
  schema: Schemas_DuplicateIdException,
};

const bedrockAgentCoreErrorRuntimeClientError = {
  name: "RuntimeClientError",
  retryable: null,
  schema: Schemas_RuntimeClientError,
};

const batchCreateMemoryRecordsOperation = () =>
  ({
    name: "BatchCreateMemoryRecords",
    method: "POST",
    path: "/memories/:memoryId/memoryRecords/batchCreate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_BatchCreateMemoryRecordsInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_BatchCreateMemoryRecordsInput.mapFields(
        FxStruct_pick(["records", "clientToken", "recordExpirySpecification"]),
      ),
    },
    input: Schemas_BatchCreateMemoryRecordsInput,
    output: Schemas_BatchCreateMemoryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const batchDeleteMemoryRecordsOperation = () =>
  ({
    name: "BatchDeleteMemoryRecords",
    method: "POST",
    path: "/memories/:memoryId/memoryRecords/batchDelete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteMemoryRecordsInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_BatchDeleteMemoryRecordsInput.mapFields(
        FxStruct_pick(["records"]),
      ),
    },
    input: Schemas_BatchDeleteMemoryRecordsInput,
    output: Schemas_BatchDeleteMemoryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const batchUpdateMemoryRecordsOperation = () =>
  ({
    name: "BatchUpdateMemoryRecords",
    method: "POST",
    path: "/memories/:memoryId/memoryRecords/batchUpdate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateMemoryRecordsInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_BatchUpdateMemoryRecordsInput.mapFields(
        FxStruct_pick(["records", "recordExpirySpecification"]),
      ),
    },
    input: Schemas_BatchUpdateMemoryRecordsInput,
    output: Schemas_BatchUpdateMemoryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const completeResourceTokenAuthOperation = () =>
  ({
    name: "CompleteResourceTokenAuth",
    method: "POST",
    path: "/identities/CompleteResourceTokenAuth",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CompleteResourceTokenAuthRequest.mapFields(
        FxStruct_pick(["userIdentifier", "sessionUri"]),
      ),
    },
    input: Schemas_CompleteResourceTokenAuthRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const createABTestOperation = () =>
  ({
    name: "CreateABTest",
    method: "POST",
    path: "/ab-tests",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateABTestRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "clientToken",
          "enableOnCreate",
          "name",
          "description",
          "variants",
          "evaluationConfig",
          "gatewayArn",
          "gatewayFilter",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateABTestRequest,
    output: Schemas_CreateABTestResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const createEventOperation = () =>
  ({
    name: "CreateEvent",
    method: "POST",
    path: "/memories/:memoryId/events",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEventInput.mapFields(FxStruct_pick(["memoryId"])),
      payload: Schemas_CreateEventInput.mapFields(
        FxStruct_pick([
          "metadata",
          "actorId",
          "payload",
          "extractionConfig",
          "clientToken",
          "extractionMode",
          "sessionId",
          "branch",
          "eventTimestamp",
        ]),
      ),
    },
    input: Schemas_CreateEventInput,
    output: Schemas_CreateEventResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorRetryableConflictException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const createPaymentInstrumentOperation = () =>
  ({
    name: "CreatePaymentInstrument",
    method: "POST",
    path: "/payments/createPaymentInstrument",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_CreatePaymentInstrumentRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_CreatePaymentInstrumentRequest.mapFields(
        FxStruct_pick([
          "paymentConnectorId",
          "clientToken",
          "paymentInstrumentType",
          "paymentManagerArn",
          "paymentInstrumentDetails",
        ]),
      ),
    },
    input: Schemas_CreatePaymentInstrumentRequest,
    output: Schemas_CreatePaymentInstrumentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorSubscriptionRequiredException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const createPaymentSessionOperation = () =>
  ({
    name: "CreatePaymentSession",
    method: "POST",
    path: "/payments/createPaymentSession",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_CreatePaymentSessionRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_CreatePaymentSessionRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "paymentManagerArn",
          "limits",
          "expiryTimeInMinutes",
        ]),
      ),
    },
    input: Schemas_CreatePaymentSessionRequest,
    output: Schemas_CreatePaymentSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorSubscriptionRequiredException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteABTestOperation = () =>
  ({
    name: "DeleteABTest",
    method: "DELETE",
    path: "/ab-tests/:abTestId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteABTestRequest.mapFields(
        FxStruct_pick(["abTestId"]),
      ),
    },
    input: Schemas_DeleteABTestRequest,
    output: Schemas_DeleteABTestResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteBatchEvaluationOperation = () =>
  ({
    name: "DeleteBatchEvaluation",
    method: "DELETE",
    path: "/evaluations/batch-evaluate/:batchEvaluationId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBatchEvaluationRequest.mapFields(
        FxStruct_pick(["batchEvaluationId"]),
      ),
    },
    input: Schemas_DeleteBatchEvaluationRequest,
    output: Schemas_DeleteBatchEvaluationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteCapacityProviderSessionOperation = () =>
  ({
    name: "DeleteCapacityProviderSession",
    method: "DELETE",
    path: "/capacity-providers/:capacityProviderId/sessions/:sessionId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteCapacityProviderSessionRequest.mapFields(
        FxStruct_pick(["capacityProviderId", "sessionId"]),
      ),
    },
    input: Schemas_DeleteCapacityProviderSessionRequest,
    output: Schemas_DeleteCapacityProviderSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteEventOperation = () =>
  ({
    name: "DeleteEvent",
    method: "DELETE",
    path: "/memories/:memoryId/actor/:actorId/sessions/:sessionId/events/:eventId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventInput.mapFields(
        FxStruct_pick(["eventId", "actorId", "memoryId", "sessionId"]),
      ),
    },
    input: Schemas_DeleteEventInput,
    output: Schemas_DeleteEventResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteMemoryRecordOperation = () =>
  ({
    name: "DeleteMemoryRecord",
    method: "DELETE",
    path: "/memories/:memoryId/memoryRecords/:memoryRecordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMemoryRecordInput.mapFields(
        FxStruct_pick(["memoryId", "memoryRecordId"]),
      ),
      query: Schemas_DeleteMemoryRecordInput.mapFields(
        FxStruct_pick(["namespace"]),
      ),
    },
    input: Schemas_DeleteMemoryRecordInput,
    output: Schemas_DeleteMemoryRecordResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deletePaymentInstrumentOperation = () =>
  ({
    name: "DeletePaymentInstrument",
    method: "POST",
    path: "/payments/deletePaymentInstrument",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeletePaymentInstrumentRequest.mapFields(
        FxStruct_pick(["userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_DeletePaymentInstrumentRequest.mapFields(
        FxStruct_pick([
          "paymentConnectorId",
          "paymentInstrumentId",
          "paymentManagerArn",
        ]),
      ),
    },
    input: Schemas_DeletePaymentInstrumentRequest,
    output: Schemas_DeletePaymentInstrumentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deletePaymentSessionOperation = () =>
  ({
    name: "DeletePaymentSession",
    method: "POST",
    path: "/payments/deletePaymentSession",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeletePaymentSessionRequest.mapFields(
        FxStruct_pick(["userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_DeletePaymentSessionRequest.mapFields(
        FxStruct_pick(["paymentSessionId", "paymentManagerArn"]),
      ),
    },
    input: Schemas_DeletePaymentSessionRequest,
    output: Schemas_DeletePaymentSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteRecommendationOperation = () =>
  ({
    name: "DeleteRecommendation",
    method: "DELETE",
    path: "/recommendations/:recommendationId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteRecommendationRequest.mapFields(
        FxStruct_pick(["recommendationId"]),
      ),
    },
    input: Schemas_DeleteRecommendationRequest,
    output: Schemas_DeleteRecommendationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const evaluateOperation = () =>
  ({
    name: "Evaluate",
    method: "POST",
    path: "/evaluations/evaluate/:evaluatorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_EvaluateRequest.mapFields(FxStruct_pick(["evaluatorId"])),
      payload: Schemas_EvaluateRequest.mapFields(
        FxStruct_pick([
          "evaluationInput",
          "evaluationReferenceInputs",
          "evaluationTarget",
        ]),
      ),
    },
    input: Schemas_EvaluateRequest,
    output: Schemas_EvaluateResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorDuplicateIdException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getABTestOperation = () =>
  ({
    name: "GetABTest",
    method: "GET",
    path: "/ab-tests/:abTestId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetABTestRequest.mapFields(FxStruct_pick(["abTestId"])),
    },
    input: Schemas_GetABTestRequest,
    output: Schemas_GetABTestResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getAgentCardOperation = () =>
  ({
    name: "GetAgentCard",
    method: "GET",
    path: "/runtimes/:agentRuntimeArn/invocations/.well-known/agent-card.json",
    idempotencyTokens: ["runtimeSessionId"],
    rest: {
      status: 200,
      responseCode: "statusCode",
    },
    requestFields: {
      params: Schemas_GetAgentCardRequest.mapFields(
        FxStruct_pick(["agentRuntimeArn"]),
      ),
      query: Schemas_GetAgentCardRequest.mapFields(
        FxStruct_pick(["qualifier"]),
      ),
      headers: Schemas_GetAgentCardRequest.mapFields(
        FxStruct_pick(["runtimeSessionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
        }),
      ),
    },
    input: Schemas_GetAgentCardRequest,
    output: Schemas_GetAgentCardResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: Schemas_GetAgentCardResponse.fields.agentCard,
          headers: {
            "x-amzn-bedrock-agentcore-runtime-session-id":
              FxSchema_toCodecStringTree(
                Schemas_GetAgentCardResponse.fields.runtimeSessionId,
              ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              { agentCard: response.body },
              FxStruct_renameKeys(response.headers, {
                "x-amzn-bedrock-agentcore-runtime-session-id":
                  "runtimeSessionId",
              }),
            ),
          encode: (value) => ({
            body: value.agentCard,
            headers: FxStruct_renameKeys(value, {
              runtimeSessionId: "x-amzn-bedrock-agentcore-runtime-session-id",
            }),
          }),
        },
      ),
    ),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorRetryableConflictException,
      bedrockAgentCoreErrorRuntimeClientError,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getBatchEvaluationOperation = () =>
  ({
    name: "GetBatchEvaluation",
    method: "GET",
    path: "/evaluations/batch-evaluate/:batchEvaluationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBatchEvaluationRequest.mapFields(
        FxStruct_pick(["batchEvaluationId"]),
      ),
    },
    input: Schemas_GetBatchEvaluationRequest,
    output: Schemas_GetBatchEvaluationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getBrowserSessionOperation = () =>
  ({
    name: "GetBrowserSession",
    method: "GET",
    path: "/browsers/:browserIdentifier/sessions/get",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBrowserSessionRequest.mapFields(
        FxStruct_pick(["browserIdentifier"]),
      ),
      query: Schemas_GetBrowserSessionRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
    },
    input: Schemas_GetBrowserSessionRequest,
    output: Schemas_GetBrowserSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getCodeInterpreterSessionOperation = () =>
  ({
    name: "GetCodeInterpreterSession",
    method: "GET",
    path: "/code-interpreters/:codeInterpreterIdentifier/sessions/get",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["codeInterpreterIdentifier"]),
      ),
      query: Schemas_GetCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
    },
    input: Schemas_GetCodeInterpreterSessionRequest,
    output: Schemas_GetCodeInterpreterSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getEventOperation = () =>
  ({
    name: "GetEvent",
    method: "GET",
    path: "/memories/:memoryId/actor/:actorId/sessions/:sessionId/events/:eventId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventInput.mapFields(
        FxStruct_pick(["eventId", "actorId", "memoryId", "sessionId"]),
      ),
    },
    input: Schemas_GetEventInput,
    output: Schemas_GetEventResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getMemoryRecordOperation = () =>
  ({
    name: "GetMemoryRecord",
    method: "GET",
    path: "/memories/:memoryId/memoryRecord/:memoryRecordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMemoryRecordInput.mapFields(
        FxStruct_pick(["memoryId", "memoryRecordId"]),
      ),
      query: Schemas_GetMemoryRecordInput.mapFields(
        FxStruct_pick(["namespace"]),
      ),
    },
    input: Schemas_GetMemoryRecordInput,
    output: Schemas_GetMemoryRecordResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getPaymentInstrumentOperation = () =>
  ({
    name: "GetPaymentInstrument",
    method: "POST",
    path: "/payments/getPaymentInstrument",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetPaymentInstrumentRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_GetPaymentInstrumentRequest.mapFields(
        FxStruct_pick([
          "paymentConnectorId",
          "paymentInstrumentId",
          "paymentManagerArn",
        ]),
      ),
    },
    input: Schemas_GetPaymentInstrumentRequest,
    output: Schemas_GetPaymentInstrumentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getPaymentInstrumentBalanceOperation = () =>
  ({
    name: "GetPaymentInstrumentBalance",
    method: "POST",
    path: "/payments/getPaymentInstrumentBalance",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetPaymentInstrumentBalanceRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_GetPaymentInstrumentBalanceRequest.mapFields(
        FxStruct_pick([
          "paymentConnectorId",
          "chain",
          "paymentInstrumentId",
          "paymentManagerArn",
          "token",
        ]),
      ),
    },
    input: Schemas_GetPaymentInstrumentBalanceRequest,
    output: Schemas_GetPaymentInstrumentBalanceResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getPaymentSessionOperation = () =>
  ({
    name: "GetPaymentSession",
    method: "POST",
    path: "/payments/getPaymentSession",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetPaymentSessionRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_GetPaymentSessionRequest.mapFields(
        FxStruct_pick(["paymentSessionId", "paymentManagerArn"]),
      ),
    },
    input: Schemas_GetPaymentSessionRequest,
    output: Schemas_GetPaymentSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getRecommendationOperation = () =>
  ({
    name: "GetRecommendation",
    method: "GET",
    path: "/recommendations/:recommendationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendationRequest.mapFields(
        FxStruct_pick(["recommendationId"]),
      ),
    },
    input: Schemas_GetRecommendationRequest,
    output: Schemas_GetRecommendationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getResourceApiKeyOperation = () =>
  ({
    name: "GetResourceApiKey",
    method: "POST",
    path: "/identities/api-key",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourceApiKeyRequest.mapFields(
        FxStruct_pick([
          "workloadIdentityToken",
          "resourceCredentialProviderName",
        ]),
      ),
    },
    input: Schemas_GetResourceApiKeyRequest,
    output: Schemas_GetResourceApiKeyResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getResourceOauth2TokenOperation = () =>
  ({
    name: "GetResourceOauth2Token",
    method: "POST",
    path: "/identities/oauth2/token",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourceOauth2TokenRequest.mapFields(
        FxStruct_pick([
          "resourceOauth2ReturnUrl",
          "forceAuthentication",
          "workloadIdentityToken",
          "customState",
          "oauth2Flow",
          "resources",
          "audiences",
          "customParameters",
          "scopes",
          "sessionUri",
          "resourceCredentialProviderName",
        ]),
      ),
    },
    input: Schemas_GetResourceOauth2TokenRequest,
    output: Schemas_GetResourceOauth2TokenResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getResourcePaymentTokenOperation = () =>
  ({
    name: "GetResourcePaymentToken",
    method: "POST",
    path: "/identities/payment/token",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourcePaymentTokenRequest.mapFields(
        FxStruct_pick([
          "workloadIdentityToken",
          "resourceCredentialProviderName",
          "paymentTokenRequest",
        ]),
      ),
    },
    input: Schemas_GetResourcePaymentTokenRequest,
    output: Schemas_GetResourcePaymentTokenResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getWorkloadAccessTokenOperation = () =>
  ({
    name: "GetWorkloadAccessToken",
    method: "POST",
    path: "/identities/GetWorkloadAccessToken",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetWorkloadAccessTokenRequest.mapFields(
        FxStruct_pick(["workloadName"]),
      ),
    },
    input: Schemas_GetWorkloadAccessTokenRequest,
    output: Schemas_GetWorkloadAccessTokenResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getWorkloadAccessTokenForJWTOperation = () =>
  ({
    name: "GetWorkloadAccessTokenForJWT",
    method: "POST",
    path: "/identities/GetWorkloadAccessTokenForJWT",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetWorkloadAccessTokenForJWTRequest.mapFields(
        FxStruct_pick(["userToken", "workloadName"]),
      ),
    },
    input: Schemas_GetWorkloadAccessTokenForJWTRequest,
    output: Schemas_GetWorkloadAccessTokenForJWTResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getWorkloadAccessTokenForUserIdOperation = () =>
  ({
    name: "GetWorkloadAccessTokenForUserId",
    method: "POST",
    path: "/identities/GetWorkloadAccessTokenForUserId",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetWorkloadAccessTokenForUserIdRequest.mapFields(
        FxStruct_pick(["workloadName", "userId"]),
      ),
    },
    input: Schemas_GetWorkloadAccessTokenForUserIdRequest,
    output: Schemas_GetWorkloadAccessTokenForUserIdResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const ingestDataOperation = () =>
  ({
    name: "IngestData",
    method: "POST",
    path: "/memories/:memoryId/ingest",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_IngestDataInput.mapFields(FxStruct_pick(["memoryId"])),
      payload: Schemas_IngestDataInput.mapFields(
        FxStruct_pick([
          "metadata",
          "actorId",
          "extractionConfig",
          "clientToken",
          "contentTimestamp",
          "source",
          "sessionId",
        ]),
      ),
    },
    input: Schemas_IngestDataInput,
    output: Schemas_IngestDataResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const invokeAgentRuntimeOperation = () =>
  ({
    name: "InvokeAgentRuntime",
    method: "POST",
    path: "/runtimes/:agentRuntimeArn/invocations",
    idempotencyTokens: ["runtimeSessionId"],
    rest: {
      status: 200,
      responseCode: "statusCode",
    },
    requestFields: {
      params: Schemas_InvokeAgentRuntimeRequest.mapFields(
        FxStruct_pick(["agentRuntimeArn"]),
      ),
      query: Schemas_InvokeAgentRuntimeRequest.mapFields(
        FxStruct_pick(["accountId", "qualifier"]),
      ),
      headers: Schemas_InvokeAgentRuntimeRequest.mapFields(
        FxStruct_pick([
          "traceId",
          "mcpName",
          "baggage",
          "mcpMethod",
          "mcpProtocolVersion",
          "accept",
          "traceState",
          "runtimeUserId",
          "traceParent",
          "runtimeSessionId",
          "mcpSessionId",
          "contentType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          mcpName: "Mcp-Name",
          mcpMethod: "Mcp-Method",
          mcpProtocolVersion: "Mcp-Protocol-Version",
          accept: "Accept",
          traceState: "tracestate",
          runtimeUserId: "X-Amzn-Bedrock-AgentCore-Runtime-User-Id",
          traceParent: "traceparent",
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
          mcpSessionId: "Mcp-Session-Id",
          contentType: "Content-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_InvokeAgentRuntimeRequest,
        (value) => value.payload,
        "application/octet-stream",
      ),
    },
    input: Schemas_InvokeAgentRuntimeRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeAgentRuntimeResponse.mapFields(
          FxStruct_pick([
            "runtimeSessionId",
            "sessionEndpointUrl",
            "mcpSessionId",
            "mcpProtocolVersion",
            "traceId",
            "traceParent",
            "traceState",
            "baggage",
            "contentType",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            runtimeSessionId: "x-amzn-bedrock-agentcore-runtime-session-id",
            sessionEndpointUrl:
              "x-amzn-bedrock-agentcore-runtime-session-endpoint-url",
            mcpSessionId: "mcp-session-id",
            mcpProtocolVersion: "mcp-protocol-version",
            traceId: "x-amzn-trace-id",
            traceParent: "traceparent",
            traceState: "tracestate",
            baggage: "baggage",
            contentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorRetryableConflictException,
      bedrockAgentCoreErrorRuntimeClientError,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const invokeAgentRuntimeCommandOperation = () =>
  ({
    name: "InvokeAgentRuntimeCommand",
    method: "POST",
    path: "/runtimes/:agentRuntimeArn/commands",
    idempotencyTokens: ["runtimeSessionId"],
    rest: {
      status: 200,
      responseCode: "statusCode",
    },
    requestFields: {
      params: Schemas_InvokeAgentRuntimeCommandRequest.mapFields(
        FxStruct_pick(["agentRuntimeArn"]),
      ),
      query: Schemas_InvokeAgentRuntimeCommandRequest.mapFields(
        FxStruct_pick(["accountId", "qualifier"]),
      ),
      headers: Schemas_InvokeAgentRuntimeCommandRequest.mapFields(
        FxStruct_pick([
          "traceId",
          "traceState",
          "traceParent",
          "runtimeSessionId",
          "baggage",
          "contentType",
          "accept",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceState: "tracestate",
          traceParent: "traceparent",
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
          contentType: "Content-Type",
          accept: "Accept",
        }),
      ),
      payload: Schemas_InvokeAgentRuntimeCommandRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_InvokeAgentRuntimeCommandRequest.fields.body,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.body),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_InvokeAgentRuntimeCommandRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeAgentRuntimeCommandResponse.mapFields(
          FxStruct_pick([
            "runtimeSessionId",
            "traceId",
            "traceParent",
            "traceState",
            "baggage",
            "contentType",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            runtimeSessionId: "x-amzn-bedrock-agentcore-runtime-session-id",
            traceId: "x-amzn-trace-id",
            traceParent: "traceparent",
            traceState: "tracestate",
            baggage: "baggage",
            contentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorRetryableConflictException,
      bedrockAgentCoreErrorRuntimeClientError,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const invokeBrowserOperation = () =>
  ({
    name: "InvokeBrowser",
    method: "POST",
    path: "/browsers/:browserIdentifier/sessions/invoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeBrowserRequest.mapFields(
        FxStruct_pick(["browserIdentifier"]),
      ),
      headers: Schemas_InvokeBrowserRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          sessionId: "x-amzn-browser-session-id",
        }),
      ),
      payload: Schemas_InvokeBrowserRequest.mapFields(
        FxStruct_pick(["action"]),
      ),
    },
    input: Schemas_InvokeBrowserRequest,
    output: Schemas_InvokeBrowserResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const invokeCodeInterpreterOperation = () =>
  ({
    name: "InvokeCodeInterpreter",
    method: "POST",
    path: "/code-interpreters/:codeInterpreterIdentifier/tools/invoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeCodeInterpreterRequest.mapFields(
        FxStruct_pick(["codeInterpreterIdentifier"]),
      ),
      headers: Schemas_InvokeCodeInterpreterRequest.mapFields(
        FxStruct_pick(["traceId", "traceParent", "sessionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
          sessionId: "x-amzn-code-interpreter-session-id",
        }),
      ),
      payload: Schemas_InvokeCodeInterpreterRequest.mapFields(
        FxStruct_pick(["name", "arguments"]),
      ),
    },
    input: Schemas_InvokeCodeInterpreterRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeCodeInterpreterResponse.mapFields(
          FxStruct_pick(["sessionId"]),
        ).pipe(
          FxSchema_encodeKeys({
            sessionId: "x-amzn-code-interpreter-session-id",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const invokeHarnessOperation = () =>
  ({
    name: "InvokeHarness",
    method: "POST",
    path: "/harnesses/invoke",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_InvokeHarnessRequest.mapFields(
        FxStruct_pick(["harnessArn", "qualifier"]),
      ),
      headers: Schemas_InvokeHarnessRequest.mapFields(
        FxStruct_pick([
          "traceId",
          "baggage",
          "traceState",
          "runtimeUserId",
          "traceParent",
          "runtimeSessionId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceState: "tracestate",
          runtimeUserId: "X-Amzn-Bedrock-AgentCore-Runtime-User-Id",
          traceParent: "traceparent",
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
        }),
      ),
      payload: Schemas_InvokeHarnessRequest.mapFields(
        FxStruct_pick([
          "maxIterations",
          "tools",
          "skills",
          "systemPrompt",
          "actorId",
          "maxTokens",
          "messages",
          "timeoutSeconds",
          "model",
          "allowedTools",
        ]),
      ),
    },
    input: Schemas_InvokeHarnessRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeHarnessResponse.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
      ),
    ),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorRuntimeClientError,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listABTestsOperation = () =>
  ({
    name: "ListABTests",
    method: "GET",
    path: "/ab-tests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListABTestsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListABTestsRequest,
    output: Schemas_ListABTestsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listActorsOperation = () =>
  ({
    name: "ListActors",
    method: "POST",
    path: "/memories/:memoryId/actors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListActorsInput.mapFields(FxStruct_pick(["memoryId"])),
      payload: Schemas_ListActorsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListActorsInput,
    output: Schemas_ListActorsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listBatchEvaluationsOperation = () =>
  ({
    name: "ListBatchEvaluations",
    method: "GET",
    path: "/evaluations/batch-evaluate",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBatchEvaluationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListBatchEvaluationsRequest,
    output: Schemas_ListBatchEvaluationsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listBrowserSessionsOperation = () =>
  ({
    name: "ListBrowserSessions",
    method: "POST",
    path: "/browsers/:browserIdentifier/sessions/list",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBrowserSessionsRequest.mapFields(
        FxStruct_pick(["browserIdentifier"]),
      ),
      payload: Schemas_ListBrowserSessionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListBrowserSessionsRequest,
    output: Schemas_ListBrowserSessionsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listCodeInterpreterSessionsOperation = () =>
  ({
    name: "ListCodeInterpreterSessions",
    method: "POST",
    path: "/code-interpreters/:codeInterpreterIdentifier/sessions/list",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCodeInterpreterSessionsRequest.mapFields(
        FxStruct_pick(["codeInterpreterIdentifier"]),
      ),
      payload: Schemas_ListCodeInterpreterSessionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListCodeInterpreterSessionsRequest,
    output: Schemas_ListCodeInterpreterSessionsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listEventsOperation = () =>
  ({
    name: "ListEvents",
    method: "POST",
    path: "/memories/:memoryId/actor/:actorId/sessions/:sessionId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEventsInput.mapFields(
        FxStruct_pick(["actorId", "memoryId", "sessionId"]),
      ),
      payload: Schemas_ListEventsInput.mapFields(
        FxStruct_pick(["filter", "includePayloads", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListEventsInput,
    output: Schemas_ListEventsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listMemoryExtractionJobsOperation = () =>
  ({
    name: "ListMemoryExtractionJobs",
    method: "POST",
    path: "/memories/:memoryId/extractionJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMemoryExtractionJobsInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_ListMemoryExtractionJobsInput.mapFields(
        FxStruct_pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListMemoryExtractionJobsInput,
    output: Schemas_ListMemoryExtractionJobsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listMemoryRecordsOperation = () =>
  ({
    name: "ListMemoryRecords",
    method: "POST",
    path: "/memories/:memoryId/memoryRecords",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMemoryRecordsInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_ListMemoryRecordsInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "namespace",
          "namespacePath",
          "memoryStrategyId",
          "metadataFilters",
        ]),
      ),
    },
    input: Schemas_ListMemoryRecordsInput,
    output: Schemas_ListMemoryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listPaymentInstrumentsOperation = () =>
  ({
    name: "ListPaymentInstruments",
    method: "POST",
    path: "/payments/listPaymentInstruments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListPaymentInstrumentsRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_ListPaymentInstrumentsRequest.mapFields(
        FxStruct_pick([
          "paymentConnectorId",
          "nextToken",
          "maxResults",
          "paymentManagerArn",
        ]),
      ),
    },
    input: Schemas_ListPaymentInstrumentsRequest,
    output: Schemas_ListPaymentInstrumentsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listPaymentSessionsOperation = () =>
  ({
    name: "ListPaymentSessions",
    method: "POST",
    path: "/payments/listPaymentSessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListPaymentSessionsRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_ListPaymentSessionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "paymentManagerArn"]),
      ),
    },
    input: Schemas_ListPaymentSessionsRequest,
    output: Schemas_ListPaymentSessionsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    name: "ListRecommendations",
    method: "GET",
    path: "/recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick(["statusFilter", "maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          statusFilter: "status",
        }),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/memories/:memoryId/actor/:actorId/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionsInput.mapFields(
        FxStruct_pick(["actorId", "memoryId"]),
      ),
      payload: Schemas_ListSessionsInput.mapFields(
        FxStruct_pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSessionsInput,
    output: Schemas_ListSessionsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const processPaymentOperation = () =>
  ({
    name: "ProcessPayment",
    method: "POST",
    path: "/payments/processPayment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ProcessPaymentRequest.mapFields(
        FxStruct_pick(["agentName", "userId"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: Schemas_ProcessPaymentRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "paymentSessionId",
          "paymentInstrumentId",
          "paymentInput",
          "paymentManagerArn",
          "paymentType",
        ]),
      ),
    },
    input: Schemas_ProcessPaymentRequest,
    output: Schemas_ProcessPaymentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorSubscriptionRequiredException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const retrieveMemoryRecordsOperation = () =>
  ({
    name: "RetrieveMemoryRecords",
    method: "POST",
    path: "/memories/:memoryId/retrieve",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RetrieveMemoryRecordsInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_RetrieveMemoryRecordsInput.mapFields(
        FxStruct_pick([
          "searchCriteria",
          "nextToken",
          "maxResults",
          "namespace",
          "namespacePath",
        ]),
      ),
    },
    input: Schemas_RetrieveMemoryRecordsInput,
    output: Schemas_RetrieveMemoryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInvalidInputException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const saveBrowserSessionProfileOperation = () =>
  ({
    name: "SaveBrowserSessionProfile",
    method: "PUT",
    path: "/browser-profiles/:profileIdentifier/save",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SaveBrowserSessionProfileRequest.mapFields(
        FxStruct_pick(["profileIdentifier"]),
      ),
      headers: Schemas_SaveBrowserSessionProfileRequest.mapFields(
        FxStruct_pick(["traceId", "traceParent"]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: Schemas_SaveBrowserSessionProfileRequest.mapFields(
        FxStruct_pick(["clientToken", "browserIdentifier", "sessionId"]),
      ),
    },
    input: Schemas_SaveBrowserSessionProfileRequest,
    output: Schemas_SaveBrowserSessionProfileResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const searchRegistryRecordsOperation = () =>
  ({
    name: "SearchRegistryRecords",
    method: "POST",
    path: "/registry-records/search",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchRegistryRecordsRequest.mapFields(
        FxStruct_pick(["maxResults", "searchQuery", "registryIds", "filters"]),
      ),
    },
    input: Schemas_SearchRegistryRecordsRequest,
    output: Schemas_SearchRegistryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const startBatchEvaluationOperation = () =>
  ({
    name: "StartBatchEvaluation",
    method: "POST",
    path: "/evaluations/batch-evaluate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartBatchEvaluationRequest.mapFields(
        FxStruct_pick([
          "insights",
          "clientToken",
          "kmsKeyArn",
          "outputConfig",
          "evaluators",
          "description",
          "dataSourceConfig",
          "evaluationMetadata",
          "batchEvaluationName",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartBatchEvaluationRequest,
    output: Schemas_StartBatchEvaluationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const startBrowserSessionOperation = () =>
  ({
    name: "StartBrowserSession",
    method: "PUT",
    path: "/browsers/:browserIdentifier/sessions/start",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartBrowserSessionRequest.mapFields(
        FxStruct_pick(["browserIdentifier"]),
      ),
      headers: Schemas_StartBrowserSessionRequest.mapFields(
        FxStruct_pick(["traceId", "traceParent"]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: Schemas_StartBrowserSessionRequest.mapFields(
        FxStruct_pick([
          "viewPort",
          "clientToken",
          "sessionTimeoutSeconds",
          "extensions",
          "enterprisePolicies",
          "certificates",
          "name",
          "profileConfiguration",
          "filesystemConfigurations",
          "proxyConfiguration",
        ]),
      ),
    },
    input: Schemas_StartBrowserSessionRequest,
    output: Schemas_StartBrowserSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const startCodeInterpreterSessionOperation = () =>
  ({
    name: "StartCodeInterpreterSession",
    method: "PUT",
    path: "/code-interpreters/:codeInterpreterIdentifier/sessions/start",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["codeInterpreterIdentifier"]),
      ),
      headers: Schemas_StartCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["traceId", "traceParent"]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: Schemas_StartCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick([
          "sessionTimeoutSeconds",
          "certificates",
          "clientToken",
          "name",
          "filesystemConfigurations",
        ]),
      ),
    },
    input: Schemas_StartCodeInterpreterSessionRequest,
    output: Schemas_StartCodeInterpreterSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const startMemoryExtractionJobOperation = () =>
  ({
    name: "StartMemoryExtractionJob",
    method: "POST",
    path: "/memories/:memoryId/extractionJobs/start",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartMemoryExtractionJobInput.mapFields(
        FxStruct_pick(["memoryId"]),
      ),
      payload: Schemas_StartMemoryExtractionJobInput.mapFields(
        FxStruct_pick(["clientToken", "extractionJob"]),
      ),
    },
    input: Schemas_StartMemoryExtractionJobInput,
    output: Schemas_StartMemoryExtractionJobResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const startRecommendationOperation = () =>
  ({
    name: "StartRecommendation",
    method: "POST",
    path: "/recommendations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartRecommendationRequest.mapFields(
        FxStruct_pick([
          "recommendationConfig",
          "kmsKeyArn",
          "clientToken",
          "name",
          "description",
          "type",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartRecommendationRequest,
    output: Schemas_StartRecommendationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const stopBatchEvaluationOperation = () =>
  ({
    name: "StopBatchEvaluation",
    method: "POST",
    path: "/evaluations/batch-evaluate/:batchEvaluationId/stop",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopBatchEvaluationRequest.mapFields(
        FxStruct_pick(["batchEvaluationId"]),
      ),
    },
    input: Schemas_StopBatchEvaluationRequest,
    output: Schemas_StopBatchEvaluationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const stopBrowserSessionOperation = () =>
  ({
    name: "StopBrowserSession",
    method: "PUT",
    path: "/browsers/:browserIdentifier/sessions/stop",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopBrowserSessionRequest.mapFields(
        FxStruct_pick(["browserIdentifier"]),
      ),
      query: Schemas_StopBrowserSessionRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      headers: Schemas_StopBrowserSessionRequest.mapFields(
        FxStruct_pick(["traceId", "traceParent"]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: Schemas_StopBrowserSessionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StopBrowserSessionRequest,
    output: Schemas_StopBrowserSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const stopCodeInterpreterSessionOperation = () =>
  ({
    name: "StopCodeInterpreterSession",
    method: "PUT",
    path: "/code-interpreters/:codeInterpreterIdentifier/sessions/stop",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["codeInterpreterIdentifier"]),
      ),
      query: Schemas_StopCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      headers: Schemas_StopCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["traceId", "traceParent"]),
      ).pipe(
        FxSchema_encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: Schemas_StopCodeInterpreterSessionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StopCodeInterpreterSessionRequest,
    output: Schemas_StopCodeInterpreterSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const stopRuntimeSessionOperation = () =>
  ({
    name: "StopRuntimeSession",
    method: "POST",
    path: "/runtimes/:agentRuntimeArn/stopruntimesession",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
      responseCode: "statusCode",
    },
    requestFields: {
      params: Schemas_StopRuntimeSessionRequest.mapFields(
        FxStruct_pick(["agentRuntimeArn"]),
      ),
      query: Schemas_StopRuntimeSessionRequest.mapFields(
        FxStruct_pick(["qualifier"]),
      ),
      headers: Schemas_StopRuntimeSessionRequest.mapFields(
        FxStruct_pick(["runtimeSessionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
        }),
      ),
      payload: Schemas_StopRuntimeSessionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StopRuntimeSessionRequest,
    output: Schemas_StopRuntimeSessionResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: FxSchema_Undefined,
          headers: {
            "x-amzn-bedrock-agentcore-runtime-session-id":
              FxSchema_toCodecStringTree(
                Schemas_StopRuntimeSessionResponse.fields.runtimeSessionId,
              ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              {},
              FxStruct_renameKeys(response.headers, {
                "x-amzn-bedrock-agentcore-runtime-session-id":
                  "runtimeSessionId",
              }),
            ),
          encode: (value) => ({
            body: undefined,
            headers: FxStruct_renameKeys(value, {
              runtimeSessionId: "x-amzn-bedrock-agentcore-runtime-session-id",
            }),
          }),
        },
      ),
    ),
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorRetryableConflictException,
      bedrockAgentCoreErrorRuntimeClientError,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const updateABTestOperation = () =>
  ({
    name: "UpdateABTest",
    method: "PUT",
    path: "/ab-tests/:abTestId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateABTestRequest.mapFields(
        FxStruct_pick(["abTestId"]),
      ),
      payload: Schemas_UpdateABTestRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "roleArn",
          "executionStatus",
          "name",
          "description",
          "variants",
          "evaluationConfig",
          "gatewayFilter",
        ]),
      ),
    },
    input: Schemas_UpdateABTestRequest,
    output: Schemas_UpdateABTestResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const updateBrowserStreamOperation = () =>
  ({
    name: "UpdateBrowserStream",
    method: "PUT",
    path: "/browsers/:browserIdentifier/sessions/streams/update",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBrowserStreamRequest.mapFields(
        FxStruct_pick(["browserIdentifier"]),
      ),
      query: Schemas_UpdateBrowserStreamRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      payload: Schemas_UpdateBrowserStreamRequest.mapFields(
        FxStruct_pick(["clientToken", "streamUpdate"]),
      ),
    },
    input: Schemas_UpdateBrowserStreamRequest,
    output: Schemas_UpdateBrowserStreamResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

/** Creates multiple memory records in a single batch operation for the specified memory with custom content. */
export const makeBatchCreateMemoryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      batchCreateMemoryRecordsOperation(),
    ),
  );

/** Deletes multiple memory records in a single batch operation from the specified memory. */
export const makeBatchDeleteMemoryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      batchDeleteMemoryRecordsOperation(),
    ),
  );

/** Updates multiple memory records with custom content in a single batch operation within the specified memory. */
export const makeBatchUpdateMemoryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      batchUpdateMemoryRecordsOperation(),
    ),
  );

/** Confirms the user authentication session for obtaining OAuth2.0 tokens for a resource. Success means AWS accepted the request. */
export const makeCompleteResourceTokenAuth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      completeResourceTokenAuthOperation(),
    ),
  );

/** Creates an A/B test for comparing agent configurations. A/B tests split traffic between a control variant and a treatment variant through a gateway, then evaluate performance using online evaluation configurations to determine which variant performs better. */
export const makeCreateABTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createABTestOperation()),
  );

/** Creates an event in an AgentCore Memory resource. Events represent interactions or activities that occur within a session and are associated with specific actors. */
export const makeCreateEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createEventOperation()),
  );

/** Create a new payment instrument for a connector. */
export const makeCreatePaymentInstrument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      createPaymentInstrumentOperation(),
    ),
  );

/** Create a new payment session. */
export const makeCreatePaymentSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createPaymentSessionOperation()),
  );

/** Deletes an A/B test and its associated gateway rules. */
export const makeDeleteABTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteABTestOperation()),
  );

/** Deletes a batch evaluation and its associated results. */
export const makeDeleteBatchEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deleteBatchEvaluationOperation(),
    ),
  );

/** Deletes a session associated with a capacity provider in Amazon Bedrock AgentCore and makes the session unavailable for further use. To delete a capacity provider session, specify both the capacity provider identifier and the session ID. After you delete a session, you cannot restart it. */
export const makeDeleteCapacityProviderSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deleteCapacityProviderSessionOperation(),
    ),
  );

/** Deletes an event from an AgentCore Memory resource. When you delete an event, it is permanently removed. */
export const makeDeleteEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteEventOperation()),
  );

/** Deletes a memory record from an AgentCore Memory resource. When you delete a memory record, it is permanently removed. */
export const makeDeleteMemoryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteMemoryRecordOperation()),
  );

/** Deletes a payment instrument. This is a soft delete operation that preserves the record for audit and compliance purposes. */
export const makeDeletePaymentInstrument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deletePaymentInstrumentOperation(),
    ),
  );

/** Deletes a payment session. This permanently removes the payment session record. */
export const makeDeletePaymentSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deletePaymentSessionOperation()),
  );

/** Deletes a recommendation and its associated results. */
export const makeDeleteRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteRecommendationOperation()),
  );

/** Performs on-demand evaluation of agent traces using a specified evaluator. This synchronous API accepts traces in OpenTelemetry format and returns immediate scoring results with detailed explanations. */
export const makeEvaluate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(evaluateOperation()),
  );

/** Retrieves detailed information about an A/B test, including its configuration, status, and statistical results. */
export const makeGetABTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getABTestOperation()),
  );

/** Retrieves the A2A agent card associated with an AgentCore Runtime agent. */
export const makeGetAgentCard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getAgentCardOperation()),
  );

/** Retrieves detailed information about a batch evaluation, including its status, configuration, results, and any error details. */
export const makeGetBatchEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getBatchEvaluationOperation()),
  );

/** Retrieves detailed information about a specific browser session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, associated streams, and metadata. */
export const makeGetBrowserSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getBrowserSessionOperation()),
  );

/** Retrieves detailed information about a specific code interpreter session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, and metadata. */
export const makeGetCodeInterpreterSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getCodeInterpreterSessionOperation(),
    ),
  );

/** Retrieves information about a specific event in an AgentCore Memory resource. */
export const makeGetEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getEventOperation()),
  );

/** Retrieves a specific memory record from an AgentCore Memory resource. */
export const makeGetMemoryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getMemoryRecordOperation()),
  );

/** Get a payment instrument by ID. */
export const makeGetPaymentInstrument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getPaymentInstrumentOperation()),
  );

/** Get the balance of a payment instrument. */
export const makeGetPaymentInstrumentBalance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getPaymentInstrumentBalanceOperation(),
    ),
  );

/** Get a payment session. */
export const makeGetPaymentSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getPaymentSessionOperation()),
  );

/** Retrieves detailed information about a recommendation, including its configuration, status, and results. */
export const makeGetRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getRecommendationOperation()),
  );

/** Retrieves the API key associated with an API key credential provider. */
export const makeGetResourceApiKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getResourceApiKeyOperation()),
  );

/** Returns the OAuth 2.0 token of the provided resource. */
export const makeGetResourceOauth2Token = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getResourceOauth2TokenOperation(),
    ),
  );

/** Generates authentication tokens for payment providers that use vendor-specific authentication mechanisms. */
export const makeGetResourcePaymentToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getResourcePaymentTokenOperation(),
    ),
  );

/** Obtains a workload access token for agentic workloads not acting on behalf of a user. */
export const makeGetWorkloadAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getWorkloadAccessTokenOperation(),
    ),
  );

/** Obtains a workload access token for agentic workloads acting on behalf of a user, using a JWT token. */
export const makeGetWorkloadAccessTokenForJWT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getWorkloadAccessTokenForJWTOperation(),
    ),
  );

/** Obtains a workload access token for agentic workloads acting on behalf of a user, using the user's ID. */
export const makeGetWorkloadAccessTokenForUserId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getWorkloadAccessTokenForUserIdOperation(),
    ),
  );

/** Submits content directly for ingestion to generate long-term memory records in a AgentCore Memory resource. */
export const makeIngestData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(ingestDataOperation()),
  );

/** Sends a request to an agent or tool hosted in an Amazon Bedrock AgentCore Runtime and receives responses in real-time. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeInvokeAgentRuntime = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(bedrockAgentCoreService)(
        invokeAgentRuntimeOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          response: response.body,
          statusCode: response.status,
        }),
      ),
    ),
  );

/** Executes a command in a runtime session container and streams the output back to the caller. This operation allows you to run shell commands within the agent runtime environment and receive real-time streaming responses including standard output and standard error. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeAgentRuntimeCommand = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService)(
        invokeAgentRuntimeCommandOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("chunk"),
            payload: awsJsonEventPayload(Schemas_ResponseChunk),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("runtimeClientError"),
            payload: awsJsonEventPayload(Schemas_RuntimeClientError),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("serviceQuotaExceededException"),
            payload: awsJsonEventPayload(Schemas_ServiceQuotaExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("throttlingException"),
            payload: awsJsonEventPayload(Schemas_ThrottlingException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("validationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          stream: response.body,
          statusCode: response.status,
        }),
      ),
    ),
  );

/** Invokes an operating system-level action on a browser session in Amazon Bedrock AgentCore. This operation provides direct OS-level control over browser sessions, enabling mouse actions, keyboard input, and screenshots that the WebSocket-based Chrome DevTools Protocol (CDP) cannot handle — such as interacting with print dialogs, context menus, and JavaScript alerts. */
export const makeInvokeBrowser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(invokeBrowserOperation()),
  );

/** Executes code within an active code interpreter session in Amazon Bedrock AgentCore. This operation processes the provided code, runs it in a secure environment, and returns the execution results including output, errors, and generated visualizations. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeCodeInterpreter = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService)(
        invokeCodeInterpreterOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("result"),
            payload: awsJsonEventPayload(Schemas_CodeInterpreterResult),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("serviceQuotaExceededException"),
            payload: awsJsonEventPayload(Schemas_ServiceQuotaExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("throttlingException"),
            payload: awsJsonEventPayload(Schemas_ThrottlingException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("validationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { stream: response.body }),
      ),
    ),
  );

/** Operation to invoke a Harness. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeHarness = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService)(
        invokeHarnessOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(Schemas_HarnessContentBlockDeltaEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockStart"),
            payload: awsJsonEventPayload(Schemas_HarnessContentBlockStartEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockStop"),
            payload: awsJsonEventPayload(Schemas_HarnessContentBlockStopEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("hookEvent"),
            payload: awsJsonEventPayload(Schemas_HarnessHookEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("messageStart"),
            payload: awsJsonEventPayload(Schemas_HarnessMessageStartEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("messageStop"),
            payload: awsJsonEventPayload(Schemas_HarnessMessageStopEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("metadata"),
            payload: awsJsonEventPayload(Schemas_HarnessMetadataEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("runtimeClientError"),
            payload: awsJsonEventPayload(Schemas_RuntimeClientError),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("validationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { stream: response.body }),
      ),
    ),
  );

/** Lists all A/B tests in the account. This call returns one page. Use listABTestsPages to read subsequent pages. */
export const makeListABTests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listABTestsOperation()),
  );

/** Lists all actors in an AgentCore Memory resource. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listActorsPages to read subsequent pages. */
export const makeListActors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listActorsOperation()),
  );

/** Lists all batch evaluations in the account, providing summary information about each evaluation's status and configuration. This call returns one page. Use listBatchEvaluationsPages to read subsequent pages. */
export const makeListBatchEvaluations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listBatchEvaluationsOperation()),
  );

/** Retrieves a list of browser sessions in Amazon Bedrock AgentCore that match the specified criteria. This operation returns summary information about each session, including identifiers, status, and timestamps. */
export const makeListBrowserSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listBrowserSessionsOperation()),
  );

/** Retrieves a list of code interpreter sessions in Amazon Bedrock AgentCore that match the specified criteria. This operation returns summary information about each session, including identifiers, status, and timestamps. */
export const makeListCodeInterpreterSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listCodeInterpreterSessionsOperation(),
    ),
  );

/** Lists events in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listEventsPages to read subsequent pages. */
export const makeListEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listEventsOperation()),
  );

/** Lists all long-term memory extraction jobs that are eligible to be started with optional filtering. This call returns one page. Use listMemoryExtractionJobsPages to read subsequent pages. */
export const makeListMemoryExtractionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listMemoryExtractionJobsOperation(),
    ),
  );

/** Lists memory records in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMemoryRecordsPages to read subsequent pages. */
export const makeListMemoryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listMemoryRecordsOperation()),
  );

/** List payment instruments for a manager. This call returns one page. Use listPaymentInstrumentsPages to read subsequent pages. */
export const makeListPaymentInstruments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listPaymentInstrumentsOperation(),
    ),
  );

/** List payment sessions. This call returns one page. Use listPaymentSessionsPages to read subsequent pages. */
export const makeListPaymentSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listPaymentSessionsOperation()),
  );

/** Lists all recommendations in the account, with optional filtering by status. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listRecommendationsOperation()),
  );

/** Lists sessions in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listSessionsOperation()),
  );

/** Processes a payment using a payment instrument within a payment session. */
export const makeProcessPayment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(processPaymentOperation()),
  );

/** Searches for and retrieves memory records from an AgentCore Memory resource based on specified search criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use retrieveMemoryRecordsPages to read subsequent pages. */
export const makeRetrieveMemoryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      retrieveMemoryRecordsOperation(),
    ),
  );

/** Saves the current state of a browser session as a reusable profile in Amazon Bedrock AgentCore. A browser profile captures persistent browser data such as cookies and local storage from an active session, enabling you to reuse this data in future browser sessions. */
export const makeSaveBrowserSessionProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      saveBrowserSessionProfileOperation(),
    ),
  );

/** Searches for registry records using semantic, lexical, or hybrid queries. Returns metadata for matching records ordered by relevance within the specified registry. */
export const makeSearchRegistryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      searchRegistryRecordsOperation(),
    ),
  );

/** Starts a batch evaluation job that evaluates agent performance across multiple sessions. Batch evaluations pull agent traces from CloudWatch Logs or an existing online evaluation configuration and run specified evaluators and insights against them. */
export const makeStartBatchEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(startBatchEvaluationOperation()),
  );

/** Creates and initializes a browser session in Amazon Bedrock AgentCore. The session enables agents to navigate and interact with web content, extract information from websites, and perform web-based tasks as part of their response generation. */
export const makeStartBrowserSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(startBrowserSessionOperation()),
  );

/** Creates and initializes a code interpreter session in Amazon Bedrock AgentCore. The session enables agents to execute code as part of their response generation, supporting programming languages such as Python for data analysis, visualization, and computation tasks. */
export const makeStartCodeInterpreterSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      startCodeInterpreterSessionOperation(),
    ),
  );

/** Starts a memory extraction job that processes events that failed extraction previously in an AgentCore Memory resource and produces structured memory records. When earlier extraction attempts have left events unprocessed, this job will pick up and extract those as well. */
export const makeStartMemoryExtractionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      startMemoryExtractionJobOperation(),
    ),
  );

/** Starts a recommendation job that analyzes agent traces and generates optimization suggestions for system prompts or tool descriptions to improve agent performance. */
export const makeStartRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(startRecommendationOperation()),
  );

/** Stops a running batch evaluation. Sessions that have already been evaluated retain their results. */
export const makeStopBatchEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(stopBatchEvaluationOperation()),
  );

/** Terminates an active browser session in Amazon Bedrock AgentCore. This operation stops the session, releases associated resources, and makes the session unavailable for further use. */
export const makeStopBrowserSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(stopBrowserSessionOperation()),
  );

/** Terminates an active code interpreter session in Amazon Bedrock AgentCore. This operation stops the session, releases associated resources, and makes the session unavailable for further use. */
export const makeStopCodeInterpreterSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      stopCodeInterpreterSessionOperation(),
    ),
  );

/** Stops a session that is running in an running AgentCore Runtime agent. */
export const makeStopRuntimeSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(stopRuntimeSessionOperation()),
  );

/** Updates an A/B test's configuration, including variants, traffic allocation, evaluation settings, or execution status. */
export const makeUpdateABTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(updateABTestOperation()),
  );

/** Updates a browser stream. To use this operation, you must have permissions to perform the bedrock:UpdateBrowserStream action. */
export const makeUpdateBrowserStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(updateBrowserStreamOperation()),
  );

/** The makeBedrockAgentCoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentCoreClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockAgentCoreService);
    const bindStreamingOperation = aws.bindStreamingOperation(
      bedrockAgentCoreService,
    );
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService);
    const bindOperationPages = aws.bindOperationPages(bedrockAgentCoreService);
    const listABTestsOperationDefinition = listABTestsOperation();
    const listActorsOperationDefinition = listActorsOperation();
    const listBatchEvaluationsOperationDefinition =
      listBatchEvaluationsOperation();
    const listEventsOperationDefinition = listEventsOperation();
    const listMemoryExtractionJobsOperationDefinition =
      listMemoryExtractionJobsOperation();
    const listMemoryRecordsOperationDefinition = listMemoryRecordsOperation();
    const listPaymentInstrumentsOperationDefinition =
      listPaymentInstrumentsOperation();
    const listPaymentSessionsOperationDefinition =
      listPaymentSessionsOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    const listSessionsOperationDefinition = listSessionsOperation();
    const retrieveMemoryRecordsOperationDefinition =
      retrieveMemoryRecordsOperation();
    return {
      /** Creates multiple memory records in a single batch operation for the specified memory with custom content. */
      batchCreateMemoryRecords: bindOperation(
        batchCreateMemoryRecordsOperation(),
      ),
      /** Deletes multiple memory records in a single batch operation from the specified memory. */
      batchDeleteMemoryRecords: bindOperation(
        batchDeleteMemoryRecordsOperation(),
      ),
      /** Updates multiple memory records with custom content in a single batch operation within the specified memory. */
      batchUpdateMemoryRecords: bindOperation(
        batchUpdateMemoryRecordsOperation(),
      ),
      /** Confirms the user authentication session for obtaining OAuth2.0 tokens for a resource. Success means AWS accepted the request. */
      completeResourceTokenAuth: bindOperation(
        completeResourceTokenAuthOperation(),
      ),
      /** Creates an A/B test for comparing agent configurations. A/B tests split traffic between a control variant and a treatment variant through a gateway, then evaluate performance using online evaluation configurations to determine which variant performs better. */
      createABTest: bindOperation(createABTestOperation()),
      /** Creates an event in an AgentCore Memory resource. Events represent interactions or activities that occur within a session and are associated with specific actors. */
      createEvent: bindOperation(createEventOperation()),
      /** Create a new payment instrument for a connector. */
      createPaymentInstrument: bindOperation(
        createPaymentInstrumentOperation(),
      ),
      /** Create a new payment session. */
      createPaymentSession: bindOperation(createPaymentSessionOperation()),
      /** Deletes an A/B test and its associated gateway rules. */
      deleteABTest: bindOperation(deleteABTestOperation()),
      /** Deletes a batch evaluation and its associated results. */
      deleteBatchEvaluation: bindOperation(deleteBatchEvaluationOperation()),
      /** Deletes a session associated with a capacity provider in Amazon Bedrock AgentCore and makes the session unavailable for further use. To delete a capacity provider session, specify both the capacity provider identifier and the session ID. After you delete a session, you cannot restart it. */
      deleteCapacityProviderSession: bindOperation(
        deleteCapacityProviderSessionOperation(),
      ),
      /** Deletes an event from an AgentCore Memory resource. When you delete an event, it is permanently removed. */
      deleteEvent: bindOperation(deleteEventOperation()),
      /** Deletes a memory record from an AgentCore Memory resource. When you delete a memory record, it is permanently removed. */
      deleteMemoryRecord: bindOperation(deleteMemoryRecordOperation()),
      /** Deletes a payment instrument. This is a soft delete operation that preserves the record for audit and compliance purposes. */
      deletePaymentInstrument: bindOperation(
        deletePaymentInstrumentOperation(),
      ),
      /** Deletes a payment session. This permanently removes the payment session record. */
      deletePaymentSession: bindOperation(deletePaymentSessionOperation()),
      /** Deletes a recommendation and its associated results. */
      deleteRecommendation: bindOperation(deleteRecommendationOperation()),
      /** Performs on-demand evaluation of agent traces using a specified evaluator. This synchronous API accepts traces in OpenTelemetry format and returns immediate scoring results with detailed explanations. */
      evaluate: bindOperation(evaluateOperation()),
      /** Retrieves detailed information about an A/B test, including its configuration, status, and statistical results. */
      getABTest: bindOperation(getABTestOperation()),
      /** Retrieves the A2A agent card associated with an AgentCore Runtime agent. */
      getAgentCard: bindOperation(getAgentCardOperation()),
      /** Retrieves detailed information about a batch evaluation, including its status, configuration, results, and any error details. */
      getBatchEvaluation: bindOperation(getBatchEvaluationOperation()),
      /** Retrieves detailed information about a specific browser session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, associated streams, and metadata. */
      getBrowserSession: bindOperation(getBrowserSessionOperation()),
      /** Retrieves detailed information about a specific code interpreter session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, and metadata. */
      getCodeInterpreterSession: bindOperation(
        getCodeInterpreterSessionOperation(),
      ),
      /** Retrieves information about a specific event in an AgentCore Memory resource. */
      getEvent: bindOperation(getEventOperation()),
      /** Retrieves a specific memory record from an AgentCore Memory resource. */
      getMemoryRecord: bindOperation(getMemoryRecordOperation()),
      /** Get a payment instrument by ID. */
      getPaymentInstrument: bindOperation(getPaymentInstrumentOperation()),
      /** Get the balance of a payment instrument. */
      getPaymentInstrumentBalance: bindOperation(
        getPaymentInstrumentBalanceOperation(),
      ),
      /** Get a payment session. */
      getPaymentSession: bindOperation(getPaymentSessionOperation()),
      /** Retrieves detailed information about a recommendation, including its configuration, status, and results. */
      getRecommendation: bindOperation(getRecommendationOperation()),
      /** Retrieves the API key associated with an API key credential provider. */
      getResourceApiKey: bindOperation(getResourceApiKeyOperation()),
      /** Returns the OAuth 2.0 token of the provided resource. */
      getResourceOauth2Token: bindOperation(getResourceOauth2TokenOperation()),
      /** Generates authentication tokens for payment providers that use vendor-specific authentication mechanisms. */
      getResourcePaymentToken: bindOperation(
        getResourcePaymentTokenOperation(),
      ),
      /** Obtains a workload access token for agentic workloads not acting on behalf of a user. */
      getWorkloadAccessToken: bindOperation(getWorkloadAccessTokenOperation()),
      /** Obtains a workload access token for agentic workloads acting on behalf of a user, using a JWT token. */
      getWorkloadAccessTokenForJWT: bindOperation(
        getWorkloadAccessTokenForJWTOperation(),
      ),
      /** Obtains a workload access token for agentic workloads acting on behalf of a user, using the user's ID. */
      getWorkloadAccessTokenForUserId: bindOperation(
        getWorkloadAccessTokenForUserIdOperation(),
      ),
      /** Submits content directly for ingestion to generate long-term memory records in a AgentCore Memory resource. */
      ingestData: bindOperation(ingestDataOperation()),
      /** Sends a request to an agent or tool hosted in an Amazon Bedrock AgentCore Runtime and receives responses in real-time. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      invokeAgentRuntime: FxFunction_flow(
        bindStreamingOperation(invokeAgentRuntimeOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            response: response.body,
            statusCode: response.status,
          }),
        ),
      ),
      /** Executes a command in a runtime session container and streams the output back to the caller. This operation allows you to run shell commands within the agent runtime environment and receive real-time streaming responses including standard output and standard error. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeAgentRuntimeCommand: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeAgentRuntimeCommandOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("chunk"),
              payload: awsJsonEventPayload(Schemas_ResponseChunk),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("runtimeClientError"),
              payload: awsJsonEventPayload(Schemas_RuntimeClientError),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("serviceQuotaExceededException"),
              payload: awsJsonEventPayload(
                Schemas_ServiceQuotaExceededException,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("throttlingException"),
              payload: awsJsonEventPayload(Schemas_ThrottlingException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("validationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            stream: response.body,
            statusCode: response.status,
          }),
        ),
      ),
      /** Invokes an operating system-level action on a browser session in Amazon Bedrock AgentCore. This operation provides direct OS-level control over browser sessions, enabling mouse actions, keyboard input, and screenshots that the WebSocket-based Chrome DevTools Protocol (CDP) cannot handle — such as interacting with print dialogs, context menus, and JavaScript alerts. */
      invokeBrowser: bindOperation(invokeBrowserOperation()),
      /** Executes code within an active code interpreter session in Amazon Bedrock AgentCore. This operation processes the provided code, runs it in a secure environment, and returns the execution results including output, errors, and generated visualizations. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeCodeInterpreter: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeCodeInterpreterOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("result"),
              payload: awsJsonEventPayload(Schemas_CodeInterpreterResult),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("serviceQuotaExceededException"),
              payload: awsJsonEventPayload(
                Schemas_ServiceQuotaExceededException,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("throttlingException"),
              payload: awsJsonEventPayload(Schemas_ThrottlingException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("validationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { stream: response.body }),
        ),
      ),
      /** Operation to invoke a Harness. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeHarness: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeHarnessOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockDelta"),
              payload: awsJsonEventPayload(
                Schemas_HarnessContentBlockDeltaEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockStart"),
              payload: awsJsonEventPayload(
                Schemas_HarnessContentBlockStartEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockStop"),
              payload: awsJsonEventPayload(
                Schemas_HarnessContentBlockStopEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("hookEvent"),
              payload: awsJsonEventPayload(Schemas_HarnessHookEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("messageStart"),
              payload: awsJsonEventPayload(Schemas_HarnessMessageStartEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("messageStop"),
              payload: awsJsonEventPayload(Schemas_HarnessMessageStopEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("metadata"),
              payload: awsJsonEventPayload(Schemas_HarnessMetadataEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("runtimeClientError"),
              payload: awsJsonEventPayload(Schemas_RuntimeClientError),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("validationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { stream: response.body }),
        ),
      ),
      /** Lists all A/B tests in the account. This call returns one page. Use listABTestsPages to read subsequent pages. */
      listABTests: bindOperation(listABTestsOperationDefinition),
      /** Lists all actors in an AgentCore Memory resource. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listActorsPages to read subsequent pages. */
      listActors: bindOperation(listActorsOperationDefinition),
      /** Lists all batch evaluations in the account, providing summary information about each evaluation's status and configuration. This call returns one page. Use listBatchEvaluationsPages to read subsequent pages. */
      listBatchEvaluations: bindOperation(
        listBatchEvaluationsOperationDefinition,
      ),
      /** Retrieves a list of browser sessions in Amazon Bedrock AgentCore that match the specified criteria. This operation returns summary information about each session, including identifiers, status, and timestamps. */
      listBrowserSessions: bindOperation(listBrowserSessionsOperation()),
      /** Retrieves a list of code interpreter sessions in Amazon Bedrock AgentCore that match the specified criteria. This operation returns summary information about each session, including identifiers, status, and timestamps. */
      listCodeInterpreterSessions: bindOperation(
        listCodeInterpreterSessionsOperation(),
      ),
      /** Lists events in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listEventsPages to read subsequent pages. */
      listEvents: bindOperation(listEventsOperationDefinition),
      /** Lists all long-term memory extraction jobs that are eligible to be started with optional filtering. This call returns one page. Use listMemoryExtractionJobsPages to read subsequent pages. */
      listMemoryExtractionJobs: bindOperation(
        listMemoryExtractionJobsOperationDefinition,
      ),
      /** Lists memory records in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMemoryRecordsPages to read subsequent pages. */
      listMemoryRecords: bindOperation(listMemoryRecordsOperationDefinition),
      /** List payment instruments for a manager. This call returns one page. Use listPaymentInstrumentsPages to read subsequent pages. */
      listPaymentInstruments: bindOperation(
        listPaymentInstrumentsOperationDefinition,
      ),
      /** List payment sessions. This call returns one page. Use listPaymentSessionsPages to read subsequent pages. */
      listPaymentSessions: bindOperation(
        listPaymentSessionsOperationDefinition,
      ),
      /** Lists all recommendations in the account, with optional filtering by status. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** Lists sessions in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSessionsPages to read subsequent pages. */
      listSessions: bindOperation(listSessionsOperationDefinition),
      /** Processes a payment using a payment instrument within a payment session. */
      processPayment: bindOperation(processPaymentOperation()),
      /** Searches for and retrieves memory records from an AgentCore Memory resource based on specified search criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use retrieveMemoryRecordsPages to read subsequent pages. */
      retrieveMemoryRecords: bindOperation(
        retrieveMemoryRecordsOperationDefinition,
      ),
      /** Saves the current state of a browser session as a reusable profile in Amazon Bedrock AgentCore. A browser profile captures persistent browser data such as cookies and local storage from an active session, enabling you to reuse this data in future browser sessions. */
      saveBrowserSessionProfile: bindOperation(
        saveBrowserSessionProfileOperation(),
      ),
      /** Searches for registry records using semantic, lexical, or hybrid queries. Returns metadata for matching records ordered by relevance within the specified registry. */
      searchRegistryRecords: bindOperation(searchRegistryRecordsOperation()),
      /** Starts a batch evaluation job that evaluates agent performance across multiple sessions. Batch evaluations pull agent traces from CloudWatch Logs or an existing online evaluation configuration and run specified evaluators and insights against them. */
      startBatchEvaluation: bindOperation(startBatchEvaluationOperation()),
      /** Creates and initializes a browser session in Amazon Bedrock AgentCore. The session enables agents to navigate and interact with web content, extract information from websites, and perform web-based tasks as part of their response generation. */
      startBrowserSession: bindOperation(startBrowserSessionOperation()),
      /** Creates and initializes a code interpreter session in Amazon Bedrock AgentCore. The session enables agents to execute code as part of their response generation, supporting programming languages such as Python for data analysis, visualization, and computation tasks. */
      startCodeInterpreterSession: bindOperation(
        startCodeInterpreterSessionOperation(),
      ),
      /** Starts a memory extraction job that processes events that failed extraction previously in an AgentCore Memory resource and produces structured memory records. When earlier extraction attempts have left events unprocessed, this job will pick up and extract those as well. */
      startMemoryExtractionJob: bindOperation(
        startMemoryExtractionJobOperation(),
      ),
      /** Starts a recommendation job that analyzes agent traces and generates optimization suggestions for system prompts or tool descriptions to improve agent performance. */
      startRecommendation: bindOperation(startRecommendationOperation()),
      /** Stops a running batch evaluation. Sessions that have already been evaluated retain their results. */
      stopBatchEvaluation: bindOperation(stopBatchEvaluationOperation()),
      /** Terminates an active browser session in Amazon Bedrock AgentCore. This operation stops the session, releases associated resources, and makes the session unavailable for further use. */
      stopBrowserSession: bindOperation(stopBrowserSessionOperation()),
      /** Terminates an active code interpreter session in Amazon Bedrock AgentCore. This operation stops the session, releases associated resources, and makes the session unavailable for further use. */
      stopCodeInterpreterSession: bindOperation(
        stopCodeInterpreterSessionOperation(),
      ),
      /** Stops a session that is running in an running AgentCore Runtime agent. */
      stopRuntimeSession: bindOperation(stopRuntimeSessionOperation()),
      /** Updates an A/B test's configuration, including variants, traffic allocation, evaluation settings, or execution status. */
      updateABTest: bindOperation(updateABTestOperation()),
      /** Updates a browser stream. To use this operation, you must have permissions to perform the bedrock:UpdateBrowserStream action. */
      updateBrowserStream: bindOperation(updateBrowserStreamOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listABTestsPages: bindOperationPages(listABTestsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listActorsPages: bindOperationPages(listActorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBatchEvaluationsPages: bindOperationPages(
        listBatchEvaluationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventsPages: bindOperationPages(listEventsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMemoryExtractionJobsPages: bindOperationPages(
        listMemoryExtractionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMemoryRecordsPages: bindOperationPages(
        listMemoryRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPaymentInstrumentsPages: bindOperationPages(
        listPaymentInstrumentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPaymentSessionsPages: bindOperationPages(
        listPaymentSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsPages: bindOperationPages(
        listRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      retrieveMemoryRecordsPages: bindOperationPages(
        retrieveMemoryRecordsOperationDefinition,
      ),
    };
  },
);
