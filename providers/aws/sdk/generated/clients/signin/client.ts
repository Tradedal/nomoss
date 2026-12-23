import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asText, Empty } from "effect/http-api/HttpApiSchema";
import { encodeTo } from "effect/Schema";
import { forbidden, transform } from "effect/SchemaGetter";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchRevokeSessionsInput,
  BatchRevokeSessionsResponseContent,
  ConflictException,
  CreateBearerTokenRequest,
  CreateBearerTokenResponseContent,
  CreateOAuth2TokenRequest,
  CreateOAuth2TokenResponseBody,
  CreateOAuth2TokenWithIAMRequest,
  CreateOAuth2TokenWithIAMResponseContent,
  CreateOAuth2TokenWithTokenExchangeRequest,
  CreateOAuth2TokenWithTokenExchangeResponseContent,
  DeleteConsoleAuthorizationConfigurationInput,
  DeleteConsoleAuthorizationConfigurationResponseContent,
  DeleteResourcePermissionStatementInput,
  GetConsoleAuthorizationConfigurationInput,
  GetConsoleAuthorizationConfigurationResponseContent,
  GetResourcePolicyInput,
  GetResourcePolicyResponseContent,
  GetSessionInput,
  GetSessionResponseContent,
  InternalServerException,
  IntrospectOAuth2TokenWithIAMRequest,
  IntrospectOAuth2TokenWithIAMResponseContent,
  InvalidGrantException,
  InvalidScopeException,
  ListResourcePermissionStatementsInput,
  ListResourcePermissionStatementsResponseContent,
  ListSessionsInput,
  ListSessionsResponseContent,
  PutConsoleAuthorizationConfigurationInput,
  PutConsoleAuthorizationConfigurationResponseContent,
  PutResourcePermissionStatementInput,
  PutResourcePermissionStatementResponseContent,
  ResourceNotFoundException,
  RevokeOAuth2TokenWithIAMRequest,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  TooManyRequestsError,
  ValidationException,
} from "./schemas.js";

