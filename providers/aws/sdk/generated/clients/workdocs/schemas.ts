// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+-.@]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[&\\w+-.@]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0020-\\u202D\\u202F-\\uFFFF]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9._+-/=][a-zA-Z0-9 ._+-/=]*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\w\\-+.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]+)?$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w,]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0000-\\u00FF]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\uFFFF]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[&\\w+-.@, ]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\d]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

export const AbortDocumentVersionUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      DocumentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      VersionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    }),
  );

export type AbortDocumentVersionUploadRequest =
  typeof AbortDocumentVersionUploadRequest.Type;

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const EntityNotExistsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EntityIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }),
);

export type EntityNotExistsException = typeof EntityNotExistsException.Type;

export const FailedDependencyException = ConcurrentModificationException;

export type FailedDependencyException = typeof FailedDependencyException.Type;

export const ProhibitedStateException = ConcurrentModificationException;

export type ProhibitedStateException = typeof ProhibitedStateException.Type;

export const ServiceUnavailableException = ConcurrentModificationException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const UnauthorizedOperationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UnauthorizedOperationException =
  typeof UnauthorizedOperationException.Type;

export const UnauthorizedResourceAccessException =
  ConcurrentModificationException;

export type UnauthorizedResourceAccessException =
  typeof UnauthorizedResourceAccessException.Type;

export const ActivateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
  }),
);

export type ActivateUserRequest = typeof ActivateUserRequest.Type;

export const DocumentLockedForCommentsException =
  ConcurrentModificationException;

export type DocumentLockedForCommentsException =
  typeof DocumentLockedForCommentsException.Type;

export const InvalidCommentOperationException = ConcurrentModificationException;

export type InvalidCommentOperationException =
  typeof InvalidCommentOperationException.Type;

export const CustomMetadataLimitExceededException =
  ConcurrentModificationException;

export type CustomMetadataLimitExceededException =
  typeof CustomMetadataLimitExceededException.Type;

export const CreateFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ParentFolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type CreateFolderRequest = typeof CreateFolderRequest.Type;

export const ConflictingOperationException = ConcurrentModificationException;

export type ConflictingOperationException =
  typeof ConflictingOperationException.Type;

export const EntityAlreadyExistsException = ConcurrentModificationException;

export type EntityAlreadyExistsException =
  typeof EntityAlreadyExistsException.Type;

export const LimitExceededException = ConcurrentModificationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const CreateLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    Labels: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
  }),
);

export type CreateLabelsRequest = typeof CreateLabelsRequest.Type;

export const TooManyLabelsException = ConcurrentModificationException;

export type TooManyLabelsException = typeof TooManyLabelsException.Type;

export const InvalidArgumentException = ConcurrentModificationException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const TooManySubscriptionsException = ConcurrentModificationException;

export type TooManySubscriptionsException =
  typeof TooManySubscriptionsException.Type;

export const DeactivateUserRequest = ActivateUserRequest;

export type DeactivateUserRequest = typeof DeactivateUserRequest.Type;

export const DeleteCommentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    VersionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    CommentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteCommentRequest = typeof DeleteCommentRequest.Type;

export const DeleteCustomMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      ResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      VersionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Keys: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(56),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(8)),
        ),
      ),
      DeleteAll: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type DeleteCustomMetadataRequest =
  typeof DeleteCustomMetadataRequest.Type;

export const DeleteDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteDocumentRequest = typeof DeleteDocumentRequest.Type;

export const DeleteDocumentVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      DocumentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      VersionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      DeletePriorVersions: Schema_Boolean.annotate({ default: false }),
    }),
);

export type DeleteDocumentVersionRequest =
  typeof DeleteDocumentVersionRequest.Type;

export const InvalidOperationException = ConcurrentModificationException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const DeleteFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteFolderRequest = typeof DeleteFolderRequest.Type;

export const DeleteFolderContentsRequest = DeleteFolderRequest;

export type DeleteFolderContentsRequest =
  typeof DeleteFolderContentsRequest.Type;

export const DeleteLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    Labels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
    DeleteAll: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteLabelsRequest = typeof DeleteLabelsRequest.Type;

