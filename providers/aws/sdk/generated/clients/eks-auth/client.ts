import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssumeRoleForPodIdentityRequest as Schemas_AssumeRoleForPodIdentityRequest,
  AssumeRoleForPodIdentityResponseContent as Schemas_AssumeRoleForPodIdentityResponseContent,
  ExpiredTokenException as Schemas_ExpiredTokenException,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvalidTokenException as Schemas_InvalidTokenException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const eksAuthService: AwsServiceDefinition = {
  service: "com.amazonaws.eksauth#EKSAuthFrontend",
  version: "2023-11-26",
  protocol: "restJson1",
  signingName: "eks-auth",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks-auth.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks-auth.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks-auth.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks-auth.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks-auth.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks-auth.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks-auth-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks-auth-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks-auth-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks-auth-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks-auth-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks-auth-fips.{region}.api.amazonwebservices.eu",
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

const eksAuthErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const eksAuthErrorExpiredTokenException = {
  name: "ExpiredTokenException",
  retryable: null,
  schema: Schemas_ExpiredTokenException,
};

const eksAuthErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const eksAuthErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const eksAuthErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const eksAuthErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: null,
  schema: Schemas_InvalidTokenException,
};

const eksAuthErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const eksAuthErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const eksAuthErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const assumeRoleForPodIdentityOperation = () =>
  ({
    name: "AssumeRoleForPodIdentity",
    method: "POST",
    path: "/clusters/:clusterName/assume-role-for-pod-identity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssumeRoleForPodIdentityRequest.mapFields(
        FxStruct_pick(["clusterName"]),
      ),
      payload: Schemas_AssumeRoleForPodIdentityRequest.mapFields(
        FxStruct_pick(["instanceId", "zone", "eksNodeName", "token"]),
      ),
    },
    input: Schemas_AssumeRoleForPodIdentityRequest,
    output: Schemas_AssumeRoleForPodIdentityResponseContent,
    errors: [
      eksAuthErrorAccessDeniedException,
      eksAuthErrorExpiredTokenException,
      eksAuthErrorInternalServerException,
      eksAuthErrorInvalidParameterException,
      eksAuthErrorInvalidRequestException,
      eksAuthErrorInvalidTokenException,
      eksAuthErrorResourceNotFoundException,
      eksAuthErrorServiceUnavailableException,
      eksAuthErrorThrottlingException,
    ],
  }) as const;

/** The Amazon EKS Auth API and the AssumeRoleForPodIdentity action are only used by the EKS Pod Identity Agent. */
export const makeAssumeRoleForPodIdentity = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(eksAuthService)(assumeRoleForPodIdentityOperation()),
  );

/** The makeEKSAuthClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEKSAuthClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(eksAuthService);
    return {
      /** The Amazon EKS Auth API and the AssumeRoleForPodIdentity action are only used by the EKS Pod Identity Agent. */
      assumeRoleForPodIdentity: bindOperation(
        assumeRoleForPodIdentityOperation(),
      ),
    };
  },
);
