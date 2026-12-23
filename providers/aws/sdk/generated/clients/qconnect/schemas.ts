// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$|^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s_.,-]+", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{N}_\\s&@()+,;=\\-]+\\.[A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(application\\/x\\.quickresponse;format=(plain|markdown))$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+?:[a-z-]+?:[a-z0-9-]*?:([0-9]{12})?:[a-zA-Z0-9-:/]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(text\\/(plain|html|csv))|(application\\/(pdf|vnd\\.openxmlformats-officedocument\\.wordprocessingml\\.document))|(application\\/x\\.wisdom-json;source=(salesforce|servicenow|zendesk))$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-[a-z]+){1,2}(-[0-9])?$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_ !?.]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::[0-9]{12}:role\\/(?:service-role\\/)?[a-zA-Z0-9_+=,.@-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^waba-[0-9a-zA-Z]+$)|(^arn:.*:waba\\/[0-9a-zA-Z]+$)",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*?:cases:[a-z0-9-]*?:[0-9]{12}:domain\\/.{1,500}\\/case\\/[A-Za-z0-9\\-._/:#=+-]{1,500}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/anthropic.claude-3-haiku-20240307-v1:0$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-9;-@A-~]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[ -~]*", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https?:\\/\\/[A-Za-z0-9][^\\s]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_]{1,64}$", "u")),
);

export const ActivateMessageTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      versionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type ActivateMessageTemplateRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const ActivateMessageTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messageTemplateArn: Schema_String.check(schemaPattern_3),
      messageTemplateId: Schema_String.check(schemaPattern_4),
      versionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type ActivateMessageTemplateResponseContent = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateAIAgentVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiAgentId: Schema_String.check(schemaPattern_2),
      modifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type CreateAIAgentVersionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateAIGuardrailVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiGuardrailId: Schema_String.check(schemaPattern_2),
      modifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type CreateAIGuardrailVersionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateAIPromptVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiPromptId: Schema_String.check(schemaPattern_2),
      modifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type CreateAIPromptVersionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateMessageTemplateVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      messageTemplateContentSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type CreateMessageTemplateVersionRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly messageTemplateContentSha256?: typeof Schema_String.Type;
};

export const DependencyFailedException = AccessDeniedException;

export type DependencyFailedException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeactivateMessageTemplateRequest = ActivateMessageTemplateRequest;

export type DeactivateMessageTemplateRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const DeactivateMessageTemplateResponseContent =
  ActivateMessageTemplateResponseContent;

export type DeactivateMessageTemplateResponseContent = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const DeleteAIAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    aiAgentId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAIAgentRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
};

export const DeleteAIAgentVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiAgentId: Schema_String.check(schemaPattern_2),
      versionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type DeleteAIAgentVersionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const DeleteAIGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    aiGuardrailId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAIGuardrailRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
};

export const DeleteAIGuardrailVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiGuardrailId: Schema_String.check(schemaPattern_2),
      versionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type DeleteAIGuardrailVersionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const DeleteAIPromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    aiPromptId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAIPromptRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
};

export const DeleteAIPromptVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiPromptId: Schema_String.check(schemaPattern_2),
      versionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type DeleteAIPromptVersionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const DeleteAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAssistantRequest = {
  readonly assistantId: typeof Schema_String.Type;
};

export const DeleteAssistantAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistantAssociationId: Schema_String.check(schemaPattern),
      assistantId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteAssistantAssociationRequest = {
  readonly assistantAssociationId: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
};

export const DeleteContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    contentId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteContentRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
};

export const DeleteContentAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      contentId: Schema_String.check(schemaPattern),
      contentAssociationId: Schema_String.check(schemaPattern),
    }),
);

export type DeleteContentAssociationRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly contentAssociationId: typeof Schema_String.Type;
};

export const DeleteImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    importJobId: Schema_String.check(schemaPattern_4),
  }),
);

export type DeleteImportJobRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly importJobId: typeof Schema_String.Type;
};

export const DeleteKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteKnowledgeBaseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const DeleteMessageTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
    }),
);

export type DeleteMessageTemplateRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
};

export const DeleteMessageTemplateAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      attachmentId: Schema_String.check(schemaPattern_4),
    }),
  );

export type DeleteMessageTemplateAttachmentRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly attachmentId: typeof Schema_String.Type;
};

export const DeleteQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    quickResponseId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteQuickResponseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly quickResponseId: typeof Schema_String.Type;
};

export const GetAIAgentRequest = DeleteAIAgentRequest;

export type GetAIAgentRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
};

export const GetAIGuardrailRequest = DeleteAIGuardrailRequest;

export type GetAIGuardrailRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
};

export const GetAIPromptRequest = DeleteAIPromptRequest;

export type GetAIPromptRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
};

export const GetAssistantRequest = DeleteAssistantRequest;

export type GetAssistantRequest = {
  readonly assistantId: typeof Schema_String.Type;
};

export const GetAssistantAssociationRequest = DeleteAssistantAssociationRequest;

export type GetAssistantAssociationRequest = {
  readonly assistantAssociationId: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
};

export const GetContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentId: Schema_String.check(schemaPattern),
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type GetContentRequest = {
  readonly contentId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetContentAssociationRequest = DeleteContentAssociationRequest;

export type GetContentAssociationRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly contentAssociationId: typeof Schema_String.Type;
};

export const GetContentSummaryRequest = GetContentRequest;

export type GetContentSummaryRequest = {
  readonly contentId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importJobId: Schema_String.check(schemaPattern_4),
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type GetImportJobRequest = {
  readonly importJobId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetKnowledgeBaseRequest = DeleteKnowledgeBaseRequest;

export type GetKnowledgeBaseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetMessageTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageTemplateId: Schema_String.check(schemaPattern_2),
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type GetMessageTemplateRequest = {
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetNextMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    nextMessageToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
  }),
);

export type GetNextMessageRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly nextMessageToken: typeof Schema_String.Type;
};

export const GetQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quickResponseId: Schema_String.check(schemaPattern),
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type GetQuickResponseRequest = {
  readonly quickResponseId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
  }),
);

export type GetSessionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const ListAIGuardrailVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiGuardrailId: Schema_String.check(schemaPattern_2),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type ListAIGuardrailVersionsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAIGuardrailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListAIGuardrailsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAssistantAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      assistantId: Schema_String.check(schemaPattern),
    }),
  );

export type ListAssistantAssociationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly assistantId: typeof Schema_String.Type;
};

export const ListAssistantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListAssistantsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListContentAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      knowledgeBaseId: Schema_String.check(schemaPattern),
      contentId: Schema_String.check(schemaPattern),
    }),
);

export type ListContentAssociationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
};

export const ListContentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type ListContentsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const ListImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type ListImportJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const ListKnowledgeBasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListKnowledgeBasesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMessageTemplateVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
  );

export type ListMessageTemplateVersionsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMessageTemplatesRequest = ListContentsRequest;

export type ListMessageTemplatesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const ListQuickResponsesRequest = ListImportJobsRequest;

export type ListQuickResponsesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const ListSpansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListSpansRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_10),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const NotifyRecommendationsReceivedRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      sessionId: Schema_String.check(schemaPattern),
      recommendationIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ).check(isMinLength(0), isMaxLength(25)),
    }),
  );

export type NotifyRecommendationsReceivedRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly recommendationIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const RequestTimeoutException = AccessDeniedException;

export type RequestTimeoutException = {
  readonly message?: typeof Schema_String.Type;
};

export const RemoveKnowledgeBaseTemplateUriRequest = DeleteKnowledgeBaseRequest;

export type RemoveKnowledgeBaseTemplateUriRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const StartContentUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    contentType: Schema_String.check(schemaPattern_11),
    presignedUrlTimeToLive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
  }),
);

export type StartContentUploadRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly presignedUrlTimeToLive?: typeof Schema_Number.Type;
};

export const TooManyTagsException = ResourceNotFoundException;

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_10),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const PreconditionFailedException = AccessDeniedException;

export type PreconditionFailedException = {
  readonly message?: typeof Schema_String.Type;
};

export const UpdateKnowledgeBaseTemplateUriRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      templateUri: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    }),
  );

export type UpdateKnowledgeBaseTemplateUriRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly templateUri: typeof Schema_String.Type;
};

export const AIAgentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AIAgentType" }),
);

export type AIAgentType = typeof Schema_String.Type;

export const VisibilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VisibilityStatus" }),
);

export type VisibilityStatus = typeof Schema_String.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AIPromptType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AIPromptType" }),
);

export type AIPromptType = typeof Schema_String.Type;

export const AIPromptTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AIPromptTemplateType" }),
);

export type AIPromptTemplateType = typeof Schema_String.Type;

export const AIPromptAPIFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AIPromptAPIFormat" }),
);

export type AIPromptAPIFormat = typeof Schema_String.Type;

export const AIPromptInferenceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      temperature: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      topP: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      topK: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      maxTokensToSample: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AIPromptInferenceConfiguration" }),
);

export type AIPromptInferenceConfiguration = {
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly topK?: typeof Schema_Number.Type;
  readonly maxTokensToSample?: typeof Schema_Number.Type;
};

export const AssistantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssistantType" }),
);

export type AssistantType = typeof Schema_String.Type;

export const AssociationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationType" }),
);

export type AssociationType = typeof Schema_String.Type;

export const ContentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ).annotate({
      identifier: "ContentMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContentMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ContentAssociationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentAssociationType" }),
);

export type ContentAssociationType = typeof Schema_String.Type;

export const KnowledgeBaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseType" }),
);

export type KnowledgeBaseType = typeof Schema_String.Type;

export const RenderingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "RenderingConfiguration" }),
);

export type RenderingConfiguration = {
  readonly templateUri?: typeof Schema_String.Type;
};

export const ChannelSubtype = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelSubtype" }),
);

export type ChannelSubtype = typeof Schema_String.Type;

export const GroupingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    criteria: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(100),
        ),
      ),
    ),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
          ),
        ).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "GroupingConfiguration" }),
);

export type GroupingConfiguration = {
  readonly criteria?: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ContentDisposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentDisposition" }),
);

export type ContentDisposition = typeof Schema_String.Type;

export const QuickResponseDataProvider = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        content: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
        ),
      }).annotate({ title: "content" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QuickResponseDataProvider" }),
);

export type QuickResponseDataProvider = {
  readonly content: typeof Schema_String.Type;
};

export const OrchestratorConfigurationEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aiAgentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      orchestratorUseCase: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
    }).annotate({ identifier: "OrchestratorConfigurationEntry" }),
);

export type OrchestratorConfigurationEntry = {
  readonly aiAgentId?: typeof Schema_String.Type;
  readonly orchestratorUseCase: typeof Schema_String.Type;
};

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof Schema_String.Type;

export const UnprocessableContentReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UnprocessableContentReason" }),
);

export type UnprocessableContentReason = typeof Schema_String.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof Schema_String.Type;

export const Origin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Origin" }),
);

export type Origin = typeof Schema_String.Type;

export const MessageFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageFilterType" }),
);

export type MessageFilterType = typeof Schema_String.Type;

export const ModelLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelLifecycle" }),
);

export type ModelLifecycle = typeof Schema_String.Type;

export const NotifyRecommendationsReceivedError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "NotifyRecommendationsReceivedError" }),
  );

export type NotifyRecommendationsReceivedError = {
  readonly recommendationId?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof Schema_String.Type;

export const KnowledgeBaseSearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseSearchType" }),
);

export type KnowledgeBaseSearchType = typeof Schema_String.Type;

export const ReplicaKmsKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "ReplicaKmsKey" }),
);

export type ReplicaKmsKey = {
  readonly arn: typeof Schema_String.Type;
};

export const ContactAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ContactAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContactAttributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String.check(schemaPattern_4),
    sessionArn: Schema_String.check(schemaPattern_10),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
};

export const MessageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    generateFillerMessage: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    generateChunkedMessage: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "MessageConfiguration" }),
);

export type MessageConfiguration = {
  readonly generateFillerMessage?: typeof Schema_Boolean.Type;
  readonly generateChunkedMessage?: typeof Schema_Boolean.Type;
};

export const MessageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ).annotate({
      identifier: "MessageMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MessageMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Headers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ).annotate({
      identifier: "Headers",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Headers = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ImportJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportJobType" }),
);

export type ImportJobType = typeof Schema_String.Type;

export const AIAgentConfigurationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aiAgentId: Schema_String.check(schemaPattern_14),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AIAgentConfigurationData" }),
);

export type AIAgentConfigurationData = {
  readonly aiAgentId: typeof Schema_String.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const SessionDataNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionDataNamespace" }),
);

export type SessionDataNamespace = typeof Schema_String.Type;

export const EmailOverviewAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      emailOverviewAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }).annotate({ identifier: "EmailOverviewAIAgentConfiguration" }),
  );

export type EmailOverviewAIAgentConfiguration = {
  readonly emailOverviewAIPromptId?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
};

export const NoteTakingAIAgentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      noteTakingAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      noteTakingAIGuardrailId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }).annotate({ identifier: "NoteTakingAIAgentConfiguration" }),
);

export type NoteTakingAIAgentConfiguration = {
  readonly noteTakingAIPromptId?: typeof Schema_String.Type;
  readonly noteTakingAIGuardrailId?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
};

export const CaseSummarizationAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseSummarizationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      caseSummarizationAIGuardrailId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }).annotate({ identifier: "CaseSummarizationAIAgentConfiguration" }),
  );

export type CaseSummarizationAIAgentConfiguration = {
  readonly caseSummarizationAIPromptId?: typeof Schema_String.Type;
  readonly caseSummarizationAIGuardrailId?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
};

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const GuardrailWordConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
  }).annotate({ identifier: "GuardrailWordConfig" }),
);

export type GuardrailWordConfig = {
  readonly text: typeof Schema_String.Type;
};

export const TextFullAIPromptEditTemplateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      text: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000000),
      ),
    }).annotate({ identifier: "TextFullAIPromptEditTemplateConfiguration" }),
  );

export type TextFullAIPromptEditTemplateConfiguration = {
  readonly text: typeof Schema_String.Type;
};

export const AssistantStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssistantStatus" }),
);

export type AssistantStatus = typeof Schema_String.Type;

export const AssistantIntegrationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      topicIntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "AssistantIntegrationConfiguration" }),
  );

export type AssistantIntegrationConfiguration = {
  readonly topicIntegrationArn?: typeof Schema_String.Type;
};

export const AssistantGlobalResiliencyStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AssistantGlobalResiliencyStatus" }),
);

export type AssistantGlobalResiliencyStatus = typeof Schema_String.Type;

export const ExternalBedrockKnowledgeBaseConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bedrockKnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(47),
        isMaxCodePoints(128),
        schemaPattern_16,
      ),
      accessRoleArn: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
    }).annotate({ identifier: "ExternalBedrockKnowledgeBaseConfig" }),
  );

export type ExternalBedrockKnowledgeBaseConfig = {
  readonly bedrockKnowledgeBaseArn: typeof Schema_String.Type;
  readonly accessRoleArn: typeof Schema_String.Type;
};

export const ContentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentStatus" }),
);

export type ContentStatus = typeof Schema_String.Type;

export const AmazonConnectGuideAssociationData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "AmazonConnectGuideAssociationData" }),
  );

export type AmazonConnectGuideAssociationData = {
  readonly flowId?: typeof Schema_String.Type;
};

export const AppIntegrationsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appIntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      objectFields: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
          ).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "AppIntegrationsConfiguration" }),
);

export type AppIntegrationsConfiguration = {
  readonly appIntegrationArn: typeof Schema_String.Type;
  readonly objectFields?: ReadonlyArray<typeof Schema_String.Type>;
};

export const KnowledgeBaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseStatus" }),
);

export type KnowledgeBaseStatus = typeof Schema_String.Type;

export const SyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyncStatus" }),
);

export type SyncStatus = typeof Schema_String.Type;

export const WhatsAppMessageTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(6000)),
        ),
      ),
    }).annotate({ identifier: "WhatsAppMessageTemplateContent" }),
);

export type WhatsAppMessageTemplateContent = {
  readonly data?: typeof Schema_String.Type;
};

export const WhatsAppMessageTemplateSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      businessAccountId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_18,
      ),
      templateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_19,
      ),
      components: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(5000)),
          ),
        ),
      ),
    }).annotate({ identifier: "WhatsAppMessageTemplateSourceConfiguration" }),
  );

export type WhatsAppMessageTemplateSourceConfiguration = {
  readonly businessAccountId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
  readonly components?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AgentAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
  }).annotate({ identifier: "AgentAttributes" }),
);

export type AgentAttributes = {
  readonly firstName?: typeof Schema_String.Type;
  readonly lastName?: typeof Schema_String.Type;
};

export const CustomAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32767),
    ),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
      ).annotate({
        identifier: "CustomAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CustomAttributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CaseAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32767),
    ),
  )
    .annotate({ format: "password" })
    .check(
      isMaxProperties(220).annotate({
        expected: "a value with at most 220 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
      ).annotate({
        identifier: "CaseAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CaseAttributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MessageTemplateAttributeType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MessageTemplateAttributeType" }),
);

export type MessageTemplateAttributeType = typeof Schema_String.Type;

export const QuickResponseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuickResponseStatus" }),
);

export type QuickResponseStatus = typeof Schema_String.Type;

export const TagCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12,
    ),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "TagCondition" }),
);

export type TagCondition = {
  readonly key: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const SessionIntegrationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      topicIntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "SessionIntegrationConfiguration" }),
);

export type SessionIntegrationConfiguration = {
  readonly topicIntegrationArn?: typeof Schema_String.Type;
};

export const ImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportJobStatus" }),
);

export type ImportJobStatus = typeof Schema_String.Type;

export const Participant = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Participant" }),
);

export type Participant = typeof Schema_String.Type;

export const ConversationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationStatus" }),
);

export type ConversationStatus = typeof Schema_String.Type;

export const ConversationStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationStatusReason" }),
);

export type ConversationStatusReason = typeof Schema_String.Type;

export const RuntimeSessionDataValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      }).annotate({ title: "stringValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuntimeSessionDataValue" }),
);

export type RuntimeSessionDataValue = {
  readonly stringValue: typeof Schema_String.Type;
};

export const RelevanceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelevanceLevel" }),
);

export type RelevanceLevel = typeof Schema_String.Type;

export const RecommendationTriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationTriggerType" }),
);

export type RecommendationTriggerType = typeof Schema_String.Type;

export const RecommendationSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationSourceType" }),
);

export type RecommendationSourceType = typeof Schema_String.Type;

export const CrossRegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CrossRegionStatus" }),
);

export type CrossRegionStatus = typeof Schema_String.Type;

export const GlobalResiliencyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GlobalResiliencyStatus" }),
);

export type GlobalResiliencyStatus = typeof Schema_String.Type;

export const SpanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpanType" }),
);

export type SpanType = typeof Schema_String.Type;

export const SpanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpanStatus" }),
);

export type SpanStatus = typeof Schema_String.Type;

export const QueryTextInputData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(512),
    ),
  }).annotate({ identifier: "QueryTextInputData" }),
);

export type QueryTextInputData = {
  readonly text: typeof Schema_String.Type;
};

export const IntentInputData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    intentId: Schema_String.check(schemaPattern_4),
  }).annotate({ identifier: "IntentInputData" }),
);

export type IntentInputData = {
  readonly intentId: typeof Schema_String.Type;
};

export const CaseSummarizationInputData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseArn: Schema_String.check(schemaPattern_20),
  }).annotate({ identifier: "CaseSummarizationInputData" }),
);

export type CaseSummarizationInputData = {
  readonly caseArn: typeof Schema_String.Type;
};

export const QueryResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryResultType" }),
);

export type QueryResultType = typeof Schema_String.Type;

export const KnowledgeSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        assistantAssociationIds: Schema_Array(
          Schema_String.check(schemaPattern),
        ).check(isMinLength(1), isMaxLength(5)),
      }).annotate({ title: "assistantAssociationIds" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "KnowledgeSource" }),
);

export type KnowledgeSource = {
  readonly assistantAssociationIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ReferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceType" }),
);

export type ReferenceType = typeof Schema_String.Type;

export const RetrieveErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrieveErrorCode" }),
);

export type RetrieveErrorCode = typeof Schema_String.Type;

export const SelfServiceConversationHistory = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      turnNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      inputTranscript: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      botResponse: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      timestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "SelfServiceConversationHistory" }),
);

export type SelfServiceConversationHistory = {
  readonly turnNumber?: typeof Schema_Number.Type;
  readonly inputTranscript?: typeof Schema_String.Type;
  readonly botResponse?: typeof Schema_String.Type;
  readonly timestamp?: typeof Schema_Number.Type;
};

export const ExternalSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalSource" }),
);

export type ExternalSource = typeof Schema_String.Type;

export const GuardrailTopicType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailTopicType",
    format: "password",
  }),
);

export type GuardrailTopicType = typeof Schema_String.Type;

export const GuardrailContentFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailContentFilterType",
    format: "password",
  }),
);

export type GuardrailContentFilterType = typeof Schema_String.Type;

export const GuardrailFilterStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailFilterStrength",
    format: "password",
  }),
);

export type GuardrailFilterStrength = typeof Schema_String.Type;

