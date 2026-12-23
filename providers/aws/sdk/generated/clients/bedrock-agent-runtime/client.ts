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
  AgenticRetrieveResponseEvent,
  AgenticRetrieveResultEvent,
  AgenticRetrieveStreamRequest,
  AgenticRetrieveStreamResponse,
  AgenticRetrieveTraceEvent,
  AnalyzePromptEvent,
  BadGatewayException,
  CheckIngestedDocumentAclRequest,
  CheckIngestedDocumentAclResponseContent,
  CitationEvent,
  ConflictException,
  CreateInvocationRequest,
  CreateInvocationResponseContent,
  CreateSessionRequest,
  CreateSessionResponseContent,
  DeleteAgentMemoryRequest,
  DeleteSessionRequest,
  DependencyFailedException,
  EndSessionRequest,
  EndSessionResponseContent,
  FilePart,
  FlowCompletionEvent,
  FlowMultiTurnInputRequestEvent,
  FlowOutputEvent,
  FlowTraceEvent,
  GenerateQueryRequest,
  GenerateQueryResponseContent,
  GetAgentMemoryRequest,
  GetAgentMemoryResponseContent,
  GetDocumentContentRequest,
  GetDocumentContentResponseContent,
  GetExecutionFlowSnapshotRequest,
  GetExecutionFlowSnapshotResponseContent,
  GetFlowExecutionRequest,
  GetFlowExecutionResponseContent,
  GetIngestedDocumentAclRequest,
  GetIngestedDocumentAclResponseContent,
  GetInvocationStepRequest,
  GetInvocationStepResponseContent,
  GetSessionRequest,
  GetSessionResponseContent,
  GuardrailEvent,
  InlineAgentFilePart,
  InlineAgentPayloadPart,
  InlineAgentReturnControlPayload,
  InlineAgentTracePart,
  InternalServerException,
  InvokeAgentRequest,
  InvokeAgentResponse,
  InvokeFlowRequest,
  InvokeFlowResponse,
  InvokeInlineAgentRequest,
  InvokeInlineAgentResponse,
  ListFlowExecutionEventsRequest,
  ListFlowExecutionEventsResponseContent,
  ListFlowExecutionsRequest,
  ListFlowExecutionsResponseContent,
  ListInvocationStepsRequest,
  ListInvocationStepsResponseContent,
  ListInvocationsRequest,
  ListInvocationsResponseContent,
  ListSessionsRequest,
  ListSessionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ModelNotReadyException,
  OptimizedPromptEvent,
  OptimizePromptRequest,
  OptimizePromptResponse,
  PayloadPart,
  PutInvocationStepRequest,
  PutInvocationStepResponseContent,
  RerankRequest,
  RerankResponseContent,
  ResourceNotFoundException,
  RetrieveAndGenerateOutputEvent,
  RetrieveAndGenerateRequest,
  RetrieveAndGenerateResponseContent,
  RetrieveAndGenerateStreamRequest,
  RetrieveAndGenerateStreamResponse,
  RetrieveRequest,
  RetrieveResponseContent,
  ReturnControlPayload,
  ServiceQuotaExceededException,
  StartFlowExecutionRequest,
  StartFlowExecutionResponseContent,
  StopFlowExecutionRequest,
  StopFlowExecutionResponseContent,
  TagResourceRequest,
  ThrottlingException,
  TracePart,
  UntagResourceRequest,
  UpdateSessionRequest,
  UpdateSessionResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const bedrockAgentRuntimeErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: BadGatewayException,
};

const bedrockAgentRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const bedrockAgentRuntimeErrorDependencyFailedException = {
  name: "DependencyFailedException",
  retryable: null,
  schema: DependencyFailedException,
};

const bedrockAgentRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bedrockAgentRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bedrockAgentRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const bedrockAgentRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const bedrockAgentRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const bedrockAgentRuntimeErrorModelNotReadyException = {
  name: "ModelNotReadyException",
  retryable: null,
  schema: ModelNotReadyException,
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
      payload: AgenticRetrieveStreamRequest.mapFields(
        pick([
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
    input: AgenticRetrieveStreamRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        AgenticRetrieveStreamResponse.mapFields(pick([])).pipe(encodeKeys({})),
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
      params: CheckIngestedDocumentAclRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: CheckIngestedDocumentAclRequest.mapFields(
        pick(["documentId", "userContext"]),
      ),
    },
    input: CheckIngestedDocumentAclRequest,
    output: CheckIngestedDocumentAclResponseContent,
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
      params: CreateInvocationRequest.mapFields(pick(["sessionIdentifier"])),
      payload: CreateInvocationRequest.mapFields(
        pick(["description", "invocationId"]),
      ),
    },
    input: CreateInvocationRequest,
    output: CreateInvocationResponseContent,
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
      payload: CreateSessionRequest.mapFields(
        pick(["encryptionKeyArn", "sessionMetadata", "tags"]),
      ),
    },
    input: CreateSessionRequest,
    output: CreateSessionResponseContent,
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
      params: DeleteAgentMemoryRequest.mapFields(
        pick(["agentId", "agentAliasId"]),
      ),
      query: DeleteAgentMemoryRequest.mapFields(
        pick(["memoryId", "sessionId"]),
      ),
    },
    input: DeleteAgentMemoryRequest,
    output: Empty(202),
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
      params: DeleteSessionRequest.mapFields(pick(["sessionIdentifier"])),
    },
    input: DeleteSessionRequest,
    output: Empty(200),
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
      params: EndSessionRequest.mapFields(pick(["sessionIdentifier"])),
    },
    input: EndSessionRequest,
    output: EndSessionResponseContent,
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
      payload: GenerateQueryRequest.mapFields(
        pick(["queryGenerationInput", "transformationConfiguration"]),
      ),
    },
    input: GenerateQueryRequest,
    output: GenerateQueryResponseContent,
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
      params: GetAgentMemoryRequest.mapFields(
        pick(["agentId", "agentAliasId"]),
      ),
      query: GetAgentMemoryRequest.mapFields(
        pick(["maxItems", "nextToken", "memoryType", "memoryId"]),
      ),
    },
    input: GetAgentMemoryRequest,
    output: GetAgentMemoryResponseContent,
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
      params: GetDocumentContentRequest.mapFields(
        pick(["dataSourceId", "documentId", "knowledgeBaseId"]),
      ),
      payload: GetDocumentContentRequest.mapFields(
        pick(["mediaId", "outputFormat", "userContext"]),
      ),
    },
    input: GetDocumentContentRequest,
    output: GetDocumentContentResponseContent,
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
      params: GetExecutionFlowSnapshotRequest.mapFields(
        pick(["flowIdentifier", "executionIdentifier", "flowAliasIdentifier"]),
      ),
    },
    input: GetExecutionFlowSnapshotRequest,
    output: GetExecutionFlowSnapshotResponseContent,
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
      params: GetFlowExecutionRequest.mapFields(
        pick(["flowIdentifier", "executionIdentifier", "flowAliasIdentifier"]),
      ),
    },
    input: GetFlowExecutionRequest,
    output: GetFlowExecutionResponseContent,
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
      params: GetIngestedDocumentAclRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: GetIngestedDocumentAclRequest.mapFields(pick(["documentId"])),
    },
    input: GetIngestedDocumentAclRequest,
    output: GetIngestedDocumentAclResponseContent,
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
      params: GetInvocationStepRequest.mapFields(
        pick(["invocationStepId", "sessionIdentifier"]),
      ),
      payload: GetInvocationStepRequest.mapFields(
        pick(["invocationIdentifier"]),
      ),
    },
    input: GetInvocationStepRequest,
    output: GetInvocationStepResponseContent,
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
      params: GetSessionRequest.mapFields(pick(["sessionIdentifier"])),
    },
    input: GetSessionRequest,
    output: GetSessionResponseContent,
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
      params: InvokeAgentRequest.mapFields(
        pick(["agentId", "agentAliasId", "sessionId"]),
      ),
      headers: InvokeAgentRequest.mapFields(pick(["sourceArn"])).pipe(
        encodeKeys({
          sourceArn: "x-amz-source-arn",
        }),
      ),
      payload: InvokeAgentRequest.mapFields(
        pick([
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
    input: InvokeAgentRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeAgentResponse.mapFields(
          pick(["contentType", "sessionId", "memoryId"]),
        ).pipe(
          encodeKeys({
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
      params: InvokeFlowRequest.mapFields(
        pick(["flowIdentifier", "flowAliasIdentifier"]),
      ),
      payload: InvokeFlowRequest.mapFields(
        pick([
          "executionId",
          "modelPerformanceConfiguration",
          "inputs",
          "enableTrace",
        ]),
      ),
    },
    input: InvokeFlowRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeFlowResponse.mapFields(pick(["executionId"])).pipe(
          encodeKeys({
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
      params: InvokeInlineAgentRequest.mapFields(pick(["sessionId"])),
      payload: InvokeInlineAgentRequest.mapFields(
        pick([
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
    input: InvokeInlineAgentRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeInlineAgentResponse.mapFields(
          pick(["contentType", "sessionId"]),
        ).pipe(
          encodeKeys({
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
      params: ListFlowExecutionEventsRequest.mapFields(
        pick(["flowIdentifier", "executionIdentifier", "flowAliasIdentifier"]),
      ),
      query: ListFlowExecutionEventsRequest.mapFields(
        pick(["maxResults", "nextToken", "eventType"]),
      ),
    },
    input: ListFlowExecutionEventsRequest,
    output: ListFlowExecutionEventsResponseContent,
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
      params: ListFlowExecutionsRequest.mapFields(pick(["flowIdentifier"])),
      query: ListFlowExecutionsRequest.mapFields(
        pick(["flowAliasIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: ListFlowExecutionsRequest,
    output: ListFlowExecutionsResponseContent,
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
      params: ListInvocationStepsRequest.mapFields(pick(["sessionIdentifier"])),
      query: ListInvocationStepsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
      payload: ListInvocationStepsRequest.mapFields(
        pick(["invocationIdentifier"]),
      ),
    },
    input: ListInvocationStepsRequest,
    output: ListInvocationStepsResponseContent,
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
      params: ListInvocationsRequest.mapFields(pick(["sessionIdentifier"])),
      query: ListInvocationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListInvocationsRequest,
    output: ListInvocationsResponseContent,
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
      query: ListSessionsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      payload: OptimizePromptRequest.mapFields(
        pick(["input", "targetModelId"]),
      ),
    },
    input: OptimizePromptRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        OptimizePromptResponse.mapFields(pick([])).pipe(encodeKeys({})),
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
      params: PutInvocationStepRequest.mapFields(pick(["sessionIdentifier"])),
      payload: PutInvocationStepRequest.mapFields(
        pick([
          "invocationStepTime",
          "invocationIdentifier",
          "payload",
          "invocationStepId",
        ]),
      ),
    },
    input: PutInvocationStepRequest,
    output: PutInvocationStepResponseContent,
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
      payload: RerankRequest.mapFields(
        pick(["sources", "nextToken", "rerankingConfiguration", "queries"]),
      ),
    },
    input: RerankRequest,
    output: RerankResponseContent,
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
      params: RetrieveRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: RetrieveRequest.mapFields(
        pick([
          "nextToken",
          "retrievalConfiguration",
          "retrievalQuery",
          "userContext",
          "guardrailConfiguration",
        ]),
      ),
    },
    input: RetrieveRequest,
    output: RetrieveResponseContent,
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
      payload: RetrieveAndGenerateRequest.mapFields(
        pick([
          "input",
          "sessionConfiguration",
          "retrieveAndGenerateConfiguration",
          "sessionId",
          "userContext",
        ]),
      ),
    },
    input: RetrieveAndGenerateRequest,
    output: RetrieveAndGenerateResponseContent,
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
      payload: RetrieveAndGenerateStreamRequest.mapFields(
        pick([
          "input",
          "sessionConfiguration",
          "retrieveAndGenerateConfiguration",
          "sessionId",
          "userContext",
        ]),
      ),
    },
    input: RetrieveAndGenerateStreamRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        RetrieveAndGenerateStreamResponse.mapFields(pick(["sessionId"])).pipe(
          encodeKeys({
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
      params: StartFlowExecutionRequest.mapFields(
        pick(["flowIdentifier", "flowAliasIdentifier"]),
      ),
      payload: StartFlowExecutionRequest.mapFields(
        pick(["flowExecutionName", "modelPerformanceConfiguration", "inputs"]),
      ),
    },
    input: StartFlowExecutionRequest,
    output: StartFlowExecutionResponseContent,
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
      params: StopFlowExecutionRequest.mapFields(
        pick(["flowIdentifier", "executionIdentifier", "flowAliasIdentifier"]),
      ),
    },
    input: StopFlowExecutionRequest,
    output: StopFlowExecutionResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateSessionRequest.mapFields(pick(["sessionIdentifier"])),
      payload: UpdateSessionRequest.mapFields(pick(["sessionMetadata"])),
    },
    input: UpdateSessionRequest,
    output: UpdateSessionResponseContent,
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
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        agenticRetrieveStreamOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("badGatewayException"),
            payload: awsJsonEventPayload(BadGatewayException),
          }),
          Struct({
            eventType: Literal("conflictException"),
            payload: awsJsonEventPayload(ConflictException),
          }),
          Struct({
            eventType: Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(DependencyFailedException),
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
            eventType: Literal("responseEvent"),
            payload: awsJsonEventPayload(AgenticRetrieveResponseEvent),
          }),
          Struct({
            eventType: Literal("result"),
            payload: awsJsonEventPayload(AgenticRetrieveResultEvent),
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
            eventType: Literal("traceEvent"),
            payload: awsJsonEventPayload(AgenticRetrieveTraceEvent),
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

/** Checks whether a user has access to a specific document by verifying against the ingested access control list (ACL) in a knowledge base. Use this operation to validate that document-level access control is working as expected after ingestion. To use this operation, you must have the bedrock:CheckIngestedDocumentAcl permission. */
export const makeCheckIngestedDocumentAcl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      checkIngestedDocumentAclOperation(),
    ),
  );

/** Creates a new invocation within a session. An invocation groups the related invocation steps that store the content from a conversation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeCreateInvocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(createInvocationOperation()),
  );

/** Creates a session to temporarily store conversations for generative AI (GenAI) applications built with open-source frameworks such as LangGraph and LlamaIndex. Sessions enable you to save the state of conversations at checkpoints, with the added security and infrastructure of Amazon Web Services. For more information, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeCreateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(createSessionOperation()),
  );

/** Deletes memory from the specified memory identifier. Success means AWS accepted the request. */
export const makeDeleteAgentMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(deleteAgentMemoryOperation()),
  );

/** Deletes a session that you ended. You can't delete a session with an ACTIVE status. To delete an active session, you must first end it with the EndSession API operation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. Success means AWS accepted the request. */
export const makeDeleteSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(deleteSessionOperation()),
  );

/** Ends the session. After you end a session, you can still access its content but you can’t add to it. To delete the session and it's content, you use the DeleteSession API operation. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeEndSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(endSessionOperation()),
  );

/** Generates an SQL query from a natural language query. For more information, see Generate a query for structured data in the Amazon Bedrock User Guide. */
export const makeGenerateQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(generateQueryOperation()),
  );

/** Gets the sessions stored in the memory of the agent. This call returns one page. Use getAgentMemoryPages to read subsequent pages. */
export const makeGetAgentMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getAgentMemoryOperation()),
  );

/** Retrieves the content of an ingested document from a knowledge base, or of an image embedded in the document. Returns a pre-signed URL for downloading the content. Use this operation to display the source of a Retrieve result. */
export const makeGetDocumentContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      getDocumentContentOperation(),
    ),
  );

