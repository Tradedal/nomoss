// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import * as Schema from "effect/Schema";

export type ThrottleReason =
  | "ConcurrentInvocationLimitExceeded"
  | "FunctionInvocationRateLimitExceeded"
  | "ReservedFunctionConcurrentInvocationLimitExceeded"
  | "ReservedFunctionInvocationRateLimitExceeded"
  | "CallerRateLimitExceeded"
  | "ConcurrentSnapshotCreateLimitExceeded"
  | string;

export const ThrottleReason = Schema.Union([
  Schema.Literal("ConcurrentInvocationLimitExceeded"),
  Schema.Literal("FunctionInvocationRateLimitExceeded"),
  Schema.Literal("ReservedFunctionConcurrentInvocationLimitExceeded"),
  Schema.Literal("ReservedFunctionInvocationRateLimitExceeded"),
  Schema.Literal("CallerRateLimitExceeded"),
  Schema.Literal("ConcurrentSnapshotCreateLimitExceeded"),
  Schema.String,
]).annotate({ identifier: "ThrottleReason" });

export type GetPolicyRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
} & { readonly [x: string]: Schema.Json };

export const GetPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
        }),
      ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
            }),
          ),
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

export type GetPolicyResponseContent = {
  readonly Policy?: string;
  readonly RevisionId?: string;
} & { readonly [x: string]: Schema.Json };

export const GetPolicyResponseContent = Schema.StructWithRest(
  Schema.Struct({
    Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidParameterValueException = {
  readonly Type?: string;
  readonly message?: string;
} & { readonly [x: string]: Schema.Json };

export const InvalidParameterValueException = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ResourceNotFoundException = {
  readonly Type?: string;
  readonly Message?: string;
} & { readonly [x: string]: Schema.Json };

export const ResourceNotFoundException = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ServiceException = {
  readonly Type?: string;
  readonly Message?: string;
} & { readonly [x: string]: Schema.Json };

export const ServiceException = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TooManyRequestsException = {
  readonly retryAfterSeconds?: string;
  readonly Type?: string;
  readonly message?: string;
  readonly Reason?: ThrottleReason;
} & { readonly [x: string]: Schema.Json };

export const TooManyRequestsException = Schema.StructWithRest(
  Schema.Struct({
    retryAfterSeconds: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Reason: Schema.optionalKey(optionalRestJsonMember(ThrottleReason)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export const lambdaService: AwsServiceDefinition = {
  service: "com.amazonaws.lambda#AWSGirApiService",
  version: "2015-03-31",
  protocol: "restJson1",
  signingName: "lambda",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.eu",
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

const lambdaErrors = {
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServiceException: {
    name: "ServiceException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
};

const getPolicyOperation = {
  name: "GetPolicy",
  method: "GET",
  path: "/2015-03-31/functions/:FunctionName/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetPolicyRequest.schema.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: GetPolicyRequest.schema.mapFields(Fx.Struct.pick(["Qualifier"])),
  },
  input: GetPolicyRequest,
  output: GetPolicyResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

/** The makeLambdaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(lambdaService);
  return {
    /** Returns the resource-based IAM policy for a function, version, or alias. */
    getPolicy: bindOperation(getPolicyOperation),
  };
});
