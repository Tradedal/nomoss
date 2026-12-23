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
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  asText,
  Empty,
  encodeToWithHeaders,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys,
  encodeTo,
  Literal,
  Struct,
  toCodecStringTree,
  toTaggedUnion,
  Undefined,
  Union,
} from "effect/Schema";
import { forbidden, transform } from "effect/SchemaGetter";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AccessDeniedException,
  AuthorizePaymentIntentRequest,
  AuthorizePaymentIntentResponseContent,
  BatchCreateMemoryRecordsInput,
  BatchCreateMemoryRecordsResponseContent,
  BatchDeleteMemoryRecordsInput,
  BatchDeleteMemoryRecordsResponseContent,
  BatchUpdateMemoryRecordsInput,
  BatchUpdateMemoryRecordsResponseContent,
  CancelPaymentIntentRequest,
  CancelPaymentIntentResponseContent,
  CapturePaymentIntentRequest,
  CapturePaymentIntentResponseContent,
  CodeInterpreterResult,
  CompleteResourceTokenAuthRequest,
  ConflictException,
  CreateABTestRequest,
  CreateABTestResponseContent,
  CreateBuyerApprovalUrlRequest,
  CreateBuyerApprovalUrlResponseContent,
  CreateEventInput,
  CreateEventResponseContent,
  CreatePaymentInstrumentRequest,
  CreatePaymentInstrumentResponseContent,
  CreatePaymentIntentRequest,
  CreatePaymentIntentResponseContent,
  CreatePaymentSessionRequest,
  CreatePaymentSessionResponseContent,
  DeleteABTestRequest,
  DeleteABTestResponseContent,
  DeleteBatchEvaluationRequest,
  DeleteBatchEvaluationResponseContent,
  DeleteCapacityProviderSessionRequest,
  DeleteCapacityProviderSessionResponseContent,
  DeleteDatasetGenerationRequest,
  DeleteDatasetGenerationResponseContent,
  DeleteEventInput,
  DeleteEventResponseContent,
  DeleteMemoryRecordInput,
  DeleteMemoryRecordResponseContent,
  DeletePaymentInstrumentRequest,
  DeletePaymentInstrumentResponseContent,
  DeletePaymentSessionRequest,
  DeletePaymentSessionResponseContent,
  DeleteRecommendationRequest,
  DeleteRecommendationResponseContent,
  DuplicateIdException,
  EvaluateRequest,
  EvaluateResponseContent,
  GetABTestRequest,
  GetABTestResponseContent,
  GetAgentCardRequest,
  GetAgentCardResponse,
  GetAgentInsightRequest,
  GetAgentInsightResponseContent,
  GetBatchEvaluationRequest,
  GetBatchEvaluationResponseContent,
  GetBrowserSessionRequest,
  GetBrowserSessionResponseContent,
  GetCodeInterpreterSessionRequest,
  GetCodeInterpreterSessionResponseContent,
  GetDatasetGenerationRequest,
  GetDatasetGenerationResponseContent,
  GetEventInput,
  GetEventResponseContent,
  GetMemoryRecordInput,
  GetMemoryRecordResponseContent,
  GetPaymentInstrumentBalanceRequest,
  GetPaymentInstrumentBalanceResponseContent,
  GetPaymentInstrumentRequest,
  GetPaymentInstrumentResponseContent,
  GetPaymentIntentRequest,
  GetPaymentIntentResponseContent,
  GetPaymentSessionRequest,
  GetPaymentSessionResponseContent,
  GetRecommendationRequest,
  GetRecommendationResponseContent,
  GetResourceApiKeyRequest,
  GetResourceApiKeyResponseContent,
  GetResourceOauth2TokenRequest,
  GetResourceOauth2TokenResponseContent,
  GetResourcePaymentTokenRequest,
  GetResourcePaymentTokenResponseContent,
  GetWorkloadAccessTokenForJWTRequest,
  GetWorkloadAccessTokenForJWTResponseContent,
  GetWorkloadAccessTokenForUserIdRequest,
  GetWorkloadAccessTokenForUserIdResponseContent,
  GetWorkloadAccessTokenRequest,
  GetWorkloadAccessTokenResponseContent,
  HarnessContentBlockDeltaEvent,
  HarnessContentBlockStartEvent,
  HarnessContentBlockStopEvent,
  HarnessHookEvent,
  HarnessMessageStartEvent,
  HarnessMessageStopEvent,
  HarnessMetadataEvent,
  IngestDataInput,
  IngestDataResponseContent,
  InitiatePaymentIntentRequest,
  InitiatePaymentIntentResponseContent,
  InternalServerException,
  InvalidInputException,
  InvokeAgentRuntimeCommandRequest,
  InvokeAgentRuntimeCommandResponse,
  InvokeAgentRuntimeRequest,
  InvokeAgentRuntimeResponse,
  InvokeBrowserRequest,
  InvokeBrowserResponseContent,
  InvokeCodeInterpreterRequest,
  InvokeCodeInterpreterResponse,
  InvokeHarnessRequest,
  InvokeHarnessResponse,
  InvokeWebSearchInput,
  InvokeWebSearchResponseContent,
  ListABTestsRequest,
  ListABTestsResponseContent,
  ListActorsInput,
  ListActorsResponseContent,
  ListAgentInsightsRequest,
  ListAgentInsightsResponseContent,
  ListBatchEvaluationsRequest,
  ListBatchEvaluationsResponseContent,
  ListBrowserSessionsRequest,
  ListBrowserSessionsResponseContent,
  ListCodeInterpreterSessionsRequest,
  ListCodeInterpreterSessionsResponseContent,
  ListDatasetGenerationsRequest,
  ListDatasetGenerationsResponseContent,
  ListEventsInput,
  ListEventsResponseContent,
  ListMemoryExtractionJobsInput,
  ListMemoryExtractionJobsResponseContent,
  ListMemoryRecordsInput,
  ListMemoryRecordsResponseContent,
  ListPaymentInstrumentsRequest,
  ListPaymentInstrumentsResponseContent,
  ListPaymentSessionsRequest,
  ListPaymentSessionsResponseContent,
  ListRecommendationsRequest,
  ListRecommendationsResponseContent,
  ListSessionsInput,
  ListSessionsResponseContent,
  ProcessPaymentRequest,
  ProcessPaymentResponseContent,
  ResourceNotFoundException,
  ResponseChunk,
  RetrieveMemoryRecordsInput,
  RetrieveMemoryRecordsResponseContent,
  RetryableConflictException,
  RuntimeClientError,
  SaveBrowserSessionProfileRequest,
  SaveBrowserSessionProfileResponseContent,
  SearchRegistryRecordsRequest,
  SearchRegistryRecordsResponseContent,
  ServiceException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartBatchEvaluationRequest,
  StartBatchEvaluationResponseContent,
  StartBrowserSessionRequest,
  StartBrowserSessionResponseContent,
  StartCodeInterpreterSessionRequest,
  StartCodeInterpreterSessionResponseContent,
  StartDatasetGenerationRequest,
  StartDatasetGenerationResponseContent,
  StartMemoryExtractionJobInput,
  StartMemoryExtractionJobResponseContent,
  StartRecommendationRequest,
  StartRecommendationResponseContent,
  StopBatchEvaluationRequest,
  StopBatchEvaluationResponseContent,
  StopBrowserSessionRequest,
  StopBrowserSessionResponseContent,
  StopCodeInterpreterSessionRequest,
  StopCodeInterpreterSessionResponseContent,
  StopRuntimeSessionRequest,
  StopRuntimeSessionResponse,
  SubscriptionRequiredException,
  ThrottledException,
  ThrottlingException,
  UnauthorizedException,
  UpdateABTestRequest,
  UpdateABTestResponseContent,
  UpdateAgentInsightRequest,
  UpdateAgentInsightResponseContent,
  UpdateBrowserStreamRequest,
  UpdateBrowserStreamResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const bedrockAgentCoreErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const bedrockAgentCoreErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bedrockAgentCoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bedrockAgentCoreErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const bedrockAgentCoreErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const bedrockAgentCoreErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
};

const bedrockAgentCoreErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const bedrockAgentCoreErrorThrottledException = {
  name: "ThrottledException",
  retryable: null,
  schema: ThrottledException,
};

const bedrockAgentCoreErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const bedrockAgentCoreErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const bedrockAgentCoreErrorRetryableConflictException = {
  name: "RetryableConflictException",
  retryable: {},
  schema: RetryableConflictException,
};

const bedrockAgentCoreErrorSubscriptionRequiredException = {
  name: "SubscriptionRequiredException",
  retryable: null,
  schema: SubscriptionRequiredException,
};

