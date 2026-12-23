// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinLength,
  isPattern,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w.-]*$", "u")),
);

export const AcceptResourceShareInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareInvitationArn: Schema_String,
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AcceptResourceShareInvitationRequest =
  typeof AcceptResourceShareInvitationRequest.Type;

export const IdempotentParameterMismatchException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: Schema_String,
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
    Struct({
      resourceShareArn: Schema_String,
      resourceArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      principals: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      sources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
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

export const AssociateResourceSharePermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      returnValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    permissionArn: Schema_String,
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeletePermissionRequest = typeof DeletePermissionRequest.Type;

export const DeletePermissionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      permissionArn: Schema_String,
      permissionVersion: Schema_Number.check(Schema_isFinite()),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeletePermissionVersionRequest =
  typeof DeletePermissionVersionRequest.Type;

export const DeleteResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArn: Schema_String,
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      resourceShareArn: Schema_String,
      permissionArn: Schema_String,
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DisassociateResourceSharePermissionRequest =
  typeof DisassociateResourceSharePermissionRequest.Type;

export const DisassociateResourceSharePermissionResponseContent =
  AssociateResourceSharePermissionResponseContent;

export type DisassociateResourceSharePermissionResponseContent =
  typeof DisassociateResourceSharePermissionResponseContent.Type;

export const EnableSharingWithAwsOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type EnableSharingWithAwsOrganizationRequest =
  typeof EnableSharingWithAwsOrganizationRequest.Type;

export const EnableSharingWithAwsOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      returnValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type EnableSharingWithAwsOrganizationResponseContent =
  typeof EnableSharingWithAwsOrganizationResponseContent.Type;

export const GetResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArns: Schema_Array(Schema_String),
    principal: optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      policies: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      resourceShareInvitationArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      resourceShareArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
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
    Struct({
      permissionArn: Schema_String,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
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
    Struct({
      resourceShareArn: Schema_String,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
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
    Struct({
      permissionArn: Schema_String,
      name: Schema_String,
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PromotePermissionCreatedFromPolicyRequest =
  typeof PromotePermissionCreatedFromPolicyRequest.Type;

export const PromoteResourceShareCreatedFromPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareArn: Schema_String,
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

export const SetDefaultPermissionVersionRequest =
  DeletePermissionVersionRequest;

export type SetDefaultPermissionVersionRequest =
  typeof SetDefaultPermissionVersionRequest.Type;

export const SetDefaultPermissionVersionResponseContent =
  AssociateResourceSharePermissionResponseContent;

export type SetDefaultPermissionVersionResponseContent =
  typeof SetDefaultPermissionVersionResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tagKeys: Schema_Array(Schema_String),
    resourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArn: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    allowExternalPrincipals: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateResourceShareRequest = typeof UpdateResourceShareRequest.Type;

export const PermissionTemplateParameterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      values: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "PermissionTemplateParameterInput" }),
  );

export type PermissionTemplateParameterInput =
  typeof PermissionTemplateParameterInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResourceShareConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retainSharingOnAccountLeaveOrganization: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ResourceShareConfiguration" }),
);

export type ResourceShareConfiguration = typeof ResourceShareConfiguration.Type;

export const PermissionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionStatus" }),
);

export type PermissionStatus = typeof PermissionStatus.Type;

export const ResourceShareAssociationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceShareAssociationType" }),
);

export type ResourceShareAssociationType =
  typeof ResourceShareAssociationType.Type;

export const ResourceShareAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ResourceShareAssociationStatus" }),
);

export type ResourceShareAssociationStatus =
  typeof ResourceShareAssociationStatus.Type;

export const ResourceShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceShareStatus" }),
);

export type ResourceShareStatus = typeof ResourceShareStatus.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tagKey: optionalKey(optionalRestJsonMember(Schema_String)),
    tagValues: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const ResourceRegionScopeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceRegionScopeFilter" }),
);

export type ResourceRegionScopeFilter = typeof ResourceRegionScopeFilter.Type;

export const PermissionFeatureSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionFeatureSet" }),
);

export type PermissionFeatureSet = typeof PermissionFeatureSet.Type;

export const PermissionTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionTypeFilter" }),
);

export type PermissionTypeFilter = typeof PermissionTypeFilter.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    external: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = typeof Principal.Type;

export const ReplacePermissionAssociationsWorkStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplacePermissionAssociationsWorkStatus",
    }),
  );

export type ReplacePermissionAssociationsWorkStatus =
  typeof ReplacePermissionAssociationsWorkStatus.Type;

