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
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
      "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):blueprint\\/(bedrock-data-automation-public-[a-zA-Z0-9-_]{1,30}|[a-zA-Z0-9-]{12,36})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\s!\"#\\$%'&\\(\\)\\*\\+,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><\u00C0-\u00D6\u00D8-\u00DC\u00DF\u00E0-\u00F6\u00F8-\u00FC\u1E9E\u00BF\u00A1\u0152-\u0153\u00B0\u00A3\u00A5\u20B9\u20AC\u00A7\u00A9\u00AA\u00AE\u2122\u00B9\u00B1-\u00B5\u2713\u2446-\u2449\u0E3F\u20BD\u20B1\u20A6\u20A3\u20A9\u20AB\u20BA]*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:data-automation-library\\/[a-zA-Z0-9-]{12,36}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):data-automation-project\\/[a-zA-Z0-9-]{12,36}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:blueprint-optimization-invocation\\/[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:data-automation-library-ingestion-job\\/[a-zA-Z0-9-]{12,36}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):data-automation-profile\\/[a-zA-Z0-9-_.]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-z0-9-]*:[0-9]{12}:(blueprint|data-automation-project|blueprint-optimization-invocation|data-automation-library|data-automation-library-ingestion-job)\\/[a-zA-Z0-9-]{12,36}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]+$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".+", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateBlueprintVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      blueprintArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateBlueprintVersionRequest = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    blueprintVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DeleteBlueprintRequest = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly blueprintVersion?: typeof Schema_String.Type;
};

export const DeleteDataAutomationLibraryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    }),
  );

export type DeleteDataAutomationLibraryRequest = {
  readonly libraryArn: typeof Schema_String.Type;
};

export const DeleteDataAutomationProjectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    }),
  );

export type DeleteDataAutomationProjectRequest = {
  readonly projectArn: typeof Schema_String.Type;
};

export const GetBlueprintOptimizationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invocationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    }),
  );

export type GetBlueprintOptimizationStatusRequest = {
  readonly invocationArn: typeof Schema_String.Type;
};

export const GetDataAutomationLibraryRequest =
  DeleteDataAutomationLibraryRequest;

export type GetDataAutomationLibraryRequest = {
  readonly libraryArn: typeof Schema_String.Type;
};

export const GetDataAutomationLibraryIngestionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      jobArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    }),
  );

export type GetDataAutomationLibraryIngestionJobRequest = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly jobArn: typeof Schema_String.Type;
};

export const InvokeBlueprintOptimizationAsyncResponseContent =
  GetBlueprintOptimizationStatusRequest;

export type InvokeBlueprintOptimizationAsyncResponseContent = {
  readonly invocationArn: typeof Schema_String.Type;
};

export const InvokeDataAutomationLibraryIngestionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_10),
        ),
      ),
    }),
  );

export type InvokeDataAutomationLibraryIngestionJobResponseContent = {
  readonly jobArn?: typeof Schema_String.Type;
};

export const ListDataAutomationLibraryIngestionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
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

export type ListDataAutomationLibraryIngestionJobsRequest = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_13,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_13,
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

export const UpdateDataAutomationLibraryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      libraryDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateDataAutomationLibraryRequest = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly libraryDescription?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const BlueprintStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlueprintStage" }),
);

export type BlueprintStage = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    message: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Schema_String.Type;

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

export type Tag = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const DataAutomationLibraryStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataAutomationLibraryStatus" }),
);

export type DataAutomationLibraryStatus = typeof Schema_String.Type;

export const DataAutomationProjectStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataAutomationProjectStage" }),
);

export type DataAutomationProjectStage = typeof Schema_String.Type;

export const DataAutomationProjectType: Schema_Codec<DataAutomationProjectType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DataAutomationProjectType" }),
  );

export type DataAutomationProjectType = typeof Schema_String.Type;

export const DataAutomationProjectStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataAutomationProjectStatus" }),
);

export type DataAutomationProjectStatus = typeof Schema_String.Type;

export const BlueprintOptimizationJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "BlueprintOptimizationJobStatus" }),
);

export type BlueprintOptimizationJobStatus = typeof Schema_String.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof Schema_String.Type;

export const LibraryIngestionJobOperationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "LibraryIngestionJobOperationType" }),
  );

export type LibraryIngestionJobOperationType = typeof Schema_String.Type;

export const OutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_15,
    ),
  }).annotate({ identifier: "OutputConfiguration" }),
);

export type OutputConfiguration = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof Schema_String.Type;

export const BlueprintStageFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlueprintStageFilter" }),
);

export type BlueprintStageFilter = typeof Schema_String.Type;

export const DataAutomationLibrarySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      libraryName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "DataAutomationLibrarySummary" }),
);

export type DataAutomationLibrarySummary = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly libraryName?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
};

export const DataAutomationProjectStageFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DataAutomationProjectStageFilter" }),
  );

export type DataAutomationProjectStageFilter = typeof Schema_String.Type;

export const DataAutomationLibraryFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    }).annotate({ identifier: "DataAutomationLibraryFilter" }),
);

export type DataAutomationLibraryFilter = {
  readonly libraryArn: typeof Schema_String.Type;
};

export const KmsEncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
      schemaPattern_16,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2000),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "KmsEncryptionContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KmsEncryptionContext = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DataAutomationLibraryItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    libraryArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "DataAutomationLibraryItem" }),
);

export type DataAutomationLibraryItem = {
  readonly libraryArn: typeof Schema_String.Type;
};

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_15,
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const LibraryIngestionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LibraryIngestionJobStatus" }),
);

export type LibraryIngestionJobStatus = typeof Schema_String.Type;