/** Retrieves the flow definition snapshot used for a flow execution. The snapshot represents the flow metadata and definition as it existed at the time the execution was started. Note that even if the flow is edited after an execution starts, the snapshot connected to the execution remains unchanged. */
export const makeGetExecutionFlowSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      getExecutionFlowSnapshotOperation(),
    ),
  );

/** Retrieves details about a specific flow execution, including its status, start and end times, and any errors that occurred during execution. */
export const makeGetFlowExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getFlowExecutionOperation()),
  );

/** Retrieves the ingested access control list (ACL) for a specific document in a knowledge base. Use this operation to inspect the allow and deny lists that were ingested for a document to troubleshoot access control issues. To use this operation, you must have the bedrock:GetIngestedDocumentAcl permission. */
export const makeGetIngestedDocumentAcl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      getIngestedDocumentAclOperation(),
    ),
  );

/** Retrieves the details of a specific invocation step within an invocation in a session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeGetInvocationStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getInvocationStepOperation()),
  );

/** Retrieves details about a specific session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(getSessionOperation()),
  );

/** Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers. For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing customers can continue to use the service as normal. For more information, see Amazon Bedrock Agents Classic availability change. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeAgent = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        invokeAgentOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("badGatewayException"),
            payload: awsJsonEventPayload(BadGatewayException),
          }),
          Struct({
            eventType: Literal("chunk"),
            payload: awsJsonEventPayload(PayloadPart),
          }),
          Struct({
            eventType: Literal("conflictException"),
            payload: awsJsonEventPayload(ConflictException),
          }),
          Struct({
            eventType: Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(DependencyFailedException),
          }),
          Struct({
            eventType: Literal("files"),
            payload: awsJsonEventPayload(FilePart),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("modelNotReadyException"),
            payload: awsJsonEventPayload(ModelNotReadyException),
          }),
          Struct({
            eventType: Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(ResourceNotFoundException),
          }),
          Struct({
            eventType: Literal("returnControl"),
            payload: awsJsonEventPayload(ReturnControlPayload),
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
            eventType: Literal("trace"),
            payload: awsJsonEventPayload(TracePart),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, { completion: response.body }),
      ),
    ),
  );

/** Invokes an alias of a flow to run the inputs that you specify and return the output of each node as a stream. If there's an error, the error is returned. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeFlow = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        invokeFlowOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("badGatewayException"),
            payload: awsJsonEventPayload(BadGatewayException),
          }),
          Struct({
            eventType: Literal("conflictException"),
            payload: awsJsonEventPayload(ConflictException),
          }),
          Struct({
            eventType: Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(DependencyFailedException),
          }),
          Struct({
            eventType: Literal("flowCompletionEvent"),
            payload: awsJsonEventPayload(FlowCompletionEvent),
          }),
          Struct({
            eventType: Literal("flowMultiTurnInputRequestEvent"),
            payload: awsJsonEventPayload(FlowMultiTurnInputRequestEvent),
          }),
          Struct({
            eventType: Literal("flowOutputEvent"),
            payload: awsJsonEventPayload(FlowOutputEvent),
          }),
          Struct({
            eventType: Literal("flowTraceEvent"),
            payload: awsJsonEventPayload(FlowTraceEvent),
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
        assign(response.headers, { responseStream: response.body }),
      ),
    ),
  );

/** Invokes an inline Amazon Bedrock agent using the configurations you provide with the request. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeInlineAgent = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        invokeInlineAgentOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("badGatewayException"),
            payload: awsJsonEventPayload(BadGatewayException),
          }),
          Struct({
            eventType: Literal("chunk"),
            payload: awsJsonEventPayload(InlineAgentPayloadPart),
          }),
          Struct({
            eventType: Literal("conflictException"),
            payload: awsJsonEventPayload(ConflictException),
          }),
          Struct({
            eventType: Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(DependencyFailedException),
          }),
          Struct({
            eventType: Literal("files"),
            payload: awsJsonEventPayload(InlineAgentFilePart),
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
            eventType: Literal("returnControl"),
            payload: awsJsonEventPayload(InlineAgentReturnControlPayload),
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
            eventType: Literal("trace"),
            payload: awsJsonEventPayload(InlineAgentTracePart),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, { completion: response.body }),
      ),
    ),
  );

/** Lists events that occurred during a flow execution. Events provide detailed information about the execution progress, including node inputs and outputs, flow inputs and outputs, condition results, and failure events. This call returns one page. Use listFlowExecutionEventsPages to read subsequent pages. */
export const makeListFlowExecutionEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listFlowExecutionEventsOperation(),
    ),
  );

