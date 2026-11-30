import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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
        url: "https://organizations.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://organizations.{region}.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://organizations.{region}.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://organizations.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://organizations.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations.{region}.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://organizations.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://organizations.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://organizations.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations.{region}.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations.{region}.amazonaws.eu",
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
        url: "https://organizations-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://organizations-fips.{region}.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://organizations.{region}.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://organizations.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://organizations-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations-fips.{region}.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations-fips.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://organizations-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://organizations-fips.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://organizations-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations-fips.{region}.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations-fips.{region}.amazonaws.eu",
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
        url: "https://organizations.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://organizations.{region}.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://organizations.{region}.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://organizations.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://organizations.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations.{region}.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations.{region}.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://organizations.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://organizations.{region}.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://organizations.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations.{region}.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations.{region}.api.amazonwebservices.eu",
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
        url: "https://organizations-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://organizations-fips.{region}.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://organizations.{region}.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["us-gov-east-1", "aws-us-gov-global"],
        url: "https://organizations.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1", "aws-cn-global"],
        url: "https://organizations-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://organizations-fips.{region}.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://organizations-fips.{region}.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://organizations-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://organizations-fips.{region}.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://organizations-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://organizations-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://organizations-fips.{region}.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://organizations-fips.{region}.api.amazonwebservices.eu",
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

const organizationsErrors = {
  InvalidInputException: {
    name: "InvalidInputException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInputException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  AccessDeniedForDependencyException: {
    name: "AccessDeniedForDependencyException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedForDependencyException,
  },
  AWSOrganizationsNotInUseException: {
    name: "AWSOrganizationsNotInUseException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: AWSOrganizationsNotInUseException,
  },
  HandshakeNotFoundException: {
    name: "HandshakeNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: HandshakeNotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  ConstraintViolationException: {
    name: "ConstraintViolationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConstraintViolationException,
  },
  HandshakeAlreadyInStateException: {
    name: "HandshakeAlreadyInStateException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: HandshakeAlreadyInStateException,
  },
  HandshakeConstraintViolationException: {
    name: "HandshakeConstraintViolationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: HandshakeConstraintViolationException,
  },
  InvalidHandshakeTransitionException: {
    name: "InvalidHandshakeTransitionException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: InvalidHandshakeTransitionException,
  },
  MasterCannotLeaveOrganizationException: {
    name: "MasterCannotLeaveOrganizationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: MasterCannotLeaveOrganizationException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  ServiceException: {
    name: "ServiceException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceException,
  },
  PolicyChangesInProgressException: {
    name: "PolicyChangesInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyChangesInProgressException,
  },
  UnsupportedAPIEndpointException: {
    name: "UnsupportedAPIEndpointException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: UnsupportedAPIEndpointException,
  },
  PolicyNotFoundException: {
    name: "PolicyNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: PolicyNotFoundException,
  },
  TargetNotFoundException: {
    name: "TargetNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TargetNotFoundException,
  },
  DuplicatePolicyAttachmentException: {
    name: "DuplicatePolicyAttachmentException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicatePolicyAttachmentException,
  },
  PolicyTypeNotEnabledException: {
    name: "PolicyTypeNotEnabledException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: PolicyTypeNotEnabledException,
  },
  AccountNotFoundException: {
    name: "AccountNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: AccountNotFoundException,
  },
  AccountAlreadyClosedException: {
    name: "AccountAlreadyClosedException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AccountAlreadyClosedException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  FinalizingOrganizationException: {
    name: "FinalizingOrganizationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: FinalizingOrganizationException,
  },
  AlreadyInOrganizationException: {
    name: "AlreadyInOrganizationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AlreadyInOrganizationException,
  },
  ParentNotFoundException: {
    name: "ParentNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ParentNotFoundException,
  },
  DuplicateOrganizationalUnitException: {
    name: "DuplicateOrganizationalUnitException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicateOrganizationalUnitException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedPolicyDocumentException,
  },
  DuplicatePolicyException: {
    name: "DuplicatePolicyException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicatePolicyException,
  },
  PolicyTypeNotAvailableForOrganizationException: {
    name: "PolicyTypeNotAvailableForOrganizationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: PolicyTypeNotAvailableForOrganizationException,
  },
  OrganizationNotEmptyException: {
    name: "OrganizationNotEmptyException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: OrganizationNotEmptyException,
  },
  OrganizationalUnitNotFoundException: {
    name: "OrganizationalUnitNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: OrganizationalUnitNotFoundException,
  },
  OrganizationalUnitNotEmptyException: {
    name: "OrganizationalUnitNotEmptyException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: OrganizationalUnitNotEmptyException,
  },
  PolicyInUseException: {
    name: "PolicyInUseException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: PolicyInUseException,
  },
  ResourcePolicyNotFoundException: {
    name: "ResourcePolicyNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourcePolicyNotFoundException,
  },
  AccountNotRegisteredException: {
    name: "AccountNotRegisteredException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AccountNotRegisteredException,
  },
  CreateAccountStatusNotFoundException: {
    name: "CreateAccountStatusNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CreateAccountStatusNotFoundException,
  },
  EffectivePolicyNotFoundException: {
    name: "EffectivePolicyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EffectivePolicyNotFoundException,
  },
  ResponsibilityTransferNotFoundException: {
    name: "ResponsibilityTransferNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResponsibilityTransferNotFoundException,
  },
  PolicyNotAttachedException: {
    name: "PolicyNotAttachedException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: PolicyNotAttachedException,
  },
  RootNotFoundException: {
    name: "RootNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: RootNotFoundException,
  },
  PolicyTypeAlreadyEnabledException: {
    name: "PolicyTypeAlreadyEnabledException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: PolicyTypeAlreadyEnabledException,
  },
  AccountOwnerNotVerifiedException: {
    name: "AccountOwnerNotVerifiedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccountOwnerNotVerifiedException,
  },
  DuplicateHandshakeException: {
    name: "DuplicateHandshakeException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicateHandshakeException,
  },
  ChildNotFoundException: {
    name: "ChildNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ChildNotFoundException,
  },
  DestinationParentNotFoundException: {
    name: "DestinationParentNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DestinationParentNotFoundException,
  },
  SourceParentNotFoundException: {
    name: "SourceParentNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: SourceParentNotFoundException,
  },
  DuplicateAccountException: {
    name: "DuplicateAccountException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicateAccountException,
  },
  AccountAlreadyRegisteredException: {
    name: "AccountAlreadyRegisteredException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AccountAlreadyRegisteredException,
  },
  InvalidResponsibilityTransferTransitionException: {
    name: "InvalidResponsibilityTransferTransitionException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: InvalidResponsibilityTransferTransitionException,
  },
  ResponsibilityTransferAlreadyInStatusException: {
    name: "ResponsibilityTransferAlreadyInStatusException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResponsibilityTransferAlreadyInStatusException,
  },
};

