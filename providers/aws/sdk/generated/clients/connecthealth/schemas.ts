// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(hai-|dom-)[a-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sub-[a-zA-Z0-9]{21}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:health-agent:[a-z0-9-]+:[0-9]{12}:domain\\/(hai-|dom-)[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:health-agent:[a-z0-9-]+:[0-9]{12}:domain\\/(hai-|dom-)[a-z0-9]+\\/subscription\\/sub-[a-zA-Z0-9]{21}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:health-agent:[-a-z0-9]+:[0-9]{12}:domain\\/[-a-zA-Z0-9-]+\\/patient-insights-job\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[\\s\\S]*\\S[\\s\\S]*", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 .,-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/[a-zA-Z0-9\\-._~:/?#\\[\\]@!$&'()*+,;=%]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{N}\\s\\*_\\-#\\[\\]\\(\\)\\.,:;!?'\"`<>~/|+=&%@\\\\{}^]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("(s3:\\/\\/|http(s*):\\/\\/).+", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

export const ActivateSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(25),
      schemaPattern,
    ),
    subscriptionId: Schema_String.check(
      Schema_isMinCodePoints(25),
      Schema_isMaxCodePoints(25),
      schemaPattern_2,
    ),
  }),
);

export type ActivateSubscriptionInput = typeof ActivateSubscriptionInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(25),
      schemaPattern,
    ),
  }),
);

export type CreateSubscriptionInput = typeof CreateSubscriptionInput.Type;

export const DeactivateSubscriptionInput = ActivateSubscriptionInput;

export type DeactivateSubscriptionInput =
  typeof DeactivateSubscriptionInput.Type;

export const DeleteDomainInput = CreateSubscriptionInput;

export type DeleteDomainInput = typeof DeleteDomainInput.Type;

export const GetDomainInput = CreateSubscriptionInput;

export type GetDomainInput = typeof GetDomainInput.Type;

export const GetMedicalScribeListeningSessionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_6,
      ),
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      subscriptionId: Schema_String.check(
        Schema_isMinCodePoints(25),
        Schema_isMaxCodePoints(25),
        schemaPattern_2,
      ),
    }),
  );

export type GetMedicalScribeListeningSessionInput =
  typeof GetMedicalScribeListeningSessionInput.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const GetPatientInsightsJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
    }),
);

export type GetPatientInsightsJobRequest =
  typeof GetPatientInsightsJobRequest.Type;

export const GetSubscriptionInput = ActivateSubscriptionInput;

export type GetSubscriptionInput = typeof GetSubscriptionInput.Type;

export const ListSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(25),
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

export type ListSubscriptionsInput = typeof ListSubscriptionsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const StartPatientInsightsJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern_7,
      ),
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartPatientInsightsJobResponseContent =
  typeof StartPatientInsightsJobResponseContent.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InternalServerException" }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateWebAppConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ehrRole: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    idcInstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    idcRegion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "CreateWebAppConfiguration" }),
);

export type CreateWebAppConfiguration = typeof CreateWebAppConfiguration.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const WebAppConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ehrRole: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    idcApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    idcRegion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "WebAppConfiguration" }),
);

export type WebAppConfiguration = typeof WebAppConfiguration.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const InsightsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_10),
  }).annotate({ identifier: "InsightsOutput" }),
);

export type InsightsOutput = typeof InsightsOutput.Type;

export const PatientInsightsEncounterContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      encounterReason: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_12,
      ),
    }).annotate({ identifier: "PatientInsightsEncounterContext" }),
);

export type PatientInsightsEncounterContext =
  typeof PatientInsightsEncounterContext.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3OutputPath: Schema_String.check(
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const MedicalScribeLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeLanguageCode" }),
);

export type MedicalScribeLanguageCode = typeof MedicalScribeLanguageCode.Type;

export const MedicalScribeMediaEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeMediaEncoding" }),
);

export type MedicalScribeMediaEncoding = typeof MedicalScribeMediaEncoding.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const MedicalScribeStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeStreamStatus" }),
);

export type MedicalScribeStreamStatus = typeof MedicalScribeStreamStatus.Type;

export const Pronouns = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Pronouns", format: "password" }),
);

export type Pronouns = typeof Pronouns.Type;

export const InsightsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightsType" }),
);

export type InsightsType = typeof InsightsType.Type;