export const EventBridgeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventBridgeEnabled: Schema_Boolean,
  }).annotate({ identifier: "EventBridgeConfiguration" }),
);

export type EventBridgeConfiguration = {
  readonly eventBridgeEnabled: typeof Schema_Boolean.Type;
};

export const DesiredModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DesiredModality" }),
);

export type DesiredModality = typeof Schema_String.Type;

export const Language = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Language" }),
);

export type Language = typeof Schema_String.Type;

export const Phrase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
    ),
    displayAsText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "Phrase" }),
);

export type Phrase = {
  readonly text: typeof Schema_String.Type;
  readonly displayAsText?: typeof Schema_String.Type;
};

export const DeleteEntitiesInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
  }).annotate({ identifier: "DeleteEntitiesInfo" }),
);

export type DeleteEntitiesInfo = {
  readonly entityIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof Schema_String.Type;

export const ImageStandardGenerativeFieldType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ImageStandardGenerativeFieldType" }),
  );

export type ImageStandardGenerativeFieldType = typeof Schema_String.Type;

export const VideoStandardGenerativeFieldType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "VideoStandardGenerativeFieldType" }),
  );

export type VideoStandardGenerativeFieldType = typeof Schema_String.Type;

export const AudioStandardGenerativeFieldType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AudioStandardGenerativeFieldType" }),
  );

export type AudioStandardGenerativeFieldType = typeof Schema_String.Type;

export const SensitiveDataDetectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SensitiveDataDetectionMode" }),
);

export type SensitiveDataDetectionMode = typeof Schema_String.Type;

export const SensitiveDataDetectionScopeType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SensitiveDataDetectionScopeType" }),
);

export type SensitiveDataDetectionScopeType = typeof Schema_String.Type;

export const AudioGenerativeOutputLanguage = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AudioGenerativeOutputLanguage" }),
);

export type AudioGenerativeOutputLanguage = typeof Schema_String.Type;

export const DocumentExtractionGranularityType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DocumentExtractionGranularityType" }),
  );

export type DocumentExtractionGranularityType = typeof Schema_String.Type;

export const DocumentOutputTextFormatType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DocumentOutputTextFormatType" }),
);

export type DocumentOutputTextFormatType = typeof Schema_String.Type;

export const ImageExtractionCategoryType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ImageExtractionCategoryType" }),
);

export type ImageExtractionCategoryType = typeof Schema_String.Type;

export const VideoExtractionCategoryType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VideoExtractionCategoryType" }),
);

export type VideoExtractionCategoryType = typeof Schema_String.Type;

export const AudioExtractionCategoryType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AudioExtractionCategoryType" }),
);

export type AudioExtractionCategoryType = typeof Schema_String.Type;

export const PIIEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PIIEntityType" }),
);

export type PIIEntityType = typeof Schema_String.Type;

export const PIIRedactionMaskMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PIIRedactionMaskMode" }),
);

export type PIIRedactionMaskMode = typeof Schema_String.Type;

export const CopyBlueprintStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    sourceStage: BlueprintStage,
    targetStage: BlueprintStage,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CopyBlueprintStageRequest = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly sourceStage: BlueprintStage;
  readonly targetStage: BlueprintStage;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    blueprintVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
  }),
);

export type GetBlueprintRequest = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly blueprintVersion?: typeof Schema_String.Type;
  readonly blueprintStage?: BlueprintStage;
};

export const BlueprintOptimizationObject = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      blueprintArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      stage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
    }).annotate({ identifier: "BlueprintOptimizationObject" }),
);

export type BlueprintOptimizationObject = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly stage?: BlueprintStage;
};

export const BlueprintSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    blueprintVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
    blueprintName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "BlueprintSummary" }),
);

export type BlueprintSummary = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly blueprintVersion?: typeof Schema_String.Type;
  readonly blueprintStage?: BlueprintStage;
  readonly blueprintName?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const BlueprintFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    blueprintVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
  }).annotate({ identifier: "BlueprintFilter" }),
);

export type BlueprintFilter = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly blueprintVersion?: typeof Schema_String.Type;
  readonly blueprintStage?: BlueprintStage;
};

export const BlueprintItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    blueprintVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
  }).annotate({ identifier: "BlueprintItem" }),
);

export type BlueprintItem = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly blueprintVersion?: typeof Schema_String.Type;
  readonly blueprintStage?: BlueprintStage;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_13,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tags: ReadonlyArray<Tag>;
};

export const CreateDataAutomationLibraryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_6),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationLibraryStatus),
      ),
    }),
  );

export type CreateDataAutomationLibraryResponseContent = {
  readonly libraryArn?: typeof Schema_String.Type;
  readonly status?: DataAutomationLibraryStatus;
};

export const DeleteDataAutomationLibraryResponseContent =
  CreateDataAutomationLibraryResponseContent;

export type DeleteDataAutomationLibraryResponseContent = {
  readonly libraryArn?: typeof Schema_String.Type;
  readonly status?: DataAutomationLibraryStatus;
};

export const UpdateDataAutomationLibraryResponseContent =
  CreateDataAutomationLibraryResponseContent;

export type UpdateDataAutomationLibraryResponseContent = {
  readonly libraryArn?: typeof Schema_String.Type;
  readonly status?: DataAutomationLibraryStatus;
};

export const GetDataAutomationProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      projectStage: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStage),
      ),
    }),
);

export type GetDataAutomationProjectRequest = {
  readonly projectArn: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
};

export const DataAutomationProjectFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      projectStage: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStage),
      ),
    }).annotate({ identifier: "DataAutomationProjectFilter" }),
);

export type DataAutomationProjectFilter = {
  readonly projectArn: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
};

