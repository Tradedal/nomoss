import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import * as Schemas from "./schemas.js";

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
    retryable: null,
    schema: Schemas.InvalidRequestException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    retryable: null,
    schema: Schemas.TooManyRequestsException,
  },
  UnauthorizedException: {
    name: "UnauthorizedException",
    retryable: null,
    schema: Schemas.UnauthorizedException,
  },
};

const getRoleCredentialsOperation = {
  name: "GetRoleCredentials",
  unsigned: true,
  method: "GET",
  path: "/federation/credentials",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.GetRoleCredentialsRequest.mapFields(
      Fx.Struct.pick(["accountId", "roleName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        accountId: "account_id",
        roleName: "role_name",
      }),
    ),
    headers: Schemas.GetRoleCredentialsRequest.mapFields(
      Fx.Struct.pick(["accessToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        accessToken: "x-amz-sso_bearer_token",
      }),
    ),
  },
  input: Schemas.GetRoleCredentialsRequest,
  output: Schemas.GetRoleCredentialsResponseContent,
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
