// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._:-]*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DirectoryNotEnabledException = AccessDeniedException;

export type DirectoryNotEnabledException =
  typeof DirectoryNotEnabledException.Type;

export const FacetValidationException = AccessDeniedException;

export type FacetValidationException = typeof FacetValidationException.Type;

export const InternalServiceException = AccessDeniedException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const InvalidArnException = AccessDeniedException;

export type InvalidArnException = typeof InvalidArnException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const RetryableConflictException = AccessDeniedException;

export type RetryableConflictException = typeof RetryableConflictException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ApplySchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PublishedSchemaArn: Schema_String,
    DirectoryArn: Schema_String,
  }),
);

export type ApplySchemaRequest = typeof ApplySchemaRequest.Type;

export const ApplySchemaResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppliedSchemaArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DirectoryArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ApplySchemaResponseContent = typeof ApplySchemaResponseContent.Type;

export const InvalidAttachmentException = AccessDeniedException;

export type InvalidAttachmentException = typeof InvalidAttachmentException.Type;

export const SchemaAlreadyExistsException = AccessDeniedException;

export type SchemaAlreadyExistsException =
  typeof SchemaAlreadyExistsException.Type;

export const AttachObjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AttachedObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type AttachObjectResponseContent =
  typeof AttachObjectResponseContent.Type;

export const LinkNameAlreadyInUseException = AccessDeniedException;

export type LinkNameAlreadyInUseException =
  typeof LinkNameAlreadyInUseException.Type;

export const NotPolicyException = AccessDeniedException;

export type NotPolicyException = typeof NotPolicyException.Type;

export const AttachToIndexResponseContent = AttachObjectResponseContent;

export type AttachToIndexResponseContent =
  typeof AttachToIndexResponseContent.Type;

export const IndexedAttributeMissingException = AccessDeniedException;

export type IndexedAttributeMissingException =
  typeof IndexedAttributeMissingException.Type;

export const NotIndexException = AccessDeniedException;

export type NotIndexException = typeof NotIndexException.Type;

export const CreateDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    SchemaArn: Schema_String,
  }),
);

export type CreateDirectoryRequest = typeof CreateDirectoryRequest.Type;

export const CreateDirectoryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectIdentifier: Schema_String,
      AppliedSchemaArn: Schema_String,
    }),
);

export type CreateDirectoryResponseContent =
  typeof CreateDirectoryResponseContent.Type;

export const DirectoryAlreadyExistsException = AccessDeniedException;

export type DirectoryAlreadyExistsException =
  typeof DirectoryAlreadyExistsException.Type;

export const FacetAlreadyExistsException = AccessDeniedException;

export type FacetAlreadyExistsException =
  typeof FacetAlreadyExistsException.Type;

export const InvalidRuleException = AccessDeniedException;

export type InvalidRuleException = typeof InvalidRuleException.Type;

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateIndexResponseContent = typeof CreateIndexResponseContent.Type;

export const UnsupportedIndexTypeException = AccessDeniedException;

export type UnsupportedIndexTypeException =
  typeof UnsupportedIndexTypeException.Type;

export const CreateObjectResponseContent = CreateIndexResponseContent;

export type CreateObjectResponseContent =
  typeof CreateObjectResponseContent.Type;

export const CreateSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_2,
    ),
  }),
);

export type CreateSchemaRequest = typeof CreateSchemaRequest.Type;

export const CreateSchemaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateSchemaResponseContent =
  typeof CreateSchemaResponseContent.Type;

export const DeleteDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
  }),
);

export type DeleteDirectoryRequest = typeof DeleteDirectoryRequest.Type;

export const DeleteDirectoryResponseContent = DeleteDirectoryRequest;

export type DeleteDirectoryResponseContent =
  typeof DeleteDirectoryResponseContent.Type;

export const DirectoryDeletedException = AccessDeniedException;

export type DirectoryDeletedException = typeof DirectoryDeletedException.Type;

export const DirectoryNotDisabledException = AccessDeniedException;

export type DirectoryNotDisabledException =
  typeof DirectoryNotDisabledException.Type;

export const DeleteFacetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteFacetRequest = typeof DeleteFacetRequest.Type;

export const FacetInUseException = AccessDeniedException;

export type FacetInUseException = typeof FacetInUseException.Type;

export const FacetNotFoundException = AccessDeniedException;

export type FacetNotFoundException = typeof FacetNotFoundException.Type;

export const ObjectNotDetachedException = AccessDeniedException;

export type ObjectNotDetachedException = typeof ObjectNotDetachedException.Type;

export const DeleteSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
  }),
);

export type DeleteSchemaRequest = typeof DeleteSchemaRequest.Type;

export const DeleteSchemaResponseContent = CreateSchemaResponseContent;

export type DeleteSchemaResponseContent =
  typeof DeleteSchemaResponseContent.Type;

export const StillContainsLinksException = AccessDeniedException;

export type StillContainsLinksException =
  typeof StillContainsLinksException.Type;

export const DeleteTypedLinkFacetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaArn: Schema_String,
      Name: Schema_String.check(schemaPattern_2),
    }),
);

export type DeleteTypedLinkFacetRequest =
  typeof DeleteTypedLinkFacetRequest.Type;

export const DetachFromIndexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetachedObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type DetachFromIndexResponseContent =
  typeof DetachFromIndexResponseContent.Type;

export const ObjectAlreadyDetachedException = AccessDeniedException;

export type ObjectAlreadyDetachedException =
  typeof ObjectAlreadyDetachedException.Type;

export const DetachObjectResponseContent = DetachFromIndexResponseContent;

export type DetachObjectResponseContent =
  typeof DetachObjectResponseContent.Type;

export const NotNodeException = AccessDeniedException;

export type NotNodeException = typeof NotNodeException.Type;

export const DisableDirectoryRequest = DeleteDirectoryRequest;

export type DisableDirectoryRequest = typeof DisableDirectoryRequest.Type;

export const DisableDirectoryResponseContent = DeleteDirectoryRequest;

export type DisableDirectoryResponseContent =
  typeof DisableDirectoryResponseContent.Type;

export const EnableDirectoryRequest = DeleteDirectoryRequest;

export type EnableDirectoryRequest = typeof EnableDirectoryRequest.Type;

export const EnableDirectoryResponseContent = DeleteDirectoryRequest;

export type EnableDirectoryResponseContent =
  typeof EnableDirectoryResponseContent.Type;

export const GetAppliedSchemaVersionRequest = DeleteSchemaRequest;

export type GetAppliedSchemaVersionRequest =
  typeof GetAppliedSchemaVersionRequest.Type;

export const GetAppliedSchemaVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppliedSchemaArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetAppliedSchemaVersionResponseContent =
  typeof GetAppliedSchemaVersionResponseContent.Type;

export const GetDirectoryRequest = DeleteDirectoryRequest;

export type GetDirectoryRequest = typeof GetDirectoryRequest.Type;

export const GetFacetRequest = DeleteFacetRequest;

export type GetFacetRequest = typeof GetFacetRequest.Type;

export const GetSchemaAsJsonRequest = DeleteSchemaRequest;

export type GetSchemaAsJsonRequest = typeof GetSchemaAsJsonRequest.Type;

export const GetSchemaAsJsonResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_2,
          ),
        ),
      ),
      Document: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetSchemaAsJsonResponseContent =
  typeof GetSchemaAsJsonResponseContent.Type;

export const GetTypedLinkFacetInformationRequest = DeleteTypedLinkFacetRequest;

