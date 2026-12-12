// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const ExecuteSamplingOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      operationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
  );

export type ExecuteSamplingOperationResponseContent =
  typeof ExecuteSamplingOperationResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = ConflictException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const ExecuteTrainingOperationResponseContent =
  ExecuteSamplingOperationResponseContent;

export type ExecuteTrainingOperationResponseContent =
  typeof ExecuteTrainingOperationResponseContent.Type;

export const GetSamplingOperationResultInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainingSessionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      operationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type GetSamplingOperationResultInput =
  typeof GetSamplingOperationResultInput.Type;

export const GetTrainingOperationResultInput = GetSamplingOperationResultInput;

export type GetTrainingOperationResultInput =
  typeof GetTrainingOperationResultInput.Type;

export const SampleTrainingSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trainingSessionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accept: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    modelPackageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    body: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type SampleTrainingSessionInput = typeof SampleTrainingSessionInput.Type;

export const SampleTrainingSessionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    }),
);

export type SampleTrainingSessionOutput =
  typeof SampleTrainingSessionOutput.Type;

export const SampleTrainingSessionWithResponseStreamInput =
  SampleTrainingSessionInput;

export type SampleTrainingSessionWithResponseStreamInput =
  typeof SampleTrainingSessionWithResponseStreamInput.Type;

export const SampleTrainingSessionWithResponseStreamOutput =
  SampleTrainingSessionOutput;

export type SampleTrainingSessionWithResponseStreamOutput =
  typeof SampleTrainingSessionWithResponseStreamOutput.Type;

export const RequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequestStatus" }),
);

export type RequestStatus = typeof RequestStatus.Type;

export const TrainingTokenUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trainingTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TrainingTokenUsage" }),
);

export type TrainingTokenUsage = typeof TrainingTokenUsage.Type;

export const LoadWeightsForSamplingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      modelPackageArn: Schema_String,
    }).annotate({ identifier: "LoadWeightsForSamplingConfig" }),
);

export type LoadWeightsForSamplingConfig =
  typeof LoadWeightsForSamplingConfig.Type;

export const SaveWeightsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mergeWeights: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
  }).annotate({ identifier: "SaveWeightsConfig" }),
);

export type SaveWeightsConfig = typeof SaveWeightsConfig.Type;

export const SaveStateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
  }).annotate({ identifier: "SaveStateConfig" }),
);

export type SaveStateConfig = typeof SaveStateConfig.Type;

export const LoadStateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelPackageArn: Schema_String,
    loadOptimizer: Schema_Boolean,
  }).annotate({ identifier: "LoadStateConfig" }),
);

export type LoadStateConfig = typeof LoadStateConfig.Type;

export const ComputeLogprobsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logprobs: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ComputeLogprobsResult" }),
);

export type ComputeLogprobsResult = typeof ComputeLogprobsResult.Type;

export const LoadWeightsForSamplingResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "LoadWeightsForSamplingResult" }),
);

export type LoadWeightsForSamplingResult =
  typeof LoadWeightsForSamplingResult.Type;

export const SaveWeightsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelPackageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SaveWeightsResult" }),
);

export type SaveWeightsResult = typeof SaveWeightsResult.Type;

export const SaveStateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelPackageArn: Schema_String,
  }).annotate({ identifier: "SaveStateResult" }),
);

export type SaveStateResult = typeof SaveStateResult.Type;

export const LoadStateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "LoadStateResult" }),
);

export type LoadStateResult = typeof LoadStateResult.Type;

export const SamplingParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxTokens: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(512).annotate({
        expected: "a value greater than or equal to 512",
      }),
      Schema_isLessThanOrEqualTo(131072).annotate({
        expected: "a value less than or equal to 131072",
      }),
    ),
    temperature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topK: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: -1 }).check(Schema_isFinite()),
      ),
    ),
    topP: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    seed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stop: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SamplingParams" }),
);

export type SamplingParams = typeof SamplingParams.Type;

export const LossFnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LossFnName" }),
);

export type LossFnName = typeof LossFnName.Type;

