// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\da-f]{8}-[\\da-f]{4}-[45][\\da-f]{3}-[89ABab][\\da-f]{3}-[\\da-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9+/]{43}=$|^[A-Za-z0-9+/]{42}==$|^[A-Za-z0-9+/]{44}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp('^[^{}\\\\"<>]+$', "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_]+( [a-zA-Z0-9_]+)*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u")),
);

export const AssociateLibraryItemReviewInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String,
      libraryItemId: Schema_String.check(schemaPattern),
    }),
);

export type AssociateLibraryItemReviewInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly libraryItemId: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly serviceCode: typeof Schema_String.Type;
  readonly quotaCode: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_String,
    quotaCode: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode: typeof Schema_String.Type;
  readonly quotaCode: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const AssociateQAppWithUserInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    appId: Schema_String.check(schemaPattern),
  }),
);

export type AssociateQAppWithUserInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
};

export const BatchDeleteCategoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    categories: Schema_Array(Schema_String.check(schemaPattern)).check(
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchDeleteCategoryInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly categories: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateLibraryItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    appId: Schema_String.check(schemaPattern),
    appVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    categories: Schema_Array(Schema_String.check(schemaPattern)).check(
      Schema_isMaxLength(3),
    ),
  }),
);

export type CreateLibraryItemInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly categories: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateLibraryItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryItemId: Schema_String.check(schemaPattern),
      status: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ratingCount: Schema_Number.check(Schema_isFinite()),
      isVerified: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type CreateLibraryItemResponseContent = {
  readonly libraryItemId: typeof Schema_String.Type;
  readonly status: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly ratingCount: typeof Schema_Number.Type;
  readonly isVerified?: typeof Schema_Boolean.Type;
};

export const ContentTooLargeException = ConflictException;

export type ContentTooLargeException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const DeleteLibraryItemInput = AssociateLibraryItemReviewInput;

export type DeleteLibraryItemInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly libraryItemId: typeof Schema_String.Type;
};

export const DeleteQAppInput = AssociateQAppWithUserInput;

export type DeleteQAppInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
};

export const DescribeQAppPermissionsInput = AssociateQAppWithUserInput;

export type DescribeQAppPermissionsInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
};

export const DisassociateLibraryItemReviewInput =
  AssociateLibraryItemReviewInput;

export type DisassociateLibraryItemReviewInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly libraryItemId: typeof Schema_String.Type;
};

export const DisassociateQAppFromUserInput = AssociateQAppWithUserInput;

export type DisassociateQAppFromUserInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
};

export const ExportQAppSessionDataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    sessionId: Schema_String.check(schemaPattern),
  }),
);

export type ExportQAppSessionDataInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const ExportQAppSessionDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      csvFileLink: Schema_String,
      expiresAt: Schema_String.annotate({ format: "date-time" }),
      sessionArn: Schema_String,
    }),
  );

export type ExportQAppSessionDataResponseContent = {
  readonly csvFileLink: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
};

export const GetLibraryItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    libraryItemId: Schema_String.check(schemaPattern),
    appId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type GetLibraryItemInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly libraryItemId: typeof Schema_String.Type;
  readonly appId?: typeof Schema_String.Type;
};

export const GetQAppInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    appId: Schema_String.check(schemaPattern),
    appVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }),
);

export type GetQAppInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly appVersion?: typeof Schema_Number.Type;
};

export const GetQAppSessionInput = ExportQAppSessionDataInput;

export type GetQAppSessionInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetQAppSessionMetadataInput = ExportQAppSessionDataInput;

export type GetQAppSessionMetadataInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const ImportDocumentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ImportDocumentResponseContent = {
  readonly fileId?: typeof Schema_String.Type;
};

export const ListCategoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
  }),
);

export type ListCategoriesInput = {
  readonly instanceId: typeof Schema_String.Type;
};

export const ListLibraryItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    limit: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(300))),
    ),
    categoryId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ListLibraryItemsInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly categoryId?: typeof Schema_String.Type;
};