/** Lists all executions of a flow. Results can be paginated and include summary information about each execution, such as status, start and end times, and the execution's Amazon Resource Name (ARN). This call returns one page. Use listFlowExecutionsPages to read subsequent pages. */
export const makeListFlowExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listFlowExecutionsOperation(),
    ),
  );

/** Lists all invocation steps associated with a session and optionally, an invocation within the session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listInvocationStepsPages to read subsequent pages. */
export const makeListInvocationSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listInvocationStepsOperation(),
    ),
  );

/** Lists all invocations associated with a specific session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listInvocationsPages to read subsequent pages. */
export const makeListInvocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(listInvocationsOperation()),
  );

/** Lists all sessions in your Amazon Web Services account. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(listSessionsOperation()),
  );

/** List all the tags for the resource you specify. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      listTagsForResourceOperation(),
    ),
  );

/** Optimizes a prompt for the task that you specify. For more information, see Optimize a prompt in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeOptimizePrompt = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        optimizePromptOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("analyzePromptEvent"),
            payload: awsJsonEventPayload(AnalyzePromptEvent),
          }),
          Struct({
            eventType: Literal("badGatewayException"),
            payload: awsJsonEventPayload(BadGatewayException),
          }),
          Struct({
            eventType: Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(DependencyFailedException),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("optimizedPromptEvent"),
            payload: awsJsonEventPayload(OptimizedPromptEvent),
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
        assign(response.headers, { optimizedPrompt: response.body }),
      ),
    ),
  );

/** Add an invocation step to an invocation in a session. An invocation step stores fine-grained state checkpoints, including text and images, for each interaction. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makePutInvocationStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(putInvocationStepOperation()),
  );

/** Reranks the relevance of sources based on queries. For more information, see Improve the relevance of query responses with a reranker model. This call returns one page. Use rerankPages to read subsequent pages. */
export const makeRerank = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(rerankOperation()),
  );

