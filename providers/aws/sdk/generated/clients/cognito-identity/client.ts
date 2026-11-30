import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  ConcurrentModificationException,
  CreateIdentityPoolInput,
  DeleteIdentitiesInput,
  DeleteIdentitiesResponse,
  DeleteIdentityPoolInput,
  DescribeIdentityInput,
  DescribeIdentityPoolInput,
  DeveloperUserAlreadyRegisteredException,
  ExternalServiceException,
  GetCredentialsForIdentityInput,
  GetCredentialsForIdentityResponse,
  GetIdentityPoolRolesInput,
  GetIdentityPoolRolesResponse,
  GetIdInput,
  GetIdResponse,
  GetOpenIdTokenForDeveloperIdentityInput,
  GetOpenIdTokenForDeveloperIdentityResponse,
  GetOpenIdTokenInput,
  GetOpenIdTokenResponse,
  GetPrincipalTagAttributeMapInput,
  GetPrincipalTagAttributeMapResponse,
  IdentityDescription1,
  IdentityPool,
  InternalErrorException,
  InvalidIdentityPoolConfigurationException,
  InvalidParameterException,
  LimitExceededException,
  ListIdentitiesInput,
  ListIdentitiesResponse,
  ListIdentityPoolsInput,
  ListIdentityPoolsResponse,
  ListTagsForResourceInput,
  ListTagsForResourceResponse,
  LookupDeveloperIdentityInput,
  LookupDeveloperIdentityResponse,
  MergeDeveloperIdentitiesInput,
  MergeDeveloperIdentitiesResponse,
  NotAuthorizedException,
  ResourceConflictException,
  ResourceNotFoundException,
  SetIdentityPoolRolesInput,
  SetPrincipalTagAttributeMapInput,
  SetPrincipalTagAttributeMapResponse,
  TagResourceInput,
  TooManyRequestsException,
  UnlinkDeveloperIdentityInput,
  UnlinkIdentityInput,
  UntagResourceInput,
} from "./schemas.js";