const bedrockAgentCoreErrorDuplicateIdException = {
  name: "DuplicateIdException",
  retryable: null,
  schema: DuplicateIdException,
};

const bedrockAgentCoreErrorRuntimeClientError = {
  name: "RuntimeClientError",
  retryable: null,
  schema: RuntimeClientError,
};

const bedrockAgentCoreErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const authorizePaymentIntentOperation = () =>
  ({
    name: "AuthorizePaymentIntent",
    method: "POST",
    path: "/payments/authorizePaymentIntent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: AuthorizePaymentIntentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: AuthorizePaymentIntentRequest.mapFields(
        pick([
          "paymentIntentId",
          "clientToken",
          "partnerCallbackResult",
          "paymentManagerArn",
        ]),
      ),
    },
    input: AuthorizePaymentIntentRequest,
    output: AuthorizePaymentIntentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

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
      params: BatchCreateMemoryRecordsInput.mapFields(pick(["memoryId"])),
      payload: BatchCreateMemoryRecordsInput.mapFields(
        pick(["records", "clientToken", "recordExpirySpecification"]),
      ),
    },
    input: BatchCreateMemoryRecordsInput,
    output: BatchCreateMemoryRecordsResponseContent,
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
      params: BatchDeleteMemoryRecordsInput.mapFields(pick(["memoryId"])),
      payload: BatchDeleteMemoryRecordsInput.mapFields(pick(["records"])),
    },
    input: BatchDeleteMemoryRecordsInput,
    output: BatchDeleteMemoryRecordsResponseContent,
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
      params: BatchUpdateMemoryRecordsInput.mapFields(pick(["memoryId"])),
      payload: BatchUpdateMemoryRecordsInput.mapFields(
        pick(["records", "recordExpirySpecification"]),
      ),
    },
    input: BatchUpdateMemoryRecordsInput,
    output: BatchUpdateMemoryRecordsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const cancelPaymentIntentOperation = () =>
  ({
    name: "CancelPaymentIntent",
    method: "POST",
    path: "/payments/cancelPaymentIntent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CancelPaymentIntentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: CancelPaymentIntentRequest.mapFields(
        pick(["paymentIntentId", "clientToken", "paymentManagerArn"]),
      ),
    },
    input: CancelPaymentIntentRequest,
    output: CancelPaymentIntentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const capturePaymentIntentOperation = () =>
  ({
    name: "CapturePaymentIntent",
    method: "POST",
    path: "/payments/capturePaymentIntent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CapturePaymentIntentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: CapturePaymentIntentRequest.mapFields(
        pick([
          "paymentIntentId",
          "clientToken",
          "paymentManagerArn",
          "captureAmount",
        ]),
      ),
    },
    input: CapturePaymentIntentRequest,
    output: CapturePaymentIntentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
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
      payload: CompleteResourceTokenAuthRequest.mapFields(
        pick(["userIdentifier", "sessionUri"]),
      ),
    },
    input: CompleteResourceTokenAuthRequest,
    output: Empty(200),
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
      payload: CreateABTestRequest.mapFields(
        pick([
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
    input: CreateABTestRequest,
    output: CreateABTestResponseContent,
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

const createBuyerApprovalUrlOperation = () =>
  ({
    name: "CreateBuyerApprovalUrl",
    method: "POST",
    path: "/payments/createBuyerApprovalUrl",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      headers: CreateBuyerApprovalUrlRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: CreateBuyerApprovalUrlRequest.mapFields(
        pick([
          "paymentIntentId",
          "clientToken",
          "paymentManagerArn",
          "parentOrigin",
        ]),
      ),
    },
    input: CreateBuyerApprovalUrlRequest,
    output: CreateBuyerApprovalUrlResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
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
      params: CreateEventInput.mapFields(pick(["memoryId"])),
      payload: CreateEventInput.mapFields(
        pick([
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
    input: CreateEventInput,
    output: CreateEventResponseContent,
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
      headers: CreatePaymentInstrumentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: CreatePaymentInstrumentRequest.mapFields(
        pick([
          "paymentConnectorId",
          "clientToken",
          "paymentInstrumentType",
          "paymentManagerArn",
          "paymentInstrumentDetails",
        ]),
      ),
    },
    input: CreatePaymentInstrumentRequest,
    output: CreatePaymentInstrumentResponseContent,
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

const createPaymentIntentOperation = () =>
  ({
    name: "CreatePaymentIntent",
    method: "POST",
    path: "/payments/createPaymentIntent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      headers: CreatePaymentIntentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: CreatePaymentIntentRequest.mapFields(
        pick([
          "paymentConnectorId",
          "captureStrategy",
          "clientToken",
          "checkoutDetails",
          "paymentManagerArn",
        ]),
      ),
    },
    input: CreatePaymentIntentRequest,
    output: CreatePaymentIntentResponseContent,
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
      headers: CreatePaymentSessionRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: CreatePaymentSessionRequest.mapFields(
        pick([
          "clientToken",
          "paymentManagerArn",
          "limits",
          "expiryTimeInMinutes",
        ]),
      ),
    },
    input: CreatePaymentSessionRequest,
    output: CreatePaymentSessionResponseContent,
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
      params: DeleteABTestRequest.mapFields(pick(["abTestId"])),
    },
    input: DeleteABTestRequest,
    output: DeleteABTestResponseContent,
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
      params: DeleteBatchEvaluationRequest.mapFields(
        pick(["batchEvaluationId"]),
      ),
    },
    input: DeleteBatchEvaluationRequest,
    output: DeleteBatchEvaluationResponseContent,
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
      params: DeleteCapacityProviderSessionRequest.mapFields(
        pick(["capacityProviderId", "sessionId"]),
      ),
    },
    input: DeleteCapacityProviderSessionRequest,
    output: DeleteCapacityProviderSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const deleteDatasetGenerationOperation = () =>
  ({
    name: "DeleteDatasetGeneration",
    method: "DELETE",
    path: "/datasets/:datasetId/generations/:generationId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDatasetGenerationRequest.mapFields(
        pick(["generationId", "datasetId"]),
      ),
    },
    input: DeleteDatasetGenerationRequest,
    output: DeleteDatasetGenerationResponseContent,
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

const deleteEventOperation = () =>
  ({
    name: "DeleteEvent",
    method: "DELETE",
    path: "/memories/:memoryId/actor/:actorId/sessions/:sessionId/events/:eventId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEventInput.mapFields(
        pick(["eventId", "actorId", "memoryId", "sessionId"]),
      ),
    },
    input: DeleteEventInput,
    output: DeleteEventResponseContent,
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
      params: DeleteMemoryRecordInput.mapFields(
        pick(["memoryId", "memoryRecordId"]),
      ),
      query: DeleteMemoryRecordInput.mapFields(pick(["namespace"])),
    },
    input: DeleteMemoryRecordInput,
    output: DeleteMemoryRecordResponseContent,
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
      headers: DeletePaymentInstrumentRequest.mapFields(pick(["userId"])).pipe(
        encodeKeys({
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: DeletePaymentInstrumentRequest.mapFields(
        pick([
          "paymentConnectorId",
          "paymentInstrumentId",
          "paymentManagerArn",
        ]),
      ),
    },
    input: DeletePaymentInstrumentRequest,
    output: DeletePaymentInstrumentResponseContent,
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
      headers: DeletePaymentSessionRequest.mapFields(pick(["userId"])).pipe(
        encodeKeys({
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: DeletePaymentSessionRequest.mapFields(
        pick(["paymentSessionId", "paymentManagerArn"]),
      ),
    },
    input: DeletePaymentSessionRequest,
    output: DeletePaymentSessionResponseContent,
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
      params: DeleteRecommendationRequest.mapFields(pick(["recommendationId"])),
    },
    input: DeleteRecommendationRequest,
    output: DeleteRecommendationResponseContent,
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
      params: EvaluateRequest.mapFields(pick(["evaluatorId"])),
      payload: EvaluateRequest.mapFields(
        pick([
          "evaluationInput",
          "evaluationReferenceInputs",
          "evaluationTarget",
        ]),
      ),
    },
    input: EvaluateRequest,
    output: EvaluateResponseContent,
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
      params: GetABTestRequest.mapFields(pick(["abTestId"])),
    },
    input: GetABTestRequest,
    output: GetABTestResponseContent,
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
      params: GetAgentCardRequest.mapFields(pick(["agentRuntimeArn"])),
      query: GetAgentCardRequest.mapFields(pick(["qualifier"])),
      headers: GetAgentCardRequest.mapFields(pick(["runtimeSessionId"])).pipe(
        encodeKeys({
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
        }),
      ),
    },
    input: GetAgentCardRequest,
    output: GetAgentCardResponse.pipe(
      encodeToWithHeaders(
        {
          body: GetAgentCardResponse.fields.agentCard,
          headers: {
            "x-amzn-bedrock-agentcore-runtime-session-id": toCodecStringTree(
              GetAgentCardResponse.fields.runtimeSessionId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              { agentCard: response.body },
              renameKeys(response.headers, {
                "x-amzn-bedrock-agentcore-runtime-session-id":
                  "runtimeSessionId",
              }),
            ),
          encode: (value) => ({
            body: value.agentCard,
            headers: renameKeys(value, {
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

const getAgentInsightOperation = () =>
  ({
    name: "GetAgentInsight",
    method: "GET",
    path: "/agentinsights/:agentInsightId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentInsightRequest.mapFields(pick(["agentInsightId"])),
      query: GetAgentInsightRequest.mapFields(pick(["applicationName"])),
    },
    input: GetAgentInsightRequest,
    output: GetAgentInsightResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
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
      params: GetBatchEvaluationRequest.mapFields(pick(["batchEvaluationId"])),
    },
    input: GetBatchEvaluationRequest,
    output: GetBatchEvaluationResponseContent,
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
      params: GetBrowserSessionRequest.mapFields(pick(["browserIdentifier"])),
      query: GetBrowserSessionRequest.mapFields(pick(["sessionId"])),
    },
    input: GetBrowserSessionRequest,
    output: GetBrowserSessionResponseContent,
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
      params: GetCodeInterpreterSessionRequest.mapFields(
        pick(["codeInterpreterIdentifier"]),
      ),
      query: GetCodeInterpreterSessionRequest.mapFields(pick(["sessionId"])),
    },
    input: GetCodeInterpreterSessionRequest,
    output: GetCodeInterpreterSessionResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getDatasetGenerationOperation = () =>
  ({
    name: "GetDatasetGeneration",
    method: "GET",
    path: "/datasets/:datasetId/generations/:generationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDatasetGenerationRequest.mapFields(
        pick(["generationId", "datasetId"]),
      ),
    },
    input: GetDatasetGenerationRequest,
    output: GetDatasetGenerationResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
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
      params: GetEventInput.mapFields(
        pick(["eventId", "actorId", "memoryId", "sessionId"]),
      ),
    },
    input: GetEventInput,
    output: GetEventResponseContent,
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
      params: GetMemoryRecordInput.mapFields(
        pick(["memoryId", "memoryRecordId"]),
      ),
      query: GetMemoryRecordInput.mapFields(pick(["namespace"])),
    },
    input: GetMemoryRecordInput,
    output: GetMemoryRecordResponseContent,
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
      headers: GetPaymentInstrumentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: GetPaymentInstrumentRequest.mapFields(
        pick([
          "paymentConnectorId",
          "paymentInstrumentId",
          "paymentManagerArn",
        ]),
      ),
    },
    input: GetPaymentInstrumentRequest,
    output: GetPaymentInstrumentResponseContent,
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
      headers: GetPaymentInstrumentBalanceRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: GetPaymentInstrumentBalanceRequest.mapFields(
        pick([
          "paymentConnectorId",
          "chain",
          "paymentInstrumentId",
          "paymentManagerArn",
          "token",
        ]),
      ),
    },
    input: GetPaymentInstrumentBalanceRequest,
    output: GetPaymentInstrumentBalanceResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const getPaymentIntentOperation = () =>
  ({
    name: "GetPaymentIntent",
    method: "POST",
    path: "/payments/getPaymentIntent",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: GetPaymentIntentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: GetPaymentIntentRequest.mapFields(
        pick(["paymentIntentId", "paymentManagerArn"]),
      ),
    },
    input: GetPaymentIntentRequest,
    output: GetPaymentIntentResponseContent,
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
      headers: GetPaymentSessionRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: GetPaymentSessionRequest.mapFields(
        pick(["paymentSessionId", "paymentManagerArn"]),
      ),
    },
    input: GetPaymentSessionRequest,
    output: GetPaymentSessionResponseContent,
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
      params: GetRecommendationRequest.mapFields(pick(["recommendationId"])),
    },
    input: GetRecommendationRequest,
    output: GetRecommendationResponseContent,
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
      payload: GetResourceApiKeyRequest.mapFields(
        pick(["workloadIdentityToken", "resourceCredentialProviderName"]),
      ),
    },
    input: GetResourceApiKeyRequest,
    output: GetResourceApiKeyResponseContent,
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
      payload: GetResourceOauth2TokenRequest.mapFields(
        pick([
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
    input: GetResourceOauth2TokenRequest,
    output: GetResourceOauth2TokenResponseContent,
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
      payload: GetResourcePaymentTokenRequest.mapFields(
        pick([
          "workloadIdentityToken",
          "resourceCredentialProviderName",
          "paymentTokenRequest",
        ]),
      ),
    },
    input: GetResourcePaymentTokenRequest,
    output: GetResourcePaymentTokenResponseContent,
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
      payload: GetWorkloadAccessTokenRequest.mapFields(pick(["workloadName"])),
    },
    input: GetWorkloadAccessTokenRequest,
    output: GetWorkloadAccessTokenResponseContent,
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
      payload: GetWorkloadAccessTokenForJWTRequest.mapFields(
        pick(["userToken", "workloadName"]),
      ),
    },
    input: GetWorkloadAccessTokenForJWTRequest,
    output: GetWorkloadAccessTokenForJWTResponseContent,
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
      payload: GetWorkloadAccessTokenForUserIdRequest.mapFields(
        pick(["workloadName", "userId"]),
      ),
    },
    input: GetWorkloadAccessTokenForUserIdRequest,
    output: GetWorkloadAccessTokenForUserIdResponseContent,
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
      params: IngestDataInput.mapFields(pick(["memoryId"])),
      payload: IngestDataInput.mapFields(
        pick([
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
    input: IngestDataInput,
    output: IngestDataResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceException,
      bedrockAgentCoreErrorServiceQuotaExceededException,
      bedrockAgentCoreErrorThrottledException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const initiatePaymentIntentOperation = () =>
  ({
    name: "InitiatePaymentIntent",
    method: "POST",
    path: "/payments/initiatePaymentIntent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: InitiatePaymentIntentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: InitiatePaymentIntentRequest.mapFields(
        pick(["paymentIntentId", "clientToken", "paymentManagerArn"]),
      ),
    },
    input: InitiatePaymentIntentRequest,
    output: InitiatePaymentIntentResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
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
      params: InvokeAgentRuntimeRequest.mapFields(pick(["agentRuntimeArn"])),
      query: InvokeAgentRuntimeRequest.mapFields(
        pick(["accountId", "qualifier"]),
      ),
      headers: InvokeAgentRuntimeRequest.mapFields(
        pick([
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
        encodeKeys({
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
        InvokeAgentRuntimeRequest,
        (value) => value.payload,
        "application/octet-stream",
      ),
    },
    input: InvokeAgentRuntimeRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      toCodecStringTree(
        InvokeAgentRuntimeResponse.mapFields(
          pick([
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
          encodeKeys({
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
      params: InvokeAgentRuntimeCommandRequest.mapFields(
        pick(["agentRuntimeArn"]),
      ),
      query: InvokeAgentRuntimeCommandRequest.mapFields(
        pick(["accountId", "qualifier"]),
      ),
      headers: InvokeAgentRuntimeCommandRequest.mapFields(
        pick([
          "traceId",
          "traceState",
          "traceParent",
          "runtimeSessionId",
          "baggage",
          "contentType",
          "accept",
        ]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceState: "tracestate",
          traceParent: "traceparent",
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
          contentType: "Content-Type",
          accept: "Accept",
        }),
      ),
      payload: InvokeAgentRuntimeCommandRequest.pipe(
        encodeTo(
          awsJsonPayloadText(InvokeAgentRuntimeCommandRequest.fields.body),
          {
            encode: transform((value) => value.body),
            decode: forbidden(() => "Request encoder only"),
          },
        ),
        asText({
          contentType: "application/json",
        }),
      ),
    },
    input: InvokeAgentRuntimeCommandRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeAgentRuntimeCommandResponse.mapFields(
          pick([
            "runtimeSessionId",
            "traceId",
            "traceParent",
            "traceState",
            "baggage",
            "contentType",
          ]),
        ).pipe(
          encodeKeys({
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
      params: InvokeBrowserRequest.mapFields(pick(["browserIdentifier"])),
      headers: InvokeBrowserRequest.mapFields(pick(["sessionId"])).pipe(
        encodeKeys({
          sessionId: "x-amzn-browser-session-id",
        }),
      ),
      payload: InvokeBrowserRequest.mapFields(pick(["action"])),
    },
    input: InvokeBrowserRequest,
    output: InvokeBrowserResponseContent,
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
      params: InvokeCodeInterpreterRequest.mapFields(
        pick(["codeInterpreterIdentifier"]),
      ),
      headers: InvokeCodeInterpreterRequest.mapFields(
        pick(["traceId", "traceParent", "sessionId"]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
          sessionId: "x-amzn-code-interpreter-session-id",
        }),
      ),
      payload: InvokeCodeInterpreterRequest.mapFields(
        pick(["name", "arguments"]),
      ),
    },
    input: InvokeCodeInterpreterRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeCodeInterpreterResponse.mapFields(pick(["sessionId"])).pipe(
          encodeKeys({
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
      query: InvokeHarnessRequest.mapFields(pick(["harnessArn", "qualifier"])),
      headers: InvokeHarnessRequest.mapFields(
        pick([
          "traceId",
          "baggage",
          "traceState",
          "runtimeUserId",
          "traceParent",
          "runtimeSessionId",
        ]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceState: "tracestate",
          runtimeUserId: "X-Amzn-Bedrock-AgentCore-Runtime-User-Id",
          traceParent: "traceparent",
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
        }),
      ),
      payload: InvokeHarnessRequest.mapFields(
        pick([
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
    input: InvokeHarnessRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeHarnessResponse.mapFields(pick([])).pipe(encodeKeys({})),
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

const invokeWebSearchOperation = () =>
  ({
    name: "InvokeWebSearch",
    method: "POST",
    path: "/web-search/:webSearchId/invoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeWebSearchInput.mapFields(pick(["webSearchId"])),
      payload: InvokeWebSearchInput.mapFields(
        pick(["maxResults", "searchQuery", "userLocation", "filters"]),
      ),
    },
    input: InvokeWebSearchInput,
    output: InvokeWebSearchResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorServiceUnavailableException,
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
      query: ListABTestsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListABTestsRequest,
    output: ListABTestsResponseContent,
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
      params: ListActorsInput.mapFields(pick(["memoryId"])),
      payload: ListActorsInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListActorsInput,
    output: ListActorsResponseContent,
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

const listAgentInsightsOperation = () =>
  ({
    name: "ListAgentInsights",
    method: "GET",
    path: "/agentinsights",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAgentInsightsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "archiveStatus",
          "batchEvaluationId",
          "applicationName",
        ]),
      ),
    },
    input: ListAgentInsightsRequest,
    output: ListAgentInsightsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorThrottlingException,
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
      query: ListBatchEvaluationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListBatchEvaluationsRequest,
    output: ListBatchEvaluationsResponseContent,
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
      params: ListBrowserSessionsRequest.mapFields(pick(["browserIdentifier"])),
      payload: ListBrowserSessionsRequest.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListBrowserSessionsRequest,
    output: ListBrowserSessionsResponseContent,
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
      params: ListCodeInterpreterSessionsRequest.mapFields(
        pick(["codeInterpreterIdentifier"]),
      ),
      payload: ListCodeInterpreterSessionsRequest.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListCodeInterpreterSessionsRequest,
    output: ListCodeInterpreterSessionsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorValidationException,
    ],
  }) as const;

const listDatasetGenerationsOperation = () =>
  ({
    name: "ListDatasetGenerations",
    method: "GET",
    path: "/datasets/:datasetId/generations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDatasetGenerationsRequest.mapFields(pick(["datasetId"])),
      query: ListDatasetGenerationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDatasetGenerationsRequest,
    output: ListDatasetGenerationsResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
      bedrockAgentCoreErrorUnauthorizedException,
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
      params: ListEventsInput.mapFields(
        pick(["actorId", "memoryId", "sessionId"]),
      ),
      payload: ListEventsInput.mapFields(
        pick(["filter", "includePayloads", "maxResults", "nextToken"]),
      ),
    },
    input: ListEventsInput,
    output: ListEventsResponseContent,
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
      params: ListMemoryExtractionJobsInput.mapFields(pick(["memoryId"])),
      payload: ListMemoryExtractionJobsInput.mapFields(
        pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: ListMemoryExtractionJobsInput,
    output: ListMemoryExtractionJobsResponseContent,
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
      params: ListMemoryRecordsInput.mapFields(pick(["memoryId"])),
      payload: ListMemoryRecordsInput.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "namespace",
          "namespacePath",
          "memoryStrategyId",
          "metadataFilters",
        ]),
      ),
    },
    input: ListMemoryRecordsInput,
    output: ListMemoryRecordsResponseContent,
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
      headers: ListPaymentInstrumentsRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: ListPaymentInstrumentsRequest.mapFields(
        pick([
          "paymentConnectorId",
          "nextToken",
          "maxResults",
          "paymentManagerArn",
        ]),
      ),
    },
    input: ListPaymentInstrumentsRequest,
    output: ListPaymentInstrumentsResponseContent,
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
      headers: ListPaymentSessionsRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: ListPaymentSessionsRequest.mapFields(
        pick(["nextToken", "maxResults", "paymentManagerArn"]),
      ),
    },
    input: ListPaymentSessionsRequest,
    output: ListPaymentSessionsResponseContent,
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
      query: ListRecommendationsRequest.mapFields(
        pick(["statusFilter", "maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          statusFilter: "status",
        }),
      ),
    },
    input: ListRecommendationsRequest,
    output: ListRecommendationsResponseContent,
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
      params: ListSessionsInput.mapFields(pick(["actorId", "memoryId"])),
      payload: ListSessionsInput.mapFields(
        pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: ListSessionsInput,
    output: ListSessionsResponseContent,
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
      headers: ProcessPaymentRequest.mapFields(
        pick(["agentName", "userId"]),
      ).pipe(
        encodeKeys({
          agentName: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
          userId: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
        }),
      ),
      payload: ProcessPaymentRequest.mapFields(
        pick([
          "clientToken",
          "paymentSessionId",
          "paymentInstrumentId",
          "paymentInput",
          "paymentManagerArn",
          "paymentType",
        ]),
      ),
    },
    input: ProcessPaymentRequest,
    output: ProcessPaymentResponseContent,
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
      params: RetrieveMemoryRecordsInput.mapFields(pick(["memoryId"])),
      payload: RetrieveMemoryRecordsInput.mapFields(
        pick([
          "searchCriteria",
          "nextToken",
          "maxResults",
          "namespace",
          "namespacePath",
        ]),
      ),
    },
    input: RetrieveMemoryRecordsInput,
    output: RetrieveMemoryRecordsResponseContent,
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
      params: SaveBrowserSessionProfileRequest.mapFields(
        pick(["profileIdentifier"]),
      ),
      headers: SaveBrowserSessionProfileRequest.mapFields(
        pick(["traceId", "traceParent"]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: SaveBrowserSessionProfileRequest.mapFields(
        pick(["clientToken", "browserIdentifier", "sessionId"]),
      ),
    },
    input: SaveBrowserSessionProfileRequest,
    output: SaveBrowserSessionProfileResponseContent,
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
      payload: SearchRegistryRecordsRequest.mapFields(
        pick(["maxResults", "searchQuery", "registryIds", "filters"]),
      ),
    },
    input: SearchRegistryRecordsRequest,
    output: SearchRegistryRecordsResponseContent,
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
      payload: StartBatchEvaluationRequest.mapFields(
        pick([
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
          "datasetExecutionConfig",
        ]),
      ),
    },
    input: StartBatchEvaluationRequest,
    output: StartBatchEvaluationResponseContent,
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
      params: StartBrowserSessionRequest.mapFields(pick(["browserIdentifier"])),
      headers: StartBrowserSessionRequest.mapFields(
        pick(["traceId", "traceParent"]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: StartBrowserSessionRequest.mapFields(
        pick([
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
    input: StartBrowserSessionRequest,
    output: StartBrowserSessionResponseContent,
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
      params: StartCodeInterpreterSessionRequest.mapFields(
        pick(["codeInterpreterIdentifier"]),
      ),
      headers: StartCodeInterpreterSessionRequest.mapFields(
        pick(["traceId", "traceParent"]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: StartCodeInterpreterSessionRequest.mapFields(
        pick([
          "sessionTimeoutSeconds",
          "certificates",
          "clientToken",
          "name",
          "filesystemConfigurations",
        ]),
      ),
    },
    input: StartCodeInterpreterSessionRequest,
    output: StartCodeInterpreterSessionResponseContent,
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

const startDatasetGenerationOperation = () =>
  ({
    name: "StartDatasetGeneration",
    method: "POST",
    path: "/datasets/:datasetId/generations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: StartDatasetGenerationRequest.mapFields(pick(["datasetId"])),
      payload: StartDatasetGenerationRequest.mapFields(
        pick(["scenarioType", "clientToken", "name", "description", "source"]),
      ),
    },
    input: StartDatasetGenerationRequest,
    output: StartDatasetGenerationResponseContent,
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
      params: StartMemoryExtractionJobInput.mapFields(pick(["memoryId"])),
      payload: StartMemoryExtractionJobInput.mapFields(
        pick(["clientToken", "extractionJob"]),
      ),
    },
    input: StartMemoryExtractionJobInput,
    output: StartMemoryExtractionJobResponseContent,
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
      payload: StartRecommendationRequest.mapFields(
        pick([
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
    input: StartRecommendationRequest,
    output: StartRecommendationResponseContent,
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
      params: StopBatchEvaluationRequest.mapFields(pick(["batchEvaluationId"])),
    },
    input: StopBatchEvaluationRequest,
    output: StopBatchEvaluationResponseContent,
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
      params: StopBrowserSessionRequest.mapFields(pick(["browserIdentifier"])),
      query: StopBrowserSessionRequest.mapFields(pick(["sessionId"])),
      headers: StopBrowserSessionRequest.mapFields(
        pick(["traceId", "traceParent"]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: StopBrowserSessionRequest.mapFields(pick(["clientToken"])),
    },
    input: StopBrowserSessionRequest,
    output: StopBrowserSessionResponseContent,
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
      params: StopCodeInterpreterSessionRequest.mapFields(
        pick(["codeInterpreterIdentifier"]),
      ),
      query: StopCodeInterpreterSessionRequest.mapFields(pick(["sessionId"])),
      headers: StopCodeInterpreterSessionRequest.mapFields(
        pick(["traceId", "traceParent"]),
      ).pipe(
        encodeKeys({
          traceId: "X-Amzn-Trace-Id",
          traceParent: "traceparent",
        }),
      ),
      payload: StopCodeInterpreterSessionRequest.mapFields(
        pick(["clientToken"]),
      ),
    },
    input: StopCodeInterpreterSessionRequest,
    output: StopCodeInterpreterSessionResponseContent,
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
      params: StopRuntimeSessionRequest.mapFields(pick(["agentRuntimeArn"])),
      query: StopRuntimeSessionRequest.mapFields(pick(["qualifier"])),
      headers: StopRuntimeSessionRequest.mapFields(
        pick(["runtimeSessionId"]),
      ).pipe(
        encodeKeys({
          runtimeSessionId: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
        }),
      ),
      payload: StopRuntimeSessionRequest.mapFields(pick(["clientToken"])),
    },
    input: StopRuntimeSessionRequest,
    output: StopRuntimeSessionResponse.pipe(
      encodeToWithHeaders(
        {
          body: Undefined,
          headers: {
            "x-amzn-bedrock-agentcore-runtime-session-id": toCodecStringTree(
              StopRuntimeSessionResponse.fields.runtimeSessionId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              {},
              renameKeys(response.headers, {
                "x-amzn-bedrock-agentcore-runtime-session-id":
                  "runtimeSessionId",
              }),
            ),
          encode: (value) => ({
            body: undefined,
            headers: renameKeys(value, {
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
      params: UpdateABTestRequest.mapFields(pick(["abTestId"])),
      payload: UpdateABTestRequest.mapFields(
        pick([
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
    input: UpdateABTestRequest,
    output: UpdateABTestResponseContent,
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

const updateAgentInsightOperation = () =>
  ({
    name: "UpdateAgentInsight",
    method: "PUT",
    path: "/agentinsights/:agentInsightId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentInsightRequest.mapFields(pick(["agentInsightId"])),
      query: UpdateAgentInsightRequest.mapFields(pick(["applicationName"])),
      payload: UpdateAgentInsightRequest.mapFields(pick(["archiveStatus"])),
    },
    input: UpdateAgentInsightRequest,
    output: UpdateAgentInsightResponseContent,
    errors: [
      bedrockAgentCoreErrorAccessDeniedException,
      bedrockAgentCoreErrorConflictException,
      bedrockAgentCoreErrorInternalServerException,
      bedrockAgentCoreErrorResourceNotFoundException,
      bedrockAgentCoreErrorThrottlingException,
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
      params: UpdateBrowserStreamRequest.mapFields(pick(["browserIdentifier"])),
      query: UpdateBrowserStreamRequest.mapFields(pick(["sessionId"])),
      payload: UpdateBrowserStreamRequest.mapFields(
        pick(["clientToken", "streamUpdate"]),
      ),
    },
    input: UpdateBrowserStreamRequest,
    output: UpdateBrowserStreamResponseContent,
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

/** Authorizes a payment intent with its payment connector. For the FUTURE capture strategy, the funds are held and the payment intent moves to AUTHORIZED. For the INSTANT capture strategy, the funds are captured and the payment intent moves to CAPTURED. */
export const makeAuthorizePaymentIntent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      authorizePaymentIntentOperation(),
    ),
  );

/** Creates multiple memory records in a single batch operation for the specified memory with custom content. */
export const makeBatchCreateMemoryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      batchCreateMemoryRecordsOperation(),
    ),
  );

/** Deletes multiple memory records in a single batch operation from the specified memory. */
export const makeBatchDeleteMemoryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      batchDeleteMemoryRecordsOperation(),
    ),
  );

/** Updates multiple memory records with custom content in a single batch operation within the specified memory. */
export const makeBatchUpdateMemoryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      batchUpdateMemoryRecordsOperation(),
    ),
  );

/** Cancels a payment intent that hasn't been captured. You can cancel a payment intent in the CREATED, INITIATED, or AUTHORIZED status. A payment intent that the payment provider has authorized has its authorization released (voided). The payment intent moves to CANCELLED. */
export const makeCancelPaymentIntent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(cancelPaymentIntentOperation()),
  );

/** Captures funds for a payment intent. For the FUTURE capture strategy, this operation captures funds that were held at authorization. For the SETUP capture strategy, it charges the saved payment method off-session. You don't call this operation for the INSTANT capture strategy, which captures the funds at authorization. */
export const makeCapturePaymentIntent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(capturePaymentIntentOperation()),
  );

/** Confirms the user authentication session for obtaining OAuth2.0 tokens for a resource. Success means AWS accepted the request. */
export const makeCompleteResourceTokenAuth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      completeResourceTokenAuthOperation(),
    ),
  );

/** Creates an A/B test for comparing agent configurations. A/B tests split traffic between a control variant and a treatment variant through a gateway, then evaluate performance using online evaluation configurations to determine which variant performs better. */
export const makeCreateABTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createABTestOperation()),
  );

/** Creates a URL that the buyer opens to approve the current version of a payment intent. The URL is opaque, and it must first be opened before the time in expiresAt. */
export const makeCreateBuyerApprovalUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      createBuyerApprovalUrlOperation(),
    ),
  );

/** Creates an event in an AgentCore Memory resource. Events represent interactions or activities that occur within a session and are associated with specific actors. */
export const makeCreateEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createEventOperation()),
  );

/** Create a new payment instrument for a connector. */
export const makeCreatePaymentInstrument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      createPaymentInstrumentOperation(),
    ),
  );

/** Amazon Bedrock AgentCore Payments (AgentCore Payments) lets you create and manage payment intents, which represent a buyer's intention to pay a merchant. CreatePaymentIntent creates a payment intent that records the checkout details, such as the line items, the total amount, and the return URL, and the payment connector that processes the payment. */
export const makeCreatePaymentIntent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createPaymentIntentOperation()),
  );

/** Create a new payment session. */
export const makeCreatePaymentSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(createPaymentSessionOperation()),
  );

