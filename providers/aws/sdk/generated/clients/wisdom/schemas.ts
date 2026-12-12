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
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s_.,-]+", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(application\\/x\\.quickresponse;format=(plain|markdown))$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(text\\/(plain|html|csv))|(application\\/(pdf|vnd\\.openxmlformats-officedocument\\.wordprocessingml\\.document))|(application\\/x\\.wisdom-json;source=(salesforce|servicenow|zendesk))$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+?:[a-z-]+?:[a-z0-9-]*?:([0-9]{12})?:[a-zA-Z0-9-:/]+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAssistantRequest = typeof DeleteAssistantRequest.Type;

export const DeleteAssistantAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assistantAssociationId: Schema_String.check(schemaPattern_2),
      assistantId: Schema_String.check(schemaPattern_2),
    }),
  );

export type DeleteAssistantAssociationRequest =
  typeof DeleteAssistantAssociationRequest.Type;

export const DeleteContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    contentId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteContentRequest = typeof DeleteContentRequest.Type;

export const DeleteImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    importJobId: Schema_String.check(schemaPattern_4),
  }),
);

export type DeleteImportJobRequest = typeof DeleteImportJobRequest.Type;

export const DeleteKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteKnowledgeBaseRequest = typeof DeleteKnowledgeBaseRequest.Type;

export const DeleteQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    quickResponseId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteQuickResponseRequest = typeof DeleteQuickResponseRequest.Type;

export const GetAssistantRequest = DeleteAssistantRequest;

export type GetAssistantRequest = typeof GetAssistantRequest.Type;

export const GetAssistantAssociationRequest = DeleteAssistantAssociationRequest;

export type GetAssistantAssociationRequest =
  typeof GetAssistantAssociationRequest.Type;

export const GetContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentId: Schema_String.check(schemaPattern_2),
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetContentRequest = typeof GetContentRequest.Type;

export const GetContentSummaryRequest = GetContentRequest;

export type GetContentSummaryRequest = typeof GetContentSummaryRequest.Type;

export const GetImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importJobId: Schema_String.check(schemaPattern_4),
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetImportJobRequest = typeof GetImportJobRequest.Type;

export const GetKnowledgeBaseRequest = DeleteKnowledgeBaseRequest;

export type GetKnowledgeBaseRequest = typeof GetKnowledgeBaseRequest.Type;

export const GetQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quickResponseId: Schema_String.check(schemaPattern_2),
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetQuickResponseRequest = typeof GetQuickResponseRequest.Type;

export const GetRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantId: Schema_String.check(schemaPattern_2),
    sessionId: Schema_String.check(schemaPattern_2),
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
    waitTimeSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
  }),
);

export type GetRecommendationsRequest = typeof GetRecommendationsRequest.Type;

export const GetSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantId: Schema_String.check(schemaPattern_2),
    sessionId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetSessionRequest = typeof GetSessionRequest.Type;

export const ListAssistantAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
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
      assistantId: Schema_String.check(schemaPattern_2),
    }),
  );

export type ListAssistantAssociationsRequest =
  typeof ListAssistantAssociationsRequest.Type;

export const ListAssistantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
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
  }),
);

export type ListAssistantsRequest = typeof ListAssistantsRequest.Type;

export const ListContentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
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
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
  }),
);

export type ListContentsRequest = typeof ListContentsRequest.Type;

export const ListImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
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
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
  }),
);

export type ListImportJobsRequest = typeof ListImportJobsRequest.Type;

export const ListKnowledgeBasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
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
  }),
);

export type ListKnowledgeBasesRequest = typeof ListKnowledgeBasesRequest.Type;

export const ListQuickResponsesRequest = ListImportJobsRequest;

export type ListQuickResponsesRequest = typeof ListQuickResponsesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_5),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const NotifyRecommendationsReceivedRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assistantId: Schema_String.check(schemaPattern_2),
      sessionId: Schema_String.check(schemaPattern_2),
      recommendationIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type NotifyRecommendationsReceivedRequest =
  typeof NotifyRecommendationsReceivedRequest.Type;

export const QueryAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantId: Schema_String.check(schemaPattern_2),
    queryText: Schema_String.annotate({ format: "password" }),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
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
  }),
);

export type QueryAssistantRequest = typeof QueryAssistantRequest.Type;

