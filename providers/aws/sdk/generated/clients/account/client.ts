import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AcceptPrimaryEmailUpdateRequest,
  AcceptPrimaryEmailUpdateResponseContent,
  AccessDeniedException,
  ConflictException,
  DeleteAlternateContactRequest,
  DisableRegionRequest,
  EnableRegionRequest,
  GetAccountInformationRequest,
  GetAccountInformationResponseContent,
  GetAlternateContactRequest,
  GetAlternateContactResponseContent,
  GetContactInformationRequest,
  GetContactInformationResponseContent,
  GetGovCloudAccountInformationRequest,
  GetGovCloudAccountInformationResponseContent,
  GetPrimaryEmailRequest,
  GetPrimaryEmailResponseContent,
  GetPrimaryEmailUpdateStatusRequest,
  GetPrimaryEmailUpdateStatusResponseContent,
  GetRegionOptStatusRequest,
  GetRegionOptStatusResponseContent,
  InternalServerException,
  ListRegionsRequest,
  ListRegionsResponseContent,
  PutAccountNameRequest,
  PutAlternateContactRequest,
  PutContactInformationRequest,
  ResourceNotFoundException,
  ResourceUnavailableException,
  SendPhoneNumberVerificationRequest,
  SendPhoneNumberVerificationResponseContent,
  StartPrimaryEmailUpdateRequest,
  StartPrimaryEmailUpdateResponseContent,
  TooManyRequestsException,
  ValidationException,
  VerifyPhoneNumberRequest,
  VerifyPhoneNumberResponseContent,
} from "./schemas.js";

export const accountService: AwsServiceDefinition = {
  service: "com.amazonaws.account#Account",
  version: "2021-02-01",
  protocol: "restJson1",
  signingName: "account",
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
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-global",
        ],
        url: "https://account.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://account.{region}.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://account.{region}.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://account.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://account.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account.{region}.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://account.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://account.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://account.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account.{region}.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account.{region}.amazonaws.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    fips: [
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
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-global",
        ],
        url: "https://account-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://account-fips.{region}.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://account-fips.{region}.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://account-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://account-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account-fips.{region}.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account-fips.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://account-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://account-fips.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://account-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account-fips.{region}.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-fips.{region}.amazonaws.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    dualStack: [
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
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-global",
        ],
        url: "https://account.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://account.{region}.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://account.{region}.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://account.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://account.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account.{region}.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account.{region}.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://account.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://account.{region}.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://account.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account.{region}.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account.{region}.api.amazonwebservices.eu",
        signingRegion: "eusc-de-east-1",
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
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-global",
        ],
        url: "https://account-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://account-fips.{region}.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://account-fips.{region}.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://account-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://account-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account-fips.{region}.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account-fips.{region}.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://account-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://account-fips.{region}.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://account-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account-fips.{region}.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-fips.{region}.api.amazonwebservices.eu",
        signingRegion: "eusc-de-east-1",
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

