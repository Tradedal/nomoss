import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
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
  BadGatewayException,
  GatewayTimeoutException,
  InternalServerException,
  InternalStreamFailure,
  InvokeGlobalInferenceGatewayInput,
  InvokeGlobalInferenceGatewayOutput,
  InvokeGlobalInferenceGatewayWithResponseStreamInput,
  InvokeGlobalInferenceGatewayWithResponseStreamOutput,
  ModelStreamError,
  PayloadTooLargeException,
  ResourceNotFoundException,
  ServiceUnavailableException,
  ThrottlingException,
} from "./schemas.js";

export const sageMakerGatewayRuntimeService: AwsServiceDefinition = {
  service:
    "com.amazonaws.sagemakergatewayruntime#GlobalInferenceGatewayRuntime",
  version: "2026-10-01",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gateway-runtime.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://gateway-runtime.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gateway-runtime.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gateway-runtime.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gateway-runtime.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gateway-runtime.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gateway-runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://gateway-runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gateway-runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gateway-runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gateway-runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gateway-runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gateway-runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerGatewayRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const sageMakerGatewayRuntimeErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: BadGatewayException,
};

const sageMakerGatewayRuntimeErrorGatewayTimeoutException = {
  name: "GatewayTimeoutException",
  retryable: null,
  schema: GatewayTimeoutException,
};

const sageMakerGatewayRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const sageMakerGatewayRuntimeErrorPayloadTooLargeException = {
  name: "PayloadTooLargeException",
  retryable: null,
  schema: PayloadTooLargeException,
};

const sageMakerGatewayRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const sageMakerGatewayRuntimeErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {
    throttling: false,
  },
  schema: ServiceUnavailableException,
};

const sageMakerGatewayRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const sageMakerGatewayRuntimeErrorInternalStreamFailure = {
  name: "InternalStreamFailure",
  retryable: null,
  schema: InternalStreamFailure,
};

const sageMakerGatewayRuntimeErrorModelStreamError = {
  name: "ModelStreamError",
  retryable: null,
  schema: ModelStreamError,
};