export const signinService: AwsServiceDefinition = {
  service: "com.amazonaws.signin#Signin",
  version: "2023-01-01",
  protocol: "restJson1",
  signingName: "signin",
  routes: [
    {
      operations: [
        "BatchRevokeSessions",
        "DeleteConsoleAuthorizationConfiguration",
        "DeleteResourcePermissionStatement",
        "GetConsoleAuthorizationConfiguration",
        "GetResourcePolicy",
        "GetSession",
        "ListResourcePermissionStatements",
        "ListSessions",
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
    {
      operations: [
        "CreateBearerToken",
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
  ],
};

const signinErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const signinErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const signinErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const signinErrorTooManyRequestsError = {
  name: "TooManyRequestsError",
  retryable: null,
  schema: TooManyRequestsError,
};

const signinErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const signinErrorInvalidGrantException = {
  name: "InvalidGrantException",
  retryable: null,
  schema: InvalidGrantException,
};

const signinErrorInvalidScopeException = {
  name: "InvalidScopeException",
  retryable: null,
  schema: InvalidScopeException,
};

const signinErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const signinErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const signinErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const batchRevokeSessionsOperation = () =>
  ({
    name: "BatchRevokeSessions",
    method: "POST",
    path: "/batch-revoke-sessions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchRevokeSessionsInput.mapFields(
        pick(["reason", "sessionArns", "principalArn"]),
      ),
    },
    input: BatchRevokeSessionsInput,
    output: BatchRevokeSessionsResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const createBearerTokenOperation = () =>
  ({
    name: "CreateBearerToken",
    method: "POST",
    path: "/v1/token?x-amz-token-request-type=bearer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateBearerTokenRequest.mapFields(
        pick(["resource", "duration", "grant_type"]),
      ),
    },
    input: CreateBearerTokenRequest,
    output: CreateBearerTokenResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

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
      payload: CreateOAuth2TokenRequest.pipe(
        encodeTo(
          awsJsonPayloadText(CreateOAuth2TokenRequest.fields.tokenInput),
          {
            encode: transform((value) => value.tokenInput),
            decode: forbidden(() => "Request encoder only"),
          },
        ),
        asText({
          contentType: "application/json",
        }),
      ),
    },
    input: CreateOAuth2TokenRequest,
    output: CreateOAuth2TokenResponseBody,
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
      payload: CreateOAuth2TokenWithIAMRequest.mapFields(
        pick(["resource", "grant_type"]),
      ),
    },
    input: CreateOAuth2TokenWithIAMRequest,
    output: CreateOAuth2TokenWithIAMResponseContent,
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
      payload: CreateOAuth2TokenWithTokenExchangeRequest.mapFields(
        pick([
          "subject_token_type",
          "client_id",
          "resource",
          "subject_token",
          "scope",
          "assertion",
          "grant_type",
        ]),
      ),
    },
    input: CreateOAuth2TokenWithTokenExchangeRequest,
    output: CreateOAuth2TokenWithTokenExchangeResponseContent,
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
      payload: DeleteConsoleAuthorizationConfigurationInput.mapFields(
        pick(["targetId"]),
      ),
    },
    input: DeleteConsoleAuthorizationConfigurationInput,
    output: DeleteConsoleAuthorizationConfigurationResponseContent,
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
      payload: DeleteResourcePermissionStatementInput.mapFields(
        pick(["clientToken", "statementId"]),
      ),
    },
    input: DeleteResourcePermissionStatementInput,
    output: Empty(200),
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
      payload: GetConsoleAuthorizationConfigurationInput.mapFields(
        pick(["targetId"]),
      ),
    },
    input: GetConsoleAuthorizationConfigurationInput,
    output: GetConsoleAuthorizationConfigurationResponseContent,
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
    input: GetResourcePolicyInput,
    output: GetResourcePolicyResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "POST",
    path: "/get-session",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetSessionInput.mapFields(pick(["sessionArn", "principalArn"])),
    },
    input: GetSessionInput,
    output: GetSessionResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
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
      payload: IntrospectOAuth2TokenWithIAMRequest.mapFields(
        pick(["token_type_hint", "token"]),
      ),
    },
    input: IntrospectOAuth2TokenWithIAMRequest,
    output: IntrospectOAuth2TokenWithIAMResponseContent,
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
      payload: ListResourcePermissionStatementsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListResourcePermissionStatementsInput,
    output: ListResourcePermissionStatementsResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorResourceNotFoundException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/list-sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSessionsInput.mapFields(
        pick([
          "issuedAfter",
          "clientId",
          "maxResults",
          "nextToken",
          "issuedBefore",
          "principalArn",
          "status",
        ]),
      ),
    },
    input: ListSessionsInput,
    output: ListSessionsResponseContent,
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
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
      payload: PutConsoleAuthorizationConfigurationInput.mapFields(
        pick(["targetId"]),
      ),
    },
    input: PutConsoleAuthorizationConfigurationInput,
    output: PutConsoleAuthorizationConfigurationResponseContent,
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
      payload: PutResourcePermissionStatementInput.mapFields(
        pick([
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
    input: PutResourcePermissionStatementInput,
    output: PutResourcePermissionStatementResponseContent,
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
      payload: RevokeOAuth2TokenWithIAMRequest.mapFields(pick(["token"])),
    },
    input: RevokeOAuth2TokenWithIAMRequest,
    output: Empty(200),
    errors: [
      signinErrorAccessDeniedException,
      signinErrorInternalServerException,
      signinErrorTooManyRequestsError,
      signinErrorValidationException,
    ],
  }) as const;

/** Revokes up to five sign-in sessions. A revoked session can no longer be refreshed. Revoking a session that is already revoked succeeds. Each session must belong to the identity specified by principalArn, or to the caller if principalArn is omitted. Failures for individual sessions are returned in the errors list and do not fail the whole request. */
export const makeBatchRevokeSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(batchRevokeSessionsOperation()),
  );

/** Creates a bearer token that represents your IAM credentials and can be used to access a supported AWS service. By default, the token is valid for 12 hours. */
export const makeCreateBearerToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(createBearerTokenOperation()),
  );

/** Exchanges an authorization code or refresh token for an OAuth 2.0 access token and refresh token. */
export const makeCreateOAuth2Token = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(createOAuth2TokenOperation()),
  );

/** Exchanges client credentials for an OAuth 2.0 access token scoped to a resource, which you can use to access AWS services from applications. */
export const makeCreateOAuth2TokenWithIAM = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(createOAuth2TokenWithIAMOperation()),
  );

/** Exchanges a supported token for an OAuth 2.0 access token scoped to a resource, which you can use to access AWS services from applications. */
export const makeCreateOAuth2TokenWithTokenExchange = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      createOAuth2TokenWithTokenExchangeOperation(),
    ),
  );

