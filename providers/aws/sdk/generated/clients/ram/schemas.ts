// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type ResourceShareAssociationType = string;

export const ResourceShareAssociationType = Schema.String.annotate({
  identifier: "ResourceShareAssociationType",
});

export type ResourceShareAssociationStatus = string;

export const ResourceShareAssociationStatus = Schema.String.annotate({
  identifier: "ResourceShareAssociationStatus",
});

export type ResourceShareAssociation = {
  readonly resourceShareArn?: string;
  readonly resourceShareName?: string;
  readonly associatedEntity?: string;
  readonly associationType?: ResourceShareAssociationType;
  readonly status?: ResourceShareAssociationStatus;
  readonly statusMessage?: string;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
  readonly external?: boolean;
};

export const ResourceShareAssociation = Schema.Struct({
  resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceShareName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
}).annotate({ identifier: "ResourceShareAssociation" });

export type Tag = { readonly key?: string; readonly value?: string };

export const Tag = Schema.Struct({
  key: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Tag" });

export type ResourceShareConfiguration = {
  readonly retainSharingOnAccountLeaveOrganization?: boolean;
};

export const ResourceShareConfiguration = Schema.Struct({
  retainSharingOnAccountLeaveOrganization: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
}).annotate({ identifier: "ResourceShareConfiguration" });

export type ResourceShareStatus = string;

export const ResourceShareStatus = Schema.String.annotate({
  identifier: "ResourceShareStatus",
});

export type ResourceShareFeatureSet = string;

export const ResourceShareFeatureSet = Schema.String.annotate({
  identifier: "ResourceShareFeatureSet",
});

export type ResourceShare = {
  readonly resourceShareArn?: string;
  readonly name?: string;
  readonly owningAccountId?: string;
  readonly allowExternalPrincipals?: boolean;
  readonly status?: ResourceShareStatus;
  readonly statusMessage?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
  readonly featureSet?: ResourceShareFeatureSet;
  readonly resourceShareConfiguration?: ResourceShareConfiguration;
};

export const ResourceShare = Schema.Struct({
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
}).annotate({ identifier: "ResourceShare" });

export type ResourceOwner = string;

export const ResourceOwner = Schema.String.annotate({
  identifier: "ResourceOwner",
});

export type TagFilter = {
  readonly tagKey?: string;
  readonly tagValues?: globalThis.ReadonlyArray<string>;
};

export const TagFilter = Schema.Struct({
  tagKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tagValues: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "TagFilter" });

export type PermissionType = string;

export const PermissionType = Schema.String.annotate({
  identifier: "PermissionType",
});

export type PermissionFeatureSet = string;

export const PermissionFeatureSet = Schema.String.annotate({
  identifier: "PermissionFeatureSet",
});

export type ResourceSharePermissionSummary = {
  readonly arn?: string;
  readonly version?: string;
  readonly defaultVersion?: boolean;
  readonly name?: string;
  readonly resourceType?: string;
  readonly status?: string;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
  readonly isResourceTypeDefault?: boolean;
  readonly permissionType?: PermissionType;
  readonly featureSet?: PermissionFeatureSet;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ResourceSharePermissionSummary = Schema.Struct({
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  defaultVersion: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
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
  permissionType: Schema.optionalKey(optionalRestJsonMember(PermissionType)),
  featureSet: Schema.optionalKey(optionalRestJsonMember(PermissionFeatureSet)),
  tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
}).annotate({ identifier: "ResourceSharePermissionSummary" });

export type AssociatedSource = {
  readonly resourceShareArn?: string;
  readonly sourceId?: string;
  readonly sourceType?: string;
  readonly status?: string;
  readonly lastUpdatedTime?: number;
  readonly creationTime?: number;
  readonly statusMessage?: string;
};

export const AssociatedSource = Schema.Struct({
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
}).annotate({ identifier: "AssociatedSource" });

export type AssociateResourceShareRequest = {
  readonly resourceShareArn: string;
  readonly resourceArns?: globalThis.ReadonlyArray<string>;
  readonly principals?: globalThis.ReadonlyArray<string>;
  readonly clientToken?: string;
  readonly sources?: globalThis.ReadonlyArray<string>;
};

export const AssociateResourceShareRequest = Schema.Struct({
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
});

export type AssociateResourceShareResponseContent = {
  readonly resourceShareAssociations?: globalThis.ReadonlyArray<ResourceShareAssociation>;
  readonly clientToken?: string;
};

export const AssociateResourceShareResponseContent = Schema.Struct({
  resourceShareAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ResourceShareAssociation)),
  ),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type IdempotentParameterMismatchException = { readonly message: string };

export const IdempotentParameterMismatchException = Schema.Struct({
  message: Schema.String,
});

export type InvalidClientTokenException = { readonly message: string };

export const InvalidClientTokenException = Schema.Struct({
  message: Schema.String,
});

export type InvalidParameterException = { readonly message: string };

export const InvalidParameterException = Schema.Struct({
  message: Schema.String,
});

export type InvalidStateTransitionException = { readonly message: string };

export const InvalidStateTransitionException = Schema.Struct({
  message: Schema.String,
});

export type MalformedArnException = { readonly message: string };

export const MalformedArnException = Schema.Struct({ message: Schema.String });

export type OperationNotPermittedException = { readonly message: string };

export const OperationNotPermittedException = Schema.Struct({
  message: Schema.String,
});

export type ResourceShareLimitExceededException = { readonly message: string };

export const ResourceShareLimitExceededException = Schema.Struct({
  message: Schema.String,
});

export type ServerInternalException = { readonly message: string };

export const ServerInternalException = Schema.Struct({
  message: Schema.String,
});

export type ServiceUnavailableException = { readonly message: string };

export const ServiceUnavailableException = Schema.Struct({
  message: Schema.String,
});

export type ThrottlingException = { readonly message: string };

export const ThrottlingException = Schema.Struct({ message: Schema.String });

export type UnknownResourceException = { readonly message: string };

export const UnknownResourceException = Schema.Struct({
  message: Schema.String,
});

export type AssociateResourceSharePermissionRequest = {
  readonly resourceShareArn: string;
  readonly permissionArn: string;
  readonly replace?: boolean;
  readonly clientToken?: string;
  readonly permissionVersion?: number;
};

export const AssociateResourceSharePermissionRequest = Schema.Struct({
  resourceShareArn: Schema.String,
  permissionArn: Schema.String,
  replace: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  permissionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type AssociateResourceSharePermissionResponseContent = {
  readonly returnValue?: boolean;
  readonly clientToken?: string;
};

export const AssociateResourceSharePermissionResponseContent = Schema.Struct({
  returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateResourceShareRequest = {
  readonly name: string;
  readonly resourceArns?: globalThis.ReadonlyArray<string>;
  readonly principals?: globalThis.ReadonlyArray<string>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly allowExternalPrincipals?: boolean;
  readonly clientToken?: string;
  readonly permissionArns?: globalThis.ReadonlyArray<string>;
  readonly sources?: globalThis.ReadonlyArray<string>;
  readonly resourceShareConfiguration?: ResourceShareConfiguration;
};

export const CreateResourceShareRequest = Schema.Struct({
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
});

export type CreateResourceShareResponseContent = {
  readonly resourceShare?: ResourceShare;
  readonly clientToken?: string;
};

export const CreateResourceShareResponseContent = Schema.Struct({
  resourceShare: Schema.optionalKey(optionalRestJsonMember(ResourceShare)),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TagLimitExceededException = { readonly message: string };

export const TagLimitExceededException = Schema.Struct({
  message: Schema.String,
});

export type TagPolicyViolationException = { readonly message: string };

export const TagPolicyViolationException = Schema.Struct({
  message: Schema.String,
});

export type DeleteResourceShareRequest = {
  readonly resourceShareArn: string;
  readonly clientToken?: string;
};

export const DeleteResourceShareRequest = Schema.Struct({
  resourceShareArn: Schema.String,
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteResourceShareResponseContent = {
  readonly returnValue?: boolean;
  readonly clientToken?: string;
};

export const DeleteResourceShareResponseContent = Schema.Struct({
  returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DisassociateResourceShareRequest = {
  readonly resourceShareArn: string;
  readonly resourceArns?: globalThis.ReadonlyArray<string>;
  readonly principals?: globalThis.ReadonlyArray<string>;
  readonly clientToken?: string;
  readonly sources?: globalThis.ReadonlyArray<string>;
};

export const DisassociateResourceShareRequest = Schema.Struct({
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
});

export type DisassociateResourceShareResponseContent = {
  readonly resourceShareAssociations?: globalThis.ReadonlyArray<ResourceShareAssociation>;
  readonly clientToken?: string;
};

export const DisassociateResourceShareResponseContent = Schema.Struct({
  resourceShareAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ResourceShareAssociation)),
  ),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DisassociateResourceSharePermissionRequest = {
  readonly resourceShareArn: string;
  readonly permissionArn: string;
  readonly clientToken?: string;
};

export const DisassociateResourceSharePermissionRequest = Schema.Struct({
  resourceShareArn: Schema.String,
  permissionArn: Schema.String,
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DisassociateResourceSharePermissionResponseContent = {
  readonly returnValue?: boolean;
  readonly clientToken?: string;
};

export const DisassociateResourceSharePermissionResponseContent = Schema.Struct(
  {
    returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  },
);

export type EnableSharingWithAwsOrganizationRequest = {
  readonly [x: string]: never;
};

export const EnableSharingWithAwsOrganizationRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type EnableSharingWithAwsOrganizationResponseContent = {
  readonly returnValue?: boolean;
};

export const EnableSharingWithAwsOrganizationResponseContent = Schema.Struct({
  returnValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type GetResourceShareAssociationsRequest = {
  readonly associationType: ResourceShareAssociationType;
  readonly resourceShareArns?: globalThis.ReadonlyArray<string>;
  readonly resourceArn?: string;
  readonly principal?: string;
  readonly associationStatus?: ResourceShareAssociationStatus;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const GetResourceShareAssociationsRequest = Schema.Struct({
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  ),
});

export type GetResourceShareAssociationsResponseContent = {
  readonly resourceShareAssociations?: globalThis.ReadonlyArray<ResourceShareAssociation>;
  readonly nextToken?: string;
};

export const GetResourceShareAssociationsResponseContent = Schema.Struct({
  resourceShareAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ResourceShareAssociation)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidNextTokenException = { readonly message: string };

export const InvalidNextTokenException = Schema.Struct({
  message: Schema.String,
});

export type GetResourceSharesRequest = {
  readonly resourceShareArns?: globalThis.ReadonlyArray<string>;
  readonly resourceShareStatus?: ResourceShareStatus;
  readonly resourceOwner: ResourceOwner;
  readonly name?: string;
  readonly tagFilters?: globalThis.ReadonlyArray<TagFilter>;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly permissionArn?: string;
  readonly permissionVersion?: number;
};

export const GetResourceSharesRequest = Schema.Struct({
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  ),
  permissionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  permissionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetResourceSharesResponseContent = {
  readonly resourceShares?: globalThis.ReadonlyArray<ResourceShare>;
  readonly nextToken?: string;
};

export const GetResourceSharesResponseContent = Schema.Struct({
  resourceShares: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ResourceShare)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListResourceSharePermissionsRequest = {
  readonly resourceShareArn: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListResourceSharePermissionsRequest = Schema.Struct({
  resourceShareArn: Schema.String,
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  ),
});

export type ListResourceSharePermissionsResponseContent = {
  readonly permissions?: globalThis.ReadonlyArray<ResourceSharePermissionSummary>;
  readonly nextToken?: string;
};

export const ListResourceSharePermissionsResponseContent = Schema.Struct({
  permissions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ResourceSharePermissionSummary)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListSourceAssociationsRequest = {
  readonly resourceShareArns?: globalThis.ReadonlyArray<string>;
  readonly sourceId?: string;
  readonly sourceType?: string;
  readonly associationStatus?: ResourceShareAssociationStatus;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListSourceAssociationsRequest = Schema.Struct({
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  ),
});

export type ListSourceAssociationsResponseContent = {
  readonly sourceAssociations?: globalThis.ReadonlyArray<AssociatedSource>;
  readonly nextToken?: string;
};

export const ListSourceAssociationsResponseContent = Schema.Struct({
  sourceAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AssociatedSource)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TagResourceRequest = {
  readonly resourceShareArn?: string;
  readonly tags: globalThis.ReadonlyArray<Tag>;
  readonly resourceArn?: string;
};

export const TagResourceRequest = Schema.Struct({
  resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.Array(Tag),
  resourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceArnNotFoundException = { readonly message: string };

export const ResourceArnNotFoundException = Schema.Struct({
  message: Schema.String,
});

export type UntagResourceRequest = {
  readonly resourceShareArn?: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
  readonly resourceArn?: string;
};

export const UntagResourceRequest = Schema.Struct({
  resourceShareArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tagKeys: Schema.Array(Schema.String),
  resourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateResourceShareRequest = {
  readonly resourceShareArn: string;
  readonly name?: string;
  readonly allowExternalPrincipals?: boolean;
  readonly clientToken?: string;
};

export const UpdateResourceShareRequest = Schema.Struct({
  resourceShareArn: Schema.String,
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  allowExternalPrincipals: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateResourceShareResponseContent = {
  readonly resourceShare?: ResourceShare;
  readonly clientToken?: string;
};

export const UpdateResourceShareResponseContent = Schema.Struct({
  resourceShare: Schema.optionalKey(optionalRestJsonMember(ResourceShare)),
  clientToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type MissingRequiredParameterException = { readonly message: string };

export const MissingRequiredParameterException = Schema.Struct({
  message: Schema.String,
});
