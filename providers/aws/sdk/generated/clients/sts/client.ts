import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryOperationClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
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

const stsErrorIDPCommunicationErrorException = {
  name: "IDPCommunicationErrorException",
  code: "IDPCommunicationError",
  retryable: null,
  schema: Schemas.IDPCommunicationErrorException,
};

const stsErrorInvalidAuthorizationMessageException = {
  name: "InvalidAuthorizationMessageException",
  code: "InvalidAuthorizationMessageException",
  retryable: null,
  schema: Schemas.InvalidAuthorizationMessageException,
};

const stsErrorExpiredTradeInTokenException = {
  name: "ExpiredTradeInTokenException",
  code: "ExpiredTradeInTokenException",
  retryable: null,
  schema: Schemas.ExpiredTradeInTokenException,
};

const stsErrorJWTPayloadSizeExceededException = {
  name: "JWTPayloadSizeExceededException",
  code: "JWTPayloadSizeExceededException",
  retryable: null,
  schema: Schemas.JWTPayloadSizeExceededException,
};

const stsErrorOutboundWebIdentityFederationDisabledException = {
  name: "OutboundWebIdentityFederationDisabledException",
  code: "OutboundWebIdentityFederationDisabledException",
  retryable: null,
  schema: Schemas.OutboundWebIdentityFederationDisabledException,
};

const stsErrorSessionDurationEscalationException = {
  name: "SessionDurationEscalationException",
  code: "SessionDurationEscalationException",
  retryable: null,
  schema: Schemas.SessionDurationEscalationException,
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

const assumeRoleWithSAMLOperation = () =>
  queryOperation({
    name: "AssumeRoleWithSAML",
    unsigned: true,
    input: Schemas.AssumeRoleWithSAMLRequest,
    output: Schemas.AssumeRoleWithSAMLResponse,
    errors: [
      stsErrorExpiredTokenException,
      stsErrorIDPRejectedClaimException,
      stsErrorInvalidIdentityTokenException,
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

const assumeRootOperation = () =>
  queryOperation({
    name: "AssumeRoot",
    input: Schemas.AssumeRootRequest,
    output: Schemas.AssumeRootResponse,
    errors: [stsErrorExpiredTokenException, stsErrorRegionDisabledException],
  } as const);

const decodeAuthorizationMessageOperation = () =>
  queryOperation({
    name: "DecodeAuthorizationMessage",
    input: Schemas.DecodeAuthorizationMessageRequest,
    output: Schemas.DecodeAuthorizationMessageResponse,
    errors: [stsErrorInvalidAuthorizationMessageException],
  } as const);

const getAccessKeyInfoOperation = () =>
  queryOperation({
    name: "GetAccessKeyInfo",
    input: Schemas.GetAccessKeyInfoRequest,
    output: Schemas.GetAccessKeyInfoResponse,
    errors: [],
  } as const);

const getCallerIdentityOperation = () =>
  queryOperation({
    name: "GetCallerIdentity",
    input: Schemas.GetCallerIdentityRequest,
    output: Schemas.GetCallerIdentityResponse,
    errors: [],
  } as const);

const getDelegatedAccessTokenOperation = () =>
  queryOperation({
    name: "GetDelegatedAccessToken",
    input: Schemas.GetDelegatedAccessTokenRequest,
    output: Schemas.GetDelegatedAccessTokenResponse,
    errors: [
      stsErrorExpiredTradeInTokenException,
      stsErrorPackedPolicyTooLargeException,
      stsErrorRegionDisabledException,
    ],
  } as const);

const getFederationTokenOperation = () =>
  queryOperation({
    name: "GetFederationToken",
    input: Schemas.GetFederationTokenRequest,
    output: Schemas.GetFederationTokenResponse,
    errors: [
      stsErrorMalformedPolicyDocumentException,
      stsErrorPackedPolicyTooLargeException,
      stsErrorRegionDisabledException,
    ],
  } as const);

const getSessionTokenOperation = () =>
  queryOperation({
    name: "GetSessionToken",
    input: Schemas.GetSessionTokenRequest,
    output: Schemas.GetSessionTokenResponse,
    errors: [stsErrorRegionDisabledException],
  } as const);

const getWebIdentityTokenOperation = () =>
  queryOperation({
    name: "GetWebIdentityToken",
    input: Schemas.GetWebIdentityTokenRequest,
    output: Schemas.GetWebIdentityTokenResponse,
    errors: [
      stsErrorJWTPayloadSizeExceededException,
      stsErrorOutboundWebIdentityFederationDisabledException,
      stsErrorSessionDurationEscalationException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(stsService.version);

/** Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
export const makeAssumeRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(assumeRoleOperation()),
  );

/** Returns a set of temporary security credentials for users who have been authenticated via a SAML authentication response. This operation provides a mechanism for tying an enterprise identity store or directory to role-based Amazon Web Services access without user-specific credentials or configuration. For a comparison of AssumeRoleWithSAML with the other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
export const makeAssumeRoleWithSAML = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(assumeRoleWithSAMLOperation()),
  );

/** Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. */
export const makeAssumeRoleWithWebIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(assumeRoleWithWebIdentityOperation()),
  );

/** Returns a set of short term credentials you can use to perform privileged tasks on a member account in your organization. You must use credentials from an Organizations management account or a delegated administrator account for IAM to call AssumeRoot. You cannot use root user credentials to make this call. */
export const makeAssumeRoot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(assumeRootOperation()),
  );

/** Decodes additional information about the authorization status of a request from an encoded message returned in response to an Amazon Web Services request. */
export const makeDecodeAuthorizationMessage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(decodeAuthorizationMessageOperation()),
  );

/** Returns the account identifier for the specified access key ID. */
export const makeGetAccessKeyInfo = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getAccessKeyInfoOperation()),
  );

/** Returns details about the IAM user or role whose credentials are used to call the operation. */
export const makeGetCallerIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getCallerIdentityOperation()),
  );

