import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AcceptResourceShareInvitationRequest,
  AcceptResourceShareInvitationResponseContent,
  AssociateResourceSharePermissionRequest,
  AssociateResourceSharePermissionResponseContent,
  AssociateResourceShareRequest,
  AssociateResourceShareResponseContent,
  CreatePermissionRequest,
  CreatePermissionResponseContent,
  CreatePermissionVersionRequest,
  CreatePermissionVersionResponseContent,
  CreateResourceShareRequest,
  CreateResourceShareResponseContent,
  DeletePermissionRequest,
  DeletePermissionResponseContent,
  DeletePermissionVersionRequest,
  DeletePermissionVersionResponseContent,
  DeleteResourceShareRequest,
  DeleteResourceShareResponseContent,
  DisassociateResourceSharePermissionRequest,
  DisassociateResourceSharePermissionResponseContent,
  DisassociateResourceShareRequest,
  DisassociateResourceShareResponseContent,
  EnableSharingWithAwsOrganizationRequest,
  EnableSharingWithAwsOrganizationResponseContent,
  GetPermissionRequest,
  GetPermissionResponseContent,
  GetResourcePoliciesRequest,
  GetResourcePoliciesResponseContent,
  GetResourceShareAssociationsRequest,
  GetResourceShareAssociationsResponseContent,
  GetResourceShareInvitationsRequest,
  GetResourceShareInvitationsResponseContent,
  GetResourceSharesRequest,
  GetResourceSharesResponseContent,
  IdempotentParameterMismatchException,
  InvalidClientTokenException,
  InvalidMaxResultsException,
  InvalidNextTokenException,
  InvalidParameterException,
  InvalidPolicyException,
  InvalidResourceTypeException,
  InvalidStateTransitionException,
  ListPendingInvitationResourcesRequest,
  ListPendingInvitationResourcesResponseContent,
  ListPermissionAssociationsRequest,
  ListPermissionAssociationsResponseContent,
  ListPermissionsRequest,
  ListPermissionsResponseContent,
  ListPermissionVersionsRequest,
  ListPermissionVersionsResponseContent,
  ListPrincipalsRequest,
  ListPrincipalsResponseContent,
  ListReplacePermissionAssociationsWorkRequest,
  ListReplacePermissionAssociationsWorkResponseContent,
  ListResourceSharePermissionsRequest,
  ListResourceSharePermissionsResponseContent,
  ListResourcesRequest,
  ListResourcesResponseContent,
  ListResourceTypesRequest,
  ListResourceTypesResponseContent,
  ListSourceAssociationsRequest,
  ListSourceAssociationsResponseContent,
  MalformedArnException,
  MalformedPolicyTemplateException,
  MissingRequiredParameterException,
  OperationNotPermittedException,
  PermissionAlreadyExistsException,
  PermissionLimitExceededException,
  PermissionVersionsLimitExceededException,
  PromotePermissionCreatedFromPolicyRequest,
  PromotePermissionCreatedFromPolicyResponseContent,
  PromoteResourceShareCreatedFromPolicyRequest,
  PromoteResourceShareCreatedFromPolicyResponseContent,
  RejectResourceShareInvitationRequest,
  RejectResourceShareInvitationResponseContent,
  ReplacePermissionAssociationsRequest,
  ReplacePermissionAssociationsResponseContent,
  ResourceArnNotFoundException,
  ResourceShareInvitationAlreadyAcceptedException,
  ResourceShareInvitationAlreadyRejectedException,
  ResourceShareInvitationArnNotFoundException,
  ResourceShareInvitationExpiredException,
  ResourceShareLimitExceededException,
  ServerInternalException,
  ServiceUnavailableException,
  SetDefaultPermissionVersionRequest,
  SetDefaultPermissionVersionResponseContent,
  TagLimitExceededException,
  TagPolicyViolationException,
  TagResourceRequest,
  ThrottlingException,
  UnknownResourceException,
  UnmatchedPolicyPermissionException,
  UntagResourceRequest,
  UpdatePermissionRequest,
  UpdatePermissionResponseContent,
  UpdateResourceShareRequest,
  UpdateResourceShareResponseContent,
} from "./schemas.js";

export const ramService: AwsServiceDefinition = {
  service: "com.amazonaws.ram#AmazonResourceSharing",
  version: "2018-01-04",
  protocol: "restJson1",
  signingName: "ram",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ram.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ram.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ram.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ram.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ram.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ram.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ram-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ram.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ram-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ram-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ram-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ram-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ram-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ram.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ram.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ram.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ram.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ram.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ram.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ram-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ram-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ram-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ram-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ram-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ram-fips.{region}.api.amazonwebservices.eu",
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

const ramErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  code: "IdempotentParameterMismatch",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const ramErrorInvalidClientTokenException = {
  name: "InvalidClientTokenException",
  code: "InvalidClientToken",
  retryable: null,
  schema: InvalidClientTokenException,
};

const ramErrorMalformedArnException = {
  name: "MalformedArnException",
  code: "InvalidArn.Malformed",
  retryable: null,
  schema: MalformedArnException,
};

const ramErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  code: "OperationNotPermitted",
  retryable: null,
  schema: OperationNotPermittedException,
};

const ramErrorResourceShareInvitationAlreadyAcceptedException = {
  name: "ResourceShareInvitationAlreadyAcceptedException",
  code: "InvalidResourceShareInvitationArn.AlreadyAccepted",
  retryable: null,
  schema: ResourceShareInvitationAlreadyAcceptedException,
};

const ramErrorResourceShareInvitationAlreadyRejectedException = {
  name: "ResourceShareInvitationAlreadyRejectedException",
  code: "InvalidResourceShareInvitationArn.AlreadyRejected",
  retryable: null,
  schema: ResourceShareInvitationAlreadyRejectedException,
};