export const DeleteNotificationSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      OrganizationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteNotificationSubscriptionRequest =
  typeof DeleteNotificationSubscriptionRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    UserId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DescribeActivitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ActivityTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    IncludeIndirectActivities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(12288),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type DescribeActivitiesRequest = typeof DescribeActivitiesRequest.Type;

export const DescribeCommentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    VersionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type DescribeCommentsRequest = typeof DescribeCommentsRequest.Type;

export const DescribeDocumentVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      DocumentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(999).annotate({
              expected: "a value less than or equal to 999",
            }),
          ),
        ),
      ),
      Include: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_8,
          ),
        ),
      ),
      Fields: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type DescribeDocumentVersionsRequest =
  typeof DescribeDocumentVersionsRequest.Type;

export const InvalidPasswordException = ConcurrentModificationException;

export type InvalidPasswordException = typeof InvalidPasswordException.Type;

export const DescribeGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    SearchQuery: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_10,
    ),
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    Limit: Schema_optionalKey(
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

export type DescribeGroupsRequest = typeof DescribeGroupsRequest.Type;

export const DescribeNotificationSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(999).annotate({
              expected: "a value less than or equal to 999",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeNotificationSubscriptionsRequest =
  typeof DescribeNotificationSubscriptionsRequest.Type;

export const DescribeResourcePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      ResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      PrincipalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(999).annotate({
              expected: "a value less than or equal to 999",
            }),
          ),
        ),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeResourcePermissionsRequest =
  typeof DescribeResourcePermissionsRequest.Type;

export const DescribeRootFoldersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8199),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type DescribeRootFoldersRequest = typeof DescribeRootFoldersRequest.Type;

export const RequestedEntityTooLargeException = ConcurrentModificationException;

export type RequestedEntityTooLargeException =
  typeof RequestedEntityTooLargeException.Type;

export const GetCurrentUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8199),
    ),
  }),
);

export type GetCurrentUserRequest = typeof GetCurrentUserRequest.Type;

export const GetDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    IncludeCustomMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetDocumentRequest = typeof GetDocumentRequest.Type;

export const GetDocumentPathRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type GetDocumentPathRequest = typeof GetDocumentPathRequest.Type;

export const GetDocumentVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    VersionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    IncludeCustomMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetDocumentVersionRequest = typeof GetDocumentVersionRequest.Type;

export const GetFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    IncludeCustomMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetFolderRequest = typeof GetFolderRequest.Type;

export const GetFolderPathRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type GetFolderPathRequest = typeof GetFolderPathRequest.Type;

export const InitiateDocumentVersionUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ContentCreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ContentModifiedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ContentType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      DocumentSizeInBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ParentFolderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type InitiateDocumentVersionUploadRequest =
  typeof InitiateDocumentVersionUploadRequest.Type;

export const DraftUploadOutOfSyncException = ConcurrentModificationException;

export type DraftUploadOutOfSyncException =
  typeof DraftUploadOutOfSyncException.Type;

export const ResourceAlreadyCheckedOutException =
  ConcurrentModificationException;

export type ResourceAlreadyCheckedOutException =
  typeof ResourceAlreadyCheckedOutException.Type;

export const StorageLimitExceededException = ConcurrentModificationException;

export type StorageLimitExceededException =
  typeof StorageLimitExceededException.Type;

export const StorageLimitWillExceedException = ConcurrentModificationException;

export type StorageLimitWillExceedException =
  typeof StorageLimitWillExceedException.Type;

export const RemoveAllResourcePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      ResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    }),
  );

export type RemoveAllResourcePermissionsRequest =
  typeof RemoveAllResourcePermissionsRequest.Type;

export const RestoreDocumentVersionsRequest = DeleteDocumentRequest;

export type RestoreDocumentVersionsRequest =
  typeof RestoreDocumentVersionsRequest.Type;

export const DeactivatingLastSystemUserException =
  UnauthorizedOperationException;

export type DeactivatingLastSystemUserException =
  typeof DeactivatingLastSystemUserException.Type;

export const IllegalUserStateException = ConcurrentModificationException;

export type IllegalUserStateException = typeof IllegalUserStateException.Type;

export const NotificationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SendEmail: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    EmailMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "NotificationOptions" }),
);