/** Deletes an A/B test and its associated gateway rules. */
export const makeDeleteABTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteABTestOperation()),
  );

/** Deletes a batch evaluation and its associated results. */
export const makeDeleteBatchEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deleteBatchEvaluationOperation(),
    ),
  );

/** Deletes a session associated with a capacity provider in Amazon Bedrock AgentCore and makes the session unavailable for further use. To delete a capacity provider session, specify both the capacity provider identifier and the session ID. After you delete a session, you cannot restart it. */
export const makeDeleteCapacityProviderSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deleteCapacityProviderSessionOperation(),
    ),
  );

/** Deletes the record of a dataset generation. The examples the generation added stay in the dataset's draft. To remove them, find them with the generationIds filter of ListDatasetExamples, then call DeleteDatasetExamples. */
export const makeDeleteDatasetGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deleteDatasetGenerationOperation(),
    ),
  );

/** Deletes an event from an AgentCore Memory resource. When you delete an event, it is permanently removed. */
export const makeDeleteEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteEventOperation()),
  );

/** Deletes a memory record from an AgentCore Memory resource. When you delete a memory record, it is permanently removed. */
export const makeDeleteMemoryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteMemoryRecordOperation()),
  );

/** Deletes a payment instrument. This is a soft delete operation that preserves the record for audit and compliance purposes. */
export const makeDeletePaymentInstrument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      deletePaymentInstrumentOperation(),
    ),
  );