/** Queries a knowledge base and retrieves information from it. This call returns one page. Use retrievePages to read subsequent pages. */
export const makeRetrieve = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(retrieveOperation()),
  );

/** Queries a knowledge base and generates responses based on the retrieved results and using the specified foundation model or inference profile. The response only cites sources that are relevant to the query. */
export const makeRetrieveAndGenerate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      retrieveAndGenerateOperation(),
    ),
  );

/** Queries a knowledge base and generates responses based on the retrieved results, with output in streaming format. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeRetrieveAndGenerateStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockAgentRuntimeService)(
        retrieveAndGenerateStreamOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("badGatewayException"),
            payload: awsJsonEventPayload(BadGatewayException),
          }),
          Struct({
            eventType: Literal("citation"),
            payload: awsJsonEventPayload(CitationEvent),
          }),
          Struct({
            eventType: Literal("conflictException"),
            payload: awsJsonEventPayload(ConflictException),
          }),
          Struct({
            eventType: Literal("dependencyFailedException"),
            payload: awsJsonEventPayload(DependencyFailedException),
          }),
          Struct({
            eventType: Literal("guardrail"),
            payload: awsJsonEventPayload(GuardrailEvent),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("output"),
            payload: awsJsonEventPayload(RetrieveAndGenerateOutputEvent),
          }),
          Struct({
            eventType: Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(ResourceNotFoundException),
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

/** Starts an execution of an Amazon Bedrock flow. Unlike flows that run until completion or time out after five minutes, flow executions let you run flows asynchronously for longer durations. Flow executions also yield control so that your application can perform other tasks. */
export const makeStartFlowExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(
      startFlowExecutionOperation(),
    ),
  );

