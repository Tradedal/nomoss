import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import {
  GetRoleCredentialsRequest,
  GetRoleCredentialsResponseContent,
  InvalidRequestException,
  ResourceNotFoundException,
  TooManyRequestsException,
  UnauthorizedException,
} from "./schemas.js";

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

const ssoErrors = {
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

const getRoleCredentialsOperation = {
  name: "GetRoleCredentials",
  unsigned: true,
  method: "GET",
  path: "/federation/credentials",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: GetRoleCredentialsRequest.mapFields(
      Fx.Struct.pick(["accountId", "roleName"]),
    ).pipe(
      Schema.encodeKeys({
        accountId: "account_id",
        roleName: "role_name",
      }),
    ),
    headers: GetRoleCredentialsRequest.mapFields(
      Fx.Struct.pick(["accessToken"]),
    ).pipe(
      Schema.encodeKeys({
        accessToken: "x-amz-sso_bearer_token",
      }),
    ),
  },
  input: GetRoleCredentialsRequest,
  output: GetRoleCredentialsResponseContent,
  errors: [
    ssoErrors.InvalidRequestException,
    ssoErrors.ResourceNotFoundException,
    ssoErrors.TooManyRequestsException,
    ssoErrors.UnauthorizedException,
  ],
} as const;

/** The makeSSOClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssoService);
  return {
    /** Returns the STS short-term credentials for a given role name that is assigned to the user. */
    getRoleCredentials: bindOperation(getRoleCredentialsOperation),
  };
});
