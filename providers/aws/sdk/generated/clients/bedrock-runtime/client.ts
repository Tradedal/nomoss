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
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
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
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ApplyGuardrailRequest as Schemas_ApplyGuardrailRequest,
  ApplyGuardrailResponseContent as Schemas_ApplyGuardrailResponseContent,
  BidirectionalOutputPayloadPart as Schemas_BidirectionalOutputPayloadPart,
  ConflictException as Schemas_ConflictException,
  ContentBlockDeltaEvent as Schemas_ContentBlockDeltaEvent,
  ContentBlockStartEvent as Schemas_ContentBlockStartEvent,
  ContentBlockStopEvent as Schemas_ContentBlockStopEvent,
  ConverseRequest as Schemas_ConverseRequest,
  ConverseResponseContent as Schemas_ConverseResponseContent,
  ConverseStreamMetadataEvent as Schemas_ConverseStreamMetadataEvent,
  ConverseStreamRequest as Schemas_ConverseStreamRequest,
  ConverseStreamResponse as Schemas_ConverseStreamResponse,
  CountTokensRequest as Schemas_CountTokensRequest,
  CountTokensResponseContent as Schemas_CountTokensResponseContent,
  GetAsyncInvokeRequest as Schemas_GetAsyncInvokeRequest,
  GetAsyncInvokeResponseContent as Schemas_GetAsyncInvokeResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvokeGuardrailChecksRequest as Schemas_InvokeGuardrailChecksRequest,
  InvokeGuardrailChecksResponseContent as Schemas_InvokeGuardrailChecksResponseContent,
  InvokeModelRequest as Schemas_InvokeModelRequest,
  InvokeModelResponse as Schemas_InvokeModelResponse,
  InvokeModelWithBidirectionalStreamRequest as Schemas_InvokeModelWithBidirectionalStreamRequest,
  InvokeModelWithBidirectionalStreamResponse as Schemas_InvokeModelWithBidirectionalStreamResponse,
  InvokeModelWithResponseStreamRequest as Schemas_InvokeModelWithResponseStreamRequest,
  InvokeModelWithResponseStreamResponse as Schemas_InvokeModelWithResponseStreamResponse,
  ListAsyncInvokesRequest as Schemas_ListAsyncInvokesRequest,
  ListAsyncInvokesResponseContent as Schemas_ListAsyncInvokesResponseContent,
  MessageStartEvent as Schemas_MessageStartEvent,
  MessageStopEvent as Schemas_MessageStopEvent,
  ModelErrorException as Schemas_ModelErrorException,
  ModelNotReadyException as Schemas_ModelNotReadyException,
  ModelStreamErrorException as Schemas_ModelStreamErrorException,
  ModelTimeoutException as Schemas_ModelTimeoutException,
  PayloadPart as Schemas_PayloadPart,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartAsyncInvokeRequest as Schemas_StartAsyncInvokeRequest,
  StartAsyncInvokeResponseContent as Schemas_StartAsyncInvokeResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const bedrockRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bedrockRuntimeErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const bedrockRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockRuntimeErrorModelErrorException = {
  name: "ModelErrorException",
  retryable: null,
  schema: Schemas_ModelErrorException,
};

const bedrockRuntimeErrorModelNotReadyException = {
  name: "ModelNotReadyException",
  retryable: {},
  schema: Schemas_ModelNotReadyException,
};

const bedrockRuntimeErrorModelTimeoutException = {
  name: "ModelTimeoutException",
  retryable: null,
  schema: Schemas_ModelTimeoutException,
};

const bedrockRuntimeErrorModelStreamErrorException = {
  name: "ModelStreamErrorException",
  retryable: null,
  schema: Schemas_ModelStreamErrorException,
};

const bedrockRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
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
      params: Schemas_ApplyGuardrailRequest.mapFields(
        FxStruct_pick(["guardrailVersion", "guardrailIdentifier"]),
      ),
      payload: Schemas_ApplyGuardrailRequest.mapFields(
        FxStruct_pick(["outputScope", "source", "content"]),
      ),
    },
    input: Schemas_ApplyGuardrailRequest,
    output: Schemas_ApplyGuardrailResponseContent,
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
      params: Schemas_ConverseRequest.mapFields(FxStruct_pick(["modelId"])),
      payload: Schemas_ConverseRequest.mapFields(
        FxStruct_pick([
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
        ]),
      ),
    },
    input: Schemas_ConverseRequest,
    output: Schemas_ConverseResponseContent,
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
      params: Schemas_ConverseStreamRequest.mapFields(
        FxStruct_pick(["modelId"]),
      ),
      payload: Schemas_ConverseStreamRequest.mapFields(
        FxStruct_pick([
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
        ]),
      ),
    },
    input: Schemas_ConverseStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_ConverseStreamResponse.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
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
      params: Schemas_CountTokensRequest.mapFields(FxStruct_pick(["modelId"])),
      payload: Schemas_CountTokensRequest.mapFields(FxStruct_pick(["input"])),
    },
    input: Schemas_CountTokensRequest,
    output: Schemas_CountTokensResponseContent,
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
      params: Schemas_GetAsyncInvokeRequest.mapFields(
        FxStruct_pick(["invocationArn"]),
      ),
    },
    input: Schemas_GetAsyncInvokeRequest,
    output: Schemas_GetAsyncInvokeResponseContent,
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
      payload: Schemas_InvokeGuardrailChecksRequest.mapFields(
        FxStruct_pick(["checks", "messages"]),
      ),
    },
    input: Schemas_InvokeGuardrailChecksRequest,
    output: Schemas_InvokeGuardrailChecksResponseContent,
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
      params: Schemas_InvokeModelRequest.mapFields(FxStruct_pick(["modelId"])),
      headers: Schemas_InvokeModelRequest.mapFields(
        FxStruct_pick([
          "requestMetadata",
          "trace",
          "serviceTier",
          "guardrailVersion",
          "contentType",
          "guardrailIdentifier",
          "performanceConfigLatency",
          "accept",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          requestMetadata: "X-Amzn-Bedrock-Request-Metadata",
          trace: "X-Amzn-Bedrock-Trace",
          serviceTier: "X-Amzn-Bedrock-Service-Tier",
          guardrailVersion: "X-Amzn-Bedrock-GuardrailVersion",
          contentType: "Content-Type",
          guardrailIdentifier: "X-Amzn-Bedrock-GuardrailIdentifier",
          performanceConfigLatency: "X-Amzn-Bedrock-PerformanceConfig-Latency",
          accept: "Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_InvokeModelRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas_InvokeModelRequest,
    output: Schemas_InvokeModelResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_InvokeModelResponse.fields.contentType,
            ),
            "x-amzn-bedrock-performanceconfig-latency":
              FxSchema_toCodecStringTree(
                Schemas_InvokeModelResponse.fields.performanceConfigLatency,
              ),
            "x-amzn-bedrock-service-tier": FxSchema_toCodecStringTree(
              Schemas_InvokeModelResponse.fields.serviceTier,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "contentType",
                "x-amzn-bedrock-performanceconfig-latency":
                  "performanceConfigLatency",
                "x-amzn-bedrock-service-tier": "serviceTier",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["body"]),
            headers: FxStruct_renameKeys(value, {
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
      params: Schemas_InvokeModelWithBidirectionalStreamRequest.mapFields(
        FxStruct_pick(["modelId"]),
      ),
      streamPayload: {
        member: "body",
        input: Schemas_InvokeModelWithBidirectionalStreamRequest,
        events:
          Schemas_InvokeModelWithBidirectionalStreamRequest.fields.body.event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_InvokeModelWithBidirectionalStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeModelWithBidirectionalStreamResponse.mapFields(
          FxStruct_pick([]),
        ).pipe(FxSchema_encodeKeys({})),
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
      params: Schemas_InvokeModelWithResponseStreamRequest.mapFields(
        FxStruct_pick(["modelId"]),
      ),
      headers: Schemas_InvokeModelWithResponseStreamRequest.mapFields(
        FxStruct_pick([
          "requestMetadata",
          "trace",
          "serviceTier",
          "guardrailVersion",
          "contentType",
          "guardrailIdentifier",
          "performanceConfigLatency",
          "accept",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          requestMetadata: "X-Amzn-Bedrock-Request-Metadata",
          trace: "X-Amzn-Bedrock-Trace",
          serviceTier: "X-Amzn-Bedrock-Service-Tier",
          guardrailVersion: "X-Amzn-Bedrock-GuardrailVersion",
          contentType: "Content-Type",
          guardrailIdentifier: "X-Amzn-Bedrock-GuardrailIdentifier",
          performanceConfigLatency: "X-Amzn-Bedrock-PerformanceConfig-Latency",
          accept: "X-Amzn-Bedrock-Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_InvokeModelWithResponseStreamRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas_InvokeModelWithResponseStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeModelWithResponseStreamResponse.mapFields(
          FxStruct_pick([
            "contentType",
            "performanceConfigLatency",
            "serviceTier",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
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
      query: Schemas_ListAsyncInvokesRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_ListAsyncInvokesRequest,
    output: Schemas_ListAsyncInvokesResponseContent,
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
      payload: Schemas_StartAsyncInvokeRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "modelId",
          "modelInput",
          "outputDataConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartAsyncInvokeRequest,
    output: Schemas_StartAsyncInvokeResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(applyGuardrailOperation()),
  );

/** Sends messages to the specified Amazon Bedrock model. Converse provides a consistent interface that works with all models that support messages. This allows you to write code once and use it with different models. If a model has unique inference parameters, you can also pass those unique parameters to the model. */
export const makeConverse = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(converseOperation()),
  );

/** Sends messages to the specified Amazon Bedrock model and returns the response in a stream. ConverseStream provides a consistent API that works with all Amazon Bedrock models that support messages. This allows you to write code once and use it with different models. Should a model have unique inference parameters, you can also pass those unique parameters to the model. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeConverseStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockRuntimeService)(
        converseStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockDelta"),
            payload: awsJsonEventPayload(Schemas_ContentBlockDeltaEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockStart"),
            payload: awsJsonEventPayload(Schemas_ContentBlockStartEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("contentBlockStop"),
            payload: awsJsonEventPayload(Schemas_ContentBlockStopEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("messageStart"),
            payload: awsJsonEventPayload(Schemas_MessageStartEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("messageStop"),
            payload: awsJsonEventPayload(Schemas_MessageStopEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("metadata"),
            payload: awsJsonEventPayload(Schemas_ConverseStreamMetadataEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("modelStreamErrorException"),
            payload: awsJsonEventPayload(Schemas_ModelStreamErrorException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("serviceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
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

/** Returns the token count for a given inference request. This operation helps you estimate token usage before sending requests to foundation models by returning the token count that would be used if the same input were sent to the model in an inference request. */
export const makeCountTokens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(countTokensOperation()),
  );

/** Retrieve information about an asynchronous invocation. */
export const makeGetAsyncInvoke = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(getAsyncInvokeOperation()),
  );

/** Evaluates messages against inline guardrail checks. You specify the check configurations directly in the request, and Amazon Bedrock returns per-check results with severity or confidence scores. */
export const makeInvokeGuardrailChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(invokeGuardrailChecksOperation()),
  );

/** Invokes the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. You use model inference to generate text, images, and embeddings. */
export const makeInvokeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(invokeModelOperation()),
  );

/** Invoke the specified Amazon Bedrock model to run inference using the bidirectional stream. The response is returned in a stream that remains open for 8 minutes. A single session can contain multiple prompts and responses from the model. The prompts to the model are provided as audio files and the model's responses are spoken back to the user and transcribed. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeModelWithBidirectionalStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockRuntimeService)(
        invokeModelWithBidirectionalStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("chunk"),
            payload: awsJsonEventPayload(
              Schemas_BidirectionalOutputPayloadPart,
            ),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("modelStreamErrorException"),
            payload: awsJsonEventPayload(Schemas_ModelStreamErrorException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("modelTimeoutException"),
            payload: awsJsonEventPayload(Schemas_ModelTimeoutException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("serviceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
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
        FxStruct_assign(response.headers, { body: response.body }),
      ),
    ),
  );

/** Invoke the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. The response is returned in a stream. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeModelWithResponseStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(bedrockRuntimeService)(
        invokeModelWithResponseStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("chunk"),
            payload: awsJsonEventPayload(Schemas_PayloadPart),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("modelStreamErrorException"),
            payload: awsJsonEventPayload(Schemas_ModelStreamErrorException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("modelTimeoutException"),
            payload: awsJsonEventPayload(Schemas_ModelTimeoutException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("serviceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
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
        FxStruct_assign(response.headers, { body: response.body }),
      ),
    ),
  );

/** Lists asynchronous invocations. This call returns one page. Use listAsyncInvokesPages to read subsequent pages. */
export const makeListAsyncInvokes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(listAsyncInvokesOperation()),
  );

/** Starts an asynchronous invocation. */
export const makeStartAsyncInvoke = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockRuntimeService)(startAsyncInvokeOperation()),
  );

/** The makeBedrockRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockRuntimeClient = /* @__PURE__ */ FxEffect_map(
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
      converseStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          converseStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockDelta"),
              payload: awsJsonEventPayload(Schemas_ContentBlockDeltaEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockStart"),
              payload: awsJsonEventPayload(Schemas_ContentBlockStartEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("contentBlockStop"),
              payload: awsJsonEventPayload(Schemas_ContentBlockStopEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("messageStart"),
              payload: awsJsonEventPayload(Schemas_MessageStartEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("messageStop"),
              payload: awsJsonEventPayload(Schemas_MessageStopEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("metadata"),
              payload: awsJsonEventPayload(Schemas_ConverseStreamMetadataEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("modelStreamErrorException"),
              payload: awsJsonEventPayload(Schemas_ModelStreamErrorException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("serviceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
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
      /** Returns the token count for a given inference request. This operation helps you estimate token usage before sending requests to foundation models by returning the token count that would be used if the same input were sent to the model in an inference request. */
      countTokens: bindOperation(countTokensOperation()),
      /** Retrieve information about an asynchronous invocation. */
      getAsyncInvoke: bindOperation(getAsyncInvokeOperation()),
      /** Evaluates messages against inline guardrail checks. You specify the check configurations directly in the request, and Amazon Bedrock returns per-check results with severity or confidence scores. */
      invokeGuardrailChecks: bindOperation(invokeGuardrailChecksOperation()),
      /** Invokes the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. You use model inference to generate text, images, and embeddings. */
      invokeModel: bindOperation(invokeModelOperation()),
      /** Invoke the specified Amazon Bedrock model to run inference using the bidirectional stream. The response is returned in a stream that remains open for 8 minutes. A single session can contain multiple prompts and responses from the model. The prompts to the model are provided as audio files and the model's responses are spoken back to the user and transcribed. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeModelWithBidirectionalStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeModelWithBidirectionalStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("chunk"),
              payload: awsJsonEventPayload(
                Schemas_BidirectionalOutputPayloadPart,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("modelStreamErrorException"),
              payload: awsJsonEventPayload(Schemas_ModelStreamErrorException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("modelTimeoutException"),
              payload: awsJsonEventPayload(Schemas_ModelTimeoutException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("serviceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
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
          FxStruct_assign(response.headers, { body: response.body }),
        ),
      ),
      /** Invoke the specified Amazon Bedrock model to run inference using the prompt and inference parameters provided in the request body. The response is returned in a stream. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeModelWithResponseStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeModelWithResponseStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("chunk"),
              payload: awsJsonEventPayload(Schemas_PayloadPart),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("modelStreamErrorException"),
              payload: awsJsonEventPayload(Schemas_ModelStreamErrorException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("modelTimeoutException"),
              payload: awsJsonEventPayload(Schemas_ModelTimeoutException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("serviceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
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
          FxStruct_assign(response.headers, { body: response.body }),
        ),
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
