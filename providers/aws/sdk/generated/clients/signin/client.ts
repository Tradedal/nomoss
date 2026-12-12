import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxSchemaGetter from "effect/SchemaGetter";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

export const signinService: AwsServiceDefinition = {
  service: "com.amazonaws.signin#Signin",
  version: "2023-01-01",
  protocol: "restJson1",
  signingName: "signin",
  routes: [
    {
      operations: ["CreateOAuth2Token"],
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
    },
    {
      operations: [
        "CreateOAuth2TokenWithIAM",
        "CreateOAuth2TokenWithTokenExchange",
        "IntrospectOAuth2TokenWithIAM",
        "RevokeOAuth2TokenWithIAM",
      ],
      routes: {
        standard: [
          {
            locations: ["aws"],
            url: "https://af-south-1.oauth.signin.aws",
          },
          {
            locations: ["ap-east-1"],
            url: "https://ap-east-1.oauth.signin.aws",
          },
          {
            locations: ["ap-east-2"],
            url: "https://ap-east-2.oauth.signin.aws",
          },
          {
            locations: ["ap-northeast-1"],
            url: "https://ap-northeast-1.oauth.signin.aws",
          },
          {
            locations: ["ap-northeast-2"],
            url: "https://ap-northeast-2.oauth.signin.aws",
          },
          {
            locations: ["ap-northeast-3"],
            url: "https://ap-northeast-3.oauth.signin.aws",
          },
          {
            locations: ["ap-south-1"],
            url: "https://ap-south-1.oauth.signin.aws",
          },
          {
            locations: ["ap-south-2"],
            url: "https://ap-south-2.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-1"],
            url: "https://ap-southeast-1.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-2"],
            url: "https://ap-southeast-2.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-3"],
            url: "https://ap-southeast-3.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-4"],
            url: "https://ap-southeast-4.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-5"],
            url: "https://ap-southeast-5.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-6"],
            url: "https://ap-southeast-6.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-7"],
            url: "https://ap-southeast-7.oauth.signin.aws",
          },
          {
            locations: ["ca-central-1"],
            url: "https://ca-central-1.oauth.signin.aws",
          },
          {
            locations: ["ca-west-1"],
            url: "https://ca-west-1.oauth.signin.aws",
          },
          {
            locations: ["eu-central-1"],
            url: "https://eu-central-1.oauth.signin.aws",
          },
          {
            locations: ["eu-central-2"],
            url: "https://eu-central-2.oauth.signin.aws",
          },
          {
            locations: ["eu-north-1"],
            url: "https://eu-north-1.oauth.signin.aws",
          },
          {
            locations: ["eu-south-1"],
            url: "https://eu-south-1.oauth.signin.aws",
          },
          {
            locations: ["eu-south-2"],
            url: "https://eu-south-2.oauth.signin.aws",
          },
          {
            locations: ["eu-west-1"],
            url: "https://eu-west-1.oauth.signin.aws",
          },
          {
            locations: ["eu-west-2"],
            url: "https://eu-west-2.oauth.signin.aws",
          },
          {
            locations: ["eu-west-3"],
            url: "https://eu-west-3.oauth.signin.aws",
          },
          {
            locations: ["il-central-1"],
            url: "https://il-central-1.oauth.signin.aws",
          },
          {
            locations: ["me-central-1"],
            url: "https://me-central-1.oauth.signin.aws",
          },
          {
            locations: ["me-south-1"],
            url: "https://me-south-1.oauth.signin.aws",
          },
          {
            locations: ["mx-central-1"],
            url: "https://mx-central-1.oauth.signin.aws",
          },
          {
            locations: ["sa-east-1"],
            url: "https://sa-east-1.oauth.signin.aws",
          },
          {
            locations: ["us-east-1"],
            url: "https://us-east-1.oauth.signin.aws",
          },
          {
            locations: ["us-east-2"],
            url: "https://us-east-2.oauth.signin.aws",
          },
          {
            locations: ["us-west-1"],
            url: "https://us-west-1.oauth.signin.aws",
          },
          {
            locations: ["us-west-2"],
            url: "https://us-west-2.oauth.signin.aws",
          },
          {
            locations: ["aws-global"],
            url: "https://aws-global.oauth.signin.aws",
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
        fips: [],
        dualStack: [
          {
            locations: ["aws"],
            url: "https://af-south-1.oauth.signin.aws",
          },
          {
            locations: ["ap-east-1"],
            url: "https://ap-east-1.oauth.signin.aws",
          },
          {
            locations: ["ap-east-2"],
            url: "https://ap-east-2.oauth.signin.aws",
          },
          {
            locations: ["ap-northeast-1"],
            url: "https://ap-northeast-1.oauth.signin.aws",
          },
          {
            locations: ["ap-northeast-2"],
            url: "https://ap-northeast-2.oauth.signin.aws",
          },
          {
            locations: ["ap-northeast-3"],
            url: "https://ap-northeast-3.oauth.signin.aws",
          },
          {
            locations: ["ap-south-1"],
            url: "https://ap-south-1.oauth.signin.aws",
          },
          {
            locations: ["ap-south-2"],
            url: "https://ap-south-2.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-1"],
            url: "https://ap-southeast-1.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-2"],
            url: "https://ap-southeast-2.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-3"],
            url: "https://ap-southeast-3.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-4"],
            url: "https://ap-southeast-4.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-5"],
            url: "https://ap-southeast-5.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-6"],
            url: "https://ap-southeast-6.oauth.signin.aws",
          },
          {
            locations: ["ap-southeast-7"],
            url: "https://ap-southeast-7.oauth.signin.aws",
          },
          {
            locations: ["ca-central-1"],
            url: "https://ca-central-1.oauth.signin.aws",
          },
          {
            locations: ["ca-west-1"],
            url: "https://ca-west-1.oauth.signin.aws",
          },
          {
            locations: ["eu-central-1"],
            url: "https://eu-central-1.oauth.signin.aws",
          },
          {
            locations: ["eu-central-2"],
            url: "https://eu-central-2.oauth.signin.aws",
          },
          {
            locations: ["eu-north-1"],
            url: "https://eu-north-1.oauth.signin.aws",
          },
          {
            locations: ["eu-south-1"],
            url: "https://eu-south-1.oauth.signin.aws",
          },
          {
            locations: ["eu-south-2"],
            url: "https://eu-south-2.oauth.signin.aws",
          },
          {
            locations: ["eu-west-1"],
            url: "https://eu-west-1.oauth.signin.aws",
          },
          {
            locations: ["eu-west-2"],
            url: "https://eu-west-2.oauth.signin.aws",
          },
          {
            locations: ["eu-west-3"],
            url: "https://eu-west-3.oauth.signin.aws",
          },
          {
            locations: ["il-central-1"],
            url: "https://il-central-1.oauth.signin.aws",
          },
          {
            locations: ["me-central-1"],
            url: "https://me-central-1.oauth.signin.aws",
          },
          {
            locations: ["me-south-1"],
            url: "https://me-south-1.oauth.signin.aws",
          },
          {
            locations: ["mx-central-1"],
            url: "https://mx-central-1.oauth.signin.aws",
          },
          {
            locations: ["sa-east-1"],
            url: "https://sa-east-1.oauth.signin.aws",
          },
          {
            locations: ["us-east-1"],
            url: "https://us-east-1.oauth.signin.aws",
          },
          {
            locations: ["us-east-2"],
            url: "https://us-east-2.oauth.signin.aws",
          },
          {
            locations: ["us-west-1"],
            url: "https://us-west-1.oauth.signin.aws",
          },
          {
            locations: ["us-west-2"],
            url: "https://us-west-2.oauth.signin.aws",
          },
          {
            locations: ["aws-global"],
            url: "https://aws-global.oauth.signin.aws",
          },
          {
            locations: ["aws-us-gov"],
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
    },
    {
      operations: [
        "DeleteConsoleAuthorizationConfiguration",
        "DeleteResourcePermissionStatement",
        "GetConsoleAuthorizationConfiguration",
        "GetResourcePolicy",
        "ListResourcePermissionStatements",
        "PutConsoleAuthorizationConfiguration",
        "PutResourcePermissionStatement",
      ],
      routes: {
        standard: [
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
        fips: [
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
        custom: [],
      },
    },
  ],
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

const signinErrorInvalidGrantException = {
  name: "InvalidGrantException",
  retryable: null,
  schema: Schemas.InvalidGrantException,
};

const signinErrorInvalidScopeException = {
  name: "InvalidScopeException",
  retryable: null,
  schema: Schemas.InvalidScopeException,
};

const signinErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas.ServiceUnavailableException,
};

const signinErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const signinErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const signinErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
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
        FxSchema.encodeTo(
          awsJsonPayloadText(
            Schemas.CreateOAuth2TokenRequest.fields.tokenInput,
          ),
          {
            encode: FxSchemaGetter.transform((value) => value.tokenInput),
            decode: FxSchemaGetter.forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema.asText({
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

const createOAuth2TokenWithIAMOperation = () =>
  ({
    name: "CreateOAuth2TokenWithIAM",
    method: "POST",
    path: "/v1/token?x-amz-client-auth-method=iam",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateOAuth2TokenWithIAMRequest.mapFields(
        FxStruct.pick(["resource", "grant_type"]),
      ),
    },
    input: Schemas.CreateOAuth2TokenWithIAMRequest,
    output: Schemas.CreateOAuth2TokenWithIAMResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const createOAuth2TokenWithTokenExchangeOperation = () =>
  ({
    name: "CreateOAuth2TokenWithTokenExchange",
    unsigned: true,
    method: "POST",
    path: "/v1/token?x-amz-oauth-token-method=token-exchange",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateOAuth2TokenWithTokenExchangeRequest.mapFields(
        FxStruct.pick([
          "subject_token_type",
          "resource",
          "subject_token",
          "scope",
          "grant_type",
        ]),
      ),
    },
    input: Schemas.CreateOAuth2TokenWithTokenExchangeRequest,
    output: Schemas.CreateOAuth2TokenWithTokenExchangeResponseContent,
    errors: [
      signinErrorInternalServerException,
      signinErrorInvalidGrantException,
      signinErrorInvalidScopeException,
      signinErrorServiceUnavailableException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const deleteConsoleAuthorizationConfigurationOperation = () =>
  ({
    name: "DeleteConsoleAuthorizationConfiguration",
    method: "POST",
    path: "/delete-console-authorization-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.DeleteConsoleAuthorizationConfigurationInput.mapFields(
        FxStruct.pick(["targetId"]),
      ),
    },
    input: Schemas.DeleteConsoleAuthorizationConfigurationInput,
    output: Schemas.DeleteConsoleAuthorizationConfigurationResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const deleteResourcePermissionStatementOperation = () =>
  ({
    name: "DeleteResourcePermissionStatement",
    method: "POST",
    path: "/delete-resource-permission-statement",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.DeleteResourcePermissionStatementInput.mapFields(
        FxStruct.pick(["clientToken", "statementId"]),
      ),
    },
    input: Schemas.DeleteResourcePermissionStatementInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const getConsoleAuthorizationConfigurationOperation = () =>
  ({
    name: "GetConsoleAuthorizationConfiguration",
    method: "POST",
    path: "/get-console-authorization-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetConsoleAuthorizationConfigurationInput.mapFields(
        FxStruct.pick(["targetId"]),
      ),
    },
    input: Schemas.GetConsoleAuthorizationConfigurationInput,
    output: Schemas.GetConsoleAuthorizationConfigurationResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/get-resource-policy",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas.GetResourcePolicyInput,
    output: Schemas.GetResourcePolicyResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
    ],
  }) as const;

const introspectOAuth2TokenWithIAMOperation = () =>
  ({
    name: "IntrospectOAuth2TokenWithIAM",
    method: "POST",
    path: "/v1/introspect?x-amz-client-auth-method=iam",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.IntrospectOAuth2TokenWithIAMRequest.mapFields(
        FxStruct.pick(["token_type_hint", "token"]),
      ),
    },
    input: Schemas.IntrospectOAuth2TokenWithIAMRequest,
    output: Schemas.IntrospectOAuth2TokenWithIAMResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const listResourcePermissionStatementsOperation = () =>
  ({
    name: "ListResourcePermissionStatements",
    method: "POST",
    path: "/list-resource-permission-statements",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.ListResourcePermissionStatementsInput.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListResourcePermissionStatementsInput,
    output: Schemas.ListResourcePermissionStatementsResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const putConsoleAuthorizationConfigurationOperation = () =>
  ({
    name: "PutConsoleAuthorizationConfiguration",
    method: "POST",
    path: "/put-console-authorization-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.PutConsoleAuthorizationConfigurationInput.mapFields(
        FxStruct.pick(["targetId"]),
      ),
    },
    input: Schemas.PutConsoleAuthorizationConfigurationInput,
    output: Schemas.PutConsoleAuthorizationConfigurationResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorConflictException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const putResourcePermissionStatementOperation = () =>
  ({
    name: "PutResourcePermissionStatement",
    method: "POST",
    path: "/put-resource-permission-statement",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.PutResourcePermissionStatementInput.mapFields(
        FxStruct.pick([
          "sourceIp",
          "excludedPrincipal",
          "consoleSourceVpce",
          "clientToken",
          "sourceVpc",
          "signinSourceVpce",
          "requestedRegion",
          "vpcSourceIp",
        ]),
      ),
    },
    input: Schemas.PutResourcePermissionStatementInput,
    output: Schemas.PutResourcePermissionStatementResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorConflictException,
      signinErrorInternalServerException,
      signinErrorServiceQuotaExceededException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const revokeOAuth2TokenWithIAMOperation = () =>
  ({
    name: "RevokeOAuth2TokenWithIAM",
    method: "POST",
    path: "/v1/revoke?x-amz-client-auth-method=iam",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.RevokeOAuth2TokenWithIAMRequest.mapFields(
        FxStruct.pick(["token"]),
      ),
    },
    input: Schemas.RevokeOAuth2TokenWithIAMRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

/** Exchanges an authorization code or refresh token for an OAuth 2.0 access token and refresh token. */
export const makeCreateOAuth2Token = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(createOAuth2TokenOperation()),
  );

/** Exchanges client credentials for an OAuth 2.0 access token scoped to a resource, which you can use to access AWS services from applications. */
export const makeCreateOAuth2TokenWithIAM = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(createOAuth2TokenWithIAMOperation()),
  );

/** Exchanges a supported token for an OAuth 2.0 access token scoped to a resource, which you can use to access AWS services from applications. */
export const makeCreateOAuth2TokenWithTokenExchange = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      createOAuth2TokenWithTokenExchangeOperation(),
    ),
  );

/** Delete console authorization configuration with automatic scope detection */
export const makeDeleteConsoleAuthorizationConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      deleteConsoleAuthorizationConfigurationOperation(),
    ),
  );

/** Remove a permission statement from the account's SignIn resource-based policy Success means AWS accepted the request. */
export const makeDeleteResourcePermissionStatement = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      deleteResourcePermissionStatementOperation(),
    ),
  );

/** Get console authorization configuration with automatic scope detection */
export const makeGetConsoleAuthorizationConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      getConsoleAuthorizationConfigurationOperation(),
    ),
  );