export const ListQAppSessionDataInput = ExportQAppSessionDataInput;

export type ListQAppSessionDataInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const ListQAppsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    limit: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(300))),
    ),
  }),
);

export type ListQAppsInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
};

export const StartQAppSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_String,
      sessionArn: Schema_String,
    }),
);

export type StartQAppSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
};

export const StopQAppSessionInput = ExportQAppSessionDataInput;

export type StopQAppSessionInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateLibraryItemMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String,
      libraryItemId: Schema_String.check(schemaPattern),
      isVerified: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateLibraryItemMetadataInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly libraryItemId: typeof Schema_String.Type;
  readonly isVerified?: typeof Schema_Boolean.Type;
};

export const UpdateQAppSessionResponseContent = StartQAppSessionResponseContent;

export type UpdateQAppSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
};

export const BatchCreateCategoryInputCategory =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      title: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30),
        schemaPattern_4,
      ),
      color: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(7),
            schemaPattern_5,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchCreateCategoryInputCategory" }),
  );

export type BatchCreateCategoryInputCategory = {
  readonly id?: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly color?: typeof Schema_String.Type;
};

export const CategoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
      schemaPattern_4,
    ),
    color: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(7),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "CategoryInput" }),
);

export type CategoryInput = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly color?: typeof Schema_String.Type;
};

export const DocumentScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentScope" }),
);

export type DocumentScope = typeof Schema_String.Type;

export const PresignedUrlFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "PresignedUrlFields",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PresignedUrlFields = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AppStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppStatus" }),
);

export type AppStatus = typeof Schema_String.Type;

export const AppRequiredCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppRequiredCapability" }),
);

export type AppRequiredCapability = typeof Schema_String.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String,
    color: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    appCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Category" }),
);

export type Category = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly color?: typeof Schema_String.Type;
  readonly appCount?: typeof Schema_Number.Type;
};

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof Schema_String.Type;

export const SessionSharingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_Boolean,
      acceptResponses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      revealCards: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "SessionSharingConfiguration" }),
);

export type SessionSharingConfiguration = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly acceptResponses?: typeof Schema_Boolean.Type;
  readonly revealCards?: typeof Schema_Boolean.Type;
};

export const UserAppItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(schemaPattern),
    appArn: Schema_String,
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    canEdit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isVerified: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "UserAppItem" }),
);

export type UserAppItem = {
  readonly appId: typeof Schema_String.Type;
  readonly appArn: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly canEdit?: typeof Schema_Boolean.Type;
  readonly status?: typeof Schema_String.Type;
  readonly isVerified?: typeof Schema_Boolean.Type;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const LibraryItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LibraryItemStatus" }),
);

export type LibraryItemStatus = typeof Schema_String.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Action" }),
);

export type Action = typeof Schema_String.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "User" }),
);

export type User = {
  readonly userId?: typeof Schema_String.Type;
};

export const TextInputCardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    type: Schema_suspend((): Schema_Codec<CardType> => CardType).annotate({
      default: "text-input",
    }),
    placeholder: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
  }).annotate({ identifier: "TextInputCardInput" }),
);

export type TextInputCardInput = {
  readonly title: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: CardType;
  readonly placeholder?: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
};

export const QPluginCardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    type: Schema_suspend((): Schema_Codec<CardType> => CardType).annotate({
      default: "q-plugin",
    }),
    prompt: Schema_String.check(Schema_isMaxCodePoints(50000)),
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
    ),
    actionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "QPluginCardInput" }),
);

export type QPluginCardInput = {
  readonly title: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: CardType;
  readonly prompt: typeof Schema_String.Type;
  readonly pluginId: typeof Schema_String.Type;
  readonly actionIdentifier?: typeof Schema_String.Type;
};

export const FileUploadCardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    type: Schema_suspend((): Schema_Codec<CardType> => CardType).annotate({
      default: "file-upload",
    }),
    filename: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    fileId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    allowOverride: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FileUploadCardInput" }),
);

