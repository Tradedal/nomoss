// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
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
  isPattern(
    new globalThis.RegExp("(^waba-.*$)|(^arn:.*:waba\\/[0-9a-zA-Z]+$)", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^phone-number-id-.*$)|(^arn:.*:phone-number-id\\/[0-9a-zA-Z]+$)",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:kms:[a-z0-9-]+:[0-9]{12}:(key\\/.+|alias\\/.+)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:waba\\/[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:.*:phone-number-id\\/[0-9a-zA-Z]+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^https:\\/\\/(.*)s3(.*).amazonaws.com\\/(.*)$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:[a-z-]+([/:](.*))?$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:iam::\\d{12}:role\\/[a-zA-Z0-9+=,.@\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u")),
);

export const DependencyException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DependencyException = typeof DependencyException.Type;

export const InvalidParametersException = DependencyException;

export type InvalidParametersException = typeof InvalidParametersException.Type;

export const LimitExceededException = DependencyException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ThrottledRequestException = DependencyException;

export type ThrottledRequestException = typeof ThrottledRequestException.Type;

export const AccessDeniedException = DependencyException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ValidationException = DependencyException;

export type ValidationException = typeof ValidationException.Type;

export const CreateWhatsAppDatasetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern,
    ),
  }),
);

export type CreateWhatsAppDatasetInput = typeof CreateWhatsAppDatasetInput.Type;

export const CreateWhatsAppDatasetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      datasetId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(20),
        schemaPattern_2,
      ),
    }),
  );

export type CreateWhatsAppDatasetResponseContent =
  typeof CreateWhatsAppDatasetResponseContent.Type;

export const AccessDeniedByMetaException = DependencyException;

export type AccessDeniedByMetaException =
  typeof AccessDeniedByMetaException.Type;

export const InternalServiceException = DependencyException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const ResourceNotFoundException = DependencyException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateWhatsAppFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      validationErrors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(1048576))),
        ),
      ),
    }),
  );

export type CreateWhatsAppFlowResponseContent =
  typeof CreateWhatsAppFlowResponseContent.Type;

export const CreateWhatsAppMessageTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      templateDefinition: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(6000),
      ),
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
    }),
  );

export type CreateWhatsAppMessageTemplateInput =
  typeof CreateWhatsAppMessageTemplateInput.Type;

export const CreateWhatsAppMessageTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metaTemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      templateStatus: optionalKey(optionalRestJsonMember(Schema_String)),
      category: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
    }),
  );

export type CreateWhatsAppMessageTemplateResponseContent =
  typeof CreateWhatsAppMessageTemplateResponseContent.Type;

export const CreateWhatsAppMessageTemplateFromLibraryResponseContent =
  CreateWhatsAppMessageTemplateResponseContent;

export type CreateWhatsAppMessageTemplateFromLibraryResponseContent =
  typeof CreateWhatsAppMessageTemplateFromLibraryResponseContent.Type;

export const CreateWhatsAppMessageTemplateMediaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metaHeaderHandle: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateWhatsAppMessageTemplateMediaResponseContent =
  typeof CreateWhatsAppMessageTemplateMediaResponseContent.Type;

export const DeleteWhatsAppFlowInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern,
    ),
    flowId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
  }),
);

export type DeleteWhatsAppFlowInput = typeof DeleteWhatsAppFlowInput.Type;

export const DeleteWhatsAppMessageMediaInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mediaId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_3,
      ),
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
    }),
);

export type DeleteWhatsAppMessageMediaInput =
  typeof DeleteWhatsAppMessageMediaInput.Type;

export const DeleteWhatsAppMessageMediaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      success: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type DeleteWhatsAppMessageMediaResponseContent =
  typeof DeleteWhatsAppMessageMediaResponseContent.Type;

export const DeleteWhatsAppMessageTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metaTemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      deleteAllLanguages: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      templateName: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    }),
  );

export type DeleteWhatsAppMessageTemplateInput =
  typeof DeleteWhatsAppMessageTemplateInput.Type;

export const DeleteWhatsAppUsernameInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
    }),
);

export type DeleteWhatsAppUsernameInput =
  typeof DeleteWhatsAppUsernameInput.Type;

export const DeprecateWhatsAppFlowInput = DeleteWhatsAppFlowInput;

export type DeprecateWhatsAppFlowInput = typeof DeprecateWhatsAppFlowInput.Type;