export const GuardrailManagedWordsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailManagedWordsType",
    format: "password",
  }),
);

export type GuardrailManagedWordsType = typeof Schema_String.Type;

export const GuardrailPiiEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailPiiEntityType",
    format: "password",
  }),
);

export type GuardrailPiiEntityType = typeof Schema_String.Type;

export const GuardrailSensitiveInformationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailSensitiveInformationAction",
      format: "password",
    }),
  );

export type GuardrailSensitiveInformationAction = typeof Schema_String.Type;

export const GuardrailContextualGroundingFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailContextualGroundingFilterType",
      format: "password",
    }),
  );

export type GuardrailContextualGroundingFilterType = typeof Schema_String.Type;

export const AssistantCapabilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssistantCapabilityType" }),
);

export type AssistantCapabilityType = typeof Schema_String.Type;

export const KnowledgeBaseAssociationData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      knowledgeBaseArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }).annotate({ identifier: "KnowledgeBaseAssociationData" }),
);

export type KnowledgeBaseAssociationData = {
  readonly knowledgeBaseId?: typeof Schema_String.Type;
  readonly knowledgeBaseArn?: typeof Schema_String.Type;
};

export const ChunkingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChunkingStrategy" }),
);

export type ChunkingStrategy = typeof Schema_String.Type;

export const FixedSizeChunkingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      overlapPercentage: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    }).annotate({ identifier: "FixedSizeChunkingConfiguration" }),
);

export type FixedSizeChunkingConfiguration = {
  readonly maxTokens: typeof Schema_Number.Type;
  readonly overlapPercentage: typeof Schema_Number.Type;
};

export const SemanticChunkingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      bufferSize: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      breakpointPercentileThreshold: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    }).annotate({ identifier: "SemanticChunkingConfiguration" }),
);

export type SemanticChunkingConfiguration = {
  readonly maxTokens: typeof Schema_Number.Type;
  readonly bufferSize: typeof Schema_Number.Type;
  readonly breakpointPercentileThreshold: typeof Schema_Number.Type;
};

export const ParsingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParsingStrategy" }),
);

export type ParsingStrategy = typeof Schema_String.Type;

export const EmailHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(126),
          schemaPattern_22,
        ),
      ),
    ),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(870),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "EmailHeader" }),
);

export type EmailHeader = {
  readonly name?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const SystemEndpointAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    address: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
  }).annotate({ identifier: "SystemEndpointAttributes" }),
);

export type SystemEndpointAttributes = {
  readonly address?: typeof Schema_String.Type;
};

export const CalculatedAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32767),
    ),
  )
    .annotate({ format: "password" })
    .check(
      isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
      ).annotate({
        identifier: "CalculatedAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CalculatedAttributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const QuickResponseContentProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          content: Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4000),
          ),
        }).annotate({ title: "content" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "QuickResponseContentProvider" }),
);

export type QuickResponseContentProvider = {
  readonly content: typeof Schema_String.Type;
};

export const ToolUseResultData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolUseId: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    toolName: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    toolResult: Json.annotate({ expected: "JSON value", format: "password" }),
    inputSchema: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }).annotate({ identifier: "ToolUseResultData" }),
);

export type ToolUseResultData = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly toolName: typeof Schema_String.Type;
  readonly toolResult: typeof Json.Type;
  readonly inputSchema?: typeof Json.Type;
};

export const QueryRecommendationTriggerData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      text: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
          ),
        ),
      ),
    }).annotate({ identifier: "QueryRecommendationTriggerData" }),
);

export type QueryRecommendationTriggerData = {
  readonly text?: typeof Schema_String.Type;
};

export const InteractionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InteractionMode" }),
);

export type InteractionMode = typeof Schema_String.Type;

export const ReturnReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReturnReason" }),
);

export type ReturnReason = typeof Schema_String.Type;

export const Relevance = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Relevance" }),
);

export type Relevance = typeof Schema_String.Type;

export const QueryConditionFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryConditionFieldName" }),
);

export type QueryConditionFieldName = typeof Schema_String.Type;

export const QueryConditionComparisonOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "QueryConditionComparisonOperator" }),
  );

export type QueryConditionComparisonOperator = typeof Schema_String.Type;

export const WhatsAppSourceConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "WhatsAppSourceConfigurationStatus" }),
  );

export type WhatsAppSourceConfigurationStatus = typeof Schema_String.Type;

export const FilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    value: Json.annotate({ expected: "JSON value", format: "password" }),
  }).annotate({ identifier: "FilterAttribute" }),
);

export type FilterAttribute = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Json.Type;
};

export const FilterField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterField" }),
);

export type FilterField = typeof Schema_String.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof Schema_String.Type;

export const MessageTemplateQueryOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MessageTemplateQueryOperator" }),
);

export type MessageTemplateQueryOperator = typeof Schema_String.Type;

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Priority" }),
);

export type Priority = typeof Schema_String.Type;

export const MessageTemplateFilterOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MessageTemplateFilterOperator" }),
);

export type MessageTemplateFilterOperator = typeof Schema_String.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Order" }),
);

export type Order = typeof Schema_String.Type;

export const QuickResponseQueryOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuickResponseQueryOperator" }),
);

export type QuickResponseQueryOperator = typeof Schema_String.Type;

export const QuickResponseFilterOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "QuickResponseFilterOperator" }),
);

export type QuickResponseFilterOperator = typeof Schema_String.Type;

export const ConnectConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "ConnectConfiguration" }),
);

export type ConnectConfiguration = {
  readonly instanceId?: typeof Schema_String.Type;
};

export const AIAgentAssociationConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AIAgentAssociationConfigurationType",
    }),
  );

export type AIAgentAssociationConfigurationType = typeof Schema_String.Type;

export const ToolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolType" }),
);

export type ToolType = typeof Schema_String.Type;

export const ToolInstruction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instruction: optionalKey(optionalRestJsonMember(Schema_String)),
    examples: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ToolInstruction", format: "password" }),
);

export type ToolInstruction = {
  readonly instruction?: typeof Schema_String.Type;
  readonly examples?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Annotation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    destructiveHint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Annotation", format: "password" }),
);

export type Annotation = {
  readonly title?: typeof Schema_String.Type;
  readonly destructiveHint?: typeof Schema_Boolean.Type;
};

export const UserInteractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      isUserConfirmationRequired: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "UserInteractionConfiguration" }),
);

export type UserInteractionConfiguration = {
  readonly isUserConfirmationRequired?: typeof Schema_Boolean.Type;
};

export const WebCrawlerLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rateLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WebCrawlerLimits" }),
);

export type WebCrawlerLimits = {
  readonly rateLimit?: typeof Schema_Number.Type;
};

export const WebScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebScopeType" }),
);

export type WebScopeType = typeof Schema_String.Type;

export const HierarchicalChunkingLevelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(8192).annotate({
          expected: "a value less than or equal to 8192",
        }),
      ),
    }).annotate({ identifier: "HierarchicalChunkingLevelConfiguration" }),
  );

export type HierarchicalChunkingLevelConfiguration = {
  readonly maxTokens: typeof Schema_Number.Type;
};

export const ParsingPrompt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parsingPromptText: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
    ),
  }).annotate({ identifier: "ParsingPrompt" }),
);

export type ParsingPrompt = {
  readonly parsingPromptText: typeof Schema_String.Type;
};

export const MessageTemplateBodyContentProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          content: Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
          ),
        }).annotate({ title: "content" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MessageTemplateBodyContentProvider" }),
  );

export type MessageTemplateBodyContentProvider = {
  readonly content: typeof Schema_String.Type;
};

export const PushMessageAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PushMessageAction" }),
);

export type PushMessageAction = typeof Schema_String.Type;

export const AIGuardrailAssessment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blocked: Schema_Boolean,
  }).annotate({ identifier: "AIGuardrailAssessment" }),
);

export type AIGuardrailAssessment = {
  readonly blocked: typeof Schema_Boolean.Type;
};

export const Highlight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    beginOffsetInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    endOffsetExclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Highlight" }),
);

export type Highlight = {
  readonly beginOffsetInclusive?: typeof Schema_Number.Type;
  readonly endOffsetExclusive?: typeof Schema_Number.Type;
};

export const GenerativeReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    generationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "GenerativeReference" }),
);

export type GenerativeReference = {
  readonly modelId?: typeof Schema_String.Type;
  readonly generationId?: typeof Schema_String.Type;
};

export const SuggestedMessageReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aiAgentId: Schema_String.check(schemaPattern_4),
    aiAgentArn: Schema_String.check(schemaPattern_10),
  }).annotate({ identifier: "SuggestedMessageReference" }),
);

export type SuggestedMessageReference = {
  readonly aiAgentId: typeof Schema_String.Type;
  readonly aiAgentArn: typeof Schema_String.Type;
};

export const GenerativeChunkDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    completion: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    references: optionalKey(
      optionalRestJsonMember(
        Schema_Array(suspend((): Codec<DataSummary> => DataSummary)),
      ),
    ),
    nextChunkToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "GenerativeChunkDataDetails" }),
);

export type GenerativeChunkDataDetails = {
  readonly completion?: typeof Schema_String.Type;
  readonly references?: ReadonlyArray<DataSummary>;
  readonly nextChunkToken?: typeof Schema_String.Type;
};

export const EmailResponseChunkDataDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      completion: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      nextChunkToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "EmailResponseChunkDataDetails" }),
);

export type EmailResponseChunkDataDetails = {
  readonly completion?: typeof Schema_String.Type;
  readonly nextChunkToken?: typeof Schema_String.Type;
};

export const EmailOverviewChunkDataDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      completion: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      nextChunkToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "EmailOverviewChunkDataDetails" }),
);

export type EmailOverviewChunkDataDetails = {
  readonly completion?: typeof Schema_String.Type;
  readonly nextChunkToken?: typeof Schema_String.Type;
};

export const EmailGenerativeAnswerChunkDataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      completion: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      references: optionalKey(
        optionalRestJsonMember(
          Schema_Array(suspend((): Codec<DataSummary> => DataSummary)),
        ),
      ),
      nextChunkToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "EmailGenerativeAnswerChunkDataDetails" }),
  );

export type EmailGenerativeAnswerChunkDataDetails = {
  readonly completion?: typeof Schema_String.Type;
  readonly references?: ReadonlyArray<DataSummary>;
  readonly nextChunkToken?: typeof Schema_String.Type;
};

export const CaseSummarizationChunkDataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      completion: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      nextChunkToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "CaseSummarizationChunkDataDetails" }),
  );

export type CaseSummarizationChunkDataDetails = {
  readonly completion?: typeof Schema_String.Type;
  readonly nextChunkToken?: typeof Schema_String.Type;
};

export const SuggestedMessageDataDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messageText: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
    }).annotate({ identifier: "SuggestedMessageDataDetails" }),
);

export type SuggestedMessageDataDetails = {
  readonly messageText: typeof Schema_String.Type;
};

export const NotesDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    completion: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "NotesDataDetails" }),
);

export type NotesDataDetails = {
  readonly completion?: typeof Schema_String.Type;
};

export const NotesChunkDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    completion: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    nextChunkToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "NotesChunkDataDetails" }),
);

export type NotesChunkDataDetails = {
  readonly completion?: typeof Schema_String.Type;
  readonly nextChunkToken?: typeof Schema_String.Type;
};

export const ProactiveRecommendationDataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextMessageToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }).annotate({ identifier: "ProactiveRecommendationDataDetails" }),
  );

export type ProactiveRecommendationDataDetails = {
  readonly nextMessageToken: typeof Schema_String.Type;
};

export const SpanToolUseValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolUseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    arguments: Json.annotate({ expected: "JSON value", format: "password" }),
  }).annotate({ identifier: "SpanToolUseValue" }),
);

export type SpanToolUseValue = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arguments: typeof Json.Type;
};

export const SpanToolResultValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolUseId: Schema_String.check(schemaPattern_4),
    values: Schema_Array(
      suspend((): Codec<SpanMessageValue> => SpanMessageValue),
    ).check(isMinLength(1), isMaxLength(10)),
    error: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "SpanToolResultValue" }),
);

export type SpanToolResultValue = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly values: ReadonlyArray<SpanMessageValue>;
  readonly error?: typeof Schema_String.Type;
};

export const SpanReasoningValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "SpanReasoningValue" }),
);

export type SpanReasoningValue = {
  readonly value: typeof Schema_String.Type;
};

export const GuardrailSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailSource" }),
);

export type GuardrailSource = typeof Schema_String.Type;

export const GuardrailAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailAction" }),
);

export type GuardrailAction = typeof Schema_String.Type;

export const ToolOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputVariableNameOverride: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    sessionDataNamespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "ToolOutputConfiguration" }),
);

export type ToolOutputConfiguration = {
  readonly outputVariableNameOverride?: typeof Schema_String.Type;
  readonly sessionDataNamespace?: typeof Schema_String.Type;
};

export const AgentTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        aiAgentId: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      }).annotate({ title: "aiAgentId" }),
      Struct({
        applicationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      }).annotate({ title: "applicationId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgentTarget" }),
);

export type AgentTarget =
  | {
      readonly aiAgentId: typeof Schema_String.Type;
    }
  | {
      readonly applicationId: typeof Schema_String.Type;
    };

export const MultiAgentInstruction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instruction: optionalKey(optionalRestJsonMember(Schema_String)),
    examples: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "MultiAgentInstruction", format: "password" }),
);

export type MultiAgentInstruction = {
  readonly instruction?: typeof Schema_String.Type;
  readonly examples?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SeedUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
  }).annotate({ identifier: "SeedUrl" }),
);

export type SeedUrl = {
  readonly url?: typeof Schema_String.Type;
};

export const ProfileCatalogItemAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(32767),
      ),
    ).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
      ).annotate({
        identifier: "ProfileCatalogItemAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ProfileCatalogItemAttributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CitationSpan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    beginOffsetInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    endOffsetExclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CitationSpan" }),
);

export type CitationSpan = {
  readonly beginOffsetInclusive?: typeof Schema_Number.Type;
  readonly endOffsetExclusive?: typeof Schema_Number.Type;
};

export const SourceContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceContentType" }),
);

export type SourceContentType = typeof Schema_String.Type;

export const SpanCitation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    title: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    knowledgeBaseId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    knowledgeBaseArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }).annotate({ identifier: "SpanCitation" }),
);

export type SpanCitation = {
  readonly contentId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly knowledgeBaseId?: typeof Schema_String.Type;
  readonly knowledgeBaseArn?: typeof Schema_String.Type;
};

export const GuardrailPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailPolicyType" }),
);

export type GuardrailPolicyType = typeof Schema_String.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof Schema_String.Type;

export const ContextFulfillmentTiming = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextFulfillmentTiming" }),
);

export type ContextFulfillmentTiming = typeof Schema_String.Type;

export const ToolOverrideInputValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolOverrideInputValueType" }),
);

export type ToolOverrideInputValueType = typeof Schema_String.Type;

export const ContextDataDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      key: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_25,
      ),
    }).annotate({ identifier: "ContextDataDestinationConfiguration" }),
  );

export type ContextDataDestinationConfiguration = {
  readonly key: typeof Schema_String.Type;
};

export const DataRequestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataRequestType" }),
);

export type DataRequestType = typeof Schema_String.Type;

export const RemoveAssistantAIAgentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiAgentType: AIAgentType,
      orchestratorUseCase: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type RemoveAssistantAIAgentRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentType: AIAgentType;
  readonly orchestratorUseCase?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_10),
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const CreateContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    overrideLinkOutUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(ContentMetadata)),
    uploadId: Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateContentRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly overrideLinkOutUri?: typeof Schema_String.Type;
  readonly metadata?: ContentMetadata;
  readonly uploadId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const UpdateContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    contentId: Schema_String.check(schemaPattern),
    revisionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    overrideLinkOutUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    removeOverrideLinkOutUri: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    metadata: optionalKey(optionalRestJsonMember(ContentMetadata)),
    uploadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
      ),
    ),
  }),
);

export type UpdateContentRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly overrideLinkOutUri?: typeof Schema_String.Type;
  readonly removeOverrideLinkOutUri?: typeof Schema_Boolean.Type;
  readonly metadata?: ContentMetadata;
  readonly uploadId?: typeof Schema_String.Type;
};

export const MessageTemplateVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messageTemplateArn: Schema_String.check(schemaPattern_3),
      messageTemplateId: Schema_String.check(schemaPattern_4),
      knowledgeBaseArn: Schema_String.check(schemaPattern_10),
      knowledgeBaseId: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
      channel: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ),
      ),
      channelSubtype: ChannelSubtype,
      isActive: Schema_Boolean,
      versionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "MessageTemplateVersionSummary" }),
);

export type MessageTemplateVersionSummary = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
  readonly isActive: typeof Schema_Boolean.Type;
  readonly versionNumber: typeof Schema_Number.Type;
};

export const UpdateMessageTemplateMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      groupingConfiguration: optionalKey(
        optionalRestJsonMember(GroupingConfiguration),
      ),
    }),
  );

export type UpdateMessageTemplateMetadataRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly groupingConfiguration?: GroupingConfiguration;
};

export const CreateMessageTemplateAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      contentDisposition: ContentDisposition,
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      body: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type CreateMessageTemplateAttachmentRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly contentDisposition: ContentDisposition;
  readonly name: typeof Schema_String.Type;
  readonly body: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const MessageTemplateAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentDisposition: ContentDisposition,
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    uploadedTime: Schema_String.annotate({ format: "date-time" }),
    url: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    urlExpiry: Schema_String.annotate({ format: "date-time" }),
    attachmentId: Schema_String.check(schemaPattern_4),
  }).annotate({ identifier: "MessageTemplateAttachment" }),
);

export type MessageTemplateAttachment = {
  readonly contentDisposition: ContentDisposition;
  readonly name: typeof Schema_String.Type;
  readonly uploadedTime: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly urlExpiry: typeof Schema_String.Type;
  readonly attachmentId: typeof Schema_String.Type;
};

export const CreateQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    content: QuickResponseDataProvider,
    contentType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    groupingConfiguration: optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    shortcutKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
      ),
    ),
    isActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    language: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateQuickResponseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly content: QuickResponseDataProvider;
  readonly contentType?: typeof Schema_String.Type;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly shortcutKey?: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly channels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly language?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const UpdateQuickResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    quickResponseId: Schema_String.check(schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    content: optionalKey(optionalRestJsonMember(QuickResponseDataProvider)),
    contentType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    groupingConfiguration: optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    removeGroupingConfiguration: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    removeDescription: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    shortcutKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
      ),
    ),
    removeShortcutKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    language: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
      ),
    ),
  }),
);

export type UpdateQuickResponseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly quickResponseId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly content?: QuickResponseDataProvider;
  readonly contentType?: typeof Schema_String.Type;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly removeGroupingConfiguration?: typeof Schema_Boolean.Type;
  readonly description?: typeof Schema_String.Type;
  readonly removeDescription?: typeof Schema_Boolean.Type;
  readonly shortcutKey?: typeof Schema_String.Type;
  readonly removeShortcutKey?: typeof Schema_Boolean.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly channels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly language?: typeof Schema_String.Type;
};

export const UnprocessableContentException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      reason: optionalKey(optionalRestJsonMember(UnprocessableContentReason)),
    }),
);

export type UnprocessableContentException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: UnprocessableContentReason;
};

export const GetRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    waitTimeSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    nextChunkToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    recommendationType: optionalKey(optionalRestJsonMember(RecommendationType)),
  }),
);

export type GetRecommendationsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly waitTimeSeconds?: typeof Schema_Number.Type;
  readonly nextChunkToken?: typeof Schema_String.Type;
  readonly recommendationType?: RecommendationType;
};

export const ListAIAgentVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    aiAgentId: Schema_String.check(schemaPattern_2),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    origin: optionalKey(optionalRestJsonMember(Origin)),
  }),
);

export type ListAIAgentVersionsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly origin?: Origin;
};

export const ListAIAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    origin: optionalKey(optionalRestJsonMember(Origin)),
  }),
);

export type ListAIAgentsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly origin?: Origin;
};

export const ListAIPromptVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiPromptId: Schema_String.check(schemaPattern_2),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      origin: optionalKey(optionalRestJsonMember(Origin)),
    }),
);

export type ListAIPromptVersionsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly origin?: Origin;
};

export const ListAIPromptsRequest = ListAIAgentsRequest;

export type ListAIPromptsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly origin?: Origin;
};

export const ListMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(MessageFilterType)),
  }),
);

export type ListMessagesRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: MessageFilterType;
};

export const ListModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    aiPromptType: optionalKey(optionalRestJsonMember(AIPromptType)),
    modelLifecycle: optionalKey(optionalRestJsonMember(ModelLifecycle)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListModelsRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptType?: AIPromptType;
  readonly modelLifecycle?: ModelLifecycle;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const NotifyRecommendationsReceivedResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ).check(isMinLength(0), isMaxLength(25)),
        ),
      ),
      errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NotifyRecommendationsReceivedError),
        ),
      ),
    }),
  );

export type NotifyRecommendationsReceivedResponseContent = {
  readonly recommendationIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly errors?: ReadonlyArray<NotifyRecommendationsReceivedError>;
};

export const RegisterAssistantReplicaKeyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      replicaKmsKey: ReplicaKmsKey,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type RegisterAssistantReplicaKeyRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly replicaKmsKey: ReplicaKmsKey;
  readonly clientToken?: typeof Schema_String.Type;
};

export const RegisterKnowledgeBaseReplicaKeyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      replicaKmsKey: ReplicaKmsKey,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type RegisterKnowledgeBaseReplicaKeyRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly replicaKmsKey: ReplicaKmsKey;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      replicaKmsKeys: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicaKmsKey).check(isMinLength(1), isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  );

export type ServerSideEncryptionConfiguration = {
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly replicaKmsKeys?: ReadonlyArray<ReplicaKmsKey>;
};

export const SearchSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sessionSummaries: Schema_Array(SessionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type SearchSessionsResponseContent = {
  readonly sessionSummaries: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SendMessageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestMessageId: Schema_String.check(schemaPattern_4),
    configuration: optionalKey(optionalRestJsonMember(MessageConfiguration)),
    nextMessageToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
  }),
);

export type SendMessageResponseContent = {
  readonly requestMessageId: typeof Schema_String.Type;
  readonly configuration?: MessageConfiguration;
  readonly nextMessageToken: typeof Schema_String.Type;
};

export const StartContentUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      uploadId: Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
      url: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      urlExpiry: Schema_Number.check(Schema_isFinite()),
      headersToInclude: Headers,
    }),
  );

export type StartContentUploadResponseContent = {
  readonly uploadId: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly urlExpiry: typeof Schema_Number.Type;
  readonly headersToInclude: Headers;
};

export const UpdateAssistantAIAgentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      aiAgentType: AIAgentType,
      configuration: AIAgentConfigurationData,
      orchestratorUseCase: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type UpdateAssistantAIAgentRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentType: AIAgentType;
  readonly configuration: AIAgentConfigurationData;
  readonly orchestratorUseCase?: typeof Schema_String.Type;
};

export const AIAgentConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AIAgentConfigurationData).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AIAgentConfigurationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AIAgentConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, AIAgentConfigurationData>
>;

export const AIGuardrailSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    aiGuardrailId: Schema_String.check(schemaPattern_4),
    aiGuardrailArn: Schema_String.check(schemaPattern_10),
    modifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    visibilityStatus: VisibilityStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AIGuardrailSummary" }),
);

export type AIGuardrailSummary = {
  readonly name: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
  readonly aiGuardrailArn: typeof Schema_String.Type;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly tags?: Tags;
};

export const AIPromptSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    aiPromptId: Schema_String.check(schemaPattern_4),
    type: AIPromptType,
    aiPromptArn: Schema_String.check(schemaPattern_10),
    modifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    templateType: AIPromptTemplateType,
    modelId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    apiFormat: AIPromptAPIFormat,
    visibilityStatus: VisibilityStatus,
    origin: optionalKey(optionalRestJsonMember(Origin)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AIPromptSummary" }),
);

export type AIPromptSummary = {
  readonly name: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
  readonly type: AIPromptType;
  readonly aiPromptArn: typeof Schema_String.Type;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly templateType: AIPromptTemplateType;
  readonly modelId: typeof Schema_String.Type;
  readonly apiFormat: AIPromptAPIFormat;
  readonly visibilityStatus: VisibilityStatus;
  readonly origin?: Origin;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly tags?: Tags;
};

export const AIPromptTemplateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          textFullAIPromptEditTemplateConfiguration:
            TextFullAIPromptEditTemplateConfiguration,
        }).annotate({ title: "textFullAIPromptEditTemplateConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AIPromptTemplateConfiguration" }),
);

export type AIPromptTemplateConfiguration = {
  readonly textFullAIPromptEditTemplateConfiguration: TextFullAIPromptEditTemplateConfiguration;
};

export const AssistantAssociationInputData = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          knowledgeBaseId: Schema_String.check(schemaPattern_4),
        }).annotate({ title: "knowledgeBaseId" }),
        Struct({
          externalBedrockKnowledgeBaseConfig:
            ExternalBedrockKnowledgeBaseConfig,
        }).annotate({ title: "externalBedrockKnowledgeBaseConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AssistantAssociationInputData" }),
);

export type AssistantAssociationInputData =
  | {
      readonly knowledgeBaseId: typeof Schema_String.Type;
    }
  | {
      readonly externalBedrockKnowledgeBaseConfig: ExternalBedrockKnowledgeBaseConfig;
    };

export const ContentData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentArn: Schema_String.check(schemaPattern_10),
    contentId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    revisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    title: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    contentType: Schema_String.check(schemaPattern_11),
    status: ContentStatus,
    metadata: ContentMetadata,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    linkOutUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    url: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    urlExpiry: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    fileHash: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "ContentData" }),
);

export type ContentData = {
  readonly contentArn: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revisionId: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly status: ContentStatus;
  readonly metadata: ContentMetadata;
  readonly tags?: Tags;
  readonly linkOutUri?: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly urlExpiry: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly fileHash?: typeof Schema_String.Type;
};

export const ContentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentArn: Schema_String.check(schemaPattern_10),
    contentId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    revisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    title: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    contentType: Schema_String.check(schemaPattern_11),
    status: ContentStatus,
    metadata: ContentMetadata,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    fileHash: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "ContentSummary" }),
);

export type ContentSummary = {
  readonly contentArn: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revisionId: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly status: ContentStatus;
  readonly metadata: ContentMetadata;
  readonly tags?: Tags;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly fileHash?: typeof Schema_String.Type;
};

export const ContentAssociationContents = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        amazonConnectGuideAssociation: AmazonConnectGuideAssociationData,
      }).annotate({ title: "amazonConnectGuideAssociation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentAssociationContents" }),
);

export type ContentAssociationContents = {
  readonly amazonConnectGuideAssociation: AmazonConnectGuideAssociationData;
};

export const MessageTemplateSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          whatsApp: WhatsAppMessageTemplateSourceConfiguration,
        }).annotate({ title: "whatsApp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MessageTemplateSourceConfiguration" }),
  );

export type MessageTemplateSourceConfiguration = {
  readonly whatsApp: WhatsAppMessageTemplateSourceConfiguration;
};

export const QuickResponseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quickResponseArn: Schema_String.check(schemaPattern_10),
    quickResponseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    contentType: Schema_String.check(schemaPattern_8),
    status: QuickResponseStatus,
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    lastModifiedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    isActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "QuickResponseSummary" }),
);

export type QuickResponseSummary = {
  readonly quickResponseArn: typeof Schema_String.Type;
  readonly quickResponseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly status: QuickResponseStatus;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastModifiedTime: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly lastModifiedBy?: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly channels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: Tags;
};

export const OrCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        andConditions: Schema_Array(TagCondition),
      }).annotate({ title: "andConditions" }),
      Struct({
        tagCondition: TagCondition,
      }).annotate({ title: "tagCondition" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OrCondition" }),
);

export type OrCondition =
  | {
      readonly andConditions: ReadonlyArray<TagCondition>;
    }
  | {
      readonly tagCondition: TagCondition;
    };

export const ConversationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: ConversationStatus,
    reason: optionalKey(optionalRestJsonMember(ConversationStatusReason)),
  }).annotate({ identifier: "ConversationState" }),
);

export type ConversationState = {
  readonly status: ConversationStatus;
  readonly reason?: ConversationStatusReason;
};

export const RuntimeSessionData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    value: RuntimeSessionDataValue,
  }).annotate({ identifier: "RuntimeSessionData" }),
);

export type RuntimeSessionData = {
  readonly key: typeof Schema_String.Type;
  readonly value: RuntimeSessionDataValue;
};

export const IntentDetectedDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    intent: Schema_String.annotate({ format: "password" }),
    intentId: Schema_String.check(schemaPattern_4),
    relevanceLevel: optionalKey(optionalRestJsonMember(RelevanceLevel)),
  }).annotate({ identifier: "IntentDetectedDataDetails" }),
);

export type IntentDetectedDataDetails = {
  readonly intent: typeof Schema_String.Type;
  readonly intentId: typeof Schema_String.Type;
  readonly relevanceLevel?: RelevanceLevel;
};

export const RankingData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relevanceScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    relevanceLevel: optionalKey(optionalRestJsonMember(RelevanceLevel)),
  }).annotate({ identifier: "RankingData" }),
);

export type RankingData = {
  readonly relevanceScore?: typeof Schema_Number.Type;
  readonly relevanceLevel?: RelevanceLevel;
};

export const ModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    crossRegionStatus: optionalKey(optionalRestJsonMember(CrossRegionStatus)),
    supportsPromptCaching: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    supportedAIPromptTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(AIPromptType)),
    ),
    modelLifecycle: optionalKey(optionalRestJsonMember(ModelLifecycle)),
    legacyTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endOfLifeTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    globalResiliencyStatus: optionalKey(
      optionalRestJsonMember(GlobalResiliencyStatus),
    ),
  }).annotate({ identifier: "ModelSummary" }),
);

export type ModelSummary = {
  readonly modelId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly crossRegionStatus?: CrossRegionStatus;
  readonly supportsPromptCaching?: typeof Schema_Boolean.Type;
  readonly supportedAIPromptTypes?: ReadonlyArray<AIPromptType>;
  readonly modelLifecycle?: ModelLifecycle;
  readonly legacyTimestamp?: typeof Schema_Number.Type;
  readonly endOfLifeTimestamp?: typeof Schema_Number.Type;
  readonly globalResiliencyStatus?: GlobalResiliencyStatus;
};

export const QueryInputData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        queryTextInputData: QueryTextInputData,
      }).annotate({ title: "queryTextInputData" }),
      Struct({
        intentInputData: IntentInputData,
      }).annotate({ title: "intentInputData" }),
      Struct({
        caseSummarizationInputData: CaseSummarizationInputData,
      }).annotate({ title: "caseSummarizationInputData" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QueryInputData" }),
);

export type QueryInputData =
  | {
      readonly queryTextInputData: QueryTextInputData;
    }
  | {
      readonly intentInputData: IntentInputData;
    }
  | {
      readonly caseSummarizationInputData: CaseSummarizationInputData;
    };

export const RetrieveResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: Schema_String.check(schemaPattern_4),
    sourceId: Schema_String.annotate({ format: "password" }),
    referenceType: ReferenceType,
    contentText: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "RetrieveResult" }),
);

export type RetrieveResult = {
  readonly associationId: typeof Schema_String.Type;
  readonly sourceId: typeof Schema_String.Type;
  readonly referenceType: ReferenceType;
  readonly contentText: typeof Schema_String.Type;
};

export const ContentReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    knowledgeBaseId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    contentArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    contentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    sourceURL: optionalKey(optionalRestJsonMember(Schema_String)),
    referenceType: optionalKey(optionalRestJsonMember(ReferenceType)),
  }).annotate({ identifier: "ContentReference" }),
);

export type ContentReference = {
  readonly knowledgeBaseArn?: typeof Schema_String.Type;
  readonly knowledgeBaseId?: typeof Schema_String.Type;
  readonly contentArn?: typeof Schema_String.Type;
  readonly contentId?: typeof Schema_String.Type;
  readonly sourceURL?: typeof Schema_String.Type;
  readonly referenceType?: ReferenceType;
};

export const RetrieveError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: Schema_String.check(schemaPattern_4),
    code: RetrieveErrorCode,
    message: Schema_String.check(isMaxCodePoints(1024)),
  }).annotate({ identifier: "RetrieveError" }),
);

export type RetrieveError = {
  readonly associationId: typeof Schema_String.Type;
  readonly code: RetrieveErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const ConversationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    selfServiceConversationHistory: Schema_Array(
      SelfServiceConversationHistory,
    ).check(isMinLength(0), isMaxLength(10)),
  }).annotate({ identifier: "ConversationContext" }),
);

export type ConversationContext = {
  readonly selfServiceConversationHistory: ReadonlyArray<SelfServiceConversationHistory>;
};

export const GuardrailTopicConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_15,
    ),
    definition: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    examples: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(100),
          ),
        ).check(isMinLength(0)),
      ),
    ),
    type: GuardrailTopicType,
  }).annotate({ identifier: "GuardrailTopicConfig" }),
);

export type GuardrailTopicConfig = {
  readonly name: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly examples?: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: GuardrailTopicType;
};

export const GuardrailContentFilterConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: GuardrailContentFilterType,
      inputStrength: GuardrailFilterStrength,
      outputStrength: GuardrailFilterStrength,
    }).annotate({ identifier: "GuardrailContentFilterConfig" }),
);

export type GuardrailContentFilterConfig = {
  readonly type: GuardrailContentFilterType;
  readonly inputStrength: GuardrailFilterStrength;
  readonly outputStrength: GuardrailFilterStrength;
};

export const GuardrailManagedWordsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: GuardrailManagedWordsType,
    }).annotate({ identifier: "GuardrailManagedWordsConfig" }),
);

export type GuardrailManagedWordsConfig = {
  readonly type: GuardrailManagedWordsType;
};

export const GuardrailPiiEntityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: GuardrailPiiEntityType,
    action: GuardrailSensitiveInformationAction,
  }).annotate({ identifier: "GuardrailPiiEntityConfig" }),
);

export type GuardrailPiiEntityConfig = {
  readonly type: GuardrailPiiEntityType;
  readonly action: GuardrailSensitiveInformationAction;
};

export const GuardrailRegexConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(100),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    pattern: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
    ),
    action: GuardrailSensitiveInformationAction,
  }).annotate({ identifier: "GuardrailRegexConfig" }),
);

export type GuardrailRegexConfig = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly pattern: typeof Schema_String.Type;
  readonly action: GuardrailSensitiveInformationAction;
};

export const GuardrailContextualGroundingFilterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: GuardrailContextualGroundingFilterType,
      threshold: Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "GuardrailContextualGroundingFilterConfig" }),
  );

export type GuardrailContextualGroundingFilterConfig = {
  readonly type: GuardrailContextualGroundingFilterType;
  readonly threshold: typeof Schema_Number.Type;
};

export const AssistantCapabilityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: optionalKey(optionalRestJsonMember(AssistantCapabilityType)),
    }).annotate({ identifier: "AssistantCapabilityConfiguration" }),
  );

export type AssistantCapabilityConfiguration = {
  readonly type?: AssistantCapabilityType;
};

export const AssistantAssociationOutputData = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          knowledgeBaseAssociation: KnowledgeBaseAssociationData,
        }).annotate({ title: "knowledgeBaseAssociation" }),
        Struct({
          externalBedrockKnowledgeBaseConfig:
            ExternalBedrockKnowledgeBaseConfig,
        }).annotate({ title: "externalBedrockKnowledgeBaseConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AssistantAssociationOutputData" }),
);

export type AssistantAssociationOutputData =
  | {
      readonly knowledgeBaseAssociation: KnowledgeBaseAssociationData;
    }
  | {
      readonly externalBedrockKnowledgeBaseConfig: ExternalBedrockKnowledgeBaseConfig;
    };

export const SystemAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    customerEndpoint: optionalKey(
      optionalRestJsonMember(SystemEndpointAttributes),
    ),
    systemEndpoint: optionalKey(
      optionalRestJsonMember(SystemEndpointAttributes),
    ),
  }).annotate({ identifier: "SystemAttributes" }),
);

export type SystemAttributes = {
  readonly name?: typeof Schema_String.Type;
  readonly customerEndpoint?: SystemEndpointAttributes;
  readonly systemEndpoint?: SystemEndpointAttributes;
};

export const QuickResponseContents = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    plainText: optionalKey(
      optionalRestJsonMember(QuickResponseContentProvider),
    ),
    markdown: optionalKey(optionalRestJsonMember(QuickResponseContentProvider)),
  }).annotate({ identifier: "QuickResponseContents" }),
);

export type QuickResponseContents = {
  readonly plainText?: QuickResponseContentProvider;
  readonly markdown?: QuickResponseContentProvider;
};

export const RecommendationTriggerData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        query: QueryRecommendationTriggerData,
      }).annotate({ title: "query" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RecommendationTriggerData" }),
);

export type RecommendationTriggerData = {
  readonly query: QueryRecommendationTriggerData;
};

export const GenerativeContentFeedbackData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relevance: Relevance,
    }).annotate({ identifier: "GenerativeContentFeedbackData" }),
);

export type GenerativeContentFeedbackData = {
  readonly relevance: Relevance;
};

export const QueryConditionItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: QueryConditionFieldName,
    comparator: QueryConditionComparisonOperator,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "QueryConditionItem" }),
);

export type QueryConditionItem = {
  readonly field: QueryConditionFieldName;
  readonly comparator: QueryConditionComparisonOperator;
  readonly value: typeof Schema_String.Type;
};

export const WhatsAppMessageTemplateSourceConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      businessAccountId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_18,
      ),
      templateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_19,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      language: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(5)),
        ),
      ),
      components: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(5000)),
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(WhatsAppSourceConfigurationStatus),
      ),
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
    }).annotate({
      identifier: "WhatsAppMessageTemplateSourceConfigurationSummary",
    }),
  );

export type WhatsAppMessageTemplateSourceConfigurationSummary = {
  readonly businessAccountId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly language?: typeof Schema_String.Type;
  readonly components?: ReadonlyArray<typeof Schema_String.Type>;
  readonly status?: WhatsAppSourceConfigurationStatus;
  readonly statusReason?: typeof Schema_String.Type;
};

export const RetrievalFilterConfiguration: Codec<RetrievalFilterConfiguration> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          andAll: Schema_Array(
            suspend(
              (): Codec<RetrievalFilterConfiguration> =>
                RetrievalFilterConfiguration,
            ),
          ).check(isMinLength(2)),
        }).annotate({ title: "andAll" }),
        Struct({
          equals: FilterAttribute,
        }).annotate({ title: "equals" }),
        Struct({
          greaterThan: FilterAttribute,
        }).annotate({ title: "greaterThan" }),
        Struct({
          greaterThanOrEquals: FilterAttribute,
        }).annotate({ title: "greaterThanOrEquals" }),
        Struct({
          in: FilterAttribute,
        }).annotate({ title: "in" }),
        Struct({
          lessThan: FilterAttribute,
        }).annotate({ title: "lessThan" }),
        Struct({
          lessThanOrEquals: FilterAttribute,
        }).annotate({ title: "lessThanOrEquals" }),
        Struct({
          listContains: FilterAttribute,
        }).annotate({ title: "listContains" }),
        Struct({
          notEquals: FilterAttribute,
        }).annotate({ title: "notEquals" }),
        Struct({
          notIn: FilterAttribute,
        }).annotate({ title: "notIn" }),
        Struct({
          orAll: Schema_Array(
            suspend(
              (): Codec<RetrievalFilterConfiguration> =>
                RetrievalFilterConfiguration,
            ),
          ).check(isMinLength(2)),
        }).annotate({ title: "orAll" }),
        Struct({
          startsWith: FilterAttribute,
        }).annotate({ title: "startsWith" }),
        Struct({
          stringContains: FilterAttribute,
        }).annotate({ title: "stringContains" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RetrievalFilterConfiguration" }),
  );

export type RetrievalFilterConfiguration =
  | {
      readonly andAll: ReadonlyArray<RetrievalFilterConfiguration>;
    }
  | {
      readonly equals: FilterAttribute;
    }
  | {
      readonly greaterThan: FilterAttribute;
    }
  | {
      readonly greaterThanOrEquals: FilterAttribute;
    }
  | {
      readonly in: FilterAttribute;
    }
  | {
      readonly lessThan: FilterAttribute;
    }
  | {
      readonly lessThanOrEquals: FilterAttribute;
    }
  | {
      readonly listContains: FilterAttribute;
    }
  | {
      readonly notEquals: FilterAttribute;
    }
  | {
      readonly notIn: FilterAttribute;
    }
  | {
      readonly orAll: ReadonlyArray<RetrievalFilterConfiguration>;
    }
  | {
      readonly startsWith: FilterAttribute;
    }
  | {
      readonly stringContains: FilterAttribute;
    };

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: FilterField,
    operator: FilterOperator,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly field: FilterField;
  readonly operator: FilterOperator;
  readonly value: typeof Schema_String.Type;
};

export const MessageTemplateQueryField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    operator: MessageTemplateQueryOperator,
    allowFuzziness: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    priority: optionalKey(optionalRestJsonMember(Priority)),
  }).annotate({ identifier: "MessageTemplateQueryField" }),
);

export type MessageTemplateQueryField = {
  readonly name: typeof Schema_String.Type;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: MessageTemplateQueryOperator;
  readonly allowFuzziness?: typeof Schema_Boolean.Type;
  readonly priority?: Priority;
};

export const MessageTemplateFilterField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    operator: MessageTemplateFilterOperator,
    includeNoExistence: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "MessageTemplateFilterField" }),
);

export type MessageTemplateFilterField = {
  readonly name: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: MessageTemplateFilterOperator;
  readonly includeNoExistence?: typeof Schema_Boolean.Type;
};

export const MessageTemplateOrderField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    order: optionalKey(optionalRestJsonMember(Order)),
  }).annotate({ identifier: "MessageTemplateOrderField" }),
);

export type MessageTemplateOrderField = {
  readonly name: typeof Schema_String.Type;
  readonly order?: Order;
};

