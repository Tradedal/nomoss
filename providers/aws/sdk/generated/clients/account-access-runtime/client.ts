import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  GetRoleCredentialsRequest,
  GetRoleCredentialsResponseContent,
  InternalServerException,
  ListRolesRequest,
  ListRolesResponseContent,
  ThrottlingException,
  UnauthorizedException,
  ValidationException,
} from "./schemas.js";

export const accountAccessRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.accountaccessruntime#AWSAccountAccessRuntime",
  version: "2018-05-10",
  protocol: "restJson1",
  authScheme: "httpBearerAuth",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://account-access-runtime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://account-access-runtime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://account-access-runtime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account-access-runtime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account-access-runtime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-access-runtime.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://account-access-runtime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://account-access-runtime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://account-access-runtime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account-access-runtime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account-access-runtime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-access-runtime-fips.{region}.api.amazonwebservices.eu",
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

const accountAccessRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const accountAccessRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const accountAccessRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const accountAccessRuntimeErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const accountAccessRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const getRoleCredentialsOperation = () =>
  ({
    name: "GetRoleCredentials",
    method: "GET",
    path: "/access/credentials",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetRoleCredentialsRequest.mapFields(
        pick([
          "accessType",
          "roleArn",
          "sessionName",
          "tenantId",
          "sessionDuration",
        ]),
      ),
    },
    input: GetRoleCredentialsRequest,
    output: GetRoleCredentialsResponseContent,
    errors: [
      accountAccessRuntimeErrorAccessDeniedException,
      accountAccessRuntimeErrorInternalServerException,
      accountAccessRuntimeErrorThrottlingException,
      accountAccessRuntimeErrorUnauthorizedException,
      accountAccessRuntimeErrorValidationException,
    ],
  }) as const;

const listRolesOperation = () =>
  ({
    name: "ListRoles",
    method: "GET",
    path: "/access",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListRolesRequest.mapFields(
        pick(["maxResults", "nextToken", "tenantId"]),
      ),
    },
    input: ListRolesRequest,
    output: ListRolesResponseContent,
    errors: [
      accountAccessRuntimeErrorInternalServerException,
      accountAccessRuntimeErrorThrottlingException,
      accountAccessRuntimeErrorUnauthorizedException,
      accountAccessRuntimeErrorValidationException,
    ],
  }) as const;

/** Returns temporary Amazon Web Services credentials for a role that you are entitled to assume within a tenant. You can use these credentials for programmatic access with the CLI or an Amazon Web Services SDK. If you aren't entitled to the role, the request fails with an AccessDeniedException error. */
export const makeGetRoleCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessRuntimeService)(
      getRoleCredentialsOperation(),
    ),
  );

/** Returns the roles that you are entitled to access within a tenant. The results are paginated. Use a returned role with GetRoleCredentials to obtain temporary credentials. This call returns one page. Use listRolesPages to read subsequent pages. */
export const makeListRoles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessRuntimeService)(listRolesOperation()),
  );

/** The makeAccountAccessRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAccountAccessRuntimeClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(accountAccessRuntimeService);
    const bindOperationPages = aws.bindOperationPages(
      accountAccessRuntimeService,
    );
    const listRolesOperationDefinition = listRolesOperation();
    return {
      /** Returns temporary Amazon Web Services credentials for a role that you are entitled to assume within a tenant. You can use these credentials for programmatic access with the CLI or an Amazon Web Services SDK. If you aren't entitled to the role, the request fails with an AccessDeniedException error. */
      getRoleCredentials: bindOperation(getRoleCredentialsOperation()),
      /** Returns the roles that you are entitled to access within a tenant. The results are paginated. Use a returned role with GetRoleCredentials to obtain temporary credentials. This call returns one page. Use listRolesPages to read subsequent pages. */
      listRoles: bindOperation(listRolesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRolesPages: bindOperationPages(listRolesOperationDefinition),
    };
  },
);
