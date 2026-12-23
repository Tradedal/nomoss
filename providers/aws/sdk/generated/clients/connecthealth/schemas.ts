// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(hai-|dom-)[a-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sub-[a-zA-Z0-9]{21}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\x20-\\x21\\x23\\x24\\x2A-\\x3A\\x3F-\\x7E]*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:[a-z0-9\\-]+:[a-z0-9\\-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:health-agent:[a-z0-9-]+:[0-9]{12}:domain\\/(hai-|dom-)[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:health-agent:[a-z0-9-]+:[0-9]{12}:domain\\/(hai-|dom-)[a-z0-9]+\\/subscription\\/sub-[a-zA-Z0-9]{21}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:health-agent:[-a-z0-9]+:[0-9]{12}:domain\\/[-a-zA-Z0-9-]+\\/medical-coding-job\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[\\s\\S]*\\S[\\s\\S]*", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:health-agent:[-a-z0-9]+:[0-9]{12}:domain\\/[-a-zA-Z0-9-]+\\/patient-insights-job\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 .,-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/[a-zA-Z0-9\\-._~:/?#\\[\\]@!$&'()*+,;=%]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{N}\\s\\*_\\-#\\[\\]\\(\\)\\.,:;!?'\"`<>~/|+=&%@\\\\{}^]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("(s3:\\/\\/|http(s*):\\/\\/).+", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

export const ActivateSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    subscriptionId: Schema_String.check(
      isMinCodePoints(25),
      isMaxCodePoints(25),
      schemaPattern_2,
    ),
  }),
);

export type ActivateSubscriptionInput = typeof ActivateSubscriptionInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
  }),
);

export type CreateSubscriptionInput = typeof CreateSubscriptionInput.Type;

export const DeactivateSubscriptionInput = ActivateSubscriptionInput;

export type DeactivateSubscriptionInput =
  typeof DeactivateSubscriptionInput.Type;

export const DeleteDatasetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    datasetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type DeleteDatasetInput = typeof DeleteDatasetInput.Type;

export const DeleteDomainInput = CreateSubscriptionInput;

export type DeleteDomainInput = typeof DeleteDomainInput.Type;

export const GetDatasetInput = DeleteDatasetInput;

export type GetDatasetInput = typeof GetDatasetInput.Type;

export const GetDomainInput = CreateSubscriptionInput;

export type GetDomainInput = typeof GetDomainInput.Type;

export const GetMedicalCodingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    jobId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
  }),
);

export type GetMedicalCodingJobRequest = typeof GetMedicalCodingJobRequest.Type;

export const GetMedicalScribeListeningSessionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_12,
      ),
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      subscriptionId: Schema_String.check(
        isMinCodePoints(25),
        isMaxCodePoints(25),
        schemaPattern_2,
      ),
    }),
  );

export type GetMedicalScribeListeningSessionInput =
  typeof GetMedicalScribeListeningSessionInput.Type;

export const GetPatientInsightsJobRequest = GetMedicalCodingJobRequest;

export type GetPatientInsightsJobRequest =
  typeof GetPatientInsightsJobRequest.Type;

export const GetSubscriptionInput = ActivateSubscriptionInput;

export type GetSubscriptionInput = typeof GetSubscriptionInput.Type;

export const ListSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSubscriptionsInput = typeof ListSubscriptionsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const StartMedicalCodingJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_10,
      ),
      jobId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartMedicalCodingJobResponseContent =
  typeof StartMedicalCodingJobResponseContent.Type;

export const StartPatientInsightsJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_13,
      ),
      jobId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartPatientInsightsJobResponseContent =
  typeof StartPatientInsightsJobResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InternalServerException" }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = typeof ValidationException.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetType" }),
);

export type DatasetType = typeof DatasetType.Type;

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = typeof DatasetStatus.Type;

export const CreateWebAppConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ehrRole: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    idcInstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    idcRegion: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "CreateWebAppConfiguration" }),
);