export const QuickResponseOrderField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    order: optionalKey(optionalRestJsonMember(Order)),
  }).annotate({ identifier: "QuickResponseOrderField" }),
);

export type QuickResponseOrderField = {
  readonly name: typeof Schema_String.Type;
  readonly order?: Order;
};

export const QuickResponseQueryField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    operator: QuickResponseQueryOperator,
    allowFuzziness: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    priority: optionalKey(optionalRestJsonMember(Priority)),
  }).annotate({ identifier: "QuickResponseQueryField" }),
);

export type QuickResponseQueryField = {
  readonly name: typeof Schema_String.Type;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: QuickResponseQueryOperator;
  readonly allowFuzziness?: typeof Schema_Boolean.Type;
  readonly priority?: Priority;
};

export const QuickResponseFilterField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    operator: QuickResponseFilterOperator,
    includeNoExistence: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "QuickResponseFilterField" }),
);

export type QuickResponseFilterField = {
  readonly name: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: QuickResponseFilterOperator;
  readonly includeNoExistence?: typeof Schema_Boolean.Type;
};

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        connectConfiguration: ConnectConfiguration,
      }).annotate({ title: "connectConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Configuration" }),
);

export type Configuration = {
  readonly connectConfiguration: ConnectConfiguration;
};

export const HierarchicalChunkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      levelConfigurations: Schema_Array(
        HierarchicalChunkingLevelConfiguration,
      ).check(isMinLength(2), isMaxLength(2)),
      overlapTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "HierarchicalChunkingConfiguration" }),
  );

export type HierarchicalChunkingConfiguration = {
  readonly levelConfigurations: ReadonlyArray<HierarchicalChunkingLevelConfiguration>;
  readonly overlapTokens: typeof Schema_Number.Type;
};

export const BedrockFoundationModelConfigurationForParsing =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_21,
      ),
      parsingPrompt: optionalKey(optionalRestJsonMember(ParsingPrompt)),
    }).annotate({
      identifier: "BedrockFoundationModelConfigurationForParsing",
    }),
  );

export type BedrockFoundationModelConfigurationForParsing = {
  readonly modelArn: typeof Schema_String.Type;
  readonly parsingPrompt?: ParsingPrompt;
};

export const EmailMessageTemplateContentBody = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      plainText: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
      html: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
    }).annotate({ identifier: "EmailMessageTemplateContentBody" }),
);

export type EmailMessageTemplateContentBody = {
  readonly plainText?: MessageTemplateBodyContentProvider;
  readonly html?: MessageTemplateBodyContentProvider;
};

export const SMSMessageTemplateContentBody = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      plainText: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
    }).annotate({ identifier: "SMSMessageTemplateContentBody" }),
);

export type SMSMessageTemplateContentBody = {
  readonly plainText?: MessageTemplateBodyContentProvider;
};

export const PushADMMessageTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      title: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      body: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
      action: optionalKey(optionalRestJsonMember(PushMessageAction)),
      sound: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      url: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      imageUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      imageIconUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      smallImageIconUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      rawContent: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
    }).annotate({ identifier: "PushADMMessageTemplateContent" }),
);

export type PushADMMessageTemplateContent = {
  readonly title?: typeof Schema_String.Type;
  readonly body?: MessageTemplateBodyContentProvider;
  readonly action?: PushMessageAction;
  readonly sound?: typeof Schema_String.Type;
  readonly url?: typeof Schema_String.Type;
  readonly imageUrl?: typeof Schema_String.Type;
  readonly imageIconUrl?: typeof Schema_String.Type;
  readonly smallImageIconUrl?: typeof Schema_String.Type;
  readonly rawContent?: MessageTemplateBodyContentProvider;
};

export const PushAPNSMessageTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      title: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      body: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
      action: optionalKey(optionalRestJsonMember(PushMessageAction)),
      sound: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      url: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      mediaUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      rawContent: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
    }).annotate({ identifier: "PushAPNSMessageTemplateContent" }),
);

export type PushAPNSMessageTemplateContent = {
  readonly title?: typeof Schema_String.Type;
  readonly body?: MessageTemplateBodyContentProvider;
  readonly action?: PushMessageAction;
  readonly sound?: typeof Schema_String.Type;
  readonly url?: typeof Schema_String.Type;
  readonly mediaUrl?: typeof Schema_String.Type;
  readonly rawContent?: MessageTemplateBodyContentProvider;
};

export const PushFCMMessageTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      title: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      body: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
      action: optionalKey(optionalRestJsonMember(PushMessageAction)),
      sound: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      url: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      imageUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      imageIconUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      smallImageIconUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      rawContent: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
    }).annotate({ identifier: "PushFCMMessageTemplateContent" }),
);

export type PushFCMMessageTemplateContent = {
  readonly title?: typeof Schema_String.Type;
  readonly body?: MessageTemplateBodyContentProvider;
  readonly action?: PushMessageAction;
  readonly sound?: typeof Schema_String.Type;
  readonly url?: typeof Schema_String.Type;
  readonly imageUrl?: typeof Schema_String.Type;
  readonly imageIconUrl?: typeof Schema_String.Type;
  readonly smallImageIconUrl?: typeof Schema_String.Type;
  readonly rawContent?: MessageTemplateBodyContentProvider;
};

export const PushBaiduMessageTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      title: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      body: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
      action: optionalKey(optionalRestJsonMember(PushMessageAction)),
      sound: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      url: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      imageUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      imageIconUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      smallImageIconUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      rawContent: optionalKey(
        optionalRestJsonMember(MessageTemplateBodyContentProvider),
      ),
    }).annotate({ identifier: "PushBaiduMessageTemplateContent" }),
);

export type PushBaiduMessageTemplateContent = {
  readonly title?: typeof Schema_String.Type;
  readonly body?: MessageTemplateBodyContentProvider;
  readonly action?: PushMessageAction;
  readonly sound?: typeof Schema_String.Type;
  readonly url?: typeof Schema_String.Type;
  readonly imageUrl?: typeof Schema_String.Type;
  readonly imageIconUrl?: typeof Schema_String.Type;
  readonly smallImageIconUrl?: typeof Schema_String.Type;
  readonly rawContent?: MessageTemplateBodyContentProvider;
};

export const DocumentText = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    highlights: optionalKey(optionalRestJsonMember(Schema_Array(Highlight))),
  }).annotate({ identifier: "DocumentText" }),
);

export type DocumentText = {
  readonly text?: typeof Schema_String.Type;
  readonly highlights?: ReadonlyArray<Highlight>;
};

export const ToolOutputFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jsonPath: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    outputConfiguration: optionalKey(
      optionalRestJsonMember(ToolOutputConfiguration),
    ),
  }).annotate({ identifier: "ToolOutputFilter" }),
);

export type ToolOutputFilter = {
  readonly jsonPath: typeof Schema_String.Type;
  readonly outputConfiguration?: ToolOutputConfiguration;
};

export const DelegateAgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentTarget: AgentTarget,
    instruction: optionalKey(optionalRestJsonMember(MultiAgentInstruction)),
  }).annotate({ identifier: "DelegateAgentConfiguration" }),
);

export type DelegateAgentConfiguration = {
  readonly agentTarget: AgentTarget;
  readonly instruction?: MultiAgentInstruction;
};

export const HandoffAgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentTarget: AgentTarget,
    instruction: optionalKey(optionalRestJsonMember(MultiAgentInstruction)),
    audioStreamingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    immediateHandoff: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "HandoffAgentConfiguration" }),
);

export type HandoffAgentConfiguration = {
  readonly agentTarget: AgentTarget;
  readonly instruction?: MultiAgentInstruction;
  readonly audioStreamingEnabled?: typeof Schema_Boolean.Type;
  readonly immediateHandoff?: typeof Schema_Boolean.Type;
};

export const UrlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    seedUrls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SeedUrl).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "UrlConfiguration" }),
);

export type UrlConfiguration = {
  readonly seedUrls?: ReadonlyArray<SeedUrl>;
};

export const ProfileCatalogItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    category: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    additionalInformation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    imageLink: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    link: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    price: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    attributes: optionalKey(
      optionalRestJsonMember(ProfileCatalogItemAttributes),
    ),
  }).annotate({ identifier: "ProfileCatalogItem" }),
);

export type ProfileCatalogItem = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly code?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly category?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly additionalInformation?: typeof Schema_String.Type;
  readonly imageLink?: typeof Schema_String.Type;
  readonly link?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly price?: typeof Schema_String.Type;
  readonly attributes?: ProfileCatalogItemAttributes;
};

export const Citation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    title: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    knowledgeBaseId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    citationSpan: CitationSpan,
    sourceURL: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    referenceType: ReferenceType,
  }).annotate({ identifier: "Citation" }),
);

export type Citation = {
  readonly contentId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly knowledgeBaseId?: typeof Schema_String.Type;
  readonly citationSpan: CitationSpan;
  readonly sourceURL?: typeof Schema_String.Type;
  readonly referenceType: ReferenceType;
};

export const SpanTextValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    citations: optionalKey(optionalRestJsonMember(Schema_Array(SpanCitation))),
    aiGuardrailAssessment: optionalKey(
      optionalRestJsonMember(AIGuardrailAssessment),
    ),
  }).annotate({ identifier: "SpanTextValue" }),
);

export type SpanTextValue = {
  readonly value: typeof Schema_String.Type;
  readonly citations?: ReadonlyArray<SpanCitation>;
  readonly aiGuardrailAssessment?: AIGuardrailAssessment;
};

export const GuardrailPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyType: GuardrailPolicyType,
    action: GuardrailAction,
    details: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "GuardrailPolicyResult" }),
);

export type GuardrailPolicyResult = {
  readonly policyType: GuardrailPolicyType;
  readonly action: GuardrailAction;
  readonly details?: typeof Schema_String.Type;
};

export const ToolOverrideConstantInputValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: ToolOverrideInputValueType,
      value: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
    }).annotate({ identifier: "ToolOverrideConstantInputValue" }),
);

export type ToolOverrideConstantInputValue = {
  readonly type: ToolOverrideInputValueType;
  readonly value: typeof Schema_String.Type;
};

export const DestinationTypeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          contextData: ContextDataDestinationConfiguration,
        }).annotate({ title: "contextData" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DestinationTypeConfiguration" }),
);

export type DestinationTypeConfiguration = {
  readonly contextData: ContextDataDestinationConfiguration;
};

export const DataRequestFulfillmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataRequestType: DataRequestType,
      maxSingleContextCharacters: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(150000).annotate({
              expected: "a value less than or equal to 150000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DataRequestFulfillmentConfiguration" }),
  );

export type DataRequestFulfillmentConfiguration = {
  readonly dataRequestType: DataRequestType;
  readonly maxSingleContextCharacters?: typeof Schema_Number.Type;
};

export const ListMessageTemplateVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messageTemplateVersionSummaries: Schema_Array(
        MessageTemplateVersionSummary,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListMessageTemplateVersionsResponseContent = {
  readonly messageTemplateVersionSummaries: ReadonlyArray<MessageTemplateVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateMessageTemplateAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attachment: optionalKey(
        optionalRestJsonMember(MessageTemplateAttachment),
      ),
    }),
  );

export type CreateMessageTemplateAttachmentResponseContent = {
  readonly attachment?: MessageTemplateAttachment;
};

export const CreateAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AssistantType,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
  }),
);

export type CreateAssistantRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AssistantType;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
};

export const ListAIGuardrailsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aiGuardrailSummaries: Schema_Array(AIGuardrailSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAIGuardrailsResponseContent = {
  readonly aiGuardrailSummaries: ReadonlyArray<AIGuardrailSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AIGuardrailVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aiGuardrailSummary: optionalKey(optionalRestJsonMember(AIGuardrailSummary)),
    versionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AIGuardrailVersionSummary" }),
);

export type AIGuardrailVersionSummary = {
  readonly aiGuardrailSummary?: AIGuardrailSummary;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const ListAIPromptsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aiPromptSummaries: Schema_Array(AIPromptSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAIPromptsResponseContent = {
  readonly aiPromptSummaries: ReadonlyArray<AIPromptSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AIPromptVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aiPromptSummary: optionalKey(optionalRestJsonMember(AIPromptSummary)),
    versionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AIPromptVersionSummary" }),
);

export type AIPromptVersionSummary = {
  readonly aiPromptSummary?: AIPromptSummary;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const CreateAIPromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AIPromptType,
    templateConfiguration: AIPromptTemplateConfiguration,
    visibilityStatus: VisibilityStatus,
    templateType: AIPromptTemplateType,
    modelId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    apiFormat: AIPromptAPIFormat,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    inferenceConfiguration: optionalKey(
      optionalRestJsonMember(AIPromptInferenceConfiguration),
    ),
  }),
);

export type CreateAIPromptRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AIPromptType;
  readonly templateConfiguration: AIPromptTemplateConfiguration;
  readonly visibilityStatus: VisibilityStatus;
  readonly templateType: AIPromptTemplateType;
  readonly modelId: typeof Schema_String.Type;
  readonly apiFormat: AIPromptAPIFormat;
  readonly tags?: Tags;
  readonly description?: typeof Schema_String.Type;
  readonly inferenceConfiguration?: AIPromptInferenceConfiguration;
};

export const UpdateAIPromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    aiPromptId: Schema_String.check(schemaPattern_2),
    visibilityStatus: VisibilityStatus,
    templateConfiguration: optionalKey(
      optionalRestJsonMember(AIPromptTemplateConfiguration),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    modelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    inferenceConfiguration: optionalKey(
      optionalRestJsonMember(AIPromptInferenceConfiguration),
    ),
  }),
);

export type UpdateAIPromptRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly templateConfiguration?: AIPromptTemplateConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly modelId?: typeof Schema_String.Type;
  readonly inferenceConfiguration?: AIPromptInferenceConfiguration;
};

export const AIPromptData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    aiPromptId: Schema_String.check(schemaPattern_4),
    aiPromptArn: Schema_String.check(schemaPattern_10),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AIPromptType,
    templateType: AIPromptTemplateType,
    modelId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    apiFormat: AIPromptAPIFormat,
    templateConfiguration: AIPromptTemplateConfiguration,
    inferenceConfiguration: optionalKey(
      optionalRestJsonMember(AIPromptInferenceConfiguration),
    ),
    modifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    visibilityStatus: VisibilityStatus,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    origin: optionalKey(optionalRestJsonMember(Origin)),
    status: optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "AIPromptData" }),
);

export type AIPromptData = {
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly aiPromptId: typeof Schema_String.Type;
  readonly aiPromptArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AIPromptType;
  readonly templateType: AIPromptTemplateType;
  readonly modelId: typeof Schema_String.Type;
  readonly apiFormat: AIPromptAPIFormat;
  readonly templateConfiguration: AIPromptTemplateConfiguration;
  readonly inferenceConfiguration?: AIPromptInferenceConfiguration;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly tags?: Tags;
  readonly origin?: Origin;
  readonly status?: Status;
};

export const CreateAssistantAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistantId: Schema_String.check(schemaPattern),
      associationType: AssociationType,
      association: AssistantAssociationInputData,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateAssistantAssociationRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly associationType: AssociationType;
  readonly association: AssistantAssociationInputData;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const CreateContentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      content: optionalKey(optionalRestJsonMember(ContentData)),
    }),
);

export type CreateContentResponseContent = {
  readonly content?: ContentData;
};

export const GetContentResponseContent = CreateContentResponseContent;

export type GetContentResponseContent = {
  readonly content?: ContentData;
};

export const UpdateContentResponseContent = CreateContentResponseContent;

export type UpdateContentResponseContent = {
  readonly content?: ContentData;
};

export const GetContentSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contentSummary: optionalKey(optionalRestJsonMember(ContentSummary)),
    }),
  );

export type GetContentSummaryResponseContent = {
  readonly contentSummary?: ContentSummary;
};

export const ListContentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contentSummaries: Schema_Array(ContentSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListContentsResponseContent = {
  readonly contentSummaries: ReadonlyArray<ContentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchContentResponseContent = ListContentsResponseContent;

export type SearchContentResponseContent = {
  readonly contentSummaries: ReadonlyArray<ContentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateContentAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      knowledgeBaseId: Schema_String.check(schemaPattern),
      contentId: Schema_String.check(schemaPattern),
      associationType: ContentAssociationType,
      association: ContentAssociationContents,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateContentAssociationRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly associationType: ContentAssociationType;
  readonly association: ContentAssociationContents;
  readonly tags?: Tags;
};

export const ContentAssociationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    contentId: Schema_String.check(schemaPattern_4),
    contentArn: Schema_String.check(schemaPattern_10),
    contentAssociationId: Schema_String.check(schemaPattern_4),
    contentAssociationArn: Schema_String.check(schemaPattern_10),
    associationType: ContentAssociationType,
    associationData: ContentAssociationContents,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "ContentAssociationData" }),
);

export type ContentAssociationData = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly contentArn: typeof Schema_String.Type;
  readonly contentAssociationId: typeof Schema_String.Type;
  readonly contentAssociationArn: typeof Schema_String.Type;
  readonly associationType: ContentAssociationType;
  readonly associationData: ContentAssociationContents;
  readonly tags?: Tags;
};

export const ContentAssociationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    contentId: Schema_String.check(schemaPattern_4),
    contentArn: Schema_String.check(schemaPattern_10),
    contentAssociationId: Schema_String.check(schemaPattern_4),
    contentAssociationArn: Schema_String.check(schemaPattern_10),
    associationType: ContentAssociationType,
    associationData: ContentAssociationContents,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "ContentAssociationSummary" }),
);

export type ContentAssociationSummary = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly contentId: typeof Schema_String.Type;
  readonly contentArn: typeof Schema_String.Type;
  readonly contentAssociationId: typeof Schema_String.Type;
  readonly contentAssociationArn: typeof Schema_String.Type;
  readonly associationType: ContentAssociationType;
  readonly associationData: ContentAssociationContents;
  readonly tags?: Tags;
};

export const MessageTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageTemplateArn: Schema_String.check(schemaPattern_3),
    messageTemplateId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    channel: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(10),
        ),
      ),
    ),
    channelSubtype: ChannelSubtype,
    createdTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(MessageTemplateSourceConfiguration),
    ),
    activeVersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "MessageTemplateSummary" }),
);

export type MessageTemplateSummary = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
  readonly createdTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly lastModifiedBy: typeof Schema_String.Type;
  readonly sourceConfiguration?: MessageTemplateSourceConfiguration;
  readonly activeVersionNumber?: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const ListQuickResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      quickResponseSummaries: Schema_Array(QuickResponseSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListQuickResponsesResponseContent = {
  readonly quickResponseSummaries: ReadonlyArray<QuickResponseSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        tagCondition: TagCondition,
      }).annotate({ title: "tagCondition" }),
      Struct({
        andConditions: Schema_Array(TagCondition),
      }).annotate({ title: "andConditions" }),
      Struct({
        orConditions: Schema_Array(OrCondition),
      }).annotate({ title: "orConditions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TagFilter" }),
);

export type TagFilter =
  | {
      readonly tagCondition: TagCondition;
    }
  | {
      readonly andConditions: ReadonlyArray<TagCondition>;
    }
  | {
      readonly orConditions: ReadonlyArray<OrCondition>;
    };

export const UpdateSessionDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    namespace: optionalKey(optionalRestJsonMember(SessionDataNamespace)),
    data: Schema_Array(RuntimeSessionData).check(
      isMinLength(0),
      isMaxLength(50),
    ),
  }),
);

export type UpdateSessionDataRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly namespace?: SessionDataNamespace;
  readonly data: ReadonlyArray<RuntimeSessionData>;
};

export const UpdateSessionDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionArn: Schema_String.check(schemaPattern_10),
      sessionId: Schema_String.check(schemaPattern_4),
      namespace: SessionDataNamespace,
      data: Schema_Array(RuntimeSessionData).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    }),
  );

export type UpdateSessionDataResponseContent = {
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly namespace: SessionDataNamespace;
  readonly data: ReadonlyArray<RuntimeSessionData>;
};

export const GenerativeDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    completion: Schema_String.annotate({ format: "password" }),
    references: Schema_Array(suspend((): Codec<DataSummary> => DataSummary)),
    rankingData: RankingData,
  }).annotate({ identifier: "GenerativeDataDetails" }),
);

export type GenerativeDataDetails = {
  readonly completion: typeof Schema_String.Type;
  readonly references: ReadonlyArray<DataSummary>;
  readonly rankingData: RankingData;
};

export const ListModelsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelSummaries: Schema_Array(ModelSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListModelsResponseContent = {
  readonly modelSummaries: ReadonlyArray<ModelSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DataReference = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        contentReference: ContentReference,
      }).annotate({ title: "contentReference" }),
      Struct({
        generativeReference: GenerativeReference,
      }).annotate({ title: "generativeReference" }),
      Struct({
        suggestedMessageReference: SuggestedMessageReference,
      }).annotate({ title: "suggestedMessageReference" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataReference" }),
);

export type DataReference =
  | {
      readonly contentReference: ContentReference;
    }
  | {
      readonly generativeReference: GenerativeReference;
    }
  | {
      readonly suggestedMessageReference: SuggestedMessageReference;
    };

export const RetrieveResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    results: Schema_Array(RetrieveResult),
    errors: optionalKey(
      optionalRestJsonMember(Schema_Array(RetrieveError).check(isMaxLength(5))),
    ),
  }),
);

