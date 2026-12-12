import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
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
  InternalDependencyException as Schemas_InternalDependencyException,
  InternalFailure as Schemas_InternalFailure,
  InternalStreamFailure as Schemas_InternalStreamFailure,
  InvokeEndpointAsyncInput as Schemas_InvokeEndpointAsyncInput,
  InvokeEndpointAsyncResponseContent as Schemas_InvokeEndpointAsyncResponseContent,
  InvokeEndpointInput as Schemas_InvokeEndpointInput,
  InvokeEndpointOutput as Schemas_InvokeEndpointOutput,
  InvokeEndpointWithResponseStreamInput as Schemas_InvokeEndpointWithResponseStreamInput,
  InvokeEndpointWithResponseStreamOutput as Schemas_InvokeEndpointWithResponseStreamOutput,
  ModelError as Schemas_ModelError,
  ModelNotReadyException as Schemas_ModelNotReadyException,
  ModelStreamError as Schemas_ModelStreamError,
  ServiceUnavailable as Schemas_ServiceUnavailable,
  ValidationError as Schemas_ValidationError,
} from "./schemas.js";

export const sageMakerRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakerruntime#AmazonSageMakerRuntime",
  version: "2017-05-13",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://runtime-fips.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://runtime.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerRuntimeErrorInternalDependencyException = {
  name: "InternalDependencyException",
  retryable: null,
  schema: Schemas_InternalDependencyException,
};

const sageMakerRuntimeErrorInternalFailure = {
  name: "InternalFailure",
  retryable: null,
  schema: Schemas_InternalFailure,
};

const sageMakerRuntimeErrorModelError = {
  name: "ModelError",
  retryable: null,
  schema: Schemas_ModelError,
};

const sageMakerRuntimeErrorModelNotReadyException = {
  name: "ModelNotReadyException",
  code: "ModelNotReadyException",
  retryable: null,
  schema: Schemas_ModelNotReadyException,
};

const sageMakerRuntimeErrorServiceUnavailable = {
  name: "ServiceUnavailable",
  retryable: null,
  schema: Schemas_ServiceUnavailable,
};

const sageMakerRuntimeErrorValidationError = {
  name: "ValidationError",
  retryable: null,
  schema: Schemas_ValidationError,
};

const sageMakerRuntimeErrorInternalStreamFailure = {
  name: "InternalStreamFailure",
  retryable: null,
  schema: Schemas_InternalStreamFailure,
};

const sageMakerRuntimeErrorModelStreamError = {
  name: "ModelStreamError",
  retryable: null,
  schema: Schemas_ModelStreamError,
};