export const RequestTimeoutException = AccessDeniedException;

export type RequestTimeoutException = typeof RequestTimeoutException.Type;

export const RemoveKnowledgeBaseTemplateUriRequest = DeleteKnowledgeBaseRequest;

export type RemoveKnowledgeBaseTemplateUriRequest =
  typeof RemoveKnowledgeBaseTemplateUriRequest.Type;

export const StartContentUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    contentType: Schema_String.check(schemaPattern_6),
    presignedUrlTimeToLive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
  }),
);

export type StartContentUploadRequest = typeof StartContentUploadRequest.Type;

export const TooManyTagsException = ResourceNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_5),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const PreconditionFailedException = AccessDeniedException;

export type PreconditionFailedException =
  typeof PreconditionFailedException.Type;

export const UpdateKnowledgeBaseTemplateUriRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern_2),
      templateUri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
      ),
    }),
  );

export type UpdateKnowledgeBaseTemplateUriRequest =
  typeof UpdateKnowledgeBaseTemplateUriRequest.Type;

export const AssistantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssistantType" }),
);

export type AssistantType = typeof AssistantType.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  );

export type ServerSideEncryptionConfiguration =
  typeof ServerSideEncryptionConfiguration.Type;

export const AssociationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationType" }),
);

export type AssociationType = typeof AssociationType.Type;

export const AssistantAssociationInputData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          knowledgeBaseId: Schema_String.check(schemaPattern_4),
        }).annotate({ title: "knowledgeBaseId" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AssistantAssociationInputData" }),
);

export type AssistantAssociationInputData =
  typeof AssistantAssociationInputData.Type;

export const ContentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ).annotate({
      identifier: "ContentMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContentMetadata = typeof ContentMetadata.Type;

export const KnowledgeBaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseType" }),
);

export type KnowledgeBaseType = typeof KnowledgeBaseType.Type;

export const RenderingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "RenderingConfiguration" }),
);

export type RenderingConfiguration = typeof RenderingConfiguration.Type;

export const QuickResponseDataProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        content: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "content" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QuickResponseDataProvider" }),
);

export type QuickResponseDataProvider = typeof QuickResponseDataProvider.Type;

export const GroupingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteria: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GroupingConfiguration" }),
);

export type GroupingConfiguration = typeof GroupingConfiguration.Type;

export const NotifyRecommendationsReceivedError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "NotifyRecommendationsReceivedError" }),
  );

export type NotifyRecommendationsReceivedError =
  typeof NotifyRecommendationsReceivedError.Type;

export const ContactAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ContactAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContactAttributes = typeof ContactAttributes.Type;

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_4),
    sessionArn: Schema_String.check(schemaPattern_5),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_5),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = typeof SessionSummary.Type;

export const Headers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ).annotate({
      identifier: "Headers",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Headers = typeof Headers.Type;

export const ImportJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportJobType" }),
);

export type ImportJobType = typeof ImportJobType.Type;

export const AssistantStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssistantStatus" }),
);

export type AssistantStatus = typeof AssistantStatus.Type;

export const AssistantIntegrationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      topicIntegrationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "AssistantIntegrationConfiguration" }),
  );

export type AssistantIntegrationConfiguration =
  typeof AssistantIntegrationConfiguration.Type;

export const ContentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentStatus" }),
);

export type ContentStatus = typeof ContentStatus.Type;

export const AppIntegrationsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appIntegrationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      objectFields: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "AppIntegrationsConfiguration" }),
);

export type AppIntegrationsConfiguration =
  typeof AppIntegrationsConfiguration.Type;

export const KnowledgeBaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseStatus" }),
);

export type KnowledgeBaseStatus = typeof KnowledgeBaseStatus.Type;

export const QuickResponseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuickResponseStatus" }),
);

export type QuickResponseStatus = typeof QuickResponseStatus.Type;

export const SessionIntegrationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      topicIntegrationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "SessionIntegrationConfiguration" }),
);

export type SessionIntegrationConfiguration =
  typeof SessionIntegrationConfiguration.Type;

export const ImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportJobStatus" }),
);

export type ImportJobStatus = typeof ImportJobStatus.Type;

export const RelevanceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelevanceLevel" }),
);

export type RelevanceLevel = typeof RelevanceLevel.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const RecommendationTriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationTriggerType" }),
);

