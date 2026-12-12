import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const organizationsService: AwsServiceDefinition = {
  service: "com.amazonaws.organizations#AWSOrganizationsV20161128",
  version: "2016-11-28",
  protocol: "awsJson1_1",
  signingName: "organizations",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://organizations.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://organizations.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://organizations.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://organizations.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://organizations.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://organizations.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://organizations.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://organizations-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://organizations-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://organizations.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://organizations.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://organizations-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://organizations-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://organizations-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://organizations-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://organizations.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://organizations.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://organizations.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://organizations.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://organizations.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://organizations.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://organizations.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://organizations-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://organizations-fips.{region}.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://organizations.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://organizations.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://organizations-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://organizations-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://organizations-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://organizations-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations-fips.{region}.api.amazonwebservices.eu",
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

const organizationsErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas.InvalidInputException,
};

const organizationsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const organizationsErrorAccessDeniedForDependencyException = {
  name: "AccessDeniedForDependencyException",
  retryable: null,
  schema: Schemas.AccessDeniedForDependencyException,
};

const organizationsErrorAWSOrganizationsNotInUseException = {
  name: "AWSOrganizationsNotInUseException",
  retryable: null,
  schema: Schemas.AWSOrganizationsNotInUseException,
};

const organizationsErrorHandshakeNotFoundException = {
  name: "HandshakeNotFoundException",
  retryable: null,
  schema: Schemas.HandshakeNotFoundException,
};

const organizationsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const organizationsErrorConstraintViolationException = {
  name: "ConstraintViolationException",
  retryable: null,
  schema: Schemas.ConstraintViolationException,
};

const organizationsErrorHandshakeAlreadyInStateException = {
  name: "HandshakeAlreadyInStateException",
  retryable: null,
  schema: Schemas.HandshakeAlreadyInStateException,
};

const organizationsErrorHandshakeConstraintViolationException = {
  name: "HandshakeConstraintViolationException",
  retryable: null,
  schema: Schemas.HandshakeConstraintViolationException,
};

const organizationsErrorInvalidHandshakeTransitionException = {
  name: "InvalidHandshakeTransitionException",
  retryable: null,
  schema: Schemas.InvalidHandshakeTransitionException,
};

const organizationsErrorMasterCannotLeaveOrganizationException = {
  name: "MasterCannotLeaveOrganizationException",
  retryable: null,
  schema: Schemas.MasterCannotLeaveOrganizationException,
};

const organizationsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const organizationsErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas.ServiceException,
};

const organizationsErrorPolicyChangesInProgressException = {
  name: "PolicyChangesInProgressException",
  retryable: null,
  schema: Schemas.PolicyChangesInProgressException,
};

const organizationsErrorUnsupportedAPIEndpointException = {
  name: "UnsupportedAPIEndpointException",
  retryable: null,
  schema: Schemas.UnsupportedAPIEndpointException,
};

const organizationsErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: Schemas.PolicyNotFoundException,
};

const organizationsErrorTargetNotFoundException = {
  name: "TargetNotFoundException",
  retryable: null,
  schema: Schemas.TargetNotFoundException,
};

const organizationsErrorDuplicatePolicyAttachmentException = {
  name: "DuplicatePolicyAttachmentException",
  retryable: null,
  schema: Schemas.DuplicatePolicyAttachmentException,
};

const organizationsErrorPolicyTypeNotEnabledException = {
  name: "PolicyTypeNotEnabledException",
  retryable: null,
  schema: Schemas.PolicyTypeNotEnabledException,
};

const organizationsErrorAccountNotFoundException = {
  name: "AccountNotFoundException",
  retryable: null,
  schema: Schemas.AccountNotFoundException,
};

const organizationsErrorAccountAlreadyClosedException = {
  name: "AccountAlreadyClosedException",
  retryable: null,
  schema: Schemas.AccountAlreadyClosedException,
};

const organizationsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const organizationsErrorFinalizingOrganizationException = {
  name: "FinalizingOrganizationException",
  retryable: null,
  schema: Schemas.FinalizingOrganizationException,
};

const organizationsErrorAlreadyInOrganizationException = {
  name: "AlreadyInOrganizationException",
  retryable: null,
  schema: Schemas.AlreadyInOrganizationException,
};

const organizationsErrorParentNotFoundException = {
  name: "ParentNotFoundException",
  retryable: null,
  schema: Schemas.ParentNotFoundException,
};

const organizationsErrorDuplicateOrganizationalUnitException = {
  name: "DuplicateOrganizationalUnitException",
  retryable: null,
  schema: Schemas.DuplicateOrganizationalUnitException,
};

const organizationsErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: Schemas.MalformedPolicyDocumentException,
};

const organizationsErrorDuplicatePolicyException = {
  name: "DuplicatePolicyException",
  retryable: null,
  schema: Schemas.DuplicatePolicyException,
};

const organizationsErrorPolicyTypeNotAvailableForOrganizationException = {
  name: "PolicyTypeNotAvailableForOrganizationException",
  retryable: null,
  schema: Schemas.PolicyTypeNotAvailableForOrganizationException,
};

const organizationsErrorOrganizationNotEmptyException = {
  name: "OrganizationNotEmptyException",
  retryable: null,
  schema: Schemas.OrganizationNotEmptyException,
};

const organizationsErrorOrganizationalUnitNotFoundException = {
  name: "OrganizationalUnitNotFoundException",
  retryable: null,
  schema: Schemas.OrganizationalUnitNotFoundException,
};

const organizationsErrorOrganizationalUnitNotEmptyException = {
  name: "OrganizationalUnitNotEmptyException",
  retryable: null,
  schema: Schemas.OrganizationalUnitNotEmptyException,
};

const organizationsErrorPolicyInUseException = {
  name: "PolicyInUseException",
  retryable: null,
  schema: Schemas.PolicyInUseException,
};

const organizationsErrorResourcePolicyNotFoundException = {
  name: "ResourcePolicyNotFoundException",
  retryable: null,
  schema: Schemas.ResourcePolicyNotFoundException,
};

const organizationsErrorAccountNotRegisteredException = {
  name: "AccountNotRegisteredException",
  retryable: null,
  schema: Schemas.AccountNotRegisteredException,
};

const organizationsErrorCreateAccountStatusNotFoundException = {
  name: "CreateAccountStatusNotFoundException",
  retryable: null,
  schema: Schemas.CreateAccountStatusNotFoundException,
};

const organizationsErrorEffectivePolicyNotFoundException = {
  name: "EffectivePolicyNotFoundException",
  retryable: null,
  schema: Schemas.EffectivePolicyNotFoundException,
};

const organizationsErrorResponsibilityTransferNotFoundException = {
  name: "ResponsibilityTransferNotFoundException",
  retryable: null,
  schema: Schemas.ResponsibilityTransferNotFoundException,
};

const organizationsErrorPolicyNotAttachedException = {
  name: "PolicyNotAttachedException",
  retryable: null,
  schema: Schemas.PolicyNotAttachedException,
};

