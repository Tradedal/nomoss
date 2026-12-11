import { awsHttpOperationClient as AwsClient } from "@nomoss/aws/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as FxEffect from "effect/Effect";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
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

const ssoErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const ssoErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const ssoErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const ssoErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas.UnauthorizedException,
};

const getRoleCredentialsOperation = () =>
  ({
    name: "GetRoleCredentials",
    unsigned: true,
    method: "GET",
    path: "/federation/credentials",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetRoleCredentialsRequest.mapFields(
        FxStruct.pick(["accountId", "roleName"]),
      ).pipe(
        FxSchema.encodeKeys({
          accountId: "account_id",
          roleName: "role_name",
        }),
      ),
      headers: Schemas.GetRoleCredentialsRequest.mapFields(
        FxStruct.pick(["accessToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          accessToken: "x-amz-sso_bearer_token",
        }),
      ),
    },
    input: Schemas.GetRoleCredentialsRequest,
    output: Schemas.GetRoleCredentialsResponseContent,
    errors: [
      ssoErrorInvalidRequestException,
      ssoErrorResourceNotFoundException,
      ssoErrorTooManyRequestsException,
      ssoErrorUnauthorizedException,
    ],
  }) as const;

/** Returns the STS short-term credentials for a given role name that is assigned to the user. */
export const makeGetRoleCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoService)(getRoleCredentialsOperation()),
  );

/** The makeSSOClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssoService);
  return {
    /** Returns the STS short-term credentials for a given role name that is assigned to the user. */
    getRoleCredentials: bindOperation(getRoleCredentialsOperation()),
  };
});