/** Deletes a payment session. This permanently removes the payment session record. */
export const makeDeletePaymentSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deletePaymentSessionOperation()),
  );

/** Deletes a recommendation and its associated results. */
export const makeDeleteRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(deleteRecommendationOperation()),
  );

/** Performs on-demand evaluation of agent traces using a specified evaluator. This synchronous API accepts traces in OpenTelemetry format and returns immediate scoring results with detailed explanations. */
export const makeEvaluate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(evaluateOperation()),
  );

/** Retrieves detailed information about an A/B test, including its configuration, status, and statistical results. */
export const makeGetABTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getABTestOperation()),
  );

/** Retrieves the A2A agent card associated with an AgentCore Runtime agent. */
export const makeGetAgentCard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getAgentCardOperation()),
  );

/** Amazon Bedrock AgentCore Agent Insights identifies patterns detected across your agent sessions. Use Agent Insights to identify recurring issues and prioritize fixes. */
export const makeGetAgentInsight = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getAgentInsightOperation()),
  );

/** Retrieves detailed information about a batch evaluation, including its status, configuration, results, and any error details. */
export const makeGetBatchEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getBatchEvaluationOperation()),
  );

/** Retrieves detailed information about a specific browser session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, associated streams, and metadata. */
export const makeGetBrowserSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getBrowserSessionOperation()),
  );