const accountErrors = {
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  InternalServerException: {
    name: "InternalServerException",
    fault: "server",
    httpStatus: 500,
    retryable: {},
    schema: InternalServerException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: {
      throttling: true,
    },
    schema: TooManyRequestsException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  ResourceUnavailableException: {
    name: "ResourceUnavailableException",
    fault: "client",
    httpStatus: 424,
    retryable: null,
    schema: ResourceUnavailableException,
  },
};

const acceptPrimaryEmailUpdateOperation = {
  name: "AcceptPrimaryEmailUpdate",
  method: "POST",
  path: "/acceptPrimaryEmailUpdate",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: AcceptPrimaryEmailUpdateRequest.mapFields(
      Fx.Struct.pick(["AccountId", "PrimaryEmail", "Otp"]),
    ),
  },
  input: AcceptPrimaryEmailUpdateRequest,
  output: AcceptPrimaryEmailUpdateResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.ConflictException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const deleteAlternateContactOperation = {
  name: "DeleteAlternateContact",
  method: "POST",
  path: "/deleteAlternateContact",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: DeleteAlternateContactRequest.mapFields(
      Fx.Struct.pick(["AccountId", "AlternateContactType"]),
    ),
  },
  input: DeleteAlternateContactRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const disableRegionOperation = {
  name: "DisableRegion",
  method: "POST",
  path: "/disableRegion",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: DisableRegionRequest.mapFields(
      Fx.Struct.pick(["AccountId", "RegionName"]),
    ),
  },
  input: DisableRegionRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.ConflictException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const enableRegionOperation = {
  name: "EnableRegion",
  method: "POST",
  path: "/enableRegion",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: EnableRegionRequest.mapFields(
      Fx.Struct.pick(["AccountId", "RegionName"]),
    ),
  },
  input: EnableRegionRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.ConflictException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getAccountInformationOperation = {
  name: "GetAccountInformation",
  method: "POST",
  path: "/getAccountInformation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetAccountInformationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ),
  },
  input: GetAccountInformationRequest,
  output: GetAccountInformationResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getAlternateContactOperation = {
  name: "GetAlternateContact",
  method: "POST",
  path: "/getAlternateContact",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetAlternateContactRequest.mapFields(
      Fx.Struct.pick(["AccountId", "AlternateContactType"]),
    ),
  },
  input: GetAlternateContactRequest,
  output: GetAlternateContactResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getContactInformationOperation = {
  name: "GetContactInformation",
  method: "POST",
  path: "/getContactInformation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetContactInformationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ),
  },
  input: GetContactInformationRequest,
  output: GetContactInformationResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getGovCloudAccountInformationOperation = {
  name: "GetGovCloudAccountInformation",
  method: "POST",
  path: "/getGovCloudAccountInformation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetGovCloudAccountInformationRequest.mapFields(
      Fx.Struct.pick(["StandardAccountId"]),
    ),
  },
  input: GetGovCloudAccountInformationRequest,
  output: GetGovCloudAccountInformationResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.ResourceUnavailableException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getPrimaryEmailOperation = {
  name: "GetPrimaryEmail",
  method: "POST",
  path: "/getPrimaryEmail",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetPrimaryEmailRequest.mapFields(Fx.Struct.pick(["AccountId"])),
  },
  input: GetPrimaryEmailRequest,
  output: GetPrimaryEmailResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getPrimaryEmailUpdateStatusOperation = {
  name: "GetPrimaryEmailUpdateStatus",
  method: "POST",
  path: "/getPrimaryEmailUpdateStatus",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetPrimaryEmailUpdateStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ),
  },
  input: GetPrimaryEmailUpdateStatusRequest,
  output: GetPrimaryEmailUpdateStatusResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const getRegionOptStatusOperation = {
  name: "GetRegionOptStatus",
  method: "POST",
  path: "/getRegionOptStatus",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetRegionOptStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId", "RegionName"]),
    ),
  },
  input: GetRegionOptStatusRequest,
  output: GetRegionOptStatusResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const listRegionsOperation = {
  name: "ListRegions",
  method: "POST",
  path: "/listRegions",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "Regions",
  },
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: ListRegionsRequest.mapFields(
      Fx.Struct.pick([
        "AccountId",
        "NextToken",
        "MaxResults",
        "RegionOptStatusContains",
      ]),
    ),
  },
  input: ListRegionsRequest,
  output: ListRegionsResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const putAccountNameOperation = {
  name: "PutAccountName",
  method: "POST",
  path: "/putAccountName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: PutAccountNameRequest.mapFields(
      Fx.Struct.pick(["AccountId", "AccountName"]),
    ),
  },
  input: PutAccountNameRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const putAlternateContactOperation = {
  name: "PutAlternateContact",
  method: "POST",
  path: "/putAlternateContact",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: PutAlternateContactRequest.mapFields(
      Fx.Struct.pick([
        "AccountId",
        "Title",
        "PhoneNumber",
        "AlternateContactType",
        "EmailAddress",
        "Name",
      ]),
    ),
  },
  input: PutAlternateContactRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const putContactInformationOperation = {
  name: "PutContactInformation",
  method: "POST",
  path: "/putContactInformation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: PutContactInformationRequest.mapFields(
      Fx.Struct.pick(["AccountId", "ContactInformation"]),
    ),
  },
  input: PutContactInformationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.InternalServerException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const sendPhoneNumberVerificationOperation = {
  name: "SendPhoneNumberVerification",
  method: "POST",
  path: "/sendPhoneNumberVerification",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: SendPhoneNumberVerificationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ),
  },
  input: SendPhoneNumberVerificationRequest,
  output: SendPhoneNumberVerificationResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.ConflictException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const startPrimaryEmailUpdateOperation = {
  name: "StartPrimaryEmailUpdate",
  method: "POST",
  path: "/startPrimaryEmailUpdate",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: StartPrimaryEmailUpdateRequest.mapFields(
      Fx.Struct.pick(["AccountId", "PrimaryEmail"]),
    ),
  },
  input: StartPrimaryEmailUpdateRequest,
  output: StartPrimaryEmailUpdateResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.ConflictException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

