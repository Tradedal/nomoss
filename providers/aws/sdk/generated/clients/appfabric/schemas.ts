// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.+$|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.!#$%&\u2019*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[-a-zA-Z0-9-._~:/?#@!$&'()*+,;=]+$",
      "u",
    ),
  ),
);

export const BatchGetUserAccessTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      taskIdList: Schema_Array(Schema_String.check(schemaPattern_2)).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
);

export type BatchGetUserAccessTasksRequest =
  typeof BatchGetUserAccessTasksRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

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

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteAppAuthorizationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      appAuthorizationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
    }),
);

export type DeleteAppAuthorizationRequest =
  typeof DeleteAppAuthorizationRequest.Type;

export const DeleteAppBundleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appBundleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
  }),
);

export type DeleteAppBundleRequest = typeof DeleteAppBundleRequest.Type;

export const DeleteIngestionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appBundleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    ingestionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
  }),
);

export type DeleteIngestionRequest = typeof DeleteIngestionRequest.Type;

export const DeleteIngestionDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ingestionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ingestionDestinationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
    }),
  );

export type DeleteIngestionDestinationRequest =
  typeof DeleteIngestionDestinationRequest.Type;

export const GetAppAuthorizationRequest = DeleteAppAuthorizationRequest;

export type GetAppAuthorizationRequest = typeof GetAppAuthorizationRequest.Type;

export const GetAppBundleRequest = DeleteAppBundleRequest;

export type GetAppBundleRequest = typeof GetAppBundleRequest.Type;

export const GetIngestionRequest = DeleteIngestionRequest;

export type GetIngestionRequest = typeof GetIngestionRequest.Type;

export const GetIngestionDestinationRequest = DeleteIngestionDestinationRequest;

export type GetIngestionDestinationRequest =
  typeof GetIngestionDestinationRequest.Type;

export const ListAppAuthorizationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListAppAuthorizationsRequest =
  typeof ListAppAuthorizationsRequest.Type;

export const ListAppBundlesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListAppBundlesRequest = typeof ListAppBundlesRequest.Type;

export const ListIngestionDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ingestionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIngestionDestinationsRequest =
  typeof ListIngestionDestinationsRequest.Type;

export const ListIngestionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appBundleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIngestionsRequest = typeof ListIngestionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartIngestionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    appBundleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
  }),
);

export type StartIngestionRequest = typeof StartIngestionRequest.Type;

export const StartUserAccessTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      email: Schema_String.annotate({ format: "password" }).check(
        Schema_isMaxCodePoints(320),
        schemaPattern_4,
      ),
    }),
);

export type StartUserAccessTasksRequest =
  typeof StartUserAccessTasksRequest.Type;

export const StopIngestionRequest = StartIngestionRequest;

export type StopIngestionRequest = typeof StopIngestionRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    redirectUri: Schema_String.check(
      Schema_isMaxCodePoints(1024),
      schemaPattern_5,
    ),
    code: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "AuthRequest" }),
);

export type AuthRequest = typeof AuthRequest.Type;

export const Tenant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tenantIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    tenantDisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "Tenant" }),
);

export type Tenant = typeof Tenant.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AppBundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    customerManagedKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AppBundle" }),
);

export type AppBundle = typeof AppBundle.Type;

export const IngestionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionType" }),
);

export type IngestionType = typeof IngestionType.Type;

export const AppBundleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "AppBundleSummary" }),
);

export type AppBundleSummary = typeof AppBundleSummary.Type;

export const IngestionDestinationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_3,
      ),
    }).annotate({ identifier: "IngestionDestinationSummary" }),
);

export type IngestionDestinationSummary =
  typeof IngestionDestinationSummary.Type;

export const ResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResultStatus" }),
);

export type ResultStatus = typeof ResultStatus.Type;

export const TaskError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TaskError" }),
);

export type TaskError = typeof TaskError.Type;

export const AppAuthorizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppAuthorizationStatus" }),
);

export type AppAuthorizationStatus = typeof AppAuthorizationStatus.Type;

export const Oauth2Credential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    clientSecret: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "Oauth2Credential" }),
);

export type Oauth2Credential = typeof Oauth2Credential.Type;

export const ApiKeyCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiKey: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "ApiKeyCredential" }),
);

export type ApiKeyCredential = typeof ApiKeyCredential.Type;

export const Persona = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Persona" }),
);

export type Persona = typeof Persona.Type;

export const IngestionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionState" }),
);

