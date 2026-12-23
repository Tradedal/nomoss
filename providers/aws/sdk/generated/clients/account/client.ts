import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AcceptPrimaryEmailUpdateRequest,
  AcceptPrimaryEmailUpdateResponseContent,
  AccessDeniedException,
  ConflictException,
  DeleteAlternateContactRequest,
  DeleteMpaConfigurationRequest,
  DeleteMpaConfigurationResponseContent,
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
  GetMpaConfigurationRequest,
  GetMpaConfigurationResponseContent,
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
  PutMpaConfigurationRequest,
  PutMpaConfigurationResponseContent,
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
  schema: AccessDeniedException,
};

const accountErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const accountErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const accountErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const accountErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {
    throttling: true,
  },
  schema: TooManyRequestsException,
};

const accountErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const accountErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: ResourceUnavailableException,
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
      payload: AcceptPrimaryEmailUpdateRequest.mapFields(
        pick(["AccountId", "RequesterComment", "PrimaryEmail", "Otp"]),
      ),
    },
    input: AcceptPrimaryEmailUpdateRequest,
    output: AcceptPrimaryEmailUpdateResponseContent,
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
      payload: DeleteAlternateContactRequest.mapFields(
        pick(["AccountId", "AlternateContactType"]),
      ),
    },
    input: DeleteAlternateContactRequest,
    output: Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const deleteMpaConfigurationOperation = () =>
  ({
    name: "DeleteMpaConfiguration",
    method: "POST",
    path: "/deleteMpaConfiguration",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: DeleteMpaConfigurationRequest.mapFields(
        pick(["RequesterComment", "ClientToken"]),
      ),
    },
    input: DeleteMpaConfigurationRequest,
    output: DeleteMpaConfigurationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
      accountErrorInternalServerException,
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
      payload: DisableRegionRequest.mapFields(
        pick(["AccountId", "RegionName"]),
      ),
    },
    input: DisableRegionRequest,
    output: Empty(200),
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
      payload: EnableRegionRequest.mapFields(pick(["AccountId", "RegionName"])),
    },
    input: EnableRegionRequest,
    output: Empty(200),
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
      payload: GetAccountInformationRequest.mapFields(pick(["AccountId"])),
    },
    input: GetAccountInformationRequest,
    output: GetAccountInformationResponseContent,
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
      payload: GetAlternateContactRequest.mapFields(
        pick(["AccountId", "AlternateContactType"]),
      ),
    },
    input: GetAlternateContactRequest,
    output: GetAlternateContactResponseContent,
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
      payload: GetContactInformationRequest.mapFields(pick(["AccountId"])),
    },
    input: GetContactInformationRequest,
    output: GetContactInformationResponseContent,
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
      payload: GetGovCloudAccountInformationRequest.mapFields(
        pick(["StandardAccountId"]),
      ),
    },
    input: GetGovCloudAccountInformationRequest,
    output: GetGovCloudAccountInformationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorResourceNotFoundException,
      accountErrorResourceUnavailableException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const getMpaConfigurationOperation = () =>
  ({
    name: "GetMpaConfiguration",
    method: "POST",
    path: "/getMpaConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetMpaConfigurationRequest,
    output: GetMpaConfigurationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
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
      payload: GetPrimaryEmailRequest.mapFields(pick(["AccountId"])),
    },
    input: GetPrimaryEmailRequest,
    output: GetPrimaryEmailResponseContent,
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
      payload: GetPrimaryEmailUpdateStatusRequest.mapFields(
        pick(["AccountId"]),
      ),
    },
    input: GetPrimaryEmailUpdateStatusRequest,
    output: GetPrimaryEmailUpdateStatusResponseContent,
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
      payload: GetRegionOptStatusRequest.mapFields(
        pick(["AccountId", "RegionName"]),
      ),
    },
    input: GetRegionOptStatusRequest,
    output: GetRegionOptStatusResponseContent,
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
      payload: ListRegionsRequest.mapFields(
        pick([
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
      payload: PutAccountNameRequest.mapFields(
        pick(["AccountId", "AccountName"]),
      ),
    },
    input: PutAccountNameRequest,
    output: Empty(200),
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
      payload: PutAlternateContactRequest.mapFields(
        pick([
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
    output: Empty(200),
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
      payload: PutContactInformationRequest.mapFields(
        pick(["AccountId", "ContactInformation"]),
      ),
    },
    input: PutContactInformationRequest,
    output: Empty(200),
    errors: [
      accountErrorAccessDeniedException,
      accountErrorInternalServerException,
      accountErrorTooManyRequestsException,
      accountErrorValidationException,
    ],
  }) as const;

const putMpaConfigurationOperation = () =>
  ({
    name: "PutMpaConfiguration",
    method: "POST",
    path: "/putMpaConfiguration",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: PutMpaConfigurationRequest.mapFields(
        pick([
          "RequesterComment",
          "ProtectedActionsVersion",
          "ClientToken",
          "MpaApprovalTeamArn",
        ]),
      ),
    },
    input: PutMpaConfigurationRequest,
    output: PutMpaConfigurationResponseContent,
    errors: [
      accountErrorAccessDeniedException,
      accountErrorConflictException,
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
      payload: SendPhoneNumberVerificationRequest.mapFields(
        pick(["AccountId"]),
      ),
    },
    input: SendPhoneNumberVerificationRequest,
    output: SendPhoneNumberVerificationResponseContent,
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
      payload: StartPrimaryEmailUpdateRequest.mapFields(
        pick(["AccountId", "PrimaryEmail"]),
      ),
    },
    input: StartPrimaryEmailUpdateRequest,
    output: StartPrimaryEmailUpdateResponseContent,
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
      payload: VerifyPhoneNumberRequest.mapFields(pick(["AccountId", "Otp"])),
    },
    input: VerifyPhoneNumberRequest,
    output: VerifyPhoneNumberResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(acceptPrimaryEmailUpdateOperation()),
  );