export const AssociatedSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssociatedSource" }),
);

export type AssociatedSource = typeof AssociatedSource.Type;

export const UpdatePermissionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdatePermissionStatus" }),
);

export type UpdatePermissionStatus = typeof UpdatePermissionStatus.Type;

export const ResourceShareInvitationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceShareInvitationStatus" }),
);

export type ResourceShareInvitationStatus =
  typeof ResourceShareInvitationStatus.Type;

export const PermissionTemplateParameterType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PermissionTemplateParameterType" }),
);

export type PermissionTemplateParameterType =
  typeof PermissionTemplateParameterType.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const ResourceShareFeatureSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceShareFeatureSet" }),
);

export type ResourceShareFeatureSet = typeof ResourceShareFeatureSet.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const ResourceRegionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceRegionScope" }),
);

export type ResourceRegionScope = typeof ResourceRegionScope.Type;

export const AssociateResourceSharePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareArn: Schema_String,
      permissionArn: Schema_String,
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(PermissionTemplateParameterInput)),
      ),
      replace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionVersion: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type AssociateResourceSharePermissionRequest =
  typeof AssociateResourceSharePermissionRequest.Type;

export const GetPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    permissionArn: Schema_String,
    permissionVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    permissionTemplateParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(PermissionTemplateParameterInput)),
    ),
  }),
);

export type GetPermissionRequest = typeof GetPermissionRequest.Type;

export const ReplacePermissionAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fromPermissionArn: Schema_String,
      fromPermissionVersion: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      toPermissionArn: Schema_String,
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(PermissionTemplateParameterInput)),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ReplacePermissionAssociationsRequest =
  typeof ReplacePermissionAssociationsRequest.Type;

export const PermissionArnAndTemplateParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permissionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(PermissionTemplateParameterInput)),
      ),
    }).annotate({ identifier: "PermissionArnAndTemplateParameters" }),
  );

export type PermissionArnAndTemplateParameters =
  typeof PermissionArnAndTemplateParameters.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_Array(Tag),
    resourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeletePermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      returnValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionStatus: optionalKey(optionalRestJsonMember(PermissionStatus)),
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
    Struct({
      associationType: ResourceShareAssociationType,
      resourceShareArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      resourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      principal: optionalKey(optionalRestJsonMember(Schema_String)),
      associationStatus: optionalKey(
        optionalRestJsonMember(ResourceShareAssociationStatus),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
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
    Struct({
      resourceShareArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      sourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      associationStatus: optionalKey(
        optionalRestJsonMember(ResourceShareAssociationStatus),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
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
  Struct({
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareName: optionalKey(optionalRestJsonMember(Schema_String)),
    associatedEntity: optionalKey(optionalRestJsonMember(Schema_String)),
    associationType: optionalKey(
      optionalRestJsonMember(ResourceShareAssociationType),
    ),
    status: optionalKey(optionalRestJsonMember(ResourceShareAssociationStatus)),
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    external: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResourceShareAssociation" }),
);

export type ResourceShareAssociation = typeof ResourceShareAssociation.Type;

export const ListPrincipalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceOwner: ResourceOwner,
    resourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    principals: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
  }),
);

export type ListPrincipalsRequest = typeof ListPrincipalsRequest.Type;

export const GetResourceSharesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resourceShareStatus: optionalKey(
      optionalRestJsonMember(ResourceShareStatus),
    ),
    resourceOwner: ResourceOwner,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    tagFilters: optionalKey(optionalRestJsonMember(Schema_Array(TagFilter))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    permissionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    permissionVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetResourceSharesRequest = typeof GetResourceSharesRequest.Type;

export const ListPendingInvitationResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareInvitationArn: Schema_String,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      resourceRegionScope: optionalKey(
        optionalRestJsonMember(ResourceRegionScopeFilter),
      ),
    }),
  );

export type ListPendingInvitationResourcesRequest =
  typeof ListPendingInvitationResourcesRequest.Type;

export const ListResourceTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    resourceRegionScope: optionalKey(
      optionalRestJsonMember(ResourceRegionScopeFilter),
    ),
  }),
);

export type ListResourceTypesRequest = typeof ListResourceTypesRequest.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceOwner: ResourceOwner,
    principal: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resourceShareArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    resourceRegionScope: optionalKey(
      optionalRestJsonMember(ResourceRegionScopeFilter),
    ),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListPermissionAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permissionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionVersion: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      associationStatus: optionalKey(
        optionalRestJsonMember(ResourceShareAssociationStatus),
      ),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      featureSet: optionalKey(optionalRestJsonMember(PermissionFeatureSet)),
      defaultVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      resourceOwner: optionalKey(optionalRestJsonMember(ResourceOwner)),
      resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type ListPermissionAssociationsRequest =
  typeof ListPermissionAssociationsRequest.Type;