const ramErrorResourceShareInvitationArnNotFoundException = {
  name: "ResourceShareInvitationArnNotFoundException",
  code: "InvalidResourceShareInvitationArn.NotFound",
  retryable: null,
  schema: ResourceShareInvitationArnNotFoundException,
};

const ramErrorResourceShareInvitationExpiredException = {
  name: "ResourceShareInvitationExpiredException",
  code: "InvalidResourceShareInvitationArn.Expired",
  retryable: null,
  schema: ResourceShareInvitationExpiredException,
};

const ramErrorServerInternalException = {
  name: "ServerInternalException",
  code: "InternalError",
  retryable: null,
  schema: ServerInternalException,
};

const ramErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  code: "Unavailable",
  retryable: null,
  schema: ServiceUnavailableException,
};

const ramErrorInvalidParameterException = {
  name: "InvalidParameterException",
  code: "InvalidParameter",
  retryable: null,
  schema: InvalidParameterException,
};

const ramErrorInvalidStateTransitionException = {
  name: "InvalidStateTransitionException",
  code: "InvalidStateTransitionException.Unknown",
  retryable: null,
  schema: InvalidStateTransitionException,
};

const ramErrorResourceShareLimitExceededException = {
  name: "ResourceShareLimitExceededException",
  code: "ResourceShareLimitExceeded",
  retryable: null,
  schema: ResourceShareLimitExceededException,
};

const ramErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const ramErrorUnknownResourceException = {
  name: "UnknownResourceException",
  code: "InvalidResourceShareArn.NotFound",
  retryable: null,
  schema: UnknownResourceException,
};

const ramErrorInvalidPolicyException = {
  name: "InvalidPolicyException",
  code: "InvalidPolicy",
  retryable: null,
  schema: InvalidPolicyException,
};

const ramErrorMalformedPolicyTemplateException = {
  name: "MalformedPolicyTemplateException",
  code: "MalformedPolicyTemplateException",
  retryable: null,
  schema: MalformedPolicyTemplateException,
};

const ramErrorPermissionAlreadyExistsException = {
  name: "PermissionAlreadyExistsException",
  code: "PermissionAlreadyExistsException",
  retryable: null,
  schema: PermissionAlreadyExistsException,
};

const ramErrorPermissionLimitExceededException = {
  name: "PermissionLimitExceededException",
  code: "PermissionLimitExceededException",
  retryable: null,
  schema: PermissionLimitExceededException,
};

const ramErrorPermissionVersionsLimitExceededException = {
  name: "PermissionVersionsLimitExceededException",
  code: "PermissionVersionsLimitExceededException",
  retryable: null,
  schema: PermissionVersionsLimitExceededException,
};

const ramErrorTagLimitExceededException = {
  name: "TagLimitExceededException",
  code: "TagLimitExceeded",
  retryable: null,
  schema: TagLimitExceededException,
};

const ramErrorTagPolicyViolationException = {
  name: "TagPolicyViolationException",
  code: "TagPolicyViolation",
  retryable: null,
  schema: TagPolicyViolationException,
};

const ramErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  code: "InvalidNextToken",
  retryable: null,
  schema: InvalidNextTokenException,
};

const ramErrorResourceArnNotFoundException = {
  name: "ResourceArnNotFoundException",
  code: "InvalidResourceArn.NotFound",
  retryable: null,
  schema: ResourceArnNotFoundException,
};

const ramErrorInvalidMaxResultsException = {
  name: "InvalidMaxResultsException",
  code: "InvalidMaxResults",
  retryable: null,
  schema: InvalidMaxResultsException,
};

const ramErrorMissingRequiredParameterException = {
  name: "MissingRequiredParameterException",
  code: "MissingRequiredParameter",
  retryable: null,
  schema: MissingRequiredParameterException,
};

const ramErrorInvalidResourceTypeException = {
  name: "InvalidResourceTypeException",
  code: "InvalidResourceType.Unknown",
  retryable: null,
  schema: InvalidResourceTypeException,
};

const ramErrorUnmatchedPolicyPermissionException = {
  name: "UnmatchedPolicyPermissionException",
  code: "UnmatchedPolicyPermissionException",
  retryable: null,
  schema: UnmatchedPolicyPermissionException,
};