export type RecommendationTriggerType = typeof RecommendationTriggerType.Type;

export const RecommendationSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationSourceType" }),
);

export type RecommendationSourceType = typeof RecommendationSourceType.Type;

export const ExternalSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalSource" }),
);

export type ExternalSource = typeof ExternalSource.Type;

export const KnowledgeBaseAssociationData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      knowledgeBaseId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      knowledgeBaseArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }).annotate({ identifier: "KnowledgeBaseAssociationData" }),
);

export type KnowledgeBaseAssociationData =
  typeof KnowledgeBaseAssociationData.Type;

export const QuickResponseContentProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          content: Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        }).annotate({ title: "content" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "QuickResponseContentProvider" }),
);

export type QuickResponseContentProvider =
  typeof QuickResponseContentProvider.Type;

export const ContentReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    knowledgeBaseId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    contentArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    contentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "ContentReference" }),
);

export type ContentReference = typeof ContentReference.Type;

export const QueryRecommendationTriggerData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "QueryRecommendationTriggerData" }),
);

export type QueryRecommendationTriggerData =
  typeof QueryRecommendationTriggerData.Type;

export const FilterField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterField" }),
);

export type FilterField = typeof FilterField.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof FilterOperator.Type;

export const QuickResponseQueryOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuickResponseQueryOperator" }),
);

export type QuickResponseQueryOperator = typeof QuickResponseQueryOperator.Type;

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Priority" }),
);

export type Priority = typeof Priority.Type;

export const QuickResponseFilterOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "QuickResponseFilterOperator" }),
);

export type QuickResponseFilterOperator =
  typeof QuickResponseFilterOperator.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Order" }),
);

export type Order = typeof Order.Type;

export const ConnectConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectConfiguration" }),
);

export type ConnectConfiguration = typeof ConnectConfiguration.Type;

export const Highlight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    beginOffsetInclusive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    endOffsetExclusive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Highlight" }),
);

export type Highlight = typeof Highlight.Type;

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateSessionRequest = typeof CreateSessionRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_5),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    type: AssistantType,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    serverSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
  }),
);

export type CreateAssistantRequest = typeof CreateAssistantRequest.Type;

export const CreateAssistantAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assistantId: Schema_String.check(schemaPattern_2),
      associationType: AssociationType,
      association: AssistantAssociationInputData,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateAssistantAssociationRequest =
  typeof CreateAssistantAssociationRequest.Type;

export const CreateContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    overrideLinkOutUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(ContentMetadata)),
    uploadId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1200),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateContentRequest = typeof CreateContentRequest.Type;

export const UpdateContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    contentId: Schema_String.check(schemaPattern_2),
    revisionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    overrideLinkOutUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    removeOverrideLinkOutUri: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(ContentMetadata)),
    uploadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1200),
        ),
      ),
    ),
  }),
);

export type UpdateContentRequest = typeof UpdateContentRequest.Type;

export const CreateQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
    ),
    content: QuickResponseDataProvider,
    contentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    shortcutKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(10)),
      ),
    ),
    isActive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(5),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateQuickResponseRequest = typeof CreateQuickResponseRequest.Type;

export const UpdateQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    quickResponseId: Schema_String.check(schemaPattern_2),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(40)),
      ),
    ),
    content: Schema_optionalKey(
      optionalRestJsonMember(QuickResponseDataProvider),
    ),
    contentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    removeGroupingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    removeDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    shortcutKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(10)),
      ),
    ),
    removeShortcutKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    isActive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(5),
        ),
      ),
    ),
  }),
);

export type UpdateQuickResponseRequest = typeof UpdateQuickResponseRequest.Type;

export const NotifyRecommendationsReceivedResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NotifyRecommendationsReceivedError),
        ),
      ),
    }),
  );

export type NotifyRecommendationsReceivedResponseContent =
  typeof NotifyRecommendationsReceivedResponseContent.Type;

export const SearchSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionSummaries: Schema_Array(SessionSummary),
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

export type SearchSessionsResponseContent =
  typeof SearchSessionsResponseContent.Type;

export const StartContentUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      uploadId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1200),
      ),
      url: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
      ),
      urlExpiry: Schema_Number.check(Schema_isFinite()),
      headersToInclude: Headers,
    }),
  );

export type StartContentUploadResponseContent =
  typeof StartContentUploadResponseContent.Type;

