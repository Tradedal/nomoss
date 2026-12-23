import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobRequest,
  awsHttpRequiredBlobBody,
  awsJsonEventPayload,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  encodeToWithHeaders,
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
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AccessDeniedException,
  ApplyGuardrailRequest,
  ApplyGuardrailResponseContent,
  BidirectionalOutputPayloadPart,
  ConflictException,
  ContentBlockDeltaEvent,
  ContentBlockStartEvent,
  ContentBlockStopEvent,
  ConverseRequest,
  ConverseResponseContent,
  ConverseStreamMetadataEvent,
  ConverseStreamRequest,
  ConverseStreamResponse,
  CountTokensRequest,
  CountTokensResponseContent,
  GetAsyncInvokeRequest,
  GetAsyncInvokeResponseContent,
  InternalServerException,
  InvokeGuardrailChecksRequest,
  InvokeGuardrailChecksResponseContent,
  InvokeModelRequest,
  InvokeModelResponse,
  InvokeModelWithBidirectionalStreamRequest,
  InvokeModelWithBidirectionalStreamResponse,
  InvokeModelWithResponseStreamRequest,
  InvokeModelWithResponseStreamResponse,
  ListAsyncInvokesRequest,
  ListAsyncInvokesResponseContent,
  MessageStartEvent,
  MessageStopEvent,
  ModelErrorException,
  ModelNotReadyException,
  ModelStreamErrorException,
  ModelTimeoutException,
  PayloadPart,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartAsyncInvokeRequest,
  StartAsyncInvokeResponseContent,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const bedrockRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.bedrockruntime#AmazonBedrockFrontendService",
  version: "2023-09-30",
  protocol: "restJson1",
  signingName: "bedrock",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-runtime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-runtime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-runtime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-runtime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-runtime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-runtime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-runtime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-runtime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-runtime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-runtime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-runtime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-runtime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-runtime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-runtime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-runtime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-runtime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-runtime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-runtime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-runtime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-runtime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-runtime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-runtime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-runtime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-runtime-fips.{region}.api.amazonwebservices.eu",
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

const bedrockRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const bedrockRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bedrockRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bedrockRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const bedrockRuntimeErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const bedrockRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const bedrockRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const bedrockRuntimeErrorModelErrorException = {
  name: "ModelErrorException",
  retryable: null,
  schema: ModelErrorException,
};

const bedrockRuntimeErrorModelNotReadyException = {
  name: "ModelNotReadyException",
  retryable: {},
  schema: ModelNotReadyException,
};

const bedrockRuntimeErrorModelTimeoutException = {
  name: "ModelTimeoutException",
  retryable: null,
  schema: ModelTimeoutException,
};

const bedrockRuntimeErrorModelStreamErrorException = {
  name: "ModelStreamErrorException",
  retryable: null,
  schema: ModelStreamErrorException,
};

const bedrockRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const applyGuardrailOperation = () =>
  ({
    name: "ApplyGuardrail",
    method: "POST",
    path: "/guardrail/:guardrailIdentifier/version/:guardrailVersion/apply",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ApplyGuardrailRequest.mapFields(
        pick(["guardrailVersion", "guardrailIdentifier"]),
      ),
      payload: ApplyGuardrailRequest.mapFields(
        pick(["outputScope", "source", "content"]),
      ),
    },
    input: ApplyGuardrailRequest,
    output: ApplyGuardrailResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceQuotaExceededException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const converseOperation = () =>
  ({
    name: "Converse",
    method: "POST",
    path: "/model/:modelId/converse",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ConverseRequest.mapFields(pick(["modelId"])),
      payload: ConverseRequest.mapFields(
        pick([
          "requestMetadata",
          "toolConfig",
          "promptVariables",
          "additionalModelRequestFields",
          "inferenceConfig",
          "guardrailConfig",
          "outputConfig",
          "system",
          "performanceConfig",
          "additionalModelResponseFieldPaths",
          "serviceTier",
          "messages",
          "projectIdentifier",
        ]),
      ),
    },
    input: ConverseRequest,
    output: ConverseResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorModelErrorException,
      bedrockRuntimeErrorModelNotReadyException,
      bedrockRuntimeErrorModelTimeoutException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const converseStreamOperation = () =>
  ({
    name: "ConverseStream",
    httpVersion: "h2",
    method: "POST",
    path: "/model/:modelId/converse-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ConverseStreamRequest.mapFields(pick(["modelId"])),
      payload: ConverseStreamRequest.mapFields(
        pick([
          "requestMetadata",
          "toolConfig",
          "promptVariables",
          "additionalModelRequestFields",
          "inferenceConfig",
          "guardrailConfig",
          "outputConfig",
          "system",
          "performanceConfig",
          "additionalModelResponseFieldPaths",
          "serviceTier",
          "messages",
          "projectIdentifier",
        ]),
      ),
    },
    input: ConverseStreamRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        ConverseStreamResponse.mapFields(pick([])).pipe(encodeKeys({})),
      ),
    ),
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorModelErrorException,
      bedrockRuntimeErrorModelNotReadyException,
      bedrockRuntimeErrorModelTimeoutException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const countTokensOperation = () =>
  ({
    name: "CountTokens",
    method: "POST",
    path: "/model/:modelId/count-tokens",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CountTokensRequest.mapFields(pick(["modelId"])),
      payload: CountTokensRequest.mapFields(pick(["input"])),
    },
    input: CountTokensRequest,
    output: CountTokensResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const getAsyncInvokeOperation = () =>
  ({
    name: "GetAsyncInvoke",
    method: "GET",
    path: "/async-invoke/:invocationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAsyncInvokeRequest.mapFields(pick(["invocationArn"])),
    },
    input: GetAsyncInvokeRequest,
    output: GetAsyncInvokeResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const invokeGuardrailChecksOperation = () =>
  ({
    name: "InvokeGuardrailChecks",
    method: "POST",
    path: "/guardrail-checks/invoke",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: InvokeGuardrailChecksRequest.mapFields(
        pick(["checks", "messages"]),
      ),
    },
    input: InvokeGuardrailChecksRequest,
    output: InvokeGuardrailChecksResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const invokeModelOperation = () =>
  ({
    name: "InvokeModel",
    method: "POST",
    path: "/model/:modelId/invoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeModelRequest.mapFields(pick(["modelId"])),
      headers: InvokeModelRequest.mapFields(
        pick([
          "requestMetadata",
          "trace",
          "serviceTier",
          "guardrailVersion",
          "projectIdentifier",
          "contentType",
          "guardrailIdentifier",
          "performanceConfigLatency",
          "accept",
        ]),
      ).pipe(
        encodeKeys({
          requestMetadata: "X-Amzn-Bedrock-Request-Metadata",
          trace: "X-Amzn-Bedrock-Trace",
          serviceTier: "X-Amzn-Bedrock-Service-Tier",
          guardrailVersion: "X-Amzn-Bedrock-GuardrailVersion",
          projectIdentifier: "X-Amzn-Bedrock-ProjectIdentifier",
          contentType: "Content-Type",
          guardrailIdentifier: "X-Amzn-Bedrock-GuardrailIdentifier",
          performanceConfigLatency: "X-Amzn-Bedrock-PerformanceConfig-Latency",
          accept: "Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvokeModelRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: InvokeModelRequest,
    output: InvokeModelResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": toCodecStringTree(
              InvokeModelResponse.fields.contentType,
            ),
            "x-amzn-bedrock-performanceconfig-latency": toCodecStringTree(
              InvokeModelResponse.fields.performanceConfigLatency,
            ),
            "x-amzn-bedrock-service-tier": toCodecStringTree(
              InvokeModelResponse.fields.serviceTier,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "content-type": "contentType",
                "x-amzn-bedrock-performanceconfig-latency":
                  "performanceConfigLatency",
                "x-amzn-bedrock-service-tier": "serviceTier",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["body"]),
            headers: renameKeys(value, {
              contentType: "content-type",
              performanceConfigLatency:
                "x-amzn-bedrock-performanceconfig-latency",
              serviceTier: "x-amzn-bedrock-service-tier",
            }),
          }),
        },
      ),
    ),
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorModelErrorException,
      bedrockRuntimeErrorModelNotReadyException,
      bedrockRuntimeErrorModelTimeoutException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceQuotaExceededException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const invokeModelWithBidirectionalStreamOperation = () =>
  ({
    name: "InvokeModelWithBidirectionalStream",
    httpVersion: "h2",
    method: "POST",
    path: "/model/:modelId/invoke-with-bidirectional-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeModelWithBidirectionalStreamRequest.mapFields(
        pick(["modelId"]),
      ),
      streamPayload: {
        member: "body",
        input: InvokeModelWithBidirectionalStreamRequest,
        events: InvokeModelWithBidirectionalStreamRequest.fields.body.event,
        schema: StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: InvokeModelWithBidirectionalStreamRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeModelWithBidirectionalStreamResponse.mapFields(pick([])).pipe(
          encodeKeys({}),
        ),
      ),
    ),
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorModelErrorException,
      bedrockRuntimeErrorModelNotReadyException,
      bedrockRuntimeErrorModelStreamErrorException,
      bedrockRuntimeErrorModelTimeoutException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceQuotaExceededException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const invokeModelWithResponseStreamOperation = () =>
  ({
    name: "InvokeModelWithResponseStream",
    httpVersion: "h2",
    method: "POST",
    path: "/model/:modelId/invoke-with-response-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeModelWithResponseStreamRequest.mapFields(pick(["modelId"])),
      headers: InvokeModelWithResponseStreamRequest.mapFields(
        pick([
          "requestMetadata",
          "trace",
          "serviceTier",
          "guardrailVersion",
          "projectIdentifier",
          "contentType",
          "guardrailIdentifier",
          "performanceConfigLatency",
          "accept",
        ]),
      ).pipe(
        encodeKeys({
          requestMetadata: "X-Amzn-Bedrock-Request-Metadata",
          trace: "X-Amzn-Bedrock-Trace",
          serviceTier: "X-Amzn-Bedrock-Service-Tier",
          guardrailVersion: "X-Amzn-Bedrock-GuardrailVersion",
          projectIdentifier: "X-Amzn-Bedrock-ProjectIdentifier",
          contentType: "Content-Type",
          guardrailIdentifier: "X-Amzn-Bedrock-GuardrailIdentifier",
          performanceConfigLatency: "X-Amzn-Bedrock-PerformanceConfig-Latency",
          accept: "X-Amzn-Bedrock-Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvokeModelWithResponseStreamRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: InvokeModelWithResponseStreamRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeModelWithResponseStreamResponse.mapFields(
          pick(["contentType", "performanceConfigLatency", "serviceTier"]),
        ).pipe(
          encodeKeys({
            contentType: "x-amzn-bedrock-content-type",
            performanceConfigLatency:
              "x-amzn-bedrock-performanceconfig-latency",
            serviceTier: "x-amzn-bedrock-service-tier",
          }),
        ),
      ),
    ),
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorModelErrorException,
      bedrockRuntimeErrorModelNotReadyException,
      bedrockRuntimeErrorModelStreamErrorException,
      bedrockRuntimeErrorModelTimeoutException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceQuotaExceededException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const listAsyncInvokesOperation = () =>
  ({
    name: "ListAsyncInvokes",
    method: "GET",
    path: "/async-invoke",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAsyncInvokesRequest.mapFields(
        pick([
          "submitTimeAfter",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "submitTimeBefore",
          "sortBy",
        ]),
      ),
    },
    input: ListAsyncInvokesRequest,
    output: ListAsyncInvokesResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

const startAsyncInvokeOperation = () =>
  ({
    name: "StartAsyncInvoke",
    method: "POST",
    path: "/async-invoke",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartAsyncInvokeRequest.mapFields(
        pick([
          "clientRequestToken",
          "modelId",
          "modelInput",
          "outputDataConfig",
          "tags",
        ]),
      ),
    },
    input: StartAsyncInvokeRequest,
    output: StartAsyncInvokeResponseContent,
    errors: [
      bedrockRuntimeErrorAccessDeniedException,
      bedrockRuntimeErrorConflictException,
      bedrockRuntimeErrorInternalServerException,
      bedrockRuntimeErrorResourceNotFoundException,
      bedrockRuntimeErrorServiceQuotaExceededException,
      bedrockRuntimeErrorServiceUnavailableException,
      bedrockRuntimeErrorThrottlingException,
      bedrockRuntimeErrorValidationException,
    ],
  }) as const;

/** The action to apply a guardrail. */
export const makeApplyGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(applyGuardrailOperation()),
  );

/** Sends messages to the specified Amazon Bedrock model. Converse provides a consistent interface that works with all models that support messages. This allows you to write code once and use it with different models. If a model has unique inference parameters, you can also pass those unique parameters to the model. */
export const makeConverse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(converseOperation()),
  );

/** Sends messages to the specified Amazon Bedrock model and returns the response in a stream. ConverseStream provides a consistent API that works with all Amazon Bedrock models that support messages. This allows you to write code once and use it with different models. Should a model have unique inference parameters, you can also pass those unique parameters to the model. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeConverseStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockRuntimeService)(
        converseStreamOperation(),
        Union([
          Struct({
            eventType: Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(ContentBlockDeltaEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStart"),
            payload: awsJsonEventPayload(ContentBlockStartEvent),
          }),
          Struct({
            eventType: Literal("contentBlockStop"),
            payload: awsJsonEventPayload(ContentBlockStopEvent),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("messageStart"),
            payload: awsJsonEventPayload(MessageStartEvent),
          }),
          Struct({
            eventType: Literal("messageStop"),
            payload: awsJsonEventPayload(MessageStopEvent),
          }),
          Struct({
            eventType: Literal("metadata"),
            payload: awsJsonEventPayload(ConverseStreamMetadataEvent),
          }),
          Struct({
            eventType: Literal("modelStreamErrorException"),
            payload: awsJsonEventPayload(ModelStreamErrorException),
          }),
          Struct({
            eventType: Literal("serviceUnavailableException"),
            payload: awsJsonEventPayload(ServiceUnavailableException),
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

/** Returns the token count for a given inference request. This operation helps you estimate token usage before sending requests to foundation models by returning the token count that would be used if the same input were sent to the model in an inference request. */
export const makeCountTokens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(countTokensOperation()),
  );

/** Retrieve information about an asynchronous invocation. */
export const makeGetAsyncInvoke = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(getAsyncInvokeOperation()),
  );

/** Evaluates messages against inline guardrail checks. You specify the check configurations directly in the request, and Amazon Bedrock returns per-check results with severity or confidence scores. */
export const makeInvokeGuardrailChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(invokeGuardrailChecksOperation()),
  );