const invokeEndpointOperation = () =>
  ({
    name: "InvokeEndpoint",
    method: "POST",
    path: "/endpoints/:EndpointName/invocations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeEndpointInput.mapFields(
        FxStruct_pick(["EndpointName"]),
      ),
      headers: Schemas_InvokeEndpointInput.mapFields(
        FxStruct_pick([
          "ContentType",
          "Accept",
          "InferenceId",
          "InferenceComponentName",
          "TargetModel",
          "CustomAttributes",
          "TargetContainerHostname",
          "EnableExplanations",
          "TargetVariant",
          "PrefixAwareId",
          "SessionId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ContentType: "Content-Type",
          InferenceId: "X-Amzn-SageMaker-Inference-Id",
          InferenceComponentName: "X-Amzn-SageMaker-Inference-Component",
          TargetModel: "X-Amzn-SageMaker-Target-Model",
          CustomAttributes: "X-Amzn-SageMaker-Custom-Attributes",
          TargetContainerHostname: "X-Amzn-SageMaker-Target-Container-Hostname",
          EnableExplanations: "X-Amzn-SageMaker-Enable-Explanations",
          TargetVariant: "X-Amzn-SageMaker-Target-Variant",
          PrefixAwareId: "X-Amzn-SageMaker-Prefix-Aware-Id",
          SessionId: "X-Amzn-SageMaker-Session-Id",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_InvokeEndpointInput,
        (value) => value.Body,
        "application/octet-stream",
      ),
    },
    input: Schemas_InvokeEndpointInput,
    output: Schemas_InvokeEndpointOutput.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("Body", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_InvokeEndpointOutput.fields.ContentType,
            ),
            "x-amzn-invoked-production-variant": FxSchema_toCodecStringTree(
              Schemas_InvokeEndpointOutput.fields.InvokedProductionVariant,
            ),
            "x-amzn-sagemaker-custom-attributes": FxSchema_toCodecStringTree(
              Schemas_InvokeEndpointOutput.fields.CustomAttributes,
            ),
            "x-amzn-sagemaker-new-session-id": FxSchema_toCodecStringTree(
              Schemas_InvokeEndpointOutput.fields.NewSessionId,
            ),
            "x-amzn-sagemaker-closed-session-id": FxSchema_toCodecStringTree(
              Schemas_InvokeEndpointOutput.fields.ClosedSessionId,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "x-amzn-invoked-production-variant": "InvokedProductionVariant",
                "x-amzn-sagemaker-custom-attributes": "CustomAttributes",
                "x-amzn-sagemaker-new-session-id": "NewSessionId",
                "x-amzn-sagemaker-closed-session-id": "ClosedSessionId",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Body"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              InvokedProductionVariant: "x-amzn-invoked-production-variant",
              CustomAttributes: "x-amzn-sagemaker-custom-attributes",
              NewSessionId: "x-amzn-sagemaker-new-session-id",
              ClosedSessionId: "x-amzn-sagemaker-closed-session-id",
            }),
          }),
        },
      ),
    ),
    errors: [
      sageMakerRuntimeErrorInternalDependencyException,
      sageMakerRuntimeErrorInternalFailure,
      sageMakerRuntimeErrorModelError,
      sageMakerRuntimeErrorModelNotReadyException,
      sageMakerRuntimeErrorServiceUnavailable,
      sageMakerRuntimeErrorValidationError,
    ],
  }) as const;

