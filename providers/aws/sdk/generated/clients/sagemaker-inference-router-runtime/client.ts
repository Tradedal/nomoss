import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AccessDeniedException,
  InternalDependencyException,
  InternalFailure,
  InvokeInferenceRouterAsyncInput,
  InvokeInferenceRouterAsyncResponseContent,
  InvokeInferenceRouterInput,
  InvokeInferenceRouterOutput,
  ModelError,
  ModelNotReadyException,
  RequestTimeoutException,
  ServiceUnavailableException,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const sageMakerInferenceRouterRuntimeService: AwsServiceDefinition = {
  service:
    "com.amazonaws.sagemakerinferencerouterruntime#SageMakerInferenceRouterRuntime",
  version: "2026-01-01",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inferencerouter-runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inferencerouter-runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerInferenceRouterRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const sageMakerInferenceRouterRuntimeErrorInternalDependencyException = {
  name: "InternalDependencyException",
  retryable: null,
  schema: InternalDependencyException,
};

const sageMakerInferenceRouterRuntimeErrorInternalFailure = {
  name: "InternalFailure",
  retryable: null,
  schema: InternalFailure,
};

const sageMakerInferenceRouterRuntimeErrorModelError = {
  name: "ModelError",
  retryable: null,
  schema: ModelError,
};

const sageMakerInferenceRouterRuntimeErrorModelNotReadyException = {
  name: "ModelNotReadyException",
  retryable: {
    throttling: true,
  },
  schema: ModelNotReadyException,
};

const sageMakerInferenceRouterRuntimeErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: {},
  schema: RequestTimeoutException,
};

const sageMakerInferenceRouterRuntimeErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const sageMakerInferenceRouterRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const sageMakerInferenceRouterRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const invokeInferenceRouterOperation = () =>
  ({
    name: "InvokeInferenceRouter",
    method: "POST",
    path: "/inference-routers/:InferenceRouterName/invocations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: InvokeInferenceRouterInput.mapFields(
        pick(["InferenceRouterName"]),
      ),
      headers: InvokeInferenceRouterInput.mapFields(
        pick([
          "CustomAttributes",
          "ContentType",
          "Accept",
          "RoutingTargetName",
          "InferenceId",
          "PrefixAwareId",
        ]),
      ).pipe(
        encodeKeys({
          CustomAttributes: "X-Amzn-SageMaker-Custom-Attributes",
          ContentType: "Content-Type",
          RoutingTargetName: "X-Amzn-SageMaker-Routing-Target-Name",
          InferenceId: "X-Amzn-SageMaker-Inference-Id",
          PrefixAwareId: "X-Amzn-SageMaker-Prefix-Aware-Id",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvokeInferenceRouterInput,
        (value) => value.Body,
        "application/octet-stream",
      ),
    },
    input: InvokeInferenceRouterInput,
    output: InvokeInferenceRouterOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Body", "application/octet-stream"),
          headers: {
            "content-type": toCodecStringTree(
              InvokeInferenceRouterOutput.fields.ContentType,
            ),
            "x-amzn-sagemaker-invoked-routed-resource-arn": toCodecStringTree(
              InvokeInferenceRouterOutput.fields.InvokedRoutedResourceArn,
            ),
            "x-amzn-sagemaker-invoked-routing-reason": toCodecStringTree(
              InvokeInferenceRouterOutput.fields.RoutingReason,
            ),
            "x-amzn-invoked-production-variant": toCodecStringTree(
              InvokeInferenceRouterOutput.fields.InvokedProductionVariant,
            ),
            "x-amzn-sagemaker-custom-attributes": toCodecStringTree(
              InvokeInferenceRouterOutput.fields.CustomAttributes,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "content-type": "ContentType",
                "x-amzn-sagemaker-invoked-routed-resource-arn":
                  "InvokedRoutedResourceArn",
                "x-amzn-sagemaker-invoked-routing-reason": "RoutingReason",
                "x-amzn-invoked-production-variant": "InvokedProductionVariant",
                "x-amzn-sagemaker-custom-attributes": "CustomAttributes",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Body"]),
            headers: renameKeys(value, {
              ContentType: "content-type",
              InvokedRoutedResourceArn:
                "x-amzn-sagemaker-invoked-routed-resource-arn",
              RoutingReason: "x-amzn-sagemaker-invoked-routing-reason",
              InvokedProductionVariant: "x-amzn-invoked-production-variant",
              CustomAttributes: "x-amzn-sagemaker-custom-attributes",
            }),
          }),
        },
      ),
    ),
    errors: [
      sageMakerInferenceRouterRuntimeErrorAccessDeniedException,
      sageMakerInferenceRouterRuntimeErrorInternalDependencyException,
      sageMakerInferenceRouterRuntimeErrorInternalFailure,
      sageMakerInferenceRouterRuntimeErrorModelError,
      sageMakerInferenceRouterRuntimeErrorModelNotReadyException,
      sageMakerInferenceRouterRuntimeErrorRequestTimeoutException,
      sageMakerInferenceRouterRuntimeErrorServiceUnavailableException,
      sageMakerInferenceRouterRuntimeErrorThrottlingException,
      sageMakerInferenceRouterRuntimeErrorValidationException,
    ],
  }) as const;