/** Stops an Amazon Bedrock flow's execution. This operation prevents further processing of the flow and changes the execution status to Aborted. */
export const makeStopFlowExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(stopFlowExecutionOperation()),
  );

/** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(tagResourceOperation()),
  );

/** Remove tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(untagResourceOperation()),
  );

/** Updates the metadata or encryption settings of a session. For more information about sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions. */
export const makeUpdateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentRuntimeService)(updateSessionOperation()),
  );

/** The makeBedrockAgentRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentRuntimeClient = /* @__PURE__ */ map(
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
      agenticRetrieveStream: flow(
        bindEventStreamResponseOperation(
          agenticRetrieveStreamOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("badGatewayException"),
              payload: awsJsonEventPayload(BadGatewayException),
            }),
            Struct({
              eventType: Literal("conflictException"),
              payload: awsJsonEventPayload(ConflictException),
            }),
            Struct({
              eventType: Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(DependencyFailedException),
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
              eventType: Literal("responseEvent"),
              payload: awsJsonEventPayload(AgenticRetrieveResponseEvent),
            }),
            Struct({
              eventType: Literal("result"),
              payload: awsJsonEventPayload(AgenticRetrieveResultEvent),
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
              eventType: Literal("traceEvent"),
              payload: awsJsonEventPayload(AgenticRetrieveTraceEvent),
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
      /** Retrieves the content of an ingested document from a knowledge base, or of an image embedded in the document. Returns a pre-signed URL for downloading the content. Use this operation to display the source of a Retrieve result. */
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
      invokeAgent: flow(
        bindEventStreamResponseOperation(
          invokeAgentOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("badGatewayException"),
              payload: awsJsonEventPayload(BadGatewayException),
            }),
            Struct({
              eventType: Literal("chunk"),
              payload: awsJsonEventPayload(PayloadPart),
            }),
            Struct({
              eventType: Literal("conflictException"),
              payload: awsJsonEventPayload(ConflictException),
            }),
            Struct({
              eventType: Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(DependencyFailedException),
            }),
            Struct({
              eventType: Literal("files"),
              payload: awsJsonEventPayload(FilePart),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("modelNotReadyException"),
              payload: awsJsonEventPayload(ModelNotReadyException),
            }),
            Struct({
              eventType: Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(ResourceNotFoundException),
            }),
            Struct({
              eventType: Literal("returnControl"),
              payload: awsJsonEventPayload(ReturnControlPayload),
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
              eventType: Literal("trace"),
              payload: awsJsonEventPayload(TracePart),
            }),
            Struct({
              eventType: Literal("validationException"),
              payload: awsJsonEventPayload(ValidationException),
            }),
          ]).pipe(toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        map((response) =>
          assign(response.headers, { completion: response.body }),
        ),
      ),
      /** Invokes an alias of a flow to run the inputs that you specify and return the output of each node as a stream. If there's an error, the error is returned. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeFlow: flow(
        bindEventStreamResponseOperation(
          invokeFlowOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("badGatewayException"),
              payload: awsJsonEventPayload(BadGatewayException),
            }),
            Struct({
              eventType: Literal("conflictException"),
              payload: awsJsonEventPayload(ConflictException),
            }),
            Struct({
              eventType: Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(DependencyFailedException),
            }),
            Struct({
              eventType: Literal("flowCompletionEvent"),
              payload: awsJsonEventPayload(FlowCompletionEvent),
            }),
            Struct({
              eventType: Literal("flowMultiTurnInputRequestEvent"),
              payload: awsJsonEventPayload(FlowMultiTurnInputRequestEvent),
            }),
            Struct({
              eventType: Literal("flowOutputEvent"),
              payload: awsJsonEventPayload(FlowOutputEvent),
            }),
            Struct({
              eventType: Literal("flowTraceEvent"),
              payload: awsJsonEventPayload(FlowTraceEvent),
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
          assign(response.headers, { responseStream: response.body }),
        ),
      ),
      /** Invokes an inline Amazon Bedrock agent using the configurations you provide with the request. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeInlineAgent: flow(
        bindEventStreamResponseOperation(
          invokeInlineAgentOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("badGatewayException"),
              payload: awsJsonEventPayload(BadGatewayException),
            }),
            Struct({
              eventType: Literal("chunk"),
              payload: awsJsonEventPayload(InlineAgentPayloadPart),
            }),
            Struct({
              eventType: Literal("conflictException"),
              payload: awsJsonEventPayload(ConflictException),
            }),
            Struct({
              eventType: Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(DependencyFailedException),
            }),
            Struct({
              eventType: Literal("files"),
              payload: awsJsonEventPayload(InlineAgentFilePart),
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
              eventType: Literal("returnControl"),
              payload: awsJsonEventPayload(InlineAgentReturnControlPayload),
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
              eventType: Literal("trace"),
              payload: awsJsonEventPayload(InlineAgentTracePart),
            }),
            Struct({
              eventType: Literal("validationException"),
              payload: awsJsonEventPayload(ValidationException),
            }),
          ]).pipe(toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        map((response) =>
          assign(response.headers, { completion: response.body }),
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
      optimizePrompt: flow(
        bindEventStreamResponseOperation(
          optimizePromptOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("analyzePromptEvent"),
              payload: awsJsonEventPayload(AnalyzePromptEvent),
            }),
            Struct({
              eventType: Literal("badGatewayException"),
              payload: awsJsonEventPayload(BadGatewayException),
            }),
            Struct({
              eventType: Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(DependencyFailedException),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("optimizedPromptEvent"),
              payload: awsJsonEventPayload(OptimizedPromptEvent),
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
          assign(response.headers, { optimizedPrompt: response.body }),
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
      retrieveAndGenerateStream: flow(
        bindEventStreamResponseOperation(
          retrieveAndGenerateStreamOperation(),
          Union([
            Struct({
              eventType: Literal("accessDeniedException"),
              payload: awsJsonEventPayload(AccessDeniedException),
            }),
            Struct({
              eventType: Literal("badGatewayException"),
              payload: awsJsonEventPayload(BadGatewayException),
            }),
            Struct({
              eventType: Literal("citation"),
              payload: awsJsonEventPayload(CitationEvent),
            }),
            Struct({
              eventType: Literal("conflictException"),
              payload: awsJsonEventPayload(ConflictException),
            }),
            Struct({
              eventType: Literal("dependencyFailedException"),
              payload: awsJsonEventPayload(DependencyFailedException),
            }),
            Struct({
              eventType: Literal("guardrail"),
              payload: awsJsonEventPayload(GuardrailEvent),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("output"),
              payload: awsJsonEventPayload(RetrieveAndGenerateOutputEvent),
            }),
            Struct({
              eventType: Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(ResourceNotFoundException),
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