export type CreateWebAppConfiguration = typeof CreateWebAppConfiguration.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
  Struct({
    ehrRole: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    idcApplicationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    idcRegion: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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

export const MedicalCodingOutputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3OutputPath: Schema_String.check(
        isMaxCodePoints(1024),
        schemaPattern_15,
      ),
    }).annotate({ identifier: "MedicalCodingOutputDataConfig" }),
);

export type MedicalCodingOutputDataConfig =
  typeof MedicalCodingOutputDataConfig.Type;

export const MedicalCodingOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
  }).annotate({ identifier: "MedicalCodingOutput" }),
);

export type MedicalCodingOutput = typeof MedicalCodingOutput.Type;

export const InsightsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
  }).annotate({ identifier: "InsightsOutput" }),
);

export type InsightsOutput = typeof InsightsOutput.Type;

export const PatientInsightsEncounterContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encounterReason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_18,
      ),
    }).annotate({ identifier: "PatientInsightsEncounterContext" }),
);

export type PatientInsightsEncounterContext =
  typeof PatientInsightsEncounterContext.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3OutputPath: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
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

export const FeedbackArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedbackArtifactType" }),
);

export type FeedbackArtifactType = typeof FeedbackArtifactType.Type;

export const MedicalCodingDatasetConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3InputPath: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
    s3OutputPath: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
  }).annotate({ identifier: "MedicalCodingDatasetConfig" }),
);

export type MedicalCodingDatasetConfig = typeof MedicalCodingDatasetConfig.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const MedicalCodingDatasetArtifacts = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      evaluationS3Uri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
        ),
      ),
    }).annotate({ identifier: "MedicalCodingDatasetArtifacts" }),
);

export type MedicalCodingDatasetArtifacts =
  typeof MedicalCodingDatasetArtifacts.Type;

export const Sex = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Sex", format: "password" }),
);

export type Sex = typeof Sex.Type;

export const PatientStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PatientStatus", format: "password" }),
);

export type PatientStatus = typeof PatientStatus.Type;

export const EncounterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncounterType" }),
);

export type EncounterType = typeof EncounterType.Type;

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
  Struct({
    fhirEndpoint: Schema_String.check(schemaPattern_19),
    oauthToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_11),
      ),
    ),
  }).annotate({ identifier: "FHIRServer" }),
);

export type FHIRServer = typeof FHIRServer.Type;

export const S3Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
  }).annotate({ identifier: "S3Source" }),
);

export type S3Source = typeof S3Source.Type;

export const MedicalScribeAudioEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioChunk: Schema_String,
  }).annotate({ identifier: "MedicalScribeAudioEvent" }),
);

export type MedicalScribeAudioEvent = typeof MedicalScribeAudioEvent.Type;

export const MedicalScribeBinaryAudioEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      audioChunk: Schema_String,
    }).annotate({ identifier: "MedicalScribeBinaryAudioEvent" }),
);

export type MedicalScribeBinaryAudioEvent =
  typeof MedicalScribeBinaryAudioEvent.Type;

export const MedicalScribeTranscriptSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      segmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      audioBeginOffset: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      audioEndOffset: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      isPartial: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      channelId: optionalKey(optionalRestJsonMember(Schema_String)),
      content: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MedicalScribeTranscriptSegment" }),
);

export type MedicalScribeTranscriptSegment =
  typeof MedicalScribeTranscriptSegment.Type;

export const MedicalScribeParticipantRole = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MedicalScribeParticipantRole" }),
);

export type MedicalScribeParticipantRole =
  typeof MedicalScribeParticipantRole.Type;

export const MedicalCodeGenerationSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "MedicalCodeGenerationSettingsResponse" }),
  );

export type MedicalCodeGenerationSettingsResponse =
  typeof MedicalCodeGenerationSettingsResponse.Type;

export const MedicalScribeSessionControlEventType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MedicalScribeSessionControlEventType",
    }),
  );

