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
  Empty as HttpApiSchema_Empty,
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
  AccessDeniedException as Schemas_AccessDeniedException,
  CompleteRolloutRequest as Schemas_CompleteRolloutRequest,
  ConflictException as Schemas_ConflictException,
  InternalServiceError as Schemas_InternalServiceError,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SampleRequest as Schemas_SampleRequest,
  SampleResponse as Schemas_SampleResponse,
  SampleWithResponseStreamRequest as Schemas_SampleWithResponseStreamRequest,
  SampleWithResponseStreamResponse as Schemas_SampleWithResponseStreamResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateRewardRequest as Schemas_UpdateRewardRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const sageMakerJobRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakerjobruntime#AgenticRFTRuntimeService",
  version: "2026-02-01",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://job-runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://job-runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://job-runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://job-runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://job-runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://job-runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://job-runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://job-runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://job-runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://job-runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://job-runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://job-runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerJobRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const sageMakerJobRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const sageMakerJobRuntimeErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: {},
  schema: Schemas_InternalServiceError,
};

const sageMakerJobRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const sageMakerJobRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const sageMakerJobRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const sageMakerJobRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const completeRolloutOperation = () =>
  ({
    name: "CompleteRollout",
    method: "POST",
    path: "/complete-rollout",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CompleteRolloutRequest.mapFields(
        FxStruct_pick(["JobArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          JobArn: "X-Amzn-SageMaker-Job-Arn",
        }),
      ),
      payload: Schemas_CompleteRolloutRequest.mapFields(
        FxStruct_pick(["Status", "ClientToken", "TrajectoryId"]),
      ),
    },
    input: Schemas_CompleteRolloutRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerJobRuntimeErrorAccessDeniedException,
      sageMakerJobRuntimeErrorConflictException,
      sageMakerJobRuntimeErrorInternalServiceError,
      sageMakerJobRuntimeErrorResourceNotFoundException,
      sageMakerJobRuntimeErrorServiceQuotaExceededException,
      sageMakerJobRuntimeErrorThrottlingException,
      sageMakerJobRuntimeErrorValidationException,
    ],
  }) as const;

const sampleOperation = () =>
  ({
    name: "Sample",
    method: "POST",
    path: "/sample",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_SampleRequest.mapFields(
        FxStruct_pick(["JobArn", "TrajectoryId"]),
      ).pipe(
        FxSchema_encodeKeys({
          JobArn: "X-Amzn-SageMaker-Job-Arn",
          TrajectoryId: "X-Amzn-SageMaker-Trajectory-Id",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_SampleRequest,
        (value) => value.Body,
        "application/octet-stream",
      ),
    },
    input: Schemas_SampleRequest,
    output: Schemas_SampleResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("Body", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_SampleResponse.fields.ContentType,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Body"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
            }),
          }),
        },
      ),
    ),
    errors: [
      sageMakerJobRuntimeErrorAccessDeniedException,
      sageMakerJobRuntimeErrorInternalServiceError,
      sageMakerJobRuntimeErrorResourceNotFoundException,
      sageMakerJobRuntimeErrorServiceQuotaExceededException,
      sageMakerJobRuntimeErrorThrottlingException,
      sageMakerJobRuntimeErrorValidationException,
    ],
  }) as const;

