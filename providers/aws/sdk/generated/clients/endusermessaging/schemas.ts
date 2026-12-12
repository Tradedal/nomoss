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
  makeFilterGroup as Schema_makeFilterGroup,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9_ -]*[A-Za-z0-9_-][A-Za-z0-9_ -]*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x22\\x24-\\x7E]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/+-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S(?:[\\s\\S]*\\S)?$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([\\s\\S]*\\S[\\s\\S]*)?$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\S{2,35})?$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateRegistrationsFromBrandProfileInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      registrationTypes: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      smartMatch: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateRegistrationsFromBrandProfileInput =
  typeof CreateRegistrationsFromBrandProfileInput.Type;

export const DeleteBrandProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brandProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type DeleteBrandProfileInput = typeof DeleteBrandProfileInput.Type;

export const DeleteBrandProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      brandProfileArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteBrandProfileResponseContent =
  typeof DeleteBrandProfileResponseContent.Type;

export const DeleteBrandProfileAttributeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      attributeName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteBrandProfileAttributeInput =
  typeof DeleteBrandProfileAttributeInput.Type;

export const DeleteBrandProfileAttributeResponseContent =
  DeleteBrandProfileAttributeInput;

export type DeleteBrandProfileAttributeResponseContent =
  typeof DeleteBrandProfileAttributeResponseContent.Type;

export const DeleteNotifyCodeConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notifyCodeConfigurationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
  );

export type DeleteNotifyCodeConfigurationInput =
  typeof DeleteNotifyCodeConfigurationInput.Type;

export const GetBrandProfileInput = DeleteBrandProfileInput;

export type GetBrandProfileInput = typeof GetBrandProfileInput.Type;

export const GetBrandProfileAttributeInput = DeleteBrandProfileAttributeInput;

export type GetBrandProfileAttributeInput =
  typeof GetBrandProfileAttributeInput.Type;

export const GetJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type GetJobInput = typeof GetJobInput.Type;

export const GetNotifyCodeConfigurationInput =
  DeleteNotifyCodeConfigurationInput;

export type GetNotifyCodeConfigurationInput =
  typeof GetNotifyCodeConfigurationInput.Type;

export const ListBrandProfileAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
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

export type ListBrandProfileAttributesInput =
  typeof ListBrandProfileAttributesInput.Type;

export const ListBrandProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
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

export type ListBrandProfilesInput = typeof ListBrandProfilesInput.Type;

export const ListNotifyCodeConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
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
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListNotifyCodeConfigurationsInput =
  typeof ListNotifyCodeConfigurationsInput.Type;

export const ListRegistrationsFromBrandProfileInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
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
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListRegistrationsFromBrandProfileInput =
  typeof ListRegistrationsFromBrandProfileInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const SendNotifyCodeVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      verificationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      messageId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
  );

export type SendNotifyCodeVerificationResponseContent =
  typeof SendNotifyCodeVerificationResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateBrandProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brandProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    brandProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    deletionProtectionEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateBrandProfileInput = typeof UpdateBrandProfileInput.Type;

export const UpdateBrandProfileAttributeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      attributeName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      attributeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      attachmentBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      category: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type UpdateBrandProfileAttributeInput =
  typeof UpdateBrandProfileAttributeInput.Type;

export const ValidateNotifyCodeVerificationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationIdentity: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_8,
      ),
      referenceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      code: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(8),
        schemaPattern_10,
      ),
    }),
  );

export type ValidateNotifyCodeVerificationInput =
  typeof ValidateNotifyCodeVerificationInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const JobResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    resourceIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "JobResult" }),
);

export type JobResult = typeof JobResult.Type;

export const BrandProfileAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrandProfileAttributeType" }),
);

export type BrandProfileAttributeType = typeof BrandProfileAttributeType.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const RegistrationAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      registrationType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      smartMatchUsed: Schema_Boolean,
    }).annotate({ identifier: "RegistrationAssociationSummary" }),
);

export type RegistrationAssociationSummary =
  typeof RegistrationAssociationSummary.Type;

export const NotifyChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotifyChannel" }),
);

export type NotifyChannel = typeof NotifyChannel.Type;

export const ContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(800),
      schemaPattern_13,
    ),
  ).check(
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_makeFilterGroup([
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_14,
        ]).annotate({ format: "password" }),
      ),
    ).annotate({
      identifier: "ContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextMap = typeof ContextMap.Type;

export const OnAttributeConflict = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OnAttributeConflict" }),
);

export type OnAttributeConflict = typeof OnAttributeConflict.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const CodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeType" }),
);

export type CodeType = typeof CodeType.Type;

export const NotifyParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notifyTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    voiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "NotifyParameters" }),
);