export type MedicalScribeSessionControlEventType =
  typeof MedicalScribeSessionControlEventType.Type;

export const PeriodontalReviewReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeriodontalReviewReason" }),
);

export type PeriodontalReviewReason = typeof PeriodontalReviewReason.Type;

export const PeriodontalSiteName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeriodontalSiteName" }),
);

export type PeriodontalSiteName = typeof PeriodontalSiteName.Type;

export const MedicalCodeGenerationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enabled: Schema_Boolean,
    }).annotate({ identifier: "MedicalCodeGenerationSettings" }),
);

export type MedicalCodeGenerationSettings =
  typeof MedicalCodeGenerationSettings.Type;

export const ChecklistItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChecklistItemStatus" }),
);

export type ChecklistItemStatus = typeof ChecklistItemStatus.Type;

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
  Struct({
    sectionHeader: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_23,
    ),
    sectionInstruction: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_20,
    ),
  }).annotate({ identifier: "TemplateSectionInstruction" }),
);

export type TemplateSectionInstruction = typeof TemplateSectionInstruction.Type;

export const AllBaseSections = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllBaseSections" }),
);

export type AllBaseSections = typeof AllBaseSections.Type;

export const BaseSectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BaseSectionName" }),
);

export type BaseSectionName = typeof BaseSectionName.Type;

export const ListDatasetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    type: optionalKey(optionalRestJsonMember(DatasetType)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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

export type ListDatasetsInput = typeof ListDatasetsInput.Type;

export const CreateDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(schemaPattern_5),
      datasetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      type: DatasetType,
      status: DatasetStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateDatasetResponseContent =
  typeof CreateDatasetResponseContent.Type;

export const DeleteDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(schemaPattern_5),
      datasetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      status: DatasetStatus,
    }),
);

export type DeleteDatasetResponseContent =
  typeof DeleteDatasetResponseContent.Type;

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(schemaPattern_5),
    datasetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1028),
      schemaPattern_3,
    ),
    type: DatasetType,
    status: DatasetStatus,
    statusDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1028),
          schemaPattern_3,
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DatasetSummary" }),
);

export type DatasetSummary = typeof DatasetSummary.Type;

export const CreateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    webAppSetupConfiguration: optionalKey(
      optionalRestJsonMember(CreateWebAppConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDomainInput = typeof CreateDomainInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeleteDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      arn: Schema_String.check(schemaPattern_8),
      status: DomainStatus,
    }),
);

export type DeleteDomainResponseContent =
  typeof DeleteDomainResponseContent.Type;

export const ListDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(DomainStatus)),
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDomainsInput = typeof ListDomainsInput.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    arn: Schema_String.check(schemaPattern_8),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    status: DomainStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const CreateSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      subscriptionId: Schema_String.check(
        isMinCodePoints(25),
        isMaxCodePoints(25),
        schemaPattern_2,
      ),
      arn: Schema_String.check(schemaPattern_9),
      status: SubscriptionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      activatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      deactivatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateSubscriptionResponseContent =
  typeof CreateSubscriptionResponseContent.Type;

export const SubscriptionDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    subscriptionId: Schema_String.check(
      isMinCodePoints(25),
      isMaxCodePoints(25),
      schemaPattern_2,
    ),
    arn: Schema_String.check(schemaPattern_9),
    status: SubscriptionStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    activatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deactivatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SubscriptionDescription" }),
);

export type SubscriptionDescription = typeof SubscriptionDescription.Type;

export const SubmitFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    artifactSourceId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_14,
    ),
    subscriptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(25),
          isMaxCodePoints(25),
          schemaPattern_2,
        ),
      ),
    ),
    artifactType: FeedbackArtifactType,
    signedArtifactS3Uri: Schema_String.check(
      isMaxCodePoints(1024),
      schemaPattern_15,
    ),
    generatedArtifactS3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
      ),
    ),
    comments: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type SubmitFeedbackRequest = typeof SubmitFeedbackRequest.Type;

