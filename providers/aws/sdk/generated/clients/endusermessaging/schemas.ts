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
  makeFilterGroup,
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
    new globalThis.RegExp(
      "^[A-Za-z0-9][A-Za-z0-9_-]*(\\.[A-Za-z0-9_-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9_ -]*[A-Za-z0-9_-][A-Za-z0-9_ -]*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x22\\x24-\\x7E]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/+-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S(?:[\\s\\S]*\\S)?$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\s\\S]*\\S[\\s\\S]*)?$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\S{2,35})?$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      registrationTypes: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      smartMatch: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateRegistrationsFromBrandProfileInput =
  typeof CreateRegistrationsFromBrandProfileInput.Type;

export const DeleteAgreementAcceptanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      acceptanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
    }),
);

export type DeleteAgreementAcceptanceInput =
  typeof DeleteAgreementAcceptanceInput.Type;

export const DeleteBrandProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brandProfileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type DeleteBrandProfileInput = typeof DeleteBrandProfileInput.Type;

export const DeleteBrandProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      brandProfileArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    }),
  );

export type DeleteBrandProfileResponseContent =
  typeof DeleteBrandProfileResponseContent.Type;

export const DeleteBrandProfileAttributeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      attributeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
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
    Struct({
      notifyCodeConfigurationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteNotifyCodeConfigurationInput =
  typeof DeleteNotifyCodeConfigurationInput.Type;

export const GetAgreementInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    agreementVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32), schemaPattern),
      ),
    ),
  }),
);

export type GetAgreementInput = typeof GetAgreementInput.Type;

export const GetAgreementAcceptanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      acceptanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      includeAgreement: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type GetAgreementAcceptanceInput =
  typeof GetAgreementAcceptanceInput.Type;

export const GetBrandProfileInput = DeleteBrandProfileInput;

export type GetBrandProfileInput = typeof GetBrandProfileInput.Type;

export const GetBrandProfileAttributeInput = DeleteBrandProfileAttributeInput;

export type GetBrandProfileAttributeInput =
  typeof GetBrandProfileAttributeInput.Type;

export const GetJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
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
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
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

export type ListBrandProfileAttributesInput =
  typeof ListBrandProfileAttributesInput.Type;

export const ListBrandProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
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

export type ListBrandProfilesInput = typeof ListBrandProfilesInput.Type;

export const ListNotifyCodeConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListNotifyCodeConfigurationsInput =
  typeof ListNotifyCodeConfigurationsInput.Type;

export const ListRegistrationsFromBrandProfileInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListRegistrationsFromBrandProfileInput =
  typeof ListRegistrationsFromBrandProfileInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const SendNotifyCodeVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      verificationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      messageId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
    }),
  );

export type SendNotifyCodeVerificationResponseContent =
  typeof SendNotifyCodeVerificationResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(isMinLength(1)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateBrandProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brandProfileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    brandProfileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    deletionProtectionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateBrandProfileInput = typeof UpdateBrandProfileInput.Type;

export const UpdateBrandProfileAttributeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      attributeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      attributeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      attachmentBody: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      category: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
  );

export type UpdateBrandProfileAttributeInput =
  typeof UpdateBrandProfileAttributeInput.Type;

export const ValidateNotifyCodeVerificationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationIdentity: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(20),
        schemaPattern_9,
      ),
      referenceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      code: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(4),
        isMaxCodePoints(8),
        schemaPattern_11,
      ),
    }),
  );

export type ValidateNotifyCodeVerificationInput =
  typeof ValidateNotifyCodeVerificationInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const JobResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
    ),
    resourceIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_15,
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

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_16,
    ),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RegistrationAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_7,
      ),
      registrationType: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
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
      isMinLength(1),
      isMaxCodePoints(800),
      schemaPattern_17,
    ),
  ).check(
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Schema_String.check(
        makeFilterGroup([
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_18,
        ]).annotate({ format: "password" }),
      ),
    ).annotate({
      identifier: "ContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextMap = typeof ContextMap.Type;

export const AcceptanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceptanceStatus" }),
);

export type AcceptanceStatus = typeof AcceptanceStatus.Type;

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
  Struct({
    notifyTemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    voiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "NotifyParameters" }),
);

export type NotifyParameters = typeof NotifyParameters.Type;

export const WhatsAppParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    whatsAppTemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_18,
        ),
      ),
    ),
    languageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(35),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "WhatsAppParameters" }),
);