export type GetTypedLinkFacetInformationRequest =
  typeof GetTypedLinkFacetInformationRequest.Type;

export const GetTypedLinkFacetInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityAttributeOrder: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(230),
              schemaPattern_3,
            ),
          ),
        ),
      ),
    }),
  );

export type GetTypedLinkFacetInformationResponseContent =
  typeof GetTypedLinkFacetInformationResponseContent.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListAppliedSchemaArnsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      SchemaArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
);

export type ListAppliedSchemaArnsRequest =
  typeof ListAppliedSchemaArnsRequest.Type;

export const ListAppliedSchemaArnsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaArns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAppliedSchemaArnsResponseContent =
  typeof ListAppliedSchemaArnsResponseContent.Type;

export const ListDevelopmentSchemaArnsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type ListDevelopmentSchemaArnsRequest =
  typeof ListDevelopmentSchemaArnsRequest.Type;

export const ListDevelopmentSchemaArnsResponseContent =
  ListAppliedSchemaArnsResponseContent;

export type ListDevelopmentSchemaArnsResponseContent =
  typeof ListDevelopmentSchemaArnsResponseContent.Type;

export const ListFacetAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type ListFacetAttributesRequest = typeof ListFacetAttributesRequest.Type;

export const ListFacetNamesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type ListFacetNamesRequest = typeof ListFacetNamesRequest.Type;

export const ListFacetNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FacetNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFacetNamesResponseContent =
  typeof ListFacetNamesResponseContent.Type;

export const ListManagedSchemaArnsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
);

export type ListManagedSchemaArnsRequest =
  typeof ListManagedSchemaArnsRequest.Type;

export const ListManagedSchemaArnsResponseContent =
  ListAppliedSchemaArnsResponseContent;

export type ListManagedSchemaArnsResponseContent =
  typeof ListManagedSchemaArnsResponseContent.Type;

export const CannotListParentOfRootException = AccessDeniedException;

export type CannotListParentOfRootException =
  typeof CannotListParentOfRootException.Type;

export const ListObjectPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachedPolicyIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListObjectPoliciesResponseContent =
  typeof ListObjectPoliciesResponseContent.Type;

export const ListPolicyAttachmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObjectIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPolicyAttachmentsResponseContent =
  typeof ListPolicyAttachmentsResponseContent.Type;

export const ListPublishedSchemaArnsRequest = ListManagedSchemaArnsRequest;

export type ListPublishedSchemaArnsRequest =
  typeof ListPublishedSchemaArnsRequest.Type;

export const ListPublishedSchemaArnsResponseContent =
  ListAppliedSchemaArnsResponseContent;

export type ListPublishedSchemaArnsResponseContent =
  typeof ListPublishedSchemaArnsResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const InvalidTaggingRequestException = AccessDeniedException;

export type InvalidTaggingRequestException =
  typeof InvalidTaggingRequestException.Type;

export const ListTypedLinkFacetAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaArn: Schema_String,
      Name: Schema_String.check(schemaPattern_2),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type ListTypedLinkFacetAttributesRequest =
  typeof ListTypedLinkFacetAttributesRequest.Type;

export const ListTypedLinkFacetNamesRequest = ListFacetNamesRequest;

export type ListTypedLinkFacetNamesRequest =
  typeof ListTypedLinkFacetNamesRequest.Type;

export const ListTypedLinkFacetNamesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FacetNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTypedLinkFacetNamesResponseContent =
  typeof ListTypedLinkFacetNamesResponseContent.Type;

export const PublishSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevelopmentSchemaArn: Schema_String,
    Version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_2,
    ),
    MinorVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type PublishSchemaRequest = typeof PublishSchemaRequest.Type;

export const PublishSchemaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PublishedSchemaArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type PublishSchemaResponseContent =
  typeof PublishSchemaResponseContent.Type;

export const SchemaAlreadyPublishedException = AccessDeniedException;

export type SchemaAlreadyPublishedException =
  typeof SchemaAlreadyPublishedException.Type;

export const PutSchemaFromJsonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    Document: Schema_String,
  }),
);

export type PutSchemaFromJsonRequest = typeof PutSchemaFromJsonRequest.Type;

export const PutSchemaFromJsonResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PutSchemaFromJsonResponseContent =
  typeof PutSchemaFromJsonResponseContent.Type;

export const InvalidSchemaDocException = AccessDeniedException;

export type InvalidSchemaDocException = typeof InvalidSchemaDocException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const InvalidFacetUpdateException = AccessDeniedException;

export type InvalidFacetUpdateException =
  typeof InvalidFacetUpdateException.Type;

export const UpdateObjectAttributesResponseContent = CreateIndexResponseContent;

export type UpdateObjectAttributesResponseContent =
  typeof UpdateObjectAttributesResponseContent.Type;

export const UpdateSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_2,
    ),
  }),
);

export type UpdateSchemaRequest = typeof UpdateSchemaRequest.Type;

export const UpdateSchemaResponseContent = CreateSchemaResponseContent;

export type UpdateSchemaResponseContent =
  typeof UpdateSchemaResponseContent.Type;

export const UpgradeAppliedSchemaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PublishedSchemaArn: Schema_String,
      DirectoryArn: Schema_String,
      DryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type UpgradeAppliedSchemaRequest =
  typeof UpgradeAppliedSchemaRequest.Type;

export const UpgradeAppliedSchemaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpgradedSchemaArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DirectoryArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpgradeAppliedSchemaResponseContent =
  typeof UpgradeAppliedSchemaResponseContent.Type;

export const IncompatibleSchemaException = AccessDeniedException;

export type IncompatibleSchemaException =
  typeof IncompatibleSchemaException.Type;

export const UpgradePublishedSchemaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DevelopmentSchemaArn: Schema_String,
      PublishedSchemaArn: Schema_String,
      MinorVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_2,
      ),
      DryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type UpgradePublishedSchemaRequest =
  typeof UpgradePublishedSchemaRequest.Type;

export const UpgradePublishedSchemaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpgradedSchemaArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type UpgradePublishedSchemaResponseContent =
  typeof UpgradePublishedSchemaResponseContent.Type;

export const SchemaFacet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FacetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SchemaFacet" }),
);

export type SchemaFacet = typeof SchemaFacet.Type;

export const ObjectReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Selector: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ObjectReference" }),
);

export type ObjectReference = typeof ObjectReference.Type;

export const TypedLinkSchemaAndFacetName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaArn: Schema_String,
      TypedLinkName: Schema_String.check(schemaPattern_2),
    }).annotate({ identifier: "TypedLinkSchemaAndFacetName" }),
);

export type TypedLinkSchemaAndFacetName =
  typeof TypedLinkSchemaAndFacetName.Type;

export const ConsistencyLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConsistencyLevel" }),
);

export type ConsistencyLevel = typeof ConsistencyLevel.Type;

export const BatchWriteExceptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchWriteExceptionType" }),
);

export type BatchWriteExceptionType = typeof BatchWriteExceptionType.Type;

export const ObjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ObjectType" }),
);

export type ObjectType = typeof ObjectType.Type;

export const FacetStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FacetStyle" }),
);

export type FacetStyle = typeof FacetStyle.Type;

export const AttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    FacetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(230),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "AttributeKey" }),
);

export type AttributeKey = typeof AttributeKey.Type;

export const DirectoryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DirectoryState" }),
);

export type DirectoryState = typeof DirectoryState.Type;

export const LinkNameToObjectIdentifierMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "LinkNameToObjectIdentifierMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type LinkNameToObjectIdentifierMap =
  typeof LinkNameToObjectIdentifierMap.Type;

export const PathToObjectIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ObjectIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "PathToObjectIdentifiers" }),
);

export type PathToObjectIdentifiers = typeof PathToObjectIdentifiers.Type;

export const ObjectIdentifierToLinkNameMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ObjectIdentifierToLinkNameMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ObjectIdentifierToLinkNameMap =
  typeof ObjectIdentifierToLinkNameMap.Type;

export const ObjectIdentifierAndLinkNameTuple =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LinkName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ObjectIdentifierAndLinkNameTuple" }),
  );

export type ObjectIdentifierAndLinkNameTuple =
  typeof ObjectIdentifierAndLinkNameTuple.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TypedAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StringValue: Schema_String,
      }).annotate({ title: "StringValue" }),
      Schema_Struct({
        BinaryValue: Schema_String,
      }).annotate({ title: "BinaryValue" }),
      Schema_Struct({
        BooleanValue: Schema_Boolean,
      }).annotate({ title: "BooleanValue" }),
      Schema_Struct({
        NumberValue: Schema_String,
      }).annotate({ title: "NumberValue" }),
      Schema_Struct({
        DatetimeValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "DatetimeValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TypedAttributeValue" }),
);

export type TypedAttributeValue = typeof TypedAttributeValue.Type;

export const BatchCreateObjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchCreateObjectResponse" }),
);

export type BatchCreateObjectResponse = typeof BatchCreateObjectResponse.Type;

export const BatchAttachObjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachedObjectIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "BatchAttachObjectResponse" }),
);

export type BatchAttachObjectResponse = typeof BatchAttachObjectResponse.Type;

export const BatchDetachObjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detachedObjectIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "BatchDetachObjectResponse" }),
);

export type BatchDetachObjectResponse = typeof BatchDetachObjectResponse.Type;

export const BatchUpdateObjectAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "BatchUpdateObjectAttributesResponse" }),
  );

export type BatchUpdateObjectAttributesResponse =
  typeof BatchUpdateObjectAttributesResponse.Type;

export const BatchDeleteObjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "BatchDeleteObjectResponse" }),
);

export type BatchDeleteObjectResponse = typeof BatchDeleteObjectResponse.Type;

export const BatchAddFacetToObjectResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "BatchAddFacetToObjectResponse" }),
);

export type BatchAddFacetToObjectResponse =
  typeof BatchAddFacetToObjectResponse.Type;

export const BatchRemoveFacetFromObjectResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "BatchRemoveFacetFromObjectResponse" }),
  );

export type BatchRemoveFacetFromObjectResponse =
  typeof BatchRemoveFacetFromObjectResponse.Type;

export const BatchAttachPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "BatchAttachPolicyResponse" }),
);

export type BatchAttachPolicyResponse = typeof BatchAttachPolicyResponse.Type;

export const BatchDetachPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "BatchDetachPolicyResponse" }),
);

export type BatchDetachPolicyResponse = typeof BatchDetachPolicyResponse.Type;

export const BatchCreateIndexResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchCreateIndexResponse" }),
);

export type BatchCreateIndexResponse = typeof BatchCreateIndexResponse.Type;

export const BatchAttachToIndexResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachedObjectIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "BatchAttachToIndexResponse" }),
);

export type BatchAttachToIndexResponse = typeof BatchAttachToIndexResponse.Type;

export const BatchDetachFromIndexResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetachedObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "BatchDetachFromIndexResponse" }),
);

export type BatchDetachFromIndexResponse =
  typeof BatchDetachFromIndexResponse.Type;

export const BatchDetachTypedLinkResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "BatchDetachTypedLinkResponse" }),
);

export type BatchDetachTypedLinkResponse =
  typeof BatchDetachTypedLinkResponse.Type;

export const BatchUpdateLinkAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "BatchUpdateLinkAttributesResponse" }),
  );

export type BatchUpdateLinkAttributesResponse =
  typeof BatchUpdateLinkAttributesResponse.Type;

export const FacetAttributeReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetFacetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    TargetAttributeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(230),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "FacetAttributeReference" }),
);

export type FacetAttributeReference = typeof FacetAttributeReference.Type;

export const RequiredAttributeBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequiredAttributeBehavior" }),
);

export type RequiredAttributeBehavior = typeof RequiredAttributeBehavior.Type;

export const FacetAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FacetAttributeType" }),
);

export type FacetAttributeType = typeof FacetAttributeType.Type;

export const PolicyAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ObjectIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PolicyType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PolicyAttachment" }),
);

export type PolicyAttachment = typeof PolicyAttachment.Type;

export const UpdateActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateActionType" }),
);

export type UpdateActionType = typeof UpdateActionType.Type;

export const BatchListObjectPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AttachedPolicyIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListObjectPoliciesResponse" }),
);

export type BatchListObjectPoliciesResponse =
  typeof BatchListObjectPoliciesResponse.Type;

export const BatchListPolicyAttachmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObjectIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListPolicyAttachmentsResponse" }),
  );

export type BatchListPolicyAttachmentsResponse =
  typeof BatchListPolicyAttachmentsResponse.Type;

export const BatchReadExceptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchReadExceptionType" }),
);

export type BatchReadExceptionType = typeof BatchReadExceptionType.Type;

export const RangeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RangeMode" }),
);

export type RangeMode = typeof RangeMode.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof RuleType.Type;

export const RuleParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RuleParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuleParameterMap = typeof RuleParameterMap.Type;

export const GetObjectInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaFacets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SchemaFacet)),
      ),
      ObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetObjectInformationResponseContent =
  typeof GetObjectInformationResponseContent.Type;

export const BatchGetObjectInformationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaFacets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SchemaFacet)),
      ),
      ObjectIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "BatchGetObjectInformationResponse" }),
  );

export type BatchGetObjectInformationResponse =
  typeof BatchGetObjectInformationResponse.Type;

export const AttachObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    ParentReference: ObjectReference,
    ChildReference: ObjectReference,
    LinkName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type AttachObjectRequest = typeof AttachObjectRequest.Type;

export const AttachPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    PolicyReference: ObjectReference,
    ObjectReference: ObjectReference,
  }),
);

export type AttachPolicyRequest = typeof AttachPolicyRequest.Type;

export const AttachToIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    IndexReference: ObjectReference,
    TargetReference: ObjectReference,
  }),
);

export type AttachToIndexRequest = typeof AttachToIndexRequest.Type;

export const DeleteObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    ObjectReference: ObjectReference,
  }),
);

export type DeleteObjectRequest = typeof DeleteObjectRequest.Type;

export const DetachFromIndexRequest = AttachToIndexRequest;

export type DetachFromIndexRequest = typeof DetachFromIndexRequest.Type;

export const DetachObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    ParentReference: ObjectReference,
    LinkName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DetachObjectRequest = typeof DetachObjectRequest.Type;

export const DetachPolicyRequest = AttachPolicyRequest;

export type DetachPolicyRequest = typeof DetachPolicyRequest.Type;

export const ListObjectParentPathsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      ObjectReference: ObjectReference,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
);

export type ListObjectParentPathsRequest =
  typeof ListObjectParentPathsRequest.Type;

export const LookupPolicyRequest = ListObjectParentPathsRequest;

export type LookupPolicyRequest = typeof LookupPolicyRequest.Type;

export const RemoveFacetFromObjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      SchemaFacet: SchemaFacet,
      ObjectReference: ObjectReference,
    }),
);