export const DatasetConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        medicalCoding: MedicalCodingDatasetConfig,
      }).annotate({ title: "medicalCoding" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DatasetConfig" }),
);

export type DatasetConfig = typeof DatasetConfig.Type;

export const EncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionType: EncryptionType,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }).annotate({ identifier: "EncryptionContext" }),
);

export type EncryptionContext = typeof EncryptionContext.Type;

export const DatasetArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        medicalCoding: MedicalCodingDatasetArtifacts,
      }).annotate({ title: "medicalCoding" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DatasetArtifacts" }),
);

export type DatasetArtifacts = typeof DatasetArtifacts.Type;

export const MedicalCodesPatientContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sex: optionalKey(optionalRestJsonMember(Sex)),
    status: optionalKey(optionalRestJsonMember(PatientStatus)),
    dateOfBirth: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
    insurance: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_11),
      ),
    ),
  }).annotate({ identifier: "MedicalCodesPatientContext" }),
);

export type MedicalCodesPatientContext = typeof MedicalCodesPatientContext.Type;

export const MedicalCodesEncounterContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encounterType: optionalKey(optionalRestJsonMember(EncounterType)),
      encounterReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ),
      ),
      afterHours: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      encounterDate: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_17,
          ),
        ),
      ),
      encounterDurationMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "MedicalCodesEncounterContext" }),
);

export type MedicalCodesEncounterContext =
  typeof MedicalCodesEncounterContext.Type;

export const MedicalCodingContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sex: optionalKey(optionalRestJsonMember(Sex)),
    status: optionalKey(optionalRestJsonMember(PatientStatus)),
    dateOfBirth: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
    encounterType: optionalKey(optionalRestJsonMember(EncounterType)),
    encounterReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    ),
    afterHours: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    encounterDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
  }).annotate({ identifier: "MedicalCodingContext" }),
);

export type MedicalCodingContext = typeof MedicalCodingContext.Type;

export const PatientInsightsPatientContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      patientId: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_11,
      ),
      dateOfBirth: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_17,
          ),
        ),
      ),
      pronouns: optionalKey(optionalRestJsonMember(Pronouns)),
    }).annotate({ identifier: "PatientInsightsPatientContext" }),
);

export type PatientInsightsPatientContext =
  typeof PatientInsightsPatientContext.Type;

export const InsightsContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    insightsType: InsightsType,
  }).annotate({ identifier: "InsightsContext" }),
);

export type InsightsContext = typeof InsightsContext.Type;

export const UserContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: ProviderRole,
    userId: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_11,
    ),
    specialty: optionalKey(optionalRestJsonMember(Specialty)),
  }).annotate({ identifier: "UserContext" }),
);

export type UserContext = typeof UserContext.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fhirServer: optionalKey(optionalRestJsonMember(FHIRServer)),
    s3Sources: optionalKey(
      optionalRestJsonMember(Schema_Array(S3Source).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const MedicalScribeTranscriptEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      transcriptSegment: optionalKey(
        optionalRestJsonMember(MedicalScribeTranscriptSegment),
      ),
    }).annotate({ identifier: "MedicalScribeTranscriptEvent" }),
);

export type MedicalScribeTranscriptEvent =
  typeof MedicalScribeTranscriptEvent.Type;

export const MedicalScribeChannelDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelId: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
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
    Struct({
      type: optionalKey(
        optionalRestJsonMember(MedicalScribeSessionControlEventType),
      ),
    }).annotate({ identifier: "MedicalScribeSessionControlEvent" }),
  );

export type MedicalScribeSessionControlEvent =
  typeof MedicalScribeSessionControlEvent.Type;

export const PeriodontalReview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: PeriodontalReviewReason,
    toothNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
    sites: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PeriodontalSiteName).check(isMaxLength(6)),
      ),
    ),
  }).annotate({ identifier: "PeriodontalReview", format: "password" }),
);

export type PeriodontalReview = typeof PeriodontalReview.Type;

