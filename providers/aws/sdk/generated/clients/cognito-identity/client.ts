import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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
        locations: ["aws", "aws-us-gov"],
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

const cognitoIdentityErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const cognitoIdentityErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const cognitoIdentityErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas.NotAuthorizedException,
};

const cognitoIdentityErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: Schemas.ResourceConflictException,
};

const cognitoIdentityErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const cognitoIdentityErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: Schemas.InternalErrorException,
};

const cognitoIdentityErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const cognitoIdentityErrorExternalServiceException = {
  name: "ExternalServiceException",
  retryable: null,
  schema: Schemas.ExternalServiceException,
};

const cognitoIdentityErrorInvalidIdentityPoolConfigurationException = {
  name: "InvalidIdentityPoolConfigurationException",
  retryable: null,
  schema: Schemas.InvalidIdentityPoolConfigurationException,
};

const cognitoIdentityErrorDeveloperUserAlreadyRegisteredException = {
  name: "DeveloperUserAlreadyRegisteredException",
  retryable: null,
  schema: Schemas.DeveloperUserAlreadyRegisteredException,
};

const cognitoIdentityErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const createIdentityPoolOperation = () =>
  ({
    name: "CreateIdentityPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.CreateIdentityPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateIdentityPoolInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateIdentityPoolInput,
    output: Schemas.IdentityPool,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorLimitExceededException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const deleteIdentitiesOperation = () =>
  ({
    name: "DeleteIdentities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.DeleteIdentities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteIdentitiesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteIdentitiesInput,
    output: Schemas.DeleteIdentitiesResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const deleteIdentityPoolOperation = () =>
  ({
    name: "DeleteIdentityPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.DeleteIdentityPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteIdentityPoolInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteIdentityPoolInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const describeIdentityOperation = () =>
  ({
    name: "DescribeIdentity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.DescribeIdentity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeIdentityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeIdentityInput,
    output: Schemas.IdentityDescription1,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const describeIdentityPoolOperation = () =>
  ({
    name: "DescribeIdentityPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.DescribeIdentityPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeIdentityPoolInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeIdentityPoolInput,
    output: Schemas.IdentityPool,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const getCredentialsForIdentityOperation = () =>
  ({
    name: "GetCredentialsForIdentity",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.GetCredentialsForIdentity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetCredentialsForIdentityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetCredentialsForIdentityInput,
    output: Schemas.GetCredentialsForIdentityResponse,
    errors: [
      cognitoIdentityErrorExternalServiceException,
      cognitoIdentityErrorInvalidIdentityPoolConfigurationException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const getIdOperation = () =>
  ({
    name: "GetId",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.GetId",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetIdInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetIdInput,
    output: Schemas.GetIdResponse,
    errors: [
      cognitoIdentityErrorExternalServiceException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorLimitExceededException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const getIdentityPoolRolesOperation = () =>
  ({
    name: "GetIdentityPoolRoles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.GetIdentityPoolRoles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetIdentityPoolRolesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetIdentityPoolRolesInput,
    output: Schemas.GetIdentityPoolRolesResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const getOpenIdTokenOperation = () =>
  ({
    name: "GetOpenIdToken",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.GetOpenIdToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetOpenIdTokenInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOpenIdTokenInput,
    output: Schemas.GetOpenIdTokenResponse,
    errors: [
      cognitoIdentityErrorExternalServiceException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const getOpenIdTokenForDeveloperIdentityOperation = () =>
  ({
    name: "GetOpenIdTokenForDeveloperIdentity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetOpenIdTokenForDeveloperIdentityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOpenIdTokenForDeveloperIdentityInput,
    output: Schemas.GetOpenIdTokenForDeveloperIdentityResponse,
    errors: [
      cognitoIdentityErrorDeveloperUserAlreadyRegisteredException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const getPrincipalTagAttributeMapOperation = () =>
  ({
    name: "GetPrincipalTagAttributeMap",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.GetPrincipalTagAttributeMap",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetPrincipalTagAttributeMapInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPrincipalTagAttributeMapInput,
    output: Schemas.GetPrincipalTagAttributeMapResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const listIdentitiesOperation = () =>
  ({
    name: "ListIdentities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.ListIdentities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListIdentitiesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListIdentitiesInput,
    output: Schemas.ListIdentitiesResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const listIdentityPoolsOperation = () =>
  ({
    name: "ListIdentityPools",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.ListIdentityPools",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListIdentityPoolsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListIdentityPoolsInput,
    output: Schemas.ListIdentityPoolsResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const lookupDeveloperIdentityOperation = () =>
  ({
    name: "LookupDeveloperIdentity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.LookupDeveloperIdentity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.LookupDeveloperIdentityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.LookupDeveloperIdentityInput,
    output: Schemas.LookupDeveloperIdentityResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const mergeDeveloperIdentitiesOperation = () =>
  ({
    name: "MergeDeveloperIdentities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.MergeDeveloperIdentities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.MergeDeveloperIdentitiesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.MergeDeveloperIdentitiesInput,
    output: Schemas.MergeDeveloperIdentitiesResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const setIdentityPoolRolesOperation = () =>
  ({
    name: "SetIdentityPoolRoles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.SetIdentityPoolRoles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetIdentityPoolRolesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetIdentityPoolRolesInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityErrorConcurrentModificationException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const setPrincipalTagAttributeMapOperation = () =>
  ({
    name: "SetPrincipalTagAttributeMap",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.SetPrincipalTagAttributeMap",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetPrincipalTagAttributeMapInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetPrincipalTagAttributeMapInput,
    output: Schemas.SetPrincipalTagAttributeMapResponse,
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const unlinkDeveloperIdentityOperation = () =>
  ({
    name: "UnlinkDeveloperIdentity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.UnlinkDeveloperIdentity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UnlinkDeveloperIdentityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UnlinkDeveloperIdentityInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const unlinkIdentityOperation = () =>
  ({
    name: "UnlinkIdentity",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.UnlinkIdentity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UnlinkIdentityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UnlinkIdentityInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityErrorExternalServiceException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

const updateIdentityPoolOperation = () =>
  ({
    name: "UpdateIdentityPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityService.UpdateIdentityPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.IdentityPool.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.IdentityPool,
    output: Schemas.IdentityPool,
    errors: [
      cognitoIdentityErrorConcurrentModificationException,
      cognitoIdentityErrorInvalidParameterException,
      cognitoIdentityErrorLimitExceededException,
      cognitoIdentityErrorNotAuthorizedException,
      cognitoIdentityErrorResourceNotFoundException,
      cognitoIdentityErrorResourceConflictException,
      cognitoIdentityErrorTooManyRequestsException,
      cognitoIdentityErrorInternalErrorException,
    ],
  }) as const;

/** Creates a new identity pool. The identity pool is a store of user identity information that is specific to your Amazon Web Services account. The keys for SupportedLoginProviders are as follows: */
export const makeCreateIdentityPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(createIdentityPoolOperation()),
  );

/** Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete. */
export const makeDeleteIdentities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(deleteIdentitiesOperation()),
  );

/** Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool. Success means AWS accepted the request. */
export const makeDeleteIdentityPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(deleteIdentityPoolOperation()),
  );

/** Returns metadata related to the given identity, including when the identity was created and any associated linked logins. */
export const makeDescribeIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(describeIdentityOperation()),
  );

/** Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users. */
export const makeDescribeIdentityPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(describeIdentityPoolOperation()),
  );

/** Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to Security Token Service with the appropriate role for the token. */
export const makeGetCredentialsForIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      getCredentialsForIdentityOperation(),
    ),
  );

/** Generates (or retrieves) IdentityID. Supplying multiple logins will create an implicit linked account. */
export const makeGetId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(getIdOperation()),
  );

/** Gets the roles for an identity pool. */
export const makeGetIdentityPoolRoles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(getIdentityPoolRolesOperation()),
  );

/** Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by GetId. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link. */
export const makeGetOpenIdToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(getOpenIdTokenOperation()),
  );

/** Registers (or retrieves) a Cognito IdentityId and an OpenID Connect token for a user authenticated by your backend authentication process. Supplying multiple logins will create an implicit linked account. You can only specify one developer provider as part of the Logins map, which is linked to the identity pool. The developer provider is the "domain" by which Cognito will refer to your users. */
export const makeGetOpenIdTokenForDeveloperIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      getOpenIdTokenForDeveloperIdentityOperation(),
    ),
  );

/** Use GetPrincipalTagAttributeMap to list all mappings between PrincipalTags and user attributes. */
export const makeGetPrincipalTagAttributeMap = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      getPrincipalTagAttributeMapOperation(),
    ),
  );

/** Lists the identities in an identity pool. */
export const makeListIdentities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(listIdentitiesOperation()),
  );

/** Lists all of the Cognito identity pools registered for your account. This call returns one page. Use listIdentityPoolsPages to read subsequent pages. */
export const makeListIdentityPools = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(listIdentityPoolsOperation()),
  );

/** Lists the tags that are assigned to an Amazon Cognito identity pool. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(listTagsForResourceOperation()),
  );

/** Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise, a ResourceConflictException is thrown. */
export const makeLookupDeveloperIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      lookupDeveloperIdentityOperation(),
    ),
  );

/** Merges two users having different IdentityIds, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (SourceUserIdentifier) with the IdentityId of the DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown. */
export const makeMergeDeveloperIdentities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      mergeDeveloperIdentitiesOperation(),
    ),
  );

/** Sets the roles for an identity pool. These roles are used when making calls to GetCredentialsForIdentity action. Success means AWS accepted the request. */
export const makeSetIdentityPoolRoles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(setIdentityPoolRolesOperation()),
  );

/** You can use this operation to use default (username and clientID) attribute or custom attribute mappings. */
export const makeSetPrincipalTagAttributeMap = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      setPrincipalTagAttributeMapOperation(),
    ),
  );

/** Assigns a set of tags to the specified Amazon Cognito identity pool. A tag is a label that you can use to categorize and manage identity pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(tagResourceOperation()),
  );

/** Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible. Success means AWS accepted the request. */
export const makeUnlinkDeveloperIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(
      unlinkDeveloperIdentityOperation(),
    ),
  );

/** Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible. Success means AWS accepted the request. */
export const makeUnlinkIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(unlinkIdentityOperation()),
  );

/** Removes the specified tags from the specified Amazon Cognito identity pool. You can use this action up to 5 times per second, per account Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(untagResourceOperation()),
  );

/** Updates the configuration of an identity pool. */
export const makeUpdateIdentityPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityService)(updateIdentityPoolOperation()),
  );

/** The makeCognitoIdentityClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCognitoIdentityClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cognitoIdentityService);
    const bindOperationPages = aws.bindOperationPages(cognitoIdentityService);
    const listIdentityPoolsOperationDefinition = listIdentityPoolsOperation();
    return {
      /** Creates a new identity pool. The identity pool is a store of user identity information that is specific to your Amazon Web Services account. The keys for SupportedLoginProviders are as follows: */
      createIdentityPool: bindOperation(createIdentityPoolOperation()),
      /** Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete. */
      deleteIdentities: bindOperation(deleteIdentitiesOperation()),
      /** Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool. Success means AWS accepted the request. */
      deleteIdentityPool: bindOperation(deleteIdentityPoolOperation()),
      /** Returns metadata related to the given identity, including when the identity was created and any associated linked logins. */
      describeIdentity: bindOperation(describeIdentityOperation()),
      /** Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users. */
      describeIdentityPool: bindOperation(describeIdentityPoolOperation()),
      /** Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to Security Token Service with the appropriate role for the token. */
      getCredentialsForIdentity: bindOperation(
        getCredentialsForIdentityOperation(),
      ),
      /** Generates (or retrieves) IdentityID. Supplying multiple logins will create an implicit linked account. */
      getId: bindOperation(getIdOperation()),
      /** Gets the roles for an identity pool. */
      getIdentityPoolRoles: bindOperation(getIdentityPoolRolesOperation()),
      /** Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by GetId. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link. */
      getOpenIdToken: bindOperation(getOpenIdTokenOperation()),
      /** Registers (or retrieves) a Cognito IdentityId and an OpenID Connect token for a user authenticated by your backend authentication process. Supplying multiple logins will create an implicit linked account. You can only specify one developer provider as part of the Logins map, which is linked to the identity pool. The developer provider is the "domain" by which Cognito will refer to your users. */
      getOpenIdTokenForDeveloperIdentity: bindOperation(
        getOpenIdTokenForDeveloperIdentityOperation(),
      ),
      /** Use GetPrincipalTagAttributeMap to list all mappings between PrincipalTags and user attributes. */
      getPrincipalTagAttributeMap: bindOperation(
        getPrincipalTagAttributeMapOperation(),
      ),
      /** Lists the identities in an identity pool. */
      listIdentities: bindOperation(listIdentitiesOperation()),
      /** Lists all of the Cognito identity pools registered for your account. This call returns one page. Use listIdentityPoolsPages to read subsequent pages. */
      listIdentityPools: bindOperation(listIdentityPoolsOperationDefinition),
      /** Lists the tags that are assigned to an Amazon Cognito identity pool. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise, a ResourceConflictException is thrown. */
      lookupDeveloperIdentity: bindOperation(
        lookupDeveloperIdentityOperation(),
      ),
      /** Merges two users having different IdentityIds, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (SourceUserIdentifier) with the IdentityId of the DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown. */
      mergeDeveloperIdentities: bindOperation(
        mergeDeveloperIdentitiesOperation(),
      ),
      /** Sets the roles for an identity pool. These roles are used when making calls to GetCredentialsForIdentity action. Success means AWS accepted the request. */
      setIdentityPoolRoles: bindOperation(setIdentityPoolRolesOperation()),
      /** You can use this operation to use default (username and clientID) attribute or custom attribute mappings. */
      setPrincipalTagAttributeMap: bindOperation(
        setPrincipalTagAttributeMapOperation(),
      ),
      /** Assigns a set of tags to the specified Amazon Cognito identity pool. A tag is a label that you can use to categorize and manage identity pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible. Success means AWS accepted the request. */
      unlinkDeveloperIdentity: bindOperation(
        unlinkDeveloperIdentityOperation(),
      ),
      /** Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible. Success means AWS accepted the request. */
      unlinkIdentity: bindOperation(unlinkIdentityOperation()),
      /** Removes the specified tags from the specified Amazon Cognito identity pool. You can use this action up to 5 times per second, per account Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of an identity pool. */
      updateIdentityPool: bindOperation(updateIdentityPoolOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdentityPoolsPages: bindOperationPages(
        listIdentityPoolsOperationDefinition,
      ),
    };
  },
);