export type RemoveFacetFromObjectRequest =
  typeof RemoveFacetFromObjectRequest.Type;

export const BatchListObjectAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    FacetFilter: Schema_optionalKey(optionalRestJsonMember(SchemaFacet)),
  }).annotate({ identifier: "BatchListObjectAttributes" }),
);

export type BatchListObjectAttributes = typeof BatchListObjectAttributes.Type;

export const BatchListObjectChildren = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListObjectChildren" }),
);

export type BatchListObjectChildren = typeof BatchListObjectChildren.Type;

export const BatchListAttachedIndices = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListAttachedIndices" }),
);

export type BatchListAttachedIndices = typeof BatchListAttachedIndices.Type;

export const BatchListObjectParentPaths = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListObjectParentPaths" }),
);

export type BatchListObjectParentPaths = typeof BatchListObjectParentPaths.Type;

export const BatchGetObjectInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
  }).annotate({ identifier: "BatchGetObjectInformation" }),
);

export type BatchGetObjectInformation = typeof BatchGetObjectInformation.Type;

export const BatchGetObjectAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    SchemaFacet: SchemaFacet,
    AttributeNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(230),
        schemaPattern_3,
      ),
    ),
  }).annotate({ identifier: "BatchGetObjectAttributes" }),
);

export type BatchGetObjectAttributes = typeof BatchGetObjectAttributes.Type;

export const BatchListObjectParents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListObjectParents" }),
);

export type BatchListObjectParents = typeof BatchListObjectParents.Type;

export const BatchListObjectPolicies = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListObjectPolicies" }),
);

export type BatchListObjectPolicies = typeof BatchListObjectPolicies.Type;

export const BatchListPolicyAttachments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListPolicyAttachments" }),
);

export type BatchListPolicyAttachments = typeof BatchListPolicyAttachments.Type;

export const BatchLookupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchLookupPolicy" }),
);

export type BatchLookupPolicy = typeof BatchLookupPolicy.Type;

export const BatchAttachObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParentReference: ObjectReference,
    ChildReference: ObjectReference,
    LinkName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }).annotate({ identifier: "BatchAttachObject" }),
);

export type BatchAttachObject = typeof BatchAttachObject.Type;

export const BatchDetachObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParentReference: ObjectReference,
    LinkName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    BatchReferenceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "BatchDetachObject" }),
);

export type BatchDetachObject = typeof BatchDetachObject.Type;

export const BatchDeleteObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectReference: ObjectReference,
  }).annotate({ identifier: "BatchDeleteObject" }),
);

export type BatchDeleteObject = typeof BatchDeleteObject.Type;

export const BatchRemoveFacetFromObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaFacet: SchemaFacet,
    ObjectReference: ObjectReference,
  }).annotate({ identifier: "BatchRemoveFacetFromObject" }),
);

export type BatchRemoveFacetFromObject = typeof BatchRemoveFacetFromObject.Type;

export const BatchAttachPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyReference: ObjectReference,
    ObjectReference: ObjectReference,
  }).annotate({ identifier: "BatchAttachPolicy" }),
);

export type BatchAttachPolicy = typeof BatchAttachPolicy.Type;

export const BatchDetachPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyReference: ObjectReference,
    ObjectReference: ObjectReference,
  }).annotate({ identifier: "BatchDetachPolicy" }),
);

export type BatchDetachPolicy = typeof BatchDetachPolicy.Type;

export const BatchAttachToIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexReference: ObjectReference,
    TargetReference: ObjectReference,
  }).annotate({ identifier: "BatchAttachToIndex" }),
);

export type BatchAttachToIndex = typeof BatchAttachToIndex.Type;

export const BatchDetachFromIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexReference: ObjectReference,
    TargetReference: ObjectReference,
  }).annotate({ identifier: "BatchDetachFromIndex" }),
);

export type BatchDetachFromIndex = typeof BatchDetachFromIndex.Type;

export const GetObjectAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    ObjectReference: ObjectReference,
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
    SchemaFacet: SchemaFacet,
    AttributeNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(230),
        schemaPattern_3,
      ),
    ),
  }),
);

export type GetObjectAttributesRequest = typeof GetObjectAttributesRequest.Type;

export const GetObjectInformationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      ObjectReference: ObjectReference,
      ConsistencyLevel: Schema_optionalKey(
        optionalRestJsonMember(ConsistencyLevel),
      ),
    }),
);

export type GetObjectInformationRequest =
  typeof GetObjectInformationRequest.Type;

export const ListAttachedIndicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    TargetReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
  }),
);

export type ListAttachedIndicesRequest = typeof ListAttachedIndicesRequest.Type;

export const ListObjectAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      ObjectReference: ObjectReference,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      ConsistencyLevel: Schema_optionalKey(
        optionalRestJsonMember(ConsistencyLevel),
      ),
      FacetFilter: Schema_optionalKey(optionalRestJsonMember(SchemaFacet)),
    }),
);

export type ListObjectAttributesRequest =
  typeof ListObjectAttributesRequest.Type;

export const ListObjectChildrenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
  }),
);

export type ListObjectChildrenRequest = typeof ListObjectChildrenRequest.Type;

export const ListObjectParentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    ObjectReference: ObjectReference,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
    IncludeAllLinksToEachParent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListObjectParentsRequest = typeof ListObjectParentsRequest.Type;

export const ListObjectPoliciesRequest = ListObjectChildrenRequest;

export type ListObjectPoliciesRequest = typeof ListObjectPoliciesRequest.Type;

export const ListPolicyAttachmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      PolicyReference: ObjectReference,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      ConsistencyLevel: Schema_optionalKey(
        optionalRestJsonMember(ConsistencyLevel),
      ),
    }),
);

export type ListPolicyAttachmentsRequest =
  typeof ListPolicyAttachmentsRequest.Type;

export const BatchWriteException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Index: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(BatchWriteExceptionType)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BatchWriteException = typeof BatchWriteException.Type;

export const Facet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ObjectType: Schema_optionalKey(optionalRestJsonMember(ObjectType)),
    FacetStyle: Schema_optionalKey(optionalRestJsonMember(FacetStyle)),
  }).annotate({ identifier: "Facet" }),
);

export type Facet = typeof Facet.Type;

export const CreateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    OrderedIndexedAttributeList: Schema_Array(AttributeKey),
    IsUnique: Schema_Boolean.annotate({ default: false }),
    ParentReference: Schema_optionalKey(
      optionalRestJsonMember(ObjectReference),
    ),
    LinkName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateIndexRequest = typeof CreateIndexRequest.Type;

export const BatchCreateIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrderedIndexedAttributeList: Schema_Array(AttributeKey),
    IsUnique: Schema_Boolean.annotate({ default: false }),
    ParentReference: Schema_optionalKey(
      optionalRestJsonMember(ObjectReference),
    ),
    LinkName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    BatchReferenceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "BatchCreateIndex" }),
);

export type BatchCreateIndex = typeof BatchCreateIndex.Type;

export const ListDirectoriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(DirectoryState)),
  }),
);

export type ListDirectoriesRequest = typeof ListDirectoriesRequest.Type;

export const Directory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    DirectoryArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    State: Schema_optionalKey(optionalRestJsonMember(DirectoryState)),
    CreationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Directory" }),
);

export type Directory = typeof Directory.Type;

