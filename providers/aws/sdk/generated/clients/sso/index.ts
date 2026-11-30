// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import {
  awsHttpEndpoint,
  optionalRestJsonMember,
} from "@nomoss/aws/http-operation";
import type {
  AwsRestJsonOperation,
  AwsServiceDefinition,
} from "@nomoss/aws/model";
import { Effect, Schema } from "effect";
import { HttpApi, HttpApiGroup } from "effect/http-api";

export const RoleCredentials = Schema.StructWithRest(
  Schema.Struct({
    accessKeyId: optionalRestJsonMember(Schema.String),
    secretAccessKey: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
    sessionToken: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
    expiration: optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RoleCredentials" });

export type RoleCredentials = typeof RoleCredentials.Type;

export const GetRoleCredentialsRequest = Schema.StructWithRest(
  Schema.Struct({
    roleName: Schema.String,
    accountId: Schema.String,
    accessToken: Schema.String.annotate({ format: "password" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRoleCredentialsRequest = typeof GetRoleCredentialsRequest.Type;

export const GetRoleCredentialsResponseContent = Schema.StructWithRest(
  Schema.Struct({ roleCredentials: optionalRestJsonMember(RoleCredentials) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRoleCredentialsResponseContent =
  typeof GetRoleCredentialsResponseContent.Type;

export const InvalidRequestException = Schema.StructWithRest(
  Schema.Struct({ message: optionalRestJsonMember(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = Schema.StructWithRest(
  Schema.Struct({ message: optionalRestJsonMember(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = Schema.StructWithRest(
  Schema.Struct({ message: optionalRestJsonMember(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const UnauthorizedException = Schema.StructWithRest(
  Schema.Struct({ message: optionalRestJsonMember(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const ssoErrors = {
  InvalidRequestException: {
    name: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  UnauthorizedException: {
    name: "UnauthorizedException",
    fault: "client",
    httpStatus: 401,
    retryable: null,
    schema: UnauthorizedException,
  },
};

export const getRoleCredentialsErrors = [
  ssoErrors.InvalidRequestException,
  ssoErrors.ResourceNotFoundException,
  ssoErrors.TooManyRequestsException,
  ssoErrors.UnauthorizedException,
];

export const getRoleCredentialsOperation: AwsRestJsonOperation & {
  readonly input: typeof GetRoleCredentialsRequest;
  readonly output: typeof GetRoleCredentialsResponseContent;
} = {
  name: "GetRoleCredentials",
  unsigned: true,
  method: "GET",
  path: "/federation/credentials",
  headers: {},
  rest: {
    bindings: {
      accountId: {
        location: "QUERY",
        name: "account_id",
      },
      roleName: {
        location: "QUERY",
        name: "role_name",
      },
      accessToken: {
        location: "HEADER",
        name: "x-amz-sso_bearer_token",
      },
    },
    status: 200,
    body: false,
  },
  idempotencyTokens: [],
  pagination: {},
  input: GetRoleCredentialsRequest,
  output: GetRoleCredentialsResponseContent,
  errors: getRoleCredentialsErrors,
};

export const getRoleCredentialsEndpoint = awsHttpEndpoint(
  "GetRoleCredentials",
  getRoleCredentialsOperation,
);

export const ssoOperations = {
  GetRoleCredentials: getRoleCredentialsOperation,
};

export const ssoApi = HttpApi.make("SSO").add(
  HttpApiGroup.make("sso").add(getRoleCredentialsEndpoint),
);

export const ssoService: AwsServiceDefinition = {
  service: "com.amazonaws.sso#SWBPortalService",
  version: "2019-06-10",
  protocol: "restJson1",
  signingName: "awsssoportal",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://portal.sso.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://portal.sso.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://portal.sso.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://portal.sso.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://portal.sso.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://portal.sso.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://portal.sso-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://portal.sso.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://portal.sso-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://portal.sso-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://portal.sso-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://portal.sso-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://portal.sso-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://portal.sso.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://portal.sso.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://portal.sso.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://portal.sso.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://portal.sso.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://portal.sso.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://portal.sso-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://portal.sso-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://portal.sso-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://portal.sso-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://portal.sso-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://portal.sso-fips.{region}.api.amazonwebservices.eu",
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

/** The makeSSOClient Effect gives callers access to SSO with the region and credentials configured in their AWS runtime. */
export const makeSSOClient = Effect.gen(function* () {
  const aws = yield* AwsClient;

  const bindOperation = aws.bindOperation(ssoService);

  return {
    /** Returns the STS short-term credentials for a given role name that is assigned to the user. */
    getRoleCredentials: bindOperation(getRoleCredentialsOperation),
  };
});
