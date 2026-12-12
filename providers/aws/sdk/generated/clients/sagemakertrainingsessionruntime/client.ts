import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobRequest,
  awsHttpRequiredBlobBody,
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
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  ExecuteSamplingOperationInput as Schemas_ExecuteSamplingOperationInput,
  ExecuteSamplingOperationResponseContent as Schemas_ExecuteSamplingOperationResponseContent,
  ExecuteTrainingOperationInput as Schemas_ExecuteTrainingOperationInput,
  ExecuteTrainingOperationResponseContent as Schemas_ExecuteTrainingOperationResponseContent,
  GetSamplingOperationResultInput as Schemas_GetSamplingOperationResultInput,
  GetSamplingOperationResultResponseContent as Schemas_GetSamplingOperationResultResponseContent,
  GetTrainingOperationResultInput as Schemas_GetTrainingOperationResultInput,
  GetTrainingOperationResultResponseContent as Schemas_GetTrainingOperationResultResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SampleTrainingSessionInput as Schemas_SampleTrainingSessionInput,
  SampleTrainingSessionOutput as Schemas_SampleTrainingSessionOutput,
  SampleTrainingSessionWithResponseStreamInput as Schemas_SampleTrainingSessionWithResponseStreamInput,
  SampleTrainingSessionWithResponseStreamOutput as Schemas_SampleTrainingSessionWithResponseStreamOutput,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const sageMakerTrainingSessionRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakertrainingsessionruntime#LegoRouterService",
  version: "2025-02-10",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://training-session-runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://training-session-runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://training-session-runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://training-session-runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://training-session-runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://training-session-runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://training-session-runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://training-session-runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://training-session-runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://training-session-runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://training-session-runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://training-session-runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const sageMakerTrainingSessionRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const sageMakerTrainingSessionRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const sageMakerTrainingSessionRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const sageMakerTrainingSessionRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const sageMakerTrainingSessionRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const executeSamplingOperationOperation = () =>
  ({
    name: "ExecuteSamplingOperation",
    method: "POST",
    path: "/v1/training-sessions/:trainingSessionName/sampling-operations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExecuteSamplingOperationInput.mapFields(
        FxStruct_pick(["trainingSessionName"]),
      ),
      payload: Schemas_ExecuteSamplingOperationInput.mapFields(
        FxStruct_pick(["operationConfig"]),
      ),
    },
    input: Schemas_ExecuteSamplingOperationInput,
    output: Schemas_ExecuteSamplingOperationResponseContent,
    errors: [
      sageMakerTrainingSessionRuntimeErrorConflictException,
      sageMakerTrainingSessionRuntimeErrorInternalServerException,
      sageMakerTrainingSessionRuntimeErrorResourceNotFoundException,
      sageMakerTrainingSessionRuntimeErrorThrottlingException,
      sageMakerTrainingSessionRuntimeErrorValidationException,
    ],
  }) as const;

const executeTrainingOperationOperation = () =>
  ({
    name: "ExecuteTrainingOperation",
    method: "POST",
    path: "/v1/training-sessions/:trainingSessionName/operations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExecuteTrainingOperationInput.mapFields(
        FxStruct_pick(["trainingSessionName"]),
      ),
      payload: Schemas_ExecuteTrainingOperationInput.mapFields(
        FxStruct_pick(["sequenceNumber", "operationConfig", "clientToken"]),
      ),
    },
    input: Schemas_ExecuteTrainingOperationInput,
    output: Schemas_ExecuteTrainingOperationResponseContent,
    errors: [
      sageMakerTrainingSessionRuntimeErrorConflictException,
      sageMakerTrainingSessionRuntimeErrorInternalServerException,
      sageMakerTrainingSessionRuntimeErrorResourceNotFoundException,
      sageMakerTrainingSessionRuntimeErrorThrottlingException,
      sageMakerTrainingSessionRuntimeErrorValidationException,
    ],
  }) as const;