/** Delete console authorization configuration with automatic scope detection */
export const makeDeleteConsoleAuthorizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      deleteConsoleAuthorizationConfigurationOperation(),
    ),
  );

/** Remove a permission statement from the account's SignIn resource-based policy Success means AWS accepted the request. */
export const makeDeleteResourcePermissionStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      deleteResourcePermissionStatementOperation(),
    ),
  );

/** Get console authorization configuration with automatic scope detection */
export const makeGetConsoleAuthorizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      getConsoleAuthorizationConfigurationOperation(),
    ),
  );

/** Retrieve the account's consolidated SignIn resource-based policy */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(getResourcePolicyOperation()),
  );

/** Returns the details of a single sign-in session. The session must belong to the identity specified by principalArn, or to the caller if principalArn is omitted. A session that belongs to a different identity or account is reported as not found. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(getSessionOperation()),
  );

/** Inspects the metadata and active state of an OAuth 2.0 access token or refresh token. Implements RFC 7662 OAuth 2.0 Token Introspection over a SigV4-authenticated endpoint. Returns the claims associated with a token issued by AWS Sign-In. */
export const makeIntrospectOAuth2TokenWithIAM = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(introspectOAuth2TokenWithIAMOperation()),
  );

/** Retrieve all permission statements in the account's SignIn resource-based policy This call returns one page. Use listResourcePermissionStatementsPages to read subsequent pages. */
export const makeListResourcePermissionStatements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      listResourcePermissionStatementsOperation(),
    ),
  );

/** Lists sign-in sessions for an IAM identity in your account. If you omit principalArn, the operation lists the caller's own sessions. Specify a user or role ARN to list that identity's sessions, or specify arn:aws:iam::{account-id}:* to list all sessions in the account. Filters are combined with a logical AND. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(listSessionsOperation()),
  );

/** Enable console authorization configuration with automatic scope detection */
export const makePutConsoleAuthorizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(
      putConsoleAuthorizationConfigurationOperation(),
    ),
  );

/** Create a permission statement in the account's SignIn resource-based policy */
export const makePutResourcePermissionStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(putResourcePermissionStatementOperation()),
  );

/** Revokes an OAuth 2.0 refresh token and its associated token chain. Success means AWS accepted the request. */
export const makeRevokeOAuth2TokenWithIAM = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(signinService)(revokeOAuth2TokenWithIAMOperation()),
  );

/** The makeSigninClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSigninClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(signinService);
  const bindOperationPages = aws.bindOperationPages(signinService);
  const listResourcePermissionStatementsOperationDefinition =
    listResourcePermissionStatementsOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  return {
    /** Revokes up to five sign-in sessions. A revoked session can no longer be refreshed. Revoking a session that is already revoked succeeds. Each session must belong to the identity specified by principalArn, or to the caller if principalArn is omitted. Failures for individual sessions are returned in the errors list and do not fail the whole request. */
    batchRevokeSessions: bindOperation(batchRevokeSessionsOperation()),
    /** Creates a bearer token that represents your IAM credentials and can be used to access a supported AWS service. By default, the token is valid for 12 hours. */
    createBearerToken: bindOperation(createBearerTokenOperation()),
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
    /** Returns the details of a single sign-in session. The session must belong to the identity specified by principalArn, or to the caller if principalArn is omitted. A session that belongs to a different identity or account is reported as not found. */
    getSession: bindOperation(getSessionOperation()),
    /** Inspects the metadata and active state of an OAuth 2.0 access token or refresh token. Implements RFC 7662 OAuth 2.0 Token Introspection over a SigV4-authenticated endpoint. Returns the claims associated with a token issued by AWS Sign-In. */
    introspectOAuth2TokenWithIAM: bindOperation(
      introspectOAuth2TokenWithIAMOperation(),
    ),
    /** Retrieve all permission statements in the account's SignIn resource-based policy This call returns one page. Use listResourcePermissionStatementsPages to read subsequent pages. */
    listResourcePermissionStatements: bindOperation(
      listResourcePermissionStatementsOperationDefinition,
    ),
    /** Lists sign-in sessions for an IAM identity in your account. If you omit principalArn, the operation lists the caller's own sessions. Specify a user or role ARN to list that identity's sessions, or specify arn:aws:iam::{account-id}:* to list all sessions in the account. Filters are combined with a logical AND. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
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
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
  };
});