export const ListObjectChildrenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Children: Schema_optionalKey(
        optionalRestJsonMember(LinkNameToObjectIdentifierMap),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListObjectChildrenResponseContent =
  typeof ListObjectChildrenResponseContent.Type;

export const BatchListObjectChildrenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Children: Schema_optionalKey(
        optionalRestJsonMember(LinkNameToObjectIdentifierMap),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListObjectChildrenResponse" }),
);

export type BatchListObjectChildrenResponse =
  typeof BatchListObjectChildrenResponse.Type;

export const ListObjectParentPathsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PathToObjectIdentifiersList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PathToObjectIdentifiers)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListObjectParentPathsResponseContent =
  typeof ListObjectParentPathsResponseContent.Type;

export const BatchListObjectParentPathsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PathToObjectIdentifiersList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PathToObjectIdentifiers)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListObjectParentPathsResponse" }),
  );

export type BatchListObjectParentPathsResponse =
  typeof BatchListObjectParentPathsResponse.Type;

export const ListObjectParentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Parents: Schema_optionalKey(
        optionalRestJsonMember(ObjectIdentifierToLinkNameMap),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ParentLinks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ObjectIdentifierAndLinkNameTuple)),
      ),
    }),
  );

export type ListObjectParentsResponseContent =
  typeof ListObjectParentsResponseContent.Type;

export const BatchListObjectParentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParentLinks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ObjectIdentifierAndLinkNameTuple)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListObjectParentsResponse" }),
);

export type BatchListObjectParentsResponse =
  typeof BatchListObjectParentsResponse.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AttributeKeyAndValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: AttributeKey,
    Value: TypedAttributeValue,
  }).annotate({ identifier: "AttributeKeyAndValue" }),
);

export type AttributeKeyAndValue = typeof AttributeKeyAndValue.Type;

export const AttributeNameAndValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(230),
      schemaPattern_3,
    ),
    Value: TypedAttributeValue,
  }).annotate({ identifier: "AttributeNameAndValue" }),
);

export type AttributeNameAndValue = typeof AttributeNameAndValue.Type;

export const PolicyToPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Policies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PolicyAttachment)),
    ),
  }).annotate({ identifier: "PolicyToPath" }),
);

export type PolicyToPath = typeof PolicyToPath.Type;

export const LinkAttributeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeActionType: Schema_optionalKey(
      optionalRestJsonMember(UpdateActionType),
    ),
    AttributeUpdateValue: Schema_optionalKey(
      optionalRestJsonMember(TypedAttributeValue),
    ),
  }).annotate({ identifier: "LinkAttributeAction" }),
);

export type LinkAttributeAction = typeof LinkAttributeAction.Type;

export const ObjectAttributeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectAttributeActionType: Schema_optionalKey(
      optionalRestJsonMember(UpdateActionType),
    ),
    ObjectAttributeUpdateValue: Schema_optionalKey(
      optionalRestJsonMember(TypedAttributeValue),
    ),
  }).annotate({ identifier: "ObjectAttributeAction" }),
);

export type ObjectAttributeAction = typeof ObjectAttributeAction.Type;

export const BatchReadException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(BatchReadExceptionType)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchReadException" }),
);

export type BatchReadException = typeof BatchReadException.Type;

export const TypedAttributeValueRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartMode: RangeMode,
    StartValue: Schema_optionalKey(optionalRestJsonMember(TypedAttributeValue)),
    EndMode: RangeMode,
    EndValue: Schema_optionalKey(optionalRestJsonMember(TypedAttributeValue)),
  }).annotate({ identifier: "TypedAttributeValueRange" }),
);

export type TypedAttributeValueRange = typeof TypedAttributeValueRange.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(RuleType)),
    Parameters: Schema_optionalKey(optionalRestJsonMember(RuleParameterMap)),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const GetFacetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Facet: Schema_optionalKey(optionalRestJsonMember(Facet)),
  }),
);

export type GetFacetResponseContent = typeof GetFacetResponseContent.Type;

export const GetDirectoryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Directory: Directory,
    }),
);

export type GetDirectoryResponseContent =
  typeof GetDirectoryResponseContent.Type;

export const ListDirectoriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Directories: Schema_Array(Directory),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDirectoriesResponseContent =
  typeof ListDirectoriesResponseContent.Type;

export const AddFacetToObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    SchemaFacet: SchemaFacet,
    ObjectAttributeList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
    ),
    ObjectReference: ObjectReference,
  }),
);

export type AddFacetToObjectRequest = typeof AddFacetToObjectRequest.Type;

export const CreateObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    SchemaFacets: Schema_Array(SchemaFacet),
    ObjectAttributeList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
    ),
    ParentReference: Schema_optionalKey(
      optionalRestJsonMember(ObjectReference),
    ),
    LinkName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateObjectRequest = typeof CreateObjectRequest.Type;

export const GetLinkAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
      ),
    }),
  );

export type GetLinkAttributesResponseContent =
  typeof GetLinkAttributesResponseContent.Type;

export const GetObjectAttributesResponseContent =
  GetLinkAttributesResponseContent;

export type GetObjectAttributesResponseContent =
  typeof GetObjectAttributesResponseContent.Type;

export const ListObjectAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListObjectAttributesResponseContent =
  typeof ListObjectAttributesResponseContent.Type;

export const IndexAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexedAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
    ),
    ObjectIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IndexAttachment" }),
);

export type IndexAttachment = typeof IndexAttachment.Type;

export const BatchCreateObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaFacet: Schema_Array(SchemaFacet),
    ObjectAttributeList: Schema_Array(AttributeKeyAndValue),
    ParentReference: Schema_optionalKey(
      optionalRestJsonMember(ObjectReference),
    ),
    LinkName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    BatchReferenceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "BatchCreateObject" }),
);

export type BatchCreateObject = typeof BatchCreateObject.Type;

export const BatchAddFacetToObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaFacet: SchemaFacet,
    ObjectAttributeList: Schema_Array(AttributeKeyAndValue),
    ObjectReference: ObjectReference,
  }).annotate({ identifier: "BatchAddFacetToObject" }),
);

export type BatchAddFacetToObject = typeof BatchAddFacetToObject.Type;

export const BatchListObjectAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListObjectAttributesResponse" }),
  );

export type BatchListObjectAttributesResponse =
  typeof BatchListObjectAttributesResponse.Type;

export const BatchGetObjectAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
      ),
    }).annotate({ identifier: "BatchGetObjectAttributesResponse" }),
  );

export type BatchGetObjectAttributesResponse =
  typeof BatchGetObjectAttributesResponse.Type;

export const BatchGetLinkAttributesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeKeyAndValue)),
      ),
    }).annotate({ identifier: "BatchGetLinkAttributesResponse" }),
);

export type BatchGetLinkAttributesResponse =
  typeof BatchGetLinkAttributesResponse.Type;

export const AttachTypedLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    SourceObjectReference: ObjectReference,
    TargetObjectReference: ObjectReference,
    TypedLinkFacet: TypedLinkSchemaAndFacetName,
    Attributes: Schema_Array(AttributeNameAndValue),
  }),
);

export type AttachTypedLinkRequest = typeof AttachTypedLinkRequest.Type;

export const TypedLinkSpecifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TypedLinkFacet: TypedLinkSchemaAndFacetName,
    SourceObjectReference: ObjectReference,
    TargetObjectReference: ObjectReference,
    IdentityAttributeValues: Schema_Array(AttributeNameAndValue),
  }).annotate({ identifier: "TypedLinkSpecifier" }),
);

export type TypedLinkSpecifier = typeof TypedLinkSpecifier.Type;