export const PeriodontalSite = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    site: PeriodontalSiteName,
    probingDepth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    recession: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-5).annotate({
            expected: "a value greater than or equal to -5",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    bleeding: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suppuration: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PeriodontalSite", format: "password" }),
);

export type PeriodontalSite = typeof PeriodontalSite.Type;

export const ChecklistItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    itemKey: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
    ),
    status: ChecklistItemStatus,
  }).annotate({ identifier: "ChecklistItem" }),
);

export type ChecklistItem = typeof ChecklistItem.Type;

export const ArtifactDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_21),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(PostStreamArtifactGenerationStatus),
    ),
    failureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "ArtifactDetails" }),
);

export type ArtifactDetails = typeof ArtifactDetails.Type;

export const ManagedTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateType: optionalKey(optionalRestJsonMember(ManagedNoteTemplate)),
  }).annotate({ identifier: "ManagedTemplateResponse" }),
);

export type ManagedTemplateResponse = typeof ManagedTemplateResponse.Type;

export const ManagedTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateType: ManagedNoteTemplate,
  }).annotate({ identifier: "ManagedTemplate" }),
);

export type ManagedTemplate = typeof ManagedTemplate.Type;

export const CustomTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateType: optionalKey(optionalRestJsonMember(CustomTemplateBase)),
  }).annotate({ identifier: "CustomTemplateResponse" }),
);

export type CustomTemplateResponse = typeof CustomTemplateResponse.Type;

export const BaseSectionSelection = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        allSections: AllBaseSections,
      }).annotate({ title: "allSections" }),
      Struct({
        sectionNames: Schema_Array(BaseSectionName).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      }).annotate({ title: "sectionNames" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BaseSectionSelection" }),
);

export type BaseSectionSelection = typeof BaseSectionSelection.Type;

export const ListDatasetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(DatasetSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDatasetsResponseContent =
  typeof ListDatasetsResponseContent.Type;

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domains: Schema_Array(DomainSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDomainsResponseContent = typeof ListDomainsResponseContent.Type;

export const ActivateSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subscription: optionalKey(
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
    Struct({
      subscriptions: Schema_Array(SubscriptionDescription),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSubscriptionsResponseContent =
  typeof ListSubscriptionsResponseContent.Type;

export const CreateDatasetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1028),
      schemaPattern_3,
    ),
    config: DatasetConfig,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateDatasetInput = typeof CreateDatasetInput.Type;

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      arn: Schema_String.check(schemaPattern_8),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      encryptionContext: optionalKey(optionalRestJsonMember(EncryptionContext)),
      status: DomainStatus,
      webAppUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      webAppConfiguration: optionalKey(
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
  Struct({
    domainId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(25),
      schemaPattern,
    ),
    arn: Schema_String.check(schemaPattern_8),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    encryptionContext: optionalKey(optionalRestJsonMember(EncryptionContext)),
    status: DomainStatus,
    webAppUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    webAppConfiguration: optionalKey(
      optionalRestJsonMember(WebAppConfiguration),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetDomainResponseContent = typeof GetDomainResponseContent.Type;

export const GetDatasetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(schemaPattern_5),
    datasetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1028),
      schemaPattern_3,
    ),
    type: DatasetType,
    config: DatasetConfig,
    status: DatasetStatus,
    statusDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1028),
          schemaPattern_3,
        ),
      ),
    ),
    artifacts: optionalKey(optionalRestJsonMember(DatasetArtifacts)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetDatasetResponseContent = typeof GetDatasetResponseContent.Type;

export const GetMedicalCodingJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      jobArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_10,
      ),
      jobStatus: JobStatus,
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      text: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_11,
      ),
      patientContext: optionalKey(
        optionalRestJsonMember(MedicalCodesPatientContext),
      ),
      encounterContext: optionalKey(
        optionalRestJsonMember(MedicalCodesEncounterContext),
      ),
      outputDataConfig: MedicalCodingOutputDataConfig,
      datasetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      medicalCodingOutput: optionalKey(
        optionalRestJsonMember(MedicalCodingOutput),
      ),
      statusDetails: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type GetMedicalCodingJobResponseContent =
  typeof GetMedicalCodingJobResponseContent.Type;