export type NotificationOptions = typeof NotificationOptions.Type;

export const CommentVisibilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommentVisibilityType" }),
);

export type CommentVisibilityType = typeof CommentVisibilityType.Type;

export const CustomMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(8).annotate({
      expected: "a value with at most 8 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(56),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "CustomMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomMetadataMap = typeof CustomMetadataMap.Type;

export const SubscriptionProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionProtocolType" }),
);

export type SubscriptionProtocolType = typeof SubscriptionProtocolType.Type;

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionType" }),
);

export type SubscriptionType = typeof SubscriptionType.Type;

export const ResourceSortType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceSortType" }),
);

export type ResourceSortType = typeof ResourceSortType.Type;

export const OrderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderType" }),
);

export type OrderType = typeof OrderType.Type;

export const FolderContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FolderContentType" }),
);

export type FolderContentType = typeof FolderContentType.Type;

export const GroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupMetadata" }),
);

export type GroupMetadata = typeof GroupMetadata.Type;

export const UserFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserFilterType" }),
);

export type UserFilterType = typeof UserFilterType.Type;

export const UserSortType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserSortType" }),
);

export type UserSortType = typeof UserSortType.Type;

export const ResourceCollectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceCollectionType" }),
);

export type ResourceCollectionType = typeof ResourceCollectionType.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const SearchQueryScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchQueryScopeType" }),
);

export type SearchQueryScopeType = typeof SearchQueryScopeType.Type;

export const AdditionalResponseFieldType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AdditionalResponseFieldType" }),
);

export type AdditionalResponseFieldType =
  typeof AdditionalResponseFieldType.Type;

export const ResourceStateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStateType" }),
);

export type ResourceStateType = typeof ResourceStateType.Type;

export const DocumentVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentVersionStatus" }),
);

export type DocumentVersionStatus = typeof DocumentVersionStatus.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof UserType.Type;

export const LocaleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocaleType" }),
);

export type LocaleType = typeof LocaleType.Type;

export const BooleanEnumType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BooleanEnumType" }),
);

export type BooleanEnumType = typeof BooleanEnumType.Type;

export const UserStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserStatusType" }),
);

export type UserStatusType = typeof UserStatusType.Type;

export const RoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoleType" }),
);

export type RoleType = typeof RoleType.Type;

export const ShareStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareStatusType" }),
);

export type ShareStatusType = typeof ShareStatusType.Type;

export const CommentStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommentStatusType" }),
);

export type CommentStatusType = typeof CommentStatusType.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageType" }),
);

export type StorageType = typeof StorageType.Type;

export const ActivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActivityType" }),
);

export type ActivityType = typeof ActivityType.Type;

export const UserMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "UserMetadata" }),
);

export type UserMetadata = typeof UserMetadata.Type;

export const DocumentStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentStatusType" }),
);

export type DocumentStatusType = typeof DocumentStatusType.Type;

export const DocumentThumbnailUrlMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DocumentThumbnailUrlMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DocumentThumbnailUrlMap = typeof DocumentThumbnailUrlMap.Type;

export const DocumentSourceUrlMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DocumentSourceUrlMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DocumentSourceUrlMap = typeof DocumentSourceUrlMap.Type;

export const ResourcePathComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "ResourcePathComponent" }),
);

export type ResourcePathComponent = typeof ResourcePathComponent.Type;

export const SignedHeaderMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "SignedHeaderMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SignedHeaderMap = typeof SignedHeaderMap.Type;

export const LanguageCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCodeType" }),
);

export type LanguageCodeType = typeof LanguageCodeType.Type;

export const ContentCategoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentCategoryType" }),
);

export type ContentCategoryType = typeof ContentCategoryType.Type;

export const SearchResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchResourceType" }),
);

export type SearchResourceType = typeof SearchResourceType.Type;

export const SearchCollectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchCollectionType" }),
);

export type SearchCollectionType = typeof SearchCollectionType.Type;

export const LongRangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "LongRangeType" }),
);

export type LongRangeType = typeof LongRangeType.Type;

export const DateRangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DateRangeType" }),
);