export const DataAutomationProjectSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      projectStage: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStage),
      ),
      projectType: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectType),
      ),
      projectName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "DataAutomationProjectSummary" }),
);

export type DataAutomationProjectSummary = {
  readonly projectArn: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
  readonly projectType?: DataAutomationProjectType;
  readonly projectName?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
};

export const CreateDataAutomationProjectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      projectStage: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStage),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStatus),
      ),
    }),
  );

export type CreateDataAutomationProjectResponseContent = {
  readonly projectArn: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
  readonly status?: DataAutomationProjectStatus;
};

export const DeleteDataAutomationProjectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStatus),
      ),
    }),
  );

export type DeleteDataAutomationProjectResponseContent = {
  readonly projectArn: typeof Schema_String.Type;
  readonly status?: DataAutomationProjectStatus;
};

export const UpdateDataAutomationProjectResponseContent =
  CreateDataAutomationProjectResponseContent;

export type UpdateDataAutomationProjectResponseContent = {
  readonly projectArn: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
  readonly status?: DataAutomationProjectStatus;
};

export const GetDataAutomationLibraryEntityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      entityType: EntityType,
      entityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
  );

export type GetDataAutomationLibraryEntityRequest = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly entityType: EntityType;
  readonly entityId: typeof Schema_String.Type;
};

export const ListDataAutomationLibraryEntitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      entityType: EntityType,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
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

export type ListDataAutomationLibraryEntitiesRequest = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly entityType: EntityType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const EntityTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityType: EntityType,
    entityMetadata: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EntityTypeInfo" }),
);

export type EntityTypeInfo = {
  readonly entityType: EntityType;
  readonly entityMetadata?: typeof Schema_String.Type;
};

export const ListDataAutomationLibrariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataAutomationLibrarySummary)),
      ),
      nextToken: Schema_optionalKey(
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

export type ListDataAutomationLibrariesResponseContent = {
  readonly libraries?: ReadonlyArray<DataAutomationLibrarySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    kmsEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(KmsEncryptionContext),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly kmsKeyId: typeof Schema_String.Type;
  readonly kmsEncryptionContext?: KmsEncryptionContext;
};

export const DataAutomationLibraryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataAutomationLibraryItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "DataAutomationLibraryConfiguration" }),
  );

export type DataAutomationLibraryConfiguration = {
  readonly libraries?: ReadonlyArray<DataAutomationLibraryItem>;
};

export const BlueprintOptimizationOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Object: S3Object,
    }).annotate({ identifier: "BlueprintOptimizationOutputConfiguration" }),
  );

export type BlueprintOptimizationOutputConfiguration = {
  readonly s3Object: S3Object;
};

export const BlueprintOptimizationSample = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetS3Object: S3Object,
      groundTruthS3Object: S3Object,
    }).annotate({ identifier: "BlueprintOptimizationSample" }),
);

export type BlueprintOptimizationSample = {
  readonly assetS3Object: S3Object;
  readonly groundTruthS3Object: S3Object;
};

export const DataAutomationLibraryIngestionJob =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      entityType: EntityType,
      operationType: LibraryIngestionJobOperationType,
      jobStatus: LibraryIngestionJobStatus,
      outputConfiguration: OutputConfiguration,
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      errorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DataAutomationLibraryIngestionJob" }),
  );

export type DataAutomationLibraryIngestionJob = {
  readonly jobArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly entityType: EntityType;
  readonly operationType: LibraryIngestionJobOperationType;
  readonly jobStatus: LibraryIngestionJobStatus;
  readonly outputConfiguration: OutputConfiguration;
  readonly completionTime?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorType?: typeof Schema_String.Type;
};

export const DataAutomationLibraryIngestionJobSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
      jobStatus: LibraryIngestionJobStatus,
      entityType: EntityType,
      operationType: LibraryIngestionJobOperationType,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "DataAutomationLibraryIngestionJobSummary" }),
  );

export type DataAutomationLibraryIngestionJobSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobStatus: LibraryIngestionJobStatus;
  readonly entityType: EntityType;
  readonly operationType: LibraryIngestionJobOperationType;
  readonly creationTime: typeof Schema_String.Type;
  readonly completionTime?: typeof Schema_String.Type;
};

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventBridgeConfiguration: EventBridgeConfiguration,
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = {
  readonly eventBridgeConfiguration: EventBridgeConfiguration;
};

export const ModalityRoutingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jpeg: Schema_optionalKey(optionalRestJsonMember(DesiredModality)),
      png: Schema_optionalKey(optionalRestJsonMember(DesiredModality)),
      mp4: Schema_optionalKey(optionalRestJsonMember(DesiredModality)),
      mov: Schema_optionalKey(optionalRestJsonMember(DesiredModality)),
    }).annotate({ identifier: "ModalityRoutingConfiguration" }),
);

export type ModalityRoutingConfiguration = {
  readonly jpeg?: DesiredModality;
  readonly png?: DesiredModality;
  readonly mp4?: DesiredModality;
  readonly mov?: DesiredModality;
};

export const VocabularyEntitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    language: Schema_optionalKey(optionalRestJsonMember(Language)),
    numOfPhrases: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VocabularyEntitySummary" }),
);

export type VocabularyEntitySummary = {
  readonly entityId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly language?: Language;
  readonly numOfPhrases?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const VocabularyEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    language: Schema_optionalKey(optionalRestJsonMember(Language)),
    phrases: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Phrase).check(Schema_isMinLength(1))),
    ),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VocabularyEntity" }),
);

export type VocabularyEntity = {
  readonly entityId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly language?: Language;
  readonly phrases?: ReadonlyArray<Phrase>;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const VocabularyEntityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    language: Language,
    phrases: Schema_Array(Phrase).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "VocabularyEntityInfo" }),
);

