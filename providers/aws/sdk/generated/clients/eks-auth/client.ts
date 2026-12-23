import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssumeRoleForPodIdentityRequest,
  AssumeRoleForPodIdentityResponseContent,
  ExpiredTokenException,
  InternalServerException,
  InvalidParameterException,
  InvalidRequestException,
  InvalidTokenException,
  ResourceNotFoundException,
  ServiceUnavailableException,
  ThrottlingException,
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
  schema: AccessDeniedException,
};

const eksAuthErrorExpiredTokenException = {
  name: "ExpiredTokenException",
  retryable: null,
  schema: ExpiredTokenException,
};

const eksAuthErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const eksAuthErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const eksAuthErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const eksAuthErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: null,
  schema: InvalidTokenException,
};

const eksAuthErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const eksAuthErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const eksAuthErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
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
      params: AssumeRoleForPodIdentityRequest.mapFields(pick(["clusterName"])),
      payload: AssumeRoleForPodIdentityRequest.mapFields(
        pick(["instanceId", "zone", "eksNodeName", "token"]),
      ),
    },
    input: AssumeRoleForPodIdentityRequest,
    output: AssumeRoleForPodIdentityResponseContent,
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
  map(AwsClient, (aws) =>
    aws.bindOperation(eksAuthService)(assumeRoleForPodIdentityOperation()),
  );

/** The makeEKSAuthClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEKSAuthClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(eksAuthService);
  return {
    /** The Amazon EKS Auth API and the AssumeRoleForPodIdentity action are only used by the EKS Pod Identity Agent. */
    assumeRoleForPodIdentity: bindOperation(
      assumeRoleForPodIdentityOperation(),
    ),
  };
});