const acceptResourceShareInvitationOperation = () =>
  ({
    name: "AcceptResourceShareInvitation",
    method: "POST",
    path: "/acceptresourceshareinvitation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AcceptResourceShareInvitationRequest.mapFields(
        pick(["clientToken", "resourceShareInvitationArn"]),
      ),
    },
    input: AcceptResourceShareInvitationRequest,
    output: AcceptResourceShareInvitationResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorResourceShareInvitationAlreadyAcceptedException,
      ramErrorResourceShareInvitationAlreadyRejectedException,
      ramErrorResourceShareInvitationArnNotFoundException,
      ramErrorResourceShareInvitationExpiredException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const associateResourceShareOperation = () =>
  ({
    name: "AssociateResourceShare",
    method: "POST",
    path: "/associateresourceshare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssociateResourceShareRequest.mapFields(
        pick([
          "sources",
          "resourceShareArn",
          "clientToken",
          "resourceArns",
          "principals",
        ]),
      ),
    },
    input: AssociateResourceShareRequest,
    output: AssociateResourceShareResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidStateTransitionException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorResourceShareLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorThrottlingException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const associateResourceSharePermissionOperation = () =>
  ({
    name: "AssociateResourceSharePermission",
    method: "POST",
    path: "/associateresourcesharepermission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssociateResourceSharePermissionRequest.mapFields(
        pick([
          "resourceShareArn",
          "clientToken",
          "replace",
          "permissionArn",
          "permissionTemplateParameters",
          "permissionVersion",
        ]),
      ),
    },
    input: AssociateResourceSharePermissionRequest,
    output: AssociateResourceSharePermissionResponseContent,
    errors: [
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const createPermissionOperation = () =>
  ({
    name: "CreatePermission",
    method: "POST",
    path: "/createpermission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreatePermissionRequest.mapFields(
        pick([
          "clientToken",
          "policyTemplate",
          "name",
          "permissionTemplateParameters",
          "resourceType",
          "tags",
        ]),
      ),
    },
    input: CreatePermissionRequest,
    output: CreatePermissionResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidPolicyException,
      ramErrorMalformedPolicyTemplateException,
      ramErrorOperationNotPermittedException,
      ramErrorPermissionAlreadyExistsException,
      ramErrorPermissionLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const createPermissionVersionOperation = () =>
  ({
    name: "CreatePermissionVersion",
    method: "POST",
    path: "/createpermissionversion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreatePermissionVersionRequest.mapFields(
        pick([
          "clientToken",
          "policyTemplate",
          "permissionArn",
          "permissionTemplateParameters",
        ]),
      ),
    },
    input: CreatePermissionVersionRequest,
    output: CreatePermissionVersionResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidPolicyException,
      ramErrorMalformedArnException,
      ramErrorMalformedPolicyTemplateException,
      ramErrorOperationNotPermittedException,
      ramErrorPermissionVersionsLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const createResourceShareOperation = () =>
  ({
    name: "CreateResourceShare",
    method: "POST",
    path: "/createresourceshare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateResourceShareRequest.mapFields(
        pick([
          "sources",
          "resourceShareConfiguration",
          "clientToken",
          "name",
          "resourceArns",
          "principals",
          "permissionArns",
          "permissionTemplateParameters",
          "allowExternalPrincipals",
          "tags",
        ]),
      ),
    },
    input: CreateResourceShareRequest,
    output: CreateResourceShareResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidStateTransitionException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorResourceShareLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorTagLimitExceededException,
      ramErrorTagPolicyViolationException,
      ramErrorThrottlingException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const deletePermissionOperation = () =>
  ({
    name: "DeletePermission",
    method: "DELETE",
    path: "/deletepermission",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeletePermissionRequest.mapFields(
        pick(["clientToken", "permissionArn"]),
      ),
    },
    input: DeletePermissionRequest,
    output: DeletePermissionResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const deletePermissionVersionOperation = () =>
  ({
    name: "DeletePermissionVersion",
    method: "DELETE",
    path: "/deletepermissionversion",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeletePermissionVersionRequest.mapFields(
        pick(["clientToken", "permissionArn", "permissionVersion"]),
      ),
    },
    input: DeletePermissionVersionRequest,
    output: DeletePermissionVersionResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const deleteResourceShareOperation = () =>
  ({
    name: "DeleteResourceShare",
    method: "DELETE",
    path: "/deleteresourceshare",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteResourceShareRequest.mapFields(
        pick(["resourceShareArn", "clientToken"]),
      ),
    },
    input: DeleteResourceShareRequest,
    output: DeleteResourceShareResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidStateTransitionException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorThrottlingException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const disassociateResourceShareOperation = () =>
  ({
    name: "DisassociateResourceShare",
    method: "POST",
    path: "/disassociateresourceshare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisassociateResourceShareRequest.mapFields(
        pick([
          "sources",
          "resourceShareArn",
          "clientToken",
          "resourceArns",
          "principals",
        ]),
      ),
    },
    input: DisassociateResourceShareRequest,
    output: DisassociateResourceShareResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidStateTransitionException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorResourceShareLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorThrottlingException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const disassociateResourceSharePermissionOperation = () =>
  ({
    name: "DisassociateResourceSharePermission",
    method: "POST",
    path: "/disassociateresourcesharepermission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisassociateResourceSharePermissionRequest.mapFields(
        pick(["resourceShareArn", "clientToken", "permissionArn"]),
      ),
    },
    input: DisassociateResourceSharePermissionRequest,
    output: DisassociateResourceSharePermissionResponseContent,
    errors: [
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidStateTransitionException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const enableSharingWithAwsOrganizationOperation = () =>
  ({
    name: "EnableSharingWithAwsOrganization",
    method: "POST",
    path: "/enablesharingwithawsorganization",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: EnableSharingWithAwsOrganizationRequest,
    output: EnableSharingWithAwsOrganizationResponseContent,
    errors: [
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const getPermissionOperation = () =>
  ({
    name: "GetPermission",
    method: "POST",
    path: "/getpermission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetPermissionRequest.mapFields(
        pick([
          "permissionArn",
          "permissionVersion",
          "permissionTemplateParameters",
        ]),
      ),
    },
    input: GetPermissionRequest,
    output: GetPermissionResponseContent,
    errors: [
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const getResourcePoliciesOperation = () =>
  ({
    name: "GetResourcePolicies",
    method: "POST",
    path: "/getresourcepolicies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetResourcePoliciesRequest.mapFields(
        pick(["principal", "nextToken", "maxResults", "resourceArns"]),
      ),
    },
    input: GetResourcePoliciesRequest,
    output: GetResourcePoliciesResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorResourceArnNotFoundException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const getResourceShareAssociationsOperation = () =>
  ({
    name: "GetResourceShareAssociations",
    method: "POST",
    path: "/getresourceshareassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetResourceShareAssociationsRequest.mapFields(
        pick([
          "principal",
          "resourceShareArns",
          "nextToken",
          "maxResults",
          "associationType",
          "associationStatus",
          "resourceArn",
        ]),
      ),
    },
    input: GetResourceShareAssociationsRequest,
    output: GetResourceShareAssociationsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const getResourceShareInvitationsOperation = () =>
  ({
    name: "GetResourceShareInvitations",
    method: "POST",
    path: "/getresourceshareinvitations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetResourceShareInvitationsRequest.mapFields(
        pick([
          "resourceShareInvitationArns",
          "resourceShareArns",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: GetResourceShareInvitationsRequest,
    output: GetResourceShareInvitationsResponseContent,
    errors: [
      ramErrorInvalidMaxResultsException,
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorResourceShareInvitationArnNotFoundException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const getResourceSharesOperation = () =>
  ({
    name: "GetResourceShares",
    method: "POST",
    path: "/getresourceshares",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetResourceSharesRequest.mapFields(
        pick([
          "resourceShareStatus",
          "resourceShareArns",
          "resourceOwner",
          "tagFilters",
          "nextToken",
          "maxResults",
          "name",
          "permissionArn",
          "permissionVersion",
        ]),
      ),
    },
    input: GetResourceSharesRequest,
    output: GetResourceSharesResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const listPendingInvitationResourcesOperation = () =>
  ({
    name: "ListPendingInvitationResources",
    method: "POST",
    path: "/listpendinginvitationresources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPendingInvitationResourcesRequest.mapFields(
        pick([
          "resourceRegionScope",
          "nextToken",
          "maxResults",
          "resourceShareInvitationArn",
        ]),
      ),
    },
    input: ListPendingInvitationResourcesRequest,
    output: ListPendingInvitationResourcesResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorMissingRequiredParameterException,
      ramErrorResourceShareInvitationAlreadyRejectedException,
      ramErrorResourceShareInvitationArnNotFoundException,
      ramErrorResourceShareInvitationExpiredException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const listPermissionAssociationsOperation = () =>
  ({
    name: "ListPermissionAssociations",
    method: "POST",
    path: "/listpermissionassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPermissionAssociationsRequest.mapFields(
        pick([
          "resourceOwner",
          "resourceShareArn",
          "nextToken",
          "maxResults",
          "featureSet",
          "permissionArn",
          "associationStatus",
          "permissionVersion",
          "defaultVersion",
          "resourceType",
        ]),
      ),
    },
    input: ListPermissionAssociationsRequest,
    output: ListPermissionAssociationsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const listPermissionVersionsOperation = () =>
  ({
    name: "ListPermissionVersions",
    method: "POST",
    path: "/listpermissionversions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPermissionVersionsRequest.mapFields(
        pick(["nextToken", "maxResults", "permissionArn"]),
      ),
    },
    input: ListPermissionVersionsRequest,
    output: ListPermissionVersionsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const listPermissionsOperation = () =>
  ({
    name: "ListPermissions",
    method: "POST",
    path: "/listpermissions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPermissionsRequest.mapFields(
        pick([
          "permissionType",
          "resourceOwner",
          "nextToken",
          "maxResults",
          "permissionStatus",
          "resourceType",
        ]),
      ),
    },
    input: ListPermissionsRequest,
    output: ListPermissionsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const listPrincipalsOperation = () =>
  ({
    name: "ListPrincipals",
    method: "POST",
    path: "/listprincipals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPrincipalsRequest.mapFields(
        pick([
          "resourceShareArns",
          "resourceOwner",
          "nextToken",
          "maxResults",
          "resourceArn",
          "principals",
          "resourceType",
        ]),
      ),
    },
    input: ListPrincipalsRequest,
    output: ListPrincipalsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const listReplacePermissionAssociationsWorkOperation = () =>
  ({
    name: "ListReplacePermissionAssociationsWork",
    method: "POST",
    path: "/listreplacepermissionassociationswork",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListReplacePermissionAssociationsWorkRequest.mapFields(
        pick(["workIds", "nextToken", "maxResults", "status"]),
      ),
    },
    input: ListReplacePermissionAssociationsWorkRequest,
    output: ListReplacePermissionAssociationsWorkResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const listResourceSharePermissionsOperation = () =>
  ({
    name: "ListResourceSharePermissions",
    method: "POST",
    path: "/listresourcesharepermissions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListResourceSharePermissionsRequest.mapFields(
        pick(["resourceShareArn", "nextToken", "maxResults"]),
      ),
    },
    input: ListResourceSharePermissionsRequest,
    output: ListResourceSharePermissionsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const listResourceTypesOperation = () =>
  ({
    name: "ListResourceTypes",
    method: "POST",
    path: "/listresourcetypes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListResourceTypesRequest.mapFields(
        pick(["resourceRegionScope", "nextToken", "maxResults"]),
      ),
    },
    input: ListResourceTypesRequest,
    output: ListResourceTypesResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const listResourcesOperation = () =>
  ({
    name: "ListResources",
    method: "POST",
    path: "/listresources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListResourcesRequest.mapFields(
        pick([
          "principal",
          "resourceRegionScope",
          "resourceShareArns",
          "resourceOwner",
          "nextToken",
          "maxResults",
          "resourceArns",
          "resourceType",
        ]),
      ),
    },
    input: ListResourcesRequest,
    output: ListResourcesResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorInvalidResourceTypeException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const listSourceAssociationsOperation = () =>
  ({
    name: "ListSourceAssociations",
    method: "POST",
    path: "/listsourceassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSourceAssociationsRequest.mapFields(
        pick([
          "sourceId",
          "resourceShareArns",
          "sourceType",
          "nextToken",
          "maxResults",
          "associationStatus",
        ]),
      ),
    },
    input: ListSourceAssociationsRequest,
    output: ListSourceAssociationsResponseContent,
    errors: [
      ramErrorInvalidNextTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const promotePermissionCreatedFromPolicyOperation = () =>
  ({
    name: "PromotePermissionCreatedFromPolicy",
    method: "POST",
    path: "/promotepermissioncreatedfrompolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PromotePermissionCreatedFromPolicyRequest.mapFields(
        pick(["clientToken", "name", "permissionArn"]),
      ),
    },
    input: PromotePermissionCreatedFromPolicyRequest,
    output: PromotePermissionCreatedFromPolicyResponseContent,
    errors: [
      ramErrorInvalidParameterException,
      ramErrorInvalidPolicyException,
      ramErrorMalformedArnException,
      ramErrorMissingRequiredParameterException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const promoteResourceShareCreatedFromPolicyOperation = () =>
  ({
    name: "PromoteResourceShareCreatedFromPolicy",
    method: "POST",
    path: "/promoteresourcesharecreatedfrompolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: PromoteResourceShareCreatedFromPolicyRequest.mapFields(
        pick(["resourceShareArn"]),
      ),
    },
    input: PromoteResourceShareCreatedFromPolicyRequest,
    output: PromoteResourceShareCreatedFromPolicyResponseContent,
    errors: [
      ramErrorInvalidParameterException,
      ramErrorInvalidStateTransitionException,
      ramErrorMalformedArnException,
      ramErrorMissingRequiredParameterException,
      ramErrorOperationNotPermittedException,
      ramErrorResourceShareLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
      ramErrorUnmatchedPolicyPermissionException,
    ],
  }) as const;

const rejectResourceShareInvitationOperation = () =>
  ({
    name: "RejectResourceShareInvitation",
    method: "POST",
    path: "/rejectresourceshareinvitation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RejectResourceShareInvitationRequest.mapFields(
        pick(["clientToken", "resourceShareInvitationArn"]),
      ),
    },
    input: RejectResourceShareInvitationRequest,
    output: RejectResourceShareInvitationResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorResourceShareInvitationAlreadyAcceptedException,
      ramErrorResourceShareInvitationAlreadyRejectedException,
      ramErrorResourceShareInvitationArnNotFoundException,
      ramErrorResourceShareInvitationExpiredException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
    ],
  }) as const;

const replacePermissionAssociationsOperation = () =>
  ({
    name: "ReplacePermissionAssociations",
    method: "POST",
    path: "/replacepermissionassociations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ReplacePermissionAssociationsRequest.mapFields(
        pick([
          "clientToken",
          "fromPermissionVersion",
          "permissionTemplateParameters",
          "fromPermissionArn",
          "toPermissionArn",
        ]),
      ),
    },
    input: ReplacePermissionAssociationsRequest,
    output: ReplacePermissionAssociationsResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const setDefaultPermissionVersionOperation = () =>
  ({
    name: "SetDefaultPermissionVersion",
    method: "POST",
    path: "/setdefaultpermissionversion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SetDefaultPermissionVersionRequest.mapFields(
        pick(["clientToken", "permissionArn", "permissionVersion"]),
      ),
    },
    input: SetDefaultPermissionVersionRequest,
    output: SetDefaultPermissionVersionResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tagresource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceRequest.mapFields(
        pick(["resourceShareArn", "resourceArn", "tags"]),
      ),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorResourceArnNotFoundException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorTagLimitExceededException,
      ramErrorTagPolicyViolationException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untagresource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceRequest.mapFields(
        pick(["resourceShareArn", "tagKeys", "resourceArn"]),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const updatePermissionOperation = () =>
  ({
    name: "UpdatePermission",
    method: "POST",
    path: "/updatepermission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdatePermissionRequest.mapFields(
        pick(["clientToken", "permissionArn", "status"]),
      ),
    },
    input: UpdatePermissionRequest,
    output: UpdatePermissionResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorOperationNotPermittedException,
      ramErrorPermissionLimitExceededException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

const updateResourceShareOperation = () =>
  ({
    name: "UpdateResourceShare",
    method: "POST",
    path: "/updateresourceshare",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateResourceShareRequest.mapFields(
        pick([
          "resourceShareArn",
          "clientToken",
          "name",
          "allowExternalPrincipals",
        ]),
      ),
    },
    input: UpdateResourceShareRequest,
    output: UpdateResourceShareResponseContent,
    errors: [
      ramErrorIdempotentParameterMismatchException,
      ramErrorInvalidClientTokenException,
      ramErrorInvalidParameterException,
      ramErrorMalformedArnException,
      ramErrorMissingRequiredParameterException,
      ramErrorOperationNotPermittedException,
      ramErrorServerInternalException,
      ramErrorServiceUnavailableException,
      ramErrorUnknownResourceException,
    ],
  }) as const;

/** Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools. */
export const makeAcceptResourceShareInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(acceptResourceShareInvitationOperation()),
  );

/** Adds the specified list of principals, resources, and source constraints to a resource share. Principals that already have access to this resource share immediately receive access to the added resources. Newly added principals immediately receive access to the resources shared in this resource share. */
export const makeAssociateResourceShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(associateResourceShareOperation()),
  );

/** Adds or replaces the RAM permission for a resource type included in a resource share. You can have exactly one permission associated with each resource type in the resource share. You can add a new RAM permission only if there are currently no resources of that resource type currently in the resource share. */
export const makeAssociateResourceSharePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(associateResourceSharePermissionOperation()),
  );

/** Creates a customer managed permission for a specified resource type that you can attach to resource shares. It is created in the Amazon Web Services Region in which you call the operation. */
export const makeCreatePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(createPermissionOperation()),
  );

/** Creates a new version of the specified customer managed permission. The new version is automatically set as the default version of the customer managed permission. New resource shares automatically use the default permission. Existing resource shares continue to use their original permission versions, but you can use ReplacePermissionAssociations to update them. */
export const makeCreatePermissionVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(createPermissionVersionOperation()),
  );

/** Creates a resource share. You can provide a list of the Amazon Resource Names (ARNs) for the resources that you want to share, a list of principals you want to share the resources with, the permissions to grant those principals, and optionally source constraints to enhance security for service principal sharing. */
export const makeCreateResourceShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(createResourceShareOperation()),
  );

/** Deletes the specified customer managed permission in the Amazon Web Services Region in which you call this operation. You can delete a customer managed permission only if it isn't attached to any resource share. The operation deletes all versions associated with the customer managed permission. */
export const makeDeletePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(deletePermissionOperation()),
  );

/** Deletes one version of a customer managed permission. The version you specify must not be attached to any resource share and must not be the default version for the permission. */
export const makeDeletePermissionVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(deletePermissionVersionOperation()),
  );

/** Deletes the specified resource share. */
export const makeDeleteResourceShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(deleteResourceShareOperation()),
  );

/** Removes the specified principals, resources, or source constraints from participating in the specified resource share. */
export const makeDisassociateResourceShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(disassociateResourceShareOperation()),
  );

/** Removes a managed permission from a resource share. Permission changes take effect immediately. You can remove a managed permission from a resource share only if there are currently no resources of the relevant resource type currently attached to the resource share. */
export const makeDisassociateResourceSharePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(
      disassociateResourceSharePermissionOperation(),
    ),
  );

/** Enables resource sharing within your organization in Organizations. This operation creates a service-linked role called AWSServiceRoleForResourceAccessManager that has the IAM managed policy named AWSResourceAccessManagerServiceRolePolicy attached. This role permits RAM to retrieve information about the organization and its structure. This lets you share resources with all of the accounts in the calling account's organization by specifying the organization ID, or all of the accounts in an organizational unit (OU) by specifying the OU ID. Until you enable sharing within the organization, you can specify only individual Amazon Web Services accounts, or for supported resource types, IAM roles and users. */
export const makeEnableSharingWithAwsOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(enableSharingWithAwsOrganizationOperation()),
  );

/** Retrieves the contents of a managed permission in JSON format. */
export const makeGetPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(getPermissionOperation()),
  );