export type RetrieveResponseContent = {
  readonly results: ReadonlyArray<RetrieveResult>;
  readonly errors?: ReadonlyArray<RetrieveError>;
};

export const AIGuardrailTopicPolicyConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      topicsConfig: Schema_Array(GuardrailTopicConfig).check(isMinLength(1)),
    }).annotate({ identifier: "AIGuardrailTopicPolicyConfig" }),
);

export type AIGuardrailTopicPolicyConfig = {
  readonly topicsConfig: ReadonlyArray<GuardrailTopicConfig>;
};

export const AIGuardrailContentPolicyConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filtersConfig: Schema_Array(GuardrailContentFilterConfig).check(
        isMinLength(1),
        isMaxLength(6),
      ),
    }).annotate({ identifier: "AIGuardrailContentPolicyConfig" }),
);

export type AIGuardrailContentPolicyConfig = {
  readonly filtersConfig: ReadonlyArray<GuardrailContentFilterConfig>;
};

export const AIGuardrailWordPolicyConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      wordsConfig: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailWordConfig).check(isMinLength(1)),
        ),
      ),
      managedWordListsConfig: optionalKey(
        optionalRestJsonMember(Schema_Array(GuardrailManagedWordsConfig)),
      ),
    }).annotate({ identifier: "AIGuardrailWordPolicyConfig" }),
);

export type AIGuardrailWordPolicyConfig = {
  readonly wordsConfig?: ReadonlyArray<GuardrailWordConfig>;
  readonly managedWordListsConfig?: ReadonlyArray<GuardrailManagedWordsConfig>;
};

export const AIGuardrailSensitiveInformationPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      piiEntitiesConfig: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailPiiEntityConfig).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      regexesConfig: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailRegexConfig).check(isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "AIGuardrailSensitiveInformationPolicyConfig" }),
  );

export type AIGuardrailSensitiveInformationPolicyConfig = {
  readonly piiEntitiesConfig?: ReadonlyArray<GuardrailPiiEntityConfig>;
  readonly regexesConfig?: ReadonlyArray<GuardrailRegexConfig>;
};

export const AIGuardrailContextualGroundingPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filtersConfig: Schema_Array(
        GuardrailContextualGroundingFilterConfig,
      ).check(isMinLength(1)),
    }).annotate({ identifier: "AIGuardrailContextualGroundingPolicyConfig" }),
  );

export type AIGuardrailContextualGroundingPolicyConfig = {
  readonly filtersConfig: ReadonlyArray<GuardrailContextualGroundingFilterConfig>;
};

export const AssistantData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AssistantType,
    status: AssistantStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    integrationConfiguration: optionalKey(
      optionalRestJsonMember(AssistantIntegrationConfiguration),
    ),
    capabilityConfiguration: optionalKey(
      optionalRestJsonMember(AssistantCapabilityConfiguration),
    ),
    aiAgentConfiguration: optionalKey(
      optionalRestJsonMember(AIAgentConfigurationMap),
    ),
    orchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Array(OrchestratorConfigurationEntry)),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    assistantGlobalResiliencyStatus: optionalKey(
      optionalRestJsonMember(AssistantGlobalResiliencyStatus),
    ),
  }).annotate({ identifier: "AssistantData" }),
);

export type AssistantData = {
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AssistantType;
  readonly status: AssistantStatus;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly integrationConfiguration?: AssistantIntegrationConfiguration;
  readonly capabilityConfiguration?: AssistantCapabilityConfiguration;
  readonly aiAgentConfiguration?: AIAgentConfigurationMap;
  readonly orchestratorConfigurationList?: ReadonlyArray<OrchestratorConfigurationEntry>;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly assistantGlobalResiliencyStatus?: AssistantGlobalResiliencyStatus;
};

export const AssistantSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AssistantType,
    status: AssistantStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    integrationConfiguration: optionalKey(
      optionalRestJsonMember(AssistantIntegrationConfiguration),
    ),
    capabilityConfiguration: optionalKey(
      optionalRestJsonMember(AssistantCapabilityConfiguration),
    ),
    aiAgentConfiguration: optionalKey(
      optionalRestJsonMember(AIAgentConfigurationMap),
    ),
    orchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Array(OrchestratorConfigurationEntry)),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "AssistantSummary" }),
);

export type AssistantSummary = {
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AssistantType;
  readonly status: AssistantStatus;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly integrationConfiguration?: AssistantIntegrationConfiguration;
  readonly capabilityConfiguration?: AssistantCapabilityConfiguration;
  readonly aiAgentConfiguration?: AIAgentConfigurationMap;
  readonly orchestratorConfigurationList?: ReadonlyArray<OrchestratorConfigurationEntry>;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
};

export const AssistantAssociationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantAssociationId: Schema_String.check(schemaPattern_4),
    assistantAssociationArn: Schema_String.check(schemaPattern_10),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    associationType: AssociationType,
    associationData: AssistantAssociationOutputData,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "AssistantAssociationData" }),
);

export type AssistantAssociationData = {
  readonly assistantAssociationId: typeof Schema_String.Type;
  readonly assistantAssociationArn: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly associationType: AssociationType;
  readonly associationData: AssistantAssociationOutputData;
  readonly tags?: Tags;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
};

export const AssistantAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantAssociationId: Schema_String.check(schemaPattern_4),
      assistantAssociationArn: Schema_String.check(schemaPattern_10),
      assistantId: Schema_String.check(schemaPattern_4),
      assistantArn: Schema_String.check(schemaPattern_10),
      associationType: AssociationType,
      associationData: AssistantAssociationOutputData,
      tags: optionalKey(optionalRestJsonMember(Tags)),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(31),
            schemaPattern_13,
          ),
        ),
      ),
    }).annotate({ identifier: "AssistantAssociationSummary" }),
);

export type AssistantAssociationSummary = {
  readonly assistantAssociationId: typeof Schema_String.Type;
  readonly assistantAssociationArn: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly associationType: AssociationType;
  readonly associationData: AssistantAssociationOutputData;
  readonly tags?: Tags;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
};

export const QuickResponseData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quickResponseArn: Schema_String.check(schemaPattern_10),
    quickResponseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    contentType: Schema_String.check(schemaPattern_8),
    status: QuickResponseStatus,
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    contents: optionalKey(optionalRestJsonMember(QuickResponseContents)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    groupingConfiguration: optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    shortcutKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
      ),
    ),
    lastModifiedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    isActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    language: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "QuickResponseData" }),
);

export type QuickResponseData = {
  readonly quickResponseArn: typeof Schema_String.Type;
  readonly quickResponseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly status: QuickResponseStatus;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastModifiedTime: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly contents?: QuickResponseContents;
  readonly description?: typeof Schema_String.Type;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly shortcutKey?: typeof Schema_String.Type;
  readonly lastModifiedBy?: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly channels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly language?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const QuickResponseSearchResultData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      quickResponseArn: Schema_String.check(schemaPattern_10),
      quickResponseId: Schema_String.check(schemaPattern_4),
      knowledgeBaseArn: Schema_String.check(schemaPattern_10),
      knowledgeBaseId: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      contentType: Schema_String.check(schemaPattern_8),
      status: QuickResponseStatus,
      contents: QuickResponseContents,
      createdTime: Schema_Number.check(Schema_isFinite()),
      lastModifiedTime: Schema_Number.check(Schema_isFinite()),
      lastModifiedRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(31),
            schemaPattern_13,
          ),
        ),
      ),
      isActive: Schema_Boolean,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      groupingConfiguration: optionalKey(
        optionalRestJsonMember(GroupingConfiguration),
      ),
      shortcutKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
        ),
      ),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
      channels: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(10),
            ),
          ).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      language: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
        ),
      ),
      attributesNotInterpolated: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String)
            .annotate({ format: "password" })
            .check(
              isUnique().annotate({ expected: "an array with unique items" }),
            ),
        ),
      ),
      attributesInterpolated: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String)
            .annotate({ format: "password" })
            .check(
              isUnique().annotate({ expected: "an array with unique items" }),
            ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "QuickResponseSearchResultData" }),
);

export type QuickResponseSearchResultData = {
  readonly quickResponseArn: typeof Schema_String.Type;
  readonly quickResponseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly status: QuickResponseStatus;
  readonly contents: QuickResponseContents;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastModifiedTime: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly isActive: typeof Schema_Boolean.Type;
  readonly description?: typeof Schema_String.Type;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly shortcutKey?: typeof Schema_String.Type;
  readonly lastModifiedBy?: typeof Schema_String.Type;
  readonly channels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly language?: typeof Schema_String.Type;
  readonly attributesNotInterpolated?: ReadonlyArray<typeof Schema_String.Type>;
  readonly attributesInterpolated?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: Tags;
};

export const RecommendationTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_4),
    type: RecommendationTriggerType,
    source: RecommendationSourceType,
    data: RecommendationTriggerData,
    recommendationIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ).check(isMinLength(0), isMaxLength(25)),
  }).annotate({ identifier: "RecommendationTrigger" }),
);

export type RecommendationTrigger = {
  readonly id: typeof Schema_String.Type;
  readonly type: RecommendationTriggerType;
  readonly source: RecommendationSourceType;
  readonly data: RecommendationTriggerData;
  readonly recommendationIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ContentFeedbackData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        generativeContentFeedbackData: GenerativeContentFeedbackData,
      }).annotate({ title: "generativeContentFeedbackData" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentFeedbackData" }),
);

export type ContentFeedbackData = {
  readonly generativeContentFeedbackData: GenerativeContentFeedbackData;
};

export const QueryCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        single: QueryConditionItem,
      }).annotate({ title: "single" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QueryCondition" }),
);

export type QueryCondition = {
  readonly single: QueryConditionItem;
};

export const MessageTemplateSourceConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          whatsApp: WhatsAppMessageTemplateSourceConfigurationSummary,
        }).annotate({ title: "whatsApp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MessageTemplateSourceConfigurationSummary" }),
  );

export type MessageTemplateSourceConfigurationSummary = {
  readonly whatsApp: WhatsAppMessageTemplateSourceConfigurationSummary;
};

export const RetrievalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeSource: KnowledgeSource,
    filter: optionalKey(optionalRestJsonMember(RetrievalFilterConfiguration)),
    numberOfResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    overrideKnowledgeBaseSearchType: optionalKey(
      optionalRestJsonMember(KnowledgeBaseSearchType),
    ),
  }).annotate({ identifier: "RetrievalConfiguration" }),
);

export type RetrievalConfiguration = {
  readonly knowledgeSource: KnowledgeSource;
  readonly filter?: RetrievalFilterConfiguration;
  readonly numberOfResults?: typeof Schema_Number.Type;
  readonly overrideKnowledgeBaseSearchType?: KnowledgeBaseSearchType;
};

export const SearchExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: Schema_Array(Filter),
  }).annotate({ identifier: "SearchExpression" }),
);

export type SearchExpression = {
  readonly filters: ReadonlyArray<Filter>;
};

export const MessageTemplateSearchExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queries: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MessageTemplateQueryField).check(
            isMinLength(0),
            isMaxLength(4),
          ),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MessageTemplateFilterField).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      orderOnField: optionalKey(
        optionalRestJsonMember(MessageTemplateOrderField),
      ),
    }).annotate({ identifier: "MessageTemplateSearchExpression" }),
);

export type MessageTemplateSearchExpression = {
  readonly queries?: ReadonlyArray<MessageTemplateQueryField>;
  readonly filters?: ReadonlyArray<MessageTemplateFilterField>;
  readonly orderOnField?: MessageTemplateOrderField;
};

export const QuickResponseSearchExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queries: optionalKey(
        optionalRestJsonMember(
          Schema_Array(QuickResponseQueryField).check(
            isMinLength(0),
            isMaxLength(4),
          ),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(QuickResponseFilterField).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      orderOnField: optionalKey(
        optionalRestJsonMember(QuickResponseOrderField),
      ),
    }).annotate({ identifier: "QuickResponseSearchExpression" }),
);

export type QuickResponseSearchExpression = {
  readonly queries?: ReadonlyArray<QuickResponseQueryField>;
  readonly filters?: ReadonlyArray<QuickResponseFilterField>;
  readonly orderOnField?: QuickResponseOrderField;
};

export const ExternalSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: ExternalSource,
      configuration: Configuration,
    }).annotate({ identifier: "ExternalSourceConfiguration" }),
);

export type ExternalSourceConfiguration = {
  readonly source: ExternalSource;
  readonly configuration: Configuration;
};

export const ChunkingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chunkingStrategy: ChunkingStrategy,
    fixedSizeChunkingConfiguration: optionalKey(
      optionalRestJsonMember(FixedSizeChunkingConfiguration),
    ),
    hierarchicalChunkingConfiguration: optionalKey(
      optionalRestJsonMember(HierarchicalChunkingConfiguration),
    ),
    semanticChunkingConfiguration: optionalKey(
      optionalRestJsonMember(SemanticChunkingConfiguration),
    ),
  }).annotate({ identifier: "ChunkingConfiguration" }),
);

export type ChunkingConfiguration = {
  readonly chunkingStrategy: ChunkingStrategy;
  readonly fixedSizeChunkingConfiguration?: FixedSizeChunkingConfiguration;
  readonly hierarchicalChunkingConfiguration?: HierarchicalChunkingConfiguration;
  readonly semanticChunkingConfiguration?: SemanticChunkingConfiguration;
};

export const ParsingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parsingStrategy: ParsingStrategy,
    bedrockFoundationModelConfiguration: optionalKey(
      optionalRestJsonMember(BedrockFoundationModelConfigurationForParsing),
    ),
  }).annotate({ identifier: "ParsingConfiguration" }),
);

export type ParsingConfiguration = {
  readonly parsingStrategy: ParsingStrategy;
  readonly bedrockFoundationModelConfiguration?: BedrockFoundationModelConfigurationForParsing;
};

export const EmailMessageTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subject: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      body: optionalKey(
        optionalRestJsonMember(EmailMessageTemplateContentBody),
      ),
      headers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EmailHeader).check(isMinLength(0), isMaxLength(15)),
        ),
      ),
    }).annotate({ identifier: "EmailMessageTemplateContent" }),
);

export type EmailMessageTemplateContent = {
  readonly subject?: typeof Schema_String.Type;
  readonly body?: EmailMessageTemplateContentBody;
  readonly headers?: ReadonlyArray<EmailHeader>;
};

export const SMSMessageTemplateContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    body: optionalKey(optionalRestJsonMember(SMSMessageTemplateContentBody)),
  }).annotate({ identifier: "SMSMessageTemplateContent" }),
);

export type SMSMessageTemplateContent = {
  readonly body?: SMSMessageTemplateContentBody;
};

export const PushMessageTemplateContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adm: optionalKey(optionalRestJsonMember(PushADMMessageTemplateContent)),
    apns: optionalKey(optionalRestJsonMember(PushAPNSMessageTemplateContent)),
    fcm: optionalKey(optionalRestJsonMember(PushFCMMessageTemplateContent)),
    baidu: optionalKey(optionalRestJsonMember(PushBaiduMessageTemplateContent)),
  }).annotate({ identifier: "PushMessageTemplateContent" }),
);

export type PushMessageTemplateContent = {
  readonly adm?: PushADMMessageTemplateContent;
  readonly apns?: PushAPNSMessageTemplateContent;
  readonly fcm?: PushFCMMessageTemplateContent;
  readonly baidu?: PushBaiduMessageTemplateContent;
};

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentReference: ContentReference,
    title: optionalKey(optionalRestJsonMember(DocumentText)),
    excerpt: optionalKey(optionalRestJsonMember(DocumentText)),
  }).annotate({ identifier: "Document" }),
);

export type Document = {
  readonly contentReference: ContentReference;
  readonly title?: DocumentText;
  readonly excerpt?: DocumentText;
};

export const TextData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(optionalRestJsonMember(DocumentText)),
    excerpt: optionalKey(optionalRestJsonMember(DocumentText)),
  }).annotate({ identifier: "TextData" }),
);

export type TextData = {
  readonly title?: DocumentText;
  readonly excerpt?: DocumentText;
};

export const MultiAgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        delegateAgentConfiguration: DelegateAgentConfiguration,
      }).annotate({ title: "delegateAgentConfiguration" }),
      Struct({
        handoffAgentConfiguration: HandoffAgentConfiguration,
      }).annotate({ title: "handoffAgentConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MultiAgentConfiguration" }),
);

export type MultiAgentConfiguration =
  | {
      readonly delegateAgentConfiguration: DelegateAgentConfiguration;
    }
  | {
      readonly handoffAgentConfiguration: HandoffAgentConfiguration;
    };

export const WebCrawlerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    urlConfiguration: UrlConfiguration,
    crawlerLimits: optionalKey(optionalRestJsonMember(WebCrawlerLimits)),
    inclusionFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(25)),
      ),
    ),
    exclusionFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(25)),
      ),
    ),
    scope: optionalKey(optionalRestJsonMember(WebScopeType)),
  }).annotate({ identifier: "WebCrawlerConfiguration" }),
);

export type WebCrawlerConfiguration = {
  readonly urlConfiguration: UrlConfiguration;
  readonly crawlerLimits?: WebCrawlerLimits;
  readonly inclusionFilters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exclusionFilters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scope?: WebScopeType;
};

export const ProfileRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    catalogItem: optionalKey(optionalRestJsonMember(ProfileCatalogItem)),
  }).annotate({ identifier: "ProfileRecommendation" }),
);

export type ProfileRecommendation = {
  readonly score?: typeof Schema_Number.Type;
  readonly catalogItem?: ProfileCatalogItem;
};

export const TextMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(25000),
        ),
      ),
    ),
    citations: optionalKey(optionalRestJsonMember(Schema_Array(Citation))),
    aiGuardrailAssessment: optionalKey(
      optionalRestJsonMember(AIGuardrailAssessment),
    ),
  }).annotate({ identifier: "TextMessage" }),
);

export type TextMessage = {
  readonly value?: typeof Schema_String.Type;
  readonly citations?: ReadonlyArray<Citation>;
  readonly aiGuardrailAssessment?: AIGuardrailAssessment;
};

export const SpanMessageValue: Codec<SpanMessageValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          text: SpanTextValue,
        }).annotate({ title: "text" }),
        Struct({
          toolUse: SpanToolUseValue,
        }).annotate({ title: "toolUse" }),
        Struct({
          toolResult: SpanToolResultValue,
        }).annotate({ title: "toolResult" }),
        Struct({
          reasoning: SpanReasoningValue,
        }).annotate({ title: "reasoning" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SpanMessageValue" }),
  );

export type SpanMessageValue =
  | {
      readonly text: SpanTextValue;
    }
  | {
      readonly toolUse: SpanToolUseValue;
    }
  | {
      readonly toolResult: SpanToolResultValue;
    }
  | {
      readonly reasoning: SpanReasoningValue;
    };

export const SpanGuardrailAssessment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailId: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    guardrailName: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    source: GuardrailSource,
    action: GuardrailAction,
    policies: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GuardrailPolicyResult).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "SpanGuardrailAssessment" }),
);

export type SpanGuardrailAssessment = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailName: typeof Schema_String.Type;
  readonly source: GuardrailSource;
  readonly action: GuardrailAction;
  readonly policies?: ReadonlyArray<GuardrailPolicyResult>;
};

export const ToolOverrideInputValueConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          constant: ToolOverrideConstantInputValue,
        }).annotate({ title: "constant" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ToolOverrideInputValueConfiguration" }),
  );

export type ToolOverrideInputValueConfiguration = {
  readonly constant: ToolOverrideConstantInputValue;
};

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationType: DestinationType,
    destination: DestinationTypeConfiguration,
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = {
  readonly destinationType: DestinationType;
  readonly destination: DestinationTypeConfiguration;
};

export const ContextFulfillmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          dataRequestFulfillmentConfiguration:
            DataRequestFulfillmentConfiguration,
        }).annotate({ title: "dataRequestFulfillmentConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ContextFulfillmentConfiguration" }),
);

export type ContextFulfillmentConfiguration = {
  readonly dataRequestFulfillmentConfiguration: DataRequestFulfillmentConfiguration;
};

export const ListAIGuardrailVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiGuardrailVersionSummaries: Schema_Array(AIGuardrailVersionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAIGuardrailVersionsResponseContent = {
  readonly aiGuardrailVersionSummaries: ReadonlyArray<AIGuardrailVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAIPromptVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiPromptVersionSummaries: Schema_Array(AIPromptVersionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAIPromptVersionsResponseContent = {
  readonly aiPromptVersionSummaries: ReadonlyArray<AIPromptVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAIPromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aiPrompt: optionalKey(optionalRestJsonMember(AIPromptData)),
    }),
);

export type CreateAIPromptResponseContent = {
  readonly aiPrompt?: AIPromptData;
};

export const CreateAIPromptVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiPrompt: optionalKey(optionalRestJsonMember(AIPromptData)),
      versionNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateAIPromptVersionResponseContent = {
  readonly aiPrompt?: AIPromptData;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const GetAIPromptResponseContent = CreateAIPromptVersionResponseContent;

export type GetAIPromptResponseContent = {
  readonly aiPrompt?: AIPromptData;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const UpdateAIPromptResponseContent = CreateAIPromptResponseContent;

export type UpdateAIPromptResponseContent = {
  readonly aiPrompt?: AIPromptData;
};

export const CreateContentAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contentAssociation: optionalKey(
        optionalRestJsonMember(ContentAssociationData),
      ),
    }),
  );