export const cognitoIdentityService: AwsServiceDefinition = {
  service: "com.amazonaws.cognitoidentity#AWSCognitoIdentityService",
  version: "2014-06-30",
  protocol: "awsJson1_1",
  signingName: "cognito-identity",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-identity.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-identity-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://cognito-identity.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cognito-identity.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: [
          "af-south-1",
          "ap-east-1",
          "ap-east-2",
          "ap-northeast-1",
          "ap-northeast-2",
          "ap-northeast-3",
          "ap-south-1",
          "ap-south-2",
          "ap-southeast-1",
          "ap-southeast-2",
          "ap-southeast-3",
          "ap-southeast-4",
          "ap-southeast-5",
          "ap-southeast-6",
          "ap-southeast-7",
          "ca-central-1",
          "ca-west-1",
          "eu-central-1",
          "eu-central-2",
          "eu-north-1",
          "eu-south-1",
          "eu-south-2",
          "eu-west-1",
          "eu-west-2",
          "eu-west-3",
          "il-central-1",
          "me-central-1",
          "me-south-1",
          "mx-central-1",
          "sa-east-1",
          "aws-global",
          "aws-us-gov",
        ],
        url: "https://cognito-identity-fips.{region}.api.aws",
      },
      {
        locations: ["us-east-1", "us-east-2", "us-west-1", "us-west-2"],
        url: "https://cognito-identity-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity-fips.{region}.api.amazonwebservices.eu",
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

const cognitoIdentityErrors = {
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  NotAuthorizedException: {
    name: "NotAuthorizedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: NotAuthorizedException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflictException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  InternalErrorException: {
    name: "InternalErrorException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalErrorException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ExternalServiceException: {
    name: "ExternalServiceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExternalServiceException,
  },
  InvalidIdentityPoolConfigurationException: {
    name: "InvalidIdentityPoolConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIdentityPoolConfigurationException,
  },
  DeveloperUserAlreadyRegisteredException: {
    name: "DeveloperUserAlreadyRegisteredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeveloperUserAlreadyRegisteredException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentModificationException,
  },
};

const createIdentityPoolOperation = {
  name: "CreateIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.CreateIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateIdentityPoolInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateIdentityPoolInput,
  output: IdentityPool,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.LimitExceededException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const deleteIdentitiesOperation = {
  name: "DeleteIdentities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DeleteIdentities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIdentitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIdentitiesInput,
  output: DeleteIdentitiesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const deleteIdentityPoolOperation = {
  name: "DeleteIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DeleteIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIdentityPoolInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIdentityPoolInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const describeIdentityOperation = {
  name: "DescribeIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DescribeIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIdentityInput,
  output: IdentityDescription1,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const describeIdentityPoolOperation = {
  name: "DescribeIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DescribeIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIdentityPoolInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIdentityPoolInput,
  output: IdentityPool,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getCredentialsForIdentityOperation = {
  name: "GetCredentialsForIdentity",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetCredentialsForIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetCredentialsForIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetCredentialsForIdentityInput,
  output: GetCredentialsForIdentityResponse,
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidIdentityPoolConfigurationException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getIdOperation = {
  name: "GetId",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetId",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetIdInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetIdInput,
  output: GetIdResponse,
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.LimitExceededException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getIdentityPoolRolesOperation = {
  name: "GetIdentityPoolRoles",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetIdentityPoolRoles",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetIdentityPoolRolesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetIdentityPoolRolesInput,
  output: GetIdentityPoolRolesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getOpenIdTokenOperation = {
  name: "GetOpenIdToken",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetOpenIdToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOpenIdTokenInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOpenIdTokenInput,
  output: GetOpenIdTokenResponse,
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getOpenIdTokenForDeveloperIdentityOperation = {
  name: "GetOpenIdTokenForDeveloperIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOpenIdTokenForDeveloperIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOpenIdTokenForDeveloperIdentityInput,
  output: GetOpenIdTokenForDeveloperIdentityResponse,
  errors: [
    cognitoIdentityErrors.DeveloperUserAlreadyRegisteredException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getPrincipalTagAttributeMapOperation = {
  name: "GetPrincipalTagAttributeMap",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetPrincipalTagAttributeMap",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPrincipalTagAttributeMapInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPrincipalTagAttributeMapInput,
  output: GetPrincipalTagAttributeMapResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const listIdentitiesOperation = {
  name: "ListIdentities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.ListIdentities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListIdentitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIdentitiesInput,
  output: ListIdentitiesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const listIdentityPoolsOperation = {
  name: "ListIdentityPools",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.ListIdentityPools",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "IdentityPools",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListIdentityPoolsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIdentityPoolsInput,
  output: ListIdentityPoolsResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const lookupDeveloperIdentityOperation = {
  name: "LookupDeveloperIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.LookupDeveloperIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: LookupDeveloperIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: LookupDeveloperIdentityInput,
  output: LookupDeveloperIdentityResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const mergeDeveloperIdentitiesOperation = {
  name: "MergeDeveloperIdentities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.MergeDeveloperIdentities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: MergeDeveloperIdentitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: MergeDeveloperIdentitiesInput,
  output: MergeDeveloperIdentitiesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const setIdentityPoolRolesOperation = {
  name: "SetIdentityPoolRoles",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.SetIdentityPoolRoles",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetIdentityPoolRolesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetIdentityPoolRolesInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.ConcurrentModificationException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const setPrincipalTagAttributeMapOperation = {
  name: "SetPrincipalTagAttributeMap",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.SetPrincipalTagAttributeMap",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetPrincipalTagAttributeMapInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetPrincipalTagAttributeMapInput,
  output: SetPrincipalTagAttributeMapResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const unlinkDeveloperIdentityOperation = {
  name: "UnlinkDeveloperIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UnlinkDeveloperIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UnlinkDeveloperIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UnlinkDeveloperIdentityInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const unlinkIdentityOperation = {
  name: "UnlinkIdentity",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UnlinkIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UnlinkIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UnlinkIdentityInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const updateIdentityPoolOperation = {
  name: "UpdateIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UpdateIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: IdentityPool.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: IdentityPool,
  output: IdentityPool,
  errors: [
    cognitoIdentityErrors.ConcurrentModificationException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.LimitExceededException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

/** The makeCognitoIdentityClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCognitoIdentityClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cognitoIdentityService);
  const bindOperationPages = aws.bindOperationPages(cognitoIdentityService);
  return {
    /** Creates a new identity pool. The identity pool is a store of user identity information that is specific to your Amazon Web Services account. The keys for SupportedLoginProviders are as follows: */
    createIdentityPool: bindOperation(createIdentityPoolOperation),
    /** Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete. */
    deleteIdentities: bindOperation(deleteIdentitiesOperation),
    /** Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool. Success means AWS accepted the request. */
    deleteIdentityPool: bindOperation(deleteIdentityPoolOperation),
    /** Returns metadata related to the given identity, including when the identity was created and any associated linked logins. */
    describeIdentity: bindOperation(describeIdentityOperation),
    /** Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users. */
    describeIdentityPool: bindOperation(describeIdentityPoolOperation),
    /** Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to Security Token Service with the appropriate role for the token. */
    getCredentialsForIdentity: bindOperation(
      getCredentialsForIdentityOperation,
    ),
    /** Generates (or retrieves) IdentityID. Supplying multiple logins will create an implicit linked account. */
    getId: bindOperation(getIdOperation),
    /** Gets the roles for an identity pool. */
    getIdentityPoolRoles: bindOperation(getIdentityPoolRolesOperation),
    /** Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by GetId. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link. */
    getOpenIdToken: bindOperation(getOpenIdTokenOperation),
    /** Registers (or retrieves) a Cognito IdentityId and an OpenID Connect token for a user authenticated by your backend authentication process. Supplying multiple logins will create an implicit linked account. You can only specify one developer provider as part of the Logins map, which is linked to the identity pool. The developer provider is the "domain" by which Cognito will refer to your users. */
    getOpenIdTokenForDeveloperIdentity: bindOperation(
      getOpenIdTokenForDeveloperIdentityOperation,
    ),
    /** Use GetPrincipalTagAttributeMap to list all mappings between PrincipalTags and user attributes. */
    getPrincipalTagAttributeMap: bindOperation(
      getPrincipalTagAttributeMapOperation,
    ),
    /** Lists the identities in an identity pool. */
    listIdentities: bindOperation(listIdentitiesOperation),
    /** Lists all of the Cognito identity pools registered for your account. This call returns one page. Use listIdentityPoolsPages to read subsequent pages. */
    listIdentityPools: bindOperation(listIdentityPoolsOperation),
    /** Lists the tags that are assigned to an Amazon Cognito identity pool. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise, a ResourceConflictException is thrown. */
    lookupDeveloperIdentity: bindOperation(lookupDeveloperIdentityOperation),
    /** Merges two users having different IdentityIds, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (SourceUserIdentifier) with the IdentityId of the DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown. */
    mergeDeveloperIdentities: bindOperation(mergeDeveloperIdentitiesOperation),
    /** Sets the roles for an identity pool. These roles are used when making calls to GetCredentialsForIdentity action. Success means AWS accepted the request. */
    setIdentityPoolRoles: bindOperation(setIdentityPoolRolesOperation),
    /** You can use this operation to use default (username and clientID) attribute or custom attribute mappings. */
    setPrincipalTagAttributeMap: bindOperation(
      setPrincipalTagAttributeMapOperation,
    ),
    /** Assigns a set of tags to the specified Amazon Cognito identity pool. A tag is a label that you can use to categorize and manage identity pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible. Success means AWS accepted the request. */
    unlinkDeveloperIdentity: bindOperation(unlinkDeveloperIdentityOperation),
    /** Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible. Success means AWS accepted the request. */
    unlinkIdentity: bindOperation(unlinkIdentityOperation),
    /** Removes the specified tags from the specified Amazon Cognito identity pool. You can use this action up to 5 times per second, per account Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the configuration of an identity pool. */
    updateIdentityPool: bindOperation(updateIdentityPoolOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentityPoolsPages: bindOperationPages(listIdentityPoolsOperation),
  };
});