export const ProviderRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderRole" }),
);

export type ProviderRole = typeof ProviderRole.Type;

export const Specialty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Specialty" }),
);

export type Specialty = typeof Specialty.Type;

export const FHIRServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fhirEndpoint: Schema_String.check(schemaPattern_13),
    oauthToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
      ),
    ),
  }).annotate({ identifier: "FHIRServer" }),
);

export type FHIRServer = typeof FHIRServer.Type;

export const S3Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_10),
  }).annotate({ identifier: "S3Source" }),
);

export type S3Source = typeof S3Source.Type;

export const MedicalScribeAudioEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audioChunk: Schema_String,
  }).annotate({ identifier: "MedicalScribeAudioEvent" }),
);

export type MedicalScribeAudioEvent = typeof MedicalScribeAudioEvent.Type;

export const MedicalScribeBinaryAudioEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      audioChunk: Schema_String,
    }).annotate({ identifier: "MedicalScribeBinaryAudioEvent" }),
);

export type MedicalScribeBinaryAudioEvent =
  typeof MedicalScribeBinaryAudioEvent.Type;

export const MedicalScribeTranscriptSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      segmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      audioBeginOffset: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      audioEndOffset: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      isPartial: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      channelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MedicalScribeTranscriptSegment" }),
);

export type MedicalScribeTranscriptSegment =
  typeof MedicalScribeTranscriptSegment.Type;

export const MedicalScribeParticipantRole = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MedicalScribeParticipantRole" }),
);

export type MedicalScribeParticipantRole =
  typeof MedicalScribeParticipantRole.Type;

export const MedicalScribeSessionControlEventType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MedicalScribeSessionControlEventType",
    }),
  );

export type MedicalScribeSessionControlEventType =
  typeof MedicalScribeSessionControlEventType.Type;

export const EncounterContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unstructuredContext: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_14),
      ),
    ),
  }).annotate({ identifier: "EncounterContext" }),
);

export type EncounterContext = typeof EncounterContext.Type;

export const PostStreamArtifactGenerationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PostStreamArtifactGenerationStatus",
    }),
  );

export type PostStreamArtifactGenerationStatus =
  typeof PostStreamArtifactGenerationStatus.Type;

export const ManagedNoteTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagedNoteTemplate" }),
);

export type ManagedNoteTemplate = typeof ManagedNoteTemplate.Type;

export const CustomTemplateBase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomTemplateBase" }),
);

export type CustomTemplateBase = typeof CustomTemplateBase.Type;

export const TemplateSectionInstruction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sectionHeader: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_17,
    ),
    sectionInstruction: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_14,
    ),
  }).annotate({ identifier: "TemplateSectionInstruction" }),
);

export type TemplateSectionInstruction = typeof TemplateSectionInstruction.Type;

export const CreateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    webAppSetupConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CreateWebAppConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDomainInput = typeof CreateDomainInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeleteDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      arn: Schema_String.check(schemaPattern_4),
      status: DomainStatus,
    }),
);

export type DeleteDomainResponseContent =
  typeof DeleteDomainResponseContent.Type;

export const ListDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(DomainStatus)),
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

export type ListDomainsInput = typeof ListDomainsInput.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(25),
      schemaPattern,
    ),
    arn: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    status: DomainStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const CreateSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      subscriptionId: Schema_String.check(
        Schema_isMinCodePoints(25),
        Schema_isMaxCodePoints(25),
        schemaPattern_2,
      ),
      arn: Schema_String.check(schemaPattern_5),
      status: SubscriptionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      activatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      deactivatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateSubscriptionResponseContent =
  typeof CreateSubscriptionResponseContent.Type;

export const SubscriptionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(25),
      schemaPattern,
    ),
    subscriptionId: Schema_String.check(
      Schema_isMinCodePoints(25),
      Schema_isMaxCodePoints(25),
      schemaPattern_2,
    ),
    arn: Schema_String.check(schemaPattern_5),
    status: SubscriptionStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    activatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deactivatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SubscriptionDescription" }),
);

export type SubscriptionDescription = typeof SubscriptionDescription.Type;

export const EncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionType: EncryptionType,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "EncryptionContext" }),
);

export type EncryptionContext = typeof EncryptionContext.Type;