/** Retrieves detailed information about a specific code interpreter session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, and metadata. */
export const makeGetCodeInterpreterSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getCodeInterpreterSessionOperation(),
    ),
  );

/** Gets a dataset generation, including its status, the request it was started with, its progress counts, its redaction summary and its errors. Call this operation to track a generation that you started with StartDatasetGeneration. */
export const makeGetDatasetGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getDatasetGenerationOperation()),
  );

/** Retrieves information about a specific event in an AgentCore Memory resource. */
export const makeGetEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getEventOperation()),
  );

/** Retrieves a specific memory record from an AgentCore Memory resource. */
export const makeGetMemoryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getMemoryRecordOperation()),
  );

/** Get a payment instrument by ID. */
export const makeGetPaymentInstrument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getPaymentInstrumentOperation()),
  );

/** Get the balance of a payment instrument. */
export const makeGetPaymentInstrumentBalance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getPaymentInstrumentBalanceOperation(),
    ),
  );

/** Gets a payment intent, including its checkout details, status, and captures. */
export const makeGetPaymentIntent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getPaymentIntentOperation()),
  );

/** Get a payment session. */
export const makeGetPaymentSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getPaymentSessionOperation()),
  );

/** Retrieves detailed information about a recommendation, including its configuration, status, and results. */
export const makeGetRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getRecommendationOperation()),
  );