export const AssistantData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_5),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    type: AssistantType,
    status: AssistantStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    serverSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    integrationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AssistantIntegrationConfiguration),
    ),
  }).annotate({ identifier: "AssistantData" }),
);

export type AssistantData = typeof AssistantData.Type;

export const AssistantSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_5),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    type: AssistantType,
    status: AssistantStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    serverSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    integrationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AssistantIntegrationConfiguration),
    ),
  }).annotate({ identifier: "AssistantSummary" }),
);

export type AssistantSummary = typeof AssistantSummary.Type;

export const ContentData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentArn: Schema_String.check(schemaPattern_5),
    contentId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    revisionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    contentType: Schema_String.check(schemaPattern_6),
    status: ContentStatus,
    metadata: ContentMetadata,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    linkOutUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    url: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    urlExpiry: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ContentData" }),
);

export type ContentData = typeof ContentData.Type;

export const ContentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentArn: Schema_String.check(schemaPattern_5),
    contentId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    revisionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    contentType: Schema_String.check(schemaPattern_6),
    status: ContentStatus,
    metadata: ContentMetadata,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "ContentSummary" }),
);

export type ContentSummary = typeof ContentSummary.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        appIntegrations: AppIntegrationsConfiguration,
      }).annotate({ title: "appIntegrations" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const QuickResponseSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quickResponseArn: Schema_String.check(schemaPattern_5),
    quickResponseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
    ),
    contentType: Schema_String.check(schemaPattern_3),
    status: QuickResponseStatus,
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    lastModifiedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    isActive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "QuickResponseSummary" }),
);

export type QuickResponseSummary = typeof QuickResponseSummary.Type;

export const SessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionArn: Schema_String.check(schemaPattern_5),
    sessionId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    integrationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SessionIntegrationConfiguration),
    ),
  }).annotate({ identifier: "SessionData" }),
);

export type SessionData = typeof SessionData.Type;

export const AssistantAssociationOutputData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          knowledgeBaseAssociation: KnowledgeBaseAssociationData,
        }).annotate({ title: "knowledgeBaseAssociation" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AssistantAssociationOutputData" }),
);

export type AssistantAssociationOutputData =
  typeof AssistantAssociationOutputData.Type;

export const QuickResponseContents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    plainText: Schema_optionalKey(
      optionalRestJsonMember(QuickResponseContentProvider),
    ),
    markdown: Schema_optionalKey(
      optionalRestJsonMember(QuickResponseContentProvider),
    ),
  }).annotate({ identifier: "QuickResponseContents" }),
);

export type QuickResponseContents = typeof QuickResponseContents.Type;

export const RecommendationTriggerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        query: QueryRecommendationTriggerData,
      }).annotate({ title: "query" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RecommendationTriggerData" }),
);

export type RecommendationTriggerData = typeof RecommendationTriggerData.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: FilterField,
    operator: FilterOperator,
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const QuickResponseQueryField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    operator: QuickResponseQueryOperator,
    allowFuzziness: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    priority: Schema_optionalKey(optionalRestJsonMember(Priority)),
  }).annotate({ identifier: "QuickResponseQueryField" }),
);

export type QuickResponseQueryField = typeof QuickResponseQueryField.Type;

export const QuickResponseFilterField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    operator: QuickResponseFilterOperator,
    includeNoExistence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "QuickResponseFilterField" }),
);

export type QuickResponseFilterField = typeof QuickResponseFilterField.Type;

export const QuickResponseOrderField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    order: Schema_optionalKey(optionalRestJsonMember(Order)),
  }).annotate({ identifier: "QuickResponseOrderField" }),
);

export type QuickResponseOrderField = typeof QuickResponseOrderField.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        connectConfiguration: ConnectConfiguration,
      }).annotate({ title: "connectConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Configuration" }),
);

export type Configuration = typeof Configuration.Type;

export const DocumentText = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    highlights: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Highlight)),
    ),
  }).annotate({ identifier: "DocumentText" }),
);

export type DocumentText = typeof DocumentText.Type;

export const CreateAssistantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assistant: Schema_optionalKey(optionalRestJsonMember(AssistantData)),
    }),
);

export type CreateAssistantResponseContent =
  typeof CreateAssistantResponseContent.Type;

export const GetAssistantResponseContent = CreateAssistantResponseContent;

