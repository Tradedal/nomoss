import { awsHttpOperationClient as AwsClient } from "@nomoss/aws/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxSchemaGetter from "effect/SchemaGetter";
import * as Schemas from "./schemas.js";

export const signinService: AwsServiceDefinition = {
  service: "com.amazonaws.signin#Signin",
  version: "2023-01-01",
  protocol: "restJson1",
  signingName: "signin",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://af-south-1.signin.aws.amazon.com",
      },
      {
        locations: ["ap-east-1"],
        url: "https://ap-east-1.signin.aws.amazon.com",
      },
      {
        locations: ["ap-east-2"],
        url: "https://ap-east-2.signin.aws.amazon.com",
      },
      {
        locations: ["ap-northeast-1"],
        url: "https://ap-northeast-1.signin.aws.amazon.com",
      },
      {
        locations: ["ap-northeast-2"],
        url: "https://ap-northeast-2.signin.aws.amazon.com",
      },
      {
        locations: ["ap-northeast-3"],
        url: "https://ap-northeast-3.signin.aws.amazon.com",
      },
      {
        locations: ["ap-south-1"],
        url: "https://ap-south-1.signin.aws.amazon.com",
      },
      {
        locations: ["ap-south-2"],
        url: "https://ap-south-2.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-1"],
        url: "https://ap-southeast-1.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-2"],
        url: "https://ap-southeast-2.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-3"],
        url: "https://ap-southeast-3.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-4"],
        url: "https://ap-southeast-4.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-5"],
        url: "https://ap-southeast-5.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-6"],
        url: "https://ap-southeast-6.signin.aws.amazon.com",
      },
      {
        locations: ["ap-southeast-7"],
        url: "https://ap-southeast-7.signin.aws.amazon.com",
      },
      {
        locations: ["ca-central-1"],
        url: "https://ca-central-1.signin.aws.amazon.com",
      },
      {
        locations: ["ca-west-1"],
        url: "https://ca-west-1.signin.aws.amazon.com",
      },
      {
        locations: ["eu-central-1"],
        url: "https://eu-central-1.signin.aws.amazon.com",
      },
      {
        locations: ["eu-central-2"],
        url: "https://eu-central-2.signin.aws.amazon.com",
      },
      {
        locations: ["eu-north-1"],
        url: "https://eu-north-1.signin.aws.amazon.com",
      },
      {
        locations: ["eu-south-1"],
        url: "https://eu-south-1.signin.aws.amazon.com",
      },
      {
        locations: ["eu-south-2"],
        url: "https://eu-south-2.signin.aws.amazon.com",
      },
      {
        locations: ["eu-west-1"],
        url: "https://eu-west-1.signin.aws.amazon.com",
      },
      {
        locations: ["eu-west-2"],
        url: "https://eu-west-2.signin.aws.amazon.com",
      },
      {
        locations: ["eu-west-3"],
        url: "https://eu-west-3.signin.aws.amazon.com",
      },
      {
        locations: ["il-central-1"],
        url: "https://il-central-1.signin.aws.amazon.com",
      },
      {
        locations: ["me-central-1"],
        url: "https://me-central-1.signin.aws.amazon.com",
      },
      {
        locations: ["me-south-1"],
        url: "https://me-south-1.signin.aws.amazon.com",
      },
      {
        locations: ["mx-central-1"],
        url: "https://mx-central-1.signin.aws.amazon.com",
      },
      {
        locations: ["sa-east-1"],
        url: "https://sa-east-1.signin.aws.amazon.com",
      },
      {
        locations: ["us-east-1"],
        url: "https://us-east-1.signin.aws.amazon.com",
      },
      {
        locations: ["us-east-2"],
        url: "https://us-east-2.signin.aws.amazon.com",
      },
      {
        locations: ["us-west-1"],
        url: "https://us-west-1.signin.aws.amazon.com",
      },
      {
        locations: ["us-west-2"],
        url: "https://us-west-2.signin.aws.amazon.com",
      },
      {
        locations: ["aws-global"],
        url: "https://aws-global.signin.aws.amazon.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://us-gov-west-1.signin.amazonaws-us-gov.com",
      },
      {
        locations: ["us-gov-east-1"],
        url: "https://us-gov-east-1.signin.amazonaws-us-gov.com",
      },
      {
        locations: ["aws-us-gov-global"],
        url: "https://aws-us-gov-global.signin.amazonaws-us-gov.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cn-north-1.signin.amazonaws.cn",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://cn-northwest-1.signin.amazonaws.cn",
      },
      {
        locations: ["aws-cn-global"],
        url: "https://aws-cn-global.signin.amazonaws.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://us-iso-east-1.signin.c2shome.ic.gov",
      },
      {
        locations: ["us-iso-west-1"],
        url: "https://us-iso-west-1.signin.c2shome.ic.gov",
      },
      {
        locations: ["aws-iso-global"],
        url: "https://aws-iso-global.signin.c2shome.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://us-isob-east-1.signin.sc2shome.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://aws-iso-b-global.signin.sc2shome.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aws-iso-f-global.signin.csphome.hci.ic.gov",
      },
      {
        locations: ["us-isof-east-1"],
        url: "https://us-isof-east-1.signin.csphome.hci.ic.gov",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://us-isof-south-1.signin.csphome.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eusc-de-east-1.signin.amazonaws-eusc.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://signin-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://signin-fips.amazonaws-us-gov.com",
      },
      {
        locations: ["us-gov-east-1"],
        url: "https://us-gov-east-1.signin-fips.amazonaws-us-gov.com",
      },
      {
        locations: ["aws-us-gov-global"],
        url: "https://aws-us-gov-global.signin-fips.amazonaws-us-gov.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://signin-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signin-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signin-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signin-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signin-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://signin.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://signin.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signin.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signin.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signin.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signin.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://signin-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://signin-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signin-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signin-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signin-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signin-fips.{region}.api.amazonwebservices.eu",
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

const signinErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const signinErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas.InternalServerException,
};

const signinErrorTooManyRequestsError = {
  name: "TooManyRequestsError",
  retryable: null,
  schema: Schemas.TooManyRequestsError,
};

const signinErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const createOAuth2TokenOperation = () =>
  ({
    name: "CreateOAuth2Token",
    unsigned: true,
    method: "POST",
    path: "/v1/token",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateOAuth2TokenRequest.pipe(
        FxSchema.encodeTo(Schemas.CreateOAuth2TokenRequest.fields.tokenInput, {
          encode: FxSchemaGetter.transform((value) => value.tokenInput),
          decode: FxSchemaGetter.forbidden(() => "Request encoder only"),
        }),
        HttpApiSchema.asJson({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas.CreateOAuth2TokenRequest,
    output: Schemas.CreateOAuth2TokenResponseBody,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

/** Exchanges an authorization code or refresh token for an OAuth 2.0 access token and refresh token. */
export const makeCreateOAuth2Token = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(signinService)(createOAuth2TokenOperation()),
  );

/** The makeSigninClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSigninClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(signinService);
    return {
      /** Exchanges an authorization code or refresh token for an OAuth 2.0 access token and refresh token. */
      createOAuth2Token: bindOperation(createOAuth2TokenOperation()),
    };
  },
);
