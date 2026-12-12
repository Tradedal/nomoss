import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

export const accountService: AwsServiceDefinition = {
  service: "com.amazonaws.account#Account",
  version: "2021-02-01",
  protocol: "restJson1",
  signingName: "account",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://account.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://account.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://account.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://account.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://account.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://account-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://account-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://account-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://account-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://account-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://account.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://account.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://account.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://account.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://account.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://account-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://account-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://account-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://account-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://account-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://account-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://account-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://account-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://account-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-fips.{region}.api.amazonwebservices.eu",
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

const accountErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const accountErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const accountErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas.InternalServerException,
};

const accountErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const accountErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {
    throttling: true,
  },
  schema: Schemas.TooManyRequestsException,
};

const accountErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const accountErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas.ResourceUnavailableException,
};

const acceptPrimaryEmailUpdateOperation = () =>
  ({
    name: "AcceptPrimaryEmailUpdate",
    method: "POST",
    path: "/acceptPrimaryEmailUpdate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.AcceptPrimaryEmailUpdateRequest.mapFields(
        FxStruct.pick(["AccountId", "PrimaryEmail", "Otp"]),
      ),
    },
    input: Schemas.AcceptPrimaryEmailUpdateRequest,
    output: Schemas.AcceptPrimaryEmailUpdateResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const deleteAlternateContactOperation = () =>
  ({
    name: "DeleteAlternateContact",
    method: "POST",
    path: "/deleteAlternateContact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.DeleteAlternateContactRequest.mapFields(
        FxStruct.pick(["AccountId", "AlternateContactType"]),
      ),
    },
    input: Schemas.DeleteAlternateContactRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const disableRegionOperation = () =>
  ({
    name: "DisableRegion",
    method: "POST",
    path: "/disableRegion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.DisableRegionRequest.mapFields(
        FxStruct.pick(["AccountId", "RegionName"]),
      ),
    },
    input: Schemas.DisableRegionRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const enableRegionOperation = () =>
  ({
    name: "EnableRegion",
    method: "POST",
    path: "/enableRegion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.EnableRegionRequest.mapFields(
        FxStruct.pick(["AccountId", "RegionName"]),
      ),
    },
    input: Schemas.EnableRegionRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getAccountInformationOperation = () =>
  ({
    name: "GetAccountInformation",
    method: "POST",
    path: "/getAccountInformation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetAccountInformationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ),
    },
    input: Schemas.GetAccountInformationRequest,
    output: Schemas.GetAccountInformationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getAlternateContactOperation = () =>
  ({
    name: "GetAlternateContact",
    method: "POST",
    path: "/getAlternateContact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetAlternateContactRequest.mapFields(
        FxStruct.pick(["AccountId", "AlternateContactType"]),
      ),
    },
    input: Schemas.GetAlternateContactRequest,
    output: Schemas.GetAlternateContactResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getContactInformationOperation = () =>
  ({
    name: "GetContactInformation",
    method: "POST",
    path: "/getContactInformation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetContactInformationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ),
    },
    input: Schemas.GetContactInformationRequest,
    output: Schemas.GetContactInformationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getGovCloudAccountInformationOperation = () =>
  ({
    name: "GetGovCloudAccountInformation",
    method: "POST",
    path: "/getGovCloudAccountInformation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetGovCloudAccountInformationRequest.mapFields(
        FxStruct.pick(["StandardAccountId"]),
      ),
    },
    input: Schemas.GetGovCloudAccountInformationRequest,
    output: Schemas.GetGovCloudAccountInformationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorResourceUnavailableException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getPrimaryEmailOperation = () =>
  ({
    name: "GetPrimaryEmail",
    method: "POST",
    path: "/getPrimaryEmail",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetPrimaryEmailRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ),
    },
    input: Schemas.GetPrimaryEmailRequest,
    output: Schemas.GetPrimaryEmailResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getPrimaryEmailUpdateStatusOperation = () =>
  ({
    name: "GetPrimaryEmailUpdateStatus",
    method: "POST",
    path: "/getPrimaryEmailUpdateStatus",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetPrimaryEmailUpdateStatusRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ),
    },
    input: Schemas.GetPrimaryEmailUpdateStatusRequest,
    output: Schemas.GetPrimaryEmailUpdateStatusResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getRegionOptStatusOperation = () =>
  ({
    name: "GetRegionOptStatus",
    method: "POST",
    path: "/getRegionOptStatus",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetRegionOptStatusRequest.mapFields(
        FxStruct.pick(["AccountId", "RegionName"]),
      ),
    },
    input: Schemas.GetRegionOptStatusRequest,
    output: Schemas.GetRegionOptStatusResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const listRegionsOperation = () =>
  ({
    name: "ListRegions",
    method: "POST",
    path: "/listRegions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.ListRegionsRequest.mapFields(
        FxStruct.pick([
          "AccountId",
          "NextToken",
          "MaxResults",
          "RegionOptStatusContains",
        ]),
      ),
    },
    input: Schemas.ListRegionsRequest,
    output: Schemas.ListRegionsResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const putAccountNameOperation = () =>
  ({
    name: "PutAccountName",
    method: "POST",
    path: "/putAccountName",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.PutAccountNameRequest.mapFields(
        FxStruct.pick(["AccountId", "AccountName"]),
      ),
    },
    input: Schemas.PutAccountNameRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const putAlternateContactOperation = () =>
  ({
    name: "PutAlternateContact",
    method: "POST",
    path: "/putAlternateContact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.PutAlternateContactRequest.mapFields(
        FxStruct.pick([
          "AccountId",
          "Title",
          "PhoneNumber",
          "AlternateContactType",
          "EmailAddress",
          "Name",
        ]),
      ),
    },
    input: Schemas.PutAlternateContactRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const putContactInformationOperation = () =>
  ({
    name: "PutContactInformation",
    method: "POST",
    path: "/putContactInformation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.PutContactInformationRequest.mapFields(
        FxStruct.pick(["AccountId", "ContactInformation"]),
      ),
    },
    input: Schemas.PutContactInformationRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const sendPhoneNumberVerificationOperation = () =>
  ({
    name: "SendPhoneNumberVerification",
    method: "POST",
    path: "/sendPhoneNumberVerification",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.SendPhoneNumberVerificationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ),
    },
    input: Schemas.SendPhoneNumberVerificationRequest,
    output: Schemas.SendPhoneNumberVerificationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const startPrimaryEmailUpdateOperation = () =>
  ({
    name: "StartPrimaryEmailUpdate",
    method: "POST",
    path: "/startPrimaryEmailUpdate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.StartPrimaryEmailUpdateRequest.mapFields(
        FxStruct.pick(["AccountId", "PrimaryEmail"]),
      ),
    },
    input: Schemas.StartPrimaryEmailUpdateRequest,
    output: Schemas.StartPrimaryEmailUpdateResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const verifyPhoneNumberOperation = () =>
  ({
    name: "VerifyPhoneNumber",
    method: "POST",
    path: "/verifyPhoneNumber",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.VerifyPhoneNumberRequest.mapFields(
        FxStruct.pick(["AccountId", "Otp"]),
      ),
    },
    input: Schemas.VerifyPhoneNumberRequest,
    output: Schemas.VerifyPhoneNumberResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

/** Accepts the request that originated from StartPrimaryEmailUpdate to update the primary email address (also known as the root user email address) for the specified account. */
export const makeAcceptPrimaryEmailUpdate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(acceptPrimaryEmailUpdateOperation()),
  );

/** Deletes the specified alternate contact from an Amazon Web Services account. Success means AWS accepted the request. */
export const makeDeleteAlternateContact = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(deleteAlternateContactOperation()),
  );

/** Disables (opts-out) a particular Region for an account. Success means AWS accepted the request. */
export const makeDisableRegion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(disableRegionOperation()),
  );

/** Enables (opts-in) a particular Region for an account. Success means AWS accepted the request. */
export const makeEnableRegion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(enableRegionOperation()),
  );

/** Retrieves information about the specified account including its account name, account ID, account creation date and time, and account state. To use this API, an IAM user or role must have the account:GetAccountInformation IAM permission. */
export const makeGetAccountInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getAccountInformationOperation()),
  );