export const StartMedicalCodingJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      text: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_11,
      ),
      patientContext: optionalKey(
        optionalRestJsonMember(MedicalCodesPatientContext),
      ),
      encounterContext: optionalKey(
        optionalRestJsonMember(MedicalCodesEncounterContext),
      ),
      outputDataConfig: MedicalCodingOutputDataConfig,
      datasetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type StartMedicalCodingJobRequest =
  typeof StartMedicalCodingJobRequest.Type;

export const EncounterContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    unstructuredContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_20),
      ),
    ),
    medicalCodingContext: optionalKey(
      optionalRestJsonMember(MedicalCodingContext),
    ),
  }).annotate({ identifier: "EncounterContext" }),
);

export type EncounterContext = typeof EncounterContext.Type;

export const GetPatientInsightsJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      jobArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_13,
      ),
      jobStatus: JobStatus,
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      insightsOutput: optionalKey(optionalRestJsonMember(InsightsOutput)),
      statusDetails: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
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
    Struct({
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      patientContext: PatientInsightsPatientContext,
      insightsContext: InsightsContext,
      encounterContext: PatientInsightsEncounterContext,
      userContext: UserContext,
      inputDataConfig: InputDataConfig,
      outputDataConfig: OutputDataConfig,
      clientToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type StartPatientInsightsJobRequest =
  typeof StartPatientInsightsJobRequest.Type;

export const PeriodontalTooth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toothNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(32).annotate({
        expected: "a value less than or equal to 32",
      }),
    ),
    missing: Schema_Boolean,
    mobility: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
    furcation: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
    sites: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PeriodontalSite).check(isMaxLength(6)),
      ),
    ),
  }).annotate({ identifier: "PeriodontalTooth", format: "password" }),
);

export type PeriodontalTooth = typeof PeriodontalTooth.Type;

export const Checklist = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checklistId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    items: Schema_Array(ChecklistItem).check(isMaxLength(100)),
  }).annotate({ identifier: "Checklist" }),
);

export type Checklist = typeof Checklist.Type;

export const ClinicalNoteGenerationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      noteResult: optionalKey(optionalRestJsonMember(ArtifactDetails)),
      transcriptResult: optionalKey(optionalRestJsonMember(ArtifactDetails)),
      afterVisitSummaryResult: optionalKey(
        optionalRestJsonMember(ArtifactDetails),
      ),
    }).annotate({ identifier: "ClinicalNoteGenerationResult" }),
);

export type ClinicalNoteGenerationResult =
  typeof ClinicalNoteGenerationResult.Type;

export const MedicalCodeGenerationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      medicalCodesResult: optionalKey(optionalRestJsonMember(ArtifactDetails)),
      jobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        ),
      ),
    }).annotate({ identifier: "MedicalCodeGenerationResult" }),
);

export type MedicalCodeGenerationResult =
  typeof MedicalCodeGenerationResult.Type;

export const NoteTemplateSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          managedTemplate: ManagedTemplateResponse,
        }).annotate({ title: "managedTemplate" }),
        Struct({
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

export const CustomTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateType: CustomTemplateBase,
    templateInstructions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateSectionInstruction)
          .annotate({ default: [] })
          .check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    baseSectionsToInclude: optionalKey(
      optionalRestJsonMember(BaseSectionSelection),
    ),
  }).annotate({ identifier: "CustomTemplate" }),
);

export type CustomTemplate = typeof CustomTemplate.Type;

export const MedicalScribePeriodontalChartEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      snapshotVersion: Schema_Number.check(Schema_isFinite()),
      teeth: Schema_Array(PeriodontalTooth).check(isMaxLength(32)),
      reviewItems: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PeriodontalReview).check(isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "MedicalScribePeriodontalChartEvent" }),
  );