export const BatchAttachTypedLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceObjectReference: ObjectReference,
    TargetObjectReference: ObjectReference,
    TypedLinkFacet: TypedLinkSchemaAndFacetName,
    Attributes: Schema_Array(AttributeNameAndValue),
  }).annotate({ identifier: "BatchAttachTypedLink" }),
);

export type BatchAttachTypedLink = typeof BatchAttachTypedLink.Type;

export const LookupPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyToPathList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PolicyToPath)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type LookupPolicyResponseContent =
  typeof LookupPolicyResponseContent.Type;

export const BatchLookupPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyToPathList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PolicyToPath)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchLookupPolicyResponse" }),
);

export type BatchLookupPolicyResponse = typeof BatchLookupPolicyResponse.Type;

export const LinkAttributeUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeKey: Schema_optionalKey(optionalRestJsonMember(AttributeKey)),
    AttributeAction: Schema_optionalKey(
      optionalRestJsonMember(LinkAttributeAction),
    ),
  }).annotate({ identifier: "LinkAttributeUpdate" }),
);

export type LinkAttributeUpdate = typeof LinkAttributeUpdate.Type;

export const ObjectAttributeUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectAttributeKey: Schema_optionalKey(
      optionalRestJsonMember(AttributeKey),
    ),
    ObjectAttributeAction: Schema_optionalKey(
      optionalRestJsonMember(ObjectAttributeAction),
    ),
  }).annotate({ identifier: "ObjectAttributeUpdate" }),
);

export type ObjectAttributeUpdate = typeof ObjectAttributeUpdate.Type;

export const TypedLinkAttributeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(230),
          schemaPattern_3,
        ),
      ),
    ),
    Range: TypedAttributeValueRange,
  }).annotate({ identifier: "TypedLinkAttributeRange" }),
);

export type TypedLinkAttributeRange = typeof TypedLinkAttributeRange.Type;

export const ObjectAttributeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeKey: Schema_optionalKey(optionalRestJsonMember(AttributeKey)),
    Range: Schema_optionalKey(optionalRestJsonMember(TypedAttributeValueRange)),
  }).annotate({ identifier: "ObjectAttributeRange" }),
);

export type ObjectAttributeRange = typeof ObjectAttributeRange.Type;

export const RuleMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Rule).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "RuleMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuleMap = typeof RuleMap.Type;

export const ListAttachedIndicesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexAttachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IndexAttachment)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAttachedIndicesResponseContent =
  typeof ListAttachedIndicesResponseContent.Type;

export const ListIndexResponseContent = ListAttachedIndicesResponseContent;

export type ListIndexResponseContent = typeof ListIndexResponseContent.Type;

export const BatchListAttachedIndicesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexAttachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IndexAttachment)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListAttachedIndicesResponse" }),
  );

export type BatchListAttachedIndicesResponse =
  typeof BatchListAttachedIndicesResponse.Type;

export const BatchListIndexResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexAttachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IndexAttachment)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchListIndexResponse" }),
);

export type BatchListIndexResponse = typeof BatchListIndexResponse.Type;

export const AttachTypedLinkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TypedLinkSpecifier: Schema_optionalKey(
        optionalRestJsonMember(TypedLinkSpecifier),
      ),
    }),
);

export type AttachTypedLinkResponseContent =
  typeof AttachTypedLinkResponseContent.Type;

export const DetachTypedLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    TypedLinkSpecifier: TypedLinkSpecifier,
  }),
);

export type DetachTypedLinkRequest = typeof DetachTypedLinkRequest.Type;

export const GetLinkAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    TypedLinkSpecifier: TypedLinkSpecifier,
    AttributeNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(230),
        schemaPattern_3,
      ),
    ),
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
  }),
);

export type GetLinkAttributesRequest = typeof GetLinkAttributesRequest.Type;

export const ListIncomingTypedLinksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LinkSpecifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkSpecifier)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIncomingTypedLinksResponseContent =
  typeof ListIncomingTypedLinksResponseContent.Type;

export const ListOutgoingTypedLinksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TypedLinkSpecifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkSpecifier)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOutgoingTypedLinksResponseContent =
  typeof ListOutgoingTypedLinksResponseContent.Type;

export const BatchGetLinkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TypedLinkSpecifier: TypedLinkSpecifier,
    AttributeNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(230),
        schemaPattern_3,
      ),
    ),
  }).annotate({ identifier: "BatchGetLinkAttributes" }),
);

export type BatchGetLinkAttributes = typeof BatchGetLinkAttributes.Type;

export const BatchDetachTypedLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TypedLinkSpecifier: TypedLinkSpecifier,
  }).annotate({ identifier: "BatchDetachTypedLink" }),
);

export type BatchDetachTypedLink = typeof BatchDetachTypedLink.Type;

export const BatchAttachTypedLinkResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TypedLinkSpecifier: Schema_optionalKey(
        optionalRestJsonMember(TypedLinkSpecifier),
      ),
    }).annotate({ identifier: "BatchAttachTypedLinkResponse" }),
);

export type BatchAttachTypedLinkResponse =
  typeof BatchAttachTypedLinkResponse.Type;

export const BatchListOutgoingTypedLinksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TypedLinkSpecifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkSpecifier)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListOutgoingTypedLinksResponse" }),
  );

export type BatchListOutgoingTypedLinksResponse =
  typeof BatchListOutgoingTypedLinksResponse.Type;

export const BatchListIncomingTypedLinksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LinkSpecifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkSpecifier)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchListIncomingTypedLinksResponse" }),
  );

export type BatchListIncomingTypedLinksResponse =
  typeof BatchListIncomingTypedLinksResponse.Type;

export const UpdateLinkAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      TypedLinkSpecifier: TypedLinkSpecifier,
      AttributeUpdates: Schema_Array(LinkAttributeUpdate),
    }),
);

export type UpdateLinkAttributesRequest =
  typeof UpdateLinkAttributesRequest.Type;

export const BatchUpdateLinkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TypedLinkSpecifier: TypedLinkSpecifier,
    AttributeUpdates: Schema_Array(LinkAttributeUpdate),
  }).annotate({ identifier: "BatchUpdateLinkAttributes" }),
);

export type BatchUpdateLinkAttributes = typeof BatchUpdateLinkAttributes.Type;

export const UpdateObjectAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      ObjectReference: ObjectReference,
      AttributeUpdates: Schema_Array(ObjectAttributeUpdate),
    }),
);

export type UpdateObjectAttributesRequest =
  typeof UpdateObjectAttributesRequest.Type;

export const BatchUpdateObjectAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ObjectReference: ObjectReference,
      AttributeUpdates: Schema_Array(ObjectAttributeUpdate),
    }).annotate({ identifier: "BatchUpdateObjectAttributes" }),
);

export type BatchUpdateObjectAttributes =
  typeof BatchUpdateObjectAttributes.Type;

export const ListIncomingTypedLinksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryArn: Schema_String,
      ObjectReference: ObjectReference,
      FilterAttributeRanges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkAttributeRange)),
      ),
      FilterTypedLink: Schema_optionalKey(
        optionalRestJsonMember(TypedLinkSchemaAndFacetName),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      ConsistencyLevel: Schema_optionalKey(
        optionalRestJsonMember(ConsistencyLevel),
      ),
    }),
);

export type ListIncomingTypedLinksRequest =
  typeof ListIncomingTypedLinksRequest.Type;

export const ListOutgoingTypedLinksRequest = ListIncomingTypedLinksRequest;

