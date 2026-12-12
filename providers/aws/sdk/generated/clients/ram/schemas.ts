// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w.-]*$", "u")),
);

export const AcceptResourceShareInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareInvitationArn: Schema.String,
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type AcceptResourceShareInvitationRequest =
  typeof AcceptResourceShareInvitationRequest.Type;

export const IdempotentParameterMismatchException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.String,
    }),
  );

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const InvalidClientTokenException = IdempotentParameterMismatchException;

export type InvalidClientTokenException =
  typeof InvalidClientTokenException.Type;

export const MalformedArnException = IdempotentParameterMismatchException;

export type MalformedArnException = typeof MalformedArnException.Type;

export const OperationNotPermittedException =
  IdempotentParameterMismatchException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const ResourceShareInvitationAlreadyAcceptedException =
  IdempotentParameterMismatchException;

export type ResourceShareInvitationAlreadyAcceptedException =
  typeof ResourceShareInvitationAlreadyAcceptedException.Type;

export const ResourceShareInvitationAlreadyRejectedException =
  IdempotentParameterMismatchException;

export type ResourceShareInvitationAlreadyRejectedException =
  typeof ResourceShareInvitationAlreadyRejectedException.Type;

export const ResourceShareInvitationArnNotFoundException =
  IdempotentParameterMismatchException;

export type ResourceShareInvitationArnNotFoundException =
  typeof ResourceShareInvitationArnNotFoundException.Type;

export const ResourceShareInvitationExpiredException =
  IdempotentParameterMismatchException;

export type ResourceShareInvitationExpiredException =
  typeof ResourceShareInvitationExpiredException.Type;

export const ServerInternalException = IdempotentParameterMismatchException;

export type ServerInternalException = typeof ServerInternalException.Type;

export const ServiceUnavailableException = IdempotentParameterMismatchException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const AssociateResourceShareRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceShareArn: Schema.String,
      resourceArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      principals: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sources: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }),
);

export type AssociateResourceShareRequest =
  typeof AssociateResourceShareRequest.Type;

export const InvalidParameterException = IdempotentParameterMismatchException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidStateTransitionException =
  IdempotentParameterMismatchException;

export type InvalidStateTransitionException =
  typeof InvalidStateTransitionException.Type;

export const ResourceShareLimitExceededException =
  IdempotentParameterMismatchException;

export type ResourceShareLimitExceededException =
  typeof ResourceShareLimitExceededException.Type;

export const ThrottlingException = IdempotentParameterMismatchException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UnknownResourceException = IdempotentParameterMismatchException;

export type UnknownResourceException = typeof UnknownResourceException.Type;

export const AssociateResourceSharePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareArn: Schema.String,
      permissionArn: Schema.String,
      replace: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      permissionVersion: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type AssociateResourceSharePermissionRequest =
  typeof AssociateResourceSharePermissionRequest.Type;

export const AssociateResourceSharePermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type AssociateResourceSharePermissionResponseContent =
  typeof AssociateResourceSharePermissionResponseContent.Type;

export const InvalidPolicyException = IdempotentParameterMismatchException;

export type InvalidPolicyException = typeof InvalidPolicyException.Type;

export const MalformedPolicyTemplateException =
  IdempotentParameterMismatchException;

export type MalformedPolicyTemplateException =
  typeof MalformedPolicyTemplateException.Type;

export const PermissionAlreadyExistsException =
  IdempotentParameterMismatchException;

export type PermissionAlreadyExistsException =
  typeof PermissionAlreadyExistsException.Type;

export const PermissionLimitExceededException =
  IdempotentParameterMismatchException;

export type PermissionLimitExceededException =
  typeof PermissionLimitExceededException.Type;

export const CreatePermissionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      permissionArn: Schema.String,
      policyTemplate: Schema.String,
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type CreatePermissionVersionRequest =
  typeof CreatePermissionVersionRequest.Type;

export const PermissionVersionsLimitExceededException =
  IdempotentParameterMismatchException;