/** Retrieves the API key associated with an API key credential provider. */
export const makeGetResourceApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(getResourceApiKeyOperation()),
  );

/** Returns the OAuth 2.0 token of the provided resource. */
export const makeGetResourceOauth2Token = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getResourceOauth2TokenOperation(),
    ),
  );

/** Generates authentication tokens for payment providers that use vendor-specific authentication mechanisms. */
export const makeGetResourcePaymentToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getResourcePaymentTokenOperation(),
    ),
  );

/** Obtains a workload access token for agentic workloads not acting on behalf of a user. */
export const makeGetWorkloadAccessToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getWorkloadAccessTokenOperation(),
    ),
  );

/** Obtains a workload access token for agentic workloads acting on behalf of a user, using a JWT token. */
export const makeGetWorkloadAccessTokenForJWT = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getWorkloadAccessTokenForJWTOperation(),
    ),
  );

/** Obtains a workload access token for agentic workloads acting on behalf of a user, using the user's ID. */
export const makeGetWorkloadAccessTokenForUserId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      getWorkloadAccessTokenForUserIdOperation(),
    ),
  );

/** Submits content directly for ingestion to generate long-term memory records in a AgentCore Memory resource. */
export const makeIngestData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(ingestDataOperation()),
  );

/** Initiates a payment intent with its payment connector after the buyer approves it. This operation creates a payment session with the payment provider, and it succeeds only after buyer approval is confirmed for the current version of the payment intent. The payment connector is the one that you specified when you created the payment intent. */
export const makeInitiatePaymentIntent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      initiatePaymentIntentOperation(),
    ),
  );

/** Sends a request to an agent or tool hosted in an Amazon Bedrock AgentCore Runtime and receives responses in real-time. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeInvokeAgentRuntime = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindStreamingOperation(bedrockAgentCoreService)(
        invokeAgentRuntimeOperation(),
      ),
      map((response) =>
        assign(response.headers, {
          response: response.body,
          statusCode: response.status,
        }),
      ),
    ),
  );

/** Executes a command in a runtime session container and streams the output back to the caller. This operation allows you to run shell commands within the agent runtime environment and receive real-time streaming responses including standard output and standard error. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeAgentRuntimeCommand = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService)(
        invokeAgentRuntimeCommandOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("chunk"),
            payload: awsJsonEventPayload(ResponseChunk),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(ResourceNotFoundException),
          }),
          Struct({
            eventType: Literal("runtimeClientError"),
            payload: awsJsonEventPayload(RuntimeClientError),
          }),
          Struct({
            eventType: Literal("serviceQuotaExceededException"),
            payload: awsJsonEventPayload(ServiceQuotaExceededException),
          }),
          Struct({
            eventType: Literal("throttlingException"),
            payload: awsJsonEventPayload(ThrottlingException),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, {
          stream: response.body,
          statusCode: response.status,
        }),
      ),
    ),
  );

/** Invokes an operating system-level action on a browser session in Amazon Bedrock AgentCore. This operation provides direct OS-level control over browser sessions, enabling mouse actions, keyboard input, and screenshots that the WebSocket-based Chrome DevTools Protocol (CDP) cannot handle — such as interacting with print dialogs, context menus, and JavaScript alerts. */
export const makeInvokeBrowser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(invokeBrowserOperation()),
  );

/** Executes code within an active code interpreter session in Amazon Bedrock AgentCore. This operation processes the provided code, runs it in a secure environment, and returns the execution results including output, errors, and generated visualizations. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeCodeInterpreter = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService)(
        invokeCodeInterpreterOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("conflictException"),
            payload: awsJsonEventPayload(ConflictException),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(ResourceNotFoundException),
          }),
          Struct({
            eventType: Literal("result"),
            payload: awsJsonEventPayload(CodeInterpreterResult),
          }),
          Struct({
            eventType: Literal("serviceQuotaExceededException"),
            payload: awsJsonEventPayload(ServiceQuotaExceededException),
          }),
          Struct({
            eventType: Literal("throttlingException"),
            payload: awsJsonEventPayload(ThrottlingException),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { stream: response.body })),
    ),
  );

/** Operation to invoke a Harness. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeHarness = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentCoreService)(
        invokeHarnessOperation(),
        Union([
          Struct({
            eventType: Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(HarnessContentBlockDeltaEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStart"),
            payload: awsJsonEventPayload(HarnessContentBlockStartEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStop"),
            payload: awsJsonEventPayload(HarnessContentBlockStopEvent),
          }),
          Struct({
            eventType: Literal("hookEvent"),
            payload: awsJsonEventPayload(HarnessHookEvent),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("messageStart"),
            payload: awsJsonEventPayload(HarnessMessageStartEvent),
          }),
          Struct({
            eventType: Literal("messageStop"),
            payload: awsJsonEventPayload(HarnessMessageStopEvent),
          }),
          Struct({
            eventType: Literal("metadata"),
            payload: awsJsonEventPayload(HarnessMetadataEvent),
          }),
          Struct({
            eventType: Literal("runtimeClientError"),
            payload: awsJsonEventPayload(RuntimeClientError),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { stream: response.body })),
    ),
  );

/** Searches the web and returns a ranked list of results. Each result includes a text extract from the page. */
export const makeInvokeWebSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(invokeWebSearchOperation()),
  );

/** Lists all A/B tests in the account. This call returns one page. Use listABTestsPages to read subsequent pages. */
export const makeListABTests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listABTestsOperation()),
  );

/** Lists all actors in an AgentCore Memory resource. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listActorsPages to read subsequent pages. */
export const makeListActors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listActorsOperation()),
  );

/** Lists Amazon Bedrock AgentCore Agent Insight summaries in your account and Region. Use this operation to review patterns across sessions before you investigate or archive an insight. The response paginates the results. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listAgentInsightsPages to read subsequent pages. */
export const makeListAgentInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listAgentInsightsOperation()),
  );