export type MedicalScribePeriodontalChartEvent =
  typeof MedicalScribePeriodontalChartEvent.Type;

export const MedicalScribeChecklistEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      snapshotVersion: Schema_Number.check(Schema_isFinite()),
      checklists: Schema_Array(Checklist).check(isMaxLength(20)),
    }).annotate({ identifier: "MedicalScribeChecklistEvent" }),
);

export type MedicalScribeChecklistEvent =
  typeof MedicalScribeChecklistEvent.Type;

export const MedicalScribePostStreamActionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clinicalNoteGenerationResult: optionalKey(
        optionalRestJsonMember(ClinicalNoteGenerationResult),
      ),
      medicalCodeGenerationResult: optionalKey(
        optionalRestJsonMember(MedicalCodeGenerationResult),
      ),
    }).annotate({ identifier: "MedicalScribePostStreamActionsResult" }),
  );

export type MedicalScribePostStreamActionsResult =
  typeof MedicalScribePostStreamActionsResult.Type;

export const ClinicalNoteGenerationSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      noteTemplateSettings: optionalKey(
        optionalRestJsonMember(NoteTemplateSettingsResponse),
      ),
    }).annotate({ identifier: "ClinicalNoteGenerationSettingsResponse" }),
  );

export type ClinicalNoteGenerationSettingsResponse =
  typeof ClinicalNoteGenerationSettingsResponse.Type;

export const NoteTemplateSettings = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        managedTemplate: ManagedTemplate,
      }).annotate({ title: "managedTemplate" }),
      Struct({
        customTemplate: CustomTemplate,
      }).annotate({ title: "customTemplate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NoteTemplateSettings" }),
);

export type NoteTemplateSettings = typeof NoteTemplateSettings.Type;

export const MedicalScribeOutputStream = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        transcriptEvent: MedicalScribeTranscriptEvent,
      }).annotate({ title: "transcriptEvent" }),
      Struct({
        internalFailureException: InternalServerException,
      }).annotate({ title: "internalFailureException" }),
      Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
      Struct({
        periodontalChartEvent: MedicalScribePeriodontalChartEvent,
      }).annotate({ title: "periodontalChartEvent" }),
      Struct({
        checklistEvent: MedicalScribeChecklistEvent,
      }).annotate({ title: "checklistEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MedicalScribeOutputStream" }),
);

export type MedicalScribeOutputStream = typeof MedicalScribeOutputStream.Type;

export const MedicalScribePostStreamActionSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      outputS3Uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
      clinicalNoteGenerationSettings: ClinicalNoteGenerationSettingsResponse,
      medicalCodeGenerationSettings: optionalKey(
        optionalRestJsonMember(MedicalCodeGenerationSettingsResponse),
      ),
    }).annotate({
      identifier: "MedicalScribePostStreamActionSettingsResponse",
    }),
  );

export type MedicalScribePostStreamActionSettingsResponse =
  typeof MedicalScribePostStreamActionSettingsResponse.Type;

export const ClinicalNoteGenerationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      noteTemplateSettings: NoteTemplateSettings,
    }).annotate({ identifier: "ClinicalNoteGenerationSettings" }),
);

export type ClinicalNoteGenerationSettings =
  typeof ClinicalNoteGenerationSettings.Type;

export const StartMedicalScribeListeningSessionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_12,
          ),
        ),
      ),
      domainId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(25),
            schemaPattern,
          ),
        ),
      ),
      subscriptionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(25),
            isMaxCodePoints(25),
            schemaPattern_2,
          ),
        ),
      ),
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      languageCode: optionalKey(
        optionalRestJsonMember(MedicalScribeLanguageCode),
      ),
      mediaSampleRateHertz: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      mediaEncoding: optionalKey(
        optionalRestJsonMember(MedicalScribeMediaEncoding),
      ),
      responseStream: optionalKey(
        optionalRestJsonMember(MedicalScribeOutputStream),
      ),
    }),
  );

