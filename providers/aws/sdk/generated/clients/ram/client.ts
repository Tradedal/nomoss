import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";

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

const ramErrors = {
  IdempotentParameterMismatchException: {
    name: "IdempotentParameterMismatchException",
    code: "IdempotentParameterMismatch",
    retryable: null,
    schema: Schemas.IdempotentParameterMismatchException,
  },
  InvalidClientTokenException: {
    name: "InvalidClientTokenException",
    code: "InvalidClientToken",
    retryable: null,
    schema: Schemas.InvalidClientTokenException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    code: "InvalidParameter",
    retryable: null,
    schema: Schemas.InvalidParameterException,
  },
  InvalidStateTransitionException: {
    name: "InvalidStateTransitionException",
    code: "InvalidStateTransitionException.Unknown",
    retryable: null,
    schema: Schemas.InvalidStateTransitionException,
  },
  MalformedArnException: {
    name: "MalformedArnException",
    code: "InvalidArn.Malformed",
    retryable: null,
    schema: Schemas.MalformedArnException,
  },
  OperationNotPermittedException: {
    name: "OperationNotPermittedException",
    code: "OperationNotPermitted",
    retryable: null,
    schema: Schemas.OperationNotPermittedException,
  },
  ResourceShareLimitExceededException: {
    name: "ResourceShareLimitExceededException",
    code: "ResourceShareLimitExceeded",
    retryable: null,
    schema: Schemas.ResourceShareLimitExceededException,
  },
  ServerInternalException: {
    name: "ServerInternalException",
    code: "InternalError",
    retryable: null,
    schema: Schemas.ServerInternalException,
  },
  ServiceUnavailableException: {
    name: "ServiceUnavailableException",
    code: "Unavailable",
    retryable: null,
    schema: Schemas.ServiceUnavailableException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "ThrottlingException",
    retryable: null,
    schema: Schemas.ThrottlingException,
  },
  UnknownResourceException: {
    name: "UnknownResourceException",
    code: "InvalidResourceShareArn.NotFound",
    retryable: null,
    schema: Schemas.UnknownResourceException,
  },
  TagLimitExceededException: {
    name: "TagLimitExceededException",
    code: "TagLimitExceeded",
    retryable: null,
    schema: Schemas.TagLimitExceededException,
  },
  TagPolicyViolationException: {
    name: "TagPolicyViolationException",
    code: "TagPolicyViolation",
    retryable: null,
    schema: Schemas.TagPolicyViolationException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    code: "InvalidNextToken",
    retryable: null,
    schema: Schemas.InvalidNextTokenException,
  },
  ResourceArnNotFoundException: {
    name: "ResourceArnNotFoundException",
    code: "InvalidResourceArn.NotFound",
    retryable: null,
    schema: Schemas.ResourceArnNotFoundException,
  },
  MissingRequiredParameterException: {
    name: "MissingRequiredParameterException",
    code: "MissingRequiredParameter",
    retryable: null,
    schema: Schemas.MissingRequiredParameterException,
  },
};

