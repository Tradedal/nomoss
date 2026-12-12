import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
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

const listAccountRolesOperation = () =>
  ({
    name: "ListAccountRoles",
    unsigned: true,
    method: "GET",
    path: "/assignment/roles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListAccountRolesRequest.mapFields(
        FxStruct.pick(["accountId", "nextToken", "maxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          accountId: "account_id",
          nextToken: "next_token",
          maxResults: "max_result",
        }),
      ),
      headers: Schemas.ListAccountRolesRequest.mapFields(
        FxStruct.pick(["accessToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          accessToken: "x-amz-sso_bearer_token",
        }),
      ),
    },
    input: Schemas.ListAccountRolesRequest,
    output: Schemas.ListAccountRolesResponseContent,
    errors: [
      ssoErrorInvalidRequestException,
      ssoErrorResourceNotFoundException,
      ssoErrorTooManyRequestsException,
      ssoErrorUnauthorizedException,
    ],
  }) as const;

const listAccountsOperation = () =>
  ({
    name: "ListAccounts",
    unsigned: true,
    method: "GET",
    path: "/assignment/accounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListAccountsRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          nextToken: "next_token",
          maxResults: "max_result",
        }),
      ),
      headers: Schemas.ListAccountsRequest.mapFields(
        FxStruct.pick(["accessToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          accessToken: "x-amz-sso_bearer_token",
        }),
      ),
    },
    input: Schemas.ListAccountsRequest,
    output: Schemas.ListAccountsResponseContent,
    errors: [
      ssoErrorInvalidRequestException,
      ssoErrorResourceNotFoundException,
      ssoErrorTooManyRequestsException,
      ssoErrorUnauthorizedException,
    ],
  }) as const;

const logoutOperation = () =>
  ({
    name: "Logout",
    unsigned: true,
    method: "POST",
    path: "/logout",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas.LogoutRequest.mapFields(
        FxStruct.pick(["accessToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          accessToken: "x-amz-sso_bearer_token",
        }),
      ),
    },
    input: Schemas.LogoutRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      ssoErrorInvalidRequestException,
      ssoErrorTooManyRequestsException,
      ssoErrorUnauthorizedException,
    ],
  }) as const;

/** Returns the STS short-term credentials for a given role name that is assigned to the user. */
export const makeGetRoleCredentials = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoService)(getRoleCredentialsOperation()),
  );

/** Lists all roles that are assigned to the user for a given AWS account. This call returns one page. Use listAccountRolesPages to read subsequent pages. */
export const makeListAccountRoles = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoService)(listAccountRolesOperation()),
  );

/** Lists all AWS accounts assigned to the user. These AWS accounts are assigned by the administrator of the account. For more information, see Assign User Access in the IAM Identity Center User Guide. This operation returns a paginated response. This call returns one page. Use listAccountsPages to read subsequent pages. */
export const makeListAccounts = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoService)(listAccountsOperation()),
  );

/** Removes the locally stored SSO tokens from the client-side cache and sends an API call to the IAM Identity Center service to invalidate the corresponding server-side IAM Identity Center sign in session. Success means AWS accepted the request. */
export const makeLogout = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoService)(logoutOperation()),
  );

/** The makeSSOClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssoService);
  const bindOperationPages = aws.bindOperationPages(ssoService);
  const listAccountRolesOperationDefinition = listAccountRolesOperation();
  const listAccountsOperationDefinition = listAccountsOperation();
  return {
    /** Returns the STS short-term credentials for a given role name that is assigned to the user. */
    getRoleCredentials: bindOperation(getRoleCredentialsOperation()),
    /** Lists all roles that are assigned to the user for a given AWS account. This call returns one page. Use listAccountRolesPages to read subsequent pages. */
    listAccountRoles: bindOperation(listAccountRolesOperationDefinition),
    /** Lists all AWS accounts assigned to the user. These AWS accounts are assigned by the administrator of the account. For more information, see Assign User Access in the IAM Identity Center User Guide. This operation returns a paginated response. This call returns one page. Use listAccountsPages to read subsequent pages. */
    listAccounts: bindOperation(listAccountsOperationDefinition),
    /** Removes the locally stored SSO tokens from the client-side cache and sends an API call to the IAM Identity Center service to invalidate the corresponding server-side IAM Identity Center sign in session. Success means AWS accepted the request. */
    logout: bindOperation(logoutOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountRolesPages: bindOperationPages(
      listAccountRolesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountsPages: bindOperationPages(listAccountsOperationDefinition),
  };
});