/** Invokes the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. You use model inference to generate text, images, and embeddings. */
export const makeInvokeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(invokeModelOperation()),
  );

/** Invoke the specified Amazon Bedrock model to run inference using the bidirectional stream. The response is returned in a stream that remains open for 8 minutes. A single session can contain multiple prompts and responses from the model. The prompts to the model are provided as audio files and the model's responses are spoken back to the user and transcribed. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeModelWithBidirectionalStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockRuntimeService)(
        invokeModelWithBidirectionalStreamOperation(),
        Union([
          Struct({
            eventType: Literal("chunk"),
            payload: awsJsonEventPayload(BidirectionalOutputPayloadPart),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("modelStreamErrorException"),
            payload: awsJsonEventPayload(ModelStreamErrorException),
          }),
          Struct({
            eventType: Literal("modelTimeoutException"),
            payload: awsJsonEventPayload(ModelTimeoutException),
          }),
          Struct({
            eventType: Literal("serviceUnavailableException"),
            payload: awsJsonEventPayload(ServiceUnavailableException),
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
      map((response) => assign(response.headers, { body: response.body })),
    ),
  );

/** Invoke the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. The response is returned in a stream. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeModelWithResponseStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(bedrockRuntimeService)(
        invokeModelWithResponseStreamOperation(),
        Union([
          Struct({
            eventType: Literal("chunk"),
            payload: awsJsonEventPayload(PayloadPart),
          }),
          Struct({
            eventType: Literal("internalServerException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("modelStreamErrorException"),
            payload: awsJsonEventPayload(ModelStreamErrorException),
          }),
          Struct({
            eventType: Literal("modelTimeoutException"),
            payload: awsJsonEventPayload(ModelTimeoutException),
          }),
          Struct({
            eventType: Literal("serviceUnavailableException"),
            payload: awsJsonEventPayload(ServiceUnavailableException),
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
      map((response) => assign(response.headers, { body: response.body })),
    ),
  );

/** Lists asynchronous invocations. This call returns one page. Use listAsyncInvokesPages to read subsequent pages. */
export const makeListAsyncInvokes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(listAsyncInvokesOperation()),
  );