const acceptHandshakeOperation = {
  name: "AcceptHandshake",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.AcceptHandshake",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AcceptHandshakeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AcceptHandshakeRequest,
  output: AcceptHandshakeResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccessDeniedForDependencyException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.HandshakeNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.HandshakeAlreadyInStateException,
    organizationsErrors.HandshakeConstraintViolationException,
    organizationsErrors.InvalidHandshakeTransitionException,
    organizationsErrors.MasterCannotLeaveOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const attachPolicyOperation = {
  name: "AttachPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.AttachPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AttachPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AttachPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.PolicyChangesInProgressException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.PolicyNotFoundException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.DuplicatePolicyAttachmentException,
    organizationsErrors.PolicyTypeNotEnabledException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const cancelHandshakeOperation = {
  name: "CancelHandshake",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CancelHandshake",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelHandshakeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelHandshakeRequest,
  output: CancelHandshakeResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.HandshakeNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.HandshakeAlreadyInStateException,
    organizationsErrors.InvalidHandshakeTransitionException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const closeAccountOperation = {
  name: "CloseAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CloseAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CloseAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CloseAccountRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.AccountAlreadyClosedException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConflictException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const createAccountOperation = {
  name: "CreateAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CreateAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateAccountRequest,
  output: CreateAccountResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.FinalizingOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const createGovCloudAccountOperation = {
  name: "CreateGovCloudAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CreateGovCloudAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGovCloudAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateGovCloudAccountRequest,
  output: CreateGovCloudAccountResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.FinalizingOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const createOrganizationOperation = {
  name: "CreateOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CreateOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateOrganizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateOrganizationRequest,
  output: CreateOrganizationResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccessDeniedForDependencyException,
    organizationsErrors.AlreadyInOrganizationException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const createOrganizationalUnitOperation = {
  name: "CreateOrganizationalUnit",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CreateOrganizationalUnit",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateOrganizationalUnitRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateOrganizationalUnitRequest,
  output: CreateOrganizationalUnitResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ParentNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.DuplicateOrganizationalUnitException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const createPolicyOperation = {
  name: "CreatePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.CreatePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreatePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreatePolicyRequest,
  output: CreatePolicyResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.MalformedPolicyDocumentException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.DuplicatePolicyException,
    organizationsErrors.PolicyTypeNotAvailableForOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const declineHandshakeOperation = {
  name: "DeclineHandshake",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DeclineHandshake",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeclineHandshakeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeclineHandshakeRequest,
  output: DeclineHandshakeResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.HandshakeNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.HandshakeAlreadyInStateException,
    organizationsErrors.InvalidHandshakeTransitionException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const deleteOrganizationOperation = {
  name: "DeleteOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DeleteOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.OrganizationNotEmptyException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const deleteOrganizationalUnitOperation = {
  name: "DeleteOrganizationalUnit",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DeleteOrganizationalUnit",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteOrganizationalUnitRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteOrganizationalUnitRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.OrganizationalUnitNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.OrganizationalUnitNotEmptyException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const deletePolicyOperation = {
  name: "DeletePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DeletePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeletePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeletePolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.PolicyNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.PolicyInUseException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DeleteResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ResourcePolicyNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const deregisterDelegatedAdministratorOperation = {
  name: "DeregisterDelegatedAdministrator",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.DeregisterDelegatedAdministrator",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterDelegatedAdministratorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterDelegatedAdministratorRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.AccountNotRegisteredException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeAccountOperation = {
  name: "DescribeAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAccountRequest,
  output: DescribeAccountResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeCreateAccountStatusOperation = {
  name: "DescribeCreateAccountStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeCreateAccountStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeCreateAccountStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeCreateAccountStatusRequest,
  output: DescribeCreateAccountStatusResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.CreateAccountStatusNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeEffectivePolicyOperation = {
  name: "DescribeEffectivePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeEffectivePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeEffectivePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeEffectivePolicyRequest,
  output: DescribeEffectivePolicyResponse,
  errors: [
    organizationsErrors.EffectivePolicyNotFoundException,
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeHandshakeOperation = {
  name: "DescribeHandshake",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeHandshake",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeHandshakeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeHandshakeRequest,
  output: DescribeHandshakeResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.HandshakeNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeOrganizationOperation = {
  name: "DescribeOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: DescribeOrganizationResponse,
  errors: [
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeOrganizationalUnitOperation = {
  name: "DescribeOrganizationalUnit",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeOrganizationalUnit",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeOrganizationalUnitRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeOrganizationalUnitRequest,
  output: DescribeOrganizationalUnitResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.OrganizationalUnitNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describePolicyOperation = {
  name: "DescribePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribePolicyRequest,
  output: DescribePolicyResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.PolicyNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeResourcePolicyOperation = {
  name: "DescribeResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: DescribeResourcePolicyResponse,
  errors: [
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ResourcePolicyNotFoundException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const describeResponsibilityTransferOperation = {
  name: "DescribeResponsibilityTransfer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DescribeResponsibilityTransfer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeResponsibilityTransferRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeResponsibilityTransferRequest,
  output: DescribeResponsibilityTransferResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ResponsibilityTransferNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const detachPolicyOperation = {
  name: "DetachPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DetachPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DetachPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DetachPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.PolicyChangesInProgressException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.PolicyNotFoundException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.PolicyNotAttachedException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const disableAWSServiceAccessOperation = {
  name: "DisableAWSServiceAccess",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DisableAWSServiceAccess",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableAWSServiceAccessRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableAWSServiceAccessRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const disablePolicyTypeOperation = {
  name: "DisablePolicyType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.DisablePolicyType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisablePolicyTypeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisablePolicyTypeRequest,
  output: DisablePolicyTypeResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.PolicyChangesInProgressException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.RootNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.PolicyTypeNotEnabledException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const enableAWSServiceAccessOperation = {
  name: "EnableAWSServiceAccess",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.EnableAWSServiceAccess",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableAWSServiceAccessRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableAWSServiceAccessRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const enableAllFeaturesOperation = {
  name: "EnableAllFeatures",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.EnableAllFeatures",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableAllFeaturesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableAllFeaturesRequest,
  output: EnableAllFeaturesResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.HandshakeConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const enablePolicyTypeOperation = {
  name: "EnablePolicyType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.EnablePolicyType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnablePolicyTypeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnablePolicyTypeRequest,
  output: EnablePolicyTypeResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.PolicyChangesInProgressException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.RootNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.PolicyTypeAlreadyEnabledException,
    organizationsErrors.PolicyTypeNotAvailableForOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const inviteAccountToOrganizationOperation = {
  name: "InviteAccountToOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.InviteAccountToOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: InviteAccountToOrganizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: InviteAccountToOrganizationRequest,
  output: InviteAccountToOrganizationResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccountOwnerNotVerifiedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.DuplicateHandshakeException,
    organizationsErrors.FinalizingOrganizationException,
    organizationsErrors.HandshakeConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const inviteOrganizationToTransferResponsibilityOperation = {
  name: "InviteOrganizationToTransferResponsibility",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.InviteOrganizationToTransferResponsibility",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: InviteOrganizationToTransferResponsibilityRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: InviteOrganizationToTransferResponsibilityRequest,
  output: InviteOrganizationToTransferResponsibilityResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.DuplicateHandshakeException,
    organizationsErrors.HandshakeConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const leaveOrganizationOperation = {
  name: "LeaveOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.LeaveOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.MasterCannotLeaveOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listAWSServiceAccessForOrganizationOperation = {
  name: "ListAWSServiceAccessForOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListAWSServiceAccessForOrganizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAWSServiceAccessForOrganizationRequest,
  output: ListAWSServiceAccessForOrganizationResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listAccountsOperation = {
  name: "ListAccounts",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListAccounts",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListAccountsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAccountsRequest,
  output: ListAccountsResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listAccountsForParentOperation = {
  name: "ListAccountsForParent",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListAccountsForParent",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListAccountsForParentRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAccountsForParentRequest,
  output: ListAccountsForParentResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ParentNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listAccountsWithInvalidEffectivePolicyOperation = {
  name: "ListAccountsWithInvalidEffectivePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.ListAccountsWithInvalidEffectivePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Accounts",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListAccountsWithInvalidEffectivePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAccountsWithInvalidEffectivePolicyRequest,
  output: ListAccountsWithInvalidEffectivePolicyResponse,
  errors: [
    organizationsErrors.EffectivePolicyNotFoundException,
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listChildrenOperation = {
  name: "ListChildren",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListChildren",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListChildrenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListChildrenRequest,
  output: ListChildrenResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ParentNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listCreateAccountStatusOperation = {
  name: "ListCreateAccountStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListCreateAccountStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListCreateAccountStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListCreateAccountStatusRequest,
  output: ListCreateAccountStatusResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listDelegatedAdministratorsOperation = {
  name: "ListDelegatedAdministrators",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListDelegatedAdministrators",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "DelegatedAdministrators",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListDelegatedAdministratorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDelegatedAdministratorsRequest,
  output: ListDelegatedAdministratorsResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listDelegatedServicesForAccountOperation = {
  name: "ListDelegatedServicesForAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListDelegatedServicesForAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "DelegatedServices",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListDelegatedServicesForAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDelegatedServicesForAccountRequest,
  output: ListDelegatedServicesForAccountResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.AccountNotRegisteredException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listEffectivePolicyValidationErrorsOperation = {
  name: "ListEffectivePolicyValidationErrors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.ListEffectivePolicyValidationErrors",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "EffectivePolicyValidationErrors",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListEffectivePolicyValidationErrorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListEffectivePolicyValidationErrorsRequest,
  output: ListEffectivePolicyValidationErrorsResponse,
  errors: [
    organizationsErrors.EffectivePolicyNotFoundException,
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listHandshakesForAccountOperation = {
  name: "ListHandshakesForAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListHandshakesForAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListHandshakesForAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListHandshakesForAccountRequest,
  output: ListHandshakesForAccountResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listHandshakesForOrganizationOperation = {
  name: "ListHandshakesForOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListHandshakesForOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListHandshakesForOrganizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListHandshakesForOrganizationRequest,
  output: ListHandshakesForOrganizationResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listInboundResponsibilityTransfersOperation = {
  name: "ListInboundResponsibilityTransfers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.ListInboundResponsibilityTransfers",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListInboundResponsibilityTransfersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListInboundResponsibilityTransfersRequest,
  output: ListInboundResponsibilityTransfersResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ResponsibilityTransferNotFoundException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listOrganizationalUnitsForParentOperation = {
  name: "ListOrganizationalUnitsForParent",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.ListOrganizationalUnitsForParent",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListOrganizationalUnitsForParentRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListOrganizationalUnitsForParentRequest,
  output: ListOrganizationalUnitsForParentResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ParentNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listOutboundResponsibilityTransfersOperation = {
  name: "ListOutboundResponsibilityTransfers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSOrganizationsV20161128.ListOutboundResponsibilityTransfers",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListOutboundResponsibilityTransfersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListOutboundResponsibilityTransfersRequest,
  output: ListOutboundResponsibilityTransfersResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listParentsOperation = {
  name: "ListParents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListParents",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListParentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListParentsRequest,
  output: ListParentsResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ChildNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listPoliciesOperation = {
  name: "ListPolicies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListPolicies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListPoliciesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListPoliciesRequest,
  output: ListPoliciesResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listPoliciesForTargetOperation = {
  name: "ListPoliciesForTarget",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListPoliciesForTarget",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListPoliciesForTargetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListPoliciesForTargetRequest,
  output: ListPoliciesForTargetResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listRootsOperation = {
  name: "ListRoots",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListRoots",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListRootsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListRootsRequest,
  output: ListRootsResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Tags",
  },
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const listTargetsForPolicyOperation = {
  name: "ListTargetsForPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.ListTargetsForPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListTargetsForPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTargetsForPolicyRequest,
  output: ListTargetsForPolicyResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.PolicyNotFoundException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const moveAccountOperation = {
  name: "MoveAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.MoveAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: MoveAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: MoveAccountRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.DestinationParentNotFoundException,
    organizationsErrors.SourceParentNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.DuplicateAccountException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.PutResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutResourcePolicyRequest,
  output: PutResourcePolicyResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const registerDelegatedAdministratorOperation = {
  name: "RegisterDelegatedAdministrator",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.RegisterDelegatedAdministrator",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterDelegatedAdministratorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterDelegatedAdministratorRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.AccountAlreadyRegisteredException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const removeAccountFromOrganizationOperation = {
  name: "RemoveAccountFromOrganization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.RemoveAccountFromOrganization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RemoveAccountFromOrganizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RemoveAccountFromOrganizationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AccountNotFoundException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.MasterCannotLeaveOrganizationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const terminateResponsibilityTransferOperation = {
  name: "TerminateResponsibilityTransfer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.TerminateResponsibilityTransfer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TerminateResponsibilityTransferRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TerminateResponsibilityTransferRequest,
  output: TerminateResponsibilityTransferResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ResponsibilityTransferNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.InvalidResponsibilityTransferTransitionException,
    organizationsErrors.ResponsibilityTransferAlreadyInStatusException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.TargetNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const updateOrganizationalUnitOperation = {
  name: "UpdateOrganizationalUnit",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.UpdateOrganizationalUnit",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateOrganizationalUnitRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateOrganizationalUnitRequest,
  output: UpdateOrganizationalUnitResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.OrganizationalUnitNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.DuplicateOrganizationalUnitException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const updatePolicyOperation = {
  name: "UpdatePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.UpdatePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdatePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdatePolicyRequest,
  output: UpdatePolicyResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.MalformedPolicyDocumentException,
    organizationsErrors.PolicyChangesInProgressException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.PolicyNotFoundException,
    organizationsErrors.ConcurrentModificationException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.DuplicatePolicyException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

const updateResponsibilityTransferOperation = {
  name: "UpdateResponsibilityTransfer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSOrganizationsV20161128.UpdateResponsibilityTransfer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateResponsibilityTransferRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateResponsibilityTransferRequest,
  output: UpdateResponsibilityTransferResponse,
  errors: [
    organizationsErrors.InvalidInputException,
    organizationsErrors.AccessDeniedException,
    organizationsErrors.UnsupportedAPIEndpointException,
    organizationsErrors.AWSOrganizationsNotInUseException,
    organizationsErrors.ResponsibilityTransferNotFoundException,
    organizationsErrors.ConstraintViolationException,
    organizationsErrors.TooManyRequestsException,
    organizationsErrors.ServiceException,
  ],
} as const;

/** The makeOrganizationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOrganizationsClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(organizationsService);
  const bindOperationPages = aws.bindOperationPages(organizationsService);
  return {
    /** Accepts a handshake by sending an ACCEPTED response to the sender. You can view accepted handshakes in API responses for 30 days before they are deleted. */
    acceptHandshake: bindOperation(acceptHandshakeOperation),
    /** Attaches a policy to a root, an organizational unit (OU), or an individual account. How the policy affects accounts depends on the type of policy. Refer to the Organizations User Guide for information about each policy type: Success means AWS accepted the request. */
    attachPolicy: bindOperation(attachPolicyOperation),
    /** Cancels a Handshake. */
    cancelHandshake: bindOperation(cancelHandshakeOperation),
    /** Closes an Amazon Web Services member account within an organization. You can close an account when all features are enabled . You can't close the management account with this API. This is an asynchronous request that Amazon Web Services performs in the background. Because CloseAccount operates asynchronously, it can return a successful completion message even though account closure might still be in progress. You need to wait a few minutes before the account is fully closed. To check the status of the request, do one of the following: Success means AWS accepted the request. */
    closeAccount: bindOperation(closeAccountOperation),
    /** Creates an Amazon Web Services account that is automatically a member of the organization whose credentials made the request. This is an asynchronous request that Amazon Web Services performs in the background. Because CreateAccount operates asynchronously, it can return a successful completion message even though account initialization might still be in progress. You might need to wait a few minutes before you can successfully access the account. To check the status of the request, do one of the following: */
    createAccount: bindOperation(createAccountOperation),
    /** This action is available if all of the following are true: */
    createGovCloudAccount: bindOperation(createGovCloudAccountOperation),
    /** Creates an Amazon Web Services organization. The account whose user is calling the CreateOrganization operation automatically becomes the management account of the new organization. */
    createOrganization: bindOperation(createOrganizationOperation),
    /** Creates an organizational unit (OU) within a root or parent OU. An OU is a container for accounts that enables you to organize your accounts to apply policies according to your business requirements. The number of levels deep that you can nest OUs is dependent upon the policy types enabled for that root. For service control policies, the limit is five. */
    createOrganizationalUnit: bindOperation(createOrganizationalUnitOperation),
    /** Creates a policy of a specified type that you can attach to a root, an organizational unit (OU), or an individual Amazon Web Services account. */
    createPolicy: bindOperation(createPolicyOperation),
    /** Declines a Handshake. */
    declineHandshake: bindOperation(declineHandshakeOperation),
    /** Deletes the organization. You can delete an organization only by using credentials from the management account. The organization must be empty of member accounts. Success means AWS accepted the request. */
    deleteOrganization: bindOperation(deleteOrganizationOperation),
    /** Deletes an organizational unit (OU) from a root or another OU. You must first remove all accounts and child OUs from the OU that you want to delete. Success means AWS accepted the request. */
    deleteOrganizationalUnit: bindOperation(deleteOrganizationalUnitOperation),
    /** Deletes the specified policy from your organization. Before you perform this operation, you must first detach the policy from all organizational units (OUs), roots, and accounts. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation),
    /** Deletes the resource policy from your organization. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Removes the specified member Amazon Web Services account as a delegated administrator for the specified Amazon Web Services service. Success means AWS accepted the request. */
    deregisterDelegatedAdministrator: bindOperation(
      deregisterDelegatedAdministratorOperation,
    ),
    /** Retrieves Organizations-related information about the specified account. */
    describeAccount: bindOperation(describeAccountOperation),
    /** Retrieves the current status of an asynchronous request to create an account. */
    describeCreateAccountStatus: bindOperation(
      describeCreateAccountStatusOperation,
    ),
    /** Returns the contents of the effective policy for specified policy type and account. The effective policy is the aggregation of any policies of the specified type that the account inherits, plus any policy of that type that is directly attached to the account. */
    describeEffectivePolicy: bindOperation(describeEffectivePolicyOperation),
    /** Returns details for a handshake. A handshake is the secure exchange of information between two Amazon Web Services accounts: a sender and a recipient. */
    describeHandshake: bindOperation(describeHandshakeOperation),
    /** Retrieves information about the organization that the user's account belongs to. */
    describeOrganization: bindOperation(describeOrganizationOperation),
    /** Retrieves information about an organizational unit (OU). */
    describeOrganizationalUnit: bindOperation(
      describeOrganizationalUnitOperation,
    ),
    /** Retrieves information about a policy. */
    describePolicy: bindOperation(describePolicyOperation),
    /** Retrieves information about a resource policy. */
    describeResourcePolicy: bindOperation(describeResourcePolicyOperation),
    /** Returns details for a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
    describeResponsibilityTransfer: bindOperation(
      describeResponsibilityTransferOperation,
    ),
    /** Detaches a policy from a target root, organizational unit (OU), or account. Success means AWS accepted the request. */
    detachPolicy: bindOperation(detachPolicyOperation),
    /** Disables the integration of an Amazon Web Services service (the service that is specified by ServicePrincipal) with Organizations. When you disable integration, the specified service no longer can create a service-linked role in new accounts in your organization. This means the service can't perform operations on your behalf on any new accounts in your organization. The service can still perform operations in older accounts until the service completes its clean-up from Organizations. Success means AWS accepted the request. */
    disableAWSServiceAccess: bindOperation(disableAWSServiceAccessOperation),
    /** Disables an organizational policy type in a root. A policy of a certain type can be attached to entities in a root only if that type is enabled in the root. After you perform this operation, you no longer can attach policies of the specified type to that root or to any organizational unit (OU) or account in that root. You can undo this by using the EnablePolicyType operation. */
    disablePolicyType: bindOperation(disablePolicyTypeOperation),
    /** Provides an Amazon Web Services service (the service that is specified by ServicePrincipal) with permissions to view the structure of an organization, create a service-linked role in all the accounts in the organization, and allow the service to perform operations on behalf of the organization and its accounts. Establishing these permissions can be a first step in enabling the integration of an Amazon Web Services service with Organizations. Success means AWS accepted the request. */
    enableAWSServiceAccess: bindOperation(enableAWSServiceAccessOperation),
    /** Enables all features in an organization. This enables the use of organization policies that can restrict the services and actions that can be called in each account. Until you enable all features, you have access only to consolidated billing, and you can't use any of the advanced account administration features that Organizations supports. For more information, see Enabling all features in your organization in the Organizations User Guide. */
    enableAllFeatures: bindOperation(enableAllFeaturesOperation),
    /** Enables a policy type in a root. After you enable a policy type in a root, you can attach policies of that type to the root, any organizational unit (OU), or account in that root. You can undo this by using the DisablePolicyType operation. */
    enablePolicyType: bindOperation(enablePolicyTypeOperation),
    /** Sends an invitation to another account to join your organization as a member account. Organizations sends email on your behalf to the email address that is associated with the other account's owner. The invitation is implemented as a Handshake whose details are in the response. */
    inviteAccountToOrganization: bindOperation(
      inviteAccountToOrganizationOperation,
    ),
    /** Sends an invitation to another organization's management account to designate your account with the specified responsibilities for their organization. The invitation is implemented as a Handshake whose details are in the response. */
    inviteOrganizationToTransferResponsibility: bindOperation(
      inviteOrganizationToTransferResponsibilityOperation,
    ),
    /** Removes a member account from its parent organization. This version of the operation is performed by the account that wants to leave. To remove a member account as a user in the management account, use RemoveAccountFromOrganization instead. Success means AWS accepted the request. */
    leaveOrganization: bindOperation(leaveOrganizationOperation),
    /** Returns a list of the Amazon Web Services services that you enabled to integrate with your organization. After a service on this list creates the resources that it requires for the integration, it can perform operations on your organization and its accounts. This call returns one page. Use listAWSServiceAccessForOrganizationPages to read subsequent pages. */
    listAWSServiceAccessForOrganization: bindOperation(
      listAWSServiceAccessForOrganizationOperation,
    ),
    /** Lists all the accounts in the organization. To request only the accounts in a specified root or organizational unit (OU), use the ListAccountsForParent operation instead. This call returns one page. Use listAccountsPages to read subsequent pages. */
    listAccounts: bindOperation(listAccountsOperation),
    /** Lists the accounts in an organization that are contained by the specified target root or organizational unit (OU). If you specify the root, you get a list of all the accounts that aren't in any OU. If you specify an OU, you get a list of all the accounts in only that OU and not in any child OUs. To get a list of all accounts in the organization, use the ListAccounts operation. This call returns one page. Use listAccountsForParentPages to read subsequent pages. */
    listAccountsForParent: bindOperation(listAccountsForParentOperation),
    /** Lists all the accounts in an organization that have invalid effective policies. An invalid effective policy is an effective policy that fails validation checks, resulting in the effective policy not being fully enforced on all the intended accounts within an organization. This call returns one page. Use listAccountsWithInvalidEffectivePolicyPages to read subsequent pages. */
    listAccountsWithInvalidEffectivePolicy: bindOperation(
      listAccountsWithInvalidEffectivePolicyOperation,
    ),
    /** Lists all of the organizational units (OUs) or accounts that are contained in the specified parent OU or root. This operation, along with ListParents enables you to traverse the tree structure that makes up this root. This call returns one page. Use listChildrenPages to read subsequent pages. */
    listChildren: bindOperation(listChildrenOperation),
    /** Lists the account creation requests that match the specified status that is currently being tracked for the organization. This call returns one page. Use listCreateAccountStatusPages to read subsequent pages. */
    listCreateAccountStatus: bindOperation(listCreateAccountStatusOperation),
    /** Lists the Amazon Web Services accounts that are designated as delegated administrators in this organization. This call returns one page. Use listDelegatedAdministratorsPages to read subsequent pages. */
    listDelegatedAdministrators: bindOperation(
      listDelegatedAdministratorsOperation,
    ),
    /** List the Amazon Web Services services for which the specified account is a delegated administrator. This call returns one page. Use listDelegatedServicesForAccountPages to read subsequent pages. */
    listDelegatedServicesForAccount: bindOperation(
      listDelegatedServicesForAccountOperation,
    ),
    /** Lists all the validation errors on an effective policy for a specified account and policy type. This call returns one page. Use listEffectivePolicyValidationErrorsPages to read subsequent pages. */
    listEffectivePolicyValidationErrors: bindOperation(
      listEffectivePolicyValidationErrorsOperation,
    ),
    /** Lists the recent handshakes that you have received. This call returns one page. Use listHandshakesForAccountPages to read subsequent pages. */
    listHandshakesForAccount: bindOperation(listHandshakesForAccountOperation),
    /** Lists the recent handshakes that you have sent. This call returns one page. Use listHandshakesForOrganizationPages to read subsequent pages. */
    listHandshakesForOrganization: bindOperation(
      listHandshakesForOrganizationOperation,
    ),
    /** Lists transfers that allow you to manage the specified responsibilities for another organization. This operation returns both transfer invitations and transfers. */
    listInboundResponsibilityTransfers: bindOperation(
      listInboundResponsibilityTransfersOperation,
    ),
    /** Lists the organizational units (OUs) in a parent organizational unit or root. This call returns one page. Use listOrganizationalUnitsForParentPages to read subsequent pages. */
    listOrganizationalUnitsForParent: bindOperation(
      listOrganizationalUnitsForParentOperation,
    ),
    /** Lists transfers that allow an account outside your organization to manage the specified responsibilities for your organization. This operation returns both transfer invitations and transfers. */
    listOutboundResponsibilityTransfers: bindOperation(
      listOutboundResponsibilityTransfersOperation,
    ),
    /** Lists the root or organizational units (OUs) that serve as the immediate parent of the specified child OU or account. This operation, along with ListChildren enables you to traverse the tree structure that makes up this root. This call returns one page. Use listParentsPages to read subsequent pages. */
    listParents: bindOperation(listParentsOperation),
    /** Retrieves the list of all policies in an organization of a specified type. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperation),
    /** Lists the policies that are directly attached to the specified target root, organizational unit (OU), or account. You must specify the policy type that you want included in the returned list. This call returns one page. Use listPoliciesForTargetPages to read subsequent pages. */
    listPoliciesForTarget: bindOperation(listPoliciesForTargetOperation),
    /** Lists the roots that are defined in the current organization. This call returns one page. Use listRootsPages to read subsequent pages. */
    listRoots: bindOperation(listRootsOperation),
    /** Lists tags that are attached to the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Lists all the roots, organizational units (OUs), and accounts that the specified policy is attached to. This call returns one page. Use listTargetsForPolicyPages to read subsequent pages. */
    listTargetsForPolicy: bindOperation(listTargetsForPolicyOperation),
    /** Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU. Success means AWS accepted the request. */
    moveAccount: bindOperation(moveAccountOperation),
    /** Creates or updates a resource policy. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Enables the specified member account to administer the Organizations features of the specified Amazon Web Services service. It grants read-only access to Organizations service data. The account still requires IAM permissions to access and administer the Amazon Web Services service. Success means AWS accepted the request. */
    registerDelegatedAdministrator: bindOperation(
      registerDelegatedAdministratorOperation,
    ),
    /** Removes the specified account from the organization. Success means AWS accepted the request. */
    removeAccountFromOrganization: bindOperation(
      removeAccountFromOrganizationOperation,
    ),
    /** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Ends a transfer. A transfer is an arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
    terminateResponsibilityTransfer: bindOperation(
      terminateResponsibilityTransferOperation,
    ),
    /** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Renames the specified organizational unit (OU). The ID and ARN don't change. The child OUs and accounts remain in place, and any attached policies of the OU remain attached. */
    updateOrganizationalUnit: bindOperation(updateOrganizationalUnitOperation),
    /** Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type. */
    updatePolicy: bindOperation(updatePolicyOperation),
    /** Updates a transfer. A transfer is the arrangement between two management accounts where one account designates the other with specified responsibilities for their organization. */
    updateResponsibilityTransfer: bindOperation(
      updateResponsibilityTransferOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAWSServiceAccessForOrganizationPages: bindOperationPages(
      listAWSServiceAccessForOrganizationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountsPages: bindOperationPages(listAccountsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountsForParentPages: bindOperationPages(
      listAccountsForParentOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountsWithInvalidEffectivePolicyPages: bindOperationPages(
      listAccountsWithInvalidEffectivePolicyOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChildrenPages: bindOperationPages(listChildrenOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCreateAccountStatusPages: bindOperationPages(
      listCreateAccountStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDelegatedAdministratorsPages: bindOperationPages(
      listDelegatedAdministratorsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDelegatedServicesForAccountPages: bindOperationPages(
      listDelegatedServicesForAccountOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEffectivePolicyValidationErrorsPages: bindOperationPages(
      listEffectivePolicyValidationErrorsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHandshakesForAccountPages: bindOperationPages(
      listHandshakesForAccountOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHandshakesForOrganizationPages: bindOperationPages(
      listHandshakesForOrganizationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOrganizationalUnitsForParentPages: bindOperationPages(
      listOrganizationalUnitsForParentOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listParentsPages: bindOperationPages(listParentsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesForTargetPages: bindOperationPages(
      listPoliciesForTargetOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRootsPages: bindOperationPages(listRootsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(listTagsForResourceOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetsForPolicyPages: bindOperationPages(
      listTargetsForPolicyOperation,
    ),
  };
});