const organizationsErrorRootNotFoundException = {
  name: "RootNotFoundException",
  retryable: null,
  schema: Schemas.RootNotFoundException,
};

const organizationsErrorPolicyTypeAlreadyEnabledException = {
  name: "PolicyTypeAlreadyEnabledException",
  retryable: null,
  schema: Schemas.PolicyTypeAlreadyEnabledException,
};

const organizationsErrorAccountOwnerNotVerifiedException = {
  name: "AccountOwnerNotVerifiedException",
  retryable: null,
  schema: Schemas.AccountOwnerNotVerifiedException,
};

const organizationsErrorDuplicateHandshakeException = {
  name: "DuplicateHandshakeException",
  retryable: null,
  schema: Schemas.DuplicateHandshakeException,
};

const organizationsErrorChildNotFoundException = {
  name: "ChildNotFoundException",
  retryable: null,
  schema: Schemas.ChildNotFoundException,
};

const organizationsErrorDestinationParentNotFoundException = {
  name: "DestinationParentNotFoundException",
  retryable: null,
  schema: Schemas.DestinationParentNotFoundException,
};

const organizationsErrorSourceParentNotFoundException = {
  name: "SourceParentNotFoundException",
  retryable: null,
  schema: Schemas.SourceParentNotFoundException,
};

const organizationsErrorDuplicateAccountException = {
  name: "DuplicateAccountException",
  retryable: null,
  schema: Schemas.DuplicateAccountException,
};

const organizationsErrorAccountAlreadyRegisteredException = {
  name: "AccountAlreadyRegisteredException",
  retryable: null,
  schema: Schemas.AccountAlreadyRegisteredException,
};

const organizationsErrorInvalidResponsibilityTransferTransitionException = {
  name: "InvalidResponsibilityTransferTransitionException",
  retryable: null,
  schema: Schemas.InvalidResponsibilityTransferTransitionException,
};

const organizationsErrorResponsibilityTransferAlreadyInStatusException = {
  name: "ResponsibilityTransferAlreadyInStatusException",
  retryable: null,
  schema: Schemas.ResponsibilityTransferAlreadyInStatusException,
};

