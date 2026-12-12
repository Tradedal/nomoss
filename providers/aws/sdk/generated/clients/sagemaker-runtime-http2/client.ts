import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody, awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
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
  InputValidationError as Schemas_InputValidationError,
  InternalServerError as Schemas_InternalServerError,
  InternalStreamFailure as Schemas_InternalStreamFailure,
  InvokeEndpointWithBidirectionalStreamInput as Schemas_InvokeEndpointWithBidirectionalStreamInput,
  InvokeEndpointWithBidirectionalStreamOutput as Schemas_InvokeEndpointWithBidirectionalStreamOutput,
  ModelError as Schemas_ModelError,
  ModelStreamError as Schemas_ModelStreamError,
  ServiceUnavailableError as Schemas_ServiceUnavailableError,
} from "./schemas.js";

export const sageMakerRuntimeHttp2Service: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakerruntimehttp2#AmazonSageMakerRuntimeHttp2",
  version: "2025-10-01",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.sagemaker.{region}.amazonaws.com:8443",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.sagemaker.{region}.amazonaws.com.cn:8443",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.sagemaker.{region}.c2s.ic.gov:8443",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.sagemaker.{region}.sc2s.sgov.gov:8443",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.sagemaker.{region}.csp.hci.ic.gov:8443",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.sagemaker.{region}.amazonaws.eu:8443",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-fips.sagemaker.{region}.amazonaws.com:8443",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime-fips.sagemaker.{region}.amazonaws.com.cn:8443",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime-fips.sagemaker.{region}.c2s.ic.gov:8443",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime-fips.sagemaker.{region}.sc2s.sgov.gov:8443",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime-fips.sagemaker.{region}.csp.hci.ic.gov:8443",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime-fips.sagemaker.{region}.amazonaws.eu:8443",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.sagemaker.{region}.api.aws:8443",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.sagemaker.{region}.api.amazonwebservices.com.cn:8443",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.sagemaker.{region}.api.aws.ic.gov:8443",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.sagemaker.{region}.api.aws.scloud:8443",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.sagemaker.{region}.api.aws.hci.ic.gov:8443",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.sagemaker.{region}.api.amazonwebservices.eu:8443",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-fips.sagemaker.{region}.api.aws:8443",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime-fips.sagemaker.{region}.api.amazonwebservices.com.cn:8443",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime-fips.sagemaker.{region}.api.aws.ic.gov:8443",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime-fips.sagemaker.{region}.api.aws.scloud:8443",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime-fips.sagemaker.{region}.api.aws.hci.ic.gov:8443",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime-fips.sagemaker.{region}.api.amazonwebservices.eu:8443",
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

const sageMakerRuntimeHttp2ErrorInputValidationError = {
  name: "InputValidationError",
  retryable: null,
  schema: Schemas_InputValidationError,
};

const sageMakerRuntimeHttp2ErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const sageMakerRuntimeHttp2ErrorInternalStreamFailure = {
  name: "InternalStreamFailure",
  retryable: null,
  schema: Schemas_InternalStreamFailure,
};

const sageMakerRuntimeHttp2ErrorModelError = {
  name: "ModelError",
  retryable: null,
  schema: Schemas_ModelError,
};

const sageMakerRuntimeHttp2ErrorModelStreamError = {
  name: "ModelStreamError",
  retryable: null,
  schema: Schemas_ModelStreamError,
};

const sageMakerRuntimeHttp2ErrorServiceUnavailableError = {
  name: "ServiceUnavailableError",
  retryable: null,
  schema: Schemas_ServiceUnavailableError,
};

const invokeEndpointWithBidirectionalStreamOperation = () =>
  ({
    name: "InvokeEndpointWithBidirectionalStream",
    httpVersion: "h2",
    method: "POST",
    path: "/endpoints/:EndpointName/invocations-bidirectional-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeEndpointWithBidirectionalStreamInput.mapFields(
        FxStruct_pick(["EndpointName"]),
      ),
      headers: Schemas_InvokeEndpointWithBidirectionalStreamInput.mapFields(
        FxStruct_pick([
          "ModelInvocationPath",
          "ModelQueryString",
          "TargetVariant",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ModelInvocationPath: "X-Amzn-SageMaker-Model-Invocation-Path",
          ModelQueryString: "X-Amzn-SageMaker-Model-Query-String",
          TargetVariant: "X-Amzn-SageMaker-Target-Variant",
        }),
      ),
      streamPayload: {
        member: "Body",
        input: Schemas_InvokeEndpointWithBidirectionalStreamInput,
        events:
          Schemas_InvokeEndpointWithBidirectionalStreamInput.fields.Body.event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_InvokeEndpointWithBidirectionalStreamInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeEndpointWithBidirectionalStreamOutput.mapFields(
          FxStruct_pick(["InvokedProductionVariant"]),
        ).pipe(
          FxSchema_encodeKeys({
            InvokedProductionVariant: "x-amzn-invoked-production-variant",
          }),
        ),
      ),
    ),
    errors: [
      sageMakerRuntimeHttp2ErrorInputValidationError,
      sageMakerRuntimeHttp2ErrorInternalServerError,
      sageMakerRuntimeHttp2ErrorInternalStreamFailure,
      sageMakerRuntimeHttp2ErrorModelError,
      sageMakerRuntimeHttp2ErrorModelStreamError,
      sageMakerRuntimeHttp2ErrorServiceUnavailableError,
    ],
  }) as const;

/** Invokes a model endpoint with bidirectional streaming capabilities. This operation establishes a persistent connection that allows you to send multiple requests and receive streaming responses from the model in real-time. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeEndpointWithBidirectionalStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(sageMakerRuntimeHttp2Service)(
        invokeEndpointWithBidirectionalStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("InternalStreamFailure"),
            payload: awsJsonEventPayload(Schemas_InternalStreamFailure),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ModelStreamError"),
            payload: awsJsonEventPayload(Schemas_ModelStreamError),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("PayloadPart"),
            payload: awsHttpBlobBody("Bytes"),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { Body: response.body }),
      ),
    ),
  );

/** The makeSageMakerRuntimeHTTP2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerRuntimeHTTP2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(sageMakerRuntimeHttp2Service);
    return {
      /** Invokes a model endpoint with bidirectional streaming capabilities. This operation establishes a persistent connection that allows you to send multiple requests and receive streaming responses from the model in real-time. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeEndpointWithBidirectionalStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeEndpointWithBidirectionalStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("InternalStreamFailure"),
              payload: awsJsonEventPayload(Schemas_InternalStreamFailure),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ModelStreamError"),
              payload: awsJsonEventPayload(Schemas_ModelStreamError),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("PayloadPart"),
              payload: awsHttpBlobBody("Bytes"),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { Body: response.body }),
        ),
      ),
    };
  },
);