/** Retrieves the resource policies for the specified resources that you own and have shared. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
export const makeGetResourcePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(getResourcePoliciesOperation()),
  );

/** Retrieves the lists of resources and principals that associated for resource shares that you own. This call returns one page. Use getResourceShareAssociationsPages to read subsequent pages. */
export const makeGetResourceShareAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(getResourceShareAssociationsOperation()),
  );

/** Retrieves details about invitations that you have received for resource shares. This call returns one page. Use getResourceShareInvitationsPages to read subsequent pages. */
export const makeGetResourceShareInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(getResourceShareInvitationsOperation()),
  );

/** Retrieves details about the resource shares that you own or that are shared with you. This call returns one page. Use getResourceSharesPages to read subsequent pages. */
export const makeGetResourceShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(getResourceSharesOperation()),
  );

/** Lists the resources in a resource share that is shared with you but for which the invitation is still PENDING. That means that you haven't accepted or rejected the invitation and the invitation hasn't expired. This call returns one page. Use listPendingInvitationResourcesPages to read subsequent pages. */
export const makeListPendingInvitationResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listPendingInvitationResourcesOperation()),
  );

/** Lists information about the managed permission and its associations to any resource shares that use this managed permission. This lets you see which resource shares use which versions of the specified managed permission. This call returns one page. Use listPermissionAssociationsPages to read subsequent pages. */
export const makeListPermissionAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listPermissionAssociationsOperation()),
  );

