// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type {
  AwsJsonRpcOperation,
  AwsServiceDefinition,
} from "@nomoss/aws-sdk-core/model";
import { Effect, Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";

export const KmsKeyState = Schema.Literals([
  "DISABLED",
  "PENDING_DELETION",
  "PENDING_IMPORT",
  "UNAVAILABLE",
  "CREATING",
]).annotate({ identifier: "KmsKeyState" });

export type KmsKeyState = typeof KmsKeyState.Type;

export const ValidationExceptionReason = Schema.Literals([
  "API_DOES_NOT_SUPPORT_LABELED_ARNS",
  "MISSING_REQUIRED_PARAMETER",
  "CANNOT_UPDATE_COMPLETED_MAP_RUN",
  "INVALID_ROUTING_CONFIGURATION",
]).annotate({ identifier: "ValidationExceptionReason" });

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const StartExecutionInput = Schema.StructWithRest(
  Schema.Struct({
    stateMachineArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      ),
    ),
    input: Schema.optionalKey(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(262144).annotate({
            expected: "a string with at most 262144 code points",
          }),
        ),
    ),
    traceHeader: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^\\p{ASCII}*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^\\p{ASCII}*$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type StartExecutionInput = typeof StartExecutionInput.Type;

export const StartExecutionOutput = Schema.StructWithRest(
  Schema.Struct({
    executionArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    startDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type StartExecutionOutput = typeof StartExecutionOutput.Type;

export const ExecutionAlreadyExists = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ExecutionAlreadyExists = typeof ExecutionAlreadyExists.Type;

export const ExecutionLimitExceeded = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ExecutionLimitExceeded = typeof ExecutionLimitExceeded.Type;

export const InvalidArn = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidArn = typeof InvalidArn.Type;

export const InvalidExecutionInput = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidExecutionInput = typeof InvalidExecutionInput.Type;

export const InvalidName = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidName = typeof InvalidName.Type;

export const KmsAccessDeniedException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type KmsAccessDeniedException = typeof KmsAccessDeniedException.Type;

export const KmsInvalidStateException = Schema.StructWithRest(
  Schema.Struct({
    kmsKeyState: Schema.optionalKey(KmsKeyState),
    message: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type KmsInvalidStateException = typeof KmsInvalidStateException.Type;

export const KmsThrottlingException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type KmsThrottlingException = typeof KmsThrottlingException.Type;

export const StateMachineDeleting = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type StateMachineDeleting = typeof StateMachineDeleting.Type;

export const StateMachineDoesNotExist = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type StateMachineDoesNotExist = typeof StateMachineDoesNotExist.Type;

export const ValidationException = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    reason: Schema.optionalKey(ValidationExceptionReason),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ValidationException = typeof ValidationException.Type;

export const stepFunctionsErrors = {
  ExecutionAlreadyExists: {
    name: "ExecutionAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionAlreadyExists,
  },
  ExecutionLimitExceeded: {
    name: "ExecutionLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionLimitExceeded,
  },
  InvalidArn: {
    name: "InvalidArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArn,
  },
  InvalidExecutionInput: {
    name: "InvalidExecutionInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExecutionInput,
  },
  InvalidName: {
    name: "InvalidName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidName,
  },
  KmsAccessDeniedException: {
    name: "KmsAccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsAccessDeniedException,
  },
  KmsInvalidStateException: {
    name: "KmsInvalidStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsInvalidStateException,
  },
  KmsThrottlingException: {
    name: "KmsThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsThrottlingException,
  },
  StateMachineDeleting: {
    name: "StateMachineDeleting",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineDeleting,
  },
  StateMachineDoesNotExist: {
    name: "StateMachineDoesNotExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineDoesNotExist,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
};

export const startExecutionErrors = [
  stepFunctionsErrors.ExecutionAlreadyExists,
  stepFunctionsErrors.ExecutionLimitExceeded,
  stepFunctionsErrors.InvalidArn,
  stepFunctionsErrors.InvalidExecutionInput,
  stepFunctionsErrors.InvalidName,
  stepFunctionsErrors.KmsAccessDeniedException,
  stepFunctionsErrors.KmsInvalidStateException,
  stepFunctionsErrors.KmsThrottlingException,
  stepFunctionsErrors.StateMachineDeleting,
  stepFunctionsErrors.StateMachineDoesNotExist,
  stepFunctionsErrors.ValidationException,
];

export const startExecutionOperation = {
  name: "StartExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.StartExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartExecutionInput,
  output: StartExecutionOutput,
  errors: startExecutionErrors,
} satisfies AwsJsonRpcOperation & {
  readonly input: typeof StartExecutionInput;
  readonly output: typeof StartExecutionOutput;
};

export const startExecutionEndpoint = HttpApiEndpoint.make("POST")(
  "StartExecution",
  "/",
  {
    payload: startExecutionOperation.requestFields.payload,
    success: StartExecutionOutput,
  },
);

export const stepFunctionsOperations = {
  StartExecution: startExecutionOperation,
};

export const stepFunctionsApi = HttpApi.make("StepFunctions").add(
  HttpApiGroup.make("stepfunctions").add(startExecutionEndpoint),
);

export const stepFunctionsService: AwsServiceDefinition = {
  service: "com.amazonaws.sfn#AWSStepFunctions",
  version: "2016-11-23",
  protocol: "awsJson1_0",
  signingName: "states",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://states.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "us-gov-east-1", "aws-us-gov-global"],
        url: "https://states-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://states.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://states-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://states.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://states-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://states.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://states-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states-fips.{region}.api.amazonwebservices.eu",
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

/** The makeStepFunctionsClient Effect gives callers access to StepFunctions with the region and credentials configured in their AWS runtime. */
export const makeStepFunctionsClient = Effect.gen(function* () {
  const aws = yield* AwsClient;

  const bindOperation = aws.bindOperation(stepFunctionsService);

  return {
    /** Starts a state machine execution. */
    startExecution: bindOperation(startExecutionOperation),
  };
});