export type WhatsAppParameters = typeof WhatsAppParameters.Type;

export const AgreementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgreementStatus" }),
);

export type AgreementStatus = typeof AgreementStatus.Type;

export const JobResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobResourceType" }),
);

export type JobResourceType = typeof JobResourceType.Type;

export const UpdateNotifyParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    notifyTemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_23,
        ),
      ),
    ),
    voiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateNotifyParameters" }),
);

export type UpdateNotifyParameters = typeof UpdateNotifyParameters.Type;

export const UpdateWhatsAppParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    whatsAppTemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_24,
        ),
      ),
    ),
    languageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(35),
          schemaPattern_21,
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
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    ).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_18,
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
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ).annotate({
        identifier: "UpdateDestinationCountryParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UpdateDestinationCountryParameters =
  typeof UpdateDestinationCountryParameters.Type;

export const CreateAgreementAcceptanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
    }),
);

export type CreateAgreementAcceptanceInput =
  typeof CreateAgreementAcceptanceInput.Type;

export const CreateBrandProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brandProfileName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    deletionProtectionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateBrandProfileInput = typeof CreateBrandProfileInput.Type;

export const CreateBrandProfileFromRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      brandProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      smartMatch: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateBrandProfileFromRegistrationInput =
  typeof CreateBrandProfileFromRegistrationInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateBrandProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      brandProfileArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
      brandProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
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
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      brandProfileArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
      brandProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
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
  Struct({
    brandProfileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    brandProfileArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    brandProfileName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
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

export const CreateBrandProfileFromRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      results: Schema_Array(JobResult).check(isMinLength(1), isMaxLength(10)),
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
    Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      attributeType: BrandProfileAttributeType,
      attributeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      category: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      mediaContentType: optionalKey(optionalRestJsonMember(Schema_String)),
      mediaSizeBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      mediaDownloadUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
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
    Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      attributeType: BrandProfileAttributeType,
      attributeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      category: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      mediaContentType: optionalKey(optionalRestJsonMember(Schema_String)),
      mediaSizeBytes: optionalKey(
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
  Struct({
    attributeName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    attributeType: BrandProfileAttributeType,
    attributeValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    attachmentBody: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(5242880)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    category: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "BrandProfileAttributeInput" }),
);

export type BrandProfileAttributeInput = typeof BrandProfileAttributeInput.Type;

export const BrandProfileAttributeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      attributeType: BrandProfileAttributeType,
      mediaDownloadUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
    }).annotate({ identifier: "BrandProfileAttributeOutput" }),
);

export type BrandProfileAttributeOutput =
  typeof BrandProfileAttributeOutput.Type;

export const BrandProfileAttributeSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attributeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      attributeType: BrandProfileAttributeType,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      category: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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
  Struct({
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(JobStatus)),
    brandProfileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    operationType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type ListJobsInput = typeof ListJobsInput.Type;

export const ListAgreementAcceptancesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }),
);

export type ListAgreementAcceptancesInput =
  typeof ListAgreementAcceptancesInput.Type;

export const ListAgreementsInput = ListAgreementAcceptancesInput;

export type ListAgreementsInput = typeof ListAgreementsInput.Type;

export const ListRegistrationsFromBrandProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registrationAssociations: Schema_Array(
        RegistrationAssociationSummary,
      ).check(isMinLength(0), isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListRegistrationsFromBrandProfileResponseContent =
  typeof ListRegistrationsFromBrandProfileResponseContent.Type;

export const UpdateAgreementAcceptanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      acceptanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      acceptanceStatus: optionalKey(optionalRestJsonMember(AcceptanceStatus)),
      acceptedAgreementVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type UpdateAgreementAcceptanceInput =
  typeof UpdateAgreementAcceptanceInput.Type;

export const UpdateBrandProfileFromRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      registrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      smartMatch: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      onAttributeConflict: optionalKey(
        optionalRestJsonMember(OnAttributeConflict),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type UpdateBrandProfileFromRegistrationInput =
  typeof UpdateBrandProfileFromRegistrationInput.Type;

export const UpdateRegistrationsFromBrandProfileInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      registrationIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      smartMatch: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      onAttributeConflict: optionalKey(
        optionalRestJsonMember(OnAttributeConflict),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type UpdateRegistrationsFromBrandProfileInput =
  typeof UpdateRegistrationsFromBrandProfileInput.Type;

export const ValidateNotifyCodeVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: VerificationStatus,
    }),
  );

