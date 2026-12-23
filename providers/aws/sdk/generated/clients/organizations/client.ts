import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptHandshakeRequest,
  AcceptHandshakeResponse,
  AccessDeniedException,
  AccessDeniedForDependencyException,
  AccountAlreadyClosedException,
  AccountAlreadyRegisteredException,
  AccountNotFoundException,
  AccountNotRegisteredException,
  AccountOwnerNotVerifiedException,
  AlreadyInOrganizationException,
  AttachPolicyRequest,
  AWSOrganizationsNotInUseException,
  CancelHandshakeRequest,
  CancelHandshakeResponse,
  ChildNotFoundException,
  CloseAccountRequest,
  ConcurrentModificationException,
  ConflictException,
  ConstraintViolationException,
  CreateAccountRequest,
  CreateAccountResponse,
  CreateAccountStatusNotFoundException,
  CreateGovCloudAccountRequest,
  CreateGovCloudAccountResponse,
  CreateOrganizationalUnitRequest,
  CreateOrganizationalUnitResponse,
  CreateOrganizationRequest,
  CreateOrganizationResponse,
  CreatePolicyRequest,
  CreatePolicyResponse,
  DeclineHandshakeRequest,
  DeclineHandshakeResponse,
  DeleteOrganizationalUnitRequest,
  DeletePolicyRequest,
  DeregisterDelegatedAdministratorRequest,
  DescribeAccountRequest,
  DescribeAccountResponse,
  DescribeCreateAccountStatusRequest,
  DescribeCreateAccountStatusResponse,
  DescribeEffectivePolicyRequest,
  DescribeEffectivePolicyResponse,
  DescribeHandshakeRequest,
  DescribeHandshakeResponse,
  DescribeOrganizationalUnitRequest,
  DescribeOrganizationalUnitResponse,
  DescribeOrganizationResponse,
  DescribePolicyRequest,
  DescribePolicyResponse,
  DescribeResourcePolicyResponse,
  DescribeResponsibilityTransferRequest,
  DescribeResponsibilityTransferResponse,
  DestinationParentNotFoundException,
  DetachPolicyRequest,
  DisableAWSServiceAccessRequest,
  DisablePolicyTypeRequest,
  DisablePolicyTypeResponse,
  DuplicateAccountException,
  DuplicateHandshakeException,
  DuplicateOrganizationalUnitException,
  DuplicatePolicyAttachmentException,
  DuplicatePolicyException,
  EffectivePolicyNotFoundException,
  EnableAllFeaturesRequest,
  EnableAllFeaturesResponse,
  EnableAWSServiceAccessRequest,
  EnablePolicyTypeRequest,
  EnablePolicyTypeResponse,
  FinalizingOrganizationException,
  HandshakeAlreadyInStateException,
  HandshakeConstraintViolationException,
  HandshakeNotFoundException,
  InvalidHandshakeTransitionException,
  InvalidInputException,
  InvalidResponsibilityTransferTransitionException,
  InviteAccountToOrganizationRequest,
  InviteAccountToOrganizationResponse,
  InviteOrganizationToTransferResponsibilityRequest,
  InviteOrganizationToTransferResponsibilityResponse,
  ListAccountsForParentRequest,
  ListAccountsForParentResponse,
  ListAccountsRequest,
  ListAccountsResponse,
  ListAccountsWithInvalidEffectivePolicyRequest,
  ListAccountsWithInvalidEffectivePolicyResponse,
  ListAWSServiceAccessForOrganizationRequest,
  ListAWSServiceAccessForOrganizationResponse,
  ListChildrenRequest,
  ListChildrenResponse,
  ListCreateAccountStatusRequest,
  ListCreateAccountStatusResponse,
  ListDelegatedAdministratorsRequest,
  ListDelegatedAdministratorsResponse,
  ListDelegatedServicesForAccountRequest,
  ListDelegatedServicesForAccountResponse,
  ListEffectivePolicyValidationErrorsRequest,
  ListEffectivePolicyValidationErrorsResponse,
  ListHandshakesForAccountRequest,
  ListHandshakesForAccountResponse,
  ListHandshakesForOrganizationRequest,
  ListHandshakesForOrganizationResponse,
  ListInboundResponsibilityTransfersRequest,
  ListInboundResponsibilityTransfersResponse,
  ListOrganizationalUnitsForParentRequest,
  ListOrganizationalUnitsForParentResponse,
  ListOutboundResponsibilityTransfersRequest,
  ListOutboundResponsibilityTransfersResponse,
  ListParentsRequest,
  ListParentsResponse,
  ListPoliciesForTargetRequest,
  ListPoliciesForTargetResponse,
  ListPoliciesRequest,
  ListPoliciesResponse,
  ListRootsRequest,
  ListRootsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTargetsForPolicyRequest,
  ListTargetsForPolicyResponse,
  MalformedPolicyDocumentException,
  MasterCannotLeaveOrganizationException,
  MoveAccountRequest,
  OneTimePasscodeResendCooldownException,
  OrganizationalUnitNotEmptyException,
  OrganizationalUnitNotFoundException,
  OrganizationNotEmptyException,
  ParentNotFoundException,
  PolicyChangesInProgressException,
  PolicyInUseException,
  PolicyNotAttachedException,
  PolicyNotFoundException,
  PolicyTypeAlreadyEnabledException,
  PolicyTypeNotAvailableForOrganizationException,
  PolicyTypeNotEnabledException,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  RegisterDelegatedAdministratorRequest,
  RemoveAccountFromOrganizationRequest,
  ResendOneTimePasscodeRequest,
  ResendOneTimePasscodeResponse,
  ResourcePolicyNotFoundException,
  ResponsibilityTransferAlreadyInStatusException,
  ResponsibilityTransferNotFoundException,
  RootNotFoundException,
  ServiceException,
  SourceParentNotFoundException,
  TagResourceRequest,
  TargetNotFoundException,
  TerminateResponsibilityTransferRequest,
  TerminateResponsibilityTransferResponse,
  TooManyRequestsException,
  Unit,
  UnsupportedAPIEndpointException,
  UntagResourceRequest,
  UpdateOrganizationalUnitRequest,
  UpdateOrganizationalUnitResponse,
  UpdatePolicyRequest,
  UpdatePolicyResponse,
  UpdateResponsibilityTransferRequest,
  UpdateResponsibilityTransferResponse,
} from "./schemas.js";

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
  schema: InvalidInputException,
};

const organizationsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const organizationsErrorAccessDeniedForDependencyException = {
  name: "AccessDeniedForDependencyException",
  retryable: null,
  schema: AccessDeniedForDependencyException,
};

const organizationsErrorAWSOrganizationsNotInUseException = {
  name: "AWSOrganizationsNotInUseException",
  retryable: null,
  schema: AWSOrganizationsNotInUseException,
};

const organizationsErrorHandshakeNotFoundException = {
  name: "HandshakeNotFoundException",
  retryable: null,
  schema: HandshakeNotFoundException,
};

const organizationsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const organizationsErrorConstraintViolationException = {
  name: "ConstraintViolationException",
  retryable: null,
  schema: ConstraintViolationException,
};

const organizationsErrorHandshakeAlreadyInStateException = {
  name: "HandshakeAlreadyInStateException",
  retryable: null,
  schema: HandshakeAlreadyInStateException,
};

const organizationsErrorHandshakeConstraintViolationException = {
  name: "HandshakeConstraintViolationException",
  retryable: null,
  schema: HandshakeConstraintViolationException,
};

const organizationsErrorInvalidHandshakeTransitionException = {
  name: "InvalidHandshakeTransitionException",
  retryable: null,
  schema: InvalidHandshakeTransitionException,
};

const organizationsErrorMasterCannotLeaveOrganizationException = {
  name: "MasterCannotLeaveOrganizationException",
  retryable: null,
  schema: MasterCannotLeaveOrganizationException,
};

const organizationsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const organizationsErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
};

const organizationsErrorPolicyChangesInProgressException = {
  name: "PolicyChangesInProgressException",
  retryable: null,
  schema: PolicyChangesInProgressException,
};

const organizationsErrorUnsupportedAPIEndpointException = {
  name: "UnsupportedAPIEndpointException",
  retryable: null,
  schema: UnsupportedAPIEndpointException,
};

const organizationsErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: PolicyNotFoundException,
};

const organizationsErrorTargetNotFoundException = {
  name: "TargetNotFoundException",
  retryable: null,
  schema: TargetNotFoundException,
};

const organizationsErrorDuplicatePolicyAttachmentException = {
  name: "DuplicatePolicyAttachmentException",
  retryable: null,
  schema: DuplicatePolicyAttachmentException,
};

const organizationsErrorPolicyTypeNotEnabledException = {
  name: "PolicyTypeNotEnabledException",
  retryable: null,
  schema: PolicyTypeNotEnabledException,
};

const organizationsErrorAccountNotFoundException = {
  name: "AccountNotFoundException",
  retryable: null,
  schema: AccountNotFoundException,
};