export const ListPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceOwner: optionalKey(optionalRestJsonMember(ResourceOwner)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    permissionType: optionalKey(optionalRestJsonMember(PermissionTypeFilter)),
    permissionStatus: optionalKey(optionalRestJsonMember(PermissionStatus)),
  }),
);

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const ListPrincipalsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      principals: optionalKey(optionalRestJsonMember(Schema_Array(Principal))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPrincipalsResponseContent =
  typeof ListPrincipalsResponseContent.Type;

export const ListReplacePermissionAssociationsWorkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      status: optionalKey(
        optionalRestJsonMember(ReplacePermissionAssociationsWorkStatus),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type ListReplacePermissionAssociationsWorkRequest =
  typeof ListReplacePermissionAssociationsWorkRequest.Type;

export const ListSourceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedSource)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSourceAssociationsResponseContent =
  typeof ListSourceAssociationsResponseContent.Type;

export const UpdatePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    permissionArn: Schema_String,
    status: UpdatePermissionStatus,
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdatePermissionRequest = typeof UpdatePermissionRequest.Type;

export const UpdatePermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionStatus: optionalKey(
        optionalRestJsonMember(UpdatePermissionStatus),
      ),
    }),
);

export type UpdatePermissionResponseContent =
  typeof UpdatePermissionResponseContent.Type;

export const PermissionTemplateParameterDeclaration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(
        optionalRestJsonMember(PermissionTemplateParameterType),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PermissionTemplateParameterDeclaration" }),
  );

export type PermissionTemplateParameterDeclaration =
  typeof PermissionTemplateParameterDeclaration.Type;

export const PermissionTemplateParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(
        optionalRestJsonMember(PermissionTemplateParameterType),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      values: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "PermissionTemplateParameter" }),
);

export type PermissionTemplateParameter =
  typeof PermissionTemplateParameter.Type;

export const ResourceShare = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    owningAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    allowExternalPrincipals: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    status: optionalKey(optionalRestJsonMember(ResourceShareStatus)),
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    creationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    featureSet: optionalKey(optionalRestJsonMember(ResourceShareFeatureSet)),
    resourceShareConfiguration: optionalKey(
      optionalRestJsonMember(ResourceShareConfiguration),
    ),
  }).annotate({ identifier: "ResourceShare" }),
);

export type ResourceShare = typeof ResourceShare.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceGroupArn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ResourceStatus)),
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resourceRegionScope: optionalKey(
      optionalRestJsonMember(ResourceRegionScope),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const ServiceNameAndResourceType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRegionScope: optionalKey(
      optionalRestJsonMember(ResourceRegionScope),
    ),
  }).annotate({ identifier: "ServiceNameAndResourceType" }),
);

export type ServiceNameAndResourceType = typeof ServiceNameAndResourceType.Type;

export const CreateResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    resourceArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    principals: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    allowExternalPrincipals: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    permissionArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    sources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    permissionTemplateParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(PermissionArnAndTemplateParameters)),
    ),
    resourceShareConfiguration: optionalKey(
      optionalRestJsonMember(ResourceShareConfiguration),
    ),
  }),
);

export type CreateResourceShareRequest = typeof CreateResourceShareRequest.Type;

export const AssociateResourceShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceShareAssociation)),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      resourceShareAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceShareAssociation)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetResourceShareAssociationsResponseContent =
  typeof GetResourceShareAssociationsResponseContent.Type;

export const ResourceShareInvitation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceShareInvitationArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    resourceShareName: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    senderAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    receiverAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    invitationTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ResourceShareInvitationStatus)),
    resourceShareAssociations: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceShareAssociation)),
    ),
    receiverArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceShareInvitation" }),
);

export type ResourceShareInvitation = typeof ResourceShareInvitation.Type;

export const CreatePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    resourceType: Schema_String,
    policyTemplate: Schema_String,
    permissionTemplateParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PermissionTemplateParameterDeclaration).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreatePermissionRequest = typeof CreatePermissionRequest.Type;

export const CreatePermissionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      permissionArn: Schema_String,
      policyTemplate: Schema_String,
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PermissionTemplateParameterDeclaration).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreatePermissionVersionRequest =
  typeof CreatePermissionVersionRequest.Type;