/** Deletes the specified alternate contact from an Amazon Web Services account. Success means AWS accepted the request. */
export const makeDeleteAlternateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(deleteAlternateContactOperation()),
  );

/** Removes multi-party approval from the calling management account. This operation starts an approval session for the currently associated team and returns an HTTP 202 response. Multi-party approval stays in effect for your account until the team approves the session. */
export const makeDeleteMpaConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(deleteMpaConfigurationOperation()),
  );

/** Disables (opts-out) a particular Region for an account. Success means AWS accepted the request. */
export const makeDisableRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(disableRegionOperation()),
  );

/** Enables (opts-in) a particular Region for an account. Success means AWS accepted the request. */
export const makeEnableRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(enableRegionOperation()),
  );

/** Retrieves information about the specified account including its account name, account ID, account creation date and time, and account state. To use this API, an IAM user or role must have the account:GetAccountInformation IAM permission. */
export const makeGetAccountInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getAccountInformationOperation()),
  );

/** Retrieves the specified alternate contact attached to an Amazon Web Services account. */
export const makeGetAlternateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getAlternateContactOperation()),
  );

/** Retrieves the primary contact information of an Amazon Web Services account. */
export const makeGetContactInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getContactInformationOperation()),
  );

/** Retrieves information about the GovCloud account linked to the specified standard account (if it exists) including the GovCloud account ID and state. To use this API, an IAM user or role must have the account:GetGovCloudAccountInformation IAM permission. */
export const makeGetGovCloudAccountInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getGovCloudAccountInformationOperation()),
  );

/** Returns the multi-party approval configuration of the calling account, which must be the management account of an organization. A call from any other account returns an AccessDeniedException. */
export const makeGetMpaConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getMpaConfigurationOperation()),
  );

/** Retrieves the primary email address for the specified account. */
export const makeGetPrimaryEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getPrimaryEmailOperation()),
  );

/** Retrieves the status of the most recent primary email update for the specified account. For more information about updating the primary email address, see Update the primary email address for your AWS account. */
export const makeGetPrimaryEmailUpdateStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getPrimaryEmailUpdateStatusOperation()),
  );

/** Retrieves the opt-in status of a particular Region. */
export const makeGetRegionOptStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(getRegionOptStatusOperation()),
  );