export type FileUploadCardInput = {
  readonly title: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: CardType;
  readonly filename?: typeof Schema_String.Type;
  readonly fileId?: typeof Schema_String.Type;
  readonly allowOverride?: typeof Schema_Boolean.Type;
};

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof Schema_String.Type;

export const Submission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    submissionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Submission" }),
);

export type Submission = {
  readonly value?: typeof Schema_Json.Type;
  readonly submissionId?: typeof Schema_String.Type;
  readonly timestamp?: typeof Schema_String.Type;
};

export const Sender = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Sender" }),
);

export type Sender = typeof Schema_String.Type;

export const SubmissionMutationKind = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubmissionMutationKind" }),
);

export type SubmissionMutationKind = typeof Schema_String.Type;

export const CardType: Schema_Codec<CardType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CardType" }),
  );

export type CardType = typeof Schema_String.Type;

export const CardOutputSource: Schema_Codec<CardOutputSource> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CardOutputSource" }),
  );

export type CardOutputSource = typeof Schema_String.Type;

export const FormInputCardMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schema: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "FormInputCardMetadata" }),
);

export type FormInputCardMetadata = {
  readonly schema: typeof Schema_Json.Type;
};

export const InputCardComputeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputCardComputeMode" }),
);

export type InputCardComputeMode = typeof Schema_String.Type;

export const PluginType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginType" }),
);

export type PluginType = typeof Schema_String.Type;

export const DocumentAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(Schema_isMaxCodePoints(2048)),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        stringListValue: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      }).annotate({ title: "stringListValue" }),
      Schema_Struct({
        longValue: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "longValue" }),
      Schema_Struct({
        dateValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "dateValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DocumentAttributeValue" }),
);

export type DocumentAttributeValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly stringListValue: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly longValue: typeof Schema_Number.Type;
    }
  | {
      readonly dateValue: typeof Schema_Number.Type;
    };

export const BatchCreateCategoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    categories: Schema_Array(BatchCreateCategoryInputCategory).check(
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchCreateCategoryInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly categories: ReadonlyArray<BatchCreateCategoryInputCategory>;
};

export const BatchUpdateCategoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    categories: Schema_Array(CategoryInput).check(Schema_isMaxLength(10)),
  }),
);

export type BatchUpdateCategoryInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly categories: ReadonlyArray<CategoryInput>;
};

export const CreatePresignedUrlInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    cardId: Schema_String.check(schemaPattern),
    appId: Schema_String.check(schemaPattern),
    fileContentsSha256: Schema_String.check(schemaPattern_2),
    fileName: Schema_String.check(Schema_isMaxCodePoints(100)),
    scope: DocumentScope,
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type CreatePresignedUrlInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly cardId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly fileContentsSha256: typeof Schema_String.Type;
  readonly fileName: typeof Schema_String.Type;
  readonly scope: DocumentScope;
  readonly sessionId?: typeof Schema_String.Type;
};

export const ImportDocumentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    cardId: Schema_String.check(schemaPattern),
    appId: Schema_String.check(schemaPattern),
    fileContentsBase64: Schema_String,
    fileName: Schema_String.check(Schema_isMaxCodePoints(100)),
    scope: DocumentScope,
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ImportDocumentInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly cardId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly fileContentsBase64: typeof Schema_String.Type;
  readonly fileName: typeof Schema_String.Type;
  readonly scope: DocumentScope;
  readonly sessionId?: typeof Schema_String.Type;
};

export const CreatePresignedUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fileId: Schema_String,
      presignedUrl: Schema_String,
      presignedUrlFields: PresignedUrlFields,
      presignedUrlExpiration: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreatePresignedUrlResponseContent = {
  readonly fileId: typeof Schema_String.Type;
  readonly presignedUrl: typeof Schema_String.Type;
  readonly presignedUrlFields: PresignedUrlFields;
  readonly presignedUrlExpiration: typeof Schema_String.Type;
};

