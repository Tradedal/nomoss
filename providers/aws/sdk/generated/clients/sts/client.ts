import type { AwsServiceDefinition } from "@nomoss/aws/model";
import {
  awsQueryOperationClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as Schemas from "./schemas.js";

export const stsService: AwsServiceDefinition = {
  service: "com.amazonaws.sts#AWSSecurityTokenServiceV20110615",
  version: "2011-06-15",
  protocol: "awsQuery",
  signingName: "sts",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-global"],
        url: "https://sts.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://sts-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sts.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sts-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "https://sts.amazonaws.com/doc/2011-06-15/",
};

const stsErrorExpiredTokenException = {
  name: "ExpiredTokenException",
  code: "ExpiredTokenException",
  retryable: null,
  schema: Schemas.ExpiredTokenException,
};

const stsErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  code: "MalformedPolicyDocument",
  retryable: null,
  schema: Schemas.MalformedPolicyDocumentException,
};

const stsErrorPackedPolicyTooLargeException = {
  name: "PackedPolicyTooLargeException",
  code: "PackedPolicyTooLarge",
  retryable: null,
  schema: Schemas.PackedPolicyTooLargeException,
};

const stsErrorRegionDisabledException = {
  name: "RegionDisabledException",
  code: "RegionDisabledException",
  retryable: null,
  schema: Schemas.RegionDisabledException,
};

const stsErrorIDPCommunicationErrorException = {
  name: "IDPCommunicationErrorException",
  code: "IDPCommunicationError",
  retryable: null,
  schema: Schemas.IDPCommunicationErrorException,
};

const stsErrorIDPRejectedClaimException = {
  name: "IDPRejectedClaimException",
  code: "IDPRejectedClaim",
  retryable: null,
  schema: Schemas.IDPRejectedClaimException,
};

const stsErrorInvalidIdentityTokenException = {
  name: "InvalidIdentityTokenException",
  code: "InvalidIdentityToken",
  retryable: null,
  schema: Schemas.InvalidIdentityTokenException,
};

const assumeRoleOperation = () =>
  queryOperation({
    name: "AssumeRole",
    input: Schemas.AssumeRoleRequest,
    output: Schemas.AssumeRoleResponse,
    errors: [
      stsErrorExpiredTokenException,
      stsErrorMalformedPolicyDocumentException,
      stsErrorPackedPolicyTooLargeException,
      stsErrorRegionDisabledException,
    ],
  } as const);

const assumeRoleWithWebIdentityOperation = () =>
  queryOperation({
    name: "AssumeRoleWithWebIdentity",
    unsigned: true,
    input: Schemas.AssumeRoleWithWebIdentityRequest,
    output: Schemas.AssumeRoleWithWebIdentityResponse,
    errors: [
      stsErrorExpiredTokenException,
      stsErrorIDPCommunicationErrorException,
      stsErrorIDPRejectedClaimException,
      stsErrorInvalidIdentityTokenException,
      stsErrorMalformedPolicyDocumentException,
      stsErrorPackedPolicyTooLargeException,
      stsErrorRegionDisabledException,
    ],
  } as const);

const getCallerIdentityOperation = () =>
  queryOperation({
    name: "GetCallerIdentity",
    input: Schemas.GetCallerIdentityRequest,
    output: Schemas.GetCallerIdentityResponse,
    errors: [],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(stsService.version);

/** Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
export const makeAssumeRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(assumeRoleOperation()),
  );

/** Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. */
export const makeAssumeRoleWithWebIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(assumeRoleWithWebIdentityOperation()),
  );

/** Returns details about the IAM user or role whose credentials are used to call the operation. */
export const makeGetCallerIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getCallerIdentityOperation()),
  );

/** The makeSTSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSTSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(stsService);
  return {
    /** Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
    assumeRole: bindOperation(assumeRoleOperation()),
    /** Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. */
    assumeRoleWithWebIdentity: bindOperation(
      assumeRoleWithWebIdentityOperation(),
    ),
    /** Returns details about the IAM user or role whose credentials are used to call the operation. */
    getCallerIdentity: bindOperation(getCallerIdentityOperation()),
  };
});