export type NotifyParameters = typeof NotifyParameters.Type;

export const WhatsAppParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    whatsAppTemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    languageCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "WhatsAppParameters" }),
);

export type WhatsAppParameters = typeof WhatsAppParameters.Type;

export const JobResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobResourceType" }),
);

export type JobResourceType = typeof JobResourceType.Type;

export const UpdateNotifyParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notifyTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_19,
        ),
      ),
    ),
    voiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateNotifyParameters" }),
);

export type UpdateNotifyParameters = typeof UpdateNotifyParameters.Type;

export const UpdateWhatsAppParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    whatsAppTemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_20,
        ),
      ),
    ),
    languageCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(35),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateWhatsAppParameters" }),
);

export type UpdateWhatsAppParameters = typeof UpdateWhatsAppParameters.Type;

export const DestinationCountryParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_14,
      ),
    ).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "DestinationCountryParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DestinationCountryParameters =
  typeof DestinationCountryParameters.Type;

export const VoiceMessageBodyTextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceMessageBodyTextType" }),
);

export type VoiceMessageBodyTextType = typeof VoiceMessageBodyTextType.Type;

export const UpdateDestinationCountryParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_14,
      ),
    ).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "UpdateDestinationCountryParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UpdateDestinationCountryParameters =
  typeof UpdateDestinationCountryParameters.Type;

export const CreateBrandProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brandProfileName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    deletionProtectionEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateBrandProfileInput = typeof CreateBrandProfileInput.Type;

export const CreateBrandProfileFromRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      brandProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      smartMatch: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateBrandProfileFromRegistrationInput =
  typeof CreateBrandProfileFromRegistrationInput.Type;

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

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateBrandProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      brandProfileArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      brandProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      status: Status,
      deletionProtectionEnabled: Schema_Boolean,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      attributesCreated: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type CreateBrandProfileResponseContent =
  typeof CreateBrandProfileResponseContent.Type;

export const GetBrandProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      brandProfileArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      brandProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      status: Status,
      deletionProtectionEnabled: Schema_Boolean,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type GetBrandProfileResponseContent =
  typeof GetBrandProfileResponseContent.Type;

export const UpdateBrandProfileResponseContent = GetBrandProfileResponseContent;

export type UpdateBrandProfileResponseContent =
  typeof UpdateBrandProfileResponseContent.Type;

export const BrandProfileInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brandProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    brandProfileArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    brandProfileName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    status: Status,
    deletionProtectionEnabled: Schema_Boolean,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "BrandProfileInfo" }),
);

export type BrandProfileInfo = typeof BrandProfileInfo.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateBrandProfileFromRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Array(JobResult).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type CreateBrandProfileFromRegistrationResponseContent =
  typeof CreateBrandProfileFromRegistrationResponseContent.Type;

export const CreateRegistrationsFromBrandProfileResponseContent =
  CreateBrandProfileFromRegistrationResponseContent;

export type CreateRegistrationsFromBrandProfileResponseContent =
  typeof CreateRegistrationsFromBrandProfileResponseContent.Type;

export const UpdateBrandProfileFromRegistrationResponseContent =
  CreateBrandProfileFromRegistrationResponseContent;

export type UpdateBrandProfileFromRegistrationResponseContent =
  typeof UpdateBrandProfileFromRegistrationResponseContent.Type;

export const UpdateRegistrationsFromBrandProfileResponseContent =
  CreateBrandProfileFromRegistrationResponseContent;

export type UpdateRegistrationsFromBrandProfileResponseContent =
  typeof UpdateRegistrationsFromBrandProfileResponseContent.Type;

export const GetBrandProfileAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      attributeType: BrandProfileAttributeType,
      attributeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      category: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      mediaContentType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mediaSizeBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      mediaDownloadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetBrandProfileAttributeResponseContent =
  typeof GetBrandProfileAttributeResponseContent.Type;

export const UpdateBrandProfileAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      attributeType: BrandProfileAttributeType,
      attributeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      category: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      mediaContentType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mediaSizeBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateBrandProfileAttributeResponseContent =
  typeof UpdateBrandProfileAttributeResponseContent.Type;

export const BrandProfileAttributeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    attributeType: BrandProfileAttributeType,
    attributeValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    attachmentBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5242880),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    category: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "BrandProfileAttributeInput" }),
);

export type BrandProfileAttributeInput = typeof BrandProfileAttributeInput.Type;

export const BrandProfileAttributeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      attributeType: BrandProfileAttributeType,
      mediaDownloadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }).annotate({ identifier: "BrandProfileAttributeOutput" }),
);

