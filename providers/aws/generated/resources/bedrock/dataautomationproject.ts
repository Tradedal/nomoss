// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov|-iso|-iso-[a-z]):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):blueprint\\/(bedrock-data-automation-public-[a-zA-Z0-9-_]{1,30}|[a-zA-Z0-9-]{12,36})$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov|-iso|-iso-[a-z]):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):data-automation-project\\/[a-zA-Z0-9-]{12,36}$",
    "u",
  ),
);

const BlueprintStage = Schema.Literals(["DEVELOPMENT", "LIVE"]).annotate({
  description: "Stage of the Blueprint",
  identifier: "BlueprintStage",
});

const BlueprintItem = Schema.Struct({
  BlueprintArn: Schema.String.annotate({
    description: "ARN of a Blueprint",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  BlueprintVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Blueprint Version" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  BlueprintStage: Schema.optionalKey(BlueprintStage),
}).annotate({ identifier: "BlueprintItem" });

const CustomOutputConfiguration = Schema.Struct({
  Blueprints: Schema.optionalKey(Schema.Array(BlueprintItem)),
}).annotate({
  description: "Custom output configuration",
  identifier: "CustomOutputConfiguration",
});

const State = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "State",
});

const SplitterConfiguration = Schema.Struct({
  State: Schema.optionalKey(State),
}).annotate({ identifier: "SplitterConfiguration" });

const ModalityProcessingConfiguration = Schema.Struct({
  State: Schema.optionalKey(State),
}).annotate({ identifier: "ModalityProcessingConfiguration" });

const SensitiveDataDetectionMode = Schema.Literals([
  "DETECTION",
  "DETECTION_AND_REDACTION",
]).annotate({ identifier: "SensitiveDataDetectionMode" });

const SensitiveDataDetectionScope = Schema.Literals([
  "STANDARD",
  "CUSTOM",
]).annotate({ identifier: "SensitiveDataDetectionScope" });

const ResourceInputItems = Schema.Array(SensitiveDataDetectionScope);

const PIIEntityTypes = Schema.Literals([
  "ALL",
  "ADDRESS",
  "AGE",
  "NAME",
  "EMAIL",
  "PHONE",
  "USERNAME",
  "PASSWORD",
  "DRIVER_ID",
  "LICENSE_PLATE",
  "VEHICLE_IDENTIFICATION_NUMBER",
  "CREDIT_DEBIT_CARD_CVV",
  "CREDIT_DEBIT_CARD_EXPIRY",
  "CREDIT_DEBIT_CARD_NUMBER",
  "PIN",
  "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
  "SWIFT_CODE",
  "IP_ADDRESS",
  "MAC_ADDRESS",
  "URL",
  "AWS_ACCESS_KEY",
  "AWS_SECRET_KEY",
  "US_BANK_ACCOUNT_NUMBER",
  "US_BANK_ROUTING_NUMBER",
  "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
  "US_PASSPORT_NUMBER",
  "US_SOCIAL_SECURITY_NUMBER",
  "CA_HEALTH_NUMBER",
  "CA_SOCIAL_INSURANCE_NUMBER",
  "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
  "UK_NATIONAL_INSURANCE_NUMBER",
  "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
]).annotate({ identifier: "PIIEntityTypes" });

const ResourceInputItems_1 = Schema.Array(PIIEntityTypes);

const PIIRedactionMaskMode = Schema.Literals(["PII", "ENTITY_TYPE"]).annotate({
  identifier: "PIIRedactionMaskMode",
});