/** Exchanges a trade-in token for temporary Amazon Web Services credentials with the permissions associated with the assumed principal. This operation allows you to obtain credentials for a specific principal based on a trade-in token, enabling delegation of access to Amazon Web Services resources. */
export const makeGetDelegatedAccessToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getDelegatedAccessTokenOperation()),
  );

/** Returns a set of temporary security credentials (consisting of an access key ID, a secret access key, and a security token) for a user. A typical use is in a proxy application that gets temporary security credentials on behalf of distributed applications inside a corporate network. */
export const makeGetFederationToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getFederationTokenOperation()),
  );

/** Returns a set of temporary credentials for an Amazon Web Services account or IAM user. The credentials consist of an access key ID, a secret access key, and a security token. Typically, you use GetSessionToken if you want to use MFA to protect programmatic calls to specific Amazon Web Services API operations like Amazon EC2 StopInstances. */
export const makeGetSessionToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getSessionTokenOperation()),
  );

/** Returns a signed JSON Web Token (JWT) that represents the calling Amazon Web Services identity. The returned JWT can be used to authenticate with external services that support OIDC discovery. The token is signed by Amazon Web Services STS and can be publicly verified using the verification keys published at the issuer's JWKS endpoint. */
export const makeGetWebIdentityToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stsService)(getWebIdentityTokenOperation()),
  );

/** The makeSTSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSTSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(stsService);
  return {
    /** Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
    assumeRole: bindOperation(assumeRoleOperation()),
    /** Returns a set of temporary security credentials for users who have been authenticated via a SAML authentication response. This operation provides a mechanism for tying an enterprise identity store or directory to role-based Amazon Web Services access without user-specific credentials or configuration. For a comparison of AssumeRoleWithSAML with the other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
    assumeRoleWithSAML: bindOperation(assumeRoleWithSAMLOperation()),
    /** Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. */
    assumeRoleWithWebIdentity: bindOperation(
      assumeRoleWithWebIdentityOperation(),
    ),
    /** Returns a set of short term credentials you can use to perform privileged tasks on a member account in your organization. You must use credentials from an Organizations management account or a delegated administrator account for IAM to call AssumeRoot. You cannot use root user credentials to make this call. */
    assumeRoot: bindOperation(assumeRootOperation()),
    /** Decodes additional information about the authorization status of a request from an encoded message returned in response to an Amazon Web Services request. */
    decodeAuthorizationMessage: bindOperation(
      decodeAuthorizationMessageOperation(),
    ),
    /** Returns the account identifier for the specified access key ID. */
    getAccessKeyInfo: bindOperation(getAccessKeyInfoOperation()),
    /** Returns details about the IAM user or role whose credentials are used to call the operation. */
    getCallerIdentity: bindOperation(getCallerIdentityOperation()),
    /** Exchanges a trade-in token for temporary Amazon Web Services credentials with the permissions associated with the assumed principal. This operation allows you to obtain credentials for a specific principal based on a trade-in token, enabling delegation of access to Amazon Web Services resources. */
    getDelegatedAccessToken: bindOperation(getDelegatedAccessTokenOperation()),
    /** Returns a set of temporary security credentials (consisting of an access key ID, a secret access key, and a security token) for a user. A typical use is in a proxy application that gets temporary security credentials on behalf of distributed applications inside a corporate network. */
    getFederationToken: bindOperation(getFederationTokenOperation()),
    /** Returns a set of temporary credentials for an Amazon Web Services account or IAM user. The credentials consist of an access key ID, a secret access key, and a security token. Typically, you use GetSessionToken if you want to use MFA to protect programmatic calls to specific Amazon Web Services API operations like Amazon EC2 StopInstances. */
    getSessionToken: bindOperation(getSessionTokenOperation()),
    /** Returns a signed JSON Web Token (JWT) that represents the calling Amazon Web Services identity. The returned JWT can be used to authenticate with external services that support OIDC discovery. The token is signed by Amazon Web Services STS and can be publicly verified using the verification keys published at the issuer's JWKS endpoint. */
    getWebIdentityToken: bindOperation(getWebIdentityTokenOperation()),
  };
});