const organizationsErrorAccountAlreadyClosedException = {
  name: "AccountAlreadyClosedException",
  retryable: null,
  schema: AccountAlreadyClosedException,
};

const organizationsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const organizationsErrorFinalizingOrganizationException = {
  name: "FinalizingOrganizationException",
  retryable: null,
  schema: FinalizingOrganizationException,
};

const organizationsErrorAlreadyInOrganizationException = {
  name: "AlreadyInOrganizationException",
  retryable: null,
  schema: AlreadyInOrganizationException,
};

const organizationsErrorParentNotFoundException = {
  name: "ParentNotFoundException",
  retryable: null,
  schema: ParentNotFoundException,
};

const organizationsErrorDuplicateOrganizationalUnitException = {
  name: "DuplicateOrganizationalUnitException",
  retryable: null,
  schema: DuplicateOrganizationalUnitException,
};

const organizationsErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: MalformedPolicyDocumentException,
};

const organizationsErrorDuplicatePolicyException = {
  name: "DuplicatePolicyException",
  retryable: null,
  schema: DuplicatePolicyException,
};

const organizationsErrorPolicyTypeNotAvailableForOrganizationException = {
  name: "PolicyTypeNotAvailableForOrganizationException",
  retryable: null,
  schema: PolicyTypeNotAvailableForOrganizationException,
};

const organizationsErrorOrganizationNotEmptyException = {
  name: "OrganizationNotEmptyException",
  retryable: null,
  schema: OrganizationNotEmptyException,
};

const organizationsErrorOrganizationalUnitNotFoundException = {
  name: "OrganizationalUnitNotFoundException",
  retryable: null,
  schema: OrganizationalUnitNotFoundException,
};

const organizationsErrorOrganizationalUnitNotEmptyException = {
  name: "OrganizationalUnitNotEmptyException",
  retryable: null,
  schema: OrganizationalUnitNotEmptyException,
};

const organizationsErrorPolicyInUseException = {
  name: "PolicyInUseException",
  retryable: null,
  schema: PolicyInUseException,
};

const organizationsErrorResourcePolicyNotFoundException = {
  name: "ResourcePolicyNotFoundException",
  retryable: null,
  schema: ResourcePolicyNotFoundException,
};

const organizationsErrorAccountNotRegisteredException = {
  name: "AccountNotRegisteredException",
  retryable: null,
  schema: AccountNotRegisteredException,
};

const organizationsErrorCreateAccountStatusNotFoundException = {
  name: "CreateAccountStatusNotFoundException",
  retryable: null,
  schema: CreateAccountStatusNotFoundException,
};

const organizationsErrorEffectivePolicyNotFoundException = {
  name: "EffectivePolicyNotFoundException",
  retryable: null,
  schema: EffectivePolicyNotFoundException,
};

const organizationsErrorResponsibilityTransferNotFoundException = {
  name: "ResponsibilityTransferNotFoundException",
  retryable: null,
  schema: ResponsibilityTransferNotFoundException,
};

const organizationsErrorPolicyNotAttachedException = {
  name: "PolicyNotAttachedException",
  retryable: null,
  schema: PolicyNotAttachedException,
};

const organizationsErrorRootNotFoundException = {
  name: "RootNotFoundException",
  retryable: null,
  schema: RootNotFoundException,
};

const organizationsErrorPolicyTypeAlreadyEnabledException = {
  name: "PolicyTypeAlreadyEnabledException",
  retryable: null,
  schema: PolicyTypeAlreadyEnabledException,
};

const organizationsErrorAccountOwnerNotVerifiedException = {
  name: "AccountOwnerNotVerifiedException",
  retryable: null,
  schema: AccountOwnerNotVerifiedException,
};

const organizationsErrorDuplicateHandshakeException = {
  name: "DuplicateHandshakeException",
  retryable: null,
  schema: DuplicateHandshakeException,
};

const organizationsErrorChildNotFoundException = {
  name: "ChildNotFoundException",
  retryable: null,
  schema: ChildNotFoundException,
};

const organizationsErrorDestinationParentNotFoundException = {
  name: "DestinationParentNotFoundException",
  retryable: null,
  schema: DestinationParentNotFoundException,
};

const organizationsErrorSourceParentNotFoundException = {
  name: "SourceParentNotFoundException",
  retryable: null,
  schema: SourceParentNotFoundException,
};

const organizationsErrorDuplicateAccountException = {
  name: "DuplicateAccountException",
  retryable: null,
  schema: DuplicateAccountException,
};