const invokeInferenceRouterAsyncOperation = () =>
  ({
    name: "InvokeInferenceRouterAsync",
    method: "POST",
    path: "/inference-routers/:InferenceRouterName/async-invocations",
    rest: {
      status: 202,
    },
    requestFields: {
      params: InvokeInferenceRouterAsyncInput.mapFields(
        pick(["InferenceRouterName"]),
      ),
      headers: InvokeInferenceRouterAsyncInput.mapFields(
        pick([
          "InputLocation",
          "CustomAttributes",
          "ContentType",
          "Accept",
          "RoutingTargetName",
          "S3OutputPathExtension",
          "InvocationTimeoutSeconds",
          "InferenceId",
          "Filename",
          "RequestTTLSeconds",
        ]),
      ).pipe(
        encodeKeys({
          InputLocation: "X-Amzn-SageMaker-InputLocation",
          CustomAttributes: "X-Amzn-SageMaker-Custom-Attributes",
          ContentType: "X-Amzn-SageMaker-Content-Type",
          Accept: "X-Amzn-SageMaker-Accept",
          RoutingTargetName: "X-Amzn-SageMaker-Routing-Target-Name",
          S3OutputPathExtension: "X-Amzn-SageMaker-S3OutputPathExtension",
          InvocationTimeoutSeconds: "X-Amzn-SageMaker-InvocationTimeoutSeconds",
          InferenceId: "X-Amzn-SageMaker-Inference-Id",
          Filename: "X-Amzn-SageMaker-Filename",
          RequestTTLSeconds: "X-Amzn-SageMaker-RequestTTLSeconds",
        }),
      ),
    },
    input: InvokeInferenceRouterAsyncInput,
    output: InvokeInferenceRouterAsyncResponseContent,
    errors: [
      sageMakerInferenceRouterRuntimeErrorAccessDeniedException,
      sageMakerInferenceRouterRuntimeErrorInternalFailure,
      sageMakerInferenceRouterRuntimeErrorRequestTimeoutException,
      sageMakerInferenceRouterRuntimeErrorServiceUnavailableException,
      sageMakerInferenceRouterRuntimeErrorThrottlingException,
      sageMakerInferenceRouterRuntimeErrorValidationException,
    ],
  }) as const;

/** Sends a real-time inference request to an inference router. In the request, you name the routing target, and the router sends the request to one of the routing target's destinations. The response includes the destination that served the request and the reason that the router chose it. */
export const makeInvokeInferenceRouter = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(sageMakerInferenceRouterRuntimeService)(
      invokeInferenceRouterOperation(),
    ),
  );

/** Submits an asynchronous inference request to an inference router. Before you call this operation, upload the input data to Amazon S3 in the router's Amazon Web Services Region. The router returns as soon as it accepts the request, and sends the request to one of the destinations of the routing target. The destination reads the input from Amazon S3, and the inference response is written to the Amazon S3 output path that the routing target specifies. */
export const makeInvokeInferenceRouterAsync = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(sageMakerInferenceRouterRuntimeService)(
      invokeInferenceRouterAsyncOperation(),
    ),
  );

/** The makeSageMakerInferenceRouterRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerInferenceRouterRuntimeClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(
      sageMakerInferenceRouterRuntimeService,
    );
    return {
      /** Sends a real-time inference request to an inference router. In the request, you name the routing target, and the router sends the request to one of the routing target's destinations. The response includes the destination that served the request and the reason that the router chose it. */
      invokeInferenceRouter: bindOperation(invokeInferenceRouterOperation()),
      /** Submits an asynchronous inference request to an inference router. Before you call this operation, upload the input data to Amazon S3 in the router's Amazon Web Services Region. The router returns as soon as it accepts the request, and sends the request to one of the destinations of the routing target. The destination reads the input from Amazon S3, and the inference response is written to the Amazon S3 output path that the routing target specifies. */
      invokeInferenceRouterAsync: bindOperation(
        invokeInferenceRouterAsyncOperation(),
      ),
    };
  },
);