export const CreateQAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(schemaPattern),
    appArn: Schema_String,
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    initialPrompt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10000)),
      ),
    ),
    appVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    status: AppStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    updatedBy: Schema_String,
    requiredCapabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AppRequiredCapability)),
    ),
  }),
);

export type CreateQAppResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly appArn: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly initialPrompt?: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly status: AppStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly updatedBy: typeof Schema_String.Type;
  readonly requiredCapabilities?: ReadonlyArray<AppRequiredCapability>;
};

export const UpdateQAppResponseContent = CreateQAppResponseContent;

export type UpdateQAppResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly appArn: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly initialPrompt?: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly status: AppStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly updatedBy: typeof Schema_String.Type;
  readonly requiredCapabilities?: ReadonlyArray<AppRequiredCapability>;
};

export const GetLibraryItemResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      libraryItemId: Schema_String.check(schemaPattern),
      appId: Schema_String.check(schemaPattern),
      appVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      categories: Schema_Array(Category).check(Schema_isMaxLength(3)),
      status: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ratingCount: Schema_Number.check(Schema_isFinite()),
      isRatedByUser: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      userCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      isVerified: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type GetLibraryItemResponseContent = {
  readonly libraryItemId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly categories: ReadonlyArray<Category>;
  readonly status: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly ratingCount: typeof Schema_Number.Type;
  readonly isRatedByUser?: typeof Schema_Boolean.Type;
  readonly userCount?: typeof Schema_Number.Type;
  readonly isVerified?: typeof Schema_Boolean.Type;
};

export const ListCategoriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      categories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Category).check(Schema_isMaxLength(10)),
        ),
      ),
    }),
);

export type ListCategoriesResponseContent = {
  readonly categories?: ReadonlyArray<Category>;
};

export const UpdateLibraryItemResponseContent = GetLibraryItemResponseContent;

export type UpdateLibraryItemResponseContent = {
  readonly libraryItemId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly categories: ReadonlyArray<Category>;
  readonly status: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly ratingCount: typeof Schema_Number.Type;
  readonly isRatedByUser?: typeof Schema_Boolean.Type;
  readonly userCount?: typeof Schema_Number.Type;
  readonly isVerified?: typeof Schema_Boolean.Type;
};

export const LibraryItemMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    libraryItemId: Schema_String.check(schemaPattern),
    appId: Schema_String.check(schemaPattern),
    appVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    categories: Schema_Array(Category).check(Schema_isMaxLength(3)),
    status: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ratingCount: Schema_Number.check(Schema_isFinite()),
    isRatedByUser: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    userCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isVerified: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LibraryItemMember" }),
);

export type LibraryItemMember = {
  readonly libraryItemId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly categories: ReadonlyArray<Category>;
  readonly status: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly ratingCount: typeof Schema_Number.Type;
  readonly isRatedByUser?: typeof Schema_Boolean.Type;
  readonly userCount?: typeof Schema_Number.Type;
  readonly isVerified?: typeof Schema_Boolean.Type;
};

export const GetQAppSessionMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern),
      sessionArn: Schema_String,
      sessionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      sharingConfiguration: SessionSharingConfiguration,
      sessionOwner: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type GetQAppSessionMetadataResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionName?: typeof Schema_String.Type;
  readonly sharingConfiguration: SessionSharingConfiguration;
  readonly sessionOwner?: typeof Schema_Boolean.Type;
};

export const UpdateQAppSessionMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String,
      sessionId: Schema_String.check(schemaPattern),
      sessionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      sharingConfiguration: SessionSharingConfiguration,
    }),
);

export type UpdateQAppSessionMetadataInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionName?: typeof Schema_String.Type;
  readonly sharingConfiguration: SessionSharingConfiguration;
};

export const UpdateQAppSessionMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern),
      sessionArn: Schema_String,
      sessionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      sharingConfiguration: SessionSharingConfiguration,
    }),
  );

export type UpdateQAppSessionMetadataResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionName?: typeof Schema_String.Type;
  readonly sharingConfiguration: SessionSharingConfiguration;
};

export const ListQAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apps: Schema_Array(UserAppItem),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListQAppsResponseContent = {
  readonly apps: ReadonlyArray<UserAppItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const UpdateLibraryItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    libraryItemId: Schema_String.check(schemaPattern),
    status: Schema_optionalKey(optionalRestJsonMember(LibraryItemStatus)),
    categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }),
);

export type UpdateLibraryItemInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly libraryItemId: typeof Schema_String.Type;
  readonly status?: LibraryItemStatus;
  readonly categories?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PermissionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Action,
    principal: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "PermissionInput" }),
);

export type PermissionInput = {
  readonly action: Action;
  readonly principal: typeof Schema_String.Type;
};

export const QAppSessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cardId: Schema_String.check(schemaPattern),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    user: User,
    submissionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "QAppSessionData" }),
);

export type QAppSessionData = {
  readonly cardId: typeof Schema_String.Type;
  readonly value?: typeof Schema_Json.Type;
  readonly user: User;
  readonly submissionId?: typeof Schema_String.Type;
  readonly timestamp?: typeof Schema_String.Type;
};

export const PrincipalOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    userType: Schema_optionalKey(optionalRestJsonMember(UserType)),
    email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "PrincipalOutput" }),
);

export type PrincipalOutput = {
  readonly userId?: typeof Schema_String.Type;
  readonly userType?: UserType;
  readonly email?: typeof Schema_String.Type;
};

export const CardStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currentState: ExecutionStatus,
    currentValue: Schema_String,
    submissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Submission)),
    ),
  }).annotate({ identifier: "CardStatus" }),
);

export type CardStatus = {
  readonly currentState: ExecutionStatus;
  readonly currentValue: typeof Schema_String.Type;
  readonly submissions?: ReadonlyArray<Submission>;
};

export const ConversationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: Schema_String.check(Schema_isMaxCodePoints(7000)),
    type: Sender,
  }).annotate({ identifier: "ConversationMessage" }),
);

export type ConversationMessage = {
  readonly body: typeof Schema_String.Type;
  readonly type: Sender;
};

export const SubmissionMutation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    submissionId: Schema_String.check(schemaPattern),
    mutationType: SubmissionMutationKind,
  }).annotate({ identifier: "SubmissionMutation" }),
);

export type SubmissionMutation = {
  readonly submissionId: typeof Schema_String.Type;
  readonly mutationType: SubmissionMutationKind;
};

export const TextInputCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    dependencies: Schema_Array(Schema_String),
    type: CardType,
    placeholder: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
  }).annotate({ identifier: "TextInputCard" }),
);

export type TextInputCard = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly dependencies: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: CardType;
  readonly placeholder?: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
};

export const FileUploadCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    dependencies: Schema_Array(Schema_String),
    type: CardType,
    filename: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    allowOverride: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FileUploadCard" }),
);

export type FileUploadCard = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly dependencies: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: CardType;
  readonly filename?: typeof Schema_String.Type;
  readonly fileId?: typeof Schema_String.Type;
  readonly allowOverride?: typeof Schema_Boolean.Type;
};

export const FormInputCardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    type: Schema_suspend((): Schema_Codec<CardType> => CardType).annotate({
      default: "form-input",
    }),
    metadata: FormInputCardMetadata,
    computeMode: Schema_optionalKey(
      optionalRestJsonMember(InputCardComputeMode),
    ),
  }).annotate({ identifier: "FormInputCardInput" }),
);

export type FormInputCardInput = {
  readonly title: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: CardType;
  readonly metadata: FormInputCardMetadata;
  readonly computeMode?: InputCardComputeMode;
};

export const FormInputCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    dependencies: Schema_Array(Schema_String),
    type: CardType,
    metadata: FormInputCardMetadata,
    computeMode: Schema_optionalKey(
      optionalRestJsonMember(InputCardComputeMode),
    ),
  }).annotate({ identifier: "FormInputCard" }),
);