export type DateRangeType = typeof DateRangeType.Type;

export const OrderByFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderByFieldType" }),
);

export type OrderByFieldType = typeof OrderByFieldType.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ResponseItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponseItemType" }),
);

export type ResponseItemType = typeof ResponseItemType.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const RolePermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RolePermissionType" }),
);

export type RolePermissionType = typeof RolePermissionType.Type;

export const PrincipalRoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalRoleType" }),
);

export type PrincipalRoleType = typeof PrincipalRoleType.Type;

export const CreateCommentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    VersionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    ParentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    ThreadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Text: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(CommentVisibilityType),
    ),
    NotifyCollaborators: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateCommentRequest = typeof CreateCommentRequest.Type;

export const CreateCustomMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      ResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      VersionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      CustomMetadata: CustomMetadataMap,
    }),
);

export type CreateCustomMetadataRequest =
  typeof CreateCustomMetadataRequest.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EndPoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Protocol: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionProtocolType),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const CreateNotificationSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      Endpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Protocol: SubscriptionProtocolType,
      SubscriptionType: SubscriptionType,
    }),
  );

export type CreateNotificationSubscriptionRequest =
  typeof CreateNotificationSubscriptionRequest.Type;

export const DescribeFolderContentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      FolderId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      Sort: Schema_optionalKey(optionalRestJsonMember(ResourceSortType)),
      Order: Schema_optionalKey(optionalRestJsonMember(OrderType)),
      Limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(999).annotate({
              expected: "a value less than or equal to 999",
            }),
          ),
        ),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(FolderContentType)),
      Include: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type DescribeFolderContentsRequest =
  typeof DescribeFolderContentsRequest.Type;

export const DescribeGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Groups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupMetadata)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }),
);

export type DescribeGroupsResponseContent =
  typeof DescribeGroupsResponseContent.Type;

export const DescribeUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    UserIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
    Query: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_10,
        ),
      ),
    ),
    Include: Schema_optionalKey(optionalRestJsonMember(UserFilterType)),
    Order: Schema_optionalKey(optionalRestJsonMember(OrderType)),
    Sort: Schema_optionalKey(optionalRestJsonMember(UserSortType)),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DescribeUsersRequest = typeof DescribeUsersRequest.Type;

export const GetResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CollectionType: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollectionType),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type GetResourcesRequest = typeof GetResourcesRequest.Type;

export const RemoveResourcePermissionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      ResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      PrincipalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      PrincipalType: Schema_optionalKey(optionalRestJsonMember(PrincipalType)),
    }),
);

export type RemoveResourcePermissionRequest =
  typeof RemoveResourcePermissionRequest.Type;

export const UpdateDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    DocumentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ParentFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    ResourceState: Schema_optionalKey(
      optionalRestJsonMember(ResourceStateType),
    ),
  }),
);

export type UpdateDocumentRequest = typeof UpdateDocumentRequest.Type;

export const UpdateFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ParentFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    ResourceState: Schema_optionalKey(
      optionalRestJsonMember(ResourceStateType),
    ),
  }),
);

export type UpdateFolderRequest = typeof UpdateFolderRequest.Type;

export const FolderMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    CreatorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ParentFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModifiedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ResourceState: Schema_optionalKey(
      optionalRestJsonMember(ResourceStateType),
    ),
    Signature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    Labels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LatestVersionSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FolderMetadata" }),
);

export type FolderMetadata = typeof FolderMetadata.Type;

export const UpdateDocumentVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      DocumentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      VersionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      VersionStatus: Schema_optionalKey(
        optionalRestJsonMember(DocumentVersionStatus),
      ),
    }),
);

export type UpdateDocumentVersionRequest =
  typeof UpdateDocumentVersionRequest.Type;

export const SharePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Type: PrincipalType,
    Role: RoleType,
  }).annotate({ identifier: "SharePrincipal" }),
);

export type SharePrincipal = typeof SharePrincipal.Type;

export const ShareResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    InviteePrincipalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Role: Schema_optionalKey(optionalRestJsonMember(RoleType)),
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatusType)),
    ShareId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ShareResult" }),
);

export type ShareResult = typeof ShareResult.Type;