export const DisassociateWhatsAppBusinessAccountInput =
  CreateWhatsAppDatasetInput;

export type DisassociateWhatsAppBusinessAccountInput =
  typeof DisassociateWhatsAppBusinessAccountInput.Type;

export const GetLinkedWhatsAppBusinessAccountInput = CreateWhatsAppDatasetInput;

export type GetLinkedWhatsAppBusinessAccountInput =
  typeof GetLinkedWhatsAppBusinessAccountInput.Type;

export const GetLinkedWhatsAppBusinessAccountPhoneNumberInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
    }),
  );

export type GetLinkedWhatsAppBusinessAccountPhoneNumberInput =
  typeof GetLinkedWhatsAppBusinessAccountPhoneNumberInput.Type;

export const GetWhatsAppBusinessPublicKeyInput = DeleteWhatsAppUsernameInput;

export type GetWhatsAppBusinessPublicKeyInput =
  typeof GetWhatsAppBusinessPublicKeyInput.Type;

export const GetWhatsAppBusinessPublicKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      businessPublicKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      businessPublicKeySignatureStatus: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
        ),
      ),
    }),
  );

export type GetWhatsAppBusinessPublicKeyResponseContent =
  typeof GetWhatsAppBusinessPublicKeyResponseContent.Type;

export const GetWhatsAppCallPermissionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
      destinationPhoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(20),
            schemaPattern_5,
          ),
        ),
      ),
      endUserBsuid: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(100),
          ),
        ),
      ),
    }),
);

export type GetWhatsAppCallPermissionInput =
  typeof GetWhatsAppCallPermissionInput.Type;

export const GetWhatsAppFlowInput = DeleteWhatsAppFlowInput;

export type GetWhatsAppFlowInput = typeof GetWhatsAppFlowInput.Type;

export const GetWhatsAppFlowPreviewInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      flowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      invalidate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type GetWhatsAppFlowPreviewInput =
  typeof GetWhatsAppFlowPreviewInput.Type;

export const GetWhatsAppMessageMediaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mimeType: optionalKey(optionalRestJsonMember(Schema_String)),
      fileSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetWhatsAppMessageMediaResponseContent =
  typeof GetWhatsAppMessageMediaResponseContent.Type;

export const GetWhatsAppMessageTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metaTemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      templateName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      templateLanguageCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(6)),
        ),
      ),
    }),
);

export type GetWhatsAppMessageTemplateInput =
  typeof GetWhatsAppMessageTemplateInput.Type;

export const GetWhatsAppMessageTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      template: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(6000)),
        ),
      ),
    }),
  );

export type GetWhatsAppMessageTemplateResponseContent =
  typeof GetWhatsAppMessageTemplateResponseContent.Type;

export const ListLinkedWhatsAppBusinessAccountsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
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

export type ListLinkedWhatsAppBusinessAccountsInput =
  typeof ListLinkedWhatsAppBusinessAccountsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_6),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListWhatsAppFlowAssetsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      flowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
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

export type ListWhatsAppFlowAssetsInput =
  typeof ListWhatsAppFlowAssetsInput.Type;

export const ListWhatsAppFlowsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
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

export type ListWhatsAppFlowsInput = typeof ListWhatsAppFlowsInput.Type;

export const ListWhatsAppMessageTemplatesInput = ListWhatsAppFlowsInput;

export type ListWhatsAppMessageTemplatesInput =
  typeof ListWhatsAppMessageTemplatesInput.Type;

export const ListWhatsAppUsernameSuggestionsInput = DeleteWhatsAppUsernameInput;

export type ListWhatsAppUsernameSuggestionsInput =
  typeof ListWhatsAppUsernameSuggestionsInput.Type;

export const ListWhatsAppUsernameSuggestionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metaUsernameSuggestions: Schema_Array(
        Schema_String.check(isMaxCodePoints(100)),
      ),
    }),
  );

export type ListWhatsAppUsernameSuggestionsResponseContent =
  typeof ListWhatsAppUsernameSuggestionsResponseContent.Type;

export const PostWhatsAppMessageMediaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mediaId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type PostWhatsAppMessageMediaResponseContent =
  typeof PostWhatsAppMessageMediaResponseContent.Type;

export const PublishWhatsAppFlowInput = DeleteWhatsAppFlowInput;