export type FormInputCard = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly dependencies: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: CardType;
  readonly metadata: FormInputCardMetadata;
  readonly computeMode?: InputCardComputeMode;
};

export const QPluginCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    dependencies: Schema_Array(Schema_String),
    type: CardType,
    prompt: Schema_String.check(Schema_isMaxCodePoints(50000)),
    pluginType: PluginType,
    pluginId: Schema_String,
    actionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "QPluginCard" }),
);

export type QPluginCard = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly dependencies: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: CardType;
  readonly prompt: typeof Schema_String.Type;
  readonly pluginType: PluginType;
  readonly pluginId: typeof Schema_String.Type;
  readonly actionIdentifier?: typeof Schema_String.Type;
};

export const DocumentAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_6,
    ),
    value: DocumentAttributeValue,
  }).annotate({ identifier: "DocumentAttribute" }),
);

export type DocumentAttribute = {
  readonly name: typeof Schema_String.Type;
  readonly value: DocumentAttributeValue;
};

export const ListLibraryItemsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      libraryItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LibraryItemMember)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLibraryItemsResponseContent = {
  readonly libraryItems?: ReadonlyArray<LibraryItemMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateQAppPermissionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    appId: Schema_String.check(schemaPattern),
    grantPermissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PermissionInput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    revokePermissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PermissionInput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }),
);

export type UpdateQAppPermissionsInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly grantPermissions?: ReadonlyArray<PermissionInput>;
  readonly revokePermissions?: ReadonlyArray<PermissionInput>;
};

export const ListQAppSessionDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern),
      sessionArn: Schema_String,
      sessionData: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QAppSessionData)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListQAppSessionDataResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionData?: ReadonlyArray<QAppSessionData>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PermissionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Action,
    principal: PrincipalOutput,
  }).annotate({ identifier: "PermissionOutput" }),
);

export type PermissionOutput = {
  readonly action: Action;
  readonly principal: PrincipalOutput;
};

export const CardStatusMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CardStatus).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern)).annotate({
      identifier: "CardStatusMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CardStatusMap = Readonly<
  Record<typeof Schema_String.Type, CardStatus>
>;

export const PredictQAppInputOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        conversation: Schema_Array(ConversationMessage).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      }).annotate({ title: "conversation" }),
      Schema_Struct({
        problemStatement: Schema_String.check(Schema_isMaxCodePoints(10000)),
      }).annotate({ title: "problemStatement" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PredictQAppInputOptions" }),
);

export type PredictQAppInputOptions =
  | {
      readonly conversation: ReadonlyArray<ConversationMessage>;
    }
  | {
      readonly problemStatement: typeof Schema_String.Type;
    };

export const CardValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cardId: Schema_String.check(schemaPattern),
    value: Schema_String.check(Schema_isMaxCodePoints(40000)),
    submissionMutation: Schema_optionalKey(
      optionalRestJsonMember(SubmissionMutation),
    ),
  }).annotate({ identifier: "CardValue" }),
);

export type CardValue = {
  readonly cardId: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
  readonly submissionMutation?: SubmissionMutation;
};

export const AttributeFilter: Schema_Codec<AttributeFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      andAllFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<AttributeFilter> => AttributeFilter,
            ),
          ),
        ),
      ),
      orAllFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<AttributeFilter> => AttributeFilter,
            ),
          ),
        ),
      ),
      notFilter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend((): Schema_Codec<AttributeFilter> => AttributeFilter),
        ),
      ),
      equalsTo: Schema_optionalKey(optionalRestJsonMember(DocumentAttribute)),
      containsAll: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      containsAny: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      greaterThan: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      greaterThanOrEquals: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      lessThan: Schema_optionalKey(optionalRestJsonMember(DocumentAttribute)),
      lessThanOrEquals: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
    }).annotate({ identifier: "AttributeFilter" }),
  );