export const StorageRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StorageAllocatedInBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    StorageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
  }).annotate({ identifier: "StorageRuleType" }),
);

export type StorageRuleType = typeof StorageRuleType.Type;

export const Participants = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserMetadata)),
    ),
    Groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupMetadata)),
    ),
  }).annotate({ identifier: "Participants" }),
);

export type Participants = typeof Participants.Type;

export const DocumentVersionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Signature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(DocumentStatusType)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModifiedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContentCreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContentModifiedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Thumbnail: Schema_optionalKey(
      optionalRestJsonMember(DocumentThumbnailUrlMap),
    ),
    Source: Schema_optionalKey(optionalRestJsonMember(DocumentSourceUrlMap)),
  }).annotate({ identifier: "DocumentVersionMetadata" }),
);

export type DocumentVersionMetadata = typeof DocumentVersionMetadata.Type;

export const ResourcePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Components: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourcePathComponent)),
    ),
  }).annotate({ identifier: "ResourcePath" }),
);

export type ResourcePath = typeof ResourcePath.Type;

export const UploadMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UploadUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    SignedHeaders: Schema_optionalKey(optionalRestJsonMember(SignedHeaderMap)),
  }).annotate({ identifier: "UploadMetadata" }),
);

export type UploadMetadata = typeof UploadMetadata.Type;

export const SearchSortResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Field: Schema_optionalKey(optionalRestJsonMember(OrderByFieldType)),
    Order: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "SearchSortResult" }),
);

export type SearchSortResult = typeof SearchSortResult.Type;

export const ResourceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    OriginalName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    VersionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Owner: Schema_optionalKey(optionalRestJsonMember(UserMetadata)),
    ParentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ResourceMetadata" }),
);

export type ResourceMetadata = typeof ResourceMetadata.Type;

export const PermissionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Role: Schema_optionalKey(optionalRestJsonMember(RoleType)),
    Type: Schema_optionalKey(optionalRestJsonMember(RolePermissionType)),
  }).annotate({ identifier: "PermissionInfo" }),
);

export type PermissionInfo = typeof PermissionInfo.Type;

export const SearchPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Roles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PrincipalRoleType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
  }).annotate({ identifier: "SearchPrincipalType" }),
);

export type SearchPrincipalType = typeof SearchPrincipalType.Type;

export const CreateNotificationSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Subscription: Schema_optionalKey(optionalRestJsonMember(Subscription)),
    }),
  );

export type CreateNotificationSubscriptionResponseContent =
  typeof CreateNotificationSubscriptionResponseContent.Type;

export const DescribeNotificationSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Subscriptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Subscription).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(256),
          ),
        ),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeNotificationSubscriptionsResponseContent =
  typeof DescribeNotificationSubscriptionsResponseContent.Type;

export const CreateFolderResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Metadata: Schema_optionalKey(optionalRestJsonMember(FolderMetadata)),
    }),
);

export type CreateFolderResponseContent =
  typeof CreateFolderResponseContent.Type;

export const DescribeRootFoldersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Folders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FolderMetadata)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeRootFoldersResponseContent =
  typeof DescribeRootFoldersResponseContent.Type;

export const GetFolderResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metadata: Schema_optionalKey(optionalRestJsonMember(FolderMetadata)),
    CustomMetadata: Schema_optionalKey(
      optionalRestJsonMember(CustomMetadataMap),
    ),
  }),
);

export type GetFolderResponseContent = typeof GetFolderResponseContent.Type;

export const AddResourcePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthenticationToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8199),
          ),
        ),
      ),
      ResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      Principals: Schema_Array(SharePrincipal),
      NotificationOptions: Schema_optionalKey(
        optionalRestJsonMember(NotificationOptions),
      ),
    }),
);

export type AddResourcePermissionsRequest =
  typeof AddResourcePermissionsRequest.Type;

export const AddResourcePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ShareResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ShareResult)),
      ),
    }),
  );