/** Lists the available versions of the specified RAM permission. This call returns one page. Use listPermissionVersionsPages to read subsequent pages. */
export const makeListPermissionVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listPermissionVersionsOperation()),
  );

/** Retrieves a list of available RAM permissions that you can use for the supported resource types. This call returns one page. Use listPermissionsPages to read subsequent pages. */
export const makeListPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listPermissionsOperation()),
  );

/** Lists the principals that you are sharing resources with or that are sharing resources with you. This call returns one page. Use listPrincipalsPages to read subsequent pages. */
export const makeListPrincipals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listPrincipalsOperation()),
  );

/** Retrieves the current status of the asynchronous tasks performed by RAM when you perform the ReplacePermissionAssociationsWork operation. This call returns one page. Use listReplacePermissionAssociationsWorkPages to read subsequent pages. */
export const makeListReplacePermissionAssociationsWork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(
      listReplacePermissionAssociationsWorkOperation(),
    ),
  );

/** Lists the RAM permissions that are associated with a resource share. This call returns one page. Use listResourceSharePermissionsPages to read subsequent pages. */
export const makeListResourceSharePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listResourceSharePermissionsOperation()),
  );

/** Lists the resource types that can be shared by RAM. This call returns one page. Use listResourceTypesPages to read subsequent pages. */
export const makeListResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listResourceTypesOperation()),
  );