const verifyPhoneNumberOperation = {
  name: "VerifyPhoneNumber",
  method: "POST",
  path: "/verifyPhoneNumber",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: VerifyPhoneNumberRequest.mapFields(
      Fx.Struct.pick(["AccountId", "Otp"]),
    ),
  },
  input: VerifyPhoneNumberRequest,
  output: VerifyPhoneNumberResponseContent,
  errors: [
    accountErrors.AccessDeniedException,
    accountErrors.ConflictException,
    accountErrors.InternalServerException,
    accountErrors.ResourceNotFoundException,
    accountErrors.TooManyRequestsException,
    accountErrors.ValidationException,
  ],
} as const;

/** The makeAccountClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAccountClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(accountService);
  const bindOperationPages = aws.bindOperationPages(accountService);
  return {
    /** Accepts the request that originated from StartPrimaryEmailUpdate to update the primary email address (also known as the root user email address) for the specified account. */
    acceptPrimaryEmailUpdate: bindOperation(acceptPrimaryEmailUpdateOperation),
    /** Deletes the specified alternate contact from an Amazon Web Services account. Success means AWS accepted the request. */
    deleteAlternateContact: bindOperation(deleteAlternateContactOperation),
    /** Disables (opts-out) a particular Region for an account. Success means AWS accepted the request. */
    disableRegion: bindOperation(disableRegionOperation),
    /** Enables (opts-in) a particular Region for an account. Success means AWS accepted the request. */
    enableRegion: bindOperation(enableRegionOperation),
    /** Retrieves information about the specified account including its account name, account ID, account creation date and time, and account state. To use this API, an IAM user or role must have the account:GetAccountInformation IAM permission. */
    getAccountInformation: bindOperation(getAccountInformationOperation),
    /** Retrieves the specified alternate contact attached to an Amazon Web Services account. */
    getAlternateContact: bindOperation(getAlternateContactOperation),
    /** Retrieves the primary contact information of an Amazon Web Services account. */
    getContactInformation: bindOperation(getContactInformationOperation),
    /** Retrieves information about the GovCloud account linked to the specified standard account (if it exists) including the GovCloud account ID and state. To use this API, an IAM user or role must have the account:GetGovCloudAccountInformation IAM permission. */
    getGovCloudAccountInformation: bindOperation(
      getGovCloudAccountInformationOperation,
    ),
    /** Retrieves the primary email address for the specified account. */
    getPrimaryEmail: bindOperation(getPrimaryEmailOperation),
    /** Retrieves the status of the most recent primary email update for the specified account. For complete details about how to update the primary email address, see Update the primary email address for your AWS account. */
    getPrimaryEmailUpdateStatus: bindOperation(
      getPrimaryEmailUpdateStatusOperation,
    ),
    /** Retrieves the opt-in status of a particular Region. */
    getRegionOptStatus: bindOperation(getRegionOptStatusOperation),
    /** Lists all the Regions for a given account and their respective opt-in statuses. Optionally, this list can be filtered by the region-opt-status-contains parameter. This call returns one page. Use listRegionsPages to read subsequent pages. */
    listRegions: bindOperation(listRegionsOperation),
    /** Updates the account name of the specified account. To use this API, IAM principals must have the account:PutAccountName IAM permission. Success means AWS accepted the request. */
    putAccountName: bindOperation(putAccountNameOperation),
    /** Modifies the specified alternate contact attached to an Amazon Web Services account. Success means AWS accepted the request. */
    putAlternateContact: bindOperation(putAlternateContactOperation),
    /** Updates the primary contact information of an Amazon Web Services account. Success means AWS accepted the request. */
    putContactInformation: bindOperation(putContactInformationOperation),
    /** Sends a one-time passcode to the phone number in the primary contact information of an Amazon Web Services account. Use VerifyPhoneNumber to submit the passcode and complete the verification. */
    sendPhoneNumberVerification: bindOperation(
      sendPhoneNumberVerificationOperation,
    ),
    /** Starts the process to update the primary email address for the specified account. */
    startPrimaryEmailUpdate: bindOperation(startPrimaryEmailUpdateOperation),
    /** Verifies the phone number in the primary contact information of an Amazon Web Services account by submitting the one-time passcode that SendPhoneNumberVerification sent to that phone number. */
    verifyPhoneNumber: bindOperation(verifyPhoneNumberOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegionsPages: bindOperationPages(listRegionsOperation),
  };
});
