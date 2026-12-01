import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import * as Schemas from "./schemas.js";

export const stsService: AwsServiceDefinition = {
  service: "com.amazonaws.sts#AWSSecurityTokenServiceV20110615",
  version: "2011-06-15",
  protocol: "awsQuery",
  signingName: "sts",
  routes: {
    standard: [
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
          "us-east-1",
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-us-gov",
        ],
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

const stsErrors = {
  ExpiredTokenException: {
    name: "ExpiredTokenException",
    code: "ExpiredTokenException",
    retryable: null,
    schema: Schemas.ExpiredTokenException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    code: "MalformedPolicyDocument",
    retryable: null,
    schema: Schemas.MalformedPolicyDocumentException,
  },
  PackedPolicyTooLargeException: {
    name: "PackedPolicyTooLargeException",
    code: "PackedPolicyTooLarge",
    retryable: null,
    schema: Schemas.PackedPolicyTooLargeException,
  },
  RegionDisabledException: {
    name: "RegionDisabledException",
    code: "RegionDisabledException",
    retryable: null,
    schema: Schemas.RegionDisabledException,
  },
  IDPCommunicationErrorException: {
    name: "IDPCommunicationErrorException",
    code: "IDPCommunicationError",
    retryable: null,
    schema: Schemas.IDPCommunicationErrorException,
  },
  IDPRejectedClaimException: {
    name: "IDPRejectedClaimException",
    code: "IDPRejectedClaim",
    retryable: null,
    schema: Schemas.IDPRejectedClaimException,
  },
  InvalidIdentityTokenException: {
    name: "InvalidIdentityTokenException",
    code: "InvalidIdentityToken",
    retryable: null,
    schema: Schemas.InvalidIdentityTokenException,
  },
};

/** The makeSTSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSTSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(stsService);
  const queryOperation = aws.queryCodec.operation(stsService.version);
  const assumeRoleOperation = queryOperation({
    name: "AssumeRole",
    input: Schemas.AssumeRoleRequest,
    output: Schemas.AssumeRoleResponse,
    errors: [
      stsErrors.ExpiredTokenException,
      stsErrors.MalformedPolicyDocumentException,
      stsErrors.PackedPolicyTooLargeException,
      stsErrors.RegionDisabledException,
    ],
  } as const);
  const assumeRoleWithWebIdentityOperation = queryOperation({
    name: "AssumeRoleWithWebIdentity",
    unsigned: true,
    input: Schemas.AssumeRoleWithWebIdentityRequest,
    output: Schemas.AssumeRoleWithWebIdentityResponse,
    errors: [
      stsErrors.ExpiredTokenException,
      stsErrors.IDPCommunicationErrorException,
      stsErrors.IDPRejectedClaimException,
      stsErrors.InvalidIdentityTokenException,
      stsErrors.MalformedPolicyDocumentException,
      stsErrors.PackedPolicyTooLargeException,
      stsErrors.RegionDisabledException,
    ],
  } as const);
  const getCallerIdentityOperation = queryOperation({
    name: "GetCallerIdentity",
    input: Schemas.GetCallerIdentityRequest,
    output: Schemas.GetCallerIdentityResponse,
    errors: [],
  } as const);
  return {
    /** Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
    assumeRole: bindOperation(assumeRoleOperation),
    /** Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. */
    assumeRoleWithWebIdentity: bindOperation(
      assumeRoleWithWebIdentityOperation,
    ),
    /** Returns details about the IAM user or role whose credentials are used to call the operation. */
    getCallerIdentity: bindOperation(getCallerIdentityOperation),
  };
});