export const PatientInsightsPatientContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      patientId: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_8,
      ),
      dateOfBirth: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_11,
          ),
        ),
      ),
      pronouns: Schema_optionalKey(optionalRestJsonMember(Pronouns)),
    }).annotate({ identifier: "PatientInsightsPatientContext" }),
);

export type PatientInsightsPatientContext =
  typeof PatientInsightsPatientContext.Type;

export const InsightsContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    insightsType: InsightsType,
  }).annotate({ identifier: "InsightsContext" }),
);

export type InsightsContext = typeof InsightsContext.Type;

export const UserContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: ProviderRole,
    userId: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_8,
    ),
    specialty: Schema_optionalKey(optionalRestJsonMember(Specialty)),
  }).annotate({ identifier: "UserContext" }),
);

export type UserContext = typeof UserContext.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fhirServer: Schema_optionalKey(optionalRestJsonMember(FHIRServer)),
    s3Sources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(S3Source).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const MedicalScribeTranscriptEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      transcriptSegment: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeTranscriptSegment),
      ),
    }).annotate({ identifier: "MedicalScribeTranscriptEvent" }),
);

export type MedicalScribeTranscriptEvent =
  typeof MedicalScribeTranscriptEvent.Type;

export const MedicalScribeChannelDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelId: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      participantRole: MedicalScribeParticipantRole,
    }).annotate({ identifier: "MedicalScribeChannelDefinition" }),
);

export type MedicalScribeChannelDefinition =
  typeof MedicalScribeChannelDefinition.Type;

export const MedicalScribeSessionControlEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeSessionControlEventType),
      ),
    }).annotate({ identifier: "MedicalScribeSessionControlEvent" }),
  );

export type MedicalScribeSessionControlEvent =
  typeof MedicalScribeSessionControlEvent.Type;

export const ArtifactDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outputLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_15),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(PostStreamArtifactGenerationStatus),
    ),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "ArtifactDetails" }),
);

export type ArtifactDetails = typeof ArtifactDetails.Type;

export const ManagedTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateType: Schema_optionalKey(
      optionalRestJsonMember(ManagedNoteTemplate),
    ),
  }).annotate({ identifier: "ManagedTemplateResponse" }),
);

export type ManagedTemplateResponse = typeof ManagedTemplateResponse.Type;

export const ManagedTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateType: ManagedNoteTemplate,
  }).annotate({ identifier: "ManagedTemplate" }),
);

export type ManagedTemplate = typeof ManagedTemplate.Type;

export const CustomTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateType: Schema_optionalKey(
      optionalRestJsonMember(CustomTemplateBase),
    ),
  }).annotate({ identifier: "CustomTemplateResponse" }),
);

export type CustomTemplateResponse = typeof CustomTemplateResponse.Type;

export const CustomTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateType: CustomTemplateBase,
    templateInstructions: Schema_Array(TemplateSectionInstruction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "CustomTemplate" }),
);

export type CustomTemplate = typeof CustomTemplate.Type;

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domains: Schema_Array(DomainSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDomainsResponseContent = typeof ListDomainsResponseContent.Type;

export const ActivateSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscription: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDescription),
      ),
    }),
  );

export type ActivateSubscriptionResponseContent =
  typeof ActivateSubscriptionResponseContent.Type;

export const DeactivateSubscriptionResponseContent =
  ActivateSubscriptionResponseContent;

export type DeactivateSubscriptionResponseContent =
  typeof DeactivateSubscriptionResponseContent.Type;

export const GetSubscriptionResponseContent =
  ActivateSubscriptionResponseContent;

export type GetSubscriptionResponseContent =
  typeof GetSubscriptionResponseContent.Type;

export const ListSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptions: Schema_Array(SubscriptionDescription),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSubscriptionsResponseContent =
  typeof ListSubscriptionsResponseContent.Type;

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      arn: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      encryptionContext: Schema_optionalKey(
        optionalRestJsonMember(EncryptionContext),
      ),
      status: DomainStatus,
      webAppUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      webAppConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WebAppConfiguration),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateDomainResponseContent =
  typeof CreateDomainResponseContent.Type;

export const GetDomainResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(25),
      schemaPattern,
    ),
    arn: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    encryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContext),
    ),
    status: DomainStatus,
    webAppUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    webAppConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WebAppConfiguration),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetDomainResponseContent = typeof GetDomainResponseContent.Type;