/** Retrieve the account's consolidated SignIn resource-based policy */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(getResourcePolicyOperation()),
  );

/** Inspects the metadata and active state of an OAuth 2.0 access token or refresh token. Implements RFC 7662 OAuth 2.0 Token Introspection over a SigV4-authenticated endpoint. Returns the claims associated with a token issued by AWS Sign-In. */
export const makeIntrospectOAuth2TokenWithIAM = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(introspectOAuth2TokenWithIAMOperation()),
  );

/** Retrieve all permission statements in the account's SignIn resource-based policy This call returns one page. Use listResourcePermissionStatementsPages to read subsequent pages. */
export const makeListResourcePermissionStatements = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      listResourcePermissionStatementsOperation(),
    ),
  );

/** Enable console authorization configuration with automatic scope detection */
export const makePutConsoleAuthorizationConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      putConsoleAuthorizationConfigurationOperation(),
    ),
  );

/** Create a permission statement in the account's SignIn resource-based policy */
export const makePutResourcePermissionStatement = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(putResourcePermissionStatementOperation()),
  );

/** Revokes an OAuth 2.0 refresh token and its associated token chain. Success means AWS accepted the request. */
export const makeRevokeOAuth2TokenWithIAM = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(revokeOAuth2TokenWithIAMOperation()),
  );