export type BrandProfileAttributeOutput =
  typeof BrandProfileAttributeOutput.Type;

export const BrandProfileAttributeSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      attributeType: BrandProfileAttributeType,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      category: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "BrandProfileAttributeSummary" }),
);

export type BrandProfileAttributeSummary =
  typeof BrandProfileAttributeSummary.Type;

export const ListJobsInput = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_7,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    brandProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    operationType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type ListJobsInput = typeof ListJobsInput.Type;

export const ListRegistrationsFromBrandProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registrationAssociations: Schema_Array(
        RegistrationAssociationSummary,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListRegistrationsFromBrandProfileResponseContent =
  typeof ListRegistrationsFromBrandProfileResponseContent.Type;

export const UpdateBrandProfileFromRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      registrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      smartMatch: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      onAttributeConflict: Schema_optionalKey(
        optionalRestJsonMember(OnAttributeConflict),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateBrandProfileFromRegistrationInput =
  typeof UpdateBrandProfileFromRegistrationInput.Type;

export const UpdateRegistrationsFromBrandProfileInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      registrationIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      smartMatch: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      onAttributeConflict: Schema_optionalKey(
        optionalRestJsonMember(OnAttributeConflict),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateRegistrationsFromBrandProfileInput =
  typeof UpdateRegistrationsFromBrandProfileInput.Type;

export const ValidateNotifyCodeVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: VerificationStatus,
    }),
  );

export type ValidateNotifyCodeVerificationResponseContent =
  typeof ValidateNotifyCodeVerificationResponseContent.Type;

export const CodeConfigurationParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeType: Schema_optionalKey(optionalRestJsonMember(CodeType)),
      codeLength: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(4).annotate({
              expected: "a value greater than or equal to 4",
            }),
            Schema_isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
      validityPeriodMinutes: Schema_optionalKey(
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
      maxAttempts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CodeConfigurationParameters" }),
);

export type CodeConfigurationParameters =
  typeof CodeConfigurationParameters.Type;

export const UpdateCodeConfigurationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeType: Schema_optionalKey(optionalRestJsonMember(CodeType)),
      codeLength: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(4).annotate({
              expected: "a value greater than or equal to 4",
            }),
            Schema_isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
      validityPeriodMinutes: Schema_optionalKey(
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
      maxAttempts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateCodeConfigurationParameters" }),
  );

export type UpdateCodeConfigurationParameters =
  typeof UpdateCodeConfigurationParameters.Type;

export const JobResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: JobResourceType,
    resourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "JobResource" }),
);

export type JobResource = typeof JobResource.Type;

export const TextParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineTemplateBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6000),
          schemaPattern_15,
        ),
      ),
    ),
    destinationCountryParameters: Schema_optionalKey(
      optionalRestJsonMember(DestinationCountryParameters),
    ),
  }).annotate({ identifier: "TextParameters" }),
);

export type TextParameters = typeof TextParameters.Type;

export const VoiceParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineTemplateBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6000),
          schemaPattern_15,
        ),
      ),
    ),
    languageCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
          schemaPattern_14,
        ),
      ),
    ),
    voiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    voiceMessageBodyTextType: Schema_optionalKey(
      optionalRestJsonMember(VoiceMessageBodyTextType),
    ),
  }).annotate({ identifier: "VoiceParameters" }),
);

export type VoiceParameters = typeof VoiceParameters.Type;

export const UpdateVoiceParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineTemplateBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(6000),
          schemaPattern_16,
        ),
      ),
    ),
    languageCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(35),
          schemaPattern_17,
        ),
      ),
    ),
    voiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
    voiceMessageBodyTextType: Schema_optionalKey(
      optionalRestJsonMember(VoiceMessageBodyTextType),
    ),
  }).annotate({ identifier: "UpdateVoiceParameters" }),
);

export type UpdateVoiceParameters = typeof UpdateVoiceParameters.Type;

export const UpdateTextParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineTemplateBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(6000),
          schemaPattern_16,
        ),
      ),
    ),
    destinationCountryParameters: Schema_optionalKey(
      optionalRestJsonMember(UpdateDestinationCountryParameters),
    ),
  }).annotate({ identifier: "UpdateTextParameters" }),
);

export type UpdateTextParameters = typeof UpdateTextParameters.Type;

export const ListBrandProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfiles: Schema_Array(BrandProfileInfo).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListBrandProfilesResponseContent =
  typeof ListBrandProfilesResponseContent.Type;

export const CreateBrandProfileAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      attributes: Schema_Array(BrandProfileAttributeInput).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateBrandProfileAttributesInput =
  typeof CreateBrandProfileAttributesInput.Type;