export type CreateContentAssociationResponseContent = {
  readonly contentAssociation?: ContentAssociationData;
};

export const GetContentAssociationResponseContent =
  CreateContentAssociationResponseContent;

export type GetContentAssociationResponseContent = {
  readonly contentAssociation?: ContentAssociationData;
};

export const ListContentAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contentAssociationSummaries: Schema_Array(ContentAssociationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListContentAssociationsResponseContent = {
  readonly contentAssociationSummaries: ReadonlyArray<ContentAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMessageTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messageTemplateSummaries: Schema_Array(MessageTemplateSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListMessageTemplatesResponseContent = {
  readonly messageTemplateSummaries: ReadonlyArray<MessageTemplateSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    tagFilter: optionalKey(optionalRestJsonMember(TagFilter)),
    aiAgentConfiguration: optionalKey(
      optionalRestJsonMember(AIAgentConfigurationMap),
    ),
    contactArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    orchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Array(OrchestratorConfigurationEntry)),
    ),
    removeOrchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateSessionRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly tagFilter?: TagFilter;
  readonly aiAgentConfiguration?: AIAgentConfigurationMap;
  readonly contactArn?: typeof Schema_String.Type;
  readonly orchestratorConfigurationList?: ReadonlyArray<OrchestratorConfigurationEntry>;
  readonly removeOrchestratorConfigurationList?: typeof Schema_Boolean.Type;
};

export const UpdateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tagFilter: optionalKey(optionalRestJsonMember(TagFilter)),
    aiAgentConfiguration: optionalKey(
      optionalRestJsonMember(AIAgentConfigurationMap),
    ),
    orchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Array(OrchestratorConfigurationEntry)),
    ),
    removeOrchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateSessionRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tagFilter?: TagFilter;
  readonly aiAgentConfiguration?: AIAgentConfigurationMap;
  readonly orchestratorConfigurationList?: ReadonlyArray<OrchestratorConfigurationEntry>;
  readonly removeOrchestratorConfigurationList?: typeof Schema_Boolean.Type;
};

export const SessionData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionArn: Schema_String.check(schemaPattern_10),
    sessionId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    integrationConfiguration: optionalKey(
      optionalRestJsonMember(SessionIntegrationConfiguration),
    ),
    tagFilter: optionalKey(optionalRestJsonMember(TagFilter)),
    aiAgentConfiguration: optionalKey(
      optionalRestJsonMember(AIAgentConfigurationMap),
    ),
    origin: optionalKey(optionalRestJsonMember(Origin)),
    orchestratorConfigurationList: optionalKey(
      optionalRestJsonMember(Schema_Array(OrchestratorConfigurationEntry)),
    ),
  }).annotate({ identifier: "SessionData" }),
);

export type SessionData = {
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly integrationConfiguration?: SessionIntegrationConfiguration;
  readonly tagFilter?: TagFilter;
  readonly aiAgentConfiguration?: AIAgentConfigurationMap;
  readonly origin?: Origin;
  readonly orchestratorConfigurationList?: ReadonlyArray<OrchestratorConfigurationEntry>;
};

export const KnowledgeBaseAssociationConfigurationData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contentTagFilter: optionalKey(optionalRestJsonMember(TagFilter)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      overrideKnowledgeBaseSearchType: optionalKey(
        optionalRestJsonMember(KnowledgeBaseSearchType),
      ),
    }).annotate({ identifier: "KnowledgeBaseAssociationConfigurationData" }),
  );

export type KnowledgeBaseAssociationConfigurationData = {
  readonly contentTagFilter?: TagFilter;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly overrideKnowledgeBaseSearchType?: KnowledgeBaseSearchType;
};

export const CreateAIGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    blockedInputMessaging: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
    blockedOutputsMessaging: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(500)),
    visibilityStatus: VisibilityStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    topicPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailTopicPolicyConfig),
    ),
    contentPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailContentPolicyConfig),
    ),
    wordPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailWordPolicyConfig),
    ),
    sensitiveInformationPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailSensitiveInformationPolicyConfig),
    ),
    contextualGroundingPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailContextualGroundingPolicyConfig),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateAIGuardrailRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly blockedInputMessaging: typeof Schema_String.Type;
  readonly blockedOutputsMessaging: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly description?: typeof Schema_String.Type;
  readonly topicPolicyConfig?: AIGuardrailTopicPolicyConfig;
  readonly contentPolicyConfig?: AIGuardrailContentPolicyConfig;
  readonly wordPolicyConfig?: AIGuardrailWordPolicyConfig;
  readonly sensitiveInformationPolicyConfig?: AIGuardrailSensitiveInformationPolicyConfig;
  readonly contextualGroundingPolicyConfig?: AIGuardrailContextualGroundingPolicyConfig;
  readonly tags?: Tags;
};

export const UpdateAIGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    aiGuardrailId: Schema_String.check(schemaPattern_2),
    visibilityStatus: VisibilityStatus,
    blockedInputMessaging: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
    blockedOutputsMessaging: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(500)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    topicPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailTopicPolicyConfig),
    ),
    contentPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailContentPolicyConfig),
    ),
    wordPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailWordPolicyConfig),
    ),
    sensitiveInformationPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailSensitiveInformationPolicyConfig),
    ),
    contextualGroundingPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailContextualGroundingPolicyConfig),
    ),
  }),
);

export type UpdateAIGuardrailRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly blockedInputMessaging: typeof Schema_String.Type;
  readonly blockedOutputsMessaging: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly topicPolicyConfig?: AIGuardrailTopicPolicyConfig;
  readonly contentPolicyConfig?: AIGuardrailContentPolicyConfig;
  readonly wordPolicyConfig?: AIGuardrailWordPolicyConfig;
  readonly sensitiveInformationPolicyConfig?: AIGuardrailSensitiveInformationPolicyConfig;
  readonly contextualGroundingPolicyConfig?: AIGuardrailContextualGroundingPolicyConfig;
};

export const AIGuardrailData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    aiGuardrailArn: Schema_String.check(schemaPattern_10),
    aiGuardrailId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    visibilityStatus: VisibilityStatus,
    blockedInputMessaging: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
    blockedOutputsMessaging: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(500)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    topicPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailTopicPolicyConfig),
    ),
    contentPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailContentPolicyConfig),
    ),
    wordPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailWordPolicyConfig),
    ),
    sensitiveInformationPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailSensitiveInformationPolicyConfig),
    ),
    contextualGroundingPolicyConfig: optionalKey(
      optionalRestJsonMember(AIGuardrailContextualGroundingPolicyConfig),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    status: optionalKey(optionalRestJsonMember(Status)),
    modifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "AIGuardrailData" }),
);

export type AIGuardrailData = {
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly aiGuardrailArn: typeof Schema_String.Type;
  readonly aiGuardrailId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly blockedInputMessaging: typeof Schema_String.Type;
  readonly blockedOutputsMessaging: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly topicPolicyConfig?: AIGuardrailTopicPolicyConfig;
  readonly contentPolicyConfig?: AIGuardrailContentPolicyConfig;
  readonly wordPolicyConfig?: AIGuardrailWordPolicyConfig;
  readonly sensitiveInformationPolicyConfig?: AIGuardrailSensitiveInformationPolicyConfig;
  readonly contextualGroundingPolicyConfig?: AIGuardrailContextualGroundingPolicyConfig;
  readonly tags?: Tags;
  readonly status?: Status;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
};

export const CreateAssistantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistant: optionalKey(optionalRestJsonMember(AssistantData)),
    }),
);

export type CreateAssistantResponseContent = {
  readonly assistant?: AssistantData;
};

export const GetAssistantResponseContent = CreateAssistantResponseContent;

export type GetAssistantResponseContent = {
  readonly assistant?: AssistantData;
};

export const RegisterAssistantReplicaKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistant: AssistantData,
    }),
  );

export type RegisterAssistantReplicaKeyResponseContent = {
  readonly assistant: AssistantData;
};

export const UpdateAssistantAIAgentResponseContent =
  CreateAssistantResponseContent;

export type UpdateAssistantAIAgentResponseContent = {
  readonly assistant?: AssistantData;
};

export const ListAssistantsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assistantSummaries: Schema_Array(AssistantSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAssistantsResponseContent = {
  readonly assistantSummaries: ReadonlyArray<AssistantSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAssistantAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistantAssociation: optionalKey(
        optionalRestJsonMember(AssistantAssociationData),
      ),
    }),
  );

export type CreateAssistantAssociationResponseContent = {
  readonly assistantAssociation?: AssistantAssociationData;
};

export const GetAssistantAssociationResponseContent =
  CreateAssistantAssociationResponseContent;

export type GetAssistantAssociationResponseContent = {
  readonly assistantAssociation?: AssistantAssociationData;
};

export const ListAssistantAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assistantAssociationSummaries: Schema_Array(AssistantAssociationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAssistantAssociationsResponseContent = {
  readonly assistantAssociationSummaries: ReadonlyArray<AssistantAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateQuickResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      quickResponse: optionalKey(optionalRestJsonMember(QuickResponseData)),
    }),
  );

export type CreateQuickResponseResponseContent = {
  readonly quickResponse?: QuickResponseData;
};

export const GetQuickResponseResponseContent =
  CreateQuickResponseResponseContent;

export type GetQuickResponseResponseContent = {
  readonly quickResponse?: QuickResponseData;
};

export const UpdateQuickResponseResponseContent =
  CreateQuickResponseResponseContent;

export type UpdateQuickResponseResponseContent = {
  readonly quickResponse?: QuickResponseData;
};

export const SearchQuickResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      results: Schema_Array(QuickResponseSearchResultData),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type SearchQuickResponsesResponseContent = {
  readonly results: ReadonlyArray<QuickResponseSearchResultData>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PutFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    targetId: Schema_String.check(schemaPattern_4),
    targetType: TargetType,
    contentFeedback: ContentFeedbackData,
  }),
);

export type PutFeedbackRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly targetType: TargetType;
  readonly contentFeedback: ContentFeedbackData;
};

export const PutFeedbackResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern),
    targetId: Schema_String.check(schemaPattern_4),
    targetType: TargetType,
    contentFeedback: ContentFeedbackData,
  }),
);

export type PutFeedbackResponseContent = {
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly targetType: TargetType;
  readonly contentFeedback: ContentFeedbackData;
};

export const QueryAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    queryText: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    sessionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    queryCondition: optionalKey(
      optionalRestJsonMember(
        Schema_Array(QueryCondition).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    queryInputData: optionalKey(optionalRestJsonMember(QueryInputData)),
    overrideKnowledgeBaseSearchType: optionalKey(
      optionalRestJsonMember(KnowledgeBaseSearchType),
    ),
  }),
);

export type QueryAssistantRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly queryText?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly queryCondition?: ReadonlyArray<QueryCondition>;
  readonly queryInputData?: QueryInputData;
  readonly overrideKnowledgeBaseSearchType?: KnowledgeBaseSearchType;
};

export const MessageTemplateSearchResultData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messageTemplateArn: Schema_String.check(schemaPattern_3),
      messageTemplateId: Schema_String.check(schemaPattern_4),
      knowledgeBaseArn: Schema_String.check(schemaPattern_10),
      knowledgeBaseId: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
      channel: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ),
      ),
      channelSubtype: ChannelSubtype,
      createdTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      isActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      versionNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sourceConfigurationSummary: optionalKey(
        optionalRestJsonMember(MessageTemplateSourceConfigurationSummary),
      ),
      groupingConfiguration: optionalKey(
        optionalRestJsonMember(GroupingConfiguration),
      ),
      language: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "MessageTemplateSearchResultData" }),
);

export type MessageTemplateSearchResultData = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
  readonly createdTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly lastModifiedBy: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly versionNumber?: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sourceConfigurationSummary?: MessageTemplateSourceConfigurationSummary;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly language?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const RetrieveRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    retrievalConfiguration: RetrievalConfiguration,
    retrievalQuery: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
  }),
);

export type RetrieveRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly retrievalConfiguration: RetrievalConfiguration;
  readonly retrievalQuery: typeof Schema_String.Type;
};

export const SearchContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    knowledgeBaseId: Schema_String.check(schemaPattern),
    searchExpression: SearchExpression,
  }),
);

export type SearchContentRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly searchExpression: SearchExpression;
};

export const SearchSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    searchExpression: SearchExpression,
  }),
);

export type SearchSessionsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly searchExpression: SearchExpression;
};

export const SearchMessageTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      searchExpression: MessageTemplateSearchExpression,
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type SearchMessageTemplatesRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly searchExpression: MessageTemplateSearchExpression;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const SearchQuickResponsesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      searchExpression: QuickResponseSearchExpression,
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      attributes: optionalKey(optionalRestJsonMember(ContactAttributes)),
    }),
);

export type SearchQuickResponsesRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly searchExpression: QuickResponseSearchExpression;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly attributes?: ContactAttributes;
};

export const StartImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    importJobType: ImportJobType,
    uploadId: Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(ContentMetadata)),
    externalSourceConfiguration: optionalKey(
      optionalRestJsonMember(ExternalSourceConfiguration),
    ),
  }),
);

export type StartImportJobRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly importJobType: ImportJobType;
  readonly uploadId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly metadata?: ContentMetadata;
  readonly externalSourceConfiguration?: ExternalSourceConfiguration;
};

export const ImportJobData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importJobId: Schema_String.check(schemaPattern_4),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    uploadId: Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    importJobType: ImportJobType,
    status: ImportJobStatus,
    url: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    failedRecordReport: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    urlExpiry: Schema_Number.check(Schema_isFinite()),
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    metadata: optionalKey(optionalRestJsonMember(ContentMetadata)),
    externalSourceConfiguration: optionalKey(
      optionalRestJsonMember(ExternalSourceConfiguration),
    ),
  }).annotate({ identifier: "ImportJobData" }),
);

export type ImportJobData = {
  readonly importJobId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly uploadId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly importJobType: ImportJobType;
  readonly status: ImportJobStatus;
  readonly url: typeof Schema_String.Type;
  readonly failedRecordReport?: typeof Schema_String.Type;
  readonly urlExpiry: typeof Schema_Number.Type;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastModifiedTime: typeof Schema_Number.Type;
  readonly metadata?: ContentMetadata;
  readonly externalSourceConfiguration?: ExternalSourceConfiguration;
};

export const ImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importJobId: Schema_String.check(schemaPattern_4),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    uploadId: Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    importJobType: ImportJobType,
    status: ImportJobStatus,
    createdTime: Schema_Number.check(Schema_isFinite()),
    lastModifiedTime: Schema_Number.check(Schema_isFinite()),
    metadata: optionalKey(optionalRestJsonMember(ContentMetadata)),
    externalSourceConfiguration: optionalKey(
      optionalRestJsonMember(ExternalSourceConfiguration),
    ),
  }).annotate({ identifier: "ImportJobSummary" }),
);

export type ImportJobSummary = {
  readonly importJobId: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly uploadId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly importJobType: ImportJobType;
  readonly status: ImportJobStatus;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastModifiedTime: typeof Schema_Number.Type;
  readonly metadata?: ContentMetadata;
  readonly externalSourceConfiguration?: ExternalSourceConfiguration;
};

export const VectorIngestionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      chunkingConfiguration: optionalKey(
        optionalRestJsonMember(ChunkingConfiguration),
      ),
      parsingConfiguration: optionalKey(
        optionalRestJsonMember(ParsingConfiguration),
      ),
    }).annotate({ identifier: "VectorIngestionConfiguration" }),
);

export type VectorIngestionConfiguration = {
  readonly chunkingConfiguration?: ChunkingConfiguration;
  readonly parsingConfiguration?: ParsingConfiguration;
};

export const MessageTemplateContentProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          email: EmailMessageTemplateContent,
        }).annotate({ title: "email" }),
        Struct({
          sms: SMSMessageTemplateContent,
        }).annotate({ title: "sms" }),
        Struct({
          whatsApp: WhatsAppMessageTemplateContent,
        }).annotate({ title: "whatsApp" }),
        Struct({
          push: PushMessageTemplateContent,
        }).annotate({ title: "push" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MessageTemplateContentProvider" }),
);

export type MessageTemplateContentProvider =
  | {
      readonly email: EmailMessageTemplateContent;
    }
  | {
      readonly sms: SMSMessageTemplateContent;
    }
  | {
      readonly whatsApp: WhatsAppMessageTemplateContent;
    }
  | {
      readonly push: PushMessageTemplateContent;
    };

export const ContentDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    textData: TextData,
    rankingData: RankingData,
  }).annotate({ identifier: "ContentDataDetails" }),
);

export type ContentDataDetails = {
  readonly textData: TextData;
  readonly rankingData: RankingData;
};

export const SourceContentDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_4),
    type: SourceContentType,
    textData: TextData,
    rankingData: RankingData,
    citationSpan: optionalKey(optionalRestJsonMember(CitationSpan)),
  }).annotate({ identifier: "SourceContentDataDetails" }),
);

export type SourceContentDataDetails = {
  readonly id: typeof Schema_String.Type;
  readonly type: SourceContentType;
  readonly textData: TextData;
  readonly rankingData: RankingData;
  readonly citationSpan?: CitationSpan;
};

export const ManagedSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        webCrawlerConfiguration: WebCrawlerConfiguration,
      }).annotate({ title: "webCrawlerConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ManagedSourceConfiguration" }),
);

export type ManagedSourceConfiguration = {
  readonly webCrawlerConfiguration: WebCrawlerConfiguration;
};

export const CustomerProfileAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    profileARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    middleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    accountNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    emailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    phoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    additionalInformation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    partyType: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    businessName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    birthDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    gender: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mobilePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    homePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    businessPhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    businessEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    address1: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    address2: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    address3: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    address4: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    city: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    county: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    country: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    postalCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    province: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    state: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingAddress1: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingAddress2: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingAddress3: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingAddress4: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingCity: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingCounty: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingCountry: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingPostalCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingProvince: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    shippingState: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingAddress1: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingAddress2: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingAddress3: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingAddress4: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingCity: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingCounty: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingCountry: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingPostalCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingProvince: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    mailingState: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingAddress1: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingAddress2: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingAddress3: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingAddress4: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingCity: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingCounty: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingCountry: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingPostalCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingProvince: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    billingState: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32767),
        ),
      ),
    ),
    custom: optionalKey(optionalRestJsonMember(CustomAttributes)),
    recommendations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProfileRecommendation).check(isMaxLength(50)),
      ),
    ),
    calculatedAttributes: optionalKey(
      optionalRestJsonMember(CalculatedAttributes),
    ),
  }).annotate({ identifier: "CustomerProfileAttributes" }),
);

export type CustomerProfileAttributes = {
  readonly profileId?: typeof Schema_String.Type;
  readonly profileARN?: typeof Schema_String.Type;
  readonly firstName?: typeof Schema_String.Type;
  readonly middleName?: typeof Schema_String.Type;
  readonly lastName?: typeof Schema_String.Type;
  readonly accountNumber?: typeof Schema_String.Type;
  readonly emailAddress?: typeof Schema_String.Type;
  readonly phoneNumber?: typeof Schema_String.Type;
  readonly additionalInformation?: typeof Schema_String.Type;
  readonly partyType?: typeof Schema_String.Type;
  readonly businessName?: typeof Schema_String.Type;
  readonly birthDate?: typeof Schema_String.Type;
  readonly gender?: typeof Schema_String.Type;
  readonly mobilePhoneNumber?: typeof Schema_String.Type;
  readonly homePhoneNumber?: typeof Schema_String.Type;
  readonly businessPhoneNumber?: typeof Schema_String.Type;
  readonly businessEmailAddress?: typeof Schema_String.Type;
  readonly address1?: typeof Schema_String.Type;
  readonly address2?: typeof Schema_String.Type;
  readonly address3?: typeof Schema_String.Type;
  readonly address4?: typeof Schema_String.Type;
  readonly city?: typeof Schema_String.Type;
  readonly county?: typeof Schema_String.Type;
  readonly country?: typeof Schema_String.Type;
  readonly postalCode?: typeof Schema_String.Type;
  readonly province?: typeof Schema_String.Type;
  readonly state?: typeof Schema_String.Type;
  readonly shippingAddress1?: typeof Schema_String.Type;
  readonly shippingAddress2?: typeof Schema_String.Type;
  readonly shippingAddress3?: typeof Schema_String.Type;
  readonly shippingAddress4?: typeof Schema_String.Type;
  readonly shippingCity?: typeof Schema_String.Type;
  readonly shippingCounty?: typeof Schema_String.Type;
  readonly shippingCountry?: typeof Schema_String.Type;
  readonly shippingPostalCode?: typeof Schema_String.Type;
  readonly shippingProvince?: typeof Schema_String.Type;
  readonly shippingState?: typeof Schema_String.Type;
  readonly mailingAddress1?: typeof Schema_String.Type;
  readonly mailingAddress2?: typeof Schema_String.Type;
  readonly mailingAddress3?: typeof Schema_String.Type;
  readonly mailingAddress4?: typeof Schema_String.Type;
  readonly mailingCity?: typeof Schema_String.Type;
  readonly mailingCounty?: typeof Schema_String.Type;
  readonly mailingCountry?: typeof Schema_String.Type;
  readonly mailingPostalCode?: typeof Schema_String.Type;
  readonly mailingProvince?: typeof Schema_String.Type;
  readonly mailingState?: typeof Schema_String.Type;
  readonly billingAddress1?: typeof Schema_String.Type;
  readonly billingAddress2?: typeof Schema_String.Type;
  readonly billingAddress3?: typeof Schema_String.Type;
  readonly billingAddress4?: typeof Schema_String.Type;
  readonly billingCity?: typeof Schema_String.Type;
  readonly billingCounty?: typeof Schema_String.Type;
  readonly billingCountry?: typeof Schema_String.Type;
  readonly billingPostalCode?: typeof Schema_String.Type;
  readonly billingProvince?: typeof Schema_String.Type;
  readonly billingState?: typeof Schema_String.Type;
  readonly custom?: CustomAttributes;
  readonly recommendations?: ReadonlyArray<ProfileRecommendation>;
  readonly calculatedAttributes?: CalculatedAttributes;
};