/** Starts an asynchronous invocation. */
export const makeStartAsyncInvoke = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(startAsyncInvokeOperation()),
  );

/** The makeBedrockRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockRuntimeClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockRuntimeService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(bedrockRuntimeService);
    const bindOperationPages = aws.bindOperationPages(bedrockRuntimeService);
    const listAsyncInvokesOperationDefinition = listAsyncInvokesOperation();
    return {
      /** The action to apply a guardrail. */
      applyGuardrail: bindOperation(applyGuardrailOperation()),
      /** Sends messages to the specified Amazon Bedrock model. Converse provides a consistent interface that works with all models that support messages. This allows you to write code once and use it with different models. If a model has unique inference parameters, you can also pass those unique parameters to the model. */
      converse: bindOperation(converseOperation()),
      /** Sends messages to the specified Amazon Bedrock model and returns the response in a stream. ConverseStream provides a consistent API that works with all Amazon Bedrock models that support messages. This allows you to write code once and use it with different models. Should a model have unique inference parameters, you can also pass those unique parameters to the model. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      converseStream: flow(
        bindEventStreamResponseOperation(
          converseStreamOperation(),
          Union([
            Struct({
              eventType: Literal("contentBlockDelta"),
              payload: awsJsonEventPayload(ContentBlockDeltaEvent),
            }),
            Struct({
              eventType: Literal("contentBlockStart"),
              payload: awsJsonEventPayload(ContentBlockStartEvent),
            }),
            Struct({
              eventType: Literal("contentBlockStop"),
              payload: awsJsonEventPayload(ContentBlockStopEvent),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("messageStart"),
              payload: awsJsonEventPayload(MessageStartEvent),
            }),
            Struct({
              eventType: Literal("messageStop"),
              payload: awsJsonEventPayload(MessageStopEvent),
            }),
            Struct({
              eventType: Literal("metadata"),
              payload: awsJsonEventPayload(ConverseStreamMetadataEvent),
            }),
            Struct({
              eventType: Literal("modelStreamErrorException"),
              payload: awsJsonEventPayload(ModelStreamErrorException),
            }),
            Struct({
              eventType: Literal("serviceUnavailableException"),
              payload: awsJsonEventPayload(ServiceUnavailableException),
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
      /** Returns the token count for a given inference request. This operation helps you estimate token usage before sending requests to foundation models by returning the token count that would be used if the same input were sent to the model in an inference request. */
      countTokens: bindOperation(countTokensOperation()),
      /** Retrieve information about an asynchronous invocation. */
      getAsyncInvoke: bindOperation(getAsyncInvokeOperation()),
      /** Evaluates messages against inline guardrail checks. You specify the check configurations directly in the request, and Amazon Bedrock returns per-check results with severity or confidence scores. */
      invokeGuardrailChecks: bindOperation(invokeGuardrailChecksOperation()),
      /** Invokes the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. You use model inference to generate text, images, and embeddings. */
      invokeModel: bindOperation(invokeModelOperation()),
      /** Invoke the specified Amazon Bedrock model to run inference using the bidirectional stream. The response is returned in a stream that remains open for 8 minutes. A single session can contain multiple prompts and responses from the model. The prompts to the model are provided as audio files and the model's responses are spoken back to the user and transcribed. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeModelWithBidirectionalStream: flow(
        bindEventStreamResponseOperation(
          invokeModelWithBidirectionalStreamOperation(),
          Union([
            Struct({
              eventType: Literal("chunk"),
              payload: awsJsonEventPayload(BidirectionalOutputPayloadPart),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("modelStreamErrorException"),
              payload: awsJsonEventPayload(ModelStreamErrorException),
            }),
            Struct({
              eventType: Literal("modelTimeoutException"),
              payload: awsJsonEventPayload(ModelTimeoutException),
            }),
            Struct({
              eventType: Literal("serviceUnavailableException"),
              payload: awsJsonEventPayload(ServiceUnavailableException),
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
        map((response) => assign(response.headers, { body: response.body })),
      ),
      /** Invoke the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. The response is returned in a stream. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeModelWithResponseStream: flow(
        bindEventStreamResponseOperation(
          invokeModelWithResponseStreamOperation(),
          Union([
            Struct({
              eventType: Literal("chunk"),
              payload: awsJsonEventPayload(PayloadPart),
            }),
            Struct({
              eventType: Literal("internalServerException"),
              payload: awsJsonEventPayload(InternalServerException),
            }),
            Struct({
              eventType: Literal("modelStreamErrorException"),
              payload: awsJsonEventPayload(ModelStreamErrorException),
            }),
            Struct({
              eventType: Literal("modelTimeoutException"),
              payload: awsJsonEventPayload(ModelTimeoutException),
            }),
            Struct({
              eventType: Literal("serviceUnavailableException"),
              payload: awsJsonEventPayload(ServiceUnavailableException),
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
        map((response) => assign(response.headers, { body: response.body })),
      ),
      /** Lists asynchronous invocations. This call returns one page. Use listAsyncInvokesPages to read subsequent pages. */
      listAsyncInvokes: bindOperation(listAsyncInvokesOperationDefinition),
      /** Starts an asynchronous invocation. */
      startAsyncInvoke: bindOperation(startAsyncInvokeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAsyncInvokesPages: bindOperationPages(
        listAsyncInvokesOperationDefinition,
      ),
    };
  },
);