export const AdamParamsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    learningRate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(0.01).annotate({
        expected: "a value less than or equal to 0.01",
      }),
    ),
    beta1: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0.9 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(0.999999).annotate({
            expected: "a value less than or equal to 0.999999",
          }),
        ),
      ),
    ),
    beta2: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0.95 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(0.999999).annotate({
            expected: "a value less than or equal to 0.999999",
          }),
        ),
      ),
    ),
    eps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 1e-8 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1e-16).annotate({
            expected: "a value greater than or equal to 1e-16",
          }),
          Schema_isLessThanOrEqualTo(0.01).annotate({
            expected: "a value less than or equal to 0.01",
          }),
        ),
      ),
    ),
    weightDecay: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    gradClipNorm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    loraPlusLrRatio: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AdamParamsConfig" }),
);

export type AdamParamsConfig = typeof AdamParamsConfig.Type;

export const TokenLogprob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenId: Schema_Number.check(Schema_isFinite()),
    logprob: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TokenLogprob" }),
);

export type TokenLogprob = typeof TokenLogprob.Type;

export const MetricsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MetricsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetricsMap = typeof MetricsMap.Type;

export const StopReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StopReason" }),
);

export type StopReason = typeof StopReason.Type;

export const SampleTokenUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefill: Schema_Number.check(Schema_isFinite()),
    decode: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SampleTokenUsage" }),
);

export type SampleTokenUsage = typeof SampleTokenUsage.Type;

export const TensorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_Json.annotate({ expected: "JSON value" }),
    dtype: Schema_String,
    shape: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "TensorData" }),
);

export type TensorData = typeof TensorData.Type;

export const EncodedTextChunkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncodedTextChunkType" }),
);

export type EncodedTextChunkType = typeof EncodedTextChunkType.Type;

export const OptimizerStepConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adamParamsConfig: AdamParamsConfig,
  }).annotate({ identifier: "OptimizerStepConfig" }),
);

export type OptimizerStepConfig = typeof OptimizerStepConfig.Type;

export const OptimizerStepResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metrics: Schema_optionalKey(optionalRestJsonMember(MetricsMap)),
  }).annotate({ identifier: "OptimizerStepResult" }),
);

export type OptimizerStepResult = typeof OptimizerStepResult.Type;

export const SampledSequence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stopReason: StopReason,
    tokens: Schema_Array(Schema_Number.check(Schema_isFinite())),
    logprobs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    tokenUsage: Schema_optionalKey(optionalRestJsonMember(SampleTokenUsage)),
  }).annotate({ identifier: "SampledSequence" }),
);

export type SampledSequence = typeof SampledSequence.Type;

export const TensorDataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TensorData).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TensorDataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TensorDataMap = typeof TensorDataMap.Type;

export const EncodedTextChunk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokens: Schema_Array(Schema_Number.check(Schema_isFinite())),
    type: EncodedTextChunkType,
  }).annotate({ identifier: "EncodedTextChunk" }),
);

export type EncodedTextChunk = typeof EncodedTextChunk.Type;

export const SampleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sequences: Schema_Array(SampledSequence),
    promptLogprobs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    topkPromptLogprobs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_Array(TokenLogprob))),
    ),
  }).annotate({ identifier: "SampleResponse", format: "password" }),
);

export type SampleResponse = typeof SampleResponse.Type;

export const ForwardResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lossFnOutputType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lossFnOutputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TensorDataMap)),
    ),
    metrics: Schema_optionalKey(optionalRestJsonMember(MetricsMap)),
    tokenUsage: Schema_optionalKey(optionalRestJsonMember(TrainingTokenUsage)),
  }).annotate({ identifier: "ForwardResult" }),
);

export type ForwardResult = typeof ForwardResult.Type;

export const ForwardBackwardResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lossFnOutputType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lossFnOutputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TensorDataMap)),
    ),
    metrics: Schema_optionalKey(optionalRestJsonMember(MetricsMap)),
    tokenUsage: Schema_optionalKey(optionalRestJsonMember(TrainingTokenUsage)),
  }).annotate({ identifier: "ForwardBackwardResult" }),
);

export type ForwardBackwardResult = typeof ForwardBackwardResult.Type;

export const ModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chunks: Schema_Array(EncodedTextChunk),
  }).annotate({ identifier: "ModelInput", format: "password" }),
);

export type ModelInput = typeof ModelInput.Type;