const organizationsErrorAccountAlreadyRegisteredException = {
  name: "AccountAlreadyRegisteredException",
  retryable: null,
  schema: AccountAlreadyRegisteredException,
};

const organizationsErrorOneTimePasscodeResendCooldownException = {
  name: "OneTimePasscodeResendCooldownException",
  retryable: null,
  schema: OneTimePasscodeResendCooldownException,
};

const organizationsErrorInvalidResponsibilityTransferTransitionException = {
  name: "InvalidResponsibilityTransferTransitionException",
  retryable: null,
  schema: InvalidResponsibilityTransferTransitionException,
};

const organizationsErrorResponsibilityTransferAlreadyInStatusException = {
  name: "ResponsibilityTransferAlreadyInStatusException",
  retryable: null,
  schema: ResponsibilityTransferAlreadyInStatusException,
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
      payload: AcceptHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcceptHandshakeRequest,
    output: AcceptHandshakeResponse,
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
      payload: AttachPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachPolicyRequest,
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
      payload: CancelHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelHandshakeRequest,
    output: CancelHandshakeResponse,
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
      payload: CloseAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CloseAccountRequest,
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
      payload: CreateAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAccountRequest,
    output: CreateAccountResponse,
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
      payload: CreateGovCloudAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGovCloudAccountRequest,
    output: CreateGovCloudAccountResponse,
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
      payload: CreateOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateOrganizationRequest,
    output: CreateOrganizationResponse,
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
      payload: CreateOrganizationalUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateOrganizationalUnitRequest,
    output: CreateOrganizationalUnitResponse,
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
      payload: CreatePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePolicyRequest,
    output: CreatePolicyResponse,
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
      payload: DeclineHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeclineHandshakeRequest,
    output: DeclineHandshakeResponse,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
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
      payload: DeleteOrganizationalUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOrganizationalUnitRequest,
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
      payload: DeletePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePolicyRequest,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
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
      payload: DeregisterDelegatedAdministratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterDelegatedAdministratorRequest,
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
      payload: DescribeAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAccountRequest,
    output: DescribeAccountResponse,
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
      payload: DescribeCreateAccountStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCreateAccountStatusRequest,
    output: DescribeCreateAccountStatusResponse,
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
      payload: DescribeEffectivePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEffectivePolicyRequest,
    output: DescribeEffectivePolicyResponse,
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
      payload: DescribeHandshakeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeHandshakeRequest,
    output: DescribeHandshakeResponse,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeOrganizationResponse,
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
      payload: DescribeOrganizationalUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOrganizationalUnitRequest,
    output: DescribeOrganizationalUnitResponse,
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
      payload: DescribePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePolicyRequest,
    output: DescribePolicyResponse,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeResourcePolicyResponse,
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
      payload: DescribeResponsibilityTransferRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeResponsibilityTransferRequest,
    output: DescribeResponsibilityTransferResponse,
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
      payload: DetachPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachPolicyRequest,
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
      payload: DisableAWSServiceAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableAWSServiceAccessRequest,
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
      payload: DisablePolicyTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisablePolicyTypeRequest,
    output: DisablePolicyTypeResponse,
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
      payload: EnableAWSServiceAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableAWSServiceAccessRequest,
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
      payload: EnableAllFeaturesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableAllFeaturesRequest,
    output: EnableAllFeaturesResponse,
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
      payload: EnablePolicyTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnablePolicyTypeRequest,
    output: EnablePolicyTypeResponse,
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
      payload: InviteAccountToOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: InviteAccountToOrganizationRequest,
    output: InviteAccountToOrganizationResponse,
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
      payload: InviteOrganizationToTransferResponsibilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: InviteOrganizationToTransferResponsibilityRequest,
    output: InviteOrganizationToTransferResponsibilityResponse,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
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
      payload: ListAWSServiceAccessForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAWSServiceAccessForOrganizationRequest,
    output: ListAWSServiceAccessForOrganizationResponse,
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
      payload: ListAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountsRequest,
    output: ListAccountsResponse,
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
      payload: ListAccountsForParentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountsForParentRequest,
    output: ListAccountsForParentResponse,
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
      payload: ListAccountsWithInvalidEffectivePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountsWithInvalidEffectivePolicyRequest,
    output: ListAccountsWithInvalidEffectivePolicyResponse,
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
      payload: ListChildrenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListChildrenRequest,
    output: ListChildrenResponse,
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
      payload: ListCreateAccountStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCreateAccountStatusRequest,
    output: ListCreateAccountStatusResponse,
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
      payload: ListDelegatedAdministratorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDelegatedAdministratorsRequest,
    output: ListDelegatedAdministratorsResponse,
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
      payload: ListDelegatedServicesForAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDelegatedServicesForAccountRequest,
    output: ListDelegatedServicesForAccountResponse,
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
      payload: ListEffectivePolicyValidationErrorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEffectivePolicyValidationErrorsRequest,
    output: ListEffectivePolicyValidationErrorsResponse,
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
      payload: ListHandshakesForAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHandshakesForAccountRequest,
    output: ListHandshakesForAccountResponse,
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
      payload: ListHandshakesForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHandshakesForOrganizationRequest,
    output: ListHandshakesForOrganizationResponse,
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
      payload: ListInboundResponsibilityTransfersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInboundResponsibilityTransfersRequest,
    output: ListInboundResponsibilityTransfersResponse,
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
      payload: ListOrganizationalUnitsForParentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOrganizationalUnitsForParentRequest,
    output: ListOrganizationalUnitsForParentResponse,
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
      payload: ListOutboundResponsibilityTransfersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOutboundResponsibilityTransfersRequest,
    output: ListOutboundResponsibilityTransfersResponse,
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
      payload: ListParentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListParentsRequest,
    output: ListParentsResponse,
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
      payload: ListPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPoliciesRequest,
    output: ListPoliciesResponse,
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
      payload: ListPoliciesForTargetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPoliciesForTargetRequest,
    output: ListPoliciesForTargetResponse,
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
      payload: ListRootsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRootsRequest,
    output: ListRootsResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListTargetsForPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTargetsForPolicyRequest,
    output: ListTargetsForPolicyResponse,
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
      payload: MoveAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: MoveAccountRequest,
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
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponse,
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
      payload: RegisterDelegatedAdministratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterDelegatedAdministratorRequest,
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
      payload: RemoveAccountFromOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveAccountFromOrganizationRequest,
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

const resendOneTimePasscodeOperation = () =>
  ({
    name: "ResendOneTimePasscode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrganizationsV20161128.ResendOneTimePasscode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResendOneTimePasscodeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResendOneTimePasscodeRequest,
    output: ResendOneTimePasscodeResponse,
    errors: [
      organizationsErrorInvalidInputException,
      organizationsErrorAccessDeniedException,
      organizationsErrorUnsupportedAPIEndpointException,
      organizationsErrorHandshakeNotFoundException,
      organizationsErrorConcurrentModificationException,
      organizationsErrorConstraintViolationException,
      organizationsErrorOneTimePasscodeResendCooldownException,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: TerminateResponsibilityTransferRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateResponsibilityTransferRequest,
    output: TerminateResponsibilityTransferResponse,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateOrganizationalUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateOrganizationalUnitRequest,
    output: UpdateOrganizationalUnitResponse,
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
      payload: UpdatePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePolicyRequest,
    output: UpdatePolicyResponse,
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
      payload: UpdateResponsibilityTransferRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateResponsibilityTransferRequest,
    output: UpdateResponsibilityTransferResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(acceptHandshakeOperation()),
  );

/** Attaches a policy to a root, an organizational unit (OU), or an individual account. How the policy affects accounts depends on the type of policy. Refer to the Organizations User Guide for information about each policy type: Success means AWS accepted the request. */
export const makeAttachPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(attachPolicyOperation()),
  );

/** Cancels a Handshake. */
export const makeCancelHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(cancelHandshakeOperation()),
  );

/** Closes an Amazon Web Services member account within an organization. You can close an account when all features are enabled . You can't close the management account with this API. This is an asynchronous request that Amazon Web Services performs in the background. Because CloseAccount operates asynchronously, it can return a successful completion message even though account closure might still be in progress. You need to wait a few minutes before the account is fully closed. To check the status of the request, do one of the following: Success means AWS accepted the request. */
export const makeCloseAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(closeAccountOperation()),
  );