export type GetAssistantResponseContent =
  typeof GetAssistantResponseContent.Type;

export const ListAssistantsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assistantSummaries: Schema_Array(AssistantSummary),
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

export type ListAssistantsResponseContent =
  typeof ListAssistantsResponseContent.Type;

export const CreateContentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      content: Schema_optionalKey(optionalRestJsonMember(ContentData)),
    }),
);

export type CreateContentResponseContent =
  typeof CreateContentResponseContent.Type;

export const GetContentResponseContent = CreateContentResponseContent;

export type GetContentResponseContent = typeof GetContentResponseContent.Type;

export const UpdateContentResponseContent = CreateContentResponseContent;

export type UpdateContentResponseContent =
  typeof UpdateContentResponseContent.Type;

export const GetContentSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contentSummary: Schema_optionalKey(
        optionalRestJsonMember(ContentSummary),
      ),
    }),
  );

export type GetContentSummaryResponseContent =
  typeof GetContentSummaryResponseContent.Type;

export const ListContentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentSummaries: Schema_Array(ContentSummary),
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

export type ListContentsResponseContent =
  typeof ListContentsResponseContent.Type;

export const SearchContentResponseContent = ListContentsResponseContent;

export type SearchContentResponseContent =
  typeof SearchContentResponseContent.Type;

export const CreateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    knowledgeBaseType: KnowledgeBaseType,
    sourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SourceConfiguration),
    ),
    renderingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RenderingConfiguration),
    ),
    serverSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateKnowledgeBaseRequest = typeof CreateKnowledgeBaseRequest.Type;

export const KnowledgeBaseData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    knowledgeBaseType: KnowledgeBaseType,
    status: KnowledgeBaseStatus,
    lastContentModificationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SourceConfiguration),
    ),
    renderingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RenderingConfiguration),
    ),
    serverSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "KnowledgeBaseData" }),
);

export type KnowledgeBaseData = typeof KnowledgeBaseData.Type;

export const KnowledgeBaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    knowledgeBaseType: KnowledgeBaseType,
    status: KnowledgeBaseStatus,
    sourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SourceConfiguration),
    ),
    renderingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RenderingConfiguration),
    ),
    serverSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "KnowledgeBaseSummary" }),
);

export type KnowledgeBaseSummary = typeof KnowledgeBaseSummary.Type;

export const ListQuickResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      quickResponseSummaries: Schema_Array(QuickResponseSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListQuickResponsesResponseContent =
  typeof ListQuickResponsesResponseContent.Type;

export const CreateSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      session: Schema_optionalKey(optionalRestJsonMember(SessionData)),
    }),
);

export type CreateSessionResponseContent =
  typeof CreateSessionResponseContent.Type;

export const GetSessionResponseContent = CreateSessionResponseContent;

export type GetSessionResponseContent = typeof GetSessionResponseContent.Type;

export const AssistantAssociationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assistantAssociationId: Schema_String.check(schemaPattern_4),
    assistantAssociationArn: Schema_String.check(schemaPattern_5),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_5),
    associationType: AssociationType,
    associationData: AssistantAssociationOutputData,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AssistantAssociationData" }),
);

export type AssistantAssociationData = typeof AssistantAssociationData.Type;

export const AssistantAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assistantAssociationId: Schema_String.check(schemaPattern_4),
      assistantAssociationArn: Schema_String.check(schemaPattern_5),
      assistantId: Schema_String.check(schemaPattern_4),
      assistantArn: Schema_String.check(schemaPattern_5),
      associationType: AssociationType,
      associationData: AssistantAssociationOutputData,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "AssistantAssociationSummary" }),
);

export type AssistantAssociationSummary =
  typeof AssistantAssociationSummary.Type;

export const QuickResponseData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    quickResponseArn: Schema_String.check(schemaPattern_5),
    quickResponseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
    ),
    contentType: Schema_String.check(schemaPattern_3),
    status: QuickResponseStatus,
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    contents: Schema_optionalKey(optionalRestJsonMember(QuickResponseContents)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    groupingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    shortcutKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(10)),
      ),
    ),
    lastModifiedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    isActive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(5),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "QuickResponseData" }),
);

export type QuickResponseData = typeof QuickResponseData.Type;