export type AttributeFilter = {
  readonly andAllFilters?: ReadonlyArray<AttributeFilter>;
  readonly orAllFilters?: ReadonlyArray<AttributeFilter>;
  readonly notFilter?: AttributeFilter;
  readonly equalsTo?: DocumentAttribute;
  readonly containsAll?: DocumentAttribute;
  readonly containsAny?: DocumentAttribute;
  readonly greaterThan?: DocumentAttribute;
  readonly greaterThanOrEquals?: DocumentAttribute;
  readonly lessThan?: DocumentAttribute;
  readonly lessThanOrEquals?: DocumentAttribute;
};

export const DescribeQAppPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PermissionOutput)),
      ),
    }),
  );

export type DescribeQAppPermissionsResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly appId?: typeof Schema_String.Type;
  readonly permissions?: ReadonlyArray<PermissionOutput>;
};

export const UpdateQAppPermissionsResponseContent =
  DescribeQAppPermissionsResponseContent;

export type UpdateQAppPermissionsResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly appId?: typeof Schema_String.Type;
  readonly permissions?: ReadonlyArray<PermissionOutput>;
};

export const GetQAppSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_String,
      sessionArn: Schema_String,
      sessionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      appVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      latestPublishedAppVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      status: ExecutionStatus,
      cardStatus: CardStatusMap,
      userIsHost: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type GetQAppSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionName?: typeof Schema_String.Type;
  readonly appVersion?: typeof Schema_Number.Type;
  readonly latestPublishedAppVersion?: typeof Schema_Number.Type;
  readonly status: ExecutionStatus;
  readonly cardStatus: CardStatusMap;
  readonly userIsHost?: typeof Schema_Boolean.Type;
};

export const PredictQAppInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    options: Schema_optionalKey(
      optionalRestJsonMember(PredictQAppInputOptions),
    ),
  }),
);

export type PredictQAppInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly options?: PredictQAppInputOptions;
};

export const StartQAppSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    appId: Schema_String.check(schemaPattern),
    appVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    initialValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CardValue).check(Schema_isMaxLength(20)),
      ),
    ),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartQAppSessionInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly initialValues?: ReadonlyArray<CardValue>;
  readonly sessionId?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdateQAppSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    sessionId: Schema_String.check(schemaPattern),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CardValue).check(Schema_isMaxLength(20)),
      ),
    ),
  }),
);

export type UpdateQAppSessionInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<CardValue>;
};

export const QQueryCardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    type: Schema_suspend((): Schema_Codec<CardType> => CardType).annotate({
      default: "q-query",
    }),
    prompt: Schema_String.check(Schema_isMaxCodePoints(50000)),
    outputSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<CardOutputSource> => CardOutputSource,
        ).annotate({ default: "approved-sources" }),
      ),
    ),
    attributeFilter: Schema_optionalKey(
      optionalRestJsonMember(AttributeFilter),
    ),
  }).annotate({ identifier: "QQueryCardInput" }),
);

export type QQueryCardInput = {
  readonly title: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: CardType;
  readonly prompt: typeof Schema_String.Type;
  readonly outputSource?: CardOutputSource;
  readonly attributeFilter?: AttributeFilter;
};

export const QQueryCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    dependencies: Schema_Array(Schema_String),
    type: CardType,
    prompt: Schema_String.check(Schema_isMaxCodePoints(50000)),
    outputSource: CardOutputSource,
    attributeFilter: Schema_optionalKey(
      optionalRestJsonMember(AttributeFilter),
    ),
    memoryReferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "QQueryCard" }),
);

export type QQueryCard = {
  readonly id: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly dependencies: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: CardType;
  readonly prompt: typeof Schema_String.Type;
  readonly outputSource: CardOutputSource;
  readonly attributeFilter?: AttributeFilter;
  readonly memoryReferences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        textInput: TextInputCardInput,
      }).annotate({ title: "textInput" }),
      Schema_Struct({
        qQuery: QQueryCardInput,
      }).annotate({ title: "qQuery" }),
      Schema_Struct({
        qPlugin: QPluginCardInput,
      }).annotate({ title: "qPlugin" }),
      Schema_Struct({
        fileUpload: FileUploadCardInput,
      }).annotate({ title: "fileUpload" }),
      Schema_Struct({
        formInput: FormInputCardInput,
      }).annotate({ title: "formInput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CardInput" }),
);