export const MessageData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: TextMessage,
      }).annotate({ title: "text" }),
      Struct({
        toolUseResult: ToolUseResultData,
      }).annotate({ title: "toolUseResult" }),
      Struct({
        data: Json.annotate({ expected: "JSON value", format: "password" }),
      }).annotate({ title: "data" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MessageData" }),
);

export type MessageData =
  | {
      readonly text: TextMessage;
    }
  | {
      readonly toolUseResult: ToolUseResultData;
    }
  | {
      readonly data: typeof Json.Type;
    };

export const SpanMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageId: Schema_String.check(schemaPattern_4),
    participant: Participant,
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    values: Schema_Array(SpanMessageValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "SpanMessage" }),
);

export type SpanMessage = {
  readonly messageId: typeof Schema_String.Type;
  readonly participant: Participant;
  readonly timestamp: typeof Schema_Number.Type;
  readonly values: ReadonlyArray<SpanMessageValue>;
};

export const ToolOverrideInputValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jsonPath: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    value: ToolOverrideInputValueConfiguration,
  }).annotate({ identifier: "ToolOverrideInputValue" }),
);

export type ToolOverrideInputValue = {
  readonly jsonPath: typeof Schema_String.Type;
  readonly value: ToolOverrideInputValueConfiguration;
};

export const DataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contextFulfillmentTiming: ContextFulfillmentTiming,
    contextFulfillmentConfiguration: ContextFulfillmentConfiguration,
  }).annotate({ identifier: "DataConfiguration" }),
);

export type DataConfiguration = {
  readonly contextFulfillmentTiming: ContextFulfillmentTiming;
  readonly contextFulfillmentConfiguration: ContextFulfillmentConfiguration;
};

export const CreateSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      session: optionalKey(optionalRestJsonMember(SessionData)),
    }),
);

export type CreateSessionResponseContent = {
  readonly session?: SessionData;
};

export const GetSessionResponseContent = CreateSessionResponseContent;

export type GetSessionResponseContent = {
  readonly session?: SessionData;
};

export const UpdateSessionResponseContent = CreateSessionResponseContent;

export type UpdateSessionResponseContent = {
  readonly session?: SessionData;
};

export const AssociationConfigurationData = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          knowledgeBaseAssociationConfigurationData:
            KnowledgeBaseAssociationConfigurationData,
        }).annotate({ title: "knowledgeBaseAssociationConfigurationData" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AssociationConfigurationData" }),
);

export type AssociationConfigurationData = {
  readonly knowledgeBaseAssociationConfigurationData: KnowledgeBaseAssociationConfigurationData;
};

export const CreateAIGuardrailResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiGuardrail: optionalKey(optionalRestJsonMember(AIGuardrailData)),
    }),
  );

export type CreateAIGuardrailResponseContent = {
  readonly aiGuardrail?: AIGuardrailData;
};

export const CreateAIGuardrailVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiGuardrail: optionalKey(optionalRestJsonMember(AIGuardrailData)),
      versionNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateAIGuardrailVersionResponseContent = {
  readonly aiGuardrail?: AIGuardrailData;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const GetAIGuardrailResponseContent =
  CreateAIGuardrailVersionResponseContent;

export type GetAIGuardrailResponseContent = {
  readonly aiGuardrail?: AIGuardrailData;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const UpdateAIGuardrailResponseContent =
  CreateAIGuardrailResponseContent;

export type UpdateAIGuardrailResponseContent = {
  readonly aiGuardrail?: AIGuardrailData;
};

export const SearchMessageTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      results: Schema_Array(MessageTemplateSearchResultData),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type SearchMessageTemplatesResponseContent = {
  readonly results: ReadonlyArray<MessageTemplateSearchResultData>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetImportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      importJob: optionalKey(optionalRestJsonMember(ImportJobData)),
    }),
);

export type GetImportJobResponseContent = {
  readonly importJob?: ImportJobData;
};

export const StartImportJobResponseContent = GetImportJobResponseContent;

export type StartImportJobResponseContent = {
  readonly importJob?: ImportJobData;
};

export const ListImportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      importJobSummaries: Schema_Array(ImportJobSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListImportJobsResponseContent = {
  readonly importJobSummaries: ReadonlyArray<ImportJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RenderMessageTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      content: optionalKey(
        optionalRestJsonMember(MessageTemplateContentProvider),
      ),
      sourceConfigurationSummary: optionalKey(
        optionalRestJsonMember(MessageTemplateSourceConfigurationSummary),
      ),
      attributesNotInterpolated: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
          )
            .annotate({ format: "password" })
            .check(
              isUnique().annotate({ expected: "an array with unique items" }),
            ),
        ),
      ),
      attachments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MessageTemplateAttachment).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }),
  );

export type RenderMessageTemplateResponseContent = {
  readonly content?: MessageTemplateContentProvider;
  readonly sourceConfigurationSummary?: MessageTemplateSourceConfigurationSummary;
  readonly attributesNotInterpolated?: ReadonlyArray<typeof Schema_String.Type>;
  readonly attachments?: ReadonlyArray<MessageTemplateAttachment>;
};

export const DataDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        contentData: ContentDataDetails,
      }).annotate({ title: "contentData" }),
      Struct({
        generativeData: GenerativeDataDetails,
      }).annotate({ title: "generativeData" }),
      Struct({
        intentDetectedData: IntentDetectedDataDetails,
      }).annotate({ title: "intentDetectedData" }),
      Struct({
        sourceContentData: SourceContentDataDetails,
      }).annotate({ title: "sourceContentData" }),
      Struct({
        generativeChunkData: GenerativeChunkDataDetails,
      }).annotate({ title: "generativeChunkData" }),
      Struct({
        emailResponseChunkData: EmailResponseChunkDataDetails,
      }).annotate({ title: "emailResponseChunkData" }),
      Struct({
        emailOverviewChunkData: EmailOverviewChunkDataDetails,
      }).annotate({ title: "emailOverviewChunkData" }),
      Struct({
        emailGenerativeAnswerChunkData: EmailGenerativeAnswerChunkDataDetails,
      }).annotate({ title: "emailGenerativeAnswerChunkData" }),
      Struct({
        caseSummarizationChunkData: CaseSummarizationChunkDataDetails,
      }).annotate({ title: "caseSummarizationChunkData" }),
      Struct({
        suggestedMessageData: SuggestedMessageDataDetails,
      }).annotate({ title: "suggestedMessageData" }),
      Struct({
        notesData: NotesDataDetails,
      }).annotate({ title: "notesData" }),
      Struct({
        notesChunkData: NotesChunkDataDetails,
      }).annotate({ title: "notesChunkData" }),
      Struct({
        proactiveRecommendationData: ProactiveRecommendationDataDetails,
      }).annotate({ title: "proactiveRecommendationData" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataDetails" }),
);

export type DataDetails =
  | {
      readonly contentData: ContentDataDetails;
    }
  | {
      readonly generativeData: GenerativeDataDetails;
    }
  | {
      readonly intentDetectedData: IntentDetectedDataDetails;
    }
  | {
      readonly sourceContentData: SourceContentDataDetails;
    }
  | {
      readonly generativeChunkData: GenerativeChunkDataDetails;
    }
  | {
      readonly emailResponseChunkData: EmailResponseChunkDataDetails;
    }
  | {
      readonly emailOverviewChunkData: EmailOverviewChunkDataDetails;
    }
  | {
      readonly emailGenerativeAnswerChunkData: EmailGenerativeAnswerChunkDataDetails;
    }
  | {
      readonly caseSummarizationChunkData: CaseSummarizationChunkDataDetails;
    }
  | {
      readonly suggestedMessageData: SuggestedMessageDataDetails;
    }
  | {
      readonly notesData: NotesDataDetails;
    }
  | {
      readonly notesChunkData: NotesChunkDataDetails;
    }
  | {
      readonly proactiveRecommendationData: ProactiveRecommendationDataDetails;
    };

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        appIntegrations: AppIntegrationsConfiguration,
      }).annotate({ title: "appIntegrations" }),
      Struct({
        managedSourceConfiguration: ManagedSourceConfiguration,
      }).annotate({ title: "managedSourceConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration =
  | {
      readonly appIntegrations: AppIntegrationsConfiguration;
    }
  | {
      readonly managedSourceConfiguration: ManagedSourceConfiguration;
    };

export const MessageTemplateAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemAttributes: optionalKey(optionalRestJsonMember(SystemAttributes)),
    agentAttributes: optionalKey(optionalRestJsonMember(AgentAttributes)),
    customerProfileAttributes: optionalKey(
      optionalRestJsonMember(CustomerProfileAttributes),
    ),
    customAttributes: optionalKey(optionalRestJsonMember(CustomAttributes)),
    caseAttributes: optionalKey(optionalRestJsonMember(CaseAttributes)),
  }).annotate({ identifier: "MessageTemplateAttributes" }),
);

export type MessageTemplateAttributes = {
  readonly systemAttributes?: SystemAttributes;
  readonly agentAttributes?: AgentAttributes;
  readonly customerProfileAttributes?: CustomerProfileAttributes;
  readonly customAttributes?: CustomAttributes;
  readonly caseAttributes?: CaseAttributes;
};

export const MessageOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: MessageData,
    messageId: Schema_String.check(schemaPattern_4),
    participant: Participant,
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MessageOutput" }),
);

export type MessageOutput = {
  readonly value: MessageData;
  readonly messageId: typeof Schema_String.Type;
  readonly participant: Participant;
  readonly timestamp: typeof Schema_Number.Type;
};

export const MessageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: MessageData,
  }).annotate({ identifier: "MessageInput" }),
);

export type MessageInput = {
  readonly value: MessageData;
};

export const SpanAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    providerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    errorType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    agentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    instanceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    contactId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    initialContactId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    sessionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    aiAgentArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    aiAgentType: optionalKey(optionalRestJsonMember(AIAgentType)),
    aiAgentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    aiAgentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    aiAgentVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    aiAgentInvoker: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    aiAgentOrchestratorUseCase: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    interactionMode: optionalKey(optionalRestJsonMember(InteractionMode)),
    targetAgentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    returnReason: optionalKey(optionalRestJsonMember(ReturnReason)),
    requestModel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    requestMaxTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    temperature: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    topP: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    responseModel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    responseFinishReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    usageInputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    usageOutputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    usageTotalTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cacheReadInputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cacheWriteInputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inputMessages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpanMessage).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    outputMessages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpanMessage).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    systemInstructions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpanMessageValue).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    promptArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    promptId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    promptType: optionalKey(optionalRestJsonMember(AIPromptType)),
    promptName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    promptVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timeToFirstTokenMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    guardrailAssessments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpanGuardrailAssessment).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "SpanAttributes" }),
);

export type SpanAttributes = {
  readonly operationName?: typeof Schema_String.Type;
  readonly providerName?: typeof Schema_String.Type;
  readonly errorType?: typeof Schema_String.Type;
  readonly agentId?: typeof Schema_String.Type;
  readonly instanceArn?: typeof Schema_String.Type;
  readonly contactId?: typeof Schema_String.Type;
  readonly initialContactId?: typeof Schema_String.Type;
  readonly sessionName?: typeof Schema_String.Type;
  readonly aiAgentArn?: typeof Schema_String.Type;
  readonly aiAgentType?: AIAgentType;
  readonly aiAgentName?: typeof Schema_String.Type;
  readonly aiAgentId?: typeof Schema_String.Type;
  readonly aiAgentVersion?: typeof Schema_Number.Type;
  readonly aiAgentInvoker?: typeof Schema_String.Type;
  readonly aiAgentOrchestratorUseCase?: typeof Schema_String.Type;
  readonly interactionMode?: InteractionMode;
  readonly targetAgentId?: typeof Schema_String.Type;
  readonly returnReason?: ReturnReason;
  readonly requestModel?: typeof Schema_String.Type;
  readonly requestMaxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly responseModel?: typeof Schema_String.Type;
  readonly responseFinishReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly usageInputTokens?: typeof Schema_Number.Type;
  readonly usageOutputTokens?: typeof Schema_Number.Type;
  readonly usageTotalTokens?: typeof Schema_Number.Type;
  readonly cacheReadInputTokens?: typeof Schema_Number.Type;
  readonly cacheWriteInputTokens?: typeof Schema_Number.Type;
  readonly inputMessages?: ReadonlyArray<SpanMessage>;
  readonly outputMessages?: ReadonlyArray<SpanMessage>;
  readonly systemInstructions?: ReadonlyArray<SpanMessageValue>;
  readonly promptArn?: typeof Schema_String.Type;
  readonly promptId?: typeof Schema_String.Type;
  readonly promptType?: AIPromptType;
  readonly promptName?: typeof Schema_String.Type;
  readonly promptVersion?: typeof Schema_Number.Type;
  readonly timeToFirstTokenMs?: typeof Schema_Number.Type;
  readonly guardrailAssessments?: ReadonlyArray<SpanGuardrailAssessment>;
};

export const ToolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolName: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    toolType: ToolType,
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    toolId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    instruction: optionalKey(optionalRestJsonMember(ToolInstruction)),
    overrideInputValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ToolOverrideInputValue).annotate({ format: "password" }),
      ),
    ),
    outputFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ToolOutputFilter).annotate({ format: "password" }),
      ),
    ),
    inputSchema: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    outputSchema: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    annotations: optionalKey(optionalRestJsonMember(Annotation)),
    userInteractionConfiguration: optionalKey(
      optionalRestJsonMember(UserInteractionConfiguration),
    ),
  }).annotate({ identifier: "ToolConfiguration" }),
);

export type ToolConfiguration = {
  readonly toolName: typeof Schema_String.Type;
  readonly toolType: ToolType;
  readonly title?: typeof Schema_String.Type;
  readonly toolId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly instruction?: ToolInstruction;
  readonly overrideInputValues?: ReadonlyArray<ToolOverrideInputValue>;
  readonly outputFilters?: ReadonlyArray<ToolOutputFilter>;
  readonly inputSchema?: typeof Json.Type;
  readonly outputSchema?: typeof Json.Type;
  readonly annotations?: Annotation;
  readonly userInteractionConfiguration?: UserInteractionConfiguration;
};

export const ContextConfigurationEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationConfiguration: DestinationConfiguration,
    dataConfiguration: DataConfiguration,
  }).annotate({ identifier: "ContextConfigurationEntry" }),
);

export type ContextConfigurationEntry = {
  readonly destinationConfiguration: DestinationConfiguration;
  readonly dataConfiguration: DataConfiguration;
};

export const AssociationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    associationType: optionalKey(
      optionalRestJsonMember(AIAgentAssociationConfigurationType),
    ),
    associationConfigurationData: optionalKey(
      optionalRestJsonMember(AssociationConfigurationData),
    ),
  }).annotate({ identifier: "AssociationConfiguration" }),
);

export type AssociationConfiguration = {
  readonly associationId?: typeof Schema_String.Type;
  readonly associationType?: AIAgentAssociationConfigurationType;
  readonly associationConfigurationData?: AssociationConfigurationData;
};

export const DataSummary: Codec<DataSummary> = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reference: DataReference,
      details: DataDetails,
    }).annotate({ identifier: "DataSummary" }),
);

export type DataSummary = {
  readonly reference: DataReference;
  readonly details: DataDetails;
};

export const CreateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    knowledgeBaseType: KnowledgeBaseType,
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(SourceConfiguration),
    ),
    renderingConfiguration: optionalKey(
      optionalRestJsonMember(RenderingConfiguration),
    ),
    vectorIngestionConfiguration: optionalKey(
      optionalRestJsonMember(VectorIngestionConfiguration),
    ),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateKnowledgeBaseRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly knowledgeBaseType: KnowledgeBaseType;
  readonly sourceConfiguration?: SourceConfiguration;
  readonly renderingConfiguration?: RenderingConfiguration;
  readonly vectorIngestionConfiguration?: VectorIngestionConfiguration;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const KnowledgeBaseData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    knowledgeBaseType: KnowledgeBaseType,
    status: KnowledgeBaseStatus,
    lastContentModificationTime: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    vectorIngestionConfiguration: optionalKey(
      optionalRestJsonMember(VectorIngestionConfiguration),
    ),
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(SourceConfiguration),
    ),
    renderingConfiguration: optionalKey(
      optionalRestJsonMember(RenderingConfiguration),
    ),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    ingestionStatus: optionalKey(optionalRestJsonMember(SyncStatus)),
    ingestionFailureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "KnowledgeBaseData" }),
);

export type KnowledgeBaseData = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly knowledgeBaseType: KnowledgeBaseType;
  readonly status: KnowledgeBaseStatus;
  readonly lastContentModificationTime?: typeof Schema_Number.Type;
  readonly vectorIngestionConfiguration?: VectorIngestionConfiguration;
  readonly sourceConfiguration?: SourceConfiguration;
  readonly renderingConfiguration?: RenderingConfiguration;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly ingestionStatus?: SyncStatus;
  readonly ingestionFailureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
};

export const KnowledgeBaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    knowledgeBaseType: KnowledgeBaseType,
    status: KnowledgeBaseStatus,
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(SourceConfiguration),
    ),
    vectorIngestionConfiguration: optionalKey(
      optionalRestJsonMember(VectorIngestionConfiguration),
    ),
    renderingConfiguration: optionalKey(
      optionalRestJsonMember(RenderingConfiguration),
    ),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "KnowledgeBaseSummary" }),
);

export type KnowledgeBaseSummary = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly knowledgeBaseType: KnowledgeBaseType;
  readonly status: KnowledgeBaseStatus;
  readonly sourceConfiguration?: SourceConfiguration;
  readonly vectorIngestionConfiguration?: VectorIngestionConfiguration;
  readonly renderingConfiguration?: RenderingConfiguration;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
};

export const CreateMessageTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      content: optionalKey(
        optionalRestJsonMember(MessageTemplateContentProvider),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      channelSubtype: ChannelSubtype,
      language: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
        ),
      ),
      sourceConfiguration: optionalKey(
        optionalRestJsonMember(MessageTemplateSourceConfiguration),
      ),
      defaultAttributes: optionalKey(
        optionalRestJsonMember(MessageTemplateAttributes),
      ),
      groupingConfiguration: optionalKey(
        optionalRestJsonMember(GroupingConfiguration),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateMessageTemplateRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly content?: MessageTemplateContentProvider;
  readonly description?: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
  readonly language?: typeof Schema_String.Type;
  readonly sourceConfiguration?: MessageTemplateSourceConfiguration;
  readonly defaultAttributes?: MessageTemplateAttributes;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const RenderMessageTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      attributes: MessageTemplateAttributes,
    }),
);

export type RenderMessageTemplateRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly attributes: MessageTemplateAttributes;
};

export const UpdateMessageTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      messageTemplateId: Schema_String.check(schemaPattern_2),
      content: optionalKey(
        optionalRestJsonMember(MessageTemplateContentProvider),
      ),
      language: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
        ),
      ),
      sourceConfiguration: optionalKey(
        optionalRestJsonMember(MessageTemplateSourceConfiguration),
      ),
      defaultAttributes: optionalKey(
        optionalRestJsonMember(MessageTemplateAttributes),
      ),
    }),
);

export type UpdateMessageTemplateRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly content?: MessageTemplateContentProvider;
  readonly language?: typeof Schema_String.Type;
  readonly sourceConfiguration?: MessageTemplateSourceConfiguration;
  readonly defaultAttributes?: MessageTemplateAttributes;
};