/** Lists all batch evaluations in the account, providing summary information about each evaluation's status and configuration. This call returns one page. Use listBatchEvaluationsPages to read subsequent pages. */
export const makeListBatchEvaluations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listBatchEvaluationsOperation()),
  );

/** Retrieves a list of browser sessions in Amazon Bedrock AgentCore that match the specified criteria. This operation returns summary information about each session, including identifiers, status, and timestamps. */
export const makeListBrowserSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listBrowserSessionsOperation()),
  );

/** Retrieves a list of code interpreter sessions in Amazon Bedrock AgentCore that match the specified criteria. This operation returns summary information about each session, including identifiers, status, and timestamps. */
export const makeListCodeInterpreterSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listCodeInterpreterSessionsOperation(),
    ),
  );

/** Lists the generations for a dataset. AgentCore keeps a generation until you delete it with DeleteDatasetGeneration or delete the dataset. To get a generation's counts and the request it was started with, call GetDatasetGeneration. This call returns one page. Use listDatasetGenerationsPages to read subsequent pages. */
export const makeListDatasetGenerations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listDatasetGenerationsOperation(),
    ),
  );

/** Lists events in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listEventsPages to read subsequent pages. */
export const makeListEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listEventsOperation()),
  );

/** Lists all long-term memory extraction jobs that are eligible to be started with optional filtering. This call returns one page. Use listMemoryExtractionJobsPages to read subsequent pages. */
export const makeListMemoryExtractionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listMemoryExtractionJobsOperation(),
    ),
  );

/** Lists memory records in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMemoryRecordsPages to read subsequent pages. */
export const makeListMemoryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listMemoryRecordsOperation()),
  );

/** List payment instruments for a manager. This call returns one page. Use listPaymentInstrumentsPages to read subsequent pages. */
export const makeListPaymentInstruments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      listPaymentInstrumentsOperation(),
    ),
  );

/** List payment sessions. This call returns one page. Use listPaymentSessionsPages to read subsequent pages. */
export const makeListPaymentSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listPaymentSessionsOperation()),
  );

/** Lists all recommendations in the account, with optional filtering by status. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listRecommendationsOperation()),
  );

/** Lists sessions in an AgentCore Memory resource based on specified criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(listSessionsOperation()),
  );

/** Processes a payment using a payment instrument within a payment session. */
export const makeProcessPayment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(processPaymentOperation()),
  );

/** Searches for and retrieves memory records from an AgentCore Memory resource based on specified search criteria. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use retrieveMemoryRecordsPages to read subsequent pages. */
export const makeRetrieveMemoryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      retrieveMemoryRecordsOperation(),
    ),
  );

/** Saves the current state of a browser session as a reusable profile in Amazon Bedrock AgentCore. A browser profile captures persistent browser data such as cookies and local storage from an active session, enabling you to reuse this data in future browser sessions. */
export const makeSaveBrowserSessionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      saveBrowserSessionProfileOperation(),
    ),
  );

/** Searches for registry records using semantic, lexical, or hybrid queries. Returns metadata for matching records ordered by relevance within the specified registry. */
export const makeSearchRegistryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      searchRegistryRecordsOperation(),
    ),
  );

/** Starts a batch evaluation job that evaluates agent performance across multiple sessions. Batch evaluations pull agent traces from CloudWatch Logs or an existing online evaluation configuration and run specified evaluators and insights against them. */
export const makeStartBatchEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(startBatchEvaluationOperation()),
  );

/** Creates and initializes a browser session in Amazon Bedrock AgentCore. The session enables agents to navigate and interact with web content, extract information from websites, and perform web-based tasks as part of their response generation. */
export const makeStartBrowserSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(startBrowserSessionOperation()),
  );

/** Creates and initializes a code interpreter session in Amazon Bedrock AgentCore. The session enables agents to execute code as part of their response generation, supporting programming languages such as Python for data analysis, visualization, and computation tasks. */
export const makeStartCodeInterpreterSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      startCodeInterpreterSessionOperation(),
    ),
  );

/** Starts a dataset generation, which creates examples for an existing dataset from your agent's traces. The dataset must be ACTIVE. Each generation produces one scenario type, set by scenarioType. When the generation finishes, AgentCore adds the examples to the dataset's draft. Examples that duplicate each other, or that duplicate examples already in the draft, are left out. */
export const makeStartDatasetGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      startDatasetGenerationOperation(),
    ),
  );

/** Starts a memory extraction job that processes events that failed extraction previously in an AgentCore Memory resource and produces structured memory records. When earlier extraction attempts have left events unprocessed, this job will pick up and extract those as well. */
export const makeStartMemoryExtractionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      startMemoryExtractionJobOperation(),
    ),
  );

/** Starts a recommendation job that analyzes agent traces and generates optimization suggestions for system prompts or tool descriptions to improve agent performance. */
export const makeStartRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(startRecommendationOperation()),
  );

/** Stops a running batch evaluation. Sessions that have already been evaluated retain their results. */
export const makeStopBatchEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(stopBatchEvaluationOperation()),
  );

/** Terminates an active browser session in Amazon Bedrock AgentCore. This operation stops the session, releases associated resources, and makes the session unavailable for further use. */
export const makeStopBrowserSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(stopBrowserSessionOperation()),
  );

/** Terminates an active code interpreter session in Amazon Bedrock AgentCore. This operation stops the session, releases associated resources, and makes the session unavailable for further use. */
export const makeStopCodeInterpreterSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(
      stopCodeInterpreterSessionOperation(),
    ),
  );

/** Stops a session that is running in an running AgentCore Runtime agent. */
export const makeStopRuntimeSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(stopRuntimeSessionOperation()),
  );

/** Updates an A/B test's configuration, including variants, traffic allocation, evaluation settings, or execution status. */
export const makeUpdateABTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(updateABTestOperation()),
  );

/** Updates the archive status of an Amazon Bedrock AgentCore Agent Insight. */
export const makeUpdateAgentInsight = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(updateAgentInsightOperation()),
  );

/** Updates a browser stream. To use this operation, you must have permissions to perform the bedrock:UpdateBrowserStream action. */
export const makeUpdateBrowserStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreService)(updateBrowserStreamOperation()),
  );