export type PermissionVersionsLimitExceededException =
  typeof PermissionVersionsLimitExceededException.Type;

export const TagLimitExceededException = IdempotentParameterMismatchException;

export type TagLimitExceededException = typeof TagLimitExceededException.Type;

export const TagPolicyViolationException = IdempotentParameterMismatchException;

export type TagPolicyViolationException =
  typeof TagPolicyViolationException.Type;

export const DeletePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    permissionArn: Schema.String,
    clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type DeletePermissionRequest = typeof DeletePermissionRequest.Type;

export const DeletePermissionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      permissionArn: Schema.String,
      permissionVersion: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type DeletePermissionVersionRequest =
  typeof DeletePermissionVersionRequest.Type;

export const DeleteResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.String,
    clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type DeleteResourceShareRequest = typeof DeleteResourceShareRequest.Type;

export const DeleteResourceShareResponseContent =
  AssociateResourceSharePermissionResponseContent;

export type DeleteResourceShareResponseContent =
  typeof DeleteResourceShareResponseContent.Type;

export const DisassociateResourceShareRequest = AssociateResourceShareRequest;

export type DisassociateResourceShareRequest =
  typeof DisassociateResourceShareRequest.Type;

export const DisassociateResourceSharePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareArn: Schema.String,
      permissionArn: Schema.String,
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type DisassociateResourceSharePermissionRequest =
  typeof DisassociateResourceSharePermissionRequest.Type;

export const DisassociateResourceSharePermissionResponseContent =
  AssociateResourceSharePermissionResponseContent;

export type DisassociateResourceSharePermissionResponseContent =
  typeof DisassociateResourceSharePermissionResponseContent.Type;

export const EnableSharingWithAwsOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.Never),
  );

export type EnableSharingWithAwsOrganizationRequest =
  typeof EnableSharingWithAwsOrganizationRequest.Type;

export const EnableSharingWithAwsOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    }),
  );

export type EnableSharingWithAwsOrganizationResponseContent =
  typeof EnableSharingWithAwsOrganizationResponseContent.Type;

export const GetPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    permissionArn: Schema.String,
    permissionVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type GetPermissionRequest = typeof GetPermissionRequest.Type;

export const GetResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArns: Schema.Array(Schema.String),
    principal: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
  }),
);

export type GetResourcePoliciesRequest = typeof GetResourcePoliciesRequest.Type;

export const GetResourcePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      policies: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetResourcePoliciesResponseContent =
  typeof GetResourcePoliciesResponseContent.Type;

export const InvalidNextTokenException = IdempotentParameterMismatchException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ResourceArnNotFoundException =
  IdempotentParameterMismatchException;

export type ResourceArnNotFoundException =
  typeof ResourceArnNotFoundException.Type;

export const GetResourceShareInvitationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareInvitationArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      resourceShareArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type GetResourceShareInvitationsRequest =
  typeof GetResourceShareInvitationsRequest.Type;

export const InvalidMaxResultsException = IdempotentParameterMismatchException;

export type InvalidMaxResultsException = typeof InvalidMaxResultsException.Type;

export const MissingRequiredParameterException =
  IdempotentParameterMismatchException;

export type MissingRequiredParameterException =
  typeof MissingRequiredParameterException.Type;

export const ListPermissionVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      permissionArn: Schema.String,
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
);

export type ListPermissionVersionsRequest =
  typeof ListPermissionVersionsRequest.Type;

export const ListResourceSharePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareArn: Schema.String,
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type ListResourceSharePermissionsRequest =
  typeof ListResourceSharePermissionsRequest.Type;

export const InvalidResourceTypeException =
  IdempotentParameterMismatchException;

export type InvalidResourceTypeException =
  typeof InvalidResourceTypeException.Type;

export const PromotePermissionCreatedFromPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      permissionArn: Schema.String,
      name: Schema.String,
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type PromotePermissionCreatedFromPolicyRequest =
  typeof PromotePermissionCreatedFromPolicyRequest.Type;

export const PromoteResourceShareCreatedFromPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareArn: Schema.String,
    }),
  );