const getSamplingOperationResultOperation = () =>
  ({
    name: "GetSamplingOperationResult",
    method: "GET",
    path: "/v1/training-sessions/:trainingSessionName/sampling-operations/:operationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSamplingOperationResultInput.mapFields(
        FxStruct_pick(["trainingSessionName", "operationId"]),
      ),
    },
    input: Schemas_GetSamplingOperationResultInput,
    output: Schemas_GetSamplingOperationResultResponseContent,
    errors: [
      sageMakerTrainingSessionRuntimeErrorInternalServerException,
      sageMakerTrainingSessionRuntimeErrorResourceNotFoundException,
      sageMakerTrainingSessionRuntimeErrorThrottlingException,
      sageMakerTrainingSessionRuntimeErrorValidationException,
    ],
  }) as const;

const getTrainingOperationResultOperation = () =>
  ({
    name: "GetTrainingOperationResult",
    method: "GET",
    path: "/v1/training-sessions/:trainingSessionName/operations/:operationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrainingOperationResultInput.mapFields(
        FxStruct_pick(["trainingSessionName", "operationId"]),
      ),
    },
    input: Schemas_GetTrainingOperationResultInput,
    output: Schemas_GetTrainingOperationResultResponseContent,
    errors: [
      sageMakerTrainingSessionRuntimeErrorInternalServerException,
      sageMakerTrainingSessionRuntimeErrorResourceNotFoundException,
      sageMakerTrainingSessionRuntimeErrorThrottlingException,
      sageMakerTrainingSessionRuntimeErrorValidationException,
    ],
  }) as const;

const sampleTrainingSessionOperation = () =>
  ({
    name: "SampleTrainingSession",
    method: "POST",
    path: "/training-sessions/:trainingSessionName/sample",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SampleTrainingSessionInput.mapFields(
        FxStruct_pick(["trainingSessionName"]),
      ),
      headers: Schemas_SampleTrainingSessionInput.mapFields(
        FxStruct_pick(["modelPackageArn", "contentType", "accept"]),
      ).pipe(
        FxSchema_encodeKeys({
          modelPackageArn: "X-Amzn-SageMaker-Model-Package",
          contentType: "Content-Type",
          accept: "Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_SampleTrainingSessionInput,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas_SampleTrainingSessionInput,
    output: Schemas_SampleTrainingSessionOutput.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_SampleTrainingSessionOutput.fields.contentType,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "contentType",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["body"]),
            headers: FxStruct_renameKeys(value, {
              contentType: "content-type",
            }),
          }),
        },
      ),
    ),
    errors: [
      sageMakerTrainingSessionRuntimeErrorConflictException,
      sageMakerTrainingSessionRuntimeErrorInternalServerException,
      sageMakerTrainingSessionRuntimeErrorResourceNotFoundException,
      sageMakerTrainingSessionRuntimeErrorThrottlingException,
      sageMakerTrainingSessionRuntimeErrorValidationException,
    ],
  }) as const;

const sampleTrainingSessionWithResponseStreamOperation = () =>
  ({
    name: "SampleTrainingSessionWithResponseStream",
    method: "POST",
    path: "/training-sessions/:trainingSessionName/sample-with-response-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SampleTrainingSessionWithResponseStreamInput.mapFields(
        FxStruct_pick(["trainingSessionName"]),
      ),
      headers: Schemas_SampleTrainingSessionWithResponseStreamInput.mapFields(
        FxStruct_pick(["modelPackageArn", "contentType", "accept"]),
      ).pipe(
        FxSchema_encodeKeys({
          modelPackageArn: "X-Amzn-SageMaker-Model-Package",
          contentType: "Content-Type",
          accept: "Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_SampleTrainingSessionWithResponseStreamInput,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas_SampleTrainingSessionWithResponseStreamInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "text/event-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_SampleTrainingSessionWithResponseStreamOutput.mapFields(
          FxStruct_pick(["contentType"]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      sageMakerTrainingSessionRuntimeErrorConflictException,
      sageMakerTrainingSessionRuntimeErrorInternalServerException,
      sageMakerTrainingSessionRuntimeErrorResourceNotFoundException,
      sageMakerTrainingSessionRuntimeErrorThrottlingException,
      sageMakerTrainingSessionRuntimeErrorValidationException,
    ],
  }) as const;

/** Submits an asynchronous sampling operation to generate text or compute log-probabilities from the model associated with the specified training session. The session must be in Running or Blocked state. Use GetSamplingOperationResult to poll for the result. */
export const makeExecuteSamplingOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerTrainingSessionRuntimeService)(
      executeSamplingOperationOperation(),
    ),
  );

/** Submits an asynchronous training operation to the specified training session. The service executes operations in sequence number order. The session must be in Running or Blocked state. Use GetTrainingOperationResult to poll for the result. Supported operation types: forward, forwardBackward, optimizerStep, saveWeights, saveState, and loadState. */
export const makeExecuteTrainingOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerTrainingSessionRuntimeService)(
      executeTrainingOperationOperation(),
    ),
  );