export type VocabularyEntityInfo = {
  readonly entityId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly language: Language;
  readonly phrases: ReadonlyArray<Phrase>;
};

export const DocumentStandardGenerativeField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: State,
    }).annotate({ identifier: "DocumentStandardGenerativeField" }),
);

export type DocumentStandardGenerativeField = {
  readonly state: State;
};

export const SplitterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(State)),
  }).annotate({ identifier: "SplitterConfiguration" }),
);

export type SplitterConfiguration = {
  readonly state?: State;
};

export const ModalityProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: Schema_optionalKey(optionalRestJsonMember(State)),
    }).annotate({ identifier: "ModalityProcessingConfiguration" }),
);

export type ModalityProcessingConfiguration = {
  readonly state?: State;
};

export const DocumentBoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: State,
  }).annotate({ identifier: "DocumentBoundingBox" }),
);

export type DocumentBoundingBox = {
  readonly state: State;
};

export const DocumentOutputAdditionalFileFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      state: State,
    }).annotate({ identifier: "DocumentOutputAdditionalFileFormat" }),
  );

export type DocumentOutputAdditionalFileFormat = {
  readonly state: State;
};

export const ImageBoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: State,
  }).annotate({ identifier: "ImageBoundingBox" }),
);

export type ImageBoundingBox = {
  readonly state: State;
};

export const VideoBoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: State,
  }).annotate({ identifier: "VideoBoundingBox" }),
);

export type VideoBoundingBox = {
  readonly state: State;
};

export const SpeakerLabelingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: State,
    }).annotate({ identifier: "SpeakerLabelingConfiguration" }),
);

export type SpeakerLabelingConfiguration = {
  readonly state: State;
};

export const ChannelLabelingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: State,
    }).annotate({ identifier: "ChannelLabelingConfiguration" }),
);

export type ChannelLabelingConfiguration = {
  readonly state: State;
};

export const ImageStandardGenerativeField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: State,
      types: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImageStandardGenerativeFieldType)),
      ),
    }).annotate({ identifier: "ImageStandardGenerativeField" }),
);

export type ImageStandardGenerativeField = {
  readonly state: State;
  readonly types?: ReadonlyArray<ImageStandardGenerativeFieldType>;
};

export const VideoStandardGenerativeField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: State,
      types: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VideoStandardGenerativeFieldType)),
      ),
    }).annotate({ identifier: "VideoStandardGenerativeField" }),
);

export type VideoStandardGenerativeField = {
  readonly state: State;
  readonly types?: ReadonlyArray<VideoStandardGenerativeFieldType>;
};

export const AudioStandardGenerativeField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: State,
      types: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AudioStandardGenerativeFieldType)),
      ),
    }).annotate({ identifier: "AudioStandardGenerativeField" }),
);

export type AudioStandardGenerativeField = {
  readonly state: State;
  readonly types?: ReadonlyArray<AudioStandardGenerativeFieldType>;
};

export const AudioLanguageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputLanguages: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Language)),
    ),
    generativeOutputLanguage: Schema_optionalKey(
      optionalRestJsonMember(AudioGenerativeOutputLanguage),
    ),
    identifyMultipleLanguages: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AudioLanguageConfiguration" }),
);

export type AudioLanguageConfiguration = {
  readonly inputLanguages?: ReadonlyArray<Language>;
  readonly generativeOutputLanguage?: AudioGenerativeOutputLanguage;
  readonly identifyMultipleLanguages?: typeof Schema_Boolean.Type;
};

export const DocumentExtractionGranularity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      types: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentExtractionGranularityType)),
      ),
    }).annotate({ identifier: "DocumentExtractionGranularity" }),
);

export type DocumentExtractionGranularity = {
  readonly types?: ReadonlyArray<DocumentExtractionGranularityType>;
};

export const DocumentOutputTextFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    types: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentOutputTextFormatType)),
    ),
  }).annotate({ identifier: "DocumentOutputTextFormat" }),
);

export type DocumentOutputTextFormat = {
  readonly types?: ReadonlyArray<DocumentOutputTextFormatType>;
};

export const ImageExtractionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: State,
    types: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImageExtractionCategoryType)),
    ),
  }).annotate({ identifier: "ImageExtractionCategory" }),
);

export type ImageExtractionCategory = {
  readonly state: State;
  readonly types?: ReadonlyArray<ImageExtractionCategoryType>;
};

export const VideoExtractionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: State,
    types: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VideoExtractionCategoryType)),
    ),
  }).annotate({ identifier: "VideoExtractionCategory" }),
);

export type VideoExtractionCategory = {
  readonly state: State;
  readonly types?: ReadonlyArray<VideoExtractionCategoryType>;
};

export const PIIEntitiesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    piiEntityTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PIIEntityType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    redactionMaskMode: Schema_optionalKey(
      optionalRestJsonMember(PIIRedactionMaskMode),
    ),
  }).annotate({ identifier: "PIIEntitiesConfiguration" }),
);

export type PIIEntitiesConfiguration = {
  readonly piiEntityTypes?: ReadonlyArray<PIIEntityType>;
  readonly redactionMaskMode?: PIIRedactionMaskMode;
};

export const ListBlueprintsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      blueprints: Schema_Array(BlueprintSummary),
      nextToken: Schema_optionalKey(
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

export type ListBlueprintsResponseContent = {
  readonly blueprints: ReadonlyArray<BlueprintSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataAutomationProjectsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      projectStageFilter: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStageFilter),
      ),
      blueprintFilter: Schema_optionalKey(
        optionalRestJsonMember(BlueprintFilter),
      ),
      resourceOwner: Schema_optionalKey(optionalRestJsonMember(ResourceOwner)),
      libraryFilter: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationLibraryFilter),
      ),
    }),
  );