export const GetPatientInsightsJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
      jobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern_7,
      ),
      jobStatus: JobStatus,
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      insightsOutput: Schema_optionalKey(
        optionalRestJsonMember(InsightsOutput),
      ),
      statusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      patientContext: PatientInsightsPatientContext,
      insightsContext: InsightsContext,
      encounterContext: PatientInsightsEncounterContext,
      userContext: UserContext,
      inputDataConfig: InputDataConfig,
      outputDataConfig: OutputDataConfig,
    }),
  );

export type GetPatientInsightsJobResponseContent =
  typeof GetPatientInsightsJobResponseContent.Type;

export const StartPatientInsightsJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      patientContext: PatientInsightsPatientContext,
      insightsContext: InsightsContext,
      encounterContext: PatientInsightsEncounterContext,
      userContext: UserContext,
      inputDataConfig: InputDataConfig,
      outputDataConfig: OutputDataConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }),
);

export type StartPatientInsightsJobRequest =
  typeof StartPatientInsightsJobRequest.Type;

export const MedicalScribeOutputStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        transcriptEvent: MedicalScribeTranscriptEvent,
      }).annotate({ title: "transcriptEvent" }),
      Schema_Struct({
        internalFailureException: InternalServerException,
      }).annotate({ title: "internalFailureException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MedicalScribeOutputStream" }),
);

export type MedicalScribeOutputStream = typeof MedicalScribeOutputStream.Type;

export const ClinicalNoteGenerationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      noteResult: Schema_optionalKey(optionalRestJsonMember(ArtifactDetails)),
      transcriptResult: Schema_optionalKey(
        optionalRestJsonMember(ArtifactDetails),
      ),
      afterVisitSummaryResult: Schema_optionalKey(
        optionalRestJsonMember(ArtifactDetails),
      ),
    }).annotate({ identifier: "ClinicalNoteGenerationResult" }),
);

export type ClinicalNoteGenerationResult =
  typeof ClinicalNoteGenerationResult.Type;

export const NoteTemplateSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          managedTemplate: ManagedTemplateResponse,
        }).annotate({ title: "managedTemplate" }),
        Schema_Struct({
          customTemplate: CustomTemplateResponse,
        }).annotate({ title: "customTemplate" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "NoteTemplateSettingsResponse" }),
);

export type NoteTemplateSettingsResponse =
  typeof NoteTemplateSettingsResponse.Type;

export const NoteTemplateSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        managedTemplate: ManagedTemplate,
      }).annotate({ title: "managedTemplate" }),
      Schema_Struct({
        customTemplate: CustomTemplate,
      }).annotate({ title: "customTemplate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NoteTemplateSettings" }),
);

export type NoteTemplateSettings = typeof NoteTemplateSettings.Type;

export const StartMedicalScribeListeningSessionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_6,
          ),
        ),
      ),
      domainId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(25),
            schemaPattern,
          ),
        ),
      ),
      subscriptionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(25),
            Schema_isMaxCodePoints(25),
            schemaPattern_2,
          ),
        ),
      ),
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      languageCode: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeLanguageCode),
      ),
      mediaSampleRateHertz: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            Schema_isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      mediaEncoding: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeMediaEncoding),
      ),
      responseStream: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeOutputStream),
      ),
    }),
  );

export type StartMedicalScribeListeningSessionOutput =
  typeof StartMedicalScribeListeningSessionOutput.Type;

export const MedicalScribePostStreamActionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clinicalNoteGenerationResult: Schema_optionalKey(
        optionalRestJsonMember(ClinicalNoteGenerationResult),
      ),
    }).annotate({ identifier: "MedicalScribePostStreamActionsResult" }),
  );

export type MedicalScribePostStreamActionsResult =
  typeof MedicalScribePostStreamActionsResult.Type;

export const ClinicalNoteGenerationSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      noteTemplateSettings: Schema_optionalKey(
        optionalRestJsonMember(NoteTemplateSettingsResponse),
      ),
    }).annotate({ identifier: "ClinicalNoteGenerationSettingsResponse" }),
  );

export type ClinicalNoteGenerationSettingsResponse =
  typeof ClinicalNoteGenerationSettingsResponse.Type;

export const ClinicalNoteGenerationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      noteTemplateSettings: NoteTemplateSettings,
    }).annotate({ identifier: "ClinicalNoteGenerationSettings" }),
);