export type PromoteResourceShareCreatedFromPolicyRequest =
  typeof PromoteResourceShareCreatedFromPolicyRequest.Type;

export const PromoteResourceShareCreatedFromPolicyResponseContent =
  EnableSharingWithAwsOrganizationResponseContent;

export type PromoteResourceShareCreatedFromPolicyResponseContent =
  typeof PromoteResourceShareCreatedFromPolicyResponseContent.Type;

export const UnmatchedPolicyPermissionException =
  IdempotentParameterMismatchException;

export type UnmatchedPolicyPermissionException =
  typeof UnmatchedPolicyPermissionException.Type;

export const RejectResourceShareInvitationRequest =
  AcceptResourceShareInvitationRequest;

export type RejectResourceShareInvitationRequest =
  typeof RejectResourceShareInvitationRequest.Type;

export const ReplacePermissionAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      fromPermissionArn: Schema.String,
      fromPermissionVersion: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      toPermissionArn: Schema.String,
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ReplacePermissionAssociationsRequest =
  typeof ReplacePermissionAssociationsRequest.Type;

export const SetDefaultPermissionVersionRequest =
  DeletePermissionVersionRequest;

export type SetDefaultPermissionVersionRequest =
  typeof SetDefaultPermissionVersionRequest.Type;

export const SetDefaultPermissionVersionResponseContent =
  AssociateResourceSharePermissionResponseContent;

export type SetDefaultPermissionVersionResponseContent =
  typeof SetDefaultPermissionVersionResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tagKeys: Schema.Array(Schema.String),
    resourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.String,
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    allowExternalPrincipals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateResourceShareRequest = typeof UpdateResourceShareRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResourceShareConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    retainSharingOnAccountLeaveOrganization: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
  }).annotate({ identifier: "ResourceShareConfiguration" }),
);

export type ResourceShareConfiguration = typeof ResourceShareConfiguration.Type;

export const PermissionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PermissionStatus" }),
);

export type PermissionStatus = typeof PermissionStatus.Type;

export const ResourceShareAssociationType = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "ResourceShareAssociationType" }),
);

export type ResourceShareAssociationType =
  typeof ResourceShareAssociationType.Type;

export const ResourceShareAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "ResourceShareAssociationStatus" }),
);

export type ResourceShareAssociationStatus =
  typeof ResourceShareAssociationStatus.Type;

export const ResourceShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceShareStatus" }),
);

export type ResourceShareStatus = typeof ResourceShareStatus.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tagKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tagValues: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const ResourceRegionScopeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceRegionScopeFilter" }),
);

export type ResourceRegionScopeFilter = typeof ResourceRegionScopeFilter.Type;

export const PermissionFeatureSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PermissionFeatureSet" }),
);

export type PermissionFeatureSet = typeof PermissionFeatureSet.Type;

export const PermissionTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PermissionTypeFilter" }),
);

export type PermissionTypeFilter = typeof PermissionTypeFilter.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    creationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    external: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = typeof Principal.Type;

export const ReplacePermissionAssociationsWorkStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "ReplacePermissionAssociationsWorkStatus",
    }),
  );

export type ReplacePermissionAssociationsWorkStatus =
  typeof ReplacePermissionAssociationsWorkStatus.Type;

export const AssociatedSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    sourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    sourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    status: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    lastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    creationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AssociatedSource" }),
);

export type AssociatedSource = typeof AssociatedSource.Type;

export const ResourceShareInvitationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "ResourceShareInvitationStatus" }),
);

export type ResourceShareInvitationStatus =
  typeof ResourceShareInvitationStatus.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const ResourceShareFeatureSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceShareFeatureSet" }),
);

export type ResourceShareFeatureSet = typeof ResourceShareFeatureSet.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const ResourceRegionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceRegionScope" }),
);

export type ResourceRegionScope = typeof ResourceRegionScope.Type;

export const CreatePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern,
    ),
    resourceType: Schema.String,
    policyTemplate: Schema.String,
    clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
  }),
);

