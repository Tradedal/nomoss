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
  AgenticRetrieveResponseEvent as Schemas_AgenticRetrieveResponseEvent,
  AgenticRetrieveResultEvent as Schemas_AgenticRetrieveResultEvent,
  AgenticRetrieveStreamRequest as Schemas_AgenticRetrieveStreamRequest,
  AgenticRetrieveStreamResponse as Schemas_AgenticRetrieveStreamResponse,
  AgenticRetrieveTraceEvent as Schemas_AgenticRetrieveTraceEvent,
  AnalyzePromptEvent as Schemas_AnalyzePromptEvent,
  BadGatewayException as Schemas_BadGatewayException,
  CheckIngestedDocumentAclRequest as Schemas_CheckIngestedDocumentAclRequest,
  CheckIngestedDocumentAclResponseContent as Schemas_CheckIngestedDocumentAclResponseContent,
  CitationEvent as Schemas_CitationEvent,
  ConflictException as Schemas_ConflictException,
  CreateInvocationRequest as Schemas_CreateInvocationRequest,
  CreateInvocationResponseContent as Schemas_CreateInvocationResponseContent,
  CreateSessionRequest as Schemas_CreateSessionRequest,
  CreateSessionResponseContent as Schemas_CreateSessionResponseContent,
  DeleteAgentMemoryRequest as Schemas_DeleteAgentMemoryRequest,
  DeleteSessionRequest as Schemas_DeleteSessionRequest,
  DependencyFailedException as Schemas_DependencyFailedException,
  EndSessionRequest as Schemas_EndSessionRequest,
  EndSessionResponseContent as Schemas_EndSessionResponseContent,
  FilePart as Schemas_FilePart,
  FlowCompletionEvent as Schemas_FlowCompletionEvent,
  FlowMultiTurnInputRequestEvent as Schemas_FlowMultiTurnInputRequestEvent,
  FlowOutputEvent as Schemas_FlowOutputEvent,
  FlowTraceEvent as Schemas_FlowTraceEvent,
  GenerateQueryRequest as Schemas_GenerateQueryRequest,
  GenerateQueryResponseContent as Schemas_GenerateQueryResponseContent,
  GetAgentMemoryRequest as Schemas_GetAgentMemoryRequest,
  GetAgentMemoryResponseContent as Schemas_GetAgentMemoryResponseContent,
  GetDocumentContentRequest as Schemas_GetDocumentContentRequest,
  GetDocumentContentResponseContent as Schemas_GetDocumentContentResponseContent,
  GetExecutionFlowSnapshotRequest as Schemas_GetExecutionFlowSnapshotRequest,
  GetExecutionFlowSnapshotResponseContent as Schemas_GetExecutionFlowSnapshotResponseContent,
  GetFlowExecutionRequest as Schemas_GetFlowExecutionRequest,
  GetFlowExecutionResponseContent as Schemas_GetFlowExecutionResponseContent,
  GetIngestedDocumentAclRequest as Schemas_GetIngestedDocumentAclRequest,
  GetIngestedDocumentAclResponseContent as Schemas_GetIngestedDocumentAclResponseContent,
  GetInvocationStepRequest as Schemas_GetInvocationStepRequest,
  GetInvocationStepResponseContent as Schemas_GetInvocationStepResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  GuardrailEvent as Schemas_GuardrailEvent,
  InlineAgentFilePart as Schemas_InlineAgentFilePart,
  InlineAgentPayloadPart as Schemas_InlineAgentPayloadPart,
  InlineAgentReturnControlPayload as Schemas_InlineAgentReturnControlPayload,
  InlineAgentTracePart as Schemas_InlineAgentTracePart,
  InternalServerException as Schemas_InternalServerException,
  InvokeAgentRequest as Schemas_InvokeAgentRequest,
  InvokeAgentResponse as Schemas_InvokeAgentResponse,
  InvokeFlowRequest as Schemas_InvokeFlowRequest,
  InvokeFlowResponse as Schemas_InvokeFlowResponse,
  InvokeInlineAgentRequest as Schemas_InvokeInlineAgentRequest,
  InvokeInlineAgentResponse as Schemas_InvokeInlineAgentResponse,
  ListFlowExecutionEventsRequest as Schemas_ListFlowExecutionEventsRequest,
  ListFlowExecutionEventsResponseContent as Schemas_ListFlowExecutionEventsResponseContent,
  ListFlowExecutionsRequest as Schemas_ListFlowExecutionsRequest,
  ListFlowExecutionsResponseContent as Schemas_ListFlowExecutionsResponseContent,
  ListInvocationStepsRequest as Schemas_ListInvocationStepsRequest,
  ListInvocationStepsResponseContent as Schemas_ListInvocationStepsResponseContent,
  ListInvocationsRequest as Schemas_ListInvocationsRequest,
  ListInvocationsResponseContent as Schemas_ListInvocationsResponseContent,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ModelNotReadyException as Schemas_ModelNotReadyException,
  OptimizedPromptEvent as Schemas_OptimizedPromptEvent,
  OptimizePromptRequest as Schemas_OptimizePromptRequest,
  OptimizePromptResponse as Schemas_OptimizePromptResponse,
  PayloadPart as Schemas_PayloadPart,
  PutInvocationStepRequest as Schemas_PutInvocationStepRequest,
  PutInvocationStepResponseContent as Schemas_PutInvocationStepResponseContent,
  RerankRequest as Schemas_RerankRequest,
  RerankResponseContent as Schemas_RerankResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RetrieveAndGenerateOutputEvent as Schemas_RetrieveAndGenerateOutputEvent,
  RetrieveAndGenerateRequest as Schemas_RetrieveAndGenerateRequest,
  RetrieveAndGenerateResponseContent as Schemas_RetrieveAndGenerateResponseContent,
  RetrieveAndGenerateStreamRequest as Schemas_RetrieveAndGenerateStreamRequest,
  RetrieveAndGenerateStreamResponse as Schemas_RetrieveAndGenerateStreamResponse,
  RetrieveRequest as Schemas_RetrieveRequest,
  RetrieveResponseContent as Schemas_RetrieveResponseContent,
  ReturnControlPayload as Schemas_ReturnControlPayload,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartFlowExecutionRequest as Schemas_StartFlowExecutionRequest,
  StartFlowExecutionResponseContent as Schemas_StartFlowExecutionResponseContent,
  StopFlowExecutionRequest as Schemas_StopFlowExecutionRequest,
  StopFlowExecutionResponseContent as Schemas_StopFlowExecutionResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TracePart as Schemas_TracePart,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateSessionRequest as Schemas_UpdateSessionRequest,
  UpdateSessionResponseContent as Schemas_UpdateSessionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bedrockAgentRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.bedrockagentruntime#AmazonBedrockAgentRunTimeService",
  version: "2023-07-26",
  protocol: "restJson1",
  signingName: "bedrock",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent-runtime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent-runtime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent-runtime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent-runtime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent-runtime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent-runtime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent-runtime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent-runtime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent-runtime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent-runtime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent-runtime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent-runtime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent-runtime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent-runtime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent-runtime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent-runtime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent-runtime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent-runtime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent-runtime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent-runtime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent-runtime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent-runtime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent-runtime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent-runtime-fips.{region}.api.amazonwebservices.eu",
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

const bedrockAgentRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bedrockAgentRuntimeErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: Schemas_BadGatewayException,
};

const bedrockAgentRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bedrockAgentRuntimeErrorDependencyFailedException = {
  name: "DependencyFailedException",
  retryable: null,
  schema: Schemas_DependencyFailedException,
};

const bedrockAgentRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockAgentRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockAgentRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bedrockAgentRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockAgentRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockAgentRuntimeErrorModelNotReadyException = {
  name: "ModelNotReadyException",
  retryable: null,
  schema: Schemas_ModelNotReadyException,
};

const agenticRetrieveStreamOperation = () =>
  ({
    name: "AgenticRetrieveStream",
    httpVersion: "h2",
    method: "POST",
    path: "/agenticRetrieveStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AgenticRetrieveStreamRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "retrievalInstructionConfiguration",
          "messages",
          "retrievers",
          "agenticRetrieveConfiguration",
          "userContext",
          "memoryConfiguration",
          "generateResponse",
          "policyConfiguration",
        ]),
      ),
    },
    input: Schemas_AgenticRetrieveStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_AgenticRetrieveStreamResponse.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
      ),
    ),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const checkIngestedDocumentAclOperation = () =>
  ({
    name: "CheckIngestedDocumentAcl",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/check-ingested-document-acl",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CheckIngestedDocumentAclRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_CheckIngestedDocumentAclRequest.mapFields(
        FxStruct_pick(["documentId", "userContext"]),
      ),
    },
    input: Schemas_CheckIngestedDocumentAclRequest,
    output: Schemas_CheckIngestedDocumentAclResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const createInvocationOperation = () =>
  ({
    name: "CreateInvocation",
    method: "PUT",
    path: "/sessions/:sessionIdentifier/invocations/",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateInvocationRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
      payload: Schemas_CreateInvocationRequest.mapFields(
        FxStruct_pick(["description", "invocationId"]),
      ),
    },
    input: Schemas_CreateInvocationRequest,
    output: Schemas_CreateInvocationResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const createSessionOperation = () =>
  ({
    name: "CreateSession",
    method: "PUT",
    path: "/sessions/",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateSessionRequest.mapFields(
        FxStruct_pick(["encryptionKeyArn", "sessionMetadata", "tags"]),
      ),
    },
    input: Schemas_CreateSessionRequest,
    output: Schemas_CreateSessionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const deleteAgentMemoryOperation = () =>
  ({
    name: "DeleteAgentMemory",
    method: "DELETE",
    path: "/agents/:agentId/agentAliases/:agentAliasId/memories",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAgentMemoryRequest.mapFields(
        FxStruct_pick(["agentId", "agentAliasId"]),
      ),
      query: Schemas_DeleteAgentMemoryRequest.mapFields(
        FxStruct_pick(["memoryId", "sessionId"]),
      ),
    },
    input: Schemas_DeleteAgentMemoryRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const deleteSessionOperation = () =>
  ({
    name: "DeleteSession",
    method: "DELETE",
    path: "/sessions/:sessionIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSessionRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
    },
    input: Schemas_DeleteSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const endSessionOperation = () =>
  ({
    name: "EndSession",
    method: "PATCH",
    path: "/sessions/:sessionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_EndSessionRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
    },
    input: Schemas_EndSessionRequest,
    output: Schemas_EndSessionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const generateQueryOperation = () =>
  ({
    name: "GenerateQuery",
    method: "POST",
    path: "/generateQuery",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateQueryRequest.mapFields(
        FxStruct_pick(["queryGenerationInput", "transformationConfiguration"]),
      ),
    },
    input: Schemas_GenerateQueryRequest,
    output: Schemas_GenerateQueryResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getAgentMemoryOperation = () =>
  ({
    name: "GetAgentMemory",
    method: "GET",
    path: "/agents/:agentId/agentAliases/:agentAliasId/memories",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentMemoryRequest.mapFields(
        FxStruct_pick(["agentId", "agentAliasId"]),
      ),
      query: Schemas_GetAgentMemoryRequest.mapFields(
        FxStruct_pick(["maxItems", "nextToken", "memoryType", "memoryId"]),
      ),
    },
    input: Schemas_GetAgentMemoryRequest,
    output: Schemas_GetAgentMemoryResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getDocumentContentOperation = () =>
  ({
    name: "GetDocumentContent",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/documents/:documentId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDocumentContentRequest.mapFields(
        FxStruct_pick(["dataSourceId", "documentId", "knowledgeBaseId"]),
      ),
      payload: Schemas_GetDocumentContentRequest.mapFields(
        FxStruct_pick(["outputFormat", "userContext"]),
      ),
    },
    input: Schemas_GetDocumentContentRequest,
    output: Schemas_GetDocumentContentResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getExecutionFlowSnapshotOperation = () =>
  ({
    name: "GetExecutionFlowSnapshot",
    method: "GET",
    path: "/flows/:flowIdentifier/aliases/:flowAliasIdentifier/executions/:executionIdentifier/flowsnapshot",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExecutionFlowSnapshotRequest.mapFields(
        FxStruct_pick([
          "flowIdentifier",
          "executionIdentifier",
          "flowAliasIdentifier",
        ]),
      ),
    },
    input: Schemas_GetExecutionFlowSnapshotRequest,
    output: Schemas_GetExecutionFlowSnapshotResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getFlowExecutionOperation = () =>
  ({
    name: "GetFlowExecution",
    method: "GET",
    path: "/flows/:flowIdentifier/aliases/:flowAliasIdentifier/executions/:executionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFlowExecutionRequest.mapFields(
        FxStruct_pick([
          "flowIdentifier",
          "executionIdentifier",
          "flowAliasIdentifier",
        ]),
      ),
    },
    input: Schemas_GetFlowExecutionRequest,
    output: Schemas_GetFlowExecutionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getIngestedDocumentAclOperation = () =>
  ({
    name: "GetIngestedDocumentAcl",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/get-ingested-document-acl",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIngestedDocumentAclRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_GetIngestedDocumentAclRequest.mapFields(
        FxStruct_pick(["documentId"]),
      ),
    },
    input: Schemas_GetIngestedDocumentAclRequest,
    output: Schemas_GetIngestedDocumentAclResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getInvocationStepOperation = () =>
  ({
    name: "GetInvocationStep",
    method: "POST",
    path: "/sessions/:sessionIdentifier/invocationSteps/:invocationStepId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInvocationStepRequest.mapFields(
        FxStruct_pick(["invocationStepId", "sessionIdentifier"]),
      ),
      payload: Schemas_GetInvocationStepRequest.mapFields(
        FxStruct_pick(["invocationIdentifier"]),
      ),
    },
    input: Schemas_GetInvocationStepRequest,
    output: Schemas_GetInvocationStepResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/sessions/:sessionIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const invokeAgentOperation = () =>
  ({
    name: "InvokeAgent",
    httpVersion: "h2",
    method: "POST",
    path: "/agents/:agentId/agentAliases/:agentAliasId/sessions/:sessionId/text",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeAgentRequest.mapFields(
        FxStruct_pick(["agentId", "agentAliasId", "sessionId"]),
      ),
      headers: Schemas_InvokeAgentRequest.mapFields(
        FxStruct_pick(["sourceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          sourceArn: "x-amz-source-arn",
        }),
      ),
      payload: Schemas_InvokeAgentRequest.mapFields(
        FxStruct_pick([
          "sessionState",
          "endSession",
          "bedrockModelConfigurations",
          "promptCreationConfigurations",
          "inputText",
          "streamingConfigurations",
          "enableTrace",
          "memoryId",
        ]),
      ),
    },
    input: Schemas_InvokeAgentRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeAgentResponse.mapFields(
          FxStruct_pick(["contentType", "sessionId", "memoryId"]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "x-amzn-bedrock-agent-content-type",
            sessionId: "x-amz-bedrock-agent-session-id",
            memoryId: "x-amz-bedrock-agent-memory-id",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorModelNotReadyException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const invokeFlowOperation = () =>
  ({
    name: "InvokeFlow",
    httpVersion: "h2",
    method: "POST",
    path: "/flows/:flowIdentifier/aliases/:flowAliasIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeFlowRequest.mapFields(
        FxStruct_pick(["flowIdentifier", "flowAliasIdentifier"]),
      ),
      payload: Schemas_InvokeFlowRequest.mapFields(
        FxStruct_pick([
          "executionId",
          "modelPerformanceConfiguration",
          "inputs",
          "enableTrace",
        ]),
      ),
    },
    input: Schemas_InvokeFlowRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeFlowResponse.mapFields(
          FxStruct_pick(["executionId"]),
        ).pipe(
          FxSchema_encodeKeys({
            executionId: "x-amz-bedrock-flow-execution-id",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const invokeInlineAgentOperation = () =>
  ({
    name: "InvokeInlineAgent",
    httpVersion: "h2",
    method: "POST",
    path: "/agents/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeInlineAgentRequest.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      payload: Schemas_InvokeInlineAgentRequest.mapFields(
        FxStruct_pick([
          "inlineSessionState",
          "promptOverrideConfiguration",
          "endSession",
          "agentCollaboration",
          "customerEncryptionKeyArn",
          "actionGroups",
          "agentName",
          "inputText",
          "idleSessionTTLInSeconds",
          "guardrailConfiguration",
          "collaboratorConfigurations",
          "orchestrationType",
          "bedrockModelConfigurations",
          "promptCreationConfigurations",
          "instruction",
          "knowledgeBases",
          "foundationModel",
          "streamingConfigurations",
          "collaborators",
          "customOrchestration",
          "enableTrace",
        ]),
      ),
    },
    input: Schemas_InvokeInlineAgentRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeInlineAgentResponse.mapFields(
          FxStruct_pick(["contentType", "sessionId"]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "x-amzn-bedrock-agent-content-type",
            sessionId: "x-amz-bedrock-agent-session-id",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const listFlowExecutionEventsOperation = () =>
  ({
    name: "ListFlowExecutionEvents",
    method: "GET",
    path: "/flows/:flowIdentifier/aliases/:flowAliasIdentifier/executions/:executionIdentifier/events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFlowExecutionEventsRequest.mapFields(
        FxStruct_pick([
          "flowIdentifier",
          "executionIdentifier",
          "flowAliasIdentifier",
        ]),
      ),
      query: Schemas_ListFlowExecutionEventsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "eventType"]),
      ),
    },
    input: Schemas_ListFlowExecutionEventsRequest,
    output: Schemas_ListFlowExecutionEventsResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const listFlowExecutionsOperation = () =>
  ({
    name: "ListFlowExecutions",
    method: "GET",
    path: "/flows/:flowIdentifier/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFlowExecutionsRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      query: Schemas_ListFlowExecutionsRequest.mapFields(
        FxStruct_pick(["flowAliasIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFlowExecutionsRequest,
    output: Schemas_ListFlowExecutionsResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const listInvocationStepsOperation = () =>
  ({
    name: "ListInvocationSteps",
    method: "POST",
    path: "/sessions/:sessionIdentifier/invocationSteps/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInvocationStepsRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
      query: Schemas_ListInvocationStepsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_ListInvocationStepsRequest.mapFields(
        FxStruct_pick(["invocationIdentifier"]),
      ),
    },
    input: Schemas_ListInvocationStepsRequest,
    output: Schemas_ListInvocationStepsResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const listInvocationsOperation = () =>
  ({
    name: "ListInvocations",
    method: "POST",
    path: "/sessions/:sessionIdentifier/invocations/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInvocationsRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
      query: Schemas_ListInvocationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListInvocationsRequest,
    output: Schemas_ListInvocationsResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/sessions/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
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
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const optimizePromptOperation = () =>
  ({
    name: "OptimizePrompt",
    httpVersion: "h2",
    method: "POST",
    path: "/optimize-prompt",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_OptimizePromptRequest.mapFields(
        FxStruct_pick(["input", "targetModelId"]),
      ),
    },
    input: Schemas_OptimizePromptRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_OptimizePromptResponse.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
      ),
    ),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const putInvocationStepOperation = () =>
  ({
    name: "PutInvocationStep",
    method: "PUT",
    path: "/sessions/:sessionIdentifier/invocationSteps/",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PutInvocationStepRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
      payload: Schemas_PutInvocationStepRequest.mapFields(
        FxStruct_pick([
          "invocationStepTime",
          "invocationIdentifier",
          "payload",
          "invocationStepId",
        ]),
      ),
    },
    input: Schemas_PutInvocationStepRequest,
    output: Schemas_PutInvocationStepResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const rerankOperation = () =>
  ({
    name: "Rerank",
    method: "POST",
    path: "/rerank",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RerankRequest.mapFields(
        FxStruct_pick([
          "sources",
          "nextToken",
          "rerankingConfiguration",
          "queries",
        ]),
      ),
    },
    input: Schemas_RerankRequest,
    output: Schemas_RerankResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const retrieveOperation = () =>
  ({
    name: "Retrieve",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/retrieve",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RetrieveRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_RetrieveRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "retrievalConfiguration",
          "retrievalQuery",
          "userContext",
          "guardrailConfiguration",
        ]),
      ),
    },
    input: Schemas_RetrieveRequest,
    output: Schemas_RetrieveResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const retrieveAndGenerateOperation = () =>
  ({
    name: "RetrieveAndGenerate",
    method: "POST",
    path: "/retrieveAndGenerate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RetrieveAndGenerateRequest.mapFields(
        FxStruct_pick([
          "input",
          "sessionConfiguration",
          "retrieveAndGenerateConfiguration",
          "sessionId",
          "userContext",
        ]),
      ),
    },
    input: Schemas_RetrieveAndGenerateRequest,
    output: Schemas_RetrieveAndGenerateResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const retrieveAndGenerateStreamOperation = () =>
  ({
    name: "RetrieveAndGenerateStream",
    httpVersion: "h2",
    method: "POST",
    path: "/retrieveAndGenerateStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RetrieveAndGenerateStreamRequest.mapFields(
        FxStruct_pick([
          "input",
          "sessionConfiguration",
          "retrieveAndGenerateConfiguration",
          "sessionId",
          "userContext",
        ]),
      ),
    },
    input: Schemas_RetrieveAndGenerateStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_RetrieveAndGenerateStreamResponse.mapFields(
          FxStruct_pick(["sessionId"]),
        ).pipe(
          FxSchema_encodeKeys({
            sessionId: "x-amzn-bedrock-knowledge-base-session-id",
          }),
        ),
      ),
    ),
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const startFlowExecutionOperation = () =>
  ({
    name: "StartFlowExecution",
    method: "POST",
    path: "/flows/:flowIdentifier/aliases/:flowAliasIdentifier/executions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartFlowExecutionRequest.mapFields(
        FxStruct_pick(["flowIdentifier", "flowAliasIdentifier"]),
      ),
      payload: Schemas_StartFlowExecutionRequest.mapFields(
        FxStruct_pick([
          "flowExecutionName",
          "modelPerformanceConfiguration",
          "inputs",
        ]),
      ),
    },
    input: Schemas_StartFlowExecutionRequest,
    output: Schemas_StartFlowExecutionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const stopFlowExecutionOperation = () =>
  ({
    name: "StopFlowExecution",
    method: "POST",
    path: "/flows/:flowIdentifier/aliases/:flowAliasIdentifier/executions/:executionIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopFlowExecutionRequest.mapFields(
        FxStruct_pick([
          "flowIdentifier",
          "executionIdentifier",
          "flowAliasIdentifier",
        ]),
      ),
    },
    input: Schemas_StopFlowExecutionRequest,
    output: Schemas_StopFlowExecutionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorBadGatewayException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorDependencyFailedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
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
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorServiceQuotaExceededException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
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
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

const updateSessionOperation = () =>
  ({
    name: "UpdateSession",
    method: "PUT",
    path: "/sessions/:sessionIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick(["sessionIdentifier"]),
      ),
      payload: Schemas_UpdateSessionRequest.mapFields(
        FxStruct_pick(["sessionMetadata"]),
      ),
    },
    input: Schemas_UpdateSessionRequest,
    output: Schemas_UpdateSessionResponseContent,
    errors: [
      bedrockAgentRuntimeErrorAccessDeniedException,
      bedrockAgentRuntimeErrorConflictException,
      bedrockAgentRuntimeErrorInternalServerException,
      bedrockAgentRuntimeErrorResourceNotFoundException,
      bedrockAgentRuntimeErrorThrottlingException,
      bedrockAgentRuntimeErrorValidationException,
    ],
  }) as const;

/** Retrieves information from one or more knowledge bases using an agentic approach. Agentic retrieval uses a foundation model to intelligently decompose complex queries into sub-queries and iteratively retrieve relevant information from your knowledge bases. This approach improves retrieval accuracy for complex, multi-step questions that a single retrieval pass might not fully address. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeAgenticRetrieveStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        agenticRetrieveStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("badGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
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
            eventType: FxSchema_Literal("responseEvent"),
            payload: awsJsonEventPayload(Schemas_AgenticRetrieveResponseEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("result"),
            payload: awsJsonEventPayload(Schemas_AgenticRetrieveResultEvent),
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
            eventType: FxSchema_Literal("traceEvent"),
            payload: awsJsonEventPayload(Schemas_AgenticRetrieveTraceEvent),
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

/** Checks whether a user has access to a specific document by verifying against the ingested access control list (ACL) in a knowledge base. Use this operation to validate that document-level access control is working as expected after ingestion. To use this operation, you must have the bedrock:CheckIngestedDocumentAcl permission. */
export const makeCheckIngestedDocumentAcl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      checkIngestedDocumentAclOperation(),
    ),
  );

/** Creates a new invocation within a session. An invocation groups the related invocation steps that store the content from a conversation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeCreateInvocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(createInvocationOperation()),
  );

/** Creates a session to temporarily store conversations for generative AI (GenAI) applications built with open-source frameworks such as LangGraph and LlamaIndex. Sessions enable you to save the state of conversations at checkpoints, with the added security and infrastructure of Amazon Web Services. For more information, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeCreateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(createSessionOperation()),
  );

/** Deletes memory from the specified memory identifier. Success means AWS accepted the request. */
export const makeDeleteAgentMemory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(deleteAgentMemoryOperation()),
  );

/** Deletes a session that you ended. You can't delete a session with an ACTIVE status. To delete an active session, you must first end it with the EndSession API operation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. Success means AWS accepted the request. */
export const makeDeleteSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(deleteSessionOperation()),
  );

/** Ends the session. After you end a session, you can still access its content but you can’t add to it. To delete the session and it's content, you use the DeleteSession API operation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeEndSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(endSessionOperation()),
  );

/** Generates an SQL query from a natural language query. For more information, see Generate a query for structured data in the Amazon Bedrock User Guide. */
export const makeGenerateQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(generateQueryOperation()),
  );

/** Gets the sessions stored in the memory of the agent. This call returns one page. Use getAgentMemoryPages to read subsequent pages. */
export const makeGetAgentMemory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getAgentMemoryOperation()),
  );

/** Retrieves the content of an ingested document from a knowledge base. Returns a pre-signed URL for secure document access. */
export const makeGetDocumentContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      getDocumentContentOperation(),
    ),
  );

/** Retrieves the flow definition snapshot used for a flow execution. The snapshot represents the flow metadata and definition as it existed at the time the execution was started. Note that even if the flow is edited after an execution starts, the snapshot connected to the execution remains unchanged. */
export const makeGetExecutionFlowSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      getExecutionFlowSnapshotOperation(),
    ),
  );

/** Retrieves details about a specific flow execution, including its status, start and end times, and any errors that occurred during execution. */
export const makeGetFlowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getFlowExecutionOperation()),
  );

/** Retrieves the ingested access control list (ACL) for a specific document in a knowledge base. Use this operation to inspect the allow and deny lists that were ingested for a document to troubleshoot access control issues. To use this operation, you must have the bedrock:GetIngestedDocumentAcl permission. */
export const makeGetIngestedDocumentAcl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      getIngestedDocumentAclOperation(),
    ),
  );

/** Retrieves the details of a specific invocation step within an invocation in a session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeGetInvocationStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getInvocationStepOperation()),
  );

/** Retrieves details about a specific session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getSessionOperation()),
  );

/** Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers. For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing customers can continue to use the service as normal. For more information, see Amazon Bedrock Agents Classic availability change. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeAgent = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        invokeAgentOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("badGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("chunk"),
            payload: awsJsonEventPayload(Schemas_PayloadPart),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("files"),
            payload: awsJsonEventPayload(Schemas_FilePart),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("modelNotReadyException"),
            payload: awsJsonEventPayload(Schemas_ModelNotReadyException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("returnControl"),
            payload: awsJsonEventPayload(Schemas_ReturnControlPayload),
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
            eventType: FxSchema_Literal("trace"),
            payload: awsJsonEventPayload(Schemas_TracePart),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("validationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { completion: response.body }),
      ),
    ),
  );

/** Invokes an alias of a flow to run the inputs that you specify and return the output of each node as a stream. If there's an error, the error is returned. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeFlow = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        invokeFlowOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("badGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("flowCompletionEvent"),
            payload: awsJsonEventPayload(Schemas_FlowCompletionEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("flowMultiTurnInputRequestEvent"),
            payload: awsJsonEventPayload(
              Schemas_FlowMultiTurnInputRequestEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("flowOutputEvent"),
            payload: awsJsonEventPayload(Schemas_FlowOutputEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("flowTraceEvent"),
            payload: awsJsonEventPayload(Schemas_FlowTraceEvent),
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
        FxStruct_assign(response.headers, { responseStream: response.body }),
      ),
    ),
  );

/** Invokes an inline Amazon Bedrock agent using the configurations you provide with the request. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeInlineAgent = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        invokeInlineAgentOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("badGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("chunk"),
            payload: awsJsonEventPayload(Schemas_InlineAgentPayloadPart),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("files"),
            payload: awsJsonEventPayload(Schemas_InlineAgentFilePart),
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
            eventType: FxSchema_Literal("returnControl"),
            payload: awsJsonEventPayload(
              Schemas_InlineAgentReturnControlPayload,
            ),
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
            eventType: FxSchema_Literal("trace"),
            payload: awsJsonEventPayload(Schemas_InlineAgentTracePart),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("validationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { completion: response.body }),
      ),
    ),
  );

/** Lists events that occurred during a flow execution. Events provide detailed information about the execution progress, including node inputs and outputs, flow inputs and outputs, condition results, and failure events. This call returns one page. Use listFlowExecutionEventsPages to read subsequent pages. */
export const makeListFlowExecutionEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listFlowExecutionEventsOperation(),
    ),
  );