const acceptHandshakeOperation = () =>
  ({
    name: "AcceptHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.AcceptHandshake",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AcceptHandshakeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AcceptHandshakeRequest,
    output: Schemas.AcceptHandshakeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccessDeniedForDependencyException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorHandshakeNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorHandshakeAlreadyInStateException,
      organizationsErrorHandshakeConstraintViolationException,
      organizationsErrorInvalidHandshakeTransitionException,
      organizationsErrorMasterCannotLeaveOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const attachPolicyOperation = () =>
  ({
    name: "AttachPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.AttachPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AttachPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AttachPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorPolicyChangesInProgressException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorPolicyNotFoundException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorDuplicatePolicyAttachmentException,
      organizationsErrorPolicyTypeNotEnabledException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const cancelHandshakeOperation = () =>
  ({
    name: "CancelHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CancelHandshake",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelHandshakeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelHandshakeRequest,
    output: Schemas.CancelHandshakeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorHandshakeNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorHandshakeAlreadyInStateException,
      organizationsErrorInvalidHandshakeTransitionException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const closeAccountOperation = () =>
  ({
    name: "CloseAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CloseAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CloseAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CloseAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorAccountAlreadyClosedException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConflictException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const createAccountOperation = () =>
  ({
    name: "CreateAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CreateAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAccountRequest,
    output: Schemas.CreateAccountResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorFinalizingOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const createGovCloudAccountOperation = () =>
  ({
    name: "CreateGovCloudAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CreateGovCloudAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateGovCloudAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateGovCloudAccountRequest,
    output: Schemas.CreateGovCloudAccountResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorFinalizingOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const createOrganizationOperation = () =>
  ({
    name: "CreateOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CreateOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateOrganizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateOrganizationRequest,
    output: Schemas.CreateOrganizationResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccessDeniedForDependencyException,
      organizationsErrorAlreadyInOrganizationException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const createOrganizationalUnitOperation = () =>
  ({
    name: "CreateOrganizationalUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CreateOrganizationalUnit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateOrganizationalUnitRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateOrganizationalUnitRequest,
    output: Schemas.CreateOrganizationalUnitResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorParentNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorDuplicateOrganizationalUnitException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const createPolicyOperation = () =>
  ({
    name: "CreatePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.CreatePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreatePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePolicyRequest,
    output: Schemas.CreatePolicyResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorMalformedPolicyDocumentException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorDuplicatePolicyException,
      organizationsErrorPolicyTypeNotAvailableForOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const declineHandshakeOperation = () =>
  ({
    name: "DeclineHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DeclineHandshake",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeclineHandshakeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeclineHandshakeRequest,
    output: Schemas.DeclineHandshakeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorHandshakeNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorHandshakeAlreadyInStateException,
      organizationsErrorInvalidHandshakeTransitionException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const deleteOrganizationOperation = () =>
  ({
    name: "DeleteOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DeleteOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorOrganizationNotEmptyException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const deleteOrganizationalUnitOperation = () =>
  ({
    name: "DeleteOrganizationalUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DeleteOrganizationalUnit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteOrganizationalUnitRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteOrganizationalUnitRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorOrganizationalUnitNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorOrganizationalUnitNotEmptyException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DeletePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeletePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorPolicyNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorPolicyInUseException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorResourcePolicyNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const deregisterDelegatedAdministratorOperation = () =>
  ({
    name: "DeregisterDelegatedAdministrator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.DeregisterDelegatedAdministrator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterDelegatedAdministratorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterDelegatedAdministratorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorAccountNotRegisteredException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeAccountOperation = () =>
  ({
    name: "DescribeAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAccountRequest,
    output: Schemas.DescribeAccountResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeCreateAccountStatusOperation = () =>
  ({
    name: "DescribeCreateAccountStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeCreateAccountStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeCreateAccountStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCreateAccountStatusRequest,
    output: Schemas.DescribeCreateAccountStatusResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorCreateAccountStatusNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeEffectivePolicyOperation = () =>
  ({
    name: "DescribeEffectivePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeEffectivePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeEffectivePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeEffectivePolicyRequest,
    output: Schemas.DescribeEffectivePolicyResponse,
    errors: [
      organizationsErrorEffectivePolicyNotFoundException,
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeHandshakeOperation = () =>
  ({
    name: "DescribeHandshake",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeHandshake",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeHandshakeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeHandshakeRequest,
    output: Schemas.DescribeHandshakeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorHandshakeNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeOrganizationOperation = () =>
  ({
    name: "DescribeOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: Schemas.DescribeOrganizationResponse,
    errors: [
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeOrganizationalUnitOperation = () =>
  ({
    name: "DescribeOrganizationalUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeOrganizationalUnit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeOrganizationalUnitRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeOrganizationalUnitRequest,
    output: Schemas.DescribeOrganizationalUnitResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorOrganizationalUnitNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describePolicyOperation = () =>
  ({
    name: "DescribePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePolicyRequest,
    output: Schemas.DescribePolicyResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorPolicyNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeResourcePolicyOperation = () =>
  ({
    name: "DescribeResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DescribeResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: Schemas.DescribeResourcePolicyResponse,
    errors: [
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorResourcePolicyNotFoundException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const describeResponsibilityTransferOperation = () =>
  ({
    name: "DescribeResponsibilityTransfer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.DescribeResponsibilityTransfer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeResponsibilityTransferRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeResponsibilityTransferRequest,
    output: Schemas.DescribeResponsibilityTransferResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorResponsibilityTransferNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const detachPolicyOperation = () =>
  ({
    name: "DetachPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DetachPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DetachPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DetachPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorPolicyChangesInProgressException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorPolicyNotFoundException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorPolicyNotAttachedException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const disableAWSServiceAccessOperation = () =>
  ({
    name: "DisableAWSServiceAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DisableAWSServiceAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisableAWSServiceAccessRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisableAWSServiceAccessRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const disablePolicyTypeOperation = () =>
  ({
    name: "DisablePolicyType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.DisablePolicyType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisablePolicyTypeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisablePolicyTypeRequest,
    output: Schemas.DisablePolicyTypeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorPolicyChangesInProgressException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorRootNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorPolicyTypeNotEnabledException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const enableAWSServiceAccessOperation = () =>
  ({
    name: "EnableAWSServiceAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.EnableAWSServiceAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.EnableAWSServiceAccessRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.EnableAWSServiceAccessRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const enableAllFeaturesOperation = () =>
  ({
    name: "EnableAllFeatures",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.EnableAllFeatures",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.EnableAllFeaturesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.EnableAllFeaturesRequest,
    output: Schemas.EnableAllFeaturesResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorHandshakeConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const enablePolicyTypeOperation = () =>
  ({
    name: "EnablePolicyType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.EnablePolicyType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.EnablePolicyTypeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.EnablePolicyTypeRequest,
    output: Schemas.EnablePolicyTypeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorPolicyChangesInProgressException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorRootNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorPolicyTypeAlreadyEnabledException,
      organizationsErrorPolicyTypeNotAvailableForOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const inviteAccountToOrganizationOperation = () =>
  ({
    name: "InviteAccountToOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.InviteAccountToOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.InviteAccountToOrganizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.InviteAccountToOrganizationRequest,
    output: Schemas.InviteAccountToOrganizationResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccountOwnerNotVerifiedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorDuplicateHandshakeException,
      organizationsErrorFinalizingOrganizationException,
      organizationsErrorHandshakeConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const inviteOrganizationToTransferResponsibilityOperation = () =>
  ({
    name: "InviteOrganizationToTransferResponsibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.InviteOrganizationToTransferResponsibility",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.InviteOrganizationToTransferResponsibilityRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.InviteOrganizationToTransferResponsibilityRequest,
    output: Schemas.InviteOrganizationToTransferResponsibilityResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorDuplicateHandshakeException,
      organizationsErrorHandshakeConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const leaveOrganizationOperation = () =>
  ({
    name: "LeaveOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.LeaveOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorMasterCannotLeaveOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listAWSServiceAccessForOrganizationOperation = () =>
  ({
    name: "ListAWSServiceAccessForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAWSServiceAccessForOrganizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAWSServiceAccessForOrganizationRequest,
    output: Schemas.ListAWSServiceAccessForOrganizationResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listAccountsOperation = () =>
  ({
    name: "ListAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListAccounts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAccountsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountsRequest,
    output: Schemas.ListAccountsResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listAccountsForParentOperation = () =>
  ({
    name: "ListAccountsForParent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListAccountsForParent",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAccountsForParentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountsForParentRequest,
    output: Schemas.ListAccountsForParentResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorParentNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listAccountsWithInvalidEffectivePolicyOperation = () =>
  ({
    name: "ListAccountsWithInvalidEffectivePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListAccountsWithInvalidEffectivePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAccountsWithInvalidEffectivePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountsWithInvalidEffectivePolicyRequest,
    output: Schemas.ListAccountsWithInvalidEffectivePolicyResponse,
    errors: [
      organizationsErrorEffectivePolicyNotFoundException,
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listChildrenOperation = () =>
  ({
    name: "ListChildren",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListChildren",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListChildrenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListChildrenRequest,
    output: Schemas.ListChildrenResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorParentNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listCreateAccountStatusOperation = () =>
  ({
    name: "ListCreateAccountStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListCreateAccountStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListCreateAccountStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCreateAccountStatusRequest,
    output: Schemas.ListCreateAccountStatusResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listDelegatedAdministratorsOperation = () =>
  ({
    name: "ListDelegatedAdministrators",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListDelegatedAdministrators",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListDelegatedAdministratorsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDelegatedAdministratorsRequest,
    output: Schemas.ListDelegatedAdministratorsResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listDelegatedServicesForAccountOperation = () =>
  ({
    name: "ListDelegatedServicesForAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListDelegatedServicesForAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListDelegatedServicesForAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDelegatedServicesForAccountRequest,
    output: Schemas.ListDelegatedServicesForAccountResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorAccountNotRegisteredException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listEffectivePolicyValidationErrorsOperation = () =>
  ({
    name: "ListEffectivePolicyValidationErrors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListEffectivePolicyValidationErrors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListEffectivePolicyValidationErrorsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListEffectivePolicyValidationErrorsRequest,
    output: Schemas.ListEffectivePolicyValidationErrorsResponse,
    errors: [
      organizationsErrorEffectivePolicyNotFoundException,
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listHandshakesForAccountOperation = () =>
  ({
    name: "ListHandshakesForAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListHandshakesForAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListHandshakesForAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListHandshakesForAccountRequest,
    output: Schemas.ListHandshakesForAccountResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listHandshakesForOrganizationOperation = () =>
  ({
    name: "ListHandshakesForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListHandshakesForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListHandshakesForOrganizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListHandshakesForOrganizationRequest,
    output: Schemas.ListHandshakesForOrganizationResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listInboundResponsibilityTransfersOperation = () =>
  ({
    name: "ListInboundResponsibilityTransfers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListInboundResponsibilityTransfers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListInboundResponsibilityTransfersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListInboundResponsibilityTransfersRequest,
    output: Schemas.ListInboundResponsibilityTransfersResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorResponsibilityTransferNotFoundException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listOrganizationalUnitsForParentOperation = () =>
  ({
    name: "ListOrganizationalUnitsForParent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListOrganizationalUnitsForParent",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListOrganizationalUnitsForParentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOrganizationalUnitsForParentRequest,
    output: Schemas.ListOrganizationalUnitsForParentResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorParentNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listOutboundResponsibilityTransfersOperation = () =>
  ({
    name: "ListOutboundResponsibilityTransfers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.ListOutboundResponsibilityTransfers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListOutboundResponsibilityTransfersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOutboundResponsibilityTransfersRequest,
    output: Schemas.ListOutboundResponsibilityTransfersResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listParentsOperation = () =>
  ({
    name: "ListParents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListParents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListParentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListParentsRequest,
    output: Schemas.ListParentsResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorChildNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListPoliciesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPoliciesRequest,
    output: Schemas.ListPoliciesResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listPoliciesForTargetOperation = () =>
  ({
    name: "ListPoliciesForTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListPoliciesForTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListPoliciesForTargetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPoliciesForTargetRequest,
    output: Schemas.ListPoliciesForTargetResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listRootsOperation = () =>
  ({
    name: "ListRoots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListRoots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListRootsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListRootsRequest,
    output: Schemas.ListRootsResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const listTargetsForPolicyOperation = () =>
  ({
    name: "ListTargetsForPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ListTargetsForPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListTargetsForPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTargetsForPolicyRequest,
    output: Schemas.ListTargetsForPolicyResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorPolicyNotFoundException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const moveAccountOperation = () =>
  ({
    name: "MoveAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.MoveAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.MoveAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.MoveAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorDestinationParentNotFoundException,
      organizationsErrorSourceParentNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorDuplicateAccountException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResourcePolicyRequest,
    output: Schemas.PutResourcePolicyResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const registerDelegatedAdministratorOperation = () =>
  ({
    name: "RegisterDelegatedAdministrator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.RegisterDelegatedAdministrator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterDelegatedAdministratorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterDelegatedAdministratorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorAccountAlreadyRegisteredException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const removeAccountFromOrganizationOperation = () =>
  ({
    name: "RemoveAccountFromOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.RemoveAccountFromOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RemoveAccountFromOrganizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveAccountFromOrganizationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAccountNotFoundException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorMasterCannotLeaveOrganizationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const terminateResponsibilityTransferOperation = () =>
  ({
    name: "TerminateResponsibilityTransfer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrganizationsV20161128.TerminateResponsibilityTransfer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TerminateResponsibilityTransferRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TerminateResponsibilityTransferRequest,
    output: Schemas.TerminateResponsibilityTransferResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorResponsibilityTransferNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorInvalidResponsibilityTransferTransitionException,
      organizationsErrorResponsibilityTransferAlreadyInStatusException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorTargetNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const updateOrganizationalUnitOperation = () =>
  ({
    name: "UpdateOrganizationalUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.UpdateOrganizationalUnit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateOrganizationalUnitRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateOrganizationalUnitRequest,
    output: Schemas.UpdateOrganizationalUnitResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorOrganizationalUnitNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorDuplicateOrganizationalUnitException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const updatePolicyOperation = () =>
  ({
    name: "UpdatePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.UpdatePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdatePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdatePolicyRequest,
    output: Schemas.UpdatePolicyResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorMalformedPolicyDocumentException,
      organizationsErrorPolicyChangesInProgressException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorPolicyNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorDuplicatePolicyException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

const updateResponsibilityTransferOperation = () =>
  ({
    name: "UpdateResponsibilityTransfer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.UpdateResponsibilityTransfer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateResponsibilityTransferRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResponsibilityTransferRequest,
    output: Schemas.UpdateResponsibilityTransferResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorAWSOrganizationsNotInUseException,
      organizationsErrorResponsibilityTransferNotFoundException,
      organizationsErrorConstraintViolationException,
      organizationsErrorTooManyRequestsException,
      organizationsErrorServiceException,
    ],
  }) as const;

/** Accepts a handshake by sending an ACCEPTED response to the sender. You can view accepted handshakes in API responses for 30 days before they are deleted. */
export const makeAcceptHandshake = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(acceptHandshakeOperation()),
  );

/** Attaches a policy to a root, an organizational unit (OU), or an individual account. How the policy affects accounts depends on the type of policy. Refer to the Organizations User Guide for information about each policy type: Success means AWS accepted the request. */
export const makeAttachPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(attachPolicyOperation()),
  );

/** Cancels a Handshake. */
export const makeCancelHandshake = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(cancelHandshakeOperation()),
  );

/** Closes an Amazon Web Services member account within an organization. You can close an account when all features are enabled . You can't close the management account with this API. This is an asynchronous request that Amazon Web Services performs in the background. Because CloseAccount operates asynchronously, it can return a successful completion message even though account closure might still be in progress. You need to wait a few minutes before the account is fully closed. To check the status of the request, do one of the following: Success means AWS accepted the request. */
export const makeCloseAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(closeAccountOperation()),
  );

/** Creates an Amazon Web Services account that is automatically a member of the organization whose credentials made the request. This is an asynchronous request that Amazon Web Services performs in the background. Because CreateAccount operates asynchronously, it can return a successful completion message even though account initialization might still be in progress. You might need to wait a few minutes before you can successfully access the account. To check the status of the request, do one of the following: */
export const makeCreateAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(createAccountOperation()),
  );

/** This action is available if all of the following are true: */
export const makeCreateGovCloudAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(createGovCloudAccountOperation()),
  );

/** Creates an Amazon Web Services organization. The account whose user is calling the CreateOrganization operation automatically becomes the management account of the new organization. */
export const makeCreateOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(createOrganizationOperation()),
  );

/** Creates an organizational unit (OU) within a root or parent OU. An OU is a container for accounts that enables you to organize your accounts to apply policies according to your business requirements. The number of levels deep that you can nest OUs is dependent upon the policy types enabled for that root. For service control policies, the limit is five. */
export const makeCreateOrganizationalUnit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      createOrganizationalUnitOperation(),
    ),
  );

/** Creates a policy of a specified type that you can attach to a root, an organizational unit (OU), or an individual Amazon Web Services account. */
export const makeCreatePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(createPolicyOperation()),
  );

/** Declines a Handshake. */
export const makeDeclineHandshake = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(declineHandshakeOperation()),
  );

/** Deletes the organization. You can delete an organization only by using credentials from the management account. The organization must be empty of member accounts. Success means AWS accepted the request. */
export const makeDeleteOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(deleteOrganizationOperation()),
  );

/** Deletes an organizational unit (OU) from a root or another OU. You must first remove all accounts and child OUs from the OU that you want to delete. Success means AWS accepted the request. */
export const makeDeleteOrganizationalUnit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      deleteOrganizationalUnitOperation(),
    ),
  );

/** Deletes the specified policy from your organization. Before you perform this operation, you must first detach the policy from all organizational units (OUs), roots, and accounts. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(deletePolicyOperation()),
  );

/** Deletes the resource policy from your organization. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(deleteResourcePolicyOperation()),
  );

/** Removes the specified member Amazon Web Services account as a delegated administrator for the specified Amazon Web Services service. Success means AWS accepted the request. */
export const makeDeregisterDelegatedAdministrator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      deregisterDelegatedAdministratorOperation(),
    ),
  );

/** Retrieves Organizations-related information about the specified account. */
export const makeDescribeAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(describeAccountOperation()),
  );

/** Retrieves the current status of an asynchronous request to create an account. */
export const makeDescribeCreateAccountStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      describeCreateAccountStatusOperation(),
    ),
  );

/** Returns the contents of the effective policy for specified policy type and account. The effective policy is the aggregation of any policies of the specified type that the account inherits, plus any policy of that type that is directly attached to the account. */
export const makeDescribeEffectivePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(describeEffectivePolicyOperation()),
  );

/** Returns details for a handshake. A handshake is the secure exchange of information between two Amazon Web Services accounts: a sender and a recipient. */
export const makeDescribeHandshake = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(describeHandshakeOperation()),
  );

/** Retrieves information about the organization that the user's account belongs to. */
export const makeDescribeOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(describeOrganizationOperation()),
  );

/** Retrieves information about an organizational unit (OU). */
export const makeDescribeOrganizationalUnit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      describeOrganizationalUnitOperation(),
    ),
  );

/** Retrieves information about a policy. */
export const makeDescribePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(describePolicyOperation()),
  );

/** Retrieves information about a resource policy. */
export const makeDescribeResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(describeResourcePolicyOperation()),
  );

/** Returns details for a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
export const makeDescribeResponsibilityTransfer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      describeResponsibilityTransferOperation(),
    ),
  );

/** Detaches a policy from a target root, organizational unit (OU), or account. Success means AWS accepted the request. */
export const makeDetachPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(detachPolicyOperation()),
  );

/** Disables the integration of an Amazon Web Services service (the service that is specified by ServicePrincipal) with Organizations. When you disable integration, the specified service no longer can create a service-linked role in new accounts in your organization. This means the service can't perform operations on your behalf on any new accounts in your organization. The service can still perform operations in older accounts until the service completes its clean-up from Organizations. Success means AWS accepted the request. */
export const makeDisableAWSServiceAccess = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(disableAWSServiceAccessOperation()),
  );

/** Disables an organizational policy type in a root. A policy of a certain type can be attached to entities in a root only if that type is enabled in the root. After you perform this operation, you no longer can attach policies of the specified type to that root or to any organizational unit (OU) or account in that root. You can undo this by using the EnablePolicyType operation. */
export const makeDisablePolicyType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(disablePolicyTypeOperation()),
  );

/** Provides an Amazon Web Services service (the service that is specified by ServicePrincipal) with permissions to view the structure of an organization, create a service-linked role in all the accounts in the organization, and allow the service to perform operations on behalf of the organization and its accounts. Establishing these permissions can be a first step in enabling the integration of an Amazon Web Services service with Organizations. Success means AWS accepted the request. */
export const makeEnableAWSServiceAccess = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(enableAWSServiceAccessOperation()),
  );

/** Enables all features in an organization. This enables the use of organization policies that can restrict the services and actions that can be called in each account. Until you enable all features, you have access only to consolidated billing, and you can't use any of the advanced account administration features that Organizations supports. For more information, see Enabling all features in your organization in the Organizations User Guide. */
export const makeEnableAllFeatures = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(enableAllFeaturesOperation()),
  );

/** Enables a policy type in a root. After you enable a policy type in a root, you can attach policies of that type to the root, any organizational unit (OU), or account in that root. You can undo this by using the DisablePolicyType operation. */
export const makeEnablePolicyType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(enablePolicyTypeOperation()),
  );

/** Sends an invitation to another account to join your organization as a member account. Organizations sends email on your behalf to the email address that is associated with the other account's owner. The invitation is implemented as a Handshake whose details are in the response. */
export const makeInviteAccountToOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      inviteAccountToOrganizationOperation(),
    ),
  );

/** Sends an invitation to another organization's management account to designate your account with the specified responsibilities for their organization. The invitation is implemented as a Handshake whose details are in the response. */
export const makeInviteOrganizationToTransferResponsibility = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      inviteOrganizationToTransferResponsibilityOperation(),
    ),
  );

/** Removes a member account from its parent organization. This version of the operation is performed by the account that wants to leave. To remove a member account as a user in the management account, use RemoveAccountFromOrganization instead. Success means AWS accepted the request. */
export const makeLeaveOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(leaveOrganizationOperation()),
  );

/** Returns a list of the Amazon Web Services services that you enabled to integrate with your organization. After a service on this list creates the resources that it requires for the integration, it can perform operations on your organization and its accounts. This call returns one page. Use listAWSServiceAccessForOrganizationPages to read subsequent pages. */
export const makeListAWSServiceAccessForOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listAWSServiceAccessForOrganizationOperation(),
    ),
  );

/** Lists all the accounts in the organization. To request only the accounts in a specified root or organizational unit (OU), use the ListAccountsForParent operation instead. This call returns one page. Use listAccountsPages to read subsequent pages. */
export const makeListAccounts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listAccountsOperation()),
  );

/** Lists the accounts in an organization that are contained by the specified target root or organizational unit (OU). If you specify the root, you get a list of all the accounts that aren't in any OU. If you specify an OU, you get a list of all the accounts in only that OU and not in any child OUs. To get a list of all accounts in the organization, use the ListAccounts operation. This call returns one page. Use listAccountsForParentPages to read subsequent pages. */
export const makeListAccountsForParent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listAccountsForParentOperation()),
  );

/** Lists all the accounts in an organization that have invalid effective policies. An invalid effective policy is an effective policy that fails validation checks, resulting in the effective policy not being fully enforced on all the intended accounts within an organization. This call returns one page. Use listAccountsWithInvalidEffectivePolicyPages to read subsequent pages. */
export const makeListAccountsWithInvalidEffectivePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listAccountsWithInvalidEffectivePolicyOperation(),
    ),
  );

/** Lists all of the organizational units (OUs) or accounts that are contained in the specified parent OU or root. This operation, along with ListParents enables you to traverse the tree structure that makes up this root. This call returns one page. Use listChildrenPages to read subsequent pages. */
export const makeListChildren = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listChildrenOperation()),
  );

/** Lists the account creation requests that match the specified status that is currently being tracked for the organization. This call returns one page. Use listCreateAccountStatusPages to read subsequent pages. */
export const makeListCreateAccountStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listCreateAccountStatusOperation()),
  );

/** Lists the Amazon Web Services accounts that are designated as delegated administrators in this organization. This call returns one page. Use listDelegatedAdministratorsPages to read subsequent pages. */
export const makeListDelegatedAdministrators = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listDelegatedAdministratorsOperation(),
    ),
  );

/** List the Amazon Web Services services for which the specified account is a delegated administrator. This call returns one page. Use listDelegatedServicesForAccountPages to read subsequent pages. */
export const makeListDelegatedServicesForAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listDelegatedServicesForAccountOperation(),
    ),
  );

/** Lists all the validation errors on an effective policy for a specified account and policy type. This call returns one page. Use listEffectivePolicyValidationErrorsPages to read subsequent pages. */
export const makeListEffectivePolicyValidationErrors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listEffectivePolicyValidationErrorsOperation(),
    ),
  );

/** Lists the recent handshakes that you have received. This call returns one page. Use listHandshakesForAccountPages to read subsequent pages. */
export const makeListHandshakesForAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listHandshakesForAccountOperation(),
    ),
  );

/** Lists the recent handshakes that you have sent. This call returns one page. Use listHandshakesForOrganizationPages to read subsequent pages. */
export const makeListHandshakesForOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listHandshakesForOrganizationOperation(),
    ),
  );

/** Lists transfers that allow you to manage the specified responsibilities for another organization. This operation returns both transfer invitations and transfers. */
export const makeListInboundResponsibilityTransfers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listInboundResponsibilityTransfersOperation(),
    ),
  );

/** Lists the organizational units (OUs) in a parent organizational unit or root. This call returns one page. Use listOrganizationalUnitsForParentPages to read subsequent pages. */
export const makeListOrganizationalUnitsForParent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listOrganizationalUnitsForParentOperation(),
    ),
  );

/** Lists transfers that allow an account outside your organization to manage the specified responsibilities for your organization. This operation returns both transfer invitations and transfers. */
export const makeListOutboundResponsibilityTransfers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listOutboundResponsibilityTransfersOperation(),
    ),
  );

/** Lists the root or organizational units (OUs) that serve as the immediate parent of the specified child OU or account. This operation, along with ListChildren enables you to traverse the tree structure that makes up this root. This call returns one page. Use listParentsPages to read subsequent pages. */
export const makeListParents = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listParentsOperation()),
  );

/** Retrieves the list of all policies in an organization of a specified type. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listPoliciesOperation()),
  );

/** Lists the policies that are directly attached to the specified target root, organizational unit (OU), or account. You must specify the policy type that you want included in the returned list. This call returns one page. Use listPoliciesForTargetPages to read subsequent pages. */
export const makeListPoliciesForTarget = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listPoliciesForTargetOperation()),
  );

/** Lists the roots that are defined in the current organization. This call returns one page. Use listRootsPages to read subsequent pages. */
export const makeListRoots = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listRootsOperation()),
  );

/** Lists tags that are attached to the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listTagsForResourceOperation()),
  );

/** Lists all the roots, organizational units (OUs), and accounts that the specified policy is attached to. This call returns one page. Use listTargetsForPolicyPages to read subsequent pages. */
export const makeListTargetsForPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(listTargetsForPolicyOperation()),
  );

/** Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU. Success means AWS accepted the request. */
export const makeMoveAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(moveAccountOperation()),
  );

/** Creates or updates a resource policy. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(putResourcePolicyOperation()),
  );

/** Enables the specified member account to administer the Organizations features of the specified Amazon Web Services service. It grants read-only access to Organizations service data. The account still requires IAM permissions to access and administer the Amazon Web Services service. Success means AWS accepted the request. */
export const makeRegisterDelegatedAdministrator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      registerDelegatedAdministratorOperation(),
    ),
  );

/** Removes the specified account from the organization. Success means AWS accepted the request. */
export const makeRemoveAccountFromOrganization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      removeAccountFromOrganizationOperation(),
    ),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(tagResourceOperation()),
  );

/** Ends a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
export const makeTerminateResponsibilityTransfer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      terminateResponsibilityTransferOperation(),
    ),
  );

/** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(untagResourceOperation()),
  );

/** Renames the specified organizational unit (OU). The ID and ARN don't change. The child OUs and accounts remain in place, and any attached policies of the OU remain attached. */
export const makeUpdateOrganizationalUnit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      updateOrganizationalUnitOperation(),
    ),
  );

/** Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type. */
export const makeUpdatePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(updatePolicyOperation()),
  );

/** Updates a transfer. A transfer is the arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
export const makeUpdateResponsibilityTransfer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(organizationsService)(
      updateResponsibilityTransferOperation(),
    ),
  );

/** The makeOrganizationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOrganizationsClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(organizationsService);
    const bindOperationPages = aws.bindOperationPages(organizationsService);
    const listAWSServiceAccessForOrganizationOperationDefinition =
      listAWSServiceAccessForOrganizationOperation();
    const listAccountsOperationDefinition = listAccountsOperation();
    const listAccountsForParentOperationDefinition =
      listAccountsForParentOperation();
    const listAccountsWithInvalidEffectivePolicyOperationDefinition =
      listAccountsWithInvalidEffectivePolicyOperation();
    const listChildrenOperationDefinition = listChildrenOperation();
    const listCreateAccountStatusOperationDefinition =
      listCreateAccountStatusOperation();
    const listDelegatedAdministratorsOperationDefinition =
      listDelegatedAdministratorsOperation();
    const listDelegatedServicesForAccountOperationDefinition =
      listDelegatedServicesForAccountOperation();
    const listEffectivePolicyValidationErrorsOperationDefinition =
      listEffectivePolicyValidationErrorsOperation();
    const listHandshakesForAccountOperationDefinition =
      listHandshakesForAccountOperation();
    const listHandshakesForOrganizationOperationDefinition =
      listHandshakesForOrganizationOperation();
    const listOrganizationalUnitsForParentOperationDefinition =
      listOrganizationalUnitsForParentOperation();
    const listParentsOperationDefinition = listParentsOperation();
    const listPoliciesOperationDefinition = listPoliciesOperation();
    const listPoliciesForTargetOperationDefinition =
      listPoliciesForTargetOperation();
    const listRootsOperationDefinition = listRootsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listTargetsForPolicyOperationDefinition =
      listTargetsForPolicyOperation();
    return {
      /** Accepts a handshake by sending an ACCEPTED response to the sender. You can view accepted handshakes in API responses for 30 days before they are deleted. */
      acceptHandshake: bindOperation(acceptHandshakeOperation()),
      /** Attaches a policy to a root, an organizational unit (OU), or an individual account. How the policy affects accounts depends on the type of policy. Refer to the Organizations User Guide for information about each policy type: Success means AWS accepted the request. */
      attachPolicy: bindOperation(attachPolicyOperation()),
      /** Cancels a Handshake. */
      cancelHandshake: bindOperation(cancelHandshakeOperation()),
      /** Closes an Amazon Web Services member account within an organization. You can close an account when all features are enabled . You can't close the management account with this API. This is an asynchronous request that Amazon Web Services performs in the background. Because CloseAccount operates asynchronously, it can return a successful completion message even though account closure might still be in progress. You need to wait a few minutes before the account is fully closed. To check the status of the request, do one of the following: Success means AWS accepted the request. */
      closeAccount: bindOperation(closeAccountOperation()),
      /** Creates an Amazon Web Services account that is automatically a member of the organization whose credentials made the request. This is an asynchronous request that Amazon Web Services performs in the background. Because CreateAccount operates asynchronously, it can return a successful completion message even though account initialization might still be in progress. You might need to wait a few minutes before you can successfully access the account. To check the status of the request, do one of the following: */
      createAccount: bindOperation(createAccountOperation()),
      /** This action is available if all of the following are true: */
      createGovCloudAccount: bindOperation(createGovCloudAccountOperation()),
      /** Creates an Amazon Web Services organization. The account whose user is calling the CreateOrganization operation automatically becomes the management account of the new organization. */
      createOrganization: bindOperation(createOrganizationOperation()),
      /** Creates an organizational unit (OU) within a root or parent OU. An OU is a container for accounts that enables you to organize your accounts to apply policies according to your business requirements. The number of levels deep that you can nest OUs is dependent upon the policy types enabled for that root. For service control policies, the limit is five. */
      createOrganizationalUnit: bindOperation(
        createOrganizationalUnitOperation(),
      ),
      /** Creates a policy of a specified type that you can attach to a root, an organizational unit (OU), or an individual Amazon Web Services account. */
      createPolicy: bindOperation(createPolicyOperation()),
      /** Declines a Handshake. */
      declineHandshake: bindOperation(declineHandshakeOperation()),
      /** Deletes the organization. You can delete an organization only by using credentials from the management account. The organization must be empty of member accounts. Success means AWS accepted the request. */
      deleteOrganization: bindOperation(deleteOrganizationOperation()),
      /** Deletes an organizational unit (OU) from a root or another OU. You must first remove all accounts and child OUs from the OU that you want to delete. Success means AWS accepted the request. */
      deleteOrganizationalUnit: bindOperation(
        deleteOrganizationalUnitOperation(),
      ),
      /** Deletes the specified policy from your organization. Before you perform this operation, you must first detach the policy from all organizational units (OUs), roots, and accounts. Success means AWS accepted the request. */
      deletePolicy: bindOperation(deletePolicyOperation()),
      /** Deletes the resource policy from your organization. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Removes the specified member Amazon Web Services account as a delegated administrator for the specified Amazon Web Services service. Success means AWS accepted the request. */
      deregisterDelegatedAdministrator: bindOperation(
        deregisterDelegatedAdministratorOperation(),
      ),
      /** Retrieves Organizations-related information about the specified account. */
      describeAccount: bindOperation(describeAccountOperation()),
      /** Retrieves the current status of an asynchronous request to create an account. */
      describeCreateAccountStatus: bindOperation(
        describeCreateAccountStatusOperation(),
      ),
      /** Returns the contents of the effective policy for specified policy type and account. The effective policy is the aggregation of any policies of the specified type that the account inherits, plus any policy of that type that is directly attached to the account. */
      describeEffectivePolicy: bindOperation(
        describeEffectivePolicyOperation(),
      ),
      /** Returns details for a handshake. A handshake is the secure exchange of information between two Amazon Web Services accounts: a sender and a recipient. */
      describeHandshake: bindOperation(describeHandshakeOperation()),
      /** Retrieves information about the organization that the user's account belongs to. */
      describeOrganization: bindOperation(describeOrganizationOperation()),
      /** Retrieves information about an organizational unit (OU). */
      describeOrganizationalUnit: bindOperation(
        describeOrganizationalUnitOperation(),
      ),
      /** Retrieves information about a policy. */
      describePolicy: bindOperation(describePolicyOperation()),
      /** Retrieves information about a resource policy. */
      describeResourcePolicy: bindOperation(describeResourcePolicyOperation()),
      /** Returns details for a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
      describeResponsibilityTransfer: bindOperation(
        describeResponsibilityTransferOperation(),
      ),
      /** Detaches a policy from a target root, organizational unit (OU), or account. Success means AWS accepted the request. */
      detachPolicy: bindOperation(detachPolicyOperation()),
      /** Disables the integration of an Amazon Web Services service (the service that is specified by ServicePrincipal) with Organizations. When you disable integration, the specified service no longer can create a service-linked role in new accounts in your organization. This means the service can't perform operations on your behalf on any new accounts in your organization. The service can still perform operations in older accounts until the service completes its clean-up from Organizations. Success means AWS accepted the request. */
      disableAWSServiceAccess: bindOperation(
        disableAWSServiceAccessOperation(),
      ),
      /** Disables an organizational policy type in a root. A policy of a certain type can be attached to entities in a root only if that type is enabled in the root. After you perform this operation, you no longer can attach policies of the specified type to that root or to any organizational unit (OU) or account in that root. You can undo this by using the EnablePolicyType operation. */
      disablePolicyType: bindOperation(disablePolicyTypeOperation()),
      /** Provides an Amazon Web Services service (the service that is specified by ServicePrincipal) with permissions to view the structure of an organization, create a service-linked role in all the accounts in the organization, and allow the service to perform operations on behalf of the organization and its accounts. Establishing these permissions can be a first step in enabling the integration of an Amazon Web Services service with Organizations. Success means AWS accepted the request. */
      enableAWSServiceAccess: bindOperation(enableAWSServiceAccessOperation()),
      /** Enables all features in an organization. This enables the use of organization policies that can restrict the services and actions that can be called in each account. Until you enable all features, you have access only to consolidated billing, and you can't use any of the advanced account administration features that Organizations supports. For more information, see Enabling all features in your organization in the Organizations User Guide. */
      enableAllFeatures: bindOperation(enableAllFeaturesOperation()),
      /** Enables a policy type in a root. After you enable a policy type in a root, you can attach policies of that type to the root, any organizational unit (OU), or account in that root. You can undo this by using the DisablePolicyType operation. */
      enablePolicyType: bindOperation(enablePolicyTypeOperation()),
      /** Sends an invitation to another account to join your organization as a member account. Organizations sends email on your behalf to the email address that is associated with the other account's owner. The invitation is implemented as a Handshake whose details are in the response. */
      inviteAccountToOrganization: bindOperation(
        inviteAccountToOrganizationOperation(),
      ),
      /** Sends an invitation to another organization's management account to designate your account with the specified responsibilities for their organization. The invitation is implemented as a Handshake whose details are in the response. */
      inviteOrganizationToTransferResponsibility: bindOperation(
        inviteOrganizationToTransferResponsibilityOperation(),
      ),
      /** Removes a member account from its parent organization. This version of the operation is performed by the account that wants to leave. To remove a member account as a user in the management account, use RemoveAccountFromOrganization instead. Success means AWS accepted the request. */
      leaveOrganization: bindOperation(leaveOrganizationOperation()),
      /** Returns a list of the Amazon Web Services services that you enabled to integrate with your organization. After a service on this list creates the resources that it requires for the integration, it can perform operations on your organization and its accounts. This call returns one page. Use listAWSServiceAccessForOrganizationPages to read subsequent pages. */
      listAWSServiceAccessForOrganization: bindOperation(
        listAWSServiceAccessForOrganizationOperationDefinition,
      ),
      /** Lists all the accounts in the organization. To request only the accounts in a specified root or organizational unit (OU), use the ListAccountsForParent operation instead. This call returns one page. Use listAccountsPages to read subsequent pages. */
      listAccounts: bindOperation(listAccountsOperationDefinition),
      /** Lists the accounts in an organization that are contained by the specified target root or organizational unit (OU). If you specify the root, you get a list of all the accounts that aren't in any OU. If you specify an OU, you get a list of all the accounts in only that OU and not in any child OUs. To get a list of all accounts in the organization, use the ListAccounts operation. This call returns one page. Use listAccountsForParentPages to read subsequent pages. */
      listAccountsForParent: bindOperation(
        listAccountsForParentOperationDefinition,
      ),
      /** Lists all the accounts in an organization that have invalid effective policies. An invalid effective policy is an effective policy that fails validation checks, resulting in the effective policy not being fully enforced on all the intended accounts within an organization. This call returns one page. Use listAccountsWithInvalidEffectivePolicyPages to read subsequent pages. */
      listAccountsWithInvalidEffectivePolicy: bindOperation(
        listAccountsWithInvalidEffectivePolicyOperationDefinition,
      ),
      /** Lists all of the organizational units (OUs) or accounts that are contained in the specified parent OU or root. This operation, along with ListParents enables you to traverse the tree structure that makes up this root. This call returns one page. Use listChildrenPages to read subsequent pages. */
      listChildren: bindOperation(listChildrenOperationDefinition),
      /** Lists the account creation requests that match the specified status that is currently being tracked for the organization. This call returns one page. Use listCreateAccountStatusPages to read subsequent pages. */
      listCreateAccountStatus: bindOperation(
        listCreateAccountStatusOperationDefinition,
      ),
      /** Lists the Amazon Web Services accounts that are designated as delegated administrators in this organization. This call returns one page. Use listDelegatedAdministratorsPages to read subsequent pages. */
      listDelegatedAdministrators: bindOperation(
        listDelegatedAdministratorsOperationDefinition,
      ),
      /** List the Amazon Web Services services for which the specified account is a delegated administrator. This call returns one page. Use listDelegatedServicesForAccountPages to read subsequent pages. */
      listDelegatedServicesForAccount: bindOperation(
        listDelegatedServicesForAccountOperationDefinition,
      ),
      /** Lists all the validation errors on an effective policy for a specified account and policy type. This call returns one page. Use listEffectivePolicyValidationErrorsPages to read subsequent pages. */
      listEffectivePolicyValidationErrors: bindOperation(
        listEffectivePolicyValidationErrorsOperationDefinition,
      ),
      /** Lists the recent handshakes that you have received. This call returns one page. Use listHandshakesForAccountPages to read subsequent pages. */
      listHandshakesForAccount: bindOperation(
        listHandshakesForAccountOperationDefinition,
      ),
      /** Lists the recent handshakes that you have sent. This call returns one page. Use listHandshakesForOrganizationPages to read subsequent pages. */
      listHandshakesForOrganization: bindOperation(
        listHandshakesForOrganizationOperationDefinition,
      ),
      /** Lists transfers that allow you to manage the specified responsibilities for another organization. This operation returns both transfer invitations and transfers. */
      listInboundResponsibilityTransfers: bindOperation(
        listInboundResponsibilityTransfersOperation(),
      ),
      /** Lists the organizational units (OUs) in a parent organizational unit or root. This call returns one page. Use listOrganizationalUnitsForParentPages to read subsequent pages. */
      listOrganizationalUnitsForParent: bindOperation(
        listOrganizationalUnitsForParentOperationDefinition,
      ),
      /** Lists transfers that allow an account outside your organization to manage the specified responsibilities for your organization. This operation returns both transfer invitations and transfers. */
      listOutboundResponsibilityTransfers: bindOperation(
        listOutboundResponsibilityTransfersOperation(),
      ),
      /** Lists the root or organizational units (OUs) that serve as the immediate parent of the specified child OU or account. This operation, along with ListChildren enables you to traverse the tree structure that makes up this root. This call returns one page. Use listParentsPages to read subsequent pages. */
      listParents: bindOperation(listParentsOperationDefinition),
      /** Retrieves the list of all policies in an organization of a specified type. This call returns one page. Use listPoliciesPages to read subsequent pages. */
      listPolicies: bindOperation(listPoliciesOperationDefinition),
      /** Lists the policies that are directly attached to the specified target root, organizational unit (OU), or account. You must specify the policy type that you want included in the returned list. This call returns one page. Use listPoliciesForTargetPages to read subsequent pages. */
      listPoliciesForTarget: bindOperation(
        listPoliciesForTargetOperationDefinition,
      ),
      /** Lists the roots that are defined in the current organization. This call returns one page. Use listRootsPages to read subsequent pages. */
      listRoots: bindOperation(listRootsOperationDefinition),
      /** Lists tags that are attached to the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Lists all the roots, organizational units (OUs), and accounts that the specified policy is attached to. This call returns one page. Use listTargetsForPolicyPages to read subsequent pages. */
      listTargetsForPolicy: bindOperation(
        listTargetsForPolicyOperationDefinition,
      ),
      /** Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU. Success means AWS accepted the request. */
      moveAccount: bindOperation(moveAccountOperation()),
      /** Creates or updates a resource policy. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Enables the specified member account to administer the Organizations features of the specified Amazon Web Services service. It grants read-only access to Organizations service data. The account still requires IAM permissions to access and administer the Amazon Web Services service. Success means AWS accepted the request. */
      registerDelegatedAdministrator: bindOperation(
        registerDelegatedAdministratorOperation(),
      ),
      /** Removes the specified account from the organization. Success means AWS accepted the request. */
      removeAccountFromOrganization: bindOperation(
        removeAccountFromOrganizationOperation(),
      ),
      /** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Ends a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
      terminateResponsibilityTransfer: bindOperation(
        terminateResponsibilityTransferOperation(),
      ),
      /** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Renames the specified organizational unit (OU). The ID and ARN don't change. The child OUs and accounts remain in place, and any attached policies of the OU remain attached. */
      updateOrganizationalUnit: bindOperation(
        updateOrganizationalUnitOperation(),
      ),
      /** Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type. */
      updatePolicy: bindOperation(updatePolicyOperation()),
      /** Updates a transfer. A transfer is the arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
      updateResponsibilityTransfer: bindOperation(
        updateResponsibilityTransferOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAWSServiceAccessForOrganizationPages: bindOperationPages(
        listAWSServiceAccessForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountsPages: bindOperationPages(listAccountsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountsForParentPages: bindOperationPages(
        listAccountsForParentOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountsWithInvalidEffectivePolicyPages: bindOperationPages(
        listAccountsWithInvalidEffectivePolicyOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChildrenPages: bindOperationPages(listChildrenOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCreateAccountStatusPages: bindOperationPages(
        listCreateAccountStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDelegatedAdministratorsPages: bindOperationPages(
        listDelegatedAdministratorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDelegatedServicesForAccountPages: bindOperationPages(
        listDelegatedServicesForAccountOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEffectivePolicyValidationErrorsPages: bindOperationPages(
        listEffectivePolicyValidationErrorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHandshakesForAccountPages: bindOperationPages(
        listHandshakesForAccountOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHandshakesForOrganizationPages: bindOperationPages(
        listHandshakesForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationalUnitsForParentPages: bindOperationPages(
        listOrganizationalUnitsForParentOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listParentsPages: bindOperationPages(listParentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesForTargetPages: bindOperationPages(
        listPoliciesForTargetOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRootsPages: bindOperationPages(listRootsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTargetsForPolicyPages: bindOperationPages(
        listTargetsForPolicyOperationDefinition,
      ),
    };
  },
);