export type StartMedicalScribeListeningSessionOutput =
  typeof StartMedicalScribeListeningSessionOutput.Type;

export const MedicalScribeListeningSessionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_12,
          ),
        ),
      ),
      domainId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(25),
            schemaPattern,
          ),
        ),
      ),
      subscriptionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(25),
            isMaxCodePoints(25),
            schemaPattern_2,
          ),
        ),
      ),
      languageCode: optionalKey(
        optionalRestJsonMember(MedicalScribeLanguageCode),
      ),
      mediaSampleRateHertz: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      mediaEncoding: optionalKey(
        optionalRestJsonMember(MedicalScribeMediaEncoding),
      ),
      channelDefinitions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MedicalScribeChannelDefinition).check(
            isMinLength(2),
            isMaxLength(2),
          ),
        ),
      ),
      postStreamActionSettings: optionalKey(
        optionalRestJsonMember(MedicalScribePostStreamActionSettingsResponse),
      ),
      postStreamActionResult: optionalKey(
        optionalRestJsonMember(MedicalScribePostStreamActionsResult),
      ),
      encounterContextProvided: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      medicalCodingContextProvided: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      streamStatus: optionalKey(
        optionalRestJsonMember(MedicalScribeStreamStatus),
      ),
      streamCreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      streamEndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "MedicalScribeListeningSessionDetails" }),
  );

export type MedicalScribeListeningSessionDetails =
  typeof MedicalScribeListeningSessionDetails.Type;

export const MedicalScribePostStreamActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      outputS3Uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_15),
      clinicalNoteGenerationSettings: ClinicalNoteGenerationSettings,
      medicalCodeGenerationSettings: optionalKey(
        optionalRestJsonMember(MedicalCodeGenerationSettings),
      ),
    }).annotate({ identifier: "MedicalScribePostStreamActionSettings" }),
  );

export type MedicalScribePostStreamActionSettings =
  typeof MedicalScribePostStreamActionSettings.Type;

export const GetMedicalScribeListeningSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      medicalScribeListeningSessionDetails: optionalKey(
        optionalRestJsonMember(MedicalScribeListeningSessionDetails),
      ),
    }),
  );

export type GetMedicalScribeListeningSessionResponseContent =
  typeof GetMedicalScribeListeningSessionResponseContent.Type;

export const MedicalScribeConfigurationEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      postStreamActionSettings: MedicalScribePostStreamActionSettings,
      channelDefinitions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MedicalScribeChannelDefinition).check(
            isMinLength(2),
            isMaxLength(2),
          ),
        ),
      ),
      encounterContext: optionalKey(optionalRestJsonMember(EncounterContext)),
    }).annotate({ identifier: "MedicalScribeConfigurationEvent" }),
);

export type MedicalScribeConfigurationEvent =
  typeof MedicalScribeConfigurationEvent.Type;

export const MedicalScribeInputStream = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        audioEvent: MedicalScribeAudioEvent,
      }).annotate({ title: "audioEvent" }),
      Struct({
        binaryAudioEvent: MedicalScribeBinaryAudioEvent,
      }).annotate({ title: "binaryAudioEvent" }),
      Struct({
        sessionControlEvent: MedicalScribeSessionControlEvent,
      }).annotate({ title: "sessionControlEvent" }),
      Struct({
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
    Struct({
      sessionId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_12,
      ),
      domainId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(25),
        schemaPattern,
      ),
      subscriptionId: Schema_String.check(
        isMinCodePoints(25),
        isMaxCodePoints(25),
        schemaPattern_2,
      ),
      languageCode: MedicalScribeLanguageCode,
      mediaSampleRateHertz: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
      mediaEncoding: MedicalScribeMediaEncoding,
      inputStream: optionalKey(awsEventStreamInput(MedicalScribeInputStream)),
    }),
  );

export type StartMedicalScribeListeningSessionInput =
  typeof StartMedicalScribeListeningSessionInput.Type;