/** The makeBedrockAgentCoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentCoreClient = /* @__PURE__ */ map(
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
    const listAgentInsightsOperationDefinition = listAgentInsightsOperation();
    const listBatchEvaluationsOperationDefinition =
      listBatchEvaluationsOperation();
    const listDatasetGenerationsOperationDefinition =
      listDatasetGenerationsOperation();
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
      /** Authorizes a payment intent with its payment connector. For the FUTURE capture strategy, the funds are held and the payment intent moves to AUTHORIZED. For the INSTANT capture strategy, the funds are captured and the payment intent moves to CAPTURED. */
      authorizePaymentIntent: bindOperation(authorizePaymentIntentOperation()),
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
      /** Cancels a payment intent that hasn't been captured. You can cancel a payment intent in the CREATED, INITIATED, or AUTHORIZED status. A payment intent that the payment provider has authorized has its authorization released (voided). The payment intent moves to CANCELLED. */
      cancelPaymentIntent: bindOperation(cancelPaymentIntentOperation()),
      /** Captures funds for a payment intent. For the FUTURE capture strategy, this operation captures funds that were held at authorization. For the SETUP capture strategy, it charges the saved payment method off-session. You don't call this operation for the INSTANT capture strategy, which captures the funds at authorization. */
      capturePaymentIntent: bindOperation(capturePaymentIntentOperation()),
      /** Confirms the user authentication session for obtaining OAuth2.0 tokens for a resource. Success means AWS accepted the request. */
      completeResourceTokenAuth: bindOperation(
        completeResourceTokenAuthOperation(),
      ),
      /** Creates an A/B test for comparing agent configurations. A/B tests split traffic between a control variant and a treatment variant through a gateway, then evaluate performance using online evaluation configurations to determine which variant performs better. */
      createABTest: bindOperation(createABTestOperation()),
      /** Creates a URL that the buyer opens to approve the current version of a payment intent. The URL is opaque, and it must first be opened before the time in expiresAt. */
      createBuyerApprovalUrl: bindOperation(createBuyerApprovalUrlOperation()),
      /** Creates an event in an AgentCore Memory resource. Events represent interactions or activities that occur within a session and are associated with specific actors. */
      createEvent: bindOperation(createEventOperation()),
      /** Create a new payment instrument for a connector. */
      createPaymentInstrument: bindOperation(
        createPaymentInstrumentOperation(),
      ),
      /** Amazon Bedrock AgentCore Payments (AgentCore Payments) lets you create and manage payment intents, which represent a buyer's intention to pay a merchant. CreatePaymentIntent creates a payment intent that records the checkout details, such as the line items, the total amount, and the return URL, and the payment connector that processes the payment. */
      createPaymentIntent: bindOperation(createPaymentIntentOperation()),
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
      /** Deletes the record of a dataset generation. The examples the generation added stay in the dataset's draft. To remove them, find them with the generationIds filter of ListDatasetExamples, then call DeleteDatasetExamples. */
      deleteDatasetGeneration: bindOperation(
        deleteDatasetGenerationOperation(),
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
      /** Amazon Bedrock AgentCore Agent Insights identifies patterns detected across your agent sessions. Use Agent Insights to identify recurring issues and prioritize fixes. */
      getAgentInsight: bindOperation(getAgentInsightOperation()),
      /** Retrieves detailed information about a batch evaluation, including its status, configuration, results, and any error details. */
      getBatchEvaluation: bindOperation(getBatchEvaluationOperation()),
      /** Retrieves detailed information about a specific browser session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, associated streams, and metadata. */
      getBrowserSession: bindOperation(getBrowserSessionOperation()),
      /** Retrieves detailed information about a specific code interpreter session in Amazon Bedrock AgentCore. This operation returns the session's configuration, current status, and metadata. */
      getCodeInterpreterSession: bindOperation(
        getCodeInterpreterSessionOperation(),
      ),
      /** Gets a dataset generation, including its status, the request it was started with, its progress counts, its redaction summary and its errors. Call this operation to track a generation that you started with StartDatasetGeneration. */
      getDatasetGeneration: bindOperation(getDatasetGenerationOperation()),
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
      /** Gets a payment intent, including its checkout details, status, and captures. */
      getPaymentIntent: bindOperation(getPaymentIntentOperation()),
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
      /** Initiates a payment intent with its payment connector after the buyer approves it. This operation creates a payment session with the payment provider, and it succeeds only after buyer approval is confirmed for the current version of the payment intent. The payment connector is the one that you specified when you created the payment intent. */
      initiatePaymentIntent: bindOperation(initiatePaymentIntentOperation()),
      /** Sends a request to an agent or tool hosted in an Amazon Bedrock AgentCore Runtime and receives responses in real-time. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      invokeAgentRuntime: flow(
        bindStreamingOperation(invokeAgentRuntimeOperation()),
        map((response) =>
          assign(response.headers, {
            response: response.body,
            statusCode: response.status,
          }),
        ),
      ),
      /** Executes a command in a runtime session container and streams the output back to the caller. This operation allows you to run shell commands within the agent runtime environment and receive real-time streaming responses including standard output and standard error. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeAgentRuntimeCommand: flow(
        bindEventStreamResponseOperation(
          invokeAgentRuntimeCommandOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("chunk"),
              payload: awsJsonEventPayload(ResponseChunk),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(ResourceNotFoundException),
            }),
            Struct({
              eventType: Literal("runtimeClientError"),
              payload: awsJsonEventPayload(RuntimeClientError),
            }),
            Struct({
              eventType: Literal("serviceQuotaExceededException"),
              payload: awsJsonEventPayload(ServiceQuotaExceededException),
            }),
            Struct({
              eventType: Literal("throttlingException"),
              payload: awsJsonEventPayload(ThrottlingException),
            }),
            Struct({
              eventType: Literal("validationException"),
              payload: awsJsonEventPayload(ValidationException),
            }),
          ]).pipe(toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        map((response) =>
          assign(response.headers, {
            stream: response.body,
            statusCode: response.status,
          }),
        ),
      ),
      /** Invokes an operating system-level action on a browser session in Amazon Bedrock AgentCore. This operation provides direct OS-level control over browser sessions, enabling mouse actions, keyboard input, and screenshots that the WebSocket-based Chrome DevTools Protocol (CDP) cannot handle — such as interacting with print dialogs, context menus, and JavaScript alerts. */
      invokeBrowser: bindOperation(invokeBrowserOperation()),
      /** Executes code within an active code interpreter session in Amazon Bedrock AgentCore. This operation processes the provided code, runs it in a secure environment, and returns the execution results including output, errors, and generated visualizations. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeCodeInterpreter: flow(
        bindEventStreamResponseOperation(
          invokeCodeInterpreterOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("conflictException"),
              payload: awsJsonEventPayload(ConflictException),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(ResourceNotFoundException),
            }),
            Struct({
              eventType: Literal("result"),
              payload: awsJsonEventPayload(CodeInterpreterResult),
            }),
            Struct({
              eventType: Literal("serviceQuotaExceededException"),
              payload: awsJsonEventPayload(ServiceQuotaExceededException),
            }),
            Struct({
              eventType: Literal("throttlingException"),
              payload: awsJsonEventPayload(ThrottlingException),
            }),
            Struct({
              eventType: Literal("validationException"),
              payload: awsJsonEventPayload(ValidationException),
            }),
          ]).pipe(toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        map((response) => assign(response.headers, { stream: response.body })),
      ),
      /** Operation to invoke a Harness. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeHarness: flow(
        bindEventStreamResponseOperation(
          invokeHarnessOperation(),
          Union([
            Struct({
              eventType: Literal("contentBlockDelta"),
              payload: awsJsonEventPayload(HarnessContentBlockDeltaEvent),
            }),
            Struct({
              eventType: Literal("contentBlockStart"),
              payload: awsJsonEventPayload(HarnessContentBlockStartEvent),
            }),
            Struct({
              eventType: Literal("contentBlockStop"),
              payload: awsJsonEventPayload(HarnessContentBlockStopEvent),
            }),
            Struct({
              eventType: Literal("hookEvent"),
              payload: awsJsonEventPayload(HarnessHookEvent),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("messageStart"),
              payload: awsJsonEventPayload(HarnessMessageStartEvent),
            }),
            Struct({
              eventType: Literal("messageStop"),
              payload: awsJsonEventPayload(HarnessMessageStopEvent),
            }),
            Struct({
              eventType: Literal("metadata"),
              payload: awsJsonEventPayload(HarnessMetadataEvent),
            }),
            Struct({
              eventType: Literal("runtimeClientError"),
              payload: awsJsonEventPayload(RuntimeClientError),
            }),
            Struct({
              eventType: Literal("validationException"),
              payload: awsJsonEventPayload(ValidationException),
            }),
          ]).pipe(toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        map((response) => assign(response.headers, { stream: response.body })),
      ),
      /** Searches the web and returns a ranked list of results. Each result includes a text extract from the page. */
      invokeWebSearch: bindOperation(invokeWebSearchOperation()),
      /** Lists all A/B tests in the account. This call returns one page. Use listABTestsPages to read subsequent pages. */
      listABTests: bindOperation(listABTestsOperationDefinition),
      /** Lists all actors in an AgentCore Memory resource. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listActorsPages to read subsequent pages. */
      listActors: bindOperation(listActorsOperationDefinition),
      /** Lists Amazon Bedrock AgentCore Agent Insight summaries in your account and Region. Use this operation to review patterns across sessions before you investigate or archive an insight. The response paginates the results. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listAgentInsightsPages to read subsequent pages. */
      listAgentInsights: bindOperation(listAgentInsightsOperationDefinition),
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
      /** Lists the generations for a dataset. AgentCore keeps a generation until you delete it with DeleteDatasetGeneration or delete the dataset. To get a generation's counts and the request it was started with, call GetDatasetGeneration. This call returns one page. Use listDatasetGenerationsPages to read subsequent pages. */
      listDatasetGenerations: bindOperation(
        listDatasetGenerationsOperationDefinition,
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
      /** Starts a dataset generation, which creates examples for an existing dataset from your agent's traces. The dataset must be ACTIVE. Each generation produces one scenario type, set by scenarioType. When the generation finishes, AgentCore adds the examples to the dataset's draft. Examples that duplicate each other, or that duplicate examples already in the draft, are left out. */
      startDatasetGeneration: bindOperation(startDatasetGenerationOperation()),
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
      /** Updates the archive status of an Amazon Bedrock AgentCore Agent Insight. */
      updateAgentInsight: bindOperation(updateAgentInsightOperation()),
      /** Updates a browser stream. To use this operation, you must have permissions to perform the bedrock:UpdateBrowserStream action. */
      updateBrowserStream: bindOperation(updateBrowserStreamOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listABTestsPages: bindOperationPages(listABTestsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listActorsPages: bindOperationPages(listActorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentInsightsPages: bindOperationPages(
        listAgentInsightsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBatchEvaluationsPages: bindOperationPages(
        listBatchEvaluationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetGenerationsPages: bindOperationPages(
        listDatasetGenerationsOperationDefinition,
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