const invokeGlobalInferenceGatewayOperation = () =>
  ({
    name: "InvokeGlobalInferenceGateway",
    method: "POST",
    path: "/global-inference-gateway/:GatewayId/invocations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeGlobalInferenceGatewayInput.mapFields(pick(["GatewayId"])),
      headers: InvokeGlobalInferenceGatewayInput.mapFields(
        pick(["Accept", "ContentType", "CustomerIdentityToken"]),
      ).pipe(
        encodeKeys({
          ContentType: "Content-Type",
          CustomerIdentityToken: "X-Amzn-SageMaker-Customer-Identity-Token",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvokeGlobalInferenceGatewayInput,
        (value) => value.Body,
        "application/json",
      ),
    },
    input: InvokeGlobalInferenceGatewayInput,
    output: InvokeGlobalInferenceGatewayOutput.pipe(
      encodeToWithHeaders(
        { body: awsHttpBlobBody("Body", "application/json"), headers: {} },
        {
          decode: (response) =>
            assign(response.body, renameKeys(response.headers, {})),
          encode: (value) => ({
            body: pick(value, ["Body"]),
            headers: renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      sageMakerGatewayRuntimeErrorAccessDeniedException,
      sageMakerGatewayRuntimeErrorBadGatewayException,
      sageMakerGatewayRuntimeErrorGatewayTimeoutException,
      sageMakerGatewayRuntimeErrorInternalServerException,
      sageMakerGatewayRuntimeErrorPayloadTooLargeException,
      sageMakerGatewayRuntimeErrorResourceNotFoundException,
      sageMakerGatewayRuntimeErrorServiceUnavailableException,
      sageMakerGatewayRuntimeErrorThrottlingException,
    ],
  }) as const;

const invokeGlobalInferenceGatewayWithResponseStreamOperation = () =>
  ({
    name: "InvokeGlobalInferenceGatewayWithResponseStream",
    method: "POST",
    path: "/global-inference-gateway/:GatewayId/invocations-response-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeGlobalInferenceGatewayWithResponseStreamInput.mapFields(
        pick(["GatewayId"]),
      ),
      headers: InvokeGlobalInferenceGatewayWithResponseStreamInput.mapFields(
        pick(["Accept", "ContentType", "CustomerIdentityToken"]),
      ).pipe(
        encodeKeys({
          ContentType: "Content-Type",
          CustomerIdentityToken: "X-Amzn-SageMaker-Customer-Identity-Token",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvokeGlobalInferenceGatewayWithResponseStreamInput,
        (value) => value.Body,
        "application/json",
      ),
    },
    input: InvokeGlobalInferenceGatewayWithResponseStreamInput,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeGlobalInferenceGatewayWithResponseStreamOutput.mapFields(
          pick([]),
        ).pipe(encodeKeys({})),
      ),
    ),
    errors: [
      sageMakerGatewayRuntimeErrorAccessDeniedException,
      sageMakerGatewayRuntimeErrorBadGatewayException,
      sageMakerGatewayRuntimeErrorGatewayTimeoutException,
      sageMakerGatewayRuntimeErrorInternalServerException,
      sageMakerGatewayRuntimeErrorInternalStreamFailure,
      sageMakerGatewayRuntimeErrorModelStreamError,
      sageMakerGatewayRuntimeErrorPayloadTooLargeException,
      sageMakerGatewayRuntimeErrorResourceNotFoundException,
      sageMakerGatewayRuntimeErrorServiceUnavailableException,
      sageMakerGatewayRuntimeErrorThrottlingException,
    ],
  }) as const;

/** Buffered (non-streaming) inference. Returns the full OpenAI completion body. Errors carry their origin in the `Message` prefix. Every typed error's text is in the `Message` member (JSON key `Message`), and starts with one of these prefixes: * `Global Inference Gateway: ` -- the gateway rejected or failed the request itself: validation, authorization, throttling, routing (the gateway or model was not found, or no capacity is available), a gateway limit or time limit, or failing to reach the inference gateway (`Global Inference Gateway: could not reach the inference gateway: `, or `Global Inference Gateway: timed out waiting for the inference gateway`). This includes the 400 for an invalid request and the 413 for a request body that is too large. * `inference gateway: ` -- the inference gateway serving the model returned an error status. The message gives that status code and up to 256 bytes of its error message, for example `inference gateway: 503 `. A BadGatewayException can instead read `inference gateway: response ended unexpectedly`, with no status, when the inference gateway's connection failed while it was sending the response. * `inference gateway (): ` -- the same, when the inference gateway reports which of its components produced the error, for example `inference gateway (model server): 502 `. The component is one of: * `config` -- the inference gateway's configuration and proxy layer. * `scheduler` -- the inference gateway's request scheduler. * `model selector` -- the inference gateway's model selector. * `model server` -- the model server. Every error status the inference gateway returns is a typed error, chosen by that status: * 400 and any other 4xx not listed here -- a 400 validation error. * 401 and 403 -- AccessDeniedException (403). * 404 -- ResourceNotFoundException. * 408 -- GatewayTimeoutException (504). * 429 -- ThrottlingException, with the `Retry-After` header. * 502, and 500, 503 or any other 5xx not listed here -- BadGatewayException (502). A 500 or 503 from the inference gateway comes after the request was dispatched, so it is not modeled as retryable, and the gateway may already have tried another inference gateway. Standard SDK retry modes may still retry a 5xx status; set max attempts to 1 if a repeated inference is unacceptable. * 504 -- GatewayTimeoutException. */
export const makeInvokeGlobalInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerGatewayRuntimeService)(
      invokeGlobalInferenceGatewayOperation(),
    ),
  );

/** Streaming inference. Returns an AWS event stream of PayloadPart events that carry the model server's server-sent event (SSE) bytes, so SDKs decode the stream into events for you. The errors listed for this operation, other than ModelStreamError and InternalStreamFailure, are returned before the response starts (before the 200 status), so they end the request, not the stream. None of them can occur after the 200. ModelStreamError and InternalStreamFailure appear only as events in the stream, after the 200. Once the 200 is sent, the stream carries the response as PayloadPart events. If reading the inference gateway's response fails, the stream carries one InternalStreamFailure event and then ends. ModelStreamError is reserved and is not currently sent. Errors carry their origin in the `Message` prefix. Every typed error's text is in the `Message` member (JSON key `Message`), and starts with one of these prefixes: * `Global Inference Gateway: ` -- the gateway rejected or failed the request itself: validation, authorization, throttling, routing (the gateway or model was not found, or no capacity is available), a gateway limit or time limit, or failing to reach the inference gateway (`Global Inference Gateway: could not reach the inference gateway: `, or `Global Inference Gateway: timed out waiting for the inference gateway`). This includes the 400 for an invalid request and the 413 for a request body that is too large. * `inference gateway: ` -- the inference gateway serving the model returned an error status. The message gives that status code and up to 256 bytes of its error message, for example `inference gateway: 503 `. * `inference gateway (): ` -- the same, when the inference gateway reports which of its components produced the error, for example `inference gateway (model server): 502 `. The component is one of: * `config` -- the inference gateway's configuration and proxy layer. * `scheduler` -- the inference gateway's request scheduler. * `model selector` -- the inference gateway's model selector. * `model server` -- the model server. An InternalStreamFailure event's `Message` uses the same prefixes, with the same text the buffered operation uses for the same failure. Its `inference gateway: ` message carries no status: `inference gateway: response ended unexpectedly` when the inference gateway's connection failed while it was sending the response. Every error status the inference gateway returns before the 200 is a typed error, chosen by that status as for InvokeGlobalInferenceGateway: * 400 and any other 4xx not listed here -- a 400 validation error. * 401 and 403 -- AccessDeniedException (403). * 404 -- ResourceNotFoundException. * 408 -- GatewayTimeoutException (504). * 429 -- ThrottlingException, with the `Retry-After` header. * 502, and 500, 503 or any other 5xx not listed here -- BadGatewayException (502). A 500 or 503 from the inference gateway comes after the request was dispatched, so it is not modeled as retryable, and the gateway may already have tried another inference gateway. Standard SDK retry modes may still retry a 5xx status; set max attempts to 1 if a repeated inference is unacceptable. * 504 -- GatewayTimeoutException. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeGlobalInferenceGatewayWithResponseStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(sageMakerGatewayRuntimeService)(
        invokeGlobalInferenceGatewayWithResponseStreamOperation(),
        Union([
          Struct({
            eventType: Literal("InternalStreamFailure"),
            payload: awsJsonEventPayload(InternalStreamFailure),
          }),
          Struct({
            eventType: Literal("ModelStreamError"),
            payload: awsJsonEventPayload(ModelStreamError),
          }),
          Struct({
            eventType: Literal("PayloadPart"),
            payload: awsHttpBlobBody("Bytes"),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { Body: response.body })),
    ),
  );

/** The makeSageMakerGatewayRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerGatewayRuntimeClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sageMakerGatewayRuntimeService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(sageMakerGatewayRuntimeService);
    return {
      /** Buffered (non-streaming) inference. Returns the full OpenAI completion body. Errors carry their origin in the `Message` prefix. Every typed error's text is in the `Message` member (JSON key `Message`), and starts with one of these prefixes: * `Global Inference Gateway: ` -- the gateway rejected or failed the request itself: validation, authorization, throttling, routing (the gateway or model was not found, or no capacity is available), a gateway limit or time limit, or failing to reach the inference gateway (`Global Inference Gateway: could not reach the inference gateway: `, or `Global Inference Gateway: timed out waiting for the inference gateway`). This includes the 400 for an invalid request and the 413 for a request body that is too large. * `inference gateway: ` -- the inference gateway serving the model returned an error status. The message gives that status code and up to 256 bytes of its error message, for example `inference gateway: 503 `. A BadGatewayException can instead read `inference gateway: response ended unexpectedly`, with no status, when the inference gateway's connection failed while it was sending the response. * `inference gateway (): ` -- the same, when the inference gateway reports which of its components produced the error, for example `inference gateway (model server): 502 `. The component is one of: * `config` -- the inference gateway's configuration and proxy layer. * `scheduler` -- the inference gateway's request scheduler. * `model selector` -- the inference gateway's model selector. * `model server` -- the model server. Every error status the inference gateway returns is a typed error, chosen by that status: * 400 and any other 4xx not listed here -- a 400 validation error. * 401 and 403 -- AccessDeniedException (403). * 404 -- ResourceNotFoundException. * 408 -- GatewayTimeoutException (504). * 429 -- ThrottlingException, with the `Retry-After` header. * 502, and 500, 503 or any other 5xx not listed here -- BadGatewayException (502). A 500 or 503 from the inference gateway comes after the request was dispatched, so it is not modeled as retryable, and the gateway may already have tried another inference gateway. Standard SDK retry modes may still retry a 5xx status; set max attempts to 1 if a repeated inference is unacceptable. * 504 -- GatewayTimeoutException. */
      invokeGlobalInferenceGateway: bindOperation(
        invokeGlobalInferenceGatewayOperation(),
      ),
      /** Streaming inference. Returns an AWS event stream of PayloadPart events that carry the model server's server-sent event (SSE) bytes, so SDKs decode the stream into events for you. The errors listed for this operation, other than ModelStreamError and InternalStreamFailure, are returned before the response starts (before the 200 status), so they end the request, not the stream. None of them can occur after the 200. ModelStreamError and InternalStreamFailure appear only as events in the stream, after the 200. Once the 200 is sent, the stream carries the response as PayloadPart events. If reading the inference gateway's response fails, the stream carries one InternalStreamFailure event and then ends. ModelStreamError is reserved and is not currently sent. Errors carry their origin in the `Message` prefix. Every typed error's text is in the `Message` member (JSON key `Message`), and starts with one of these prefixes: * `Global Inference Gateway: ` -- the gateway rejected or failed the request itself: validation, authorization, throttling, routing (the gateway or model was not found, or no capacity is available), a gateway limit or time limit, or failing to reach the inference gateway (`Global Inference Gateway: could not reach the inference gateway: `, or `Global Inference Gateway: timed out waiting for the inference gateway`). This includes the 400 for an invalid request and the 413 for a request body that is too large. * `inference gateway: ` -- the inference gateway serving the model returned an error status. The message gives that status code and up to 256 bytes of its error message, for example `inference gateway: 503 `. * `inference gateway (): ` -- the same, when the inference gateway reports which of its components produced the error, for example `inference gateway (model server): 502 `. The component is one of: * `config` -- the inference gateway's configuration and proxy layer. * `scheduler` -- the inference gateway's request scheduler. * `model selector` -- the inference gateway's model selector. * `model server` -- the model server. An InternalStreamFailure event's `Message` uses the same prefixes, with the same text the buffered operation uses for the same failure. Its `inference gateway: ` message carries no status: `inference gateway: response ended unexpectedly` when the inference gateway's connection failed while it was sending the response. Every error status the inference gateway returns before the 200 is a typed error, chosen by that status as for InvokeGlobalInferenceGateway: * 400 and any other 4xx not listed here -- a 400 validation error. * 401 and 403 -- AccessDeniedException (403). * 404 -- ResourceNotFoundException. * 408 -- GatewayTimeoutException (504). * 429 -- ThrottlingException, with the `Retry-After` header. * 502, and 500, 503 or any other 5xx not listed here -- BadGatewayException (502). A 500 or 503 from the inference gateway comes after the request was dispatched, so it is not modeled as retryable, and the gateway may already have tried another inference gateway. Standard SDK retry modes may still retry a 5xx status; set max attempts to 1 if a repeated inference is unacceptable. * 504 -- GatewayTimeoutException. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeGlobalInferenceGatewayWithResponseStream: flow(
        bindEventStreamResponseOperation(
          invokeGlobalInferenceGatewayWithResponseStreamOperation(),
          Union([
            Struct({
              eventType: Literal("InternalStreamFailure"),
              payload: awsJsonEventPayload(InternalStreamFailure),
            }),
            Struct({
              eventType: Literal("ModelStreamError"),
              payload: awsJsonEventPayload(ModelStreamError),
            }),
            Struct({
              eventType: Literal("PayloadPart"),
              payload: awsHttpBlobBody("Bytes"),
            }),
          ]).pipe(toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
    };
  },
);