const associateResourceShareOperation = {
  name: "AssociateResourceShare",
  method: "POST",
  path: "/associateresourceshare",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.AssociateResourceShareRequest.mapFields(
      Fx.Struct.pick([
        "sources",
        "resourceShareArn",
        "clientToken",
        "resourceArns",
        "principals",
      ]),
    ),
  },
  input: Schemas.AssociateResourceShareRequest,
  output: Schemas.AssociateResourceShareResponseContent,
  errors: [
    ramErrors.IdempotentParameterMismatchException,
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.InvalidStateTransitionException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ResourceShareLimitExceededException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.ThrottlingException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const associateResourceSharePermissionOperation = {
  name: "AssociateResourceSharePermission",
  method: "POST",
  path: "/associateresourcesharepermission",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.AssociateResourceSharePermissionRequest.mapFields(
      Fx.Struct.pick([
        "resourceShareArn",
        "clientToken",
        "replace",
        "permissionArn",
        "permissionVersion",
      ]),
    ),
  },
  input: Schemas.AssociateResourceSharePermissionRequest,
  output: Schemas.AssociateResourceSharePermissionResponseContent,
  errors: [
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const createResourceShareOperation = {
  name: "CreateResourceShare",
  method: "POST",
  path: "/createresourceshare",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.CreateResourceShareRequest.mapFields(
      Fx.Struct.pick([
        "sources",
        "resourceShareConfiguration",
        "clientToken",
        "name",
        "resourceArns",
        "principals",
        "permissionArns",
        "allowExternalPrincipals",
        "tags",
      ]),
    ),
  },
  input: Schemas.CreateResourceShareRequest,
  output: Schemas.CreateResourceShareResponseContent,
  errors: [
    ramErrors.IdempotentParameterMismatchException,
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.InvalidStateTransitionException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ResourceShareLimitExceededException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.TagLimitExceededException,
    ramErrors.TagPolicyViolationException,
    ramErrors.ThrottlingException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const deleteResourceShareOperation = {
  name: "DeleteResourceShare",
  method: "DELETE",
  path: "/deleteresourceshare",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.DeleteResourceShareRequest.mapFields(
      Fx.Struct.pick(["resourceShareArn", "clientToken"]),
    ),
  },
  input: Schemas.DeleteResourceShareRequest,
  output: Schemas.DeleteResourceShareResponseContent,
  errors: [
    ramErrors.IdempotentParameterMismatchException,
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.InvalidStateTransitionException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.ThrottlingException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const disassociateResourceShareOperation = {
  name: "DisassociateResourceShare",
  method: "POST",
  path: "/disassociateresourceshare",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.DisassociateResourceShareRequest.mapFields(
      Fx.Struct.pick([
        "sources",
        "resourceShareArn",
        "clientToken",
        "resourceArns",
        "principals",
      ]),
    ),
  },
  input: Schemas.DisassociateResourceShareRequest,
  output: Schemas.DisassociateResourceShareResponseContent,
  errors: [
    ramErrors.IdempotentParameterMismatchException,
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.InvalidStateTransitionException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ResourceShareLimitExceededException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.ThrottlingException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const disassociateResourceSharePermissionOperation = {
  name: "DisassociateResourceSharePermission",
  method: "POST",
  path: "/disassociateresourcesharepermission",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.DisassociateResourceSharePermissionRequest.mapFields(
      Fx.Struct.pick(["resourceShareArn", "clientToken", "permissionArn"]),
    ),
  },
  input: Schemas.DisassociateResourceSharePermissionRequest,
  output: Schemas.DisassociateResourceSharePermissionResponseContent,
  errors: [
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.InvalidStateTransitionException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const enableSharingWithAwsOrganizationOperation = {
  name: "EnableSharingWithAwsOrganization",
  method: "POST",
  path: "/enablesharingwithawsorganization",
  rest: {
    status: 200,
  },
  requestFields: {},
  input: Schemas.EnableSharingWithAwsOrganizationRequest,
  output: Schemas.EnableSharingWithAwsOrganizationResponseContent,
  errors: [
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
  ],
} as const;

const getResourceShareAssociationsOperation = {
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
    payload: Schemas.GetResourceShareAssociationsRequest.mapFields(
      Fx.Struct.pick([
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
  input: Schemas.GetResourceShareAssociationsRequest,
  output: Schemas.GetResourceShareAssociationsResponseContent,
  errors: [
    ramErrors.InvalidNextTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const getResourceSharesOperation = {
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
    payload: Schemas.GetResourceSharesRequest.mapFields(
      Fx.Struct.pick([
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
  input: Schemas.GetResourceSharesRequest,
  output: Schemas.GetResourceSharesResponseContent,
  errors: [
    ramErrors.InvalidNextTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const listResourceSharePermissionsOperation = {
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
    payload: Schemas.ListResourceSharePermissionsRequest.mapFields(
      Fx.Struct.pick(["resourceShareArn", "nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListResourceSharePermissionsRequest,
  output: Schemas.ListResourceSharePermissionsResponseContent,
  errors: [
    ramErrors.InvalidNextTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const listSourceAssociationsOperation = {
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
    payload: Schemas.ListSourceAssociationsRequest.mapFields(
      Fx.Struct.pick([
        "sourceId",
        "resourceShareArns",
        "sourceType",
        "nextToken",
        "maxResults",
        "associationStatus",
      ]),
    ),
  },
  input: Schemas.ListSourceAssociationsRequest,
  output: Schemas.ListSourceAssociationsResponseContent,
  errors: [
    ramErrors.InvalidNextTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/tagresource",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.TagResourceRequest.mapFields(
      Fx.Struct.pick(["resourceShareArn", "resourceArn", "tags"]),
    ),
  },
  input: Schemas.TagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.ResourceArnNotFoundException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.TagLimitExceededException,
    ramErrors.TagPolicyViolationException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/untagresource",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["resourceShareArn", "tagKeys", "resourceArn"]),
    ),
  },
  input: Schemas.UntagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

const updateResourceShareOperation = {
  name: "UpdateResourceShare",
  method: "POST",
  path: "/updateresourceshare",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.UpdateResourceShareRequest.mapFields(
      Fx.Struct.pick([
        "resourceShareArn",
        "clientToken",
        "name",
        "allowExternalPrincipals",
      ]),
    ),
  },
  input: Schemas.UpdateResourceShareRequest,
  output: Schemas.UpdateResourceShareResponseContent,
  errors: [
    ramErrors.IdempotentParameterMismatchException,
    ramErrors.InvalidClientTokenException,
    ramErrors.InvalidParameterException,
    ramErrors.MalformedArnException,
    ramErrors.MissingRequiredParameterException,
    ramErrors.OperationNotPermittedException,
    ramErrors.ServerInternalException,
    ramErrors.ServiceUnavailableException,
    ramErrors.UnknownResourceException,
  ],
} as const;

/** The makeRAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRAMClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ramService);
  const bindOperationPages = aws.bindOperationPages(ramService);
  return {
    /** Adds the specified list of principals, resources, and source constraints to a resource share. Principals that already have access to this resource share immediately receive access to the added resources. Newly added principals immediately receive access to the resources shared in this resource share. */
    associateResourceShare: bindOperation(associateResourceShareOperation),
    /** Adds or replaces the RAM permission for a resource type included in a resource share. You can have exactly one permission associated with each resource type in the resource share. You can add a new RAM permission only if there are currently no resources of that resource type currently in the resource share. */
    associateResourceSharePermission: bindOperation(
      associateResourceSharePermissionOperation,
    ),
    /** Creates a resource share. You can provide a list of the Amazon Resource Names (ARNs) for the resources that you want to share, a list of principals you want to share the resources with, the permissions to grant those principals, and optionally source constraints to enhance security for service principal sharing. */
    createResourceShare: bindOperation(createResourceShareOperation),
    /** Deletes the specified resource share. */
    deleteResourceShare: bindOperation(deleteResourceShareOperation),
    /** Removes the specified principals, resources, or source constraints from participating in the specified resource share. */
    disassociateResourceShare: bindOperation(
      disassociateResourceShareOperation,
    ),
    /** Removes a managed permission from a resource share. Permission changes take effect immediately. You can remove a managed permission from a resource share only if there are currently no resources of the relevant resource type currently attached to the resource share. */
    disassociateResourceSharePermission: bindOperation(
      disassociateResourceSharePermissionOperation,
    ),
    /** Enables resource sharing within your organization in Organizations. This operation creates a service-linked role called AWSServiceRoleForResourceAccessManager that has the IAM managed policy named AWSResourceAccessManagerServiceRolePolicy attached. This role permits RAM to retrieve information about the organization and its structure. This lets you share resources with all of the accounts in the calling account's organization by specifying the organization ID, or all of the accounts in an organizational unit (OU) by specifying the OU ID. Until you enable sharing within the organization, you can specify only individual Amazon Web Services accounts, or for supported resource types, IAM roles and users. */
    enableSharingWithAwsOrganization: bindOperation(
      enableSharingWithAwsOrganizationOperation,
    ),
    /** Retrieves the lists of resources and principals that associated for resource shares that you own. This call returns one page. Use getResourceShareAssociationsPages to read subsequent pages. */
    getResourceShareAssociations: bindOperation(
      getResourceShareAssociationsOperation,
    ),
    /** Retrieves details about the resource shares that you own or that are shared with you. This call returns one page. Use getResourceSharesPages to read subsequent pages. */
    getResourceShares: bindOperation(getResourceSharesOperation),
    /** Lists the RAM permissions that are associated with a resource share. This call returns one page. Use listResourceSharePermissionsPages to read subsequent pages. */
    listResourceSharePermissions: bindOperation(
      listResourceSharePermissionsOperation,
    ),
    /** Lists source associations for resource shares. Source associations control which sources can be used with service principals in resource shares. This operation provides visibility into source associations for resource share owners. This call returns one page. Use listSourceAssociationsPages to read subsequent pages. */
    listSourceAssociations: bindOperation(listSourceAssociationsOperation),
    /** Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes the specified tag key and value pairs from the specified resource share or managed permission. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Modifies some of the properties of the specified resource share. */
    updateResourceShare: bindOperation(updateResourceShareOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceShareAssociationsPages: bindOperationPages(
      getResourceShareAssociationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceSharesPages: bindOperationPages(getResourceSharesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceSharePermissionsPages: bindOperationPages(
      listResourceSharePermissionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSourceAssociationsPages: bindOperationPages(
      listSourceAssociationsOperation,
    ),
  };
});