export type ValidateNotifyCodeVerificationResponseContent =
  typeof ValidateNotifyCodeVerificationResponseContent.Type;

export const CodeConfigurationParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      codeType: optionalKey(optionalRestJsonMember(CodeType)),
      codeLength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(4).annotate({
              expected: "a value greater than or equal to 4",
            }),
            isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
      validityPeriodMinutes: optionalKey(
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
      maxAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(5).annotate({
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
    Struct({
      codeType: optionalKey(optionalRestJsonMember(CodeType)),
      codeLength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(4).annotate({
              expected: "a value greater than or equal to 4",
            }),
            isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
      validityPeriodMinutes: optionalKey(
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
      maxAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateCodeConfigurationParameters" }),
  );

export type UpdateCodeConfigurationParameters =
  typeof UpdateCodeConfigurationParameters.Type;

export const Agreement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    agreementVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    agreementUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    agreementStatus: AgreementStatus,
    archivedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    effectiveAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Agreement" }),
);

export type Agreement = typeof Agreement.Type;

export const JobResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: JobResourceType,
    resourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "JobResource" }),
);

export type JobResource = typeof JobResource.Type;

export const TextParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineTemplateBody: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(6000),
          schemaPattern_19,
        ),
      ),
    ),
    destinationCountryParameters: optionalKey(
      optionalRestJsonMember(DestinationCountryParameters),
    ),
  }).annotate({ identifier: "TextParameters" }),
);

export type TextParameters = typeof TextParameters.Type;

export const VoiceParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineTemplateBody: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(6000),
          schemaPattern_19,
        ),
      ),
    ),
    languageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(35),
          schemaPattern_18,
        ),
      ),
    ),
    voiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_11,
        ),
      ),
    ),
    voiceMessageBodyTextType: optionalKey(
      optionalRestJsonMember(VoiceMessageBodyTextType),
    ),
  }).annotate({ identifier: "VoiceParameters" }),
);

export type VoiceParameters = typeof VoiceParameters.Type;

export const UpdateVoiceParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineTemplateBody: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6000),
          schemaPattern_20,
        ),
      ),
    ),
    languageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(35),
          schemaPattern_21,
        ),
      ),
    ),
    voiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_22,
        ),
      ),
    ),
    voiceMessageBodyTextType: optionalKey(
      optionalRestJsonMember(VoiceMessageBodyTextType),
    ),
  }).annotate({ identifier: "UpdateVoiceParameters" }),
);

export type UpdateVoiceParameters = typeof UpdateVoiceParameters.Type;

export const UpdateTextParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineTemplateBody: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6000),
          schemaPattern_20,
        ),
      ),
    ),
    destinationCountryParameters: optionalKey(
      optionalRestJsonMember(UpdateDestinationCountryParameters),
    ),
  }).annotate({ identifier: "UpdateTextParameters" }),
);

export type UpdateTextParameters = typeof UpdateTextParameters.Type;

export const ListBrandProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfiles: Schema_Array(BrandProfileInfo).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListBrandProfilesResponseContent =
  typeof ListBrandProfilesResponseContent.Type;

export const CreateBrandProfileAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      attributes: Schema_Array(BrandProfileAttributeInput).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateBrandProfileAttributesInput =
  typeof CreateBrandProfileAttributesInput.Type;

export const CreateBrandProfileAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attributes: Schema_Array(BrandProfileAttributeOutput).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type CreateBrandProfileAttributesResponseContent =
  typeof CreateBrandProfileAttributesResponseContent.Type;

export const ListBrandProfileAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      brandProfileAttributes: Schema_Array(BrandProfileAttributeSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListBrandProfileAttributesResponseContent =
  typeof ListBrandProfileAttributesResponseContent.Type;

export const GetAgreementResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreement: Agreement,
    }),
);

export type GetAgreementResponseContent =
  typeof GetAgreementResponseContent.Type;

export const ListAgreementsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreements: Schema_Array(Agreement).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListAgreementsResponseContent =
  typeof ListAgreementsResponseContent.Type;

export const AgreementAcceptance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acceptanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    acceptanceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_13,
    ),
    homeRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_14,
        ),
      ),
    ),
    acceptanceStatus: AcceptanceStatus,
    agreementName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    acceptedAgreementVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    agreement: optionalKey(optionalRestJsonMember(Agreement)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "AgreementAcceptance" }),
);