/** Retrieves the current status and result of a previously submitted sampling operation. Poll this operation until the status reaches a terminal state (Completed or Failed). */
export const makeGetSamplingOperationResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerTrainingSessionRuntimeService)(
      getSamplingOperationResultOperation(),
    ),
  );

/** Retrieves the current status and result of a previously submitted training operation. Poll this operation until the status reaches a terminal state (Completed, Failed, or Skipped). */
export const makeGetTrainingOperationResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerTrainingSessionRuntimeService)(
      getTrainingOperationResultOperation(),
    ),
  );

/** Sends an inference request to the model associated with the specified training session and returns the response synchronously. The service passes the request and response bodies to and from the model without modification. */
export const makeSampleTrainingSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerTrainingSessionRuntimeService)(
      sampleTrainingSessionOperation(),
    ),
  );

/** Streams inference responses from the model associated with the specified training session. Use this operation for real-time token-by-token generation. The service passes the request body to the model without modification. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeSampleTrainingSessionWithResponseStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(sageMakerTrainingSessionRuntimeService)(
        sampleTrainingSessionWithResponseStreamOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { body: response.body }),
      ),
    ),
  );

/** The makeSageMakerTrainingSessionRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerTrainingSessionRuntimeClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      sageMakerTrainingSessionRuntimeService,
    );
    const bindStreamingOperation = aws.bindStreamingOperation(
      sageMakerTrainingSessionRuntimeService,
    );
    return {
      /** Submits an asynchronous sampling operation to generate text or compute log-probabilities from the model associated with the specified training session. The session must be in Running or Blocked state. Use GetSamplingOperationResult to poll for the result. */
      executeSamplingOperation: bindOperation(
        executeSamplingOperationOperation(),
      ),
      /** Submits an asynchronous training operation to the specified training session. The service executes operations in sequence number order. The session must be in Running or Blocked state. Use GetTrainingOperationResult to poll for the result. Supported operation types: forward, forwardBackward, optimizerStep, saveWeights, saveState, and loadState. */
      executeTrainingOperation: bindOperation(
        executeTrainingOperationOperation(),
      ),
      /** Retrieves the current status and result of a previously submitted sampling operation. Poll this operation until the status reaches a terminal state (Completed or Failed). */
      getSamplingOperationResult: bindOperation(
        getSamplingOperationResultOperation(),
      ),
      /** Retrieves the current status and result of a previously submitted training operation. Poll this operation until the status reaches a terminal state (Completed, Failed, or Skipped). */
      getTrainingOperationResult: bindOperation(
        getTrainingOperationResultOperation(),
      ),
      /** Sends an inference request to the model associated with the specified training session and returns the response synchronously. The service passes the request and response bodies to and from the model without modification. */
      sampleTrainingSession: bindOperation(sampleTrainingSessionOperation()),
      /** Streams inference responses from the model associated with the specified training session. Use this operation for real-time token-by-token generation. The service passes the request body to the model without modification. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      sampleTrainingSessionWithResponseStream: FxFunction_flow(
        bindStreamingOperation(
          sampleTrainingSessionWithResponseStreamOperation(),
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { body: response.body }),
        ),
      ),
    };
  });