export type AddResourcePermissionsResponseContent =
  typeof AddResourcePermissionsResponseContent.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Username: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    GivenName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Surname: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Password: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(32),
      schemaPattern_7,
    ),
    TimeZoneId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    StorageRule: Schema_optionalKey(optionalRestJsonMember(StorageRuleType)),
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    UserId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(UserType)),
    StorageRule: Schema_optionalKey(optionalRestJsonMember(StorageRuleType)),
    TimeZoneId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Locale: Schema_optionalKey(optionalRestJsonMember(LocaleType)),
    GrantPoweruserPrivileges: Schema_optionalKey(
      optionalRestJsonMember(BooleanEnumType),
    ),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UserStorageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StorageUtilizedInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StorageRule: Schema_optionalKey(optionalRestJsonMember(StorageRuleType)),
  }).annotate({ identifier: "UserStorageMetadata" }),
);

export type UserStorageMetadata = typeof UserStorageMetadata.Type;

export const DescribeDocumentVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentVersionMetadata)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeDocumentVersionsResponseContent =
  typeof DescribeDocumentVersionsResponseContent.Type;

export const GetDocumentVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Metadata: Schema_optionalKey(
        optionalRestJsonMember(DocumentVersionMetadata),
      ),
      CustomMetadata: Schema_optionalKey(
        optionalRestJsonMember(CustomMetadataMap),
      ),
    }),
  );

export type GetDocumentVersionResponseContent =
  typeof GetDocumentVersionResponseContent.Type;

export const DocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    CreatorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ParentFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModifiedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LatestVersionMetadata: Schema_optionalKey(
      optionalRestJsonMember(DocumentVersionMetadata),
    ),
    ResourceState: Schema_optionalKey(
      optionalRestJsonMember(ResourceStateType),
    ),
    Labels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "DocumentMetadata" }),
);

export type DocumentMetadata = typeof DocumentMetadata.Type;

export const GetDocumentPathResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Path: Schema_optionalKey(optionalRestJsonMember(ResourcePath)),
    }),
);

export type GetDocumentPathResponseContent =
  typeof GetDocumentPathResponseContent.Type;

export const GetFolderPathResponseContent = GetDocumentPathResponseContent;

export type GetFolderPathResponseContent =
  typeof GetFolderPathResponseContent.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(PrincipalType)),
    Roles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PermissionInfo)),
    ),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = typeof Principal.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextLocales: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LanguageCodeType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    ContentCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContentCategoryType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(9),
        ),
      ),
    ),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchResourceType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    Labels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    Principals: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchPrincipalType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    AncestorIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    SearchCollectionTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchCollectionType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    SizeRange: Schema_optionalKey(optionalRestJsonMember(LongRangeType)),
    CreatedRange: Schema_optionalKey(optionalRestJsonMember(DateRangeType)),
    ModifiedRange: Schema_optionalKey(optionalRestJsonMember(DateRangeType)),
  }).annotate({ identifier: "Filters" }),
);

export type Filters = typeof Filters.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    RootFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    RecycleBinFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(UserStatusType)),
    Type: Schema_optionalKey(optionalRestJsonMember(UserType)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModifiedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TimeZoneId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Locale: Schema_optionalKey(optionalRestJsonMember(LocaleType)),
    Storage: Schema_optionalKey(optionalRestJsonMember(UserStorageMetadata)),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const DescribeFolderContentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Folders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FolderMetadata)),
      ),
      Documents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentMetadata)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeFolderContentsResponseContent =
  typeof DescribeFolderContentsResponseContent.Type;

export const GetDocumentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metadata: Schema_optionalKey(optionalRestJsonMember(DocumentMetadata)),
    CustomMetadata: Schema_optionalKey(
      optionalRestJsonMember(CustomMetadataMap),
    ),
  }),
);

export type GetDocumentResponseContent = typeof GetDocumentResponseContent.Type;

export const GetResourcesResponseContent =
  DescribeFolderContentsResponseContent;

export type GetResourcesResponseContent =
  typeof GetResourcesResponseContent.Type;

export const InitiateDocumentVersionUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Metadata: Schema_optionalKey(optionalRestJsonMember(DocumentMetadata)),
      UploadMetadata: Schema_optionalKey(
        optionalRestJsonMember(UploadMetadata),
      ),
    }),
  );