export type ListDataAutomationProjectsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly projectStageFilter?: DataAutomationProjectStageFilter;
  readonly blueprintFilter?: BlueprintFilter;
  readonly resourceOwner?: ResourceOwner;
  readonly libraryFilter?: DataAutomationLibraryFilter;
};

export const DocumentCustomOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fallbackBlueprints: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BlueprintItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "DocumentCustomOutputConfiguration" }),
  );

export type DocumentCustomOutputConfiguration = {
  readonly fallbackBlueprints?: ReadonlyArray<BlueprintItem>;
};

export const ListBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern),
      ),
    ),
    resourceOwner: Schema_optionalKey(optionalRestJsonMember(ResourceOwner)),
    blueprintStageFilter: Schema_optionalKey(
      optionalRestJsonMember(BlueprintStageFilter),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    projectFilter: Schema_optionalKey(
      optionalRestJsonMember(DataAutomationProjectFilter),
    ),
  }),
);

export type ListBlueprintsRequest = {
  readonly blueprintArn?: typeof Schema_String.Type;
  readonly resourceOwner?: ResourceOwner;
  readonly blueprintStageFilter?: BlueprintStageFilter;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly projectFilter?: DataAutomationProjectFilter;
};

export const ListDataAutomationLibrariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      projectFilter: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectFilter),
      ),
    }),
  );

export type ListDataAutomationLibrariesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly projectFilter?: DataAutomationProjectFilter;
};

export const ListDataAutomationProjectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projects: Schema_Array(DataAutomationProjectSummary),
      nextToken: Schema_optionalKey(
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

export type ListDataAutomationProjectsResponseContent = {
  readonly projects: ReadonlyArray<DataAutomationProjectSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DataAutomationLibrary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    libraryArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    libraryName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    libraryDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    status: DataAutomationLibraryStatus,
    entityTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EntityTypeInfo)),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    kmsEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(KmsEncryptionContext),
    ),
  }).annotate({ identifier: "DataAutomationLibrary" }),
);

export type DataAutomationLibrary = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly libraryName: typeof Schema_String.Type;
  readonly libraryDescription?: typeof Schema_String.Type;
  readonly status: DataAutomationLibraryStatus;
  readonly entityTypes?: ReadonlyArray<EntityTypeInfo>;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly kmsEncryptionContext?: KmsEncryptionContext;
};

export const CreateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    type: Type,
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
    schema: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100000),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateBlueprintRequest = {
  readonly blueprintName: typeof Schema_String.Type;
  readonly type: Type;
  readonly blueprintStage?: BlueprintStage;
  readonly schema: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateDataAutomationLibraryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
      libraryDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateDataAutomationLibraryRequest = {
  readonly libraryName: typeof Schema_String.Type;
  readonly libraryDescription?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
};

export const UpdateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    schema: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100000),
    ),
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
  }),
);

export type UpdateBlueprintRequest = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly schema: typeof Schema_String.Type;
  readonly blueprintStage?: BlueprintStage;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const GetBlueprintOptimizationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(BlueprintOptimizationJobStatus),
      ),
      errorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      outputConfiguration: Schema_optionalKey(
        optionalRestJsonMember(BlueprintOptimizationOutputConfiguration),
      ),
    }),
  );

export type GetBlueprintOptimizationStatusResponseContent = {
  readonly status?: BlueprintOptimizationJobStatus;
  readonly errorType?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly outputConfiguration?: BlueprintOptimizationOutputConfiguration;
};

export const InvokeBlueprintOptimizationAsyncRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      blueprint: BlueprintOptimizationObject,
      samples: Schema_Array(BlueprintOptimizationSample),
      outputConfiguration: BlueprintOptimizationOutputConfiguration,
      dataAutomationProfileArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type InvokeBlueprintOptimizationAsyncRequest = {
  readonly blueprint: BlueprintOptimizationObject;
  readonly samples: ReadonlyArray<BlueprintOptimizationSample>;
  readonly outputConfiguration: BlueprintOptimizationOutputConfiguration;
  readonly dataAutomationProfileArn: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
};

export const Blueprint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    schema: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100000),
    ),
    type: Type,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
    blueprintName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    blueprintVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    blueprintStage: Schema_optionalKey(optionalRestJsonMember(BlueprintStage)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    kmsEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(KmsEncryptionContext),
    ),
    optimizationSamples: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BlueprintOptimizationSample)),
    ),
    optimizationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Blueprint" }),
);

export type Blueprint = {
  readonly blueprintArn: typeof Schema_String.Type;
  readonly schema: typeof Schema_String.Type;
  readonly type: Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly blueprintName: typeof Schema_String.Type;
  readonly blueprintVersion?: typeof Schema_String.Type;
  readonly blueprintStage?: BlueprintStage;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly kmsEncryptionContext?: KmsEncryptionContext;
  readonly optimizationSamples?: ReadonlyArray<BlueprintOptimizationSample>;
  readonly optimizationTime?: typeof Schema_String.Type;
};

export const GetDataAutomationLibraryIngestionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      job: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationLibraryIngestionJob),
      ),
    }),
  );

export type GetDataAutomationLibraryIngestionJobResponseContent = {
  readonly job?: DataAutomationLibraryIngestionJob;
};

export const ListDataAutomationLibraryIngestionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataAutomationLibraryIngestionJobSummary),
        ),
      ),
      nextToken: Schema_optionalKey(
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

export type ListDataAutomationLibraryIngestionJobsResponseContent = {
  readonly jobs?: ReadonlyArray<DataAutomationLibraryIngestionJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DataAutomationLibraryEntitySummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          vocabulary: VocabularyEntitySummary,
        }).annotate({ title: "vocabulary" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DataAutomationLibraryEntitySummary" }),
  );

export type DataAutomationLibraryEntitySummary = {
  readonly vocabulary: VocabularyEntitySummary;
};

export const EntityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        vocabulary: VocabularyEntity,
      }).annotate({ title: "vocabulary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntityDetails" }),
);