/** Creates an Amazon Web Services account that is automatically a member of the organization whose credentials made the request. This is an asynchronous request that Amazon Web Services performs in the background. Because CreateAccount operates asynchronously, it can return a successful completion message even though account initialization might still be in progress. You might need to wait a few minutes before you can successfully access the account. To check the status of the request, do one of the following: */
export const makeCreateAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(createAccountOperation()),
  );

/** This action is available if all of the following are true: */
export const makeCreateGovCloudAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(createGovCloudAccountOperation()),
  );

/** Creates an Amazon Web Services organization. The account whose user is calling the CreateOrganization operation automatically becomes the management account of the new organization. */
export const makeCreateOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(createOrganizationOperation()),
  );

/** Creates an organizational unit (OU) within a root or parent OU. An OU is a container for accounts that enables you to organize your accounts to apply policies according to your business requirements. The number of levels deep that you can nest OUs is dependent upon the policy types enabled for that root. For service control policies, the limit is five. */
export const makeCreateOrganizationalUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      createOrganizationalUnitOperation(),
    ),
  );

/** Creates a policy of a specified type that you can attach to a root, an organizational unit (OU), or an individual Amazon Web Services account. */
export const makeCreatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(createPolicyOperation()),
  );

/** Declines a Handshake. */
export const makeDeclineHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(declineHandshakeOperation()),
  );