const sampleWithResponseStreamOperation = () =>
  ({
    name: "SampleWithResponseStream",
    method: "POST",
    path: "/sample-with-response-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_SampleWithResponseStreamRequest.mapFields(
        FxStruct_pick(["JobArn", "TrajectoryId"]),
      ).pipe(
        FxSchema_encodeKeys({
          JobArn: "X-Amzn-SageMaker-Job-Arn",
          TrajectoryId: "X-Amzn-SageMaker-Trajectory-Id",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_SampleWithResponseStreamRequest,
        (value) => value.Body,
        "application/octet-stream",
      ),
    },
    input: Schemas_SampleWithResponseStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_SampleWithResponseStreamResponse.mapFields(
          FxStruct_pick(["ContentType"]),
        ).pipe(
          FxSchema_encodeKeys({
            ContentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      sageMakerJobRuntimeErrorAccessDeniedException,
      sageMakerJobRuntimeErrorInternalServiceError,
      sageMakerJobRuntimeErrorResourceNotFoundException,
      sageMakerJobRuntimeErrorServiceQuotaExceededException,
      sageMakerJobRuntimeErrorThrottlingException,
      sageMakerJobRuntimeErrorValidationException,
    ],
  }) as const;

const updateRewardOperation = () =>
  ({
    name: "UpdateReward",
    method: "POST",
    path: "/update-reward",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateRewardRequest.mapFields(
        FxStruct_pick(["JobArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          JobArn: "X-Amzn-SageMaker-Job-Arn",
        }),
      ),
      payload: Schemas_UpdateRewardRequest.mapFields(
        FxStruct_pick(["Rewards", "ClientToken", "TrajectoryId"]),
      ),
    },
    input: Schemas_UpdateRewardRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerJobRuntimeErrorAccessDeniedException,
      sageMakerJobRuntimeErrorConflictException,
      sageMakerJobRuntimeErrorInternalServiceError,
      sageMakerJobRuntimeErrorResourceNotFoundException,
      sageMakerJobRuntimeErrorServiceQuotaExceededException,
      sageMakerJobRuntimeErrorThrottlingException,
      sageMakerJobRuntimeErrorValidationException,
    ],
  }) as const;

/** Marks a rollout as complete, indicating that no further turns will be appended to the trajectory. After calling this operation, the trajectory is sealed and eligible for reward submission via the UpdateReward operation. Success means AWS accepted the request. */
export const makeCompleteRollout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerJobRuntimeService)(completeRolloutOperation()),
  );

/** Sends an inference request to the model during a job execution. The request and response bodies are forwarded to and from the model without modification. Each turn (prompt and response) is captured for later use. */
export const makeSample = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerJobRuntimeService)(sampleOperation()),
  );

/** Sends a streaming inference request to the model during a job execution. Returns the response as a stream of payload chunks. Each turn is captured for later use. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeSampleWithResponseStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(sageMakerJobRuntimeService)(
        sampleWithResponseStreamOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { Body: response.body }),
      ),
    ),
  );

/** Updates the reward values for a trajectory and transitions it to reward-received status, signaling that it is eligible for processing. Call this operation after CompleteRollout to provide the computed reward scores. Success means AWS accepted the request. */
export const makeUpdateReward = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerJobRuntimeService)(updateRewardOperation()),
  );

/** The makeSageMakerJobRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerJobRuntimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sageMakerJobRuntimeService);
    const bindStreamingOperation = aws.bindStreamingOperation(
      sageMakerJobRuntimeService,
    );
    return {
      /** Marks a rollout as complete, indicating that no further turns will be appended to the trajectory. After calling this operation, the trajectory is sealed and eligible for reward submission via the UpdateReward operation. Success means AWS accepted the request. */
      completeRollout: bindOperation(completeRolloutOperation()),
      /** Sends an inference request to the model during a job execution. The request and response bodies are forwarded to and from the model without modification. Each turn (prompt and response) is captured for later use. */
      sample: bindOperation(sampleOperation()),
      /** Sends a streaming inference request to the model during a job execution. Returns the response as a stream of payload chunks. Each turn is captured for later use. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      sampleWithResponseStream: FxFunction_flow(
        bindStreamingOperation(sampleWithResponseStreamOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { Body: response.body }),
        ),
      ),
      /** Updates the reward values for a trajectory and transitions it to reward-received status, signaling that it is eligible for processing. Call this operation after CompleteRollout to provide the computed reward scores. Success means AWS accepted the request. */
      updateReward: bindOperation(updateRewardOperation()),
    };
  },
);