const PIIEntitiesConfiguration = Schema.StructWithRest(
  Schema.Struct({
    PiiEntityTypes: Schema.optionalKey(ResourceInputItems_1),
    RedactionMaskMode: Schema.optionalKey(PIIRedactionMaskMode),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "PIIEntitiesConfiguration" });

const SensitiveDataConfiguration = Schema.StructWithRest(
  Schema.Struct({
    DetectionMode: Schema.optionalKey(SensitiveDataDetectionMode),
    DetectionScope: Schema.optionalKey(ResourceInputItems),
    PiiEntitiesConfiguration: Schema.optionalKey(PIIEntitiesConfiguration),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SensitiveDataConfiguration" });

const DocumentOverrideConfiguration = Schema.Struct({
  Splitter: Schema.optionalKey(SplitterConfiguration),
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration),
}).annotate({ identifier: "DocumentOverrideConfiguration" });

const Language = Schema.Literals([
  "EN",
  "DE",
  "ES",
  "FR",
  "IT",
  "PT",
  "JA",
  "KO",
  "CN",
  "TW",
  "HK",
]).annotate({ identifier: "Language" });

const AudioGenerativeOutputLanguage = Schema.Literals([
  "DEFAULT",
  "EN",
]).annotate({ identifier: "AudioGenerativeOutputLanguage" });

const AudioLanguageConfiguration = Schema.Struct({
  InputLanguages: Schema.optionalKey(Schema.Array(Language)),
  GenerativeOutputLanguage: Schema.optionalKey(AudioGenerativeOutputLanguage),
  IdentifyMultipleLanguages: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AudioLanguageConfiguration" });

const AudioOverrideConfiguration = Schema.Struct({
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  LanguageConfiguration: Schema.optionalKey(AudioLanguageConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration),
}).annotate({ identifier: "AudioOverrideConfiguration" });

const VideoOverrideConfiguration = Schema.Struct({
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration),
}).annotate({ identifier: "VideoOverrideConfiguration" });

const ImageOverrideConfiguration = Schema.Struct({
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration),
}).annotate({ identifier: "ImageOverrideConfiguration" });

const DesiredModality = Schema.Literals([
  "DOCUMENT",
  "IMAGE",
  "VIDEO",
  "AUDIO",
]).annotate({ identifier: "DesiredModality" });

const ModalityRoutingConfiguration = Schema.Struct({
  jpeg: Schema.optionalKey(DesiredModality),
  png: Schema.optionalKey(DesiredModality),
  mp4: Schema.optionalKey(DesiredModality),
  mov: Schema.optionalKey(DesiredModality),
}).annotate({
  description: "Modality routing configuration",
  identifier: "ModalityRoutingConfiguration",
});

const OverrideConfiguration = Schema.Struct({
  Document: Schema.optionalKey(DocumentOverrideConfiguration),
  Audio: Schema.optionalKey(AudioOverrideConfiguration),
  Video: Schema.optionalKey(VideoOverrideConfiguration),
  Image: Schema.optionalKey(ImageOverrideConfiguration),
  ModalityRouting: Schema.optionalKey(ModalityRoutingConfiguration),
}).annotate({
  description: "Override configuration",
  identifier: "OverrideConfiguration",
});

const ResourceInputAlternatives = Schema.Literals(["ASYNC", "SYNC"]).annotate({
  description: "Type of the DataAutomationProject - Sync or Async",
});

const DocumentExtractionGranularityType = Schema.Literals([
  "DOCUMENT",
  "PAGE",
  "ELEMENT",
  "WORD",
  "LINE",
]).annotate({ identifier: "DocumentExtractionGranularityType" });

const DocumentExtractionGranularity = Schema.Struct({
  Types: Schema.optionalKey(
    Schema.Array(DocumentExtractionGranularityType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "DocumentExtractionGranularity" });

const DocumentBoundingBox = Schema.Struct({ State: State }).annotate({
  identifier: "DocumentBoundingBox",
});

const DocumentStandardExtraction = Schema.Struct({
  Granularity: DocumentExtractionGranularity,
  BoundingBox: DocumentBoundingBox,
}).annotate({ identifier: "DocumentStandardExtraction" });

const DocumentStandardGenerativeField = Schema.Struct({
  State: State,
}).annotate({ identifier: "DocumentStandardGenerativeField" });

const DocumentOutputTextFormatType = Schema.Literals([
  "PLAIN_TEXT",
  "MARKDOWN",
  "HTML",
  "CSV",
]).annotate({ identifier: "DocumentOutputTextFormatType" });

const DocumentOutputTextFormat = Schema.Struct({
  Types: Schema.optionalKey(
    Schema.Array(DocumentOutputTextFormatType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "DocumentOutputTextFormat" });

const DocumentOutputAdditionalFileFormat = Schema.Struct({
  State: State,
}).annotate({ identifier: "DocumentOutputAdditionalFileFormat" });

const DocumentOutputFormat = Schema.Struct({
  TextFormat: DocumentOutputTextFormat,
  AdditionalFileFormat: DocumentOutputAdditionalFileFormat,
}).annotate({ identifier: "DocumentOutputFormat" });

const DocumentStandardOutputConfiguration = Schema.Struct({
  Extraction: Schema.optionalKey(DocumentStandardExtraction),
  GenerativeField: Schema.optionalKey(DocumentStandardGenerativeField),
  OutputFormat: Schema.optionalKey(DocumentOutputFormat),
}).annotate({ identifier: "DocumentStandardOutputConfiguration" });

const ImageExtractionCategoryType = Schema.Literals([
  "CONTENT_MODERATION",
  "TEXT_DETECTION",
  "LOGOS",
]).annotate({ identifier: "ImageExtractionCategoryType" });

const ImageExtractionCategory = Schema.Struct({
  State: State,
  Types: Schema.optionalKey(
    Schema.Array(ImageExtractionCategoryType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ImageExtractionCategory" });

const ImageBoundingBox = Schema.Struct({ State: State }).annotate({
  identifier: "ImageBoundingBox",
});

const ImageStandardExtraction = Schema.Struct({
  Category: ImageExtractionCategory,
  BoundingBox: ImageBoundingBox,
}).annotate({ identifier: "ImageStandardExtraction" });

const ImageStandardGenerativeFieldType = Schema.Literals([
  "IMAGE_SUMMARY",
  "IAB",
]).annotate({ identifier: "ImageStandardGenerativeFieldType" });

const ImageStandardGenerativeField = Schema.Struct({
  State: State,
  Types: Schema.optionalKey(
    Schema.Array(ImageStandardGenerativeFieldType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ImageStandardGenerativeField" });

const ImageStandardOutputConfiguration = Schema.Struct({
  Extraction: Schema.optionalKey(ImageStandardExtraction),
  GenerativeField: Schema.optionalKey(ImageStandardGenerativeField),
}).annotate({ identifier: "ImageStandardOutputConfiguration" });

const VideoExtractionCategoryType = Schema.Literals([
  "CONTENT_MODERATION",
  "TEXT_DETECTION",
  "TRANSCRIPT",
  "LOGOS",
]).annotate({ identifier: "VideoExtractionCategoryType" });

const VideoExtractionCategory = Schema.Struct({
  State: State,
  Types: Schema.optionalKey(
    Schema.Array(VideoExtractionCategoryType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "VideoExtractionCategory" });

const VideoBoundingBox = Schema.Struct({ State: State }).annotate({
  identifier: "VideoBoundingBox",
});

const VideoStandardExtraction = Schema.Struct({
  Category: VideoExtractionCategory,
  BoundingBox: VideoBoundingBox,
}).annotate({ identifier: "VideoStandardExtraction" });

const VideoStandardGenerativeFieldType = Schema.Literals([
  "VIDEO_SUMMARY",
  "IAB",
  "CHAPTER_SUMMARY",
]).annotate({ identifier: "VideoStandardGenerativeFieldType" });

const VideoStandardGenerativeField = Schema.Struct({
  State: State,
  Types: Schema.optionalKey(
    Schema.Array(VideoStandardGenerativeFieldType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "VideoStandardGenerativeField" });

const VideoStandardOutputConfiguration = Schema.Struct({
  Extraction: Schema.optionalKey(VideoStandardExtraction),
  GenerativeField: Schema.optionalKey(VideoStandardGenerativeField),
}).annotate({ identifier: "VideoStandardOutputConfiguration" });

const AudioExtractionCategoryType = Schema.Literals([
  "AUDIO_CONTENT_MODERATION",
  "TRANSCRIPT",
  "TOPIC_CONTENT_MODERATION",
]).annotate({ identifier: "AudioExtractionCategoryType" });

const SpeakerLabelingConfiguration = Schema.Struct({ State: State }).annotate({
  identifier: "SpeakerLabelingConfiguration",
});

const ChannelLabelingConfiguration = Schema.Struct({ State: State }).annotate({
  identifier: "ChannelLabelingConfiguration",
});

const TranscriptConfiguration = Schema.Struct({
  SpeakerLabeling: Schema.optionalKey(SpeakerLabelingConfiguration),
  ChannelLabeling: Schema.optionalKey(ChannelLabelingConfiguration),
}).annotate({ identifier: "TranscriptConfiguration" });

const AudioExtractionCategoryTypeConfiguration = Schema.Struct({
  Transcript: Schema.optionalKey(TranscriptConfiguration),
}).annotate({ identifier: "AudioExtractionCategoryTypeConfiguration" });

const AudioExtractionCategory = Schema.Struct({
  State: State,
  Types: Schema.optionalKey(
    Schema.Array(AudioExtractionCategoryType).check(Schema.isUnique()),
  ),
  TypeConfiguration: Schema.optionalKey(
    AudioExtractionCategoryTypeConfiguration,
  ),
}).annotate({ identifier: "AudioExtractionCategory" });

const AudioStandardExtraction = Schema.Struct({
  Category: AudioExtractionCategory,
}).annotate({ identifier: "AudioStandardExtraction" });

const AudioStandardGenerativeFieldType = Schema.Literals([
  "AUDIO_SUMMARY",
  "IAB",
  "TOPIC_SUMMARY",
]).annotate({ identifier: "AudioStandardGenerativeFieldType" });

const AudioStandardGenerativeField = Schema.Struct({
  State: State,
  Types: Schema.optionalKey(
    Schema.Array(AudioStandardGenerativeFieldType).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "AudioStandardGenerativeField" });

const AudioStandardOutputConfiguration = Schema.Struct({
  Extraction: Schema.optionalKey(AudioStandardExtraction),
  GenerativeField: Schema.optionalKey(AudioStandardGenerativeField),
}).annotate({ identifier: "AudioStandardOutputConfiguration" });

const StandardOutputConfiguration = Schema.Struct({
  Document: Schema.optionalKey(DocumentStandardOutputConfiguration),
  Image: Schema.optionalKey(ImageStandardOutputConfiguration),
  Video: Schema.optionalKey(VideoStandardOutputConfiguration),
  Audio: Schema.optionalKey(AudioStandardOutputConfiguration),
}).annotate({
  description: "Standard output configuration",
  identifier: "StandardOutputConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Key for the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({ description: "Value for the tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({ description: "List of Tags" })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

const DataAutomationProjectStage = Schema.Literals([
  "DEVELOPMENT",
  "LIVE",
]).annotate({
  description: "Stage of the Project",
  identifier: "DataAutomationProjectStage",
});

const DataAutomationProjectStatus = Schema.Literals([
  "COMPLETED",
  "IN_PROGRESS",
  "FAILED",
]).annotate({ identifier: "DataAutomationProjectStatus" });

const PIIEntitiesConfiguration_1 = Schema.StructWithRest(
  Schema.Struct({
    PiiEntityTypes: Schema.optionalKey(ResourceInputItems_1),
    RedactionMaskMode: Schema.optionalKey(PIIRedactionMaskMode),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PIIEntitiesConfiguration_1" });

const SensitiveDataConfiguration_1 = Schema.StructWithRest(
  Schema.Struct({
    DetectionMode: Schema.optionalKey(SensitiveDataDetectionMode),
    DetectionScope: Schema.optionalKey(ResourceInputItems),
    PiiEntitiesConfiguration: Schema.optionalKey(PIIEntitiesConfiguration_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SensitiveDataConfiguration_1" });

const DocumentOverrideConfiguration_1 = Schema.Struct({
  Splitter: Schema.optionalKey(SplitterConfiguration),
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration_1),
}).annotate({ identifier: "DocumentOverrideConfiguration_1" });

const AudioOverrideConfiguration_1 = Schema.Struct({
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  LanguageConfiguration: Schema.optionalKey(AudioLanguageConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration_1),
}).annotate({ identifier: "AudioOverrideConfiguration_1" });

const VideoOverrideConfiguration_1 = Schema.Struct({
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration_1),
}).annotate({ identifier: "VideoOverrideConfiguration_1" });

const ImageOverrideConfiguration_1 = Schema.Struct({
  ModalityProcessing: Schema.optionalKey(ModalityProcessingConfiguration),
  SensitiveDataConfiguration: Schema.optionalKey(SensitiveDataConfiguration_1),
}).annotate({ identifier: "ImageOverrideConfiguration_1" });

const OverrideConfiguration_1 = Schema.Struct({
  Document: Schema.optionalKey(DocumentOverrideConfiguration_1),
  Audio: Schema.optionalKey(AudioOverrideConfiguration_1),
  Video: Schema.optionalKey(VideoOverrideConfiguration_1),
  Image: Schema.optionalKey(ImageOverrideConfiguration_1),
  ModalityRouting: Schema.optionalKey(ModalityRoutingConfiguration),
}).annotate({
  description: "Override configuration",
  identifier: "OverrideConfiguration_1",
});

export type AWSDataAutomationProjectProps =
  typeof AWSDataAutomationProjectPropsSchema.Type;

export const AWSDataAutomationProjectResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "dataautomationproject",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ProjectName"], ["ProjectType"]],
    },
    primaryIdentifier: ["/properties/ProjectArn"],
  });

export const AWSDataAutomationProjectPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CustomOutputConfiguration: Schema.optionalKey(CustomOutputConfiguration),
    OverrideConfiguration: Schema.optionalKey(OverrideConfiguration),
    ProjectDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the DataAutomationProject",
      }),
    ),
    ProjectName: Schema.String.annotate({
      description: "Name of the DataAutomationProject",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
    ProjectType: Schema.optionalKey(ResourceInputAlternatives),
    StandardOutputConfiguration: Schema.optionalKey(
      StandardOutputConfiguration,
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({ description: "KMS key identifier" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
      ),
    ),
    KmsEncryptionContext: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_5),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      )
        .check(
          Schema.makeFilter(
            (input: object) =>
              !Object.hasOwn(input, "KmsEncryptionContext") ||
              Object.hasOwn(input, "KmsKeyId"),
          ),
        )
        .annotate({ description: "KMS encryption context" }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSDataAutomationProjectResourceSchema,
);

export type AWSDataAutomationProjectOutputs =
  typeof AWSDataAutomationProjectOutputsSchema.Type;

export const AWSDataAutomationProjectOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  ProjectArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of a DataAutomationProject",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  ProjectStage: Schema.optionalKey(DataAutomationProjectStage),
  Status: Schema.optionalKey(DataAutomationProjectStatus),
});

export type AWSDataAutomationProjectRequest =
  typeof AWSDataAutomationProjectRequestSchema.Type;

export const AWSDataAutomationProjectRequestSchema = Schema.Struct({
  CustomOutputConfiguration: Schema.optionalKey(CustomOutputConfiguration),
  OverrideConfiguration: Schema.optionalKey(OverrideConfiguration_1),
  ProjectDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the DataAutomationProject",
    }),
  ),
  ProjectName: Schema.String.annotate({
    description: "Name of the DataAutomationProject",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  ProjectType: Schema.optionalKey(ResourceInputAlternatives),
  StandardOutputConfiguration: Schema.optionalKey(StandardOutputConfiguration),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: "KMS key identifier" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  KmsEncryptionContext: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_5), Schema.String)
      .check(
        Schema.makeFilter(
          (input: object) =>
            !Object.hasOwn(input, "KmsEncryptionContext") ||
            Object.hasOwn(input, "KmsKeyId"),
        ),
      )
      .annotate({ description: "KMS encryption context" }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSDataAutomationProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataAutomationProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("dataautomationproject"),
});

/**
 * The AWSDataAutomationProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataAutomationProjectResource<
  Props = AWSDataAutomationProjectProps,
> extends ResourceDeclaration<
  typeof AWSDataAutomationProjectResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSDataAutomationProjectOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSDataAutomationProjectOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The ProjectArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectArn() {
    return this.readOutput(
      "ProjectArn",
      Schema.requiredKey(
        AWSDataAutomationProjectOutputsSchema.fields.ProjectArn,
      ),
    );
  }
  /**
   * The ProjectStage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectStage() {
    return this.readOutput(
      "ProjectStage",
      Schema.requiredKey(
        AWSDataAutomationProjectOutputsSchema.fields.ProjectStage,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDataAutomationProjectOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDataAutomationProjectOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataAutomationProjectOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataAutomationProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataAutomationProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataAutomationProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataAutomationProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataAutomationProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataAutomationProjectResource(fields);
}

/**
 * The AWSDataAutomationProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataAutomationProject = Effect.fn("AWSDataAutomationProject")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataAutomationProjectProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDataAutomationProjectPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataAutomationProjectResourceTypeSchema,
      {
        propsSchema: AWSDataAutomationProjectPropsSchema,
        requestSchema: AWSDataAutomationProjectRequestSchema,
        outputsSchema: AWSDataAutomationProjectOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataAutomationProjectResource =
      createAWSDataAutomationProjectDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