/** Deletes the organization. You can delete an organization only by using credentials from the management account. The organization must be empty of member accounts. Success means AWS accepted the request. */
export const makeDeleteOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(deleteOrganizationOperation()),
  );

/** Deletes an organizational unit (OU) from a root or another OU. You must first remove all accounts and child OUs from the OU that you want to delete. Success means AWS accepted the request. */
export const makeDeleteOrganizationalUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      deleteOrganizationalUnitOperation(),
    ),
  );

/** Deletes the specified policy from your organization. Before you perform this operation, you must first detach the policy from all organizational units (OUs), roots, and accounts. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(deletePolicyOperation()),
  );

/** Deletes the resource policy from your organization. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(deleteResourcePolicyOperation()),
  );

/** Removes the specified member Amazon Web Services account as a delegated administrator for the specified Amazon Web Services service. Success means AWS accepted the request. */
export const makeDeregisterDelegatedAdministrator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      deregisterDelegatedAdministratorOperation(),
    ),
  );

/** Retrieves Organizations-related information about the specified account. */
export const makeDescribeAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(describeAccountOperation()),
  );

/** Retrieves the current status of an asynchronous request to create an account. */
export const makeDescribeCreateAccountStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      describeCreateAccountStatusOperation(),
    ),
  );

/** Returns the contents of the effective policy for specified policy type and account. The effective policy is the aggregation of any policies of the specified type that the account inherits, plus any policy of that type that is directly attached to the account. */
export const makeDescribeEffectivePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(describeEffectivePolicyOperation()),
  );

/** Returns details for a handshake. A handshake is the secure exchange of information between two Amazon Web Services accounts: a sender and a recipient. */
export const makeDescribeHandshake = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(describeHandshakeOperation()),
  );

/** Retrieves information about the organization that the user's account belongs to. */
export const makeDescribeOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(describeOrganizationOperation()),
  );

/** Retrieves information about an organizational unit (OU). */
export const makeDescribeOrganizationalUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      describeOrganizationalUnitOperation(),
    ),
  );

/** Retrieves information about a policy. */
export const makeDescribePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(describePolicyOperation()),
  );

/** Retrieves information about a resource policy. */
export const makeDescribeResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(describeResourcePolicyOperation()),
  );

/** Returns details for a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
export const makeDescribeResponsibilityTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      describeResponsibilityTransferOperation(),
    ),
  );

/** Detaches a policy from a target root, organizational unit (OU), or account. Success means AWS accepted the request. */
export const makeDetachPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(detachPolicyOperation()),
  );

/** Disables the integration of an Amazon Web Services service (the service that is specified by ServicePrincipal) with Organizations. When you disable integration, the specified service no longer can create a service-linked role in new accounts in your organization. This means the service can't perform operations on your behalf on any new accounts in your organization. The service can still perform operations in older accounts until the service completes its clean-up from Organizations. Success means AWS accepted the request. */
export const makeDisableAWSServiceAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(disableAWSServiceAccessOperation()),
  );

/** Disables an organizational policy type in a root. A policy of a certain type can be attached to entities in a root only if that type is enabled in the root. After you perform this operation, you no longer can attach policies of the specified type to that root or to any organizational unit (OU) or account in that root. You can undo this by using the EnablePolicyType operation. */
export const makeDisablePolicyType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(disablePolicyTypeOperation()),
  );

/** Provides an Amazon Web Services service (the service that is specified by ServicePrincipal) with permissions to view the structure of an organization, create a service-linked role in all the accounts in the organization, and allow the service to perform operations on behalf of the organization and its accounts. Establishing these permissions can be a first step in enabling the integration of an Amazon Web Services service with Organizations. Success means AWS accepted the request. */
export const makeEnableAWSServiceAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(enableAWSServiceAccessOperation()),
  );