export const MessageTemplateData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageTemplateArn: Schema_String.check(schemaPattern_3),
    messageTemplateId: Schema_String.check(schemaPattern_4),
    knowledgeBaseArn: Schema_String.check(schemaPattern_10),
    knowledgeBaseId: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    channel: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(10),
        ),
      ),
    ),
    channelSubtype: ChannelSubtype,
    createdTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    content: optionalKey(
      optionalRestJsonMember(MessageTemplateContentProvider),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    language: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
      ),
    ),
    sourceConfigurationSummary: optionalKey(
      optionalRestJsonMember(MessageTemplateSourceConfigurationSummary),
    ),
    groupingConfiguration: optionalKey(
      optionalRestJsonMember(GroupingConfiguration),
    ),
    defaultAttributes: optionalKey(
      optionalRestJsonMember(MessageTemplateAttributes),
    ),
    attributeTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageTemplateAttributeType).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    messageTemplateContentSha256: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "MessageTemplateData" }),
);

export type MessageTemplateData = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
  readonly createdTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly lastModifiedBy: typeof Schema_String.Type;
  readonly content?: MessageTemplateContentProvider;
  readonly description?: typeof Schema_String.Type;
  readonly language?: typeof Schema_String.Type;
  readonly sourceConfigurationSummary?: MessageTemplateSourceConfigurationSummary;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly defaultAttributes?: MessageTemplateAttributes;
  readonly attributeTypes?: ReadonlyArray<MessageTemplateAttributeType>;
  readonly messageTemplateContentSha256: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const ExtendedMessageTemplateData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messageTemplateArn: Schema_String.check(schemaPattern_3),
      messageTemplateId: Schema_String.check(schemaPattern_4),
      knowledgeBaseArn: Schema_String.check(schemaPattern_10),
      knowledgeBaseId: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
      channel: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10),
          ),
        ),
      ),
      channelSubtype: ChannelSubtype,
      createdTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      content: optionalKey(
        optionalRestJsonMember(MessageTemplateContentProvider),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      language: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(5)),
        ),
      ),
      sourceConfigurationSummary: optionalKey(
        optionalRestJsonMember(MessageTemplateSourceConfigurationSummary),
      ),
      groupingConfiguration: optionalKey(
        optionalRestJsonMember(GroupingConfiguration),
      ),
      defaultAttributes: optionalKey(
        optionalRestJsonMember(MessageTemplateAttributes),
      ),
      attributeTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MessageTemplateAttributeType).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      attachments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MessageTemplateAttachment).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      isActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      versionNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      messageTemplateContentSha256: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_7,
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "ExtendedMessageTemplateData" }),
);

export type ExtendedMessageTemplateData = {
  readonly messageTemplateArn: typeof Schema_String.Type;
  readonly messageTemplateId: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
  readonly createdTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly lastModifiedBy: typeof Schema_String.Type;
  readonly content?: MessageTemplateContentProvider;
  readonly description?: typeof Schema_String.Type;
  readonly language?: typeof Schema_String.Type;
  readonly sourceConfigurationSummary?: MessageTemplateSourceConfigurationSummary;
  readonly groupingConfiguration?: GroupingConfiguration;
  readonly defaultAttributes?: MessageTemplateAttributes;
  readonly attributeTypes?: ReadonlyArray<MessageTemplateAttributeType>;
  readonly attachments?: ReadonlyArray<MessageTemplateAttachment>;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly versionNumber?: typeof Schema_Number.Type;
  readonly messageTemplateContentSha256: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const GetNextMessageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: MessageType,
      response: MessageOutput,
      requestMessageId: Schema_String.check(schemaPattern_4),
      conversationState: ConversationState,
      nextMessageToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      conversationSessionData: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RuntimeSessionData).check(
            isMinLength(0),
            isMaxLength(50),
          ),
        ),
      ),
      chunkedResponseTerminated: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type GetNextMessageResponseContent = {
  readonly type: MessageType;
  readonly response: MessageOutput;
  readonly requestMessageId: typeof Schema_String.Type;
  readonly conversationState: ConversationState;
  readonly nextMessageToken?: typeof Schema_String.Type;
  readonly conversationSessionData?: ReadonlyArray<RuntimeSessionData>;
  readonly chunkedResponseTerminated?: typeof Schema_Boolean.Type;
};

export const ListMessagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messages: Schema_Array(MessageOutput),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListMessagesResponseContent = {
  readonly messages: ReadonlyArray<MessageOutput>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SendMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern),
    sessionId: Schema_String.check(schemaPattern),
    type: MessageType,
    message: MessageInput,
    aiAgentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    conversationContext: optionalKey(
      optionalRestJsonMember(ConversationContext),
    ),
    configuration: optionalKey(optionalRestJsonMember(MessageConfiguration)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    orchestratorUseCase: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(MessageMetadata)),
    originRequestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type SendMessageRequest = {
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly type: MessageType;
  readonly message: MessageInput;
  readonly aiAgentId?: typeof Schema_String.Type;
  readonly conversationContext?: ConversationContext;
  readonly configuration?: MessageConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly orchestratorUseCase?: typeof Schema_String.Type;
  readonly metadata?: MessageMetadata;
  readonly originRequestId?: typeof Schema_String.Type;
};

export const Span = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spanId: Schema_String.check(schemaPattern_4),
    assistantId: Schema_String.check(schemaPattern_4),
    sessionId: Schema_String.check(schemaPattern_4),
    parentSpanId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    spanName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    spanType: SpanType,
    startTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: SpanStatus,
    statusDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    requestId: Schema_String.check(schemaPattern_4),
    originRequestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    attributes: SpanAttributes,
  }).annotate({ identifier: "Span" }),
);

export type Span = {
  readonly spanId: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly parentSpanId?: typeof Schema_String.Type;
  readonly spanName: typeof Schema_String.Type;
  readonly spanType: SpanType;
  readonly startTimestamp: typeof Schema_Number.Type;
  readonly endTimestamp: typeof Schema_Number.Type;
  readonly status: SpanStatus;
  readonly statusDescription?: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly originRequestId?: typeof Schema_String.Type;
  readonly attributes: SpanAttributes;
};

export const ContextConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(ContextConfigurationEntry).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    maxMergedContextCharacters: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200000).annotate({
            expected: "a value less than or equal to 200000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ContextConfiguration" }),
);

export type ContextConfiguration = {
  readonly entries: ReadonlyArray<ContextConfigurationEntry>;
  readonly maxMergedContextCharacters?: typeof Schema_Number.Type;
};

export const ManualSearchAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      answerGenerationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      answerGenerationAIGuardrailId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      associationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationConfiguration)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }).annotate({ identifier: "ManualSearchAIAgentConfiguration" }),
  );

export type ManualSearchAIAgentConfiguration = {
  readonly answerGenerationAIPromptId?: typeof Schema_String.Type;
  readonly answerGenerationAIGuardrailId?: typeof Schema_String.Type;
  readonly associationConfigurations?: ReadonlyArray<AssociationConfiguration>;
  readonly locale?: typeof Schema_String.Type;
};

export const AnswerRecommendationAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      intentLabelingGenerationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      queryReformulationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      answerGenerationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      answerGenerationAIGuardrailId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      associationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationConfiguration)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      suggestedMessages: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(4096),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "AnswerRecommendationAIAgentConfiguration" }),
  );

export type AnswerRecommendationAIAgentConfiguration = {
  readonly intentLabelingGenerationAIPromptId?: typeof Schema_String.Type;
  readonly queryReformulationAIPromptId?: typeof Schema_String.Type;
  readonly answerGenerationAIPromptId?: typeof Schema_String.Type;
  readonly answerGenerationAIGuardrailId?: typeof Schema_String.Type;
  readonly associationConfigurations?: ReadonlyArray<AssociationConfiguration>;
  readonly locale?: typeof Schema_String.Type;
  readonly suggestedMessages?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SelfServiceAIAgentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      selfServicePreProcessingAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      selfServiceAnswerGenerationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      selfServiceAIGuardrailId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      associationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationConfiguration)),
      ),
    }).annotate({ identifier: "SelfServiceAIAgentConfiguration" }),
);

export type SelfServiceAIAgentConfiguration = {
  readonly selfServicePreProcessingAIPromptId?: typeof Schema_String.Type;
  readonly selfServiceAnswerGenerationAIPromptId?: typeof Schema_String.Type;
  readonly selfServiceAIGuardrailId?: typeof Schema_String.Type;
  readonly associationConfigurations?: ReadonlyArray<AssociationConfiguration>;
};

export const EmailResponseAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      emailResponseAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      emailQueryReformulationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      associationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationConfiguration)),
      ),
    }).annotate({ identifier: "EmailResponseAIAgentConfiguration" }),
  );

export type EmailResponseAIAgentConfiguration = {
  readonly emailResponseAIPromptId?: typeof Schema_String.Type;
  readonly emailQueryReformulationAIPromptId?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
  readonly associationConfigurations?: ReadonlyArray<AssociationConfiguration>;
};

export const EmailGenerativeAnswerAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      emailGenerativeAnswerAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      emailQueryReformulationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      associationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationConfiguration)),
      ),
    }).annotate({ identifier: "EmailGenerativeAnswerAIAgentConfiguration" }),
  );

export type EmailGenerativeAnswerAIAgentConfiguration = {
  readonly emailGenerativeAnswerAIPromptId?: typeof Schema_String.Type;
  readonly emailQueryReformulationAIPromptId?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
  readonly associationConfigurations?: ReadonlyArray<AssociationConfiguration>;
};

export const RecommendationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    document: optionalKey(optionalRestJsonMember(Document)),
    relevanceScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    relevanceLevel: optionalKey(optionalRestJsonMember(RelevanceLevel)),
    type: optionalKey(optionalRestJsonMember(RecommendationType)),
    data: optionalKey(optionalRestJsonMember(DataSummary)),
  }).annotate({ identifier: "RecommendationData" }),
);

export type RecommendationData = {
  readonly recommendationId: typeof Schema_String.Type;
  readonly document?: Document;
  readonly relevanceScore?: typeof Schema_Number.Type;
  readonly relevanceLevel?: RelevanceLevel;
  readonly type?: RecommendationType;
  readonly data?: DataSummary;
};

export const ResultData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resultId: Schema_String.check(schemaPattern_4),
    document: optionalKey(optionalRestJsonMember(Document)),
    relevanceScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    data: optionalKey(optionalRestJsonMember(DataSummary)),
    type: optionalKey(optionalRestJsonMember(QueryResultType)),
  }).annotate({ identifier: "ResultData" }),
);

export type ResultData = {
  readonly resultId: typeof Schema_String.Type;
  readonly document?: Document;
  readonly relevanceScore?: typeof Schema_Number.Type;
  readonly data?: DataSummary;
  readonly type?: QueryResultType;
};

export const CreateKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBase: optionalKey(optionalRestJsonMember(KnowledgeBaseData)),
    }),
  );

export type CreateKnowledgeBaseResponseContent = {
  readonly knowledgeBase?: KnowledgeBaseData;
};

export const GetKnowledgeBaseResponseContent =
  CreateKnowledgeBaseResponseContent;

export type GetKnowledgeBaseResponseContent = {
  readonly knowledgeBase?: KnowledgeBaseData;
};

export const RegisterKnowledgeBaseReplicaKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBase: KnowledgeBaseData,
    }),
  );

export type RegisterKnowledgeBaseReplicaKeyResponseContent = {
  readonly knowledgeBase: KnowledgeBaseData;
};

export const UpdateKnowledgeBaseTemplateUriResponseContent =
  CreateKnowledgeBaseResponseContent;

export type UpdateKnowledgeBaseTemplateUriResponseContent = {
  readonly knowledgeBase?: KnowledgeBaseData;
};

export const ListKnowledgeBasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseSummaries: Schema_Array(KnowledgeBaseSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListKnowledgeBasesResponseContent = {
  readonly knowledgeBaseSummaries: ReadonlyArray<KnowledgeBaseSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateMessageTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messageTemplate: optionalKey(optionalRestJsonMember(MessageTemplateData)),
    }),
  );

export type CreateMessageTemplateResponseContent = {
  readonly messageTemplate?: MessageTemplateData;
};

export const UpdateMessageTemplateResponseContent =
  CreateMessageTemplateResponseContent;

export type UpdateMessageTemplateResponseContent = {
  readonly messageTemplate?: MessageTemplateData;
};

export const UpdateMessageTemplateMetadataResponseContent =
  CreateMessageTemplateResponseContent;

export type UpdateMessageTemplateMetadataResponseContent = {
  readonly messageTemplate?: MessageTemplateData;
};

export const CreateMessageTemplateVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messageTemplate: optionalKey(
        optionalRestJsonMember(ExtendedMessageTemplateData),
      ),
    }),
  );

export type CreateMessageTemplateVersionResponseContent = {
  readonly messageTemplate?: ExtendedMessageTemplateData;
};

export const GetMessageTemplateResponseContent =
  CreateMessageTemplateVersionResponseContent;

export type GetMessageTemplateResponseContent = {
  readonly messageTemplate?: ExtendedMessageTemplateData;
};

export const ListSpansResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spans: Schema_Array(Span).check(isMinLength(0), isMaxLength(100)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListSpansResponseContent = {
  readonly spans: ReadonlyArray<Span>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const OrchestrationAIAgentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      orchestrationAIPromptId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      orchestrationAIGuardrailId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      toolConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(ToolConfiguration)),
      ),
      contextConfiguration: optionalKey(
        optionalRestJsonMember(ContextConfiguration),
      ),
      multiAgentConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(MultiAgentConfiguration)),
      ),
      connectInstanceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      inputSchemas: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Json.annotate({ expected: "JSON value", format: "password" }),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      outputSchemas: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Json.annotate({ expected: "JSON value", format: "password" }),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "OrchestrationAIAgentConfiguration" }),
  );

export type OrchestrationAIAgentConfiguration = {
  readonly orchestrationAIPromptId?: typeof Schema_String.Type;
  readonly orchestrationAIGuardrailId?: typeof Schema_String.Type;
  readonly toolConfigurations?: ReadonlyArray<ToolConfiguration>;
  readonly contextConfiguration?: ContextConfiguration;
  readonly multiAgentConfigurations?: ReadonlyArray<MultiAgentConfiguration>;
  readonly connectInstanceArn?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
  readonly inputSchemas?: ReadonlyArray<typeof Json.Type>;
  readonly outputSchemas?: ReadonlyArray<typeof Json.Type>;
};

export const GetRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendations: Schema_Array(RecommendationData),
      triggers: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationTrigger)),
      ),
    }),
  );

export type GetRecommendationsResponseContent = {
  readonly recommendations: ReadonlyArray<RecommendationData>;
  readonly triggers?: ReadonlyArray<RecommendationTrigger>;
};

export const QueryAssistantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      results: Schema_Array(ResultData),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type QueryAssistantResponseContent = {
  readonly results: ReadonlyArray<ResultData>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AIAgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        manualSearchAIAgentConfiguration: ManualSearchAIAgentConfiguration,
      }).annotate({ title: "manualSearchAIAgentConfiguration" }),
      Struct({
        answerRecommendationAIAgentConfiguration:
          AnswerRecommendationAIAgentConfiguration,
      }).annotate({ title: "answerRecommendationAIAgentConfiguration" }),
      Struct({
        selfServiceAIAgentConfiguration: SelfServiceAIAgentConfiguration,
      }).annotate({ title: "selfServiceAIAgentConfiguration" }),
      Struct({
        emailResponseAIAgentConfiguration: EmailResponseAIAgentConfiguration,
      }).annotate({ title: "emailResponseAIAgentConfiguration" }),
      Struct({
        emailOverviewAIAgentConfiguration: EmailOverviewAIAgentConfiguration,
      }).annotate({ title: "emailOverviewAIAgentConfiguration" }),
      Struct({
        emailGenerativeAnswerAIAgentConfiguration:
          EmailGenerativeAnswerAIAgentConfiguration,
      }).annotate({ title: "emailGenerativeAnswerAIAgentConfiguration" }),
      Struct({
        orchestrationAIAgentConfiguration: OrchestrationAIAgentConfiguration,
      }).annotate({ title: "orchestrationAIAgentConfiguration" }),
      Struct({
        noteTakingAIAgentConfiguration: NoteTakingAIAgentConfiguration,
      }).annotate({ title: "noteTakingAIAgentConfiguration" }),
      Struct({
        caseSummarizationAIAgentConfiguration:
          CaseSummarizationAIAgentConfiguration,
      }).annotate({ title: "caseSummarizationAIAgentConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AIAgentConfiguration" }),
);

export type AIAgentConfiguration =
  | {
      readonly manualSearchAIAgentConfiguration: ManualSearchAIAgentConfiguration;
    }
  | {
      readonly answerRecommendationAIAgentConfiguration: AnswerRecommendationAIAgentConfiguration;
    }
  | {
      readonly selfServiceAIAgentConfiguration: SelfServiceAIAgentConfiguration;
    }
  | {
      readonly emailResponseAIAgentConfiguration: EmailResponseAIAgentConfiguration;
    }
  | {
      readonly emailOverviewAIAgentConfiguration: EmailOverviewAIAgentConfiguration;
    }
  | {
      readonly emailGenerativeAnswerAIAgentConfiguration: EmailGenerativeAnswerAIAgentConfiguration;
    }
  | {
      readonly orchestrationAIAgentConfiguration: OrchestrationAIAgentConfiguration;
    }
  | {
      readonly noteTakingAIAgentConfiguration: NoteTakingAIAgentConfiguration;
    }
  | {
      readonly caseSummarizationAIAgentConfiguration: CaseSummarizationAIAgentConfiguration;
    };

export const CreateAIAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AIAgentType,
    configuration: AIAgentConfiguration,
    visibilityStatus: VisibilityStatus,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateAIAgentRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AIAgentType;
  readonly configuration: AIAgentConfiguration;
  readonly visibilityStatus: VisibilityStatus;
  readonly tags?: Tags;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateAIAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    assistantId: Schema_String.check(schemaPattern),
    aiAgentId: Schema_String.check(schemaPattern_2),
    visibilityStatus: VisibilityStatus,
    configuration: optionalKey(optionalRestJsonMember(AIAgentConfiguration)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateAIAgentRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly configuration?: AIAgentConfiguration;
  readonly description?: typeof Schema_String.Type;
};

export const AIAgentData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    aiAgentId: Schema_String.check(schemaPattern_4),
    aiAgentArn: Schema_String.check(schemaPattern_10),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    type: AIAgentType,
    configuration: AIAgentConfiguration,
    modifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    visibilityStatus: VisibilityStatus,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    origin: optionalKey(optionalRestJsonMember(Origin)),
    status: optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "AIAgentData" }),
);

export type AIAgentData = {
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
  readonly aiAgentArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AIAgentType;
  readonly configuration: AIAgentConfiguration;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly tags?: Tags;
  readonly origin?: Origin;
  readonly status?: Status;
};

export const AIAgentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    assistantId: Schema_String.check(schemaPattern_4),
    assistantArn: Schema_String.check(schemaPattern_10),
    aiAgentId: Schema_String.check(schemaPattern_4),
    type: AIAgentType,
    aiAgentArn: Schema_String.check(schemaPattern_10),
    modifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_13,
        ),
      ),
    ),
    visibilityStatus: VisibilityStatus,
    configuration: optionalKey(optionalRestJsonMember(AIAgentConfiguration)),
    origin: optionalKey(optionalRestJsonMember(Origin)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AIAgentSummary" }),
);

export type AIAgentSummary = {
  readonly name: typeof Schema_String.Type;
  readonly assistantId: typeof Schema_String.Type;
  readonly assistantArn: typeof Schema_String.Type;
  readonly aiAgentId: typeof Schema_String.Type;
  readonly type: AIAgentType;
  readonly aiAgentArn: typeof Schema_String.Type;
  readonly modifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly lastModifiedRegion?: typeof Schema_String.Type;
  readonly visibilityStatus: VisibilityStatus;
  readonly configuration?: AIAgentConfiguration;
  readonly origin?: Origin;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly tags?: Tags;
};

export const CreateAIAgentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aiAgent: optionalKey(optionalRestJsonMember(AIAgentData)),
    }),
);

export type CreateAIAgentResponseContent = {
  readonly aiAgent?: AIAgentData;
};

export const CreateAIAgentVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiAgent: optionalKey(optionalRestJsonMember(AIAgentData)),
      versionNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateAIAgentVersionResponseContent = {
  readonly aiAgent?: AIAgentData;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const GetAIAgentResponseContent = CreateAIAgentVersionResponseContent;

export type GetAIAgentResponseContent = {
  readonly aiAgent?: AIAgentData;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const UpdateAIAgentResponseContent = CreateAIAgentResponseContent;

export type UpdateAIAgentResponseContent = {
  readonly aiAgent?: AIAgentData;
};

export const ListAIAgentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aiAgentSummaries: Schema_Array(AIAgentSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAIAgentsResponseContent = {
  readonly aiAgentSummaries: ReadonlyArray<AIAgentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AIAgentVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aiAgentSummary: optionalKey(optionalRestJsonMember(AIAgentSummary)),
    versionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AIAgentVersionSummary" }),
);

export type AIAgentVersionSummary = {
  readonly aiAgentSummary?: AIAgentSummary;
  readonly versionNumber?: typeof Schema_Number.Type;
};

export const ListAIAgentVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aiAgentVersionSummaries: Schema_Array(AIAgentVersionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAIAgentVersionsResponseContent = {
  readonly aiAgentVersionSummaries: ReadonlyArray<AIAgentVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};