export const ResourceSharePermissionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      defaultVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      permission: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PermissionTemplateParameterDeclaration).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      isResourceTypeDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      permissionType: optionalKey(optionalRestJsonMember(PermissionType)),
      featureSet: optionalKey(optionalRestJsonMember(PermissionFeatureSet)),
      status: optionalKey(optionalRestJsonMember(PermissionStatus)),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      resourceOwner: optionalKey(optionalRestJsonMember(ResourceOwner)),
    }).annotate({ identifier: "ResourceSharePermissionDetail" }),
);

export type ResourceSharePermissionDetail =
  typeof ResourceSharePermissionDetail.Type;

export const ResourceSharePermissionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      defaultVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      isResourceTypeDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      permissionType: optionalKey(optionalRestJsonMember(PermissionType)),
      featureSet: optionalKey(optionalRestJsonMember(PermissionFeatureSet)),
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(PermissionTemplateParameter)),
      ),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      resourceOwner: optionalKey(optionalRestJsonMember(ResourceOwner)),
    }).annotate({ identifier: "ResourceSharePermissionSummary" }),
);

export type ResourceSharePermissionSummary =
  typeof ResourceSharePermissionSummary.Type;

export const AssociatedPermission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    permissionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    defaultVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    featureSet: optionalKey(optionalRestJsonMember(PermissionFeatureSet)),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    permissionTemplateParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(PermissionTemplateParameter)),
    ),
  }).annotate({ identifier: "AssociatedPermission" }),
);

export type AssociatedPermission = typeof AssociatedPermission.Type;

export const ReplacePermissionAssociationsWork =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      fromPermissionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      fromPermissionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      toPermissionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      toPermissionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      permissionTemplateParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(PermissionTemplateParameter)),
      ),
      status: optionalKey(
        optionalRestJsonMember(ReplacePermissionAssociationsWorkStatus),
      ),
      statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ReplacePermissionAssociationsWork" }),
  );

export type ReplacePermissionAssociationsWork =
  typeof ReplacePermissionAssociationsWork.Type;

export const CreateResourceShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShare: optionalKey(optionalRestJsonMember(ResourceShare)),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateResourceShareResponseContent =
  typeof CreateResourceShareResponseContent.Type;

export const GetResourceSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShares: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceShare)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      resources: optionalKey(optionalRestJsonMember(Schema_Array(Resource))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      resourceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceNameAndResourceType)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceTypesResponseContent =
  typeof ListResourceTypesResponseContent.Type;

export const AcceptResourceShareInvitationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareInvitation: optionalKey(
        optionalRestJsonMember(ResourceShareInvitation),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AcceptResourceShareInvitationResponseContent =
  typeof AcceptResourceShareInvitationResponseContent.Type;

export const GetResourceShareInvitationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceShareInvitations: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceShareInvitation)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetResourceShareInvitationsResponseContent =
  typeof GetResourceShareInvitationsResponseContent.Type;

export const RejectResourceShareInvitationResponseContent =
  AcceptResourceShareInvitationResponseContent;

export type RejectResourceShareInvitationResponseContent =
  typeof RejectResourceShareInvitationResponseContent.Type;

export const CreatePermissionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permission: optionalKey(
        optionalRestJsonMember(ResourceSharePermissionDetail),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreatePermissionVersionResponseContent =
  typeof CreatePermissionVersionResponseContent.Type;

export const GetPermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      permission: optionalKey(
        optionalRestJsonMember(ResourceSharePermissionDetail),
      ),
    }),
);

export type GetPermissionResponseContent =
  typeof GetPermissionResponseContent.Type;

export const CreatePermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      permission: optionalKey(
        optionalRestJsonMember(ResourceSharePermissionSummary),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreatePermissionResponseContent =
  typeof CreatePermissionResponseContent.Type;

export const ListPermissionVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceSharePermissionSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ListPermissionAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedPermission)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPermissionAssociationsResponseContent =
  typeof ListPermissionAssociationsResponseContent.Type;

export const ListReplacePermissionAssociationsWorkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replacePermissionAssociationsWorks: optionalKey(
        optionalRestJsonMember(Schema_Array(ReplacePermissionAssociationsWork)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListReplacePermissionAssociationsWorkResponseContent =
  typeof ListReplacePermissionAssociationsWorkResponseContent.Type;

export const ReplacePermissionAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replacePermissionAssociationsWork: optionalKey(
        optionalRestJsonMember(ReplacePermissionAssociationsWork),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ReplacePermissionAssociationsResponseContent =
  typeof ReplacePermissionAssociationsResponseContent.Type;