/** Enables all features in an organization. This enables the use of organization policies that can restrict the services and actions that can be called in each account. Until you enable all features, you have access only to consolidated billing, and you can't use any of the advanced account administration features that Organizations supports. For more information, see Enabling all features in your organization in the Organizations User Guide. */
export const makeEnableAllFeatures = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(enableAllFeaturesOperation()),
  );

/** Enables a policy type in a root. After you enable a policy type in a root, you can attach policies of that type to the root, any organizational unit (OU), or account in that root. You can undo this by using the DisablePolicyType operation. */
export const makeEnablePolicyType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(enablePolicyTypeOperation()),
  );

/** Sends an invitation to another account to join your organization as a member account. Organizations sends email on your behalf to the email address that is associated with the other account's owner. The invitation is implemented as a Handshake whose details are in the response. */
export const makeInviteAccountToOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      inviteAccountToOrganizationOperation(),
    ),
  );

/** Sends an invitation to another organization's management account to designate your account with the specified responsibilities for their organization. The invitation is implemented as a Handshake whose details are in the response. */
export const makeInviteOrganizationToTransferResponsibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      inviteOrganizationToTransferResponsibilityOperation(),
    ),
  );

/** Removes a member account from its parent organization. This version of the operation is performed by the account that wants to leave. To remove a member account as a user in the management account, use RemoveAccountFromOrganization instead. Success means AWS accepted the request. */
export const makeLeaveOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(leaveOrganizationOperation()),
  );

/** Returns a list of the Amazon Web Services services that you enabled to integrate with your organization. After a service on this list creates the resources that it requires for the integration, it can perform operations on your organization and its accounts. This call returns one page. Use listAWSServiceAccessForOrganizationPages to read subsequent pages. */
export const makeListAWSServiceAccessForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listAWSServiceAccessForOrganizationOperation(),
    ),
  );

/** Lists all the accounts in the organization. To request only the accounts in a specified root or organizational unit (OU), use the ListAccountsForParent operation instead. This call returns one page. Use listAccountsPages to read subsequent pages. */
export const makeListAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listAccountsOperation()),
  );

/** Lists the accounts in an organization that are contained by the specified target root or organizational unit (OU). If you specify the root, you get a list of all the accounts that aren't in any OU. If you specify an OU, you get a list of all the accounts in only that OU and not in any child OUs. To get a list of all accounts in the organization, use the ListAccounts operation. This call returns one page. Use listAccountsForParentPages to read subsequent pages. */
export const makeListAccountsForParent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listAccountsForParentOperation()),
  );

/** Lists all the accounts in an organization that have invalid effective policies. An invalid effective policy is an effective policy that fails validation checks, resulting in the effective policy not being fully enforced on all the intended accounts within an organization. This call returns one page. Use listAccountsWithInvalidEffectivePolicyPages to read subsequent pages. */
export const makeListAccountsWithInvalidEffectivePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listAccountsWithInvalidEffectivePolicyOperation(),
    ),
  );

/** Lists all of the organizational units (OUs) or accounts that are contained in the specified parent OU or root. This operation, along with ListParents enables you to traverse the tree structure that makes up this root. This call returns one page. Use listChildrenPages to read subsequent pages. */
export const makeListChildren = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listChildrenOperation()),
  );

/** Lists the account creation requests that match the specified status that is currently being tracked for the organization. This call returns one page. Use listCreateAccountStatusPages to read subsequent pages. */
export const makeListCreateAccountStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listCreateAccountStatusOperation()),
  );

/** Lists the Amazon Web Services accounts that are designated as delegated administrators in this organization. This call returns one page. Use listDelegatedAdministratorsPages to read subsequent pages. */
export const makeListDelegatedAdministrators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listDelegatedAdministratorsOperation(),
    ),
  );

/** List the Amazon Web Services services for which the specified account is a delegated administrator. This call returns one page. Use listDelegatedServicesForAccountPages to read subsequent pages. */
export const makeListDelegatedServicesForAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listDelegatedServicesForAccountOperation(),
    ),
  );

/** Lists all the validation errors on an effective policy for a specified account and policy type. This call returns one page. Use listEffectivePolicyValidationErrorsPages to read subsequent pages. */
export const makeListEffectivePolicyValidationErrors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listEffectivePolicyValidationErrorsOperation(),
    ),
  );