/** Lists the resources that you added to a resource share or the resources that are shared with you. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listResourcesOperation()),
  );

/** Lists source associations for resource shares. Source associations control which sources can be used with service principals in resource shares. This operation provides visibility into source associations for resource share owners. This call returns one page. Use listSourceAssociationsPages to read subsequent pages. */
export const makeListSourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(listSourceAssociationsOperation()),
  );

/** When you attach a resource-based policy to a resource, RAM automatically creates a resource share of featureSet=CREATED_FROM_POLICY with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM. */
export const makePromotePermissionCreatedFromPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(
      promotePermissionCreatedFromPolicyOperation(),
    ),
  );

/** When you attach a resource-based policy to a resource, RAM automatically creates a resource share of featureSet=CREATED_FROM_POLICY with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM. */
export const makePromoteResourceShareCreatedFromPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(
      promoteResourceShareCreatedFromPolicyOperation(),
    ),
  );

/** Rejects an invitation to a resource share from another Amazon Web Services account. */
export const makeRejectResourceShareInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(rejectResourceShareInvitationOperation()),
  );

/** Updates all resource shares that use a managed permission to a different managed permission. This operation always applies the default version of the target managed permission. You can optionally specify that the update applies to only resource shares that currently use a specified version. This enables you to update to the latest version, without changing the which managed permission is used. */
export const makeReplacePermissionAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(replacePermissionAssociationsOperation()),
  );