export type ListOutgoingTypedLinksRequest =
  typeof ListOutgoingTypedLinksRequest.Type;

export const BatchListOutgoingTypedLinks = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ObjectReference: ObjectReference,
      FilterAttributeRanges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkAttributeRange)),
      ),
      FilterTypedLink: Schema_optionalKey(
        optionalRestJsonMember(TypedLinkSchemaAndFacetName),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "BatchListOutgoingTypedLinks" }),
);

export type BatchListOutgoingTypedLinks =
  typeof BatchListOutgoingTypedLinks.Type;

export const BatchListIncomingTypedLinks = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ObjectReference: ObjectReference,
      FilterAttributeRanges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkAttributeRange)),
      ),
      FilterTypedLink: Schema_optionalKey(
        optionalRestJsonMember(TypedLinkSchemaAndFacetName),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "BatchListIncomingTypedLinks" }),
);

export type BatchListIncomingTypedLinks =
  typeof BatchListIncomingTypedLinks.Type;

export const ListIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    RangesOnIndexedValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ObjectAttributeRange)),
    ),
    IndexReference: ObjectReference,
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
  }),
);

export type ListIndexRequest = typeof ListIndexRequest.Type;

export const BatchListIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RangesOnIndexedValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ObjectAttributeRange)),
    ),
    IndexReference: ObjectReference,
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchListIndex" }),
);

export type BatchListIndex = typeof BatchListIndex.Type;

export const TypedLinkAttributeDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(230),
        schemaPattern_3,
      ),
      Type: FacetAttributeType,
      DefaultValue: Schema_optionalKey(
        optionalRestJsonMember(TypedAttributeValue),
      ),
      IsImmutable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Rules: Schema_optionalKey(optionalRestJsonMember(RuleMap)),
      RequiredBehavior: RequiredAttributeBehavior,
    }).annotate({ identifier: "TypedLinkAttributeDefinition" }),
);

export type TypedLinkAttributeDefinition =
  typeof TypedLinkAttributeDefinition.Type;

export const FacetAttributeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: FacetAttributeType,
    DefaultValue: Schema_optionalKey(
      optionalRestJsonMember(TypedAttributeValue),
    ),
    IsImmutable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Rules: Schema_optionalKey(optionalRestJsonMember(RuleMap)),
  }).annotate({ identifier: "FacetAttributeDefinition" }),
);

export type FacetAttributeDefinition = typeof FacetAttributeDefinition.Type;

export const BatchWriteOperationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreateObject: Schema_optionalKey(
        optionalRestJsonMember(BatchCreateObjectResponse),
      ),
      AttachObject: Schema_optionalKey(
        optionalRestJsonMember(BatchAttachObjectResponse),
      ),
      DetachObject: Schema_optionalKey(
        optionalRestJsonMember(BatchDetachObjectResponse),
      ),
      UpdateObjectAttributes: Schema_optionalKey(
        optionalRestJsonMember(BatchUpdateObjectAttributesResponse),
      ),
      DeleteObject: Schema_optionalKey(
        optionalRestJsonMember(BatchDeleteObjectResponse),
      ),
      AddFacetToObject: Schema_optionalKey(
        optionalRestJsonMember(BatchAddFacetToObjectResponse),
      ),
      RemoveFacetFromObject: Schema_optionalKey(
        optionalRestJsonMember(BatchRemoveFacetFromObjectResponse),
      ),
      AttachPolicy: Schema_optionalKey(
        optionalRestJsonMember(BatchAttachPolicyResponse),
      ),
      DetachPolicy: Schema_optionalKey(
        optionalRestJsonMember(BatchDetachPolicyResponse),
      ),
      CreateIndex: Schema_optionalKey(
        optionalRestJsonMember(BatchCreateIndexResponse),
      ),
      AttachToIndex: Schema_optionalKey(
        optionalRestJsonMember(BatchAttachToIndexResponse),
      ),
      DetachFromIndex: Schema_optionalKey(
        optionalRestJsonMember(BatchDetachFromIndexResponse),
      ),
      AttachTypedLink: Schema_optionalKey(
        optionalRestJsonMember(BatchAttachTypedLinkResponse),
      ),
      DetachTypedLink: Schema_optionalKey(
        optionalRestJsonMember(BatchDetachTypedLinkResponse),
      ),
      UpdateLinkAttributes: Schema_optionalKey(
        optionalRestJsonMember(BatchUpdateLinkAttributesResponse),
      ),
    }).annotate({ identifier: "BatchWriteOperationResponse" }),
);

export type BatchWriteOperationResponse =
  typeof BatchWriteOperationResponse.Type;

export const BatchReadSuccessfulResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ListObjectAttributes: Schema_optionalKey(
        optionalRestJsonMember(BatchListObjectAttributesResponse),
      ),
      ListObjectChildren: Schema_optionalKey(
        optionalRestJsonMember(BatchListObjectChildrenResponse),
      ),
      GetObjectInformation: Schema_optionalKey(
        optionalRestJsonMember(BatchGetObjectInformationResponse),
      ),
      GetObjectAttributes: Schema_optionalKey(
        optionalRestJsonMember(BatchGetObjectAttributesResponse),
      ),
      ListAttachedIndices: Schema_optionalKey(
        optionalRestJsonMember(BatchListAttachedIndicesResponse),
      ),
      ListObjectParentPaths: Schema_optionalKey(
        optionalRestJsonMember(BatchListObjectParentPathsResponse),
      ),
      ListObjectPolicies: Schema_optionalKey(
        optionalRestJsonMember(BatchListObjectPoliciesResponse),
      ),
      ListPolicyAttachments: Schema_optionalKey(
        optionalRestJsonMember(BatchListPolicyAttachmentsResponse),
      ),
      LookupPolicy: Schema_optionalKey(
        optionalRestJsonMember(BatchLookupPolicyResponse),
      ),
      ListIndex: Schema_optionalKey(
        optionalRestJsonMember(BatchListIndexResponse),
      ),
      ListOutgoingTypedLinks: Schema_optionalKey(
        optionalRestJsonMember(BatchListOutgoingTypedLinksResponse),
      ),
      ListIncomingTypedLinks: Schema_optionalKey(
        optionalRestJsonMember(BatchListIncomingTypedLinksResponse),
      ),
      GetLinkAttributes: Schema_optionalKey(
        optionalRestJsonMember(BatchGetLinkAttributesResponse),
      ),
      ListObjectParents: Schema_optionalKey(
        optionalRestJsonMember(BatchListObjectParentsResponse),
      ),
    }).annotate({ identifier: "BatchReadSuccessfulResponse" }),
);

export type BatchReadSuccessfulResponse =
  typeof BatchReadSuccessfulResponse.Type;