export const CreateBrandProfileAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributes: Schema_Array(BrandProfileAttributeOutput).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type CreateBrandProfileAttributesResponseContent =
  typeof CreateBrandProfileAttributesResponseContent.Type;

export const ListBrandProfileAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brandProfileAttributes: Schema_Array(BrandProfileAttributeSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListBrandProfileAttributesResponseContent =
  typeof ListBrandProfileAttributesResponseContent.Type;

export const GetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    status: JobStatus,
    operationType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    brandProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobResource).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type GetJobResponseContent = typeof GetJobResponseContent.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    status: JobStatus,
    operationType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    brandProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobResource).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const ChannelParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(TextParameters)),
    voice: Schema_optionalKey(optionalRestJsonMember(VoiceParameters)),
    notify: Schema_optionalKey(optionalRestJsonMember(NotifyParameters)),
    whatsApp: Schema_optionalKey(optionalRestJsonMember(WhatsAppParameters)),
  }).annotate({ identifier: "ChannelParameters" }),
);

export type ChannelParameters = typeof ChannelParameters.Type;

export const UpdateChannelParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(UpdateTextParameters)),
    voice: Schema_optionalKey(optionalRestJsonMember(UpdateVoiceParameters)),
    notify: Schema_optionalKey(optionalRestJsonMember(UpdateNotifyParameters)),
    whatsApp: Schema_optionalKey(
      optionalRestJsonMember(UpdateWhatsAppParameters),
    ),
  }).annotate({ identifier: "UpdateChannelParameters" }),
);

export type UpdateChannelParameters = typeof UpdateChannelParameters.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_Array(JobSummary).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const CreateNotifyCodeConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notifyCodeConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      codeConfigurationParameters: Schema_optionalKey(
        optionalRestJsonMember(CodeConfigurationParameters),
      ),
      channelParameters: Schema_optionalKey(
        optionalRestJsonMember(ChannelParameters),
      ),
      deletionProtectionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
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

export type CreateNotifyCodeConfigurationInput =
  typeof CreateNotifyCodeConfigurationInput.Type;

export const SendNotifyCodeVerificationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channel: NotifyChannel,
      destinationIdentity: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_8,
      ),
      originationIdentity: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_9,
      ),
      notifyCodeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      overrideChannelParameters: Schema_optionalKey(
        optionalRestJsonMember(ChannelParameters),
      ),
      overrideCodeConfigurationParameters: Schema_optionalKey(
        optionalRestJsonMember(CodeConfigurationParameters),
      ),
      configurationSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      context: Schema_optionalKey(optionalRestJsonMember(ContextMap)),
      referenceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type SendNotifyCodeVerificationInput =
  typeof SendNotifyCodeVerificationInput.Type;

export const NotifyCodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notifyCodeConfigurationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    notifyCodeConfigurationArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    notifyCodeConfigurationName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    codeConfigurationParameters: Schema_optionalKey(
      optionalRestJsonMember(CodeConfigurationParameters),
    ),
    channelParameters: Schema_optionalKey(
      optionalRestJsonMember(ChannelParameters),
    ),
    deletionProtectionEnabled: Schema_Boolean,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "NotifyCodeConfiguration" }),
);

export type NotifyCodeConfiguration = typeof NotifyCodeConfiguration.Type;

export const UpdateNotifyCodeConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notifyCodeConfigurationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      notifyCodeConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      codeConfigurationParameters: Schema_optionalKey(
        optionalRestJsonMember(UpdateCodeConfigurationParameters),
      ),
      channelParameters: Schema_optionalKey(
        optionalRestJsonMember(UpdateChannelParameters),
      ),
      deletionProtectionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateNotifyCodeConfigurationInput =
  typeof UpdateNotifyCodeConfigurationInput.Type;

export const CreateNotifyCodeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notifyCodeConfiguration: NotifyCodeConfiguration,
    }),
  );

export type CreateNotifyCodeConfigurationResponseContent =
  typeof CreateNotifyCodeConfigurationResponseContent.Type;

export const GetNotifyCodeConfigurationResponseContent =
  CreateNotifyCodeConfigurationResponseContent;

export type GetNotifyCodeConfigurationResponseContent =
  typeof GetNotifyCodeConfigurationResponseContent.Type;

export const ListNotifyCodeConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notifyCodeConfigurations: Schema_Array(NotifyCodeConfiguration),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListNotifyCodeConfigurationsResponseContent =
  typeof ListNotifyCodeConfigurationsResponseContent.Type;

export const UpdateNotifyCodeConfigurationResponseContent =
  CreateNotifyCodeConfigurationResponseContent;

export type UpdateNotifyCodeConfigurationResponseContent =
  typeof UpdateNotifyCodeConfigurationResponseContent.Type;