export const SampleOperationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sample: SampleResponse,
      }).annotate({ title: "sample" }),
      Schema_Struct({
        computeLogprobs: ComputeLogprobsResult,
      }).annotate({ title: "computeLogprobs" }),
      Schema_Struct({
        loadWeightsForSampling: LoadWeightsForSamplingResult,
      }).annotate({ title: "loadWeightsForSampling" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SampleOperationResult" }),
);

export type SampleOperationResult = typeof SampleOperationResult.Type;

export const OperationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        forward: ForwardResult,
      }).annotate({ title: "forward" }),
      Schema_Struct({
        forwardBackward: ForwardBackwardResult,
      }).annotate({ title: "forwardBackward" }),
      Schema_Struct({
        optimizerStep: OptimizerStepResult,
      }).annotate({ title: "optimizerStep" }),
      Schema_Struct({
        saveWeights: SaveWeightsResult,
      }).annotate({ title: "saveWeights" }),
      Schema_Struct({
        saveState: SaveStateResult,
      }).annotate({ title: "saveState" }),
      Schema_Struct({
        loadState: LoadStateResult,
      }).annotate({ title: "loadState" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OperationResult" }),
);

export type OperationResult = typeof OperationResult.Type;

export const SampleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prompt: ModelInput,
    numSamples: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    samplingParams: SamplingParams,
    includePromptLogprobs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    topkPromptLogprobs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    modelPackageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SampleConfig" }),
);

export type SampleConfig = typeof SampleConfig.Type;

export const ComputeLogprobsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prompt: ModelInput,
    modelPackageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ComputeLogprobsConfig" }),
);

export type ComputeLogprobsConfig = typeof ComputeLogprobsConfig.Type;

export const Datum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelInput: ModelInput,
    lossFnInputs: Schema_optionalKey(optionalRestJsonMember(TensorDataMap)),
  }).annotate({ identifier: "Datum", format: "password" }),
);

export type Datum = typeof Datum.Type;

export const GetSamplingOperationResultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: RequestStatus,
      operationResult: Schema_optionalKey(
        optionalRestJsonMember(SampleOperationResult),
      ),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSamplingOperationResultResponseContent =
  typeof GetSamplingOperationResultResponseContent.Type;

export const GetTrainingOperationResultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: RequestStatus,
      operationResult: Schema_optionalKey(
        optionalRestJsonMember(OperationResult),
      ),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tokenUsage: Schema_optionalKey(
        optionalRestJsonMember(TrainingTokenUsage),
      ),
    }),
  );

export type GetTrainingOperationResultResponseContent =
  typeof GetTrainingOperationResultResponseContent.Type;

export const SampleOperationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sample: SampleConfig,
      }).annotate({ title: "sample" }),
      Schema_Struct({
        computeLogprobs: ComputeLogprobsConfig,
      }).annotate({ title: "computeLogprobs" }),
      Schema_Struct({
        loadWeightsForSampling: LoadWeightsForSamplingConfig,
      }).annotate({ title: "loadWeightsForSampling" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SampleOperationConfig" }),
);

export type SampleOperationConfig = typeof SampleOperationConfig.Type;

export const ForwardConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lossFnName: LossFnName,
    datumList: Schema_Array(Datum),
    lossFnConfig: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ForwardConfig" }),
);

export type ForwardConfig = typeof ForwardConfig.Type;

export const ForwardBackwardConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lossFnName: LossFnName,
    datumList: Schema_Array(Datum),
    lossFnConfig: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ForwardBackwardConfig" }),
);

export type ForwardBackwardConfig = typeof ForwardBackwardConfig.Type;

export const ExecuteSamplingOperationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainingSessionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      operationConfig: SampleOperationConfig,
    }),
);

export type ExecuteSamplingOperationInput =
  typeof ExecuteSamplingOperationInput.Type;

export const OperationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        forward: ForwardConfig,
      }).annotate({ title: "forward" }),
      Schema_Struct({
        forwardBackward: ForwardBackwardConfig,
      }).annotate({ title: "forwardBackward" }),
      Schema_Struct({
        optimizerStep: OptimizerStepConfig,
      }).annotate({ title: "optimizerStep" }),
      Schema_Struct({
        saveWeights: SaveWeightsConfig,
      }).annotate({ title: "saveWeights" }),
      Schema_Struct({
        saveState: SaveStateConfig,
      }).annotate({ title: "saveState" }),
      Schema_Struct({
        loadState: LoadStateConfig,
      }).annotate({ title: "loadState" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OperationConfig" }),
);

export type OperationConfig = typeof OperationConfig.Type;

export const ExecuteTrainingOperationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainingSessionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      sequenceNumber: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      operationConfig: OperationConfig,
    }),
);

export type ExecuteTrainingOperationInput =
  typeof ExecuteTrainingOperationInput.Type;