export type CreatePermissionRequest = typeof CreatePermissionRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.Array(Tag),
    resourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    resourceArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    principals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    allowExternalPrincipals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    permissionArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    sources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    resourceShareConfiguration: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareConfiguration),
    ),
  }),
);

export type CreateResourceShareRequest = typeof CreateResourceShareRequest.Type;

export const DeletePermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      permissionStatus: Schema.optionalKey(
        optionalRestJsonMember(PermissionStatus),
      ),
    }),
);

export type DeletePermissionResponseContent =
  typeof DeletePermissionResponseContent.Type;

export const DeletePermissionVersionResponseContent =
  DeletePermissionResponseContent;

export type DeletePermissionVersionResponseContent =
  typeof DeletePermissionVersionResponseContent.Type;

export const GetResourceShareAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      associationType: ResourceShareAssociationType,
      resourceShareArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      resourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      principal: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associationStatus: Schema.optionalKey(
        optionalRestJsonMember(ResourceShareAssociationStatus),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type GetResourceShareAssociationsRequest =
  typeof GetResourceShareAssociationsRequest.Type;

export const ListSourceAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceShareArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      sourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associationStatus: Schema.optionalKey(
        optionalRestJsonMember(ResourceShareAssociationStatus),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
);

export type ListSourceAssociationsRequest =
  typeof ListSourceAssociationsRequest.Type;

export const ResourceShareAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceShareName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    associatedEntity: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    associationType: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareAssociationType),
    ),
    status: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareAssociationStatus),
    ),
    statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    creationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    external: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "ResourceShareAssociation" }),
);

export type ResourceShareAssociation = typeof ResourceShareAssociation.Type;

export const ListPrincipalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceOwner: ResourceOwner,
    resourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    principals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceShareArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
  }),
);

export type ListPrincipalsRequest = typeof ListPrincipalsRequest.Type;

export const GetResourceSharesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    resourceShareStatus: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareStatus),
    ),
    resourceOwner: ResourceOwner,
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tagFilters: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(TagFilter)),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    permissionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    permissionVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type GetResourceSharesRequest = typeof GetResourceSharesRequest.Type;

export const ListPendingInvitationResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareInvitationArn: Schema.String,
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      resourceRegionScope: Schema.optionalKey(
        optionalRestJsonMember(ResourceRegionScopeFilter),
      ),
    }),
  );

export type ListPendingInvitationResourcesRequest =
  typeof ListPendingInvitationResourcesRequest.Type;

export const ListResourceTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    resourceRegionScope: Schema.optionalKey(
      optionalRestJsonMember(ResourceRegionScopeFilter),
    ),
  }),
);

export type ListResourceTypesRequest = typeof ListResourceTypesRequest.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceOwner: ResourceOwner,
    principal: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    resourceShareArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    resourceRegionScope: Schema.optionalKey(
      optionalRestJsonMember(ResourceRegionScopeFilter),
    ),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListPermissionAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      permissionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      permissionVersion: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      associationStatus: Schema.optionalKey(
        optionalRestJsonMember(ResourceShareAssociationStatus),
      ),
      resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      featureSet: Schema.optionalKey(
        optionalRestJsonMember(PermissionFeatureSet),
      ),
      defaultVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type ListPermissionAssociationsRequest =
  typeof ListPermissionAssociationsRequest.Type;

export const AssociatedPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    permissionVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    defaultVersion: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    status: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    featureSet: Schema.optionalKey(
      optionalRestJsonMember(PermissionFeatureSet),
    ),
    lastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AssociatedPermission" }),
);

export type AssociatedPermission = typeof AssociatedPermission.Type;

export const ListPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    permissionType: Schema.optionalKey(
      optionalRestJsonMember(PermissionTypeFilter),
    ),
  }),
);

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const ListPrincipalsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      principals: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Principal)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListPrincipalsResponseContent =
  typeof ListPrincipalsResponseContent.Type;

export const ListReplacePermissionAssociationsWorkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      workIds: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      status: Schema.optionalKey(
        optionalRestJsonMember(ReplacePermissionAssociationsWorkStatus),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type ListReplacePermissionAssociationsWorkRequest =
  typeof ListReplacePermissionAssociationsWorkRequest.Type;

export const ReplacePermissionAssociationsWork =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      fromPermissionArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      fromPermissionVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      toPermissionArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      toPermissionVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      status: Schema.optionalKey(
        optionalRestJsonMember(ReplacePermissionAssociationsWorkStatus),
      ),
      statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      creationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      lastUpdatedTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "ReplacePermissionAssociationsWork" }),
  );

export type ReplacePermissionAssociationsWork =
  typeof ReplacePermissionAssociationsWork.Type;

export const ListSourceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sourceAssociations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AssociatedSource)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListSourceAssociationsResponseContent =
  typeof ListSourceAssociationsResponseContent.Type;

export const ResourceSharePermissionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      defaultVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      status: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      creationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      lastUpdatedTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      isResourceTypeDefault: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      permissionType: Schema.optionalKey(
        optionalRestJsonMember(PermissionType),
      ),
      featureSet: Schema.optionalKey(
        optionalRestJsonMember(PermissionFeatureSet),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    }).annotate({ identifier: "ResourceSharePermissionSummary" }),
);

export type ResourceSharePermissionSummary =
  typeof ResourceSharePermissionSummary.Type;

export const ResourceSharePermissionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      defaultVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      permission: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      creationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      lastUpdatedTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      isResourceTypeDefault: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      permissionType: Schema.optionalKey(
        optionalRestJsonMember(PermissionType),
      ),
      featureSet: Schema.optionalKey(
        optionalRestJsonMember(PermissionFeatureSet),
      ),
      status: Schema.optionalKey(optionalRestJsonMember(PermissionStatus)),
      tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    }).annotate({ identifier: "ResourceSharePermissionDetail" }),
);

export type ResourceSharePermissionDetail =
  typeof ResourceSharePermissionDetail.Type;

export const ResourceShare = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    owningAccountId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    allowExternalPrincipals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    status: Schema.optionalKey(optionalRestJsonMember(ResourceShareStatus)),
    statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    creationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    featureSet: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareFeatureSet),
    ),
    resourceShareConfiguration: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareConfiguration),
    ),
  }).annotate({ identifier: "ResourceShare" }),
);

export type ResourceShare = typeof ResourceShare.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceGroupArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    status: Schema.optionalKey(optionalRestJsonMember(ResourceStatus)),
    statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    creationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    resourceRegionScope: Schema.optionalKey(
      optionalRestJsonMember(ResourceRegionScope),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const ServiceNameAndResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    serviceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceRegionScope: Schema.optionalKey(
      optionalRestJsonMember(ResourceRegionScope),
    ),
  }).annotate({ identifier: "ServiceNameAndResourceType" }),
);

export type ServiceNameAndResourceType = typeof ServiceNameAndResourceType.Type;

export const AssociateResourceShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareAssociations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ResourceShareAssociation)),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type AssociateResourceShareResponseContent =
  typeof AssociateResourceShareResponseContent.Type;

export const DisassociateResourceShareResponseContent =
  AssociateResourceShareResponseContent;

export type DisassociateResourceShareResponseContent =
  typeof DisassociateResourceShareResponseContent.Type;

export const GetResourceShareAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareAssociations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ResourceShareAssociation)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetResourceShareAssociationsResponseContent =
  typeof GetResourceShareAssociationsResponseContent.Type;

export const ResourceShareInvitation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceShareInvitationArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    resourceShareName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    senderAccountId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    receiverAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    invitationTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    status: Schema.optionalKey(
      optionalRestJsonMember(ResourceShareInvitationStatus),
    ),
    resourceShareAssociations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ResourceShareAssociation)),
    ),
    receiverArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ResourceShareInvitation" }),
);

export type ResourceShareInvitation = typeof ResourceShareInvitation.Type;