/** Retrieves the specified alternate contact attached to an Amazon Web Services account. */
export const makeGetAlternateContact = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getAlternateContactOperation()),
  );

/** Retrieves the primary contact information of an Amazon Web Services account. */
export const makeGetContactInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getContactInformationOperation()),
  );

/** Retrieves information about the GovCloud account linked to the specified standard account (if it exists) including the GovCloud account ID and state. To use this API, an IAM user or role must have the account:GetGovCloudAccountInformation IAM permission. */
export const makeGetGovCloudAccountInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getGovCloudAccountInformationOperation()),
  );

/** Retrieves the primary email address for the specified account. */
export const makeGetPrimaryEmail = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getPrimaryEmailOperation()),
  );

/** Retrieves the status of the most recent primary email update for the specified account. For complete details about how to update the primary email address, see Update the primary email address for your AWS account. */
export const makeGetPrimaryEmailUpdateStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getPrimaryEmailUpdateStatusOperation()),
  );

/** Retrieves the opt-in status of a particular Region. */
export const makeGetRegionOptStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(getRegionOptStatusOperation()),
  );

/** Lists all the Regions for a given account and their respective opt-in statuses. Optionally, this list can be filtered by the region-opt-status-contains parameter. This call returns one page. Use listRegionsPages to read subsequent pages. */
export const makeListRegions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(listRegionsOperation()),
  );

/** Updates the account name of the specified account. To use this API, IAM principals must have the account:PutAccountName IAM permission. Success means AWS accepted the request. */
export const makePutAccountName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(putAccountNameOperation()),
  );