export type EntityDetails = {
  readonly vocabulary: VocabularyEntity;
};

export const UpsertEntityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        vocabulary: VocabularyEntityInfo,
      }).annotate({ title: "vocabulary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpsertEntityInfo" }),
);

export type UpsertEntityInfo = {
  readonly vocabulary: VocabularyEntityInfo;
};

export const TranscriptConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    speakerLabeling: Schema_optionalKey(
      optionalRestJsonMember(SpeakerLabelingConfiguration),
    ),
    channelLabeling: Schema_optionalKey(
      optionalRestJsonMember(ChannelLabelingConfiguration),
    ),
  }).annotate({ identifier: "TranscriptConfiguration" }),
);

export type TranscriptConfiguration = {
  readonly speakerLabeling?: SpeakerLabelingConfiguration;
  readonly channelLabeling?: ChannelLabelingConfiguration;
};

export const DocumentStandardExtraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    granularity: DocumentExtractionGranularity,
    boundingBox: DocumentBoundingBox,
  }).annotate({ identifier: "DocumentStandardExtraction" }),
);

export type DocumentStandardExtraction = {
  readonly granularity: DocumentExtractionGranularity;
  readonly boundingBox: DocumentBoundingBox;
};

export const DocumentOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textFormat: DocumentOutputTextFormat,
    additionalFileFormat: DocumentOutputAdditionalFileFormat,
  }).annotate({ identifier: "DocumentOutputFormat" }),
);

export type DocumentOutputFormat = {
  readonly textFormat: DocumentOutputTextFormat;
  readonly additionalFileFormat: DocumentOutputAdditionalFileFormat;
};

export const ImageStandardExtraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    category: ImageExtractionCategory,
    boundingBox: ImageBoundingBox,
  }).annotate({ identifier: "ImageStandardExtraction" }),
);

export type ImageStandardExtraction = {
  readonly category: ImageExtractionCategory;
  readonly boundingBox: ImageBoundingBox;
};

export const VideoStandardExtraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    category: VideoExtractionCategory,
    boundingBox: VideoBoundingBox,
  }).annotate({ identifier: "VideoStandardExtraction" }),
);

export type VideoStandardExtraction = {
  readonly category: VideoExtractionCategory;
  readonly boundingBox: VideoBoundingBox;
};

export const SensitiveDataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectionMode: SensitiveDataDetectionMode,
    detectionScope: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SensitiveDataDetectionScopeType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    piiEntitiesConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PIIEntitiesConfiguration),
    ),
  }).annotate({ identifier: "SensitiveDataConfiguration" }),
);

export type SensitiveDataConfiguration = {
  readonly detectionMode: SensitiveDataDetectionMode;
  readonly detectionScope?: ReadonlyArray<SensitiveDataDetectionScopeType>;
  readonly piiEntitiesConfiguration?: PIIEntitiesConfiguration;
};

export const CustomOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BlueprintItem)),
    ),
    document: Schema_optionalKey(
      optionalRestJsonMember(DocumentCustomOutputConfiguration),
    ),
  }).annotate({ identifier: "CustomOutputConfiguration" }),
);

export type CustomOutputConfiguration = {
  readonly blueprints?: ReadonlyArray<BlueprintItem>;
  readonly document?: DocumentCustomOutputConfiguration;
};

export const GetDataAutomationLibraryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      library: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationLibrary),
      ),
    }),
  );

export type GetDataAutomationLibraryResponseContent = {
  readonly library?: DataAutomationLibrary;
};

export const CreateBlueprintResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      blueprint: Blueprint,
    }),
);

export type CreateBlueprintResponseContent = {
  readonly blueprint: Blueprint;
};

export const CreateBlueprintVersionResponseContent =
  CreateBlueprintResponseContent;

export type CreateBlueprintVersionResponseContent = {
  readonly blueprint: Blueprint;
};

export const GetBlueprintResponseContent = CreateBlueprintResponseContent;

export type GetBlueprintResponseContent = {
  readonly blueprint: Blueprint;
};

export const UpdateBlueprintResponseContent = CreateBlueprintResponseContent;

export type UpdateBlueprintResponseContent = {
  readonly blueprint: Blueprint;
};

export const ListDataAutomationLibraryEntitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataAutomationLibraryEntitySummary),
        ),
      ),
      nextToken: Schema_optionalKey(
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

export type ListDataAutomationLibraryEntitiesResponseContent = {
  readonly entities?: ReadonlyArray<DataAutomationLibraryEntitySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetDataAutomationLibraryEntityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entity: Schema_optionalKey(optionalRestJsonMember(EntityDetails)),
    }),
  );

export type GetDataAutomationLibraryEntityResponseContent = {
  readonly entity?: EntityDetails;
};

export const InlinePayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        upsertEntitiesInfo: Schema_Array(UpsertEntityInfo).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      }).annotate({ title: "upsertEntitiesInfo" }),
      Schema_Struct({
        deleteEntitiesInfo: DeleteEntitiesInfo,
      }).annotate({ title: "deleteEntitiesInfo" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InlinePayload" }),
);

export type InlinePayload =
  | {
      readonly upsertEntitiesInfo: ReadonlyArray<UpsertEntityInfo>;
    }
  | {
      readonly deleteEntitiesInfo: DeleteEntitiesInfo;
    };

export const AudioExtractionCategoryTypeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      transcript: Schema_optionalKey(
        optionalRestJsonMember(TranscriptConfiguration),
      ),
    }).annotate({ identifier: "AudioExtractionCategoryTypeConfiguration" }),
  );