export type PublishWhatsAppFlowInput = typeof PublishWhatsAppFlowInput.Type;

export const PutWhatsAppBusinessPublicKeyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
      businessPublicKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type PutWhatsAppBusinessPublicKeyInput =
  typeof PutWhatsAppBusinessPublicKeyInput.Type;

export const SendWhatsAppCallEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    originationPhoneNumberId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern_4,
    ),
    metaApiVersion: Schema_String,
    callEvent: Schema_String.check(isMinLength(1), isMaxCodePoints(2048000)),
  }),
);

export type SendWhatsAppCallEventInput = typeof SendWhatsAppCallEventInput.Type;

export const SendWhatsAppCallEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      callId: Schema_String,
    }),
  );

export type SendWhatsAppCallEventResponseContent =
  typeof SendWhatsAppCallEventResponseContent.Type;

export const ConflictException = DependencyException;

export type ConflictException = typeof ConflictException.Type;

export const SendWhatsAppConversionEventInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      datasetId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(20),
        schemaPattern_2,
      ),
      eventData: Schema_String.check(isMinLength(1), isMaxCodePoints(1024000)),
    }),
  );

export type SendWhatsAppConversionEventInput =
  typeof SendWhatsAppConversionEventInput.Type;

export const SendWhatsAppConversionEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: Schema_String,
    }),
  );

export type SendWhatsAppConversionEventResponseContent =
  typeof SendWhatsAppConversionEventResponseContent.Type;

export const SendWhatsAppMessageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    originationPhoneNumberId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern_4,
    ),
    message: Schema_String.check(isMinLength(1), isMaxCodePoints(2048000)),
    metaApiVersion: Schema_String,
  }),
);

export type SendWhatsAppMessageInput = typeof SendWhatsAppMessageInput.Type;

export const SendWhatsAppMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messageId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SendWhatsAppMessageResponseContent =
  typeof SendWhatsAppMessageResponseContent.Type;

export const TagResourceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type TagResourceResponseContent = typeof TagResourceResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_6),
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UntagResourceResponseContent = TagResourceResponseContent;

export type UntagResourceResponseContent =
  typeof UntagResourceResponseContent.Type;

export const UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      phoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
    }),
  );

export type UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent =
  typeof UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent.Type;

export const UpdateWhatsAppFlowAssetsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      flowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      flowJson: Schema_String.check(isMinLength(1), isMaxCodePoints(10485760)),
    }),
);

export type UpdateWhatsAppFlowAssetsInput =
  typeof UpdateWhatsAppFlowAssetsInput.Type;

export const UpdateWhatsAppFlowAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      validationErrors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(1048576))),
        ),
      ),
    }),
  );

export type UpdateWhatsAppFlowAssetsResponseContent =
  typeof UpdateWhatsAppFlowAssetsResponseContent.Type;

export const UpdateWhatsAppMessageTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      metaTemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      templateName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      templateLanguageCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(6)),
        ),
      ),
      parameterFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(15)),
        ),
      ),
      templateCategory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      templateComponents: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(3000)),
        ),
      ),
      ctaUrlLinkTrackingOptedOut: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateWhatsAppMessageTemplateInput =
  typeof UpdateWhatsAppMessageTemplateInput.Type;

export const UpdateWhatsAppUsernameInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
      username: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(35),
        schemaPattern_8,
      ),
      transferAction: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        ),
      ),
    }),
);

export type UpdateWhatsAppUsernameInput =
  typeof UpdateWhatsAppUsernameInput.Type;

export const UpdateWhatsAppUsernameResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        ),
      ),
    }),
  );

export type UpdateWhatsAppUsernameResponseContent =
  typeof UpdateWhatsAppUsernameResponseContent.Type;

export const WhatsAppSignupCallback = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessToken: Schema_String.check(isMaxCodePoints(1000)),
    callbackUrl: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
  }).annotate({ identifier: "WhatsAppSignupCallback" }),
);

export type WhatsAppSignupCallback = typeof WhatsAppSignupCallback.Type;

export const MetaFlowCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetaFlowCategory" }),
);

export type MetaFlowCategory = typeof MetaFlowCategory.Type;

export const S3File = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_9,
    ),
    key: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
  }).annotate({ identifier: "S3File", format: "password" }),
);

export type S3File = typeof S3File.Type;

export const WhatsAppPhoneNumberDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_11),
    phoneNumber: Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
    phoneNumberId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern_4,
    ),
    metaPhoneNumberId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
    ),
    displayPhoneNumberName: Schema_String.check(isMaxCodePoints(200)),
    displayPhoneNumber: Schema_String.check(isMaxCodePoints(20)),
    qualityRating: Schema_String.check(isMaxCodePoints(10)),
    dataLocalizationRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    usernameStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "WhatsAppPhoneNumberDetail" }),
);

export type WhatsAppPhoneNumberDetail = typeof WhatsAppPhoneNumberDetail.Type;

export const WhatsAppCallPermission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    expirationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "WhatsAppCallPermission" }),
);

export type WhatsAppCallPermission = typeof WhatsAppCallPermission.Type;

export const MetaFlowPreviewInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    previewUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    expiresAt: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
  }).annotate({ identifier: "MetaFlowPreviewInfo" }),
);

export type MetaFlowPreviewInfo = typeof MetaFlowPreviewInfo.Type;

export const MetaFlowWhatsAppBusinessAccountInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      name: Schema_String.check(isMaxCodePoints(200)),
      currency: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
        ),
      ),
      timezoneId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
        ),
      ),
      messageTemplateNamespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
    }).annotate({ identifier: "MetaFlowWhatsAppBusinessAccountInfo" }),
  );

export type MetaFlowWhatsAppBusinessAccountInfo =
  typeof MetaFlowWhatsAppBusinessAccountInfo.Type;

export const MetaFlowApplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    link: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }).annotate({ identifier: "MetaFlowApplicationInfo" }),
);

export type MetaFlowApplicationInfo = typeof MetaFlowApplicationInfo.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const MetaFlowAsset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    assetType: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    downloadUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "MetaFlowAsset" }),
);

export type MetaFlowAsset = typeof MetaFlowAsset.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    metaTemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    templateStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    templateQualityScore: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    templateLanguage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(6)),
      ),
    ),
    templateCategory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    templateSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    correctCategory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = typeof TemplateSummary.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ).annotate({
      identifier: "Filter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Filter = typeof Filter.Type;

export const WhatsAppBusinessAccountEventDestination =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventDestinationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      roleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
    }).annotate({ identifier: "WhatsAppBusinessAccountEventDestination" }),
  );

export type WhatsAppBusinessAccountEventDestination =
  typeof WhatsAppBusinessAccountEventDestination.Type;

export const LibraryTemplateBodyInputs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addContactNumber: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    addLearnMoreLink: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    addSecurityRecommendation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    addTrackPackageLink: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    codeExpirationMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "LibraryTemplateBodyInputs" }),
);

export type LibraryTemplateBodyInputs = typeof LibraryTemplateBodyInputs.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const WhatsAppPhoneNumberSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_11),
    phoneNumber: Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
    phoneNumberId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern_4,
    ),
    metaPhoneNumberId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
    ),
    displayPhoneNumberName: Schema_String.check(isMaxCodePoints(200)),
    displayPhoneNumber: Schema_String.check(isMaxCodePoints(20)),
    qualityRating: Schema_String.check(isMaxCodePoints(10)),
    dataLocalizationRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "WhatsAppPhoneNumberSummary" }),
);

export type WhatsAppPhoneNumberSummary = typeof WhatsAppPhoneNumberSummary.Type;

export const WhatsAppCallPermissionLimit = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      timePeriod: Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      maxAllowed: Schema_Number.check(Schema_isFinite()),
      currentUsage: Schema_Number.check(Schema_isFinite()),
      limitExpirationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "WhatsAppCallPermissionLimit" }),
);

export type WhatsAppCallPermissionLimit =
  typeof WhatsAppCallPermissionLimit.Type;

export const MetaFlowHealthEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entityType: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    id: Schema_String,
    canSendMessage: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
  }).annotate({ identifier: "MetaFlowHealthEntity" }),
);

export type MetaFlowHealthEntity = typeof MetaFlowHealthEntity.Type;

export const Headers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Headers",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Headers = typeof Headers.Type;