export const QuickResponseSearchResultData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      quickResponseArn: Schema_String.check(schemaPattern_5),
      quickResponseId: Schema_String.check(schemaPattern_4),
      knowledgeBaseArn: Schema_String.check(schemaPattern_5),
      knowledgeBaseId: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
      ),
      contentType: Schema_String.check(schemaPattern_3),
      status: QuickResponseStatus,
      contents: QuickResponseContents,
      createdTime: Schema_Number.check(Schema_isFinite()),
      lastModifiedTime: Schema_Number.check(Schema_isFinite()),
      isActive: Schema_Boolean,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      groupingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GroupingConfiguration),
      ),
      shortcutKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
          ),
        ),
      ),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      channels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(10),
            ),
          ).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(5),
          ),
        ),
      ),
      attributesNotInterpolated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String)
            .annotate({ format: "password" })
            .check(
              Schema_isUnique().annotate({
                expected: "an array with unique items",
              }),
            ),
        ),
      ),
      attributesInterpolated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String)
            .annotate({ format: "password" })
            .check(
              Schema_isUnique().annotate({
                expected: "an array with unique items",
              }),
            ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "QuickResponseSearchResultData" }),
);

export type QuickResponseSearchResultData =
  typeof QuickResponseSearchResultData.Type;

export const RecommendationTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_4),
    type: RecommendationTriggerType,
    source: RecommendationSourceType,
    data: RecommendationTriggerData,
    recommendationIds: Schema_Array(Schema_String).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
  }).annotate({ identifier: "RecommendationTrigger" }),
);

export type RecommendationTrigger = typeof RecommendationTrigger.Type;

export const SearchExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_Array(Filter),
  }).annotate({ identifier: "SearchExpression" }),
);

export type SearchExpression = typeof SearchExpression.Type;

export const QuickResponseSearchExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(QuickResponseQueryField).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(4),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(QuickResponseFilterField).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      orderOnField: Schema_optionalKey(
        optionalRestJsonMember(QuickResponseOrderField),
      ),
    }).annotate({ identifier: "QuickResponseSearchExpression" }),
);

export type QuickResponseSearchExpression =
  typeof QuickResponseSearchExpression.Type;

export const ExternalSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: ExternalSource,
      configuration: Configuration,
    }).annotate({ identifier: "ExternalSourceConfiguration" }),
);

export type ExternalSourceConfiguration =
  typeof ExternalSourceConfiguration.Type;

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentReference: ContentReference,
    title: Schema_optionalKey(optionalRestJsonMember(DocumentText)),
    excerpt: Schema_optionalKey(optionalRestJsonMember(DocumentText)),
  }).annotate({ identifier: "Document" }),
);

export type Document = typeof Document.Type;

export const CreateKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      knowledgeBase: Schema_optionalKey(
        optionalRestJsonMember(KnowledgeBaseData),
      ),
    }),
  );

export type CreateKnowledgeBaseResponseContent =
  typeof CreateKnowledgeBaseResponseContent.Type;

export const GetKnowledgeBaseResponseContent =
  CreateKnowledgeBaseResponseContent;

export type GetKnowledgeBaseResponseContent =
  typeof GetKnowledgeBaseResponseContent.Type;

export const UpdateKnowledgeBaseTemplateUriResponseContent =
  CreateKnowledgeBaseResponseContent;

export type UpdateKnowledgeBaseTemplateUriResponseContent =
  typeof UpdateKnowledgeBaseTemplateUriResponseContent.Type;

export const ListKnowledgeBasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      knowledgeBaseSummaries: Schema_Array(KnowledgeBaseSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListKnowledgeBasesResponseContent =
  typeof ListKnowledgeBasesResponseContent.Type;

export const CreateAssistantAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assistantAssociation: Schema_optionalKey(
        optionalRestJsonMember(AssistantAssociationData),
      ),
    }),
  );

export type CreateAssistantAssociationResponseContent =
  typeof CreateAssistantAssociationResponseContent.Type;

export const GetAssistantAssociationResponseContent =
  CreateAssistantAssociationResponseContent;

export type GetAssistantAssociationResponseContent =
  typeof GetAssistantAssociationResponseContent.Type;

export const ListAssistantAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assistantAssociationSummaries: Schema_Array(AssistantAssociationSummary),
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

export type ListAssistantAssociationsResponseContent =
  typeof ListAssistantAssociationsResponseContent.Type;