export type AudioExtractionCategoryTypeConfiguration = {
  readonly transcript?: TranscriptConfiguration;
};

export const DocumentStandardOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(DocumentStandardExtraction),
      ),
      generativeField: Schema_optionalKey(
        optionalRestJsonMember(DocumentStandardGenerativeField),
      ),
      outputFormat: Schema_optionalKey(
        optionalRestJsonMember(DocumentOutputFormat),
      ),
    }).annotate({ identifier: "DocumentStandardOutputConfiguration" }),
  );

export type DocumentStandardOutputConfiguration = {
  readonly extraction?: DocumentStandardExtraction;
  readonly generativeField?: DocumentStandardGenerativeField;
  readonly outputFormat?: DocumentOutputFormat;
};

export const ImageStandardOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(ImageStandardExtraction),
      ),
      generativeField: Schema_optionalKey(
        optionalRestJsonMember(ImageStandardGenerativeField),
      ),
    }).annotate({ identifier: "ImageStandardOutputConfiguration" }),
  );

export type ImageStandardOutputConfiguration = {
  readonly extraction?: ImageStandardExtraction;
  readonly generativeField?: ImageStandardGenerativeField;
};

export const VideoStandardOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(VideoStandardExtraction),
      ),
      generativeField: Schema_optionalKey(
        optionalRestJsonMember(VideoStandardGenerativeField),
      ),
    }).annotate({ identifier: "VideoStandardOutputConfiguration" }),
  );

export type VideoStandardOutputConfiguration = {
  readonly extraction?: VideoStandardExtraction;
  readonly generativeField?: VideoStandardGenerativeField;
};

export const DocumentOverrideConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      splitter: Schema_optionalKey(
        optionalRestJsonMember(SplitterConfiguration),
      ),
      modalityProcessing: Schema_optionalKey(
        optionalRestJsonMember(ModalityProcessingConfiguration),
      ),
      sensitiveDataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SensitiveDataConfiguration),
      ),
    }).annotate({ identifier: "DocumentOverrideConfiguration" }),
);

export type DocumentOverrideConfiguration = {
  readonly splitter?: SplitterConfiguration;
  readonly modalityProcessing?: ModalityProcessingConfiguration;
  readonly sensitiveDataConfiguration?: SensitiveDataConfiguration;
};

export const ImageOverrideConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modalityProcessing: Schema_optionalKey(
      optionalRestJsonMember(ModalityProcessingConfiguration),
    ),
    sensitiveDataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SensitiveDataConfiguration),
    ),
  }).annotate({ identifier: "ImageOverrideConfiguration" }),
);

export type ImageOverrideConfiguration = {
  readonly modalityProcessing?: ModalityProcessingConfiguration;
  readonly sensitiveDataConfiguration?: SensitiveDataConfiguration;
};

export const VideoOverrideConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modalityProcessing: Schema_optionalKey(
      optionalRestJsonMember(ModalityProcessingConfiguration),
    ),
    sensitiveDataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SensitiveDataConfiguration),
    ),
  }).annotate({ identifier: "VideoOverrideConfiguration" }),
);

export type VideoOverrideConfiguration = {
  readonly modalityProcessing?: ModalityProcessingConfiguration;
  readonly sensitiveDataConfiguration?: SensitiveDataConfiguration;
};

export const AudioOverrideConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modalityProcessing: Schema_optionalKey(
      optionalRestJsonMember(ModalityProcessingConfiguration),
    ),
    languageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AudioLanguageConfiguration),
    ),
    sensitiveDataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SensitiveDataConfiguration),
    ),
  }).annotate({ identifier: "AudioOverrideConfiguration" }),
);

export type AudioOverrideConfiguration = {
  readonly modalityProcessing?: ModalityProcessingConfiguration;
  readonly languageConfiguration?: AudioLanguageConfiguration;
  readonly sensitiveDataConfiguration?: SensitiveDataConfiguration;
};

export const InputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
    inlinePayload: Schema_optionalKey(optionalRestJsonMember(InlinePayload)),
  }).annotate({ identifier: "InputConfiguration" }),
);

export type InputConfiguration = {
  readonly s3Object?: S3Object;
  readonly inlinePayload?: InlinePayload;
};

export const AudioExtractionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: State,
    types: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AudioExtractionCategoryType)),
    ),
    typeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AudioExtractionCategoryTypeConfiguration),
    ),
  }).annotate({ identifier: "AudioExtractionCategory" }),
);

export type AudioExtractionCategory = {
  readonly state: State;
  readonly types?: ReadonlyArray<AudioExtractionCategoryType>;
  readonly typeConfiguration?: AudioExtractionCategoryTypeConfiguration;
};

export const OverrideConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    document: Schema_optionalKey(
      optionalRestJsonMember(DocumentOverrideConfiguration),
    ),
    image: Schema_optionalKey(
      optionalRestJsonMember(ImageOverrideConfiguration),
    ),
    video: Schema_optionalKey(
      optionalRestJsonMember(VideoOverrideConfiguration),
    ),
    audio: Schema_optionalKey(
      optionalRestJsonMember(AudioOverrideConfiguration),
    ),
    modalityRouting: Schema_optionalKey(
      optionalRestJsonMember(ModalityRoutingConfiguration),
    ),
  }).annotate({ identifier: "OverrideConfiguration" }),
);

export type OverrideConfiguration = {
  readonly document?: DocumentOverrideConfiguration;
  readonly image?: ImageOverrideConfiguration;
  readonly video?: VideoOverrideConfiguration;
  readonly audio?: AudioOverrideConfiguration;
  readonly modalityRouting?: ModalityRoutingConfiguration;
};

export const InvokeDataAutomationLibraryIngestionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      libraryArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      inputConfiguration: InputConfiguration,
      entityType: EntityType,
      operationType: LibraryIngestionJobOperationType,
      outputConfiguration: OutputConfiguration,
      notificationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfiguration),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type InvokeDataAutomationLibraryIngestionJobRequest = {
  readonly libraryArn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly inputConfiguration: InputConfiguration;
  readonly entityType: EntityType;
  readonly operationType: LibraryIngestionJobOperationType;
  readonly outputConfiguration: OutputConfiguration;
  readonly notificationConfiguration?: NotificationConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
};

export const AudioStandardExtraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    category: AudioExtractionCategory,
  }).annotate({ identifier: "AudioStandardExtraction" }),
);

export type AudioStandardExtraction = {
  readonly category: AudioExtractionCategory;
};

export const AudioStandardOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(AudioStandardExtraction),
      ),
      generativeField: Schema_optionalKey(
        optionalRestJsonMember(AudioStandardGenerativeField),
      ),
    }).annotate({ identifier: "AudioStandardOutputConfiguration" }),
  );

export type AudioStandardOutputConfiguration = {
  readonly extraction?: AudioStandardExtraction;
  readonly generativeField?: AudioStandardGenerativeField;
};

export const StandardOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      document: Schema_optionalKey(
        optionalRestJsonMember(DocumentStandardOutputConfiguration),
      ),
      image: Schema_optionalKey(
        optionalRestJsonMember(ImageStandardOutputConfiguration),
      ),
      video: Schema_optionalKey(
        optionalRestJsonMember(VideoStandardOutputConfiguration),
      ),
      audio: Schema_optionalKey(
        optionalRestJsonMember(AudioStandardOutputConfiguration),
      ),
    }).annotate({ identifier: "StandardOutputConfiguration" }),
);

export type StandardOutputConfiguration = {
  readonly document?: DocumentStandardOutputConfiguration;
  readonly image?: ImageStandardOutputConfiguration;
  readonly video?: VideoStandardOutputConfiguration;
  readonly audio?: AudioStandardOutputConfiguration;
};

export const CreateDataAutomationProjectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
      projectDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      projectStage: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStage),
      ),
      projectType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<DataAutomationProjectType> =>
              DataAutomationProjectType,
          ).annotate({ default: "ASYNC" }),
        ),
      ),
      standardOutputConfiguration: StandardOutputConfiguration,
      customOutputConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CustomOutputConfiguration),
      ),
      overrideConfiguration: Schema_optionalKey(
        optionalRestJsonMember(OverrideConfiguration),
      ),
      dataAutomationLibraryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationLibraryConfiguration),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateDataAutomationProjectRequest = {
  readonly projectName: typeof Schema_String.Type;
  readonly projectDescription?: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
  readonly projectType?: DataAutomationProjectType;
  readonly standardOutputConfiguration: StandardOutputConfiguration;
  readonly customOutputConfiguration?: CustomOutputConfiguration;
  readonly overrideConfiguration?: OverrideConfiguration;
  readonly dataAutomationLibraryConfiguration?: DataAutomationLibraryConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
};

export const UpdateDataAutomationProjectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      projectStage: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationProjectStage),
      ),
      projectDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      standardOutputConfiguration: StandardOutputConfiguration,
      customOutputConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CustomOutputConfiguration),
      ),
      overrideConfiguration: Schema_optionalKey(
        optionalRestJsonMember(OverrideConfiguration),
      ),
      dataAutomationLibraryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DataAutomationLibraryConfiguration),
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
    }),
  );

export type UpdateDataAutomationProjectRequest = {
  readonly projectArn: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
  readonly projectDescription?: typeof Schema_String.Type;
  readonly standardOutputConfiguration: StandardOutputConfiguration;
  readonly customOutputConfiguration?: CustomOutputConfiguration;
  readonly overrideConfiguration?: OverrideConfiguration;
  readonly dataAutomationLibraryConfiguration?: DataAutomationLibraryConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const DataAutomationProject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
    projectName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    projectStage: Schema_optionalKey(
      optionalRestJsonMember(DataAutomationProjectStage),
    ),
    projectType: Schema_optionalKey(
      optionalRestJsonMember(DataAutomationProjectType),
    ),
    projectDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    standardOutputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(StandardOutputConfiguration),
    ),
    customOutputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    overrideConfiguration: Schema_optionalKey(
      optionalRestJsonMember(OverrideConfiguration),
    ),
    dataAutomationLibraryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataAutomationLibraryConfiguration),
    ),
    status: DataAutomationProjectStatus,
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    kmsEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(KmsEncryptionContext),
    ),
  }).annotate({ identifier: "DataAutomationProject" }),
);

export type DataAutomationProject = {
  readonly projectArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly projectName: typeof Schema_String.Type;
  readonly projectStage?: DataAutomationProjectStage;
  readonly projectType?: DataAutomationProjectType;
  readonly projectDescription?: typeof Schema_String.Type;
  readonly standardOutputConfiguration?: StandardOutputConfiguration;
  readonly customOutputConfiguration?: CustomOutputConfiguration;
  readonly overrideConfiguration?: OverrideConfiguration;
  readonly dataAutomationLibraryConfiguration?: DataAutomationLibraryConfiguration;
  readonly status: DataAutomationProjectStatus;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly kmsEncryptionContext?: KmsEncryptionContext;
};

export const GetDataAutomationProjectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      project: DataAutomationProject,
    }),
  );

export type GetDataAutomationProjectResponseContent = {
  readonly project: DataAutomationProject;
};