export type ClinicalNoteGenerationSettings =
  typeof ClinicalNoteGenerationSettings.Type;

export const MedicalScribePostStreamActionSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputS3Uri: Schema_String.check(
        Schema_isMaxCodePoints(1024),
        schemaPattern_10,
      ),
      clinicalNoteGenerationSettings: ClinicalNoteGenerationSettingsResponse,
    }).annotate({
      identifier: "MedicalScribePostStreamActionSettingsResponse",
    }),
  );

export type MedicalScribePostStreamActionSettingsResponse =
  typeof MedicalScribePostStreamActionSettingsResponse.Type;

export const MedicalScribePostStreamActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputS3Uri: Schema_String.check(
        Schema_isMaxCodePoints(1024),
        schemaPattern_10,
      ),
      clinicalNoteGenerationSettings: ClinicalNoteGenerationSettings,
    }).annotate({ identifier: "MedicalScribePostStreamActionSettings" }),
  );

export type MedicalScribePostStreamActionSettings =
  typeof MedicalScribePostStreamActionSettings.Type;

export const MedicalScribeListeningSessionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_6,
          ),
        ),
      ),
      domainId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(25),
            schemaPattern,
          ),
        ),
      ),
      subscriptionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(25),
            Schema_isMaxCodePoints(25),
            schemaPattern_2,
          ),
        ),
      ),
      languageCode: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeLanguageCode),
      ),
      mediaSampleRateHertz: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            Schema_isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      mediaEncoding: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeMediaEncoding),
      ),
      channelDefinitions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MedicalScribeChannelDefinition).check(
            Schema_isMinLength(2),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      postStreamActionSettings: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribePostStreamActionSettingsResponse),
      ),
      postStreamActionResult: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribePostStreamActionsResult),
      ),
      encounterContextProvided: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      streamStatus: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeStreamStatus),
      ),
      streamCreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      streamEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "MedicalScribeListeningSessionDetails" }),
  );

export type MedicalScribeListeningSessionDetails =
  typeof MedicalScribeListeningSessionDetails.Type;

export const MedicalScribeConfigurationEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      postStreamActionSettings: MedicalScribePostStreamActionSettings,
      channelDefinitions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MedicalScribeChannelDefinition).check(
            Schema_isMinLength(2),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      encounterContext: Schema_optionalKey(
        optionalRestJsonMember(EncounterContext),
      ),
    }).annotate({ identifier: "MedicalScribeConfigurationEvent" }),
);

export type MedicalScribeConfigurationEvent =
  typeof MedicalScribeConfigurationEvent.Type;

export const GetMedicalScribeListeningSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      medicalScribeListeningSessionDetails: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeListeningSessionDetails),
      ),
    }),
  );

export type GetMedicalScribeListeningSessionResponseContent =
  typeof GetMedicalScribeListeningSessionResponseContent.Type;

export const MedicalScribeInputStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        audioEvent: MedicalScribeAudioEvent,
      }).annotate({ title: "audioEvent" }),
      Schema_Struct({
        binaryAudioEvent: MedicalScribeBinaryAudioEvent,
      }).annotate({ title: "binaryAudioEvent" }),
      Schema_Struct({
        sessionControlEvent: MedicalScribeSessionControlEvent,
      }).annotate({ title: "sessionControlEvent" }),
      Schema_Struct({
        configurationEvent: MedicalScribeConfigurationEvent,
      }).annotate({ title: "configurationEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MedicalScribeInputStream" }),
);

export type MedicalScribeInputStream = typeof MedicalScribeInputStream.Type;

export const StartMedicalScribeListeningSessionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_6,
      ),
      domainId: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(25),
        schemaPattern,
      ),
      subscriptionId: Schema_String.check(
        Schema_isMinCodePoints(25),
        Schema_isMaxCodePoints(25),
        schemaPattern_2,
      ),
      languageCode: MedicalScribeLanguageCode,
      mediaSampleRateHertz: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
      mediaEncoding: MedicalScribeMediaEncoding,
      inputStream: Schema_optionalKey(
        awsEventStreamInput(MedicalScribeInputStream),
      ),
    }),
  );

export type StartMedicalScribeListeningSessionInput =
  typeof StartMedicalScribeListeningSessionInput.Type;