export const MetaUrlWithSuffixExample = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
    ).annotate({
      identifier: "MetaUrlWithSuffixExample",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetaUrlWithSuffixExample = typeof MetaUrlWithSuffixExample.Type;

export const SupportedApp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
    ).annotate({
      identifier: "SupportedApp",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SupportedApp = typeof SupportedApp.Type;

export const WhatsAppDayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WhatsAppDayOfWeek" }),
);

export type WhatsAppDayOfWeek = typeof WhatsAppDayOfWeek.Type;

export const WhatsAppTimeOfDay = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hours: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    minutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  }).annotate({ identifier: "WhatsAppTimeOfDay" }),
);

export type WhatsAppTimeOfDay = typeof WhatsAppTimeOfDay.Type;

export const CreateWhatsAppFlowInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern,
    ),
    flowName: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    categories: Schema_Array(MetaFlowCategory).check(
      isMinLength(1),
      isMaxLength(9),
    ),
    flowJson: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10485760)),
      ),
    ),
    publish: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cloneFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    endpointUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type CreateWhatsAppFlowInput = typeof CreateWhatsAppFlowInput.Type;

export const UpdateWhatsAppFlowInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(115),
      schemaPattern,
    ),
    flowId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
    flowName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    categories: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetaFlowCategory).check(isMinLength(1), isMaxLength(9)),
      ),
    ),
    endpointUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    metaAppId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type UpdateWhatsAppFlowInput = typeof UpdateWhatsAppFlowInput.Type;

export const MetaFlowSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
    flowName: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    flowStatus: Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
    flowCategories: Schema_Array(MetaFlowCategory).check(
      isMinLength(1),
      isMaxLength(9),
    ),
    validationErrors: Schema_Array(
      Schema_String.check(isMaxCodePoints(1048576)),
    ),
  }).annotate({ identifier: "MetaFlowSummary" }),
);

export type MetaFlowSummary = typeof MetaFlowSummary.Type;

export const CreateWhatsAppMessageTemplateMediaInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      sourceS3File: optionalKey(optionalRestJsonMember(S3File)),
    }),
  );

export type CreateWhatsAppMessageTemplateMediaInput =
  typeof CreateWhatsAppMessageTemplateMediaInput.Type;

export const GetWhatsAppFlowPreviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      preview: MetaFlowPreviewInfo,
    }),
  );

export type GetWhatsAppFlowPreviewResponseContent =
  typeof GetWhatsAppFlowPreviewResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      statusCode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_6),
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const WabaPhoneNumberSetupFinalization =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      twoFactorPin: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(6),
      ),
      dataLocalizationRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }).annotate({ identifier: "WabaPhoneNumberSetupFinalization" }),
  );

export type WabaPhoneNumberSetupFinalization =
  typeof WabaPhoneNumberSetupFinalization.Type;

export const ListWhatsAppFlowAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowAssets: Schema_Array(MetaFlowAsset),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
        ),
      ),
    }),
  );

export type ListWhatsAppFlowAssetsResponseContent =
  typeof ListWhatsAppFlowAssetsResponseContent.Type;

export const ListWhatsAppMessageTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      templates: optionalKey(
        optionalRestJsonMember(Schema_Array(TemplateSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
        ),
      ),
    }),
  );

export type ListWhatsAppMessageTemplatesResponseContent =
  typeof ListWhatsAppMessageTemplatesResponseContent.Type;

export const ListWhatsAppTemplateLibraryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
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
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      filters: optionalKey(optionalRestJsonMember(Filter)),
    }),
  );

export type ListWhatsAppTemplateLibraryInput =
  typeof ListWhatsAppTemplateLibraryInput.Type;

export const PutWhatsAppBusinessAccountEventDestinationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      eventDestinations: Schema_Array(
        WhatsAppBusinessAccountEventDestination,
      ).check(isMaxLength(1)),
    }),
  );

export type PutWhatsAppBusinessAccountEventDestinationsInput =
  typeof PutWhatsAppBusinessAccountEventDestinationsInput.Type;

export const WabaSetupFinalization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    eventDestinations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WhatsAppBusinessAccountEventDestination).check(
          isMaxLength(1),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "WabaSetupFinalization" }),
);

export type WabaSetupFinalization = typeof WabaSetupFinalization.Type;

export const LinkedWhatsAppBusinessAccountSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_10),
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      wabaId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      registrationStatus: RegistrationStatus,
      linkDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      wabaName: Schema_String.check(isMaxCodePoints(200)),
      eventDestinations: Schema_Array(
        WhatsAppBusinessAccountEventDestination,
      ).check(isMaxLength(1)),
      marketingMessagesOnboardingStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
      ),
      directSendEnforcementStatus: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
        ),
      ),
      directSendEnforcementStatusExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      datasetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(20),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "LinkedWhatsAppBusinessAccountSummary" }),
  );