const invokeEndpointAsyncOperation = () =>
  ({
    name: "InvokeEndpointAsync",
    method: "POST",
    path: "/endpoints/:EndpointName/async-invocations",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_InvokeEndpointAsyncInput.mapFields(
        FxStruct_pick(["EndpointName"]),
      ),
      headers: Schemas_InvokeEndpointAsyncInput.mapFields(
        FxStruct_pick([
          "InputLocation",
          "CustomAttributes",
          "ContentType",
          "Accept",
          "S3OutputPathExtension",
          "InvocationTimeoutSeconds",
          "InferenceId",
          "Filename",
          "RequestTTLSeconds",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          InputLocation: "X-Amzn-SageMaker-InputLocation",
          CustomAttributes: "X-Amzn-SageMaker-Custom-Attributes",
          ContentType: "X-Amzn-SageMaker-Content-Type",
          Accept: "X-Amzn-SageMaker-Accept",
          S3OutputPathExtension: "X-Amzn-SageMaker-S3OutputPathExtension",
          InvocationTimeoutSeconds: "X-Amzn-SageMaker-InvocationTimeoutSeconds",
          InferenceId: "X-Amzn-SageMaker-Inference-Id",
          Filename: "X-Amzn-SageMaker-Filename",
          RequestTTLSeconds: "X-Amzn-SageMaker-RequestTTLSeconds",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_InvokeEndpointAsyncInput,
        (value) => value.Body,
        "application/octet-stream",
      ),
    },
    input: Schemas_InvokeEndpointAsyncInput,
    output: Schemas_InvokeEndpointAsyncResponseContent,
    errors: [
      sageMakerRuntimeErrorInternalFailure,
      sageMakerRuntimeErrorServiceUnavailable,
      sageMakerRuntimeErrorValidationError,
    ],
  }) as const;

const invokeEndpointWithResponseStreamOperation = () =>
  ({
    name: "InvokeEndpointWithResponseStream",
    method: "POST",
    path: "/endpoints/:EndpointName/invocations-response-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeEndpointWithResponseStreamInput.mapFields(
        FxStruct_pick(["EndpointName"]),
      ),
      headers: Schemas_InvokeEndpointWithResponseStreamInput.mapFields(
        FxStruct_pick([
          "CustomAttributes",
          "TargetContainerHostname",
          "ContentType",
          "Accept",
          "InferenceId",
          "InferenceComponentName",
          "TargetVariant",
          "PrefixAwareId",
          "SessionId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          CustomAttributes: "X-Amzn-SageMaker-Custom-Attributes",
          TargetContainerHostname: "X-Amzn-SageMaker-Target-Container-Hostname",
          ContentType: "Content-Type",
          Accept: "X-Amzn-SageMaker-Accept",
          InferenceId: "X-Amzn-SageMaker-Inference-Id",
          InferenceComponentName: "X-Amzn-SageMaker-Inference-Component",
          TargetVariant: "X-Amzn-SageMaker-Target-Variant",
          PrefixAwareId: "X-Amzn-SageMaker-Prefix-Aware-Id",
          SessionId: "X-Amzn-SageMaker-Session-Id",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_InvokeEndpointWithResponseStreamInput,
        (value) => value.Body,
        "application/octet-stream",
      ),
    },
    input: Schemas_InvokeEndpointWithResponseStreamInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeEndpointWithResponseStreamOutput.mapFields(
          FxStruct_pick([
            "ContentType",
            "InvokedProductionVariant",
            "CustomAttributes",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            ContentType: "x-amzn-sagemaker-content-type",
            InvokedProductionVariant: "x-amzn-invoked-production-variant",
            CustomAttributes: "x-amzn-sagemaker-custom-attributes",
          }),
        ),
      ),
    ),
    errors: [
      sageMakerRuntimeErrorInternalFailure,
      sageMakerRuntimeErrorInternalStreamFailure,
      sageMakerRuntimeErrorModelError,
      sageMakerRuntimeErrorModelStreamError,
      sageMakerRuntimeErrorServiceUnavailable,
      sageMakerRuntimeErrorValidationError,
    ],
  }) as const;

/** After you deploy a model into production using Amazon SageMaker AI hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint. */
export const makeInvokeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerRuntimeService)(invokeEndpointOperation()),
  );

/** After you deploy a model into production using Amazon SageMaker AI hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint in an asynchronous manner. */
export const makeInvokeEndpointAsync = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerRuntimeService)(invokeEndpointAsyncOperation()),
  );

/** Invokes a model at the specified endpoint to return the inference response as a stream. The inference stream provides the response payload incrementally as a series of parts. Before you can get an inference stream, you must have access to a model that's deployed using Amazon SageMaker AI hosting services, and the container for that model must support inference streaming. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeEndpointWithResponseStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(sageMakerRuntimeService)(
        invokeEndpointWithResponseStreamOperation(),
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

/** The makeSageMakerRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerRuntimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sageMakerRuntimeService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(sageMakerRuntimeService);
    return {
      /** After you deploy a model into production using Amazon SageMaker AI hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint. */
      invokeEndpoint: bindOperation(invokeEndpointOperation()),
      /** After you deploy a model into production using Amazon SageMaker AI hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint in an asynchronous manner. */
      invokeEndpointAsync: bindOperation(invokeEndpointAsyncOperation()),
      /** Invokes a model at the specified endpoint to return the inference response as a stream. The inference stream provides the response payload incrementally as a series of parts. Before you can get an inference stream, you must have access to a model that's deployed using Amazon SageMaker AI hosting services, and the container for that model must support inference streaming. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeEndpointWithResponseStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeEndpointWithResponseStreamOperation(),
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