/** Modifies the specified alternate contact attached to an Amazon Web Services account. Success means AWS accepted the request. */
export const makePutAlternateContact = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(putAlternateContactOperation()),
  );

/** Updates the primary contact information of an Amazon Web Services account. Success means AWS accepted the request. */
export const makePutContactInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(putContactInformationOperation()),
  );

/** Sends a one-time passcode to the phone number in the primary contact information of an Amazon Web Services account. Use VerifyPhoneNumber to submit the passcode and complete the verification. */
export const makeSendPhoneNumberVerification = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(sendPhoneNumberVerificationOperation()),
  );

/** Starts the process to update the primary email address for the specified account. */
export const makeStartPrimaryEmailUpdate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(startPrimaryEmailUpdateOperation()),
  );

/** Verifies the phone number in the primary contact information of an Amazon Web Services account by submitting the one-time passcode that SendPhoneNumberVerification sent to that phone number. */
export const makeVerifyPhoneNumber = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(accountService)(verifyPhoneNumberOperation()),
  );

/** The makeAccountClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAccountClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(accountService);
    const bindOperationPages = aws.bindOperationPages(accountService);
    const listRegionsOperationDefinition = listRegionsOperation();
    return {
      /** Accepts the request that originated from StartPrimaryEmailUpdate to update the primary email address (also known as the root user email address) for the specified account. */
      acceptPrimaryEmailUpdate: bindOperation(
        acceptPrimaryEmailUpdateOperation(),
      ),
      /** Deletes the specified alternate contact from an Amazon Web Services account. Success means AWS accepted the request. */
      deleteAlternateContact: bindOperation(deleteAlternateContactOperation()),
      /** Disables (opts-out) a particular Region for an account. Success means AWS accepted the request. */
      disableRegion: bindOperation(disableRegionOperation()),
      /** Enables (opts-in) a particular Region for an account. Success means AWS accepted the request. */
      enableRegion: bindOperation(enableRegionOperation()),
      /** Retrieves information about the specified account including its account name, account ID, account creation date and time, and account state. To use this API, an IAM user or role must have the account:GetAccountInformation IAM permission. */
      getAccountInformation: bindOperation(getAccountInformationOperation()),
      /** Retrieves the specified alternate contact attached to an Amazon Web Services account. */
      getAlternateContact: bindOperation(getAlternateContactOperation()),
      /** Retrieves the primary contact information of an Amazon Web Services account. */
      getContactInformation: bindOperation(getContactInformationOperation()),
      /** Retrieves information about the GovCloud account linked to the specified standard account (if it exists) including the GovCloud account ID and state. To use this API, an IAM user or role must have the account:GetGovCloudAccountInformation IAM permission. */
      getGovCloudAccountInformation: bindOperation(
        getGovCloudAccountInformationOperation(),
      ),
      /** Retrieves the primary email address for the specified account. */
      getPrimaryEmail: bindOperation(getPrimaryEmailOperation()),
      /** Retrieves the status of the most recent primary email update for the specified account. For complete details about how to update the primary email address, see Update the primary email address for your AWS account. */
      getPrimaryEmailUpdateStatus: bindOperation(
        getPrimaryEmailUpdateStatusOperation(),
      ),
      /** Retrieves the opt-in status of a particular Region. */
      getRegionOptStatus: bindOperation(getRegionOptStatusOperation()),
      /** Lists all the Regions for a given account and their respective opt-in statuses. Optionally, this list can be filtered by the region-opt-status-contains parameter. This call returns one page. Use listRegionsPages to read subsequent pages. */
      listRegions: bindOperation(listRegionsOperationDefinition),
      /** Updates the account name of the specified account. To use this API, IAM principals must have the account:PutAccountName IAM permission. Success means AWS accepted the request. */
      putAccountName: bindOperation(putAccountNameOperation()),
      /** Modifies the specified alternate contact attached to an Amazon Web Services account. Success means AWS accepted the request. */
      putAlternateContact: bindOperation(putAlternateContactOperation()),
      /** Updates the primary contact information of an Amazon Web Services account. Success means AWS accepted the request. */
      putContactInformation: bindOperation(putContactInformationOperation()),
      /** Sends a one-time passcode to the phone number in the primary contact information of an Amazon Web Services account. Use VerifyPhoneNumber to submit the passcode and complete the verification. */
      sendPhoneNumberVerification: bindOperation(
        sendPhoneNumberVerificationOperation(),
      ),
      /** Starts the process to update the primary email address for the specified account. */
      startPrimaryEmailUpdate: bindOperation(
        startPrimaryEmailUpdateOperation(),
      ),
      /** Verifies the phone number in the primary contact information of an Amazon Web Services account by submitting the one-time passcode that SendPhoneNumberVerification sent to that phone number. */
      verifyPhoneNumber: bindOperation(verifyPhoneNumberOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegionsPages: bindOperationPages(listRegionsOperationDefinition),
    };
  },
);