export type LinkedWhatsAppBusinessAccountSummary =
  typeof LinkedWhatsAppBusinessAccountSummary.Type;

export const LinkedWhatsAppBusinessAccountIdMetaData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
      registrationStatus: optionalKey(
        optionalRestJsonMember(RegistrationStatus),
      ),
      unregisteredWhatsAppPhoneNumbers: optionalKey(
        optionalRestJsonMember(Schema_Array(WhatsAppPhoneNumberDetail)),
      ),
      wabaId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(115),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "LinkedWhatsAppBusinessAccountIdMetaData" }),
  );

export type LinkedWhatsAppBusinessAccountIdMetaData =
  typeof LinkedWhatsAppBusinessAccountIdMetaData.Type;

export const LinkedWhatsAppBusinessAccount = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_10),
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
      wabaId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      registrationStatus: RegistrationStatus,
      linkDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      wabaName: Schema_String.check(isMaxCodePoints(200)),
      eventDestinations: Schema_Array(
        WhatsAppBusinessAccountEventDestination,
      ).check(isMaxLength(1)),
      marketingMessagesOnboardingStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
      ),
      directSendEnforcementStatus: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
        ),
      ),
      directSendEnforcementStatusExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      datasetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(20),
            schemaPattern_2,
          ),
        ),
      ),
      phoneNumbers: Schema_Array(WhatsAppPhoneNumberSummary),
    }).annotate({ identifier: "LinkedWhatsAppBusinessAccount" }),
);

export type LinkedWhatsAppBusinessAccount =
  typeof LinkedWhatsAppBusinessAccount.Type;

export const WhatsAppCallPermissionAction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      actionName: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      canPerformAction: Schema_Boolean,
      limits: Schema_Array(WhatsAppCallPermissionLimit).check(isMaxLength(10)),
    }).annotate({ identifier: "WhatsAppCallPermissionAction" }),
);

export type WhatsAppCallPermissionAction =
  typeof WhatsAppCallPermissionAction.Type;

export const MetaFlowHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    canSendMessage: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    entities: optionalKey(
      optionalRestJsonMember(Schema_Array(MetaFlowHealthEntity)),
    ),
  }).annotate({ identifier: "MetaFlowHealthStatus" }),
);

export type MetaFlowHealthStatus = typeof MetaFlowHealthStatus.Type;

export const S3PresignedUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2000),
      schemaPattern_13,
    ),
    headers: Headers,
  }).annotate({ identifier: "S3PresignedUrl", format: "password" }),
);

export type S3PresignedUrl = typeof S3PresignedUrl.Type;

export const LibraryTemplateButtonInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
      ),
    ),
    phoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    url: optionalKey(optionalRestJsonMember(MetaUrlWithSuffixExample)),
    otpType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
      ),
    ),
    zeroTapTermsAccepted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    supportedApps: optionalKey(
      optionalRestJsonMember(Schema_Array(SupportedApp)),
    ),
  }).annotate({ identifier: "LibraryTemplateButtonInput" }),
);

export type LibraryTemplateButtonInput = typeof LibraryTemplateButtonInput.Type;

export const LibraryTemplateButtonList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
      ),
    ),
    text: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      ),
    ),
    phoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
      ),
    ),
    otpType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
      ),
    ),
    zeroTapTermsAccepted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    supportedApps: optionalKey(
      optionalRestJsonMember(Schema_Array(SupportedApp)),
    ),
  }).annotate({ identifier: "LibraryTemplateButtonList" }),
);

export type LibraryTemplateButtonList = typeof LibraryTemplateButtonList.Type;

export const WhatsAppWeeklyOperatingHoursEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dayOfWeek: WhatsAppDayOfWeek,
      openTime: WhatsAppTimeOfDay,
      closeTime: WhatsAppTimeOfDay,
    }).annotate({ identifier: "WhatsAppWeeklyOperatingHoursEntry" }),
  );

export type WhatsAppWeeklyOperatingHoursEntry =
  typeof WhatsAppWeeklyOperatingHoursEntry.Type;

export const WhatsAppHolidayScheduleEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      date: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_16,
      ),
      startTime: WhatsAppTimeOfDay,
      endTime: WhatsAppTimeOfDay,
    }).annotate({ identifier: "WhatsAppHolidayScheduleEntry" }),
);

export type WhatsAppHolidayScheduleEntry =
  typeof WhatsAppHolidayScheduleEntry.Type;

export const ListWhatsAppFlowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flows: Schema_Array(MetaFlowSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
        ),
      ),
    }),
  );

export type ListWhatsAppFlowsResponseContent =
  typeof ListWhatsAppFlowsResponseContent.Type;

export const WhatsAppSetupFinalization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associateInProgressToken: Schema_String.annotate({
      format: "password",
    }).check(isMaxCodePoints(50)),
    phoneNumbers: Schema_Array(WabaPhoneNumberSetupFinalization),
    phoneNumberParent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(115),
          schemaPattern,
        ),
      ),
    ),
    waba: optionalKey(optionalRestJsonMember(WabaSetupFinalization)),
  }).annotate({ identifier: "WhatsAppSetupFinalization" }),
);

export type WhatsAppSetupFinalization = typeof WhatsAppSetupFinalization.Type;

export const ListLinkedWhatsAppBusinessAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      linkedAccounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LinkedWhatsAppBusinessAccountSummary),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
        ),
      ),
    }),
  );

export type ListLinkedWhatsAppBusinessAccountsResponseContent =
  typeof ListLinkedWhatsAppBusinessAccountsResponseContent.Type;

export const LinkedAccountWithIncompleteSetup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, LinkedWhatsAppBusinessAccountIdMetaData).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ).annotate({
        identifier: "LinkedAccountWithIncompleteSetup",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type LinkedAccountWithIncompleteSetup =
  typeof LinkedAccountWithIncompleteSetup.Type;

export const GetLinkedWhatsAppBusinessAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      account: optionalKey(
        optionalRestJsonMember(LinkedWhatsAppBusinessAccount),
      ),
    }),
  );

export type GetLinkedWhatsAppBusinessAccountResponseContent =
  typeof GetLinkedWhatsAppBusinessAccountResponseContent.Type;

export const GetWhatsAppCallPermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permission: WhatsAppCallPermission,
      actions: Schema_Array(WhatsAppCallPermissionAction),
    }),
  );

export type GetWhatsAppCallPermissionResponseContent =
  typeof GetWhatsAppCallPermissionResponseContent.Type;

export const GetWhatsAppFlowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      flowName: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      flowStatus: Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      categories: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetaFlowCategory).check(isMinLength(1), isMaxLength(9)),
        ),
      ),
      validationErrors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(1048576))),
        ),
      ),
      jsonVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
        ),
      ),
      dataApiVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10)),
        ),
      ),
      endpointUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      preview: optionalKey(optionalRestJsonMember(MetaFlowPreviewInfo)),
      whatsAppBusinessAccount: optionalKey(
        optionalRestJsonMember(MetaFlowWhatsAppBusinessAccountInfo),
      ),
      application: optionalKey(optionalRestJsonMember(MetaFlowApplicationInfo)),
      healthStatus: optionalKey(optionalRestJsonMember(MetaFlowHealthStatus)),
    }),
);

export type GetWhatsAppFlowResponseContent =
  typeof GetWhatsAppFlowResponseContent.Type;

export const GetWhatsAppMessageMediaInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mediaId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_3,
      ),
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
      metadataOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      destinationS3PresignedUrl: optionalKey(
        optionalRestJsonMember(S3PresignedUrl),
      ),
      destinationS3File: optionalKey(optionalRestJsonMember(S3File)),
    }),
);

export type GetWhatsAppMessageMediaInput =
  typeof GetWhatsAppMessageMediaInput.Type;

export const PostWhatsAppMessageMediaInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      originationPhoneNumberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
      sourceS3PresignedUrl: optionalKey(optionalRestJsonMember(S3PresignedUrl)),
      sourceS3File: optionalKey(optionalRestJsonMember(S3File)),
    }),
);

export type PostWhatsAppMessageMediaInput =
  typeof PostWhatsAppMessageMediaInput.Type;