/** Lists all the Regions for a given account and their respective opt-in statuses. Optionally, this list can be filtered by the region-opt-status-contains parameter. This call returns one page. Use listRegionsPages to read subsequent pages. */
export const makeListRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(listRegionsOperation()),
  );

/** Updates the account name of the specified account. To use this API, IAM principals must have the account:PutAccountName IAM permission. Success means AWS accepted the request. */
export const makePutAccountName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(putAccountNameOperation()),
  );

/** Modifies the specified alternate contact attached to an Amazon Web Services account. Success means AWS accepted the request. */
export const makePutAlternateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(putAlternateContactOperation()),
  );

/** Updates the primary contact information of an Amazon Web Services account. Success means AWS accepted the request. */
export const makePutContactInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(putContactInformationOperation()),
  );

/** Enables multi-party approval for the calling management account, or changes its approval team. The operation starts the required approval sessions and returns an HTTP 202 response. The change takes effect only after every session is approved. */
export const makePutMpaConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(putMpaConfigurationOperation()),
  );

/** Sends a one-time passcode (OTP) by SMS to the primary contact phone number that is currently associated with the specified Amazon Web Services account, to begin verifying that phone number. You do not supply a phone number in the request; the operation uses the number currently on file for the account. To use this operation, you must have the account:SendPhoneNumberVerification IAM permission. After the code is delivered, call VerifyPhoneNumber with that code to complete verification. */
export const makeSendPhoneNumberVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(sendPhoneNumberVerificationOperation()),
  );

/** Starts the process to update the primary email address for the specified account. */
export const makeStartPrimaryEmailUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(startPrimaryEmailUpdateOperation()),
  );

/** Completes verification of the primary contact phone number for the specified Amazon Web Services account by submitting the one-time passcode (OTP) that was delivered by SendPhoneNumberVerification. You do not supply a phone number in the request; the operation verifies the number that the code was sent to. To use this operation, you must have the account:VerifyPhoneNumber IAM permission. */
export const makeVerifyPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountService)(verifyPhoneNumberOperation()),
  );

/** The makeAccountClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAccountClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Removes multi-party approval from the calling management account. This operation starts an approval session for the currently associated team and returns an HTTP 202 response. Multi-party approval stays in effect for your account until the team approves the session. */
    deleteMpaConfiguration: bindOperation(deleteMpaConfigurationOperation()),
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
    /** Returns the multi-party approval configuration of the calling account, which must be the management account of an organization. A call from any other account returns an AccessDeniedException. */
    getMpaConfiguration: bindOperation(getMpaConfigurationOperation()),
    /** Retrieves the primary email address for the specified account. */
    getPrimaryEmail: bindOperation(getPrimaryEmailOperation()),
    /** Retrieves the status of the most recent primary email update for the specified account. For more information about updating the primary email address, see Update the primary email address for your AWS account. */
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
    /** Enables multi-party approval for the calling management account, or changes its approval team. The operation starts the required approval sessions and returns an HTTP 202 response. The change takes effect only after every session is approved. */
    putMpaConfiguration: bindOperation(putMpaConfigurationOperation()),
    /** Sends a one-time passcode (OTP) by SMS to the primary contact phone number that is currently associated with the specified Amazon Web Services account, to begin verifying that phone number. You do not supply a phone number in the request; the operation uses the number currently on file for the account. To use this operation, you must have the account:SendPhoneNumberVerification IAM permission. After the code is delivered, call VerifyPhoneNumber with that code to complete verification. */
    sendPhoneNumberVerification: bindOperation(
      sendPhoneNumberVerificationOperation(),
    ),
    /** Starts the process to update the primary email address for the specified account. */
    startPrimaryEmailUpdate: bindOperation(startPrimaryEmailUpdateOperation()),
    /** Completes verification of the primary contact phone number for the specified Amazon Web Services account by submitting the one-time passcode (OTP) that was delivered by SendPhoneNumberVerification. You do not supply a phone number in the request; the operation verifies the number that the code was sent to. To use this operation, you must have the account:VerifyPhoneNumber IAM permission. */
    verifyPhoneNumber: bindOperation(verifyPhoneNumberOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegionsPages: bindOperationPages(listRegionsOperationDefinition),
  };
});