export const CreateQuickResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      quickResponse: Schema_optionalKey(
        optionalRestJsonMember(QuickResponseData),
      ),
    }),
  );

export type CreateQuickResponseResponseContent =
  typeof CreateQuickResponseResponseContent.Type;

export const GetQuickResponseResponseContent =
  CreateQuickResponseResponseContent;

export type GetQuickResponseResponseContent =
  typeof GetQuickResponseResponseContent.Type;

export const UpdateQuickResponseResponseContent =
  CreateQuickResponseResponseContent;

export type UpdateQuickResponseResponseContent =
  typeof UpdateQuickResponseResponseContent.Type;

export const SearchQuickResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Array(QuickResponseSearchResultData),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type SearchQuickResponsesResponseContent =
  typeof SearchQuickResponsesResponseContent.Type;

export const SearchContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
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
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    searchExpression: SearchExpression,
  }),
);

export type SearchContentRequest = typeof SearchContentRequest.Type;

export const SearchSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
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
    assistantId: Schema_String.check(schemaPattern_2),
    searchExpression: SearchExpression,
  }),
);

export type SearchSessionsRequest = typeof SearchSessionsRequest.Type;

export const SearchQuickResponsesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern_2),
      searchExpression: QuickResponseSearchExpression,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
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
      attributes: Schema_optionalKey(optionalRestJsonMember(ContactAttributes)),
    }),
);

export type SearchQuickResponsesRequest =
  typeof SearchQuickResponsesRequest.Type;

export const StartImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_2),
    importJobType: ImportJobType,
    uploadId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1200),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(ContentMetadata)),
    externalSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExternalSourceConfiguration),
    ),
  }),
);

export type StartImportJobRequest = typeof StartImportJobRequest.Type;

export const ImportJobData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importJobId: Schema_String.check(schemaPattern_4),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    uploadId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1200),
    ),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    importJobType: ImportJobType,
    status: ImportJobStatus,
    url: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    failedRecordReport: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    urlExpiry: Schema_Number.check(Schema_isFinite()),
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    metadata: Schema_optionalKey(optionalRestJsonMember(ContentMetadata)),
    externalSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExternalSourceConfiguration),
    ),
  }).annotate({ identifier: "ImportJobData" }),
);

export type ImportJobData = typeof ImportJobData.Type;

export const ImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importJobId: Schema_String.check(schemaPattern_4),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    uploadId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1200),
    ),
    knowledgeBaseArn: Schema_String.check(schemaPattern_5),
    importJobType: ImportJobType,
    status: ImportJobStatus,
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    metadata: Schema_optionalKey(optionalRestJsonMember(ContentMetadata)),
    externalSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExternalSourceConfiguration),
    ),
  }).annotate({ identifier: "ImportJobSummary" }),
);

export type ImportJobSummary = typeof ImportJobSummary.Type;

export const RecommendationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationId: Schema_String,
    document: Document,
    relevanceScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    relevanceLevel: Schema_optionalKey(optionalRestJsonMember(RelevanceLevel)),
    type: Schema_optionalKey(optionalRestJsonMember(RecommendationType)),
  }).annotate({ identifier: "RecommendationData" }),
);

export type RecommendationData = typeof RecommendationData.Type;

export const ResultData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resultId: Schema_String.check(schemaPattern_4),
    document: Document,
    relevanceScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ResultData" }),
);

export type ResultData = typeof ResultData.Type;

export const GetImportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      importJob: Schema_optionalKey(optionalRestJsonMember(ImportJobData)),
    }),
);

export type GetImportJobResponseContent =
  typeof GetImportJobResponseContent.Type;

export const StartImportJobResponseContent = GetImportJobResponseContent;

export type StartImportJobResponseContent =
  typeof StartImportJobResponseContent.Type;

export const ListImportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      importJobSummaries: Schema_Array(ImportJobSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListImportJobsResponseContent =
  typeof ListImportJobsResponseContent.Type;

export const GetRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendations: Schema_Array(RecommendationData),
      triggers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationTrigger)),
      ),
    }),
  );

export type GetRecommendationsResponseContent =
  typeof GetRecommendationsResponseContent.Type;

export const QueryAssistantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      results: Schema_Array(ResultData),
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

export type QueryAssistantResponseContent =
  typeof QueryAssistantResponseContent.Type;