export type IngestionState = typeof IngestionState.Type;

export const IngestionDestinationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionDestinationStatus" }),
);

export type IngestionDestinationStatus = typeof IngestionDestinationStatus.Type;

export const Schema1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Schema" }),
);

export type Schema1 = typeof Schema1.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Format.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(120)),
      ),
    ),
  }).annotate({ identifier: "S3Bucket" }),
);

export type S3Bucket = typeof S3Bucket.Type;

export const FirehoseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "FirehoseStream" }),
);

export type FirehoseStream = typeof FirehoseStream.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ConnectAppAuthorizationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      appAuthorizationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      authRequest: Schema_optionalKey(optionalRestJsonMember(AuthRequest)),
    }),
);

export type ConnectAppAuthorizationRequest =
  typeof ConnectAppAuthorizationRequest.Type;

export const CreateAppBundleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    customerManagedKeyIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateAppBundleRequest = typeof CreateAppBundleRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAppBundleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundle: AppBundle,
    }),
);

export type CreateAppBundleResponseContent =
  typeof CreateAppBundleResponseContent.Type;

export const GetAppBundleResponseContent = CreateAppBundleResponseContent;

export type GetAppBundleResponseContent =
  typeof GetAppBundleResponseContent.Type;

export const CreateIngestionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appBundleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    app: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    tenantId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    ingestionType: IngestionType,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateIngestionRequest = typeof CreateIngestionRequest.Type;

export const ListAppBundlesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleSummaryList: Schema_Array(AppBundleSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListAppBundlesResponseContent =
  typeof ListAppBundlesResponseContent.Type;

export const ListIngestionDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ingestionDestinations: Schema_Array(IngestionDestinationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIngestionDestinationsResponseContent =
  typeof ListIngestionDestinationsResponseContent.Type;

export const UserAccessResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    app: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    tenantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tenantDisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    taskId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    resultStatus: Schema_optionalKey(optionalRestJsonMember(ResultStatus)),
    email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(320),
          schemaPattern_4,
        ),
      ),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    userFullName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    userFirstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    userLastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    userStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskError: Schema_optionalKey(optionalRestJsonMember(TaskError)),
  }).annotate({ identifier: "UserAccessResultItem" }),
);

export type UserAccessResultItem = typeof UserAccessResultItem.Type;

export const UserAccessTaskItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    app: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    tenantId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    taskId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(TaskError)),
  }).annotate({ identifier: "UserAccessTaskItem" }),
);

export type UserAccessTaskItem = typeof UserAccessTaskItem.Type;

export const AppAuthorizationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appAuthorizationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    appBundleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    app: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    tenant: Tenant,
    status: AppAuthorizationStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AppAuthorizationSummary" }),
);

export type AppAuthorizationSummary = typeof AppAuthorizationSummary.Type;

export const Credential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        oauth2Credential: Oauth2Credential,
      }).annotate({ title: "oauth2Credential" }),
      Schema_Struct({
        apiKeyCredential: ApiKeyCredential,
      }).annotate({ title: "apiKeyCredential" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Credential" }),
);

export type Credential = typeof Credential.Type;

export const AppAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appAuthorizationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    appBundleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    app: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    tenant: Tenant,
    authType: AuthType,
    status: AppAuthorizationStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    persona: Schema_optionalKey(optionalRestJsonMember(Persona)),
    authUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AppAuthorization" }),
);

export type AppAuthorization = typeof AppAuthorization.Type;

export const Ingestion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    appBundleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    app: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    tenantId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    state: IngestionState,
    ingestionType: IngestionType,
  }).annotate({ identifier: "Ingestion" }),
);

export type Ingestion = typeof Ingestion.Type;

export const IngestionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    app: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    tenantId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    state: IngestionState,
  }).annotate({ identifier: "IngestionSummary" }),
);

export type IngestionSummary = typeof IngestionSummary.Type;

export const AuditLogProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schema: Schema1,
      format: Format,
    }).annotate({ identifier: "AuditLogProcessingConfiguration" }),
);

export type AuditLogProcessingConfiguration =
  typeof AuditLogProcessingConfiguration.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Bucket: S3Bucket,
      }).annotate({ title: "s3Bucket" }),
      Schema_Struct({
        firehoseStream: FirehoseStream,
      }).annotate({ title: "firehoseStream" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const BatchGetUserAccessTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessResultsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserAccessResultItem)),
      ),
    }),
  );