/** The makeSigninClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSigninClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(signinService);
    const bindOperationPages = aws.bindOperationPages(signinService);
    const listResourcePermissionStatementsOperationDefinition =
      listResourcePermissionStatementsOperation();
    return {
      /** Exchanges an authorization code or refresh token for an OAuth 2.0 access token and refresh token. */
      createOAuth2Token: bindOperation(createOAuth2TokenOperation()),
      /** Exchanges client credentials for an OAuth 2.0 access token scoped to a resource, which you can use to access AWS services from applications. */
      createOAuth2TokenWithIAM: bindOperation(
        createOAuth2TokenWithIAMOperation(),
      ),
      /** Exchanges a supported token for an OAuth 2.0 access token scoped to a resource, which you can use to access AWS services from applications. */
      createOAuth2TokenWithTokenExchange: bindOperation(
        createOAuth2TokenWithTokenExchangeOperation(),
      ),
      /** Delete console authorization configuration with automatic scope detection */
      deleteConsoleAuthorizationConfiguration: bindOperation(
        deleteConsoleAuthorizationConfigurationOperation(),
      ),
      /** Remove a permission statement from the account's SignIn resource-based policy Success means AWS accepted the request. */
      deleteResourcePermissionStatement: bindOperation(
        deleteResourcePermissionStatementOperation(),
      ),
      /** Get console authorization configuration with automatic scope detection */
      getConsoleAuthorizationConfiguration: bindOperation(
        getConsoleAuthorizationConfigurationOperation(),
      ),
      /** Retrieve the account's consolidated SignIn resource-based policy */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Inspects the metadata and active state of an OAuth 2.0 access token or refresh token. Implements RFC 7662 OAuth 2.0 Token Introspection over a SigV4-authenticated endpoint. Returns the claims associated with a token issued by AWS Sign-In. */
      introspectOAuth2TokenWithIAM: bindOperation(
        introspectOAuth2TokenWithIAMOperation(),
      ),
      /** Retrieve all permission statements in the account's SignIn resource-based policy This call returns one page. Use listResourcePermissionStatementsPages to read subsequent pages. */
      listResourcePermissionStatements: bindOperation(
        listResourcePermissionStatementsOperationDefinition,
      ),
      /** Enable console authorization configuration with automatic scope detection */
      putConsoleAuthorizationConfiguration: bindOperation(
        putConsoleAuthorizationConfigurationOperation(),
      ),
      /** Create a permission statement in the account's SignIn resource-based policy */
      putResourcePermissionStatement: bindOperation(
        putResourcePermissionStatementOperation(),
      ),
      /** Revokes an OAuth 2.0 refresh token and its associated token chain. Success means AWS accepted the request. */
      revokeOAuth2TokenWithIAM: bindOperation(
        revokeOAuth2TokenWithIAMOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcePermissionStatementsPages: bindOperationPages(
        listResourcePermissionStatementsOperationDefinition,
      ),
    };
  },
);