/** Lists the recent handshakes that you have received. This call returns one page. Use listHandshakesForAccountPages to read subsequent pages. */
export const makeListHandshakesForAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listHandshakesForAccountOperation(),
    ),
  );

/** Lists the recent handshakes that you have sent. This call returns one page. Use listHandshakesForOrganizationPages to read subsequent pages. */
export const makeListHandshakesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listHandshakesForOrganizationOperation(),
    ),
  );

/** Lists transfers that allow you to manage the specified responsibilities for another organization. This operation returns both transfer invitations and transfers. */
export const makeListInboundResponsibilityTransfers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listInboundResponsibilityTransfersOperation(),
    ),
  );

/** Lists the organizational units (OUs) in a parent organizational unit or root. This call returns one page. Use listOrganizationalUnitsForParentPages to read subsequent pages. */
export const makeListOrganizationalUnitsForParent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listOrganizationalUnitsForParentOperation(),
    ),
  );

/** Lists transfers that allow an account outside your organization to manage the specified responsibilities for your organization. This operation returns both transfer invitations and transfers. */
export const makeListOutboundResponsibilityTransfers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      listOutboundResponsibilityTransfersOperation(),
    ),
  );

/** Lists the root or organizational units (OUs) that serve as the immediate parent of the specified child OU or account. This operation, along with ListChildren enables you to traverse the tree structure that makes up this root. This call returns one page. Use listParentsPages to read subsequent pages. */
export const makeListParents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listParentsOperation()),
  );

/** Retrieves the list of all policies in an organization of a specified type. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listPoliciesOperation()),
  );

/** Lists the policies that are directly attached to the specified target root, organizational unit (OU), or account. You must specify the policy type that you want included in the returned list. This call returns one page. Use listPoliciesForTargetPages to read subsequent pages. */
export const makeListPoliciesForTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listPoliciesForTargetOperation()),
  );

/** Lists the roots that are defined in the current organization. This call returns one page. Use listRootsPages to read subsequent pages. */
export const makeListRoots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listRootsOperation()),
  );

/** Lists tags that are attached to the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listTagsForResourceOperation()),
  );

/** Lists all the roots, organizational units (OUs), and accounts that the specified policy is attached to. This call returns one page. Use listTargetsForPolicyPages to read subsequent pages. */
export const makeListTargetsForPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(listTargetsForPolicyOperation()),
  );

/** Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU. Success means AWS accepted the request. */
export const makeMoveAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(moveAccountOperation()),
  );

/** Creates or updates a resource policy. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(putResourcePolicyOperation()),
  );

/** Enables the specified member account to administer the Organizations features of the specified Amazon Web Services service. It grants read-only access to Organizations service data. The account still requires IAM permissions to access and administer the Amazon Web Services service. Success means AWS accepted the request. */
export const makeRegisterDelegatedAdministrator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      registerDelegatedAdministratorOperation(),
    ),
  );

/** Removes the specified account from the organization. Success means AWS accepted the request. */
export const makeRemoveAccountFromOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      removeAccountFromOrganizationOperation(),
    ),
  );

/** Sends a new one-time passcode for a resource that requires one. We send the passcode to the primary email address of the account. The new passcode replaces the previous one, which no longer works. The new passcode is valid for 15 minutes. */
export const makeResendOneTimePasscode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(resendOneTimePasscodeOperation()),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(tagResourceOperation()),
  );

/** Ends a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
export const makeTerminateResponsibilityTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      terminateResponsibilityTransferOperation(),
    ),
  );

/** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(untagResourceOperation()),
  );

/** Renames the specified organizational unit (OU). The ID and ARN don't change. The child OUs and accounts remain in place, and any attached policies of the OU remain attached. */
export const makeUpdateOrganizationalUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      updateOrganizationalUnitOperation(),
    ),
  );

/** Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type. */
export const makeUpdatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(updatePolicyOperation()),
  );

/** Updates a transfer. A transfer is the arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
export const makeUpdateResponsibilityTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(organizationsService)(
      updateResponsibilityTransferOperation(),
    ),
  );

/** The makeOrganizationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOrganizationsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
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
    describeEffectivePolicy: bindOperation(describeEffectivePolicyOperation()),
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
    disableAWSServiceAccess: bindOperation(disableAWSServiceAccessOperation()),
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
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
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
    /** Sends a new one-time passcode for a resource that requires one. We send the passcode to the primary email address of the account. The new passcode replaces the previous one, which no longer works. The new passcode is valid for 15 minutes. */
    resendOneTimePasscode: bindOperation(resendOneTimePasscodeOperation()),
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
});