export type AgreementAcceptance = typeof AgreementAcceptance.Type;

export const GetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
    ),
    status: JobStatus,
    operationType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    brandProfileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    errorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobResource).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }),
);

export type GetJobResponseContent = typeof GetJobResponseContent.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
    ),
    status: JobStatus,
    operationType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    brandProfileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    errorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobResource).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const ChannelParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(optionalRestJsonMember(TextParameters)),
    voice: optionalKey(optionalRestJsonMember(VoiceParameters)),
    notify: optionalKey(optionalRestJsonMember(NotifyParameters)),
    whatsApp: optionalKey(optionalRestJsonMember(WhatsAppParameters)),
  }).annotate({ identifier: "ChannelParameters" }),
);

export type ChannelParameters = typeof ChannelParameters.Type;

export const UpdateChannelParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(optionalRestJsonMember(UpdateTextParameters)),
    voice: optionalKey(optionalRestJsonMember(UpdateVoiceParameters)),
    notify: optionalKey(optionalRestJsonMember(UpdateNotifyParameters)),
    whatsApp: optionalKey(optionalRestJsonMember(UpdateWhatsAppParameters)),
  }).annotate({ identifier: "UpdateChannelParameters" }),
);

export type UpdateChannelParameters = typeof UpdateChannelParameters.Type;

export const CreateAgreementAcceptanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementAcceptance: AgreementAcceptance,
    }),
  );

export type CreateAgreementAcceptanceResponseContent =
  typeof CreateAgreementAcceptanceResponseContent.Type;

export const GetAgreementAcceptanceResponseContent =
  CreateAgreementAcceptanceResponseContent;

export type GetAgreementAcceptanceResponseContent =
  typeof GetAgreementAcceptanceResponseContent.Type;

export const ListAgreementAcceptancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementAcceptances: Schema_Array(AgreementAcceptance).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListAgreementAcceptancesResponseContent =
  typeof ListAgreementAcceptancesResponseContent.Type;

export const UpdateAgreementAcceptanceResponseContent =
  CreateAgreementAcceptanceResponseContent;

export type UpdateAgreementAcceptanceResponseContent =
  typeof UpdateAgreementAcceptanceResponseContent.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: Schema_Array(JobSummary).check(isMinLength(0), isMaxLength(100)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const CreateNotifyCodeConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      notifyCodeConfigurationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      codeConfigurationParameters: optionalKey(
        optionalRestJsonMember(CodeConfigurationParameters),
      ),
      channelParameters: optionalKey(optionalRestJsonMember(ChannelParameters)),
      deletionProtectionEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
    }),
  );

export type CreateNotifyCodeConfigurationInput =
  typeof CreateNotifyCodeConfigurationInput.Type;

export const SendNotifyCodeVerificationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channel: NotifyChannel,
      destinationIdentity: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(20),
        schemaPattern_9,
      ),
      originationIdentity: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_10,
      ),
      notifyCodeConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      overrideChannelParameters: optionalKey(
        optionalRestJsonMember(ChannelParameters),
      ),
      overrideCodeConfigurationParameters: optionalKey(
        optionalRestJsonMember(CodeConfigurationParameters),
      ),
      configurationSetName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      context: optionalKey(optionalRestJsonMember(ContextMap)),
      referenceId: optionalKey(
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

export type SendNotifyCodeVerificationInput =
  typeof SendNotifyCodeVerificationInput.Type;

export const NotifyCodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    notifyCodeConfigurationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
    ),
    notifyCodeConfigurationArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    notifyCodeConfigurationName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    codeConfigurationParameters: optionalKey(
      optionalRestJsonMember(CodeConfigurationParameters),
    ),
    channelParameters: optionalKey(optionalRestJsonMember(ChannelParameters)),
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
    Struct({
      notifyCodeConfigurationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      notifyCodeConfigurationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      codeConfigurationParameters: optionalKey(
        optionalRestJsonMember(UpdateCodeConfigurationParameters),
      ),
      channelParameters: optionalKey(
        optionalRestJsonMember(UpdateChannelParameters),
      ),
      deletionProtectionEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateNotifyCodeConfigurationInput =
  typeof UpdateNotifyCodeConfigurationInput.Type;

export const CreateNotifyCodeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      notifyCodeConfigurations: Schema_Array(NotifyCodeConfiguration),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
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