export type InitiateDocumentVersionUploadResponseContent =
  typeof InitiateDocumentVersionUploadResponseContent.Type;

export const DescribeResourcePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Principals: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Principal)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeResourcePermissionsResponseContent =
  typeof DescribeResourcePermissionsResponseContent.Type;

export const SearchResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8199),
        ),
      ),
    ),
    QueryText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_10,
        ),
      ),
    ),
    QueryScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchQueryScopeType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    AdditionalResponseFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalResponseFieldType)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(Filters)),
    OrderBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchSortResult).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type SearchResourcesRequest = typeof SearchResourcesRequest.Type;

export const ActivateUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      User: Schema_optionalKey(optionalRestJsonMember(User)),
    }),
);

export type ActivateUserResponseContent =
  typeof ActivateUserResponseContent.Type;

export const CreateUserResponseContent = ActivateUserResponseContent;

export type CreateUserResponseContent = typeof CreateUserResponseContent.Type;

export const DescribeUsersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Users: Schema_optionalKey(optionalRestJsonMember(Schema_Array(User))),
      TotalNumberOfUsers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type DescribeUsersResponseContent =
  typeof DescribeUsersResponseContent.Type;

export const GetCurrentUserResponseContent = ActivateUserResponseContent;

export type GetCurrentUserResponseContent =
  typeof GetCurrentUserResponseContent.Type;

export const UpdateUserResponseContent = ActivateUserResponseContent;

export type UpdateUserResponseContent = typeof UpdateUserResponseContent.Type;

export const Comment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CommentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    ParentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    ThreadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Contributor: Schema_optionalKey(optionalRestJsonMember(User)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(CommentStatusType)),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(CommentVisibilityType),
    ),
    RecipientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Comment" }),
);

export type Comment = typeof Comment.Type;

export const CommentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CommentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Contributor: Schema_optionalKey(optionalRestJsonMember(User)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CommentStatus: Schema_optionalKey(
      optionalRestJsonMember(CommentStatusType),
    ),
    RecipientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ContributorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CommentMetadata" }),
);

export type CommentMetadata = typeof CommentMetadata.Type;

export const CreateCommentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Comment: Schema_optionalKey(optionalRestJsonMember(Comment)),
    }),
);

export type CreateCommentResponseContent =
  typeof CreateCommentResponseContent.Type;

export const DescribeCommentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Comments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Comment)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }),
);

export type DescribeCommentsResponseContent =
  typeof DescribeCommentsResponseContent.Type;

export const Activity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ActivityType)),
    TimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsIndirectActivity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Initiator: Schema_optionalKey(optionalRestJsonMember(UserMetadata)),
    Participants: Schema_optionalKey(optionalRestJsonMember(Participants)),
    ResourceMetadata: Schema_optionalKey(
      optionalRestJsonMember(ResourceMetadata),
    ),
    OriginalParent: Schema_optionalKey(
      optionalRestJsonMember(ResourceMetadata),
    ),
    CommentMetadata: Schema_optionalKey(
      optionalRestJsonMember(CommentMetadata),
    ),
  }).annotate({ identifier: "Activity" }),
);

export type Activity = typeof Activity.Type;

export const ResponseItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResponseItemType)),
    WebUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_10,
        ),
      ),
    ),
    DocumentMetadata: Schema_optionalKey(
      optionalRestJsonMember(DocumentMetadata),
    ),
    FolderMetadata: Schema_optionalKey(optionalRestJsonMember(FolderMetadata)),
    CommentMetadata: Schema_optionalKey(
      optionalRestJsonMember(CommentMetadata),
    ),
    DocumentVersionMetadata: Schema_optionalKey(
      optionalRestJsonMember(DocumentVersionMetadata),
    ),
  }).annotate({ identifier: "ResponseItem" }),
);

export type ResponseItem = typeof ResponseItem.Type;

export const DescribeActivitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserActivities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Activity)),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(12288),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type DescribeActivitiesResponseContent =
  typeof DescribeActivitiesResponseContent.Type;

export const SearchResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResponseItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      Marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
);

export type SearchResourcesResponseContent =
  typeof SearchResourcesResponseContent.Type;