export const MetaLibraryTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateName: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    libraryTemplateName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
    ),
    templateCategory: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    templateLanguage: Schema_String.check(isMinLength(1), isMaxCodePoints(6)),
    libraryTemplateButtonInputs: optionalKey(
      optionalRestJsonMember(Schema_Array(LibraryTemplateButtonInput)),
    ),
    libraryTemplateBodyInputs: optionalKey(
      optionalRestJsonMember(LibraryTemplateBodyInputs),
    ),
  }).annotate({ identifier: "MetaLibraryTemplate" }),
);

export type MetaLibraryTemplate = typeof MetaLibraryTemplate.Type;

export const MetaLibraryTemplateDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      templateName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      templateLanguage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(6)),
        ),
      ),
      templateCategory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      templateTopic: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
        ),
      ),
      templateUseCase: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
        ),
      ),
      templateIndustry: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
          ),
        ),
      ),
      templateHeader: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      templateBody: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
      templateButtons: optionalKey(
        optionalRestJsonMember(Schema_Array(LibraryTemplateButtonList)),
      ),
      templateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      templateBodyExampleParams: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "MetaLibraryTemplateDefinition" }),
);

export type MetaLibraryTemplateDefinition =
  typeof MetaLibraryTemplateDefinition.Type;

export const WhatsAppCallHours = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    timezone: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    weeklyOperatingHours: Schema_Array(WhatsAppWeeklyOperatingHoursEntry).check(
      isMaxLength(14),
    ),
    holidaySchedule: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WhatsAppHolidayScheduleEntry).check(isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "WhatsAppCallHours" }),
);

export type WhatsAppCallHours = typeof WhatsAppCallHours.Type;

export const AssociateWhatsAppBusinessAccountInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      signupCallback: optionalKey(
        optionalRestJsonMember(WhatsAppSignupCallback),
      ),
      setupFinalization: optionalKey(
        optionalRestJsonMember(WhatsAppSetupFinalization),
      ),
    }),
  );

export type AssociateWhatsAppBusinessAccountInput =
  typeof AssociateWhatsAppBusinessAccountInput.Type;

export const WhatsAppSignupCallbackResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      associateInProgressToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(50),
          ),
        ),
      ),
      linkedAccountsWithIncompleteSetup: optionalKey(
        optionalRestJsonMember(LinkedAccountWithIncompleteSetup),
      ),
    }).annotate({ identifier: "WhatsAppSignupCallbackResult" }),
);

export type WhatsAppSignupCallbackResult =
  typeof WhatsAppSignupCallbackResult.Type;

export const CreateWhatsAppMessageTemplateFromLibraryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metaLibraryTemplate: MetaLibraryTemplate,
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern,
      ),
    }),
  );

export type CreateWhatsAppMessageTemplateFromLibraryInput =
  typeof CreateWhatsAppMessageTemplateFromLibraryInput.Type;

export const ListWhatsAppTemplateLibraryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metaLibraryTemplates: optionalKey(
        optionalRestJsonMember(Schema_Array(MetaLibraryTemplateDefinition)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
        ),
      ),
    }),
  );

export type ListWhatsAppTemplateLibraryResponseContent =
  typeof ListWhatsAppTemplateLibraryResponseContent.Type;

export const WhatsAppCallSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    callEnabled: Schema_Boolean,
    callHours: optionalKey(optionalRestJsonMember(WhatsAppCallHours)),
    callIconVisibility: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    callbackPermissionStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "WhatsAppCallSettings" }),
);

export type WhatsAppCallSettings = typeof WhatsAppCallSettings.Type;

export const AssociateWhatsAppBusinessAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      signupCallbackResult: optionalKey(
        optionalRestJsonMember(WhatsAppSignupCallbackResult),
      ),
      statusCode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      linkedWhatsAppBusinessAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(115),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type AssociateWhatsAppBusinessAccountResponseContent =
  typeof AssociateWhatsAppBusinessAccountResponseContent.Type;

export const GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      phoneNumber: optionalKey(
        optionalRestJsonMember(WhatsAppPhoneNumberDetail),
      ),
      linkedWhatsAppBusinessAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(115),
            schemaPattern,
          ),
        ),
      ),
      callSettings: optionalKey(optionalRestJsonMember(WhatsAppCallSettings)),
    }),
  );

export type GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent =
  typeof GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent.Type;

export const UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(115),
        schemaPattern_4,
      ),
      callSettings: WhatsAppCallSettings,
    }),
  );

export type UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput =
  typeof UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput.Type;