/** Designates the specified version number as the default version for the specified customer managed permission. New resource shares automatically use this new default permission. Existing resource shares continue to use their original permission version, but you can use ReplacePermissionAssociations to update them. */
export const makeSetDefaultPermissionVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(setDefaultPermissionVersionOperation()),
  );

/** Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(tagResourceOperation()),
  );

/** Removes the specified tag key and value pairs from the specified resource share or managed permission. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(untagResourceOperation()),
  );

/** Updates the status of the specified customer managed permission. */
export const makeUpdatePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(updatePermissionOperation()),
  );

/** Modifies some of the properties of the specified resource share. */
export const makeUpdateResourceShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ramService)(updateResourceShareOperation()),
  );

/** The makeRAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRAMClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ramService);
  const bindOperationPages = aws.bindOperationPages(ramService);
  const getResourcePoliciesOperationDefinition = getResourcePoliciesOperation();
  const getResourceShareAssociationsOperationDefinition =
    getResourceShareAssociationsOperation();
  const getResourceShareInvitationsOperationDefinition =
    getResourceShareInvitationsOperation();
  const getResourceSharesOperationDefinition = getResourceSharesOperation();
  const listPendingInvitationResourcesOperationDefinition =
    listPendingInvitationResourcesOperation();
  const listPermissionAssociationsOperationDefinition =
    listPermissionAssociationsOperation();
  const listPermissionVersionsOperationDefinition =
    listPermissionVersionsOperation();
  const listPermissionsOperationDefinition = listPermissionsOperation();
  const listPrincipalsOperationDefinition = listPrincipalsOperation();
  const listReplacePermissionAssociationsWorkOperationDefinition =
    listReplacePermissionAssociationsWorkOperation();
  const listResourceSharePermissionsOperationDefinition =
    listResourceSharePermissionsOperation();
  const listResourceTypesOperationDefinition = listResourceTypesOperation();
  const listResourcesOperationDefinition = listResourcesOperation();
  const listSourceAssociationsOperationDefinition =
    listSourceAssociationsOperation();
  return {
    /** Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools. */
    acceptResourceShareInvitation: bindOperation(
      acceptResourceShareInvitationOperation(),
    ),
    /** Adds the specified list of principals, resources, and source constraints to a resource share. Principals that already have access to this resource share immediately receive access to the added resources. Newly added principals immediately receive access to the resources shared in this resource share. */
    associateResourceShare: bindOperation(associateResourceShareOperation()),
    /** Adds or replaces the RAM permission for a resource type included in a resource share. You can have exactly one permission associated with each resource type in the resource share. You can add a new RAM permission only if there are currently no resources of that resource type currently in the resource share. */
    associateResourceSharePermission: bindOperation(
      associateResourceSharePermissionOperation(),
    ),
    /** Creates a customer managed permission for a specified resource type that you can attach to resource shares. It is created in the Amazon Web Services Region in which you call the operation. */
    createPermission: bindOperation(createPermissionOperation()),
    /** Creates a new version of the specified customer managed permission. The new version is automatically set as the default version of the customer managed permission. New resource shares automatically use the default permission. Existing resource shares continue to use their original permission versions, but you can use ReplacePermissionAssociations to update them. */
    createPermissionVersion: bindOperation(createPermissionVersionOperation()),
    /** Creates a resource share. You can provide a list of the Amazon Resource Names (ARNs) for the resources that you want to share, a list of principals you want to share the resources with, the permissions to grant those principals, and optionally source constraints to enhance security for service principal sharing. */
    createResourceShare: bindOperation(createResourceShareOperation()),
    /** Deletes the specified customer managed permission in the Amazon Web Services Region in which you call this operation. You can delete a customer managed permission only if it isn't attached to any resource share. The operation deletes all versions associated with the customer managed permission. */
    deletePermission: bindOperation(deletePermissionOperation()),
    /** Deletes one version of a customer managed permission. The version you specify must not be attached to any resource share and must not be the default version for the permission. */
    deletePermissionVersion: bindOperation(deletePermissionVersionOperation()),
    /** Deletes the specified resource share. */
    deleteResourceShare: bindOperation(deleteResourceShareOperation()),
    /** Removes the specified principals, resources, or source constraints from participating in the specified resource share. */
    disassociateResourceShare: bindOperation(
      disassociateResourceShareOperation(),
    ),
    /** Removes a managed permission from a resource share. Permission changes take effect immediately. You can remove a managed permission from a resource share only if there are currently no resources of the relevant resource type currently attached to the resource share. */
    disassociateResourceSharePermission: bindOperation(
      disassociateResourceSharePermissionOperation(),
    ),
    /** Enables resource sharing within your organization in Organizations. This operation creates a service-linked role called AWSServiceRoleForResourceAccessManager that has the IAM managed policy named AWSResourceAccessManagerServiceRolePolicy attached. This role permits RAM to retrieve information about the organization and its structure. This lets you share resources with all of the accounts in the calling account's organization by specifying the organization ID, or all of the accounts in an organizational unit (OU) by specifying the OU ID. Until you enable sharing within the organization, you can specify only individual Amazon Web Services accounts, or for supported resource types, IAM roles and users. */
    enableSharingWithAwsOrganization: bindOperation(
      enableSharingWithAwsOrganizationOperation(),
    ),
    /** Retrieves the contents of a managed permission in JSON format. */
    getPermission: bindOperation(getPermissionOperation()),
    /** Retrieves the resource policies for the specified resources that you own and have shared. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
    getResourcePolicies: bindOperation(getResourcePoliciesOperationDefinition),
    /** Retrieves the lists of resources and principals that associated for resource shares that you own. This call returns one page. Use getResourceShareAssociationsPages to read subsequent pages. */
    getResourceShareAssociations: bindOperation(
      getResourceShareAssociationsOperationDefinition,
    ),
    /** Retrieves details about invitations that you have received for resource shares. This call returns one page. Use getResourceShareInvitationsPages to read subsequent pages. */
    getResourceShareInvitations: bindOperation(
      getResourceShareInvitationsOperationDefinition,
    ),
    /** Retrieves details about the resource shares that you own or that are shared with you. This call returns one page. Use getResourceSharesPages to read subsequent pages. */
    getResourceShares: bindOperation(getResourceSharesOperationDefinition),
    /** Lists the resources in a resource share that is shared with you but for which the invitation is still PENDING. That means that you haven't accepted or rejected the invitation and the invitation hasn't expired. This call returns one page. Use listPendingInvitationResourcesPages to read subsequent pages. */
    listPendingInvitationResources: bindOperation(
      listPendingInvitationResourcesOperationDefinition,
    ),
    /** Lists information about the managed permission and its associations to any resource shares that use this managed permission. This lets you see which resource shares use which versions of the specified managed permission. This call returns one page. Use listPermissionAssociationsPages to read subsequent pages. */
    listPermissionAssociations: bindOperation(
      listPermissionAssociationsOperationDefinition,
    ),
    /** Lists the available versions of the specified RAM permission. This call returns one page. Use listPermissionVersionsPages to read subsequent pages. */
    listPermissionVersions: bindOperation(
      listPermissionVersionsOperationDefinition,
    ),
    /** Retrieves a list of available RAM permissions that you can use for the supported resource types. This call returns one page. Use listPermissionsPages to read subsequent pages. */
    listPermissions: bindOperation(listPermissionsOperationDefinition),
    /** Lists the principals that you are sharing resources with or that are sharing resources with you. This call returns one page. Use listPrincipalsPages to read subsequent pages. */
    listPrincipals: bindOperation(listPrincipalsOperationDefinition),
    /** Retrieves the current status of the asynchronous tasks performed by RAM when you perform the ReplacePermissionAssociationsWork operation. This call returns one page. Use listReplacePermissionAssociationsWorkPages to read subsequent pages. */
    listReplacePermissionAssociationsWork: bindOperation(
      listReplacePermissionAssociationsWorkOperationDefinition,
    ),
    /** Lists the RAM permissions that are associated with a resource share. This call returns one page. Use listResourceSharePermissionsPages to read subsequent pages. */
    listResourceSharePermissions: bindOperation(
      listResourceSharePermissionsOperationDefinition,
    ),
    /** Lists the resource types that can be shared by RAM. This call returns one page. Use listResourceTypesPages to read subsequent pages. */
    listResourceTypes: bindOperation(listResourceTypesOperationDefinition),
    /** Lists the resources that you added to a resource share or the resources that are shared with you. This call returns one page. Use listResourcesPages to read subsequent pages. */
    listResources: bindOperation(listResourcesOperationDefinition),
    /** Lists source associations for resource shares. Source associations control which sources can be used with service principals in resource shares. This operation provides visibility into source associations for resource share owners. This call returns one page. Use listSourceAssociationsPages to read subsequent pages. */
    listSourceAssociations: bindOperation(
      listSourceAssociationsOperationDefinition,
    ),
    /** When you attach a resource-based policy to a resource, RAM automatically creates a resource share of featureSet=CREATED_FROM_POLICY with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM. */
    promotePermissionCreatedFromPolicy: bindOperation(
      promotePermissionCreatedFromPolicyOperation(),
    ),
    /** When you attach a resource-based policy to a resource, RAM automatically creates a resource share of featureSet=CREATED_FROM_POLICY with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM. */
    promoteResourceShareCreatedFromPolicy: bindOperation(
      promoteResourceShareCreatedFromPolicyOperation(),
    ),
    /** Rejects an invitation to a resource share from another Amazon Web Services account. */
    rejectResourceShareInvitation: bindOperation(
      rejectResourceShareInvitationOperation(),
    ),
    /** Updates all resource shares that use a managed permission to a different managed permission. This operation always applies the default version of the target managed permission. You can optionally specify that the update applies to only resource shares that currently use a specified version. This enables you to update to the latest version, without changing the which managed permission is used. */
    replacePermissionAssociations: bindOperation(
      replacePermissionAssociationsOperation(),
    ),
    /** Designates the specified version number as the default version for the specified customer managed permission. New resource shares automatically use this new default permission. Existing resource shares continue to use their original permission version, but you can use ReplacePermissionAssociations to update them. */
    setDefaultPermissionVersion: bindOperation(
      setDefaultPermissionVersionOperation(),
    ),
    /** Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tag key and value pairs from the specified resource share or managed permission. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the status of the specified customer managed permission. */
    updatePermission: bindOperation(updatePermissionOperation()),
    /** Modifies some of the properties of the specified resource share. */
    updateResourceShare: bindOperation(updateResourceShareOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourcePoliciesPages: bindOperationPages(
      getResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceShareAssociationsPages: bindOperationPages(
      getResourceShareAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceShareInvitationsPages: bindOperationPages(
      getResourceShareInvitationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceSharesPages: bindOperationPages(
      getResourceSharesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPendingInvitationResourcesPages: bindOperationPages(
      listPendingInvitationResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionAssociationsPages: bindOperationPages(
      listPermissionAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionVersionsPages: bindOperationPages(
      listPermissionVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionsPages: bindOperationPages(
      listPermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrincipalsPages: bindOperationPages(listPrincipalsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReplacePermissionAssociationsWorkPages: bindOperationPages(
      listReplacePermissionAssociationsWorkOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceSharePermissionsPages: bindOperationPages(
      listResourceSharePermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceTypesPages: bindOperationPages(
      listResourceTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcesPages: bindOperationPages(listResourcesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSourceAssociationsPages: bindOperationPages(
      listSourceAssociationsOperationDefinition,
    ),
  };
});