/** Lists all executions of a flow. Results can be paginated and include summary information about each execution, such as status, start and end times, and the execution's Amazon Resource Name (ARN). This call returns one page. Use listFlowExecutionsPages to read subsequent pages. */
export const makeListFlowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listFlowExecutionsOperation(),
    ),
  );

/** Lists all invocation steps associated with a session and optionally, an invocation within the session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listInvocationStepsPages to read subsequent pages. */
export const makeListInvocationSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listInvocationStepsOperation(),
    ),
  );

/** Lists all invocations associated with a specific session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listInvocationsPages to read subsequent pages. */
export const makeListInvocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(listInvocationsOperation()),
  );

/** Lists all sessions in your Amazon Web Services account. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(listSessionsOperation()),
  );

/** List all the tags for the resource you specify. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listTagsForResourceOperation(),
    ),
  );

/** Optimizes a prompt for the task that you specify. For more information, see Optimize a prompt in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeOptimizePrompt = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        optimizePromptOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("analyzePromptEvent"),
            payload: awsJsonEventPayload(Schemas_AnalyzePromptEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("badGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("optimizedPromptEvent"),
            payload: awsJsonEventPayload(Schemas_OptimizedPromptEvent),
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
        FxStruct_assign(response.headers, { optimizedPrompt: response.body }),
      ),
    ),
  );

/** Add an invocation step to an invocation in a session. An invocation step stores fine-grained state checkpoints, including text and images, for each interaction. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makePutInvocationStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(putInvocationStepOperation()),
  );

/** Reranks the relevance of sources based on queries. For more information, see Improve the relevance of query responses with a reranker model. This call returns one page. Use rerankPages to read subsequent pages. */
export const makeRerank = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(rerankOperation()),
  );