export const BatchWriteOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateObject: Schema_optionalKey(optionalRestJsonMember(BatchCreateObject)),
    AttachObject: Schema_optionalKey(optionalRestJsonMember(BatchAttachObject)),
    DetachObject: Schema_optionalKey(optionalRestJsonMember(BatchDetachObject)),
    UpdateObjectAttributes: Schema_optionalKey(
      optionalRestJsonMember(BatchUpdateObjectAttributes),
    ),
    DeleteObject: Schema_optionalKey(optionalRestJsonMember(BatchDeleteObject)),
    AddFacetToObject: Schema_optionalKey(
      optionalRestJsonMember(BatchAddFacetToObject),
    ),
    RemoveFacetFromObject: Schema_optionalKey(
      optionalRestJsonMember(BatchRemoveFacetFromObject),
    ),
    AttachPolicy: Schema_optionalKey(optionalRestJsonMember(BatchAttachPolicy)),
    DetachPolicy: Schema_optionalKey(optionalRestJsonMember(BatchDetachPolicy)),
    CreateIndex: Schema_optionalKey(optionalRestJsonMember(BatchCreateIndex)),
    AttachToIndex: Schema_optionalKey(
      optionalRestJsonMember(BatchAttachToIndex),
    ),
    DetachFromIndex: Schema_optionalKey(
      optionalRestJsonMember(BatchDetachFromIndex),
    ),
    AttachTypedLink: Schema_optionalKey(
      optionalRestJsonMember(BatchAttachTypedLink),
    ),
    DetachTypedLink: Schema_optionalKey(
      optionalRestJsonMember(BatchDetachTypedLink),
    ),
    UpdateLinkAttributes: Schema_optionalKey(
      optionalRestJsonMember(BatchUpdateLinkAttributes),
    ),
  }).annotate({ identifier: "BatchWriteOperation" }),
);

export type BatchWriteOperation = typeof BatchWriteOperation.Type;

export const BatchReadOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListObjectAttributes: Schema_optionalKey(
      optionalRestJsonMember(BatchListObjectAttributes),
    ),
    ListObjectChildren: Schema_optionalKey(
      optionalRestJsonMember(BatchListObjectChildren),
    ),
    ListAttachedIndices: Schema_optionalKey(
      optionalRestJsonMember(BatchListAttachedIndices),
    ),
    ListObjectParentPaths: Schema_optionalKey(
      optionalRestJsonMember(BatchListObjectParentPaths),
    ),
    GetObjectInformation: Schema_optionalKey(
      optionalRestJsonMember(BatchGetObjectInformation),
    ),
    GetObjectAttributes: Schema_optionalKey(
      optionalRestJsonMember(BatchGetObjectAttributes),
    ),
    ListObjectParents: Schema_optionalKey(
      optionalRestJsonMember(BatchListObjectParents),
    ),
    ListObjectPolicies: Schema_optionalKey(
      optionalRestJsonMember(BatchListObjectPolicies),
    ),
    ListPolicyAttachments: Schema_optionalKey(
      optionalRestJsonMember(BatchListPolicyAttachments),
    ),
    LookupPolicy: Schema_optionalKey(optionalRestJsonMember(BatchLookupPolicy)),
    ListIndex: Schema_optionalKey(optionalRestJsonMember(BatchListIndex)),
    ListOutgoingTypedLinks: Schema_optionalKey(
      optionalRestJsonMember(BatchListOutgoingTypedLinks),
    ),
    ListIncomingTypedLinks: Schema_optionalKey(
      optionalRestJsonMember(BatchListIncomingTypedLinks),
    ),
    GetLinkAttributes: Schema_optionalKey(
      optionalRestJsonMember(BatchGetLinkAttributes),
    ),
  }).annotate({ identifier: "BatchReadOperation" }),
);

export type BatchReadOperation = typeof BatchReadOperation.Type;

export const ListTypedLinkFacetAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TypedLinkAttributeDefinition)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTypedLinkFacetAttributesResponseContent =
  typeof ListTypedLinkFacetAttributesResponseContent.Type;

export const TypedLinkFacet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_2),
    Attributes: Schema_Array(TypedLinkAttributeDefinition),
    IdentityAttributeOrder: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(230),
        schemaPattern_3,
      ),
    ),
  }).annotate({ identifier: "TypedLinkFacet" }),
);

export type TypedLinkFacet = typeof TypedLinkFacet.Type;

export const TypedLinkFacetAttributeUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attribute: TypedLinkAttributeDefinition,
      Action: UpdateActionType,
    }).annotate({ identifier: "TypedLinkFacetAttributeUpdate" }),
);

export type TypedLinkFacetAttributeUpdate =
  typeof TypedLinkFacetAttributeUpdate.Type;

export const FacetAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(230),
      schemaPattern_3,
    ),
    AttributeDefinition: Schema_optionalKey(
      optionalRestJsonMember(FacetAttributeDefinition),
    ),
    AttributeReference: Schema_optionalKey(
      optionalRestJsonMember(FacetAttributeReference),
    ),
    RequiredBehavior: Schema_optionalKey(
      optionalRestJsonMember(RequiredAttributeBehavior),
    ),
  }).annotate({ identifier: "FacetAttribute" }),
);

export type FacetAttribute = typeof FacetAttribute.Type;

export const BatchWriteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Responses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BatchWriteOperationResponse)),
    ),
  }),
);

export type BatchWriteResponseContent = typeof BatchWriteResponseContent.Type;

export const BatchReadOperationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuccessfulResponse: Schema_optionalKey(
      optionalRestJsonMember(BatchReadSuccessfulResponse),
    ),
    ExceptionResponse: Schema_optionalKey(
      optionalRestJsonMember(BatchReadException),
    ),
  }).annotate({ identifier: "BatchReadOperationResponse" }),
);

export type BatchReadOperationResponse = typeof BatchReadOperationResponse.Type;

export const BatchWriteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    Operations: Schema_Array(BatchWriteOperation),
  }),
);

export type BatchWriteRequest = typeof BatchWriteRequest.Type;

export const BatchReadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryArn: Schema_String,
    Operations: Schema_Array(BatchReadOperation),
    ConsistencyLevel: Schema_optionalKey(
      optionalRestJsonMember(ConsistencyLevel),
    ),
  }),
);

export type BatchReadRequest = typeof BatchReadRequest.Type;

export const CreateTypedLinkFacetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaArn: Schema_String,
      Facet: TypedLinkFacet,
    }),
);

export type CreateTypedLinkFacetRequest =
  typeof CreateTypedLinkFacetRequest.Type;

export const UpdateTypedLinkFacetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaArn: Schema_String,
      Name: Schema_String.check(schemaPattern_2),
      AttributeUpdates: Schema_Array(TypedLinkFacetAttributeUpdate),
      IdentityAttributeOrder: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(230),
          schemaPattern_3,
        ),
      ),
    }),
);

export type UpdateTypedLinkFacetRequest =
  typeof UpdateTypedLinkFacetRequest.Type;

export const CreateFacetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Attributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FacetAttribute)),
    ),
    ObjectType: Schema_optionalKey(optionalRestJsonMember(ObjectType)),
    FacetStyle: Schema_optionalKey(optionalRestJsonMember(FacetStyle)),
  }),
);

export type CreateFacetRequest = typeof CreateFacetRequest.Type;

export const ListFacetAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FacetAttribute)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFacetAttributesResponseContent =
  typeof ListFacetAttributesResponseContent.Type;

export const FacetAttributeUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: Schema_optionalKey(optionalRestJsonMember(FacetAttribute)),
    Action: Schema_optionalKey(optionalRestJsonMember(UpdateActionType)),
  }).annotate({ identifier: "FacetAttributeUpdate" }),
);

export type FacetAttributeUpdate = typeof FacetAttributeUpdate.Type;

export const BatchReadResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Responses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BatchReadOperationResponse)),
    ),
  }),
);

export type BatchReadResponseContent = typeof BatchReadResponseContent.Type;

export const UpdateFacetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    AttributeUpdates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FacetAttributeUpdate)),
    ),
    ObjectType: Schema_optionalKey(optionalRestJsonMember(ObjectType)),
  }),
);

export type UpdateFacetRequest = typeof UpdateFacetRequest.Type;