export type BatchGetUserAccessTasksResponseContent =
  typeof BatchGetUserAccessTasksResponseContent.Type;

export const StartUserAccessTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessTasksList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserAccessTaskItem)),
      ),
    }),
  );

export type StartUserAccessTasksResponseContent =
  typeof StartUserAccessTasksResponseContent.Type;

export const ConnectAppAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appAuthorizationSummary: AppAuthorizationSummary,
    }),
  );

export type ConnectAppAuthorizationResponseContent =
  typeof ConnectAppAuthorizationResponseContent.Type;

export const ListAppAuthorizationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appAuthorizationSummaryList: Schema_Array(AppAuthorizationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListAppAuthorizationsResponseContent =
  typeof ListAppAuthorizationsResponseContent.Type;

export const CreateAppAuthorizationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      app: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      credential: Credential,
      tenant: Tenant,
      authType: AuthType,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
);

export type CreateAppAuthorizationRequest =
  typeof CreateAppAuthorizationRequest.Type;

export const UpdateAppAuthorizationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      appAuthorizationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      credential: Schema_optionalKey(optionalRestJsonMember(Credential)),
      tenant: Schema_optionalKey(optionalRestJsonMember(Tenant)),
    }),
);

export type UpdateAppAuthorizationRequest =
  typeof UpdateAppAuthorizationRequest.Type;

export const CreateAppAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appAuthorization: AppAuthorization,
    }),
  );

export type CreateAppAuthorizationResponseContent =
  typeof CreateAppAuthorizationResponseContent.Type;

export const GetAppAuthorizationResponseContent =
  CreateAppAuthorizationResponseContent;

export type GetAppAuthorizationResponseContent =
  typeof GetAppAuthorizationResponseContent.Type;

export const UpdateAppAuthorizationResponseContent =
  CreateAppAuthorizationResponseContent;

export type UpdateAppAuthorizationResponseContent =
  typeof UpdateAppAuthorizationResponseContent.Type;

export const CreateIngestionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ingestion: Ingestion,
    }),
);

export type CreateIngestionResponseContent =
  typeof CreateIngestionResponseContent.Type;

export const GetIngestionResponseContent = CreateIngestionResponseContent;

export type GetIngestionResponseContent =
  typeof GetIngestionResponseContent.Type;

export const ListIngestionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ingestions: Schema_Array(IngestionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListIngestionsResponseContent =
  typeof ListIngestionsResponseContent.Type;

export const ProcessingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        auditLog: AuditLogProcessingConfiguration,
      }).annotate({ title: "auditLog" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProcessingConfiguration" }),
);

export type ProcessingConfiguration = typeof ProcessingConfiguration.Type;

export const AuditLogDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destination: Destination,
    }).annotate({ identifier: "AuditLogDestinationConfiguration" }),
  );

export type AuditLogDestinationConfiguration =
  typeof AuditLogDestinationConfiguration.Type;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        auditLog: AuditLogDestinationConfiguration,
      }).annotate({ title: "auditLog" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = typeof DestinationConfiguration.Type;

export const CreateIngestionDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ingestionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      processingConfiguration: ProcessingConfiguration,
      destinationConfiguration: DestinationConfiguration,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type CreateIngestionDestinationRequest =
  typeof CreateIngestionDestinationRequest.Type;

export const UpdateIngestionDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appBundleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ingestionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ingestionDestinationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      destinationConfiguration: DestinationConfiguration,
    }),
  );

export type UpdateIngestionDestinationRequest =
  typeof UpdateIngestionDestinationRequest.Type;

export const IngestionDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    ingestionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    processingConfiguration: ProcessingConfiguration,
    destinationConfiguration: DestinationConfiguration,
    status: Schema_optionalKey(
      optionalRestJsonMember(IngestionDestinationStatus),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IngestionDestination" }),
);

export type IngestionDestination = typeof IngestionDestination.Type;

export const CreateIngestionDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ingestionDestination: IngestionDestination,
    }),
  );

export type CreateIngestionDestinationResponseContent =
  typeof CreateIngestionDestinationResponseContent.Type;

export const GetIngestionDestinationResponseContent =
  CreateIngestionDestinationResponseContent;

export type GetIngestionDestinationResponseContent =
  typeof GetIngestionDestinationResponseContent.Type;

export const UpdateIngestionDestinationResponseContent =
  CreateIngestionDestinationResponseContent;

export type UpdateIngestionDestinationResponseContent =
  typeof UpdateIngestionDestinationResponseContent.Type;