/** Queries a knowledge base and retrieves information from it. This call returns one page. Use retrievePages to read subsequent pages. */
export const makeRetrieve = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(retrieveOperation()),
  );

/** Queries a knowledge base and generates responses based on the retrieved results and using the specified foundation model or inference profile. The response only cites sources that are relevant to the query. */
export const makeRetrieveAndGenerate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      retrieveAndGenerateOperation(),
    ),
  );

/** Queries a knowledge base and generates responses based on the retrieved results, with output in streaming format. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeRetrieveAndGenerateStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        retrieveAndGenerateStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("badGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("citation"),
            payload: awsJsonEventPayload(Schemas_CitationEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("guardrail"),
            payload: awsJsonEventPayload(Schemas_GuardrailEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("output"),
            payload: awsJsonEventPayload(
              Schemas_RetrieveAndGenerateOutputEvent,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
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

/** Starts an execution of an Amazon Bedrock flow. Unlike flows that run until completion or time out after five minutes, flow executions let you run flows asynchronously for longer durations. Flow executions also yield control so that your application can perform other tasks. */
export const makeStartFlowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      startFlowExecutionOperation(),
    ),
  );

/** Stops an Amazon Bedrock flow's execution. This operation prevents further processing of the flow and changes the execution status to Aborted. */
export const makeStopFlowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(stopFlowExecutionOperation()),
  );

/** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(tagResourceOperation()),
  );

/** Remove tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(untagResourceOperation()),
  );

/** Updates the metadata or encryption settings of a session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeUpdateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(updateSessionOperation()),
  );

/** The makeBedrockAgentRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentRuntimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService);
    const bindOperation = aws.bindOperation(bedrockAgentRuntimeService);
    const bindOperationPages = aws.bindOperationPages(
      bedrockAgentRuntimeService,
    );
    const getAgentMemoryOperationDefinition = getAgentMemoryOperation();
    const listFlowExecutionEventsOperationDefinition =
      listFlowExecutionEventsOperation();
    const listFlowExecutionsOperationDefinition = listFlowExecutionsOperation();
    const listInvocationStepsOperationDefinition =
      listInvocationStepsOperation();
    const listInvocationsOperationDefinition = listInvocationsOperation();
    const listSessionsOperationDefinition = listSessionsOperation();
    const rerankOperationDefinition = rerankOperation();
    const retrieveOperationDefinition = retrieveOperation();
    return {
      /** Retrieves information from one or more knowledge bases using an agentic approach. Agentic retrieval uses a foundation model to intelligently decompose complex queries into sub-queries and iteratively retrieve relevant information from your knowledge bases. This approach improves retrieval accuracy for complex, multi-step questions that a single retrieval pass might not fully address. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      agenticRetrieveStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          agenticRetrieveStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("badGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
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
              eventType: FxSchema_Literal("responseEvent"),
              payload: awsJsonEventPayload(
                Schemas_AgenticRetrieveResponseEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("result"),
              payload: awsJsonEventPayload(Schemas_AgenticRetrieveResultEvent),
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
              eventType: FxSchema_Literal("traceEvent"),
              payload: awsJsonEventPayload(Schemas_AgenticRetrieveTraceEvent),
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
      /** Checks whether a user has access to a specific document by verifying against the ingested access control list (ACL) in a knowledge base. Use this operation to validate that document-level access control is working as expected after ingestion. To use this operation, you must have the bedrock:CheckIngestedDocumentAcl permission. */
      checkIngestedDocumentAcl: bindOperation(
        checkIngestedDocumentAclOperation(),
      ),
      /** Creates a new invocation within a session. An invocation groups the related invocation steps that store the content from a conversation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      createInvocation: bindOperation(createInvocationOperation()),
      /** Creates a session to temporarily store conversations for generative AI (GenAI) applications built with open-source frameworks such as LangGraph and LlamaIndex. Sessions enable you to save the state of conversations at checkpoints, with the added security and infrastructure of Amazon Web Services. For more information, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      createSession: bindOperation(createSessionOperation()),
      /** Deletes memory from the specified memory identifier. Success means AWS accepted the request. */
      deleteAgentMemory: bindOperation(deleteAgentMemoryOperation()),
      /** Deletes a session that you ended. You can't delete a session with an ACTIVE status. To delete an active session, you must first end it with the EndSession API operation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. Success means AWS accepted the request. */
      deleteSession: bindOperation(deleteSessionOperation()),
      /** Ends the session. After you end a session, you can still access its content but you can’t add to it. To delete the session and it's content, you use the DeleteSession API operation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      endSession: bindOperation(endSessionOperation()),
      /** Generates an SQL query from a natural language query. For more information, see Generate a query for structured data in the Amazon Bedrock User Guide. */
      generateQuery: bindOperation(generateQueryOperation()),
      /** Gets the sessions stored in the memory of the agent. This call returns one page. Use getAgentMemoryPages to read subsequent pages. */
      getAgentMemory: bindOperation(getAgentMemoryOperationDefinition),
      /** Retrieves the content of an ingested document from a knowledge base. Returns a pre-signed URL for secure document access. */
      getDocumentContent: bindOperation(getDocumentContentOperation()),
      /** Retrieves the flow definition snapshot used for a flow execution. The snapshot represents the flow metadata and definition as it existed at the time the execution was started. Note that even if the flow is edited after an execution starts, the snapshot connected to the execution remains unchanged. */
      getExecutionFlowSnapshot: bindOperation(
        getExecutionFlowSnapshotOperation(),
      ),
      /** Retrieves details about a specific flow execution, including its status, start and end times, and any errors that occurred during execution. */
      getFlowExecution: bindOperation(getFlowExecutionOperation()),
      /** Retrieves the ingested access control list (ACL) for a specific document in a knowledge base. Use this operation to inspect the allow and deny lists that were ingested for a document to troubleshoot access control issues. To use this operation, you must have the bedrock:GetIngestedDocumentAcl permission. */
      getIngestedDocumentAcl: bindOperation(getIngestedDocumentAclOperation()),
      /** Retrieves the details of a specific invocation step within an invocation in a session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      getInvocationStep: bindOperation(getInvocationStepOperation()),
      /** Retrieves details about a specific session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      getSession: bindOperation(getSessionOperation()),
      /** Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers. For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing customers can continue to use the service as normal. For more information, see Amazon Bedrock Agents Classic availability change. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeAgent: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeAgentOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("badGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("chunk"),
              payload: awsJsonEventPayload(Schemas_PayloadPart),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("files"),
              payload: awsJsonEventPayload(Schemas_FilePart),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("modelNotReadyException"),
              payload: awsJsonEventPayload(Schemas_ModelNotReadyException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("returnControl"),
              payload: awsJsonEventPayload(Schemas_ReturnControlPayload),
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
              eventType: FxSchema_Literal("trace"),
              payload: awsJsonEventPayload(Schemas_TracePart),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("validationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { completion: response.body }),
        ),
      ),
      /** Invokes an alias of a flow to run the inputs that you specify and return the output of each node as a stream. If there's an error, the error is returned. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeFlow: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeFlowOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("badGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("flowCompletionEvent"),
              payload: awsJsonEventPayload(Schemas_FlowCompletionEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("flowMultiTurnInputRequestEvent"),
              payload: awsJsonEventPayload(
                Schemas_FlowMultiTurnInputRequestEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("flowOutputEvent"),
              payload: awsJsonEventPayload(Schemas_FlowOutputEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("flowTraceEvent"),
              payload: awsJsonEventPayload(Schemas_FlowTraceEvent),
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
          FxStruct_assign(response.headers, { responseStream: response.body }),
        ),
      ),
      /** Invokes an inline Amazon Bedrock agent using the configurations you provide with the request. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeInlineAgent: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeInlineAgentOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("badGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("chunk"),
              payload: awsJsonEventPayload(Schemas_InlineAgentPayloadPart),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("files"),
              payload: awsJsonEventPayload(Schemas_InlineAgentFilePart),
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
              eventType: FxSchema_Literal("returnControl"),
              payload: awsJsonEventPayload(
                Schemas_InlineAgentReturnControlPayload,
              ),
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
              eventType: FxSchema_Literal("trace"),
              payload: awsJsonEventPayload(Schemas_InlineAgentTracePart),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("validationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { completion: response.body }),
        ),
      ),
      /** Lists events that occurred during a flow execution. Events provide detailed information about the execution progress, including node inputs and outputs, flow inputs and outputs, condition results, and failure events. This call returns one page. Use listFlowExecutionEventsPages to read subsequent pages. */
      listFlowExecutionEvents: bindOperation(
        listFlowExecutionEventsOperationDefinition,
      ),
      /** Lists all executions of a flow. Results can be paginated and include summary information about each execution, such as status, start and end times, and the execution's Amazon Resource Name (ARN). This call returns one page. Use listFlowExecutionsPages to read subsequent pages. */
      listFlowExecutions: bindOperation(listFlowExecutionsOperationDefinition),
      /** Lists all invocation steps associated with a session and optionally, an invocation within the session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listInvocationStepsPages to read subsequent pages. */
      listInvocationSteps: bindOperation(
        listInvocationStepsOperationDefinition,
      ),
      /** Lists all invocations associated with a specific session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listInvocationsPages to read subsequent pages. */
      listInvocations: bindOperation(listInvocationsOperationDefinition),
      /** Lists all sessions in your Amazon Web Services account. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
      listSessions: bindOperation(listSessionsOperationDefinition),
      /** List all the tags for the resource you specify. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Optimizes a prompt for the task that you specify. For more information, see Optimize a prompt in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      optimizePrompt: FxFunction_flow(
        bindEventStreamResponseOperation(
          optimizePromptOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("analyzePromptEvent"),
              payload: awsJsonEventPayload(Schemas_AnalyzePromptEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("badGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("optimizedPromptEvent"),
              payload: awsJsonEventPayload(Schemas_OptimizedPromptEvent),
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
          FxStruct_assign(response.headers, { optimizedPrompt: response.body }),
        ),
      ),
      /** Add an invocation step to an invocation in a session. An invocation step stores fine-grained state checkpoints, including text and images, for each interaction. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      putInvocationStep: bindOperation(putInvocationStepOperation()),
      /** Reranks the relevance of sources based on queries. For more information, see Improve the relevance of query responses with a reranker model. This call returns one page. Use rerankPages to read subsequent pages. */
      rerank: bindOperation(rerankOperationDefinition),
      /** Queries a knowledge base and retrieves information from it. This call returns one page. Use retrievePages to read subsequent pages. */
      retrieve: bindOperation(retrieveOperationDefinition),
      /** Queries a knowledge base and generates responses based on the retrieved results and using the specified foundation model or inference profile. The response only cites sources that are relevant to the query. */
      retrieveAndGenerate: bindOperation(retrieveAndGenerateOperation()),
      /** Queries a knowledge base and generates responses based on the retrieved results, with output in streaming format. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      retrieveAndGenerateStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          retrieveAndGenerateStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("badGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("citation"),
              payload: awsJsonEventPayload(Schemas_CitationEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("guardrail"),
              payload: awsJsonEventPayload(Schemas_GuardrailEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("output"),
              payload: awsJsonEventPayload(
                Schemas_RetrieveAndGenerateOutputEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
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
      /** Starts an execution of an Amazon Bedrock flow. Unlike flows that run until completion or time out after five minutes, flow executions let you run flows asynchronously for longer durations. Flow executions also yield control so that your application can perform other tasks. */
      startFlowExecution: bindOperation(startFlowExecutionOperation()),
      /** Stops an Amazon Bedrock flow's execution. This operation prevents further processing of the flow and changes the execution status to Aborted. */
      stopFlowExecution: bindOperation(stopFlowExecutionOperation()),
      /** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the metadata or encryption settings of a session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
      updateSession: bindOperation(updateSessionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgentMemoryPages: bindOperationPages(
        getAgentMemoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowExecutionEventsPages: bindOperationPages(
        listFlowExecutionEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowExecutionsPages: bindOperationPages(
        listFlowExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvocationStepsPages: bindOperationPages(
        listInvocationStepsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvocationsPages: bindOperationPages(
        listInvocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      rerankPages: bindOperationPages(rerankOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      retrievePages: bindOperationPages(retrieveOperationDefinition),
    };
  },
);