export const ListPermissionAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      permissions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AssociatedPermission)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListPermissionAssociationsResponseContent =
  typeof ListPermissionAssociationsResponseContent.Type;

export const ListReplacePermissionAssociationsWorkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      replacePermissionAssociationsWorks: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ReplacePermissionAssociationsWork)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListReplacePermissionAssociationsWorkResponseContent =
  typeof ListReplacePermissionAssociationsWorkResponseContent.Type;

export const ReplacePermissionAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      replacePermissionAssociationsWork: Schema.optionalKey(
        optionalRestJsonMember(ReplacePermissionAssociationsWork),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ReplacePermissionAssociationsResponseContent =
  typeof ReplacePermissionAssociationsResponseContent.Type;

export const CreatePermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      permission: Schema.optionalKey(
        optionalRestJsonMember(ResourceSharePermissionSummary),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type CreatePermissionResponseContent =
  typeof CreatePermissionResponseContent.Type;

export const ListPermissionVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      permissions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ResourceSharePermissionSummary)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListPermissionVersionsResponseContent =
  typeof ListPermissionVersionsResponseContent.Type;

export const ListPermissionsResponseContent =
  ListPermissionVersionsResponseContent;

export type ListPermissionsResponseContent =
  typeof ListPermissionsResponseContent.Type;

export const ListResourceSharePermissionsResponseContent =
  ListPermissionVersionsResponseContent;

export type ListResourceSharePermissionsResponseContent =
  typeof ListResourceSharePermissionsResponseContent.Type;

export const PromotePermissionCreatedFromPolicyResponseContent =
  CreatePermissionResponseContent;

export type PromotePermissionCreatedFromPolicyResponseContent =
  typeof PromotePermissionCreatedFromPolicyResponseContent.Type;

export const CreatePermissionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      permission: Schema.optionalKey(
        optionalRestJsonMember(ResourceSharePermissionDetail),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreatePermissionVersionResponseContent =
  typeof CreatePermissionVersionResponseContent.Type;

export const GetPermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      permission: Schema.optionalKey(
        optionalRestJsonMember(ResourceSharePermissionDetail),
      ),
    }),
);

export type GetPermissionResponseContent =
  typeof GetPermissionResponseContent.Type;

export const CreateResourceShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShare: Schema.optionalKey(optionalRestJsonMember(ResourceShare)),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateResourceShareResponseContent =
  typeof CreateResourceShareResponseContent.Type;

export const GetResourceSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShares: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ResourceShare)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetResourceSharesResponseContent =
  typeof GetResourceSharesResponseContent.Type;

export const UpdateResourceShareResponseContent =
  CreateResourceShareResponseContent;

export type UpdateResourceShareResponseContent =
  typeof UpdateResourceShareResponseContent.Type;

export const ListPendingInvitationResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resources: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Resource)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListPendingInvitationResourcesResponseContent =
  typeof ListPendingInvitationResourcesResponseContent.Type;

export const ListResourcesResponseContent =
  ListPendingInvitationResourcesResponseContent;

export type ListResourcesResponseContent =
  typeof ListResourcesResponseContent.Type;

export const ListResourceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceTypes: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ServiceNameAndResourceType)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListResourceTypesResponseContent =
  typeof ListResourceTypesResponseContent.Type;

export const AcceptResourceShareInvitationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareInvitation: Schema.optionalKey(
        optionalRestJsonMember(ResourceShareInvitation),
      ),
      clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type AcceptResourceShareInvitationResponseContent =
  typeof AcceptResourceShareInvitationResponseContent.Type;

export const GetResourceShareInvitationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceShareInvitations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ResourceShareInvitation)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetResourceShareInvitationsResponseContent =
  typeof GetResourceShareInvitationsResponseContent.Type;

export const RejectResourceShareInvitationResponseContent =
  AcceptResourceShareInvitationResponseContent;

export type RejectResourceShareInvitationResponseContent =
  typeof RejectResourceShareInvitationResponseContent.Type;