export type CardInput =
  | {
      readonly textInput: TextInputCardInput;
    }
  | {
      readonly qQuery: QQueryCardInput;
    }
  | {
      readonly qPlugin: QPluginCardInput;
    }
  | {
      readonly fileUpload: FileUploadCardInput;
    }
  | {
      readonly formInput: FormInputCardInput;
    };

export const Card = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        textInput: TextInputCard,
      }).annotate({ title: "textInput" }),
      Schema_Struct({
        qQuery: QQueryCard,
      }).annotate({ title: "qQuery" }),
      Schema_Struct({
        qPlugin: QPluginCard,
      }).annotate({ title: "qPlugin" }),
      Schema_Struct({
        fileUpload: FileUploadCard,
      }).annotate({ title: "fileUpload" }),
      Schema_Struct({
        formInput: FormInputCard,
      }).annotate({ title: "formInput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Card" }),
);

export type Card =
  | {
      readonly textInput: TextInputCard;
    }
  | {
      readonly qQuery: QQueryCard;
    }
  | {
      readonly qPlugin: QPluginCard;
    }
  | {
      readonly fileUpload: FileUploadCard;
    }
  | {
      readonly formInput: FormInputCard;
    };

export const AppDefinitionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cards: Schema_Array(CardInput).check(Schema_isMaxLength(20)),
    initialPrompt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10000)),
      ),
    ),
  }).annotate({ identifier: "AppDefinitionInput" }),
);

export type AppDefinitionInput = {
  readonly cards: ReadonlyArray<CardInput>;
  readonly initialPrompt?: typeof Schema_String.Type;
};

export const AppDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appDefinitionVersion: Schema_String,
    cards: Schema_Array(Card).check(Schema_isMaxLength(20)),
    canEdit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AppDefinition" }),
);

export type AppDefinition = {
  readonly appDefinitionVersion: typeof Schema_String.Type;
  readonly cards: ReadonlyArray<Card>;
  readonly canEdit?: typeof Schema_Boolean.Type;
};

export const CreateQAppInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    appDefinition: AppDefinitionInput,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateQAppInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly appDefinition: AppDefinitionInput;
  readonly tags?: TagMap;
};

export const UpdateQAppInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String,
    appId: Schema_String.check(schemaPattern),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    appDefinition: Schema_optionalKey(
      optionalRestJsonMember(AppDefinitionInput),
    ),
  }),
);

export type UpdateQAppInput = {
  readonly instanceId: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly appDefinition?: AppDefinitionInput;
};

export const PredictAppDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    appDefinition: AppDefinitionInput,
  }).annotate({ identifier: "PredictAppDefinition" }),
);

export type PredictAppDefinition = {
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly appDefinition: AppDefinitionInput;
};

export const GetQAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(schemaPattern),
    appArn: Schema_String,
    title: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    initialPrompt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10000)),
      ),
    ),
    appVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    status: AppStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    updatedBy: Schema_String,
    requiredCapabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AppRequiredCapability)),
    ),
    appDefinition: AppDefinition,
  }),
);

export type GetQAppResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly appArn: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly initialPrompt?: typeof Schema_String.Type;
  readonly appVersion: typeof Schema_Number.Type;
  readonly status: AppStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly updatedBy: typeof Schema_String.Type;
  readonly requiredCapabilities?: ReadonlyArray<AppRequiredCapability>;
  readonly appDefinition: AppDefinition;
};

export const PredictQAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    app: PredictAppDefinition,
    problemStatement: Schema_String,
  }),
);

export type PredictQAppResponseContent = {
  readonly app: PredictAppDefinition;
  readonly problemStatement: typeof Schema_String.Type;
};
