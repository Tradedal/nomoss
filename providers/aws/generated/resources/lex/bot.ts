// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role\\/.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?)+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z-]*:secretsmanager:[a-z0-9-]{1,20}:[0-9]{12}:secret:[A-Za-z0-9/_+=.@-]{1,512}-[A-Za-z0-9]{6}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9-_]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\.\\-!\\*_'\\(\\)a-zA-Z0-9][\\.\\-!\\*_'\\(\\)\\/a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[A-D0-9#*]{1}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^(Initial|Retry1|Retry2|Retry3|Retry4|Retry5)$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("[0-9A-Za-z_\\-\\s\\(\\)]+", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:kendra:[a-z]+-(?:[a-z]+-)*[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w\\-]+:s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]+$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:lex:[a-z]+-(?:[a-z]+-)*[0-9]:[0-9]{12}:bot\\/[0-9a-zA-Z]+$",
    "u",
  ),
);

const Description = Schema.String.annotate({
  description: "A description of the resource",
}).check(
  Schema.isMaxCodePoints(2000).annotate({
    expected: "a string with at most 2000 code points",
    identifier: "Description",
  }),
);

const ResourceInputProperties = Schema.Struct({ Enabled: Schema.Boolean });

const RoleArn = Schema.String.check(
  Schema.isMinCodePoints(32),
  Schema.isMaxCodePoints(2048),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role\\/.*$",
    identifier: "RoleArn",
  }),
);

const Name = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^([0-9a-zA-Z][_-]?)+$",
    identifier: "Name",
  }),
);

const Tag = Schema.Struct({
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMaxLength(200),
  Schema.isUnique(),
);

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMaxLength(200),
  Schema.isUnique(),
);

const ConfidenceThreshold = Schema.Finite.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1).annotate({
    expected: "a value less than or equal to 1",
    identifier: "ConfidenceThreshold",
  }),
);

const LocaleId = Schema.String.annotate({ identifier: "LocaleId" });

const BedrockModelSpecification = Schema.Struct({
  ModelArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(5000),
  ),
  BedrockTraceStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]),
  ),
  BedrockModelCustomPrompt: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(5000)),
  ),
  BedrockGuardrailConfiguration: Schema.optionalKey(
    Schema.Struct({
      BedrockGuardrailVersion: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(5000),
        ),
      ),
      BedrockGuardrailIdentifier: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(5000),
        ),
      ),
    }),
  ),
}).annotate({ identifier: "BedrockModelSpecification" });

const IntentDisambiguationSettings = Schema.Struct({
  MaxDisambiguationIntents: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(5),
    ),
  ),
  Enabled: Schema.Boolean,
  CustomDisambiguationMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
}).annotate({ identifier: "IntentDisambiguationSettings" });

const GenerativeAISettings = Schema.Struct({
  RuntimeSettings: Schema.optionalKey(
    Schema.Struct({
      SlotResolutionImprovementSpecification: Schema.optionalKey(
        Schema.Struct({
          Enabled: Schema.Boolean,
          BedrockModelSpecification: Schema.optionalKey(
            BedrockModelSpecification,
          ),
        }),
      ),
      NluImprovementSpecification: Schema.optionalKey(
        Schema.Struct({
          AssistedNluMode: Schema.optionalKey(
            Schema.Literals(["Primary", "Fallback"]),
          ),
          IntentDisambiguationSettings: Schema.optionalKey(
            IntentDisambiguationSettings,
          ),
          Enabled: Schema.Boolean,
        }),
      ),
    }),
  ),
  BuildtimeSettings: Schema.optionalKey(
    Schema.Struct({
      DescriptiveBotBuilderSpecification: Schema.optionalKey(
        Schema.Struct({
          Enabled: Schema.Boolean,
          BedrockModelSpecification: Schema.optionalKey(
            BedrockModelSpecification,
          ),
        }),
      ),
      SampleUtteranceGenerationSpecification: Schema.optionalKey(
        Schema.Struct({
          Enabled: Schema.Boolean,
          BedrockModelSpecification: Schema.optionalKey(
            BedrockModelSpecification,
          ),
        }),
      ),
    }),
  ),
}).annotate({ identifier: "GenerativeAISettings" });

const CustomVocabularyItem = Schema.Struct({
  DisplayAs: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  Phrase: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  Weight: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(3),
    ),
  ),
}).annotate({ identifier: "CustomVocabularyItem" });

const CustomVocabularyItems = Schema.Array(CustomVocabularyItem).check(
  Schema.isMaxLength(500),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "CustomVocabularyItems",
  }),
);

const CustomVocabulary = Schema.Struct({
  CustomVocabularyItems: CustomVocabularyItems,
}).annotate({ identifier: "CustomVocabulary" });

const SpeechModelPreference = Schema.Literals([
  "Standard",
  "Neural",
  "Deepgram",
  "Advanced",
]).annotate({ identifier: "SpeechModelPreference" });

const SecretsManagerSecretArn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[A-Za-z-]*:secretsmanager:[a-z0-9-]{1,20}:[0-9]{12}:secret:[A-Za-z0-9/_+=.@-]{1,512}-[A-Za-z0-9]{6}$",
    identifier: "SecretsManagerSecretArn",
  }),
);

const DeepgramModelId = Schema.String.check(
  Schema.isMinCodePoints(4),
  Schema.isMaxCodePoints(32),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp [A-Za-z0-9-_]+",
    identifier: "DeepgramModelId",
  }),
);

const DeepgramSpeechModelConfig = Schema.Struct({
  ApiTokenSecretArn: SecretsManagerSecretArn,
  ModelId: Schema.optionalKey(DeepgramModelId),
}).annotate({ identifier: "DeepgramSpeechModelConfig" });

const SpeechModelConfig = Schema.Struct({
  DeepgramConfig: Schema.optionalKey(DeepgramSpeechModelConfig),
}).annotate({ identifier: "SpeechModelConfig" });

const SpeechRecognitionSettings = Schema.Struct({
  SpeechModelPreference: Schema.optionalKey(SpeechModelPreference),
  SpeechModelConfig: Schema.optionalKey(SpeechModelConfig),
}).annotate({ identifier: "SpeechRecognitionSettings" });

const SampleValue = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(140),
  ),
}).annotate({ identifier: "SampleValue" });

const SynonymList = Schema.Array(SampleValue).check(
  Schema.isMaxLength(10000).annotate({
    expected: "a value with a length of at most 10000",
    identifier: "SynonymList",
  }),
);

const SlotTypeValue = Schema.Struct({
  Synonyms: Schema.optionalKey(SynonymList),
  SampleValue: SampleValue,
}).annotate({ identifier: "SlotTypeValue" });

const SlotTypeValues = Schema.Array(SlotTypeValue).check(
  Schema.isMaxLength(10000).annotate({
    expected: "a value with a length of at most 10000",
    identifier: "SlotTypeValues",
  }),
);

const ParentSlotTypeSignature = Schema.String.annotate({
  identifier: "ParentSlotTypeSignature",
});

const AudioRecognitionStrategy = Schema.Literal(
  "UseSlotValuesAsCustomVocabulary",
).annotate({ identifier: "AudioRecognitionStrategy" });

const AdvancedRecognitionSetting = Schema.Struct({
  AudioRecognitionStrategy: Schema.optionalKey(AudioRecognitionStrategy),
}).annotate({ identifier: "AdvancedRecognitionSetting" });

const SlotValueRegexFilter = Schema.Struct({
  Pattern: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
  ),
}).annotate({ identifier: "SlotValueRegexFilter" });

const SlotValueResolutionStrategy = Schema.Literals([
  "ORIGINAL_VALUE",
  "TOP_RESOLUTION",
  "CONCATENATION",
]).annotate({ identifier: "SlotValueResolutionStrategy" });

const SlotValueSelectionSetting = Schema.Struct({
  AdvancedRecognitionSetting: Schema.optionalKey(AdvancedRecognitionSetting),
  RegexFilter: Schema.optionalKey(SlotValueRegexFilter),
  ResolutionStrategy: SlotValueResolutionStrategy,
}).annotate({ identifier: "SlotValueSelectionSetting" });

const SlotTypeName = Schema.String.annotate({ identifier: "SlotTypeName" });

const SlotTypeId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(25),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$",
    identifier: "SlotTypeId",
  }),
);

const SubSlotTypeComposition = Schema.Union(
  [
    Schema.Struct({
      SlotTypeName: Schema.optionalKey(SlotTypeName),
      SlotTypeId: SlotTypeId,
      Name: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_6,
      ),
    }),
    Schema.Struct({
      SlotTypeName: SlotTypeName,
      SlotTypeId: Schema.optionalKey(SlotTypeId),
      Name: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_6,
      ),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SubSlotTypeComposition" });

const CompositeSlotTypeSetting = Schema.Struct({
  SubSlots: Schema.optionalKey(
    Schema.Array(SubSlotTypeComposition).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(6),
      Schema.isUnique(),
    ),
  ),
}).annotate({ identifier: "CompositeSlotTypeSetting" });

const S3BucketName = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$",
    identifier: "S3BucketName",
  }),
);

const S3ObjectKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp [\\.\\-!\\*_'\\(\\)a-zA-Z0-9][\\.\\-!\\*_'\\(\\)\\/a-zA-Z0-9]*$",
    identifier: "S3ObjectKey",
  }),
);

const GrammarSlotTypeSource = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
  S3BucketName: S3BucketName,
  S3ObjectKey: S3ObjectKey,
}).annotate({ identifier: "GrammarSlotTypeSource" });

const GrammarSlotTypeSetting = Schema.Struct({
  Source: Schema.optionalKey(GrammarSlotTypeSource),
}).annotate({ identifier: "GrammarSlotTypeSetting" });

const ExternalSourceSetting = Schema.Struct({
  GrammarSlotTypeSetting: Schema.optionalKey(GrammarSlotTypeSetting),
}).annotate({ identifier: "ExternalSourceSetting" });

const SlotType = Schema.Struct({
  SlotTypeValues: Schema.optionalKey(SlotTypeValues),
  Description: Schema.optionalKey(Description),
  ParentSlotTypeSignature: Schema.optionalKey(ParentSlotTypeSignature),
  ValueSelectionSetting: Schema.optionalKey(SlotValueSelectionSetting),
  CompositeSlotTypeSetting: Schema.optionalKey(CompositeSlotTypeSetting),
  ExternalSourceSetting: Schema.optionalKey(ExternalSourceSetting),
  Name: Name,
}).annotate({ identifier: "SlotType" });

const ResourceInputItems_2 = Schema.Array(SlotType).check(
  Schema.isMaxLength(250),
  Schema.isUnique(),
);

const UnifiedSpeechSettings = Schema.Struct({
  SpeechFoundationModel: Schema.Struct({
    ModelArn: Schema.String,
    VoiceId: Schema.optionalKey(Schema.String),
  }),
}).annotate({ identifier: "UnifiedSpeechSettings" });

const AudioFillerSettings = Schema.Struct({
  Enabled: Schema.Boolean,
  AudioType: Schema.optionalKey(
    Schema.Literals([
      "MELODY_CHIPPER_CHIME",
      "MELODY_CURIOUS_CRAWL",
      "MELODY_RISING_RIPPLE",
      "MELODY_PATIENT_PING",
      "MELODY_PONDERING_PONG",
      "TYPING_KINETIC_KEYS",
      "TYPING_QUIET_QWERTY",
    ]),
  ),
  MinimumPlayDurationInMilliseconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1000),
      Schema.isLessThanOrEqualTo(5000),
    ),
  ),
  ResponseDeliveryDelayInMilliseconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(200),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  StartDelayInMilliseconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(500),
      Schema.isLessThanOrEqualTo(5000),
    ),
  ),
}).annotate({ identifier: "AudioFillerSettings" });

const SpeechDetectionSensitivity = Schema.Literals([
  "Default",
  "HighNoiseTolerance",
  "MaximumNoiseTolerance",
]).annotate({ identifier: "SpeechDetectionSensitivity" });

const QInConnectIntentConfiguration = Schema.Struct({
  QInConnectAssistantConfiguration: Schema.optionalKey(
    Schema.Struct({
      AssistantArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(200),
        resourcePattern_10,
      ),
    }),
  ),
}).annotate({ identifier: "QInConnectIntentConfiguration" });

const ParentIntentSignature = Schema.String.annotate({
  identifier: "ParentIntentSignature",
});

const CustomPayload = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
  ),
}).annotate({ identifier: "CustomPayload" });

const AttachmentTitle = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(250).annotate({
    expected: "a string with at most 250 code points",
    identifier: "AttachmentTitle",
  }),
);

const AttachmentUrl = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(250).annotate({
    expected: "a string with at most 250 code points",
    identifier: "AttachmentUrl",
  }),
);

const Button = Schema.Struct({
  Value: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  Text: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
}).annotate({ identifier: "Button" });

const ImageResponseCard = Schema.Struct({
  Subtitle: Schema.optionalKey(AttachmentTitle),
  Title: AttachmentTitle,
  ImageUrl: Schema.optionalKey(AttachmentUrl),
  Buttons: Schema.optionalKey(
    Schema.Array(Button).check(Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "ImageResponseCard" });

const PlainTextMessage = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
  ),
}).annotate({ identifier: "PlainTextMessage" });

const SSMLMessage = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
  ),
}).annotate({ identifier: "SSMLMessage" });

const Message = Schema.Struct({
  CustomPayload: Schema.optionalKey(CustomPayload),
  ImageResponseCard: Schema.optionalKey(ImageResponseCard),
  PlainTextMessage: Schema.optionalKey(PlainTextMessage),
  SSMLMessage: Schema.optionalKey(SSMLMessage),
}).annotate({ identifier: "Message" });

const MessageGroup = Schema.Struct({
  Message: Message,
  Variations: Schema.optionalKey(
    Schema.Array(Message).check(Schema.isMaxLength(2)),
  ),
}).annotate({ identifier: "MessageGroup" });

const MessageGroupsList = Schema.Array(MessageGroup).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5).annotate({
    expected: "a value with a length of at most 5",
    identifier: "MessageGroupsList",
  }),
);

const ResponseSpecification = Schema.Struct({
  MessageGroupsList: MessageGroupsList,
  AllowInterrupt: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ResponseSpecification" });

const DialogActionType = Schema.Literals([
  "CloseIntent",
  "ConfirmIntent",
  "ElicitIntent",
  "ElicitSlot",
  "StartIntent",
  "FulfillIntent",
  "EndConversation",
  "EvaluateConditional",
  "InvokeDialogCodeHook",
]).annotate({ identifier: "DialogActionType" });

const DialogAction = Schema.Struct({
  Type: DialogActionType,
  SlotToElicit: Schema.optionalKey(Name),
  SuppressNextMessage: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DialogAction" });

const SessionAttribute = Schema.Struct({
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "SessionAttribute" });

const ResourceInputItems_3 = Schema.Array(SessionAttribute);

const SlotShape = Schema.Literals(["Scalar", "List"]).annotate({
  identifier: "SlotShape",
});

const SlotValue = Schema.Struct({
  InterpretedValue: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(202)),
  ),
}).annotate({ identifier: "SlotValue" });

const SlotValues = Schema.Array(
  Schema.suspend((): Schema.Codec<SlotValueOverride_1> => SlotValueOverride_1),
).annotate({ identifier: "SlotValues" });

const SlotValueOverride_1 = Schema.Struct({
  Shape: Schema.optionalKey(SlotShape),
  Value: Schema.optionalKey(SlotValue),
  Values: Schema.optionalKey(SlotValues),
}).annotate({ identifier: "SlotValueOverride_1" });

const SlotValueOverride = Schema.Struct({
  Shape: Schema.optionalKey(SlotShape),
  Value: Schema.optionalKey(SlotValue),
  Values: Schema.optionalKey(SlotValues),
}).annotate({ identifier: "SlotValueOverride" });

const SlotValueOverrideMap = Schema.Struct({
  SlotName: Schema.optionalKey(Name),
  SlotValueOverride: Schema.optionalKey(SlotValueOverride),
}).annotate({ identifier: "SlotValueOverrideMap" });

const IntentOverride = Schema.Struct({
  Slots: Schema.optionalKey(Schema.Array(SlotValueOverrideMap)),
  Name: Schema.optionalKey(Name),
}).annotate({ identifier: "IntentOverride" });

const DialogState = Schema.Struct({
  DialogAction: Schema.optionalKey(DialogAction),
  SessionAttributes: Schema.optionalKey(ResourceInputItems_3),
  Intent: Schema.optionalKey(IntentOverride),
}).annotate({ identifier: "DialogState" });

const DefaultConditionalBranch = Schema.Struct({
  Response: Schema.optionalKey(ResponseSpecification),
  NextStep: Schema.optionalKey(DialogState),
}).annotate({ identifier: "DefaultConditionalBranch" });

const ConditionExpression = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "ConditionExpression",
  }),
);

const Condition = Schema.Struct({
  ExpressionString: ConditionExpression,
}).annotate({ identifier: "Condition" });

const DialogState_1 = Schema.Struct({
  DialogAction: Schema.optionalKey(DialogAction),
  SessionAttributes: Schema.optionalKey(ResourceInputItems_3),
  Intent: Schema.optionalKey(IntentOverride),
}).annotate({ identifier: "DialogState_1" });

const ConditionalBranch = Schema.Struct({
  Condition: Condition,
  Response: Schema.optionalKey(ResponseSpecification),
  Name: Name,
  NextStep: DialogState_1,
}).annotate({ identifier: "ConditionalBranch" });

const ConditionalBranches = Schema.Array(ConditionalBranch).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(4).annotate({
    expected: "a value with a length of at most 4",
    identifier: "ConditionalBranches",
  }),
);

const ConditionalSpecification = Schema.Struct({
  DefaultBranch: DefaultConditionalBranch,
  IsActive: Schema.Boolean,
  ConditionalBranches: ConditionalBranches,
}).annotate({ identifier: "ConditionalSpecification" });

const PostDialogCodeHookInvocationSpecification = Schema.Struct({
  SuccessResponse: Schema.optionalKey(ResponseSpecification),
  FailureConditional: Schema.optionalKey(ConditionalSpecification),
  TimeoutNextStep: Schema.optionalKey(DialogState),
  SuccessConditional: Schema.optionalKey(ConditionalSpecification),
  TimeoutResponse: Schema.optionalKey(ResponseSpecification),
  SuccessNextStep: Schema.optionalKey(DialogState),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  FailureNextStep: Schema.optionalKey(DialogState),
  TimeoutConditional: Schema.optionalKey(ConditionalSpecification),
}).annotate({ identifier: "PostDialogCodeHookInvocationSpecification" });

const DialogCodeHookInvocationSetting = Schema.Struct({
  EnableCodeHookInvocation: Schema.Boolean,
  InvocationLabel: Schema.optionalKey(Name),
  IsActive: Schema.Boolean,
  PostCodeHookSpecification: PostDialogCodeHookInvocationSpecification,
}).annotate({ identifier: "DialogCodeHookInvocationSetting" });

const InitialResponseSetting = Schema.Struct({
  CodeHook: Schema.optionalKey(DialogCodeHookInvocationSetting),
  InitialResponse: Schema.optionalKey(ResponseSpecification),
  Conditional: Schema.optionalKey(ConditionalSpecification),
  NextStep: Schema.optionalKey(DialogState),
}).annotate({ identifier: "InitialResponseSetting" });

const BedrockAgentIntentConfiguration = Schema.Struct({
  BedrockAgentConfiguration: Schema.optionalKey(
    Schema.Struct({
      BedrockAgentId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(5000),
        ),
      ),
      BedrockAgentAliasId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(5000),
        ),
      ),
    }),
  ),
  BedrockAgentIntentKnowledgeBaseConfiguration: Schema.optionalKey(
    Schema.Struct({
      BedrockModelConfiguration: BedrockModelSpecification,
      BedrockKnowledgeBaseArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(5000),
      ),
    }),
  ),
}).annotate({ identifier: "BedrockAgentIntentConfiguration" });

const PostFulfillmentStatusSpecification = Schema.Struct({
  SuccessResponse: Schema.optionalKey(ResponseSpecification),
  FailureConditional: Schema.optionalKey(ConditionalSpecification),
  TimeoutNextStep: Schema.optionalKey(DialogState),
  SuccessConditional: Schema.optionalKey(ConditionalSpecification),
  TimeoutResponse: Schema.optionalKey(ResponseSpecification),
  SuccessNextStep: Schema.optionalKey(DialogState),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  FailureNextStep: Schema.optionalKey(DialogState),
  TimeoutConditional: Schema.optionalKey(ConditionalSpecification),
}).annotate({ identifier: "PostFulfillmentStatusSpecification" });

const FulfillmentUpdateResponseSpecification = Schema.Struct({
  MessageGroups: MessageGroupsList,
  AllowInterrupt: Schema.optionalKey(Schema.Boolean),
  FrequencyInSeconds: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(900),
  ),
}).annotate({ identifier: "FulfillmentUpdateResponseSpecification" });

const FulfillmentStartResponseSpecification = Schema.Struct({
  DelayInSeconds: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(900),
  ),
  MessageGroups: MessageGroupsList,
  AllowInterrupt: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FulfillmentStartResponseSpecification" });

const FulfillmentUpdatesSpecification = Schema.Struct({
  UpdateResponse: Schema.optionalKey(FulfillmentUpdateResponseSpecification),
  Active: Schema.Boolean,
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  StartResponse: Schema.optionalKey(FulfillmentStartResponseSpecification),
}).annotate({ identifier: "FulfillmentUpdatesSpecification" });

const FulfillmentCodeHookSetting = Schema.Struct({
  PostFulfillmentStatusSpecification: Schema.optionalKey(
    PostFulfillmentStatusSpecification,
  ),
  FulfillmentUpdatesSpecification: Schema.optionalKey(
    FulfillmentUpdatesSpecification,
  ),
  IsActive: Schema.optionalKey(Schema.Boolean),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "FulfillmentCodeHookSetting" });

const PromptMaxRetries = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(5).annotate({
    expected: "a value less than or equal to 5",
    identifier: "PromptMaxRetries",
  }),
);

const TextInputSpecification = Schema.Struct({
  StartTimeoutMs: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "TextInputSpecification" });

const AllowedInputTypes = Schema.Struct({
  AllowDTMFInput: Schema.Boolean,
  AllowAudioInput: Schema.Boolean,
}).annotate({ identifier: "AllowedInputTypes" });

const DTMFSpecification = Schema.Struct({
  DeletionCharacter: Schema.String.check(resourcePattern_11),
  EndTimeoutMs: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  EndCharacter: Schema.String.check(resourcePattern_11),
  MaxLength: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1024),
  ),
}).annotate({ identifier: "DTMFSpecification" });

const AudioSpecification = Schema.Struct({
  EndTimeoutMs: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  MaxLengthMs: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "AudioSpecification" });

const AudioAndDTMFInputSpecification = Schema.Struct({
  DTMFSpecification: Schema.optionalKey(DTMFSpecification),
  AudioSpecification: Schema.optionalKey(AudioSpecification),
  StartTimeoutMs: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "AudioAndDTMFInputSpecification" });

const PromptAttemptSpecification = Schema.Struct({
  TextInputSpecification: Schema.optionalKey(TextInputSpecification),
  AllowInterrupt: Schema.optionalKey(Schema.Boolean),
  AllowedInputTypes: AllowedInputTypes,
  AudioAndDTMFInputSpecification: Schema.optionalKey(
    AudioAndDTMFInputSpecification,
  ),
}).annotate({ identifier: "PromptAttemptSpecification" });

const MessageSelectionStrategy = Schema.Literals([
  "Random",
  "Ordered",
]).annotate({ identifier: "MessageSelectionStrategy" });

const PromptSpecification = Schema.Struct({
  MaxRetries: PromptMaxRetries,
  MessageGroupsList: MessageGroupsList,
  PromptAttemptsSpecification: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_12),
      PromptAttemptSpecification,
    ),
  ),
  AllowInterrupt: Schema.optionalKey(Schema.Boolean),
  MessageSelectionStrategy: Schema.optionalKey(MessageSelectionStrategy),
}).annotate({ identifier: "PromptSpecification" });

const ElicitationCodeHookInvocationSetting = Schema.Struct({
  EnableCodeHookInvocation: Schema.Boolean,
  InvocationLabel: Schema.optionalKey(Name),
}).annotate({ identifier: "ElicitationCodeHookInvocationSetting" });

const IntentConfirmationSetting = Schema.Struct({
  PromptSpecification: PromptSpecification,
  ConfirmationResponse: Schema.optionalKey(ResponseSpecification),
  DeclinationConditional: Schema.optionalKey(ConditionalSpecification),
  FailureConditional: Schema.optionalKey(ConditionalSpecification),
  ConfirmationConditional: Schema.optionalKey(ConditionalSpecification),
  IsActive: Schema.optionalKey(Schema.Boolean),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  CodeHook: Schema.optionalKey(DialogCodeHookInvocationSetting),
  DeclinationNextStep: Schema.optionalKey(DialogState),
  ElicitationCodeHook: Schema.optionalKey(ElicitationCodeHookInvocationSetting),
  ConfirmationNextStep: Schema.optionalKey(DialogState),
  FailureNextStep: Schema.optionalKey(DialogState),
  DeclinationResponse: Schema.optionalKey(ResponseSpecification),
}).annotate({ identifier: "IntentConfirmationSetting" });

const StillWaitingResponseTimeout = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(900).annotate({
    expected: "a value less than or equal to 900",
    identifier: "StillWaitingResponseTimeout",
  }),
);

const StillWaitingResponseFrequency = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(300).annotate({
    expected: "a value less than or equal to 300",
    identifier: "StillWaitingResponseFrequency",
  }),
);

const StillWaitingResponseSpecification = Schema.Struct({
  MessageGroupsList: MessageGroupsList,
  TimeoutInSeconds: StillWaitingResponseTimeout,
  AllowInterrupt: Schema.optionalKey(Schema.Boolean),
  FrequencyInSeconds: StillWaitingResponseFrequency,
}).annotate({ identifier: "StillWaitingResponseSpecification" });

const WaitAndContinueSpecification = Schema.Struct({
  WaitingResponse: ResponseSpecification,
  StillWaitingResponse: Schema.optionalKey(StillWaitingResponseSpecification),
  IsActive: Schema.optionalKey(Schema.Boolean),
  ContinueResponse: ResponseSpecification,
}).annotate({ identifier: "WaitAndContinueSpecification" });

const SlotConstraint = Schema.Literals(["Required", "Optional"]).annotate({
  identifier: "SlotConstraint",
});

const SlotCaptureSetting = Schema.Struct({
  CaptureConditional: Schema.optionalKey(ConditionalSpecification),
  FailureConditional: Schema.optionalKey(ConditionalSpecification),
  CaptureResponse: Schema.optionalKey(ResponseSpecification),
  CaptureNextStep: Schema.optionalKey(DialogState),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  CodeHook: Schema.optionalKey(DialogCodeHookInvocationSetting),
  FailureNextStep: Schema.optionalKey(DialogState),
  ElicitationCodeHook: Schema.optionalKey(ElicitationCodeHookInvocationSetting),
}).annotate({ identifier: "SlotCaptureSetting" });

const Utterance = Schema.String.annotate({ identifier: "Utterance" });

const SampleUtterance = Schema.Struct({ Utterance: Utterance }).annotate({
  identifier: "SampleUtterance",
});

const SampleUtterancesList = Schema.Array(SampleUtterance).annotate({
  identifier: "SampleUtterancesList",
});

const SlotDefaultValue = Schema.Struct({
  DefaultValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(202),
  ),
}).annotate({ identifier: "SlotDefaultValue" });

const SlotDefaultValueSpecification = Schema.Struct({
  DefaultValueList: Schema.Array(SlotDefaultValue).check(
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "SlotDefaultValueSpecification" });

const SlotValueElicitationSetting = Schema.Struct({
  PromptSpecification: Schema.optionalKey(PromptSpecification),
  WaitAndContinueSpecification: Schema.optionalKey(
    WaitAndContinueSpecification,
  ),
  SlotConstraint: SlotConstraint,
  SlotCaptureSetting: Schema.optionalKey(SlotCaptureSetting),
  SampleUtterances: Schema.optionalKey(SampleUtterancesList),
  DefaultValueSpecification: Schema.optionalKey(SlotDefaultValueSpecification),
}).annotate({ identifier: "SlotValueElicitationSetting" });

const SubSlotValueElicitationSetting = Schema.Struct({
  PromptSpecification: Schema.optionalKey(PromptSpecification),
  WaitAndContinueSpecification: Schema.optionalKey(
    WaitAndContinueSpecification,
  ),
  SampleUtterances: Schema.optionalKey(SampleUtterancesList),
  DefaultValueSpecification: Schema.optionalKey(SlotDefaultValueSpecification),
}).annotate({ identifier: "SubSlotValueElicitationSetting" });

const Specifications = Schema.Union(
  [
    Schema.Struct({
      SlotTypeName: Schema.optionalKey(SlotTypeName),
      ValueElicitationSetting: SubSlotValueElicitationSetting,
      SlotTypeId: SlotTypeId,
    }),
    Schema.Struct({
      SlotTypeName: SlotTypeName,
      ValueElicitationSetting: SubSlotValueElicitationSetting,
      SlotTypeId: Schema.optionalKey(SlotTypeId),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Specifications" });

const SubSlotSetting = Schema.Struct({
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_13,
    ),
  ),
  SlotSpecifications: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_6), Specifications).check(
      Schema.isMinProperties(0),
      Schema.isMaxProperties(6),
    ),
  ),
}).annotate({ identifier: "SubSlotSetting" });

const ObfuscationSetting = Schema.Struct({
  ObfuscationSettingType: Schema.Literals(["None", "DefaultObfuscation"]),
}).annotate({ identifier: "ObfuscationSetting" });

const MultipleValuesSetting = Schema.Struct({
  AllowMultipleValues: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MultipleValuesSetting" });

const Slot = Schema.Struct({
  Description: Schema.optionalKey(Description),
  SlotTypeName: SlotTypeName,
  ValueElicitationSetting: SlotValueElicitationSetting,
  SubSlotSetting: Schema.optionalKey(SubSlotSetting),
  ObfuscationSetting: Schema.optionalKey(ObfuscationSetting),
  Name: Name,
  MultipleValuesSetting: Schema.optionalKey(MultipleValuesSetting),
}).annotate({ identifier: "Slot" });

const QnAKendraConfiguration = Schema.Struct({
  QueryFilterString: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(5000)),
  ),
  QueryFilterStringEnabled: Schema.Boolean,
  KendraIndex: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(5000),
  ),
  ExactResponse: Schema.Boolean,
}).annotate({ identifier: "QnAKendraConfiguration" });

const QnAIntentConfiguration = Schema.Struct({
  BedrockModelConfiguration: BedrockModelSpecification,
  DataSourceConfiguration: Schema.Struct({
    BedrockKnowledgeStoreConfiguration: Schema.optionalKey(
      Schema.Struct({
        BKBExactResponseFields: Schema.optionalKey(
          Schema.Struct({
            AnswerField: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(5000),
              ),
            ),
          }),
        ),
        ExactResponse: Schema.optionalKey(Schema.Boolean),
        BedrockKnowledgeBaseArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(5000),
          ),
        ),
      }),
    ),
    KendraConfiguration: Schema.optionalKey(QnAKendraConfiguration),
    OpensearchConfiguration: Schema.optionalKey(
      Schema.Struct({
        IndexName: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(5000),
          ),
        ),
        DomainEndpoint: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(5000),
          ),
        ),
        ExactResponseFields: Schema.optionalKey(
          Schema.Struct({
            QuestionField: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(5000),
              ),
            ),
            AnswerField: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(5000),
              ),
            ),
          }),
        ),
        ExactResponse: Schema.optionalKey(Schema.Boolean),
        IncludeFields: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(5000),
            ),
          ),
        ),
      }),
    ),
  }),
}).annotate({ identifier: "QnAIntentConfiguration" });

const DialogCodeHookSetting = Schema.Struct({
  Enabled: Schema.Boolean,
}).annotate({ identifier: "DialogCodeHookSetting" });

const InputContext = Schema.Struct({ Name: Name }).annotate({
  identifier: "InputContext",
});

const InputContextsList = Schema.Array(InputContext).check(
  Schema.isMaxLength(5).annotate({
    expected: "a value with a length of at most 5",
    identifier: "InputContextsList",
  }),
);

const QueryFilterString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(5000).annotate({
    expected: "a string with at most 5000 code points",
    identifier: "QueryFilterString",
  }),
);

const KendraIndexArn = Schema.String.check(
  Schema.isMinCodePoints(32),
  Schema.isMaxCodePoints(2048),
  resourcePattern_14.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[a-zA-Z-]*:kendra:[a-z]+-(?:[a-z]+-)*[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*$",
    identifier: "KendraIndexArn",
  }),
);

const KendraConfiguration = Schema.Struct({
  QueryFilterString: Schema.optionalKey(QueryFilterString),
  QueryFilterStringEnabled: Schema.optionalKey(Schema.Boolean),
  KendraIndex: KendraIndexArn,
}).annotate({ identifier: "KendraConfiguration" });

const IntentClosingSetting = Schema.Struct({
  IsActive: Schema.optionalKey(Schema.Boolean),
  ClosingResponse: Schema.optionalKey(ResponseSpecification),
  Conditional: Schema.optionalKey(ConditionalSpecification),
  NextStep: Schema.optionalKey(DialogState),
}).annotate({ identifier: "IntentClosingSetting" });

const DisplayName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "DisplayName",
  }),
);

const ContextTurnsToLive = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(20).annotate({
    expected: "a value less than or equal to 20",
    identifier: "ContextTurnsToLive",
  }),
);

const ContextTimeToLiveInSeconds = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(5),
  Schema.isLessThanOrEqualTo(86400).annotate({
    expected: "a value less than or equal to 86400",
    identifier: "ContextTimeToLiveInSeconds",
  }),
);

const OutputContext = Schema.Struct({
  TurnsToLive: ContextTurnsToLive,
  TimeToLiveInSeconds: ContextTimeToLiveInSeconds,
  Name: Name,
}).annotate({ identifier: "OutputContext" });

const OutputContextsList = Schema.Array(OutputContext).check(
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "OutputContextsList",
  }),
);

const PriorityValue = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100).annotate({
    expected: "a value less than or equal to 100",
    identifier: "PriorityValue",
  }),
);

const SlotPriority = Schema.Struct({
  Priority: PriorityValue,
  SlotName: Name,
}).annotate({ identifier: "SlotPriority" });

const SlotPrioritiesList = Schema.Array(SlotPriority).annotate({
  identifier: "SlotPrioritiesList",
});

const Intent = Schema.Struct({
  QInConnectIntentConfiguration: Schema.optionalKey(
    QInConnectIntentConfiguration,
  ),
  Description: Schema.optionalKey(Description),
  ParentIntentSignature: Schema.optionalKey(ParentIntentSignature),
  InitialResponseSetting: Schema.optionalKey(InitialResponseSetting),
  BedrockAgentIntentConfiguration: Schema.optionalKey(
    BedrockAgentIntentConfiguration,
  ),
  FulfillmentCodeHook: Schema.optionalKey(FulfillmentCodeHookSetting),
  IntentConfirmationSetting: Schema.optionalKey(IntentConfirmationSetting),
  Name: Name,
  Slots: Schema.optionalKey(
    Schema.Array(Slot).check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
  QnAIntentConfiguration: Schema.optionalKey(QnAIntentConfiguration),
  DialogCodeHook: Schema.optionalKey(DialogCodeHookSetting),
  InputContexts: Schema.optionalKey(InputContextsList),
  KendraConfiguration: Schema.optionalKey(KendraConfiguration),
  IntentClosingSetting: Schema.optionalKey(IntentClosingSetting),
  DisplayName: Schema.optionalKey(DisplayName),
  OutputContexts: Schema.optionalKey(OutputContextsList),
  SlotPriorities: Schema.optionalKey(SlotPrioritiesList),
  SampleUtterances: Schema.optionalKey(SampleUtterancesList),
}).annotate({ identifier: "Intent" });

const VoiceSettings = Schema.Struct({
  VoiceId: Schema.String,
  Engine: Schema.optionalKey(
    Schema.Literals(["standard", "neural", "long-form", "generative"]),
  ),
}).annotate({ identifier: "VoiceSettings" });

const BotLocale = Schema.Struct({
  NluConfidenceThreshold: ConfidenceThreshold,
  LocaleId: LocaleId,
  Description: Schema.optionalKey(Description),
  GenerativeAISettings: Schema.optionalKey(GenerativeAISettings),
  CustomVocabulary: Schema.optionalKey(CustomVocabulary),
  SpeechRecognitionSettings: Schema.optionalKey(SpeechRecognitionSettings),
  SlotTypes: Schema.optionalKey(ResourceInputItems_2),
  UnifiedSpeechSettings: Schema.optionalKey(UnifiedSpeechSettings),
  AudioFillerSettings: Schema.optionalKey(AudioFillerSettings),
  SpeechDetectionSensitivity: Schema.optionalKey(SpeechDetectionSensitivity),
  Intents: Schema.optionalKey(
    Schema.Array(Intent).check(Schema.isMaxLength(1000), Schema.isUnique()),
  ),
  VoiceSettings: Schema.optionalKey(VoiceSettings),
}).annotate({ identifier: "BotLocale" });

const S3Location = Schema.Struct({
  S3ObjectVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  S3Bucket: S3BucketName,
  S3ObjectKey: S3ObjectKey,
}).annotate({ identifier: "S3Location" });

const ReplicaRegion = Schema.String.annotate({
  description:
    "The secondary region that will be used in the replication of the source bot.",
}).check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(25).annotate({
    expected: "a string with at most 25 code points",
    identifier: "ReplicaRegion",
  }),
);

const Replication = Schema.Struct({
  ReplicaRegions: Schema.Array(ReplicaRegion).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "Replication" });

const LambdaCodeHook = Schema.Struct({
  LambdaArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  CodeHookInterfaceVersion: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(5),
  ),
}).annotate({ identifier: "LambdaCodeHook" });

const CodeHookSpecification = Schema.Struct({
  LambdaCodeHook: LambdaCodeHook,
}).annotate({ identifier: "CodeHookSpecification" });

const BotAliasLocaleSettings = Schema.Struct({
  CodeHookSpecification: Schema.optionalKey(CodeHookSpecification),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "BotAliasLocaleSettings" });

const BotAliasLocaleSettingsItem = Schema.Struct({
  LocaleId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  BotAliasLocaleSetting: BotAliasLocaleSettings,
}).annotate({ identifier: "BotAliasLocaleSettingsItem" });

const BotAliasLocaleSettingsList = Schema.Array(
  BotAliasLocaleSettingsItem,
).check(
  Schema.isMaxLength(50),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "BotAliasLocaleSettingsList",
  }),
);

const CloudWatchLogGroupLogDestination = Schema.Struct({
  CloudWatchLogGroupArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  LogPrefix: Schema.String.check(Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "CloudWatchLogGroupLogDestination" });

const TextLogDestination = Schema.Struct({
  CloudWatch: CloudWatchLogGroupLogDestination,
}).annotate({ identifier: "TextLogDestination" });

const TextLogSetting = Schema.Struct({
  Destination: TextLogDestination,
  Enabled: Schema.Boolean,
}).annotate({ identifier: "TextLogSetting" });

const TextLogSettings = Schema.Array(TextLogSetting).check(
  Schema.isMaxLength(1),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "TextLogSettings",
  }),
);

const S3BucketLogDestination = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
  LogPrefix: Schema.String.check(Schema.isMaxCodePoints(1024)),
  S3BucketArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_15,
  ),
}).annotate({ identifier: "S3BucketLogDestination" });

const AudioLogDestination = Schema.Struct({
  S3Bucket: S3BucketLogDestination,
}).annotate({ identifier: "AudioLogDestination" });

const AudioLogSetting = Schema.Struct({
  Destination: AudioLogDestination,
  Enabled: Schema.Boolean,
}).annotate({ identifier: "AudioLogSetting" });

const AudioLogSettings = Schema.Array(AudioLogSetting).check(
  Schema.isMaxLength(1),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "AudioLogSettings",
  }),
);

const ConversationLogSettings = Schema.Struct({
  TextLogSettings: Schema.optionalKey(TextLogSettings),
  AudioLogSettings: Schema.optionalKey(AudioLogSettings),
}).annotate({ identifier: "ConversationLogSettings" });

const TestBotAliasSettings = Schema.Struct({
  Description: Schema.optionalKey(Description),
  BotAliasLocaleSettings: Schema.optionalKey(BotAliasLocaleSettingsList),
  ConversationLogSettings: Schema.optionalKey(ConversationLogSettings),
  SentimentAnalysisSettings: Schema.optionalKey(
    Schema.Struct({ DetectSentiment: Schema.Boolean }),
  ),
}).annotate({ identifier: "TestBotAliasSettings" });

const ResourceInputProperties_1 = Schema.Struct({
  ChildDirected: Schema.Boolean,
});

const Id = Schema.String.check(
  Schema.isMinCodePoints(10),
  Schema.isMaxCodePoints(10),
  resourcePattern_16.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z]+$",
    identifier: "Id",
  }),
);

const BotArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1011),
  resourcePattern_17.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[a-zA-Z-]*:lex:[a-z]+-(?:[a-z]+-)*[0-9]:[0-9]{12}:bot\\/[0-9a-zA-Z]+$",
    identifier: "BotArn",
  }),
);

const SlotValues_1 = Schema.Array(
  Schema.suspend((): Schema.Codec<SlotValueOverride_2> => SlotValueOverride_2),
).annotate({ identifier: "SlotValues_1" });

const SlotValueOverride_2 = Schema.Struct({
  Shape: Schema.optionalKey(SlotShape),
  Value: Schema.optionalKey(SlotValue),
  Values: Schema.optionalKey(SlotValues_1),
}).annotate({ identifier: "SlotValueOverride_2" });

const SlotValueOverrideMap_1 = Schema.Struct({
  SlotName: Schema.optionalKey(Name),
  SlotValueOverride: Schema.optionalKey(SlotValueOverride_2),
}).annotate({ identifier: "SlotValueOverrideMap_1" });

const IntentOverride_1 = Schema.Struct({
  Slots: Schema.optionalKey(Schema.Array(SlotValueOverrideMap_1)),
  Name: Schema.optionalKey(Name),
}).annotate({ identifier: "IntentOverride_1" });

const DialogState_2 = Schema.Struct({
  DialogAction: Schema.optionalKey(DialogAction),
  SessionAttributes: Schema.optionalKey(ResourceInputItems_3),
  Intent: Schema.optionalKey(IntentOverride_1),
}).annotate({ identifier: "DialogState_2" });

const DefaultConditionalBranch_1 = Schema.Struct({
  Response: Schema.optionalKey(ResponseSpecification),
  NextStep: Schema.optionalKey(DialogState_2),
}).annotate({ identifier: "DefaultConditionalBranch_1" });

const ConditionalBranch_1 = Schema.Struct({
  Condition: Condition,
  Response: Schema.optionalKey(ResponseSpecification),
  Name: Name,
  NextStep: DialogState_2,
}).annotate({ identifier: "ConditionalBranch_1" });

const ConditionalBranches_1 = Schema.Array(ConditionalBranch_1).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(4).annotate({
    expected: "a value with a length of at most 4",
    identifier: "ConditionalBranches_1",
  }),
);

const ConditionalSpecification_1 = Schema.Struct({
  DefaultBranch: DefaultConditionalBranch_1,
  IsActive: Schema.Boolean,
  ConditionalBranches: ConditionalBranches_1,
}).annotate({ identifier: "ConditionalSpecification_1" });

const PostDialogCodeHookInvocationSpecification_1 = Schema.Struct({
  SuccessResponse: Schema.optionalKey(ResponseSpecification),
  FailureConditional: Schema.optionalKey(ConditionalSpecification_1),
  TimeoutNextStep: Schema.optionalKey(DialogState_2),
  SuccessConditional: Schema.optionalKey(ConditionalSpecification_1),
  TimeoutResponse: Schema.optionalKey(ResponseSpecification),
  SuccessNextStep: Schema.optionalKey(DialogState_2),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  FailureNextStep: Schema.optionalKey(DialogState_2),
  TimeoutConditional: Schema.optionalKey(ConditionalSpecification_1),
}).annotate({ identifier: "PostDialogCodeHookInvocationSpecification_1" });

const DialogCodeHookInvocationSetting_1 = Schema.Struct({
  EnableCodeHookInvocation: Schema.Boolean,
  InvocationLabel: Schema.optionalKey(Name),
  IsActive: Schema.Boolean,
  PostCodeHookSpecification: PostDialogCodeHookInvocationSpecification_1,
}).annotate({ identifier: "DialogCodeHookInvocationSetting_1" });

const InitialResponseSetting_1 = Schema.Struct({
  CodeHook: Schema.optionalKey(DialogCodeHookInvocationSetting_1),
  InitialResponse: Schema.optionalKey(ResponseSpecification),
  Conditional: Schema.optionalKey(ConditionalSpecification_1),
  NextStep: Schema.optionalKey(DialogState_2),
}).annotate({ identifier: "InitialResponseSetting_1" });

const PostFulfillmentStatusSpecification_1 = Schema.Struct({
  SuccessResponse: Schema.optionalKey(ResponseSpecification),
  FailureConditional: Schema.optionalKey(ConditionalSpecification_1),
  TimeoutNextStep: Schema.optionalKey(DialogState_2),
  SuccessConditional: Schema.optionalKey(ConditionalSpecification_1),
  TimeoutResponse: Schema.optionalKey(ResponseSpecification),
  SuccessNextStep: Schema.optionalKey(DialogState_2),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  FailureNextStep: Schema.optionalKey(DialogState_2),
  TimeoutConditional: Schema.optionalKey(ConditionalSpecification_1),
}).annotate({ identifier: "PostFulfillmentStatusSpecification_1" });

const FulfillmentCodeHookSetting_1 = Schema.Struct({
  PostFulfillmentStatusSpecification: Schema.optionalKey(
    PostFulfillmentStatusSpecification_1,
  ),
  FulfillmentUpdatesSpecification: Schema.optionalKey(
    FulfillmentUpdatesSpecification,
  ),
  IsActive: Schema.optionalKey(Schema.Boolean),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "FulfillmentCodeHookSetting_1" });

const IntentConfirmationSetting_1 = Schema.Struct({
  PromptSpecification: PromptSpecification,
  ConfirmationResponse: Schema.optionalKey(ResponseSpecification),
  DeclinationConditional: Schema.optionalKey(ConditionalSpecification_1),
  FailureConditional: Schema.optionalKey(ConditionalSpecification_1),
  ConfirmationConditional: Schema.optionalKey(ConditionalSpecification_1),
  IsActive: Schema.optionalKey(Schema.Boolean),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  CodeHook: Schema.optionalKey(DialogCodeHookInvocationSetting_1),
  DeclinationNextStep: Schema.optionalKey(DialogState_2),
  ElicitationCodeHook: Schema.optionalKey(ElicitationCodeHookInvocationSetting),
  ConfirmationNextStep: Schema.optionalKey(DialogState_2),
  FailureNextStep: Schema.optionalKey(DialogState_2),
  DeclinationResponse: Schema.optionalKey(ResponseSpecification),
}).annotate({ identifier: "IntentConfirmationSetting_1" });

const SlotCaptureSetting_1 = Schema.Struct({
  CaptureConditional: Schema.optionalKey(ConditionalSpecification_1),
  FailureConditional: Schema.optionalKey(ConditionalSpecification_1),
  CaptureResponse: Schema.optionalKey(ResponseSpecification),
  CaptureNextStep: Schema.optionalKey(DialogState_2),
  FailureResponse: Schema.optionalKey(ResponseSpecification),
  CodeHook: Schema.optionalKey(DialogCodeHookInvocationSetting_1),
  FailureNextStep: Schema.optionalKey(DialogState_2),
  ElicitationCodeHook: Schema.optionalKey(ElicitationCodeHookInvocationSetting),
}).annotate({ identifier: "SlotCaptureSetting_1" });

const SlotValueElicitationSetting_1 = Schema.Struct({
  PromptSpecification: Schema.optionalKey(PromptSpecification),
  WaitAndContinueSpecification: Schema.optionalKey(
    WaitAndContinueSpecification,
  ),
  SlotConstraint: SlotConstraint,
  SlotCaptureSetting: Schema.optionalKey(SlotCaptureSetting_1),
  SampleUtterances: Schema.optionalKey(SampleUtterancesList),
  DefaultValueSpecification: Schema.optionalKey(SlotDefaultValueSpecification),
}).annotate({ identifier: "SlotValueElicitationSetting_1" });

const Slot_1 = Schema.Struct({
  Description: Schema.optionalKey(Description),
  SlotTypeName: SlotTypeName,
  ValueElicitationSetting: SlotValueElicitationSetting_1,
  SubSlotSetting: Schema.optionalKey(SubSlotSetting),
  ObfuscationSetting: Schema.optionalKey(ObfuscationSetting),
  Name: Name,
  MultipleValuesSetting: Schema.optionalKey(MultipleValuesSetting),
}).annotate({ identifier: "Slot_1" });

const IntentClosingSetting_1 = Schema.Struct({
  IsActive: Schema.optionalKey(Schema.Boolean),
  ClosingResponse: Schema.optionalKey(ResponseSpecification),
  Conditional: Schema.optionalKey(ConditionalSpecification_1),
  NextStep: Schema.optionalKey(DialogState_2),
}).annotate({ identifier: "IntentClosingSetting_1" });

const Intent_1 = Schema.Struct({
  QInConnectIntentConfiguration: Schema.optionalKey(
    QInConnectIntentConfiguration,
  ),
  Description: Schema.optionalKey(Description),
  ParentIntentSignature: Schema.optionalKey(ParentIntentSignature),
  InitialResponseSetting: Schema.optionalKey(InitialResponseSetting_1),
  BedrockAgentIntentConfiguration: Schema.optionalKey(
    BedrockAgentIntentConfiguration,
  ),
  FulfillmentCodeHook: Schema.optionalKey(FulfillmentCodeHookSetting_1),
  IntentConfirmationSetting: Schema.optionalKey(IntentConfirmationSetting_1),
  Name: Name,
  Slots: Schema.optionalKey(
    Schema.Array(Slot_1).check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
  QnAIntentConfiguration: Schema.optionalKey(QnAIntentConfiguration),
  DialogCodeHook: Schema.optionalKey(DialogCodeHookSetting),
  InputContexts: Schema.optionalKey(InputContextsList),
  KendraConfiguration: Schema.optionalKey(KendraConfiguration),
  IntentClosingSetting: Schema.optionalKey(IntentClosingSetting_1),
  DisplayName: Schema.optionalKey(DisplayName),
  OutputContexts: Schema.optionalKey(OutputContextsList),
  SlotPriorities: Schema.optionalKey(SlotPrioritiesList),
  SampleUtterances: Schema.optionalKey(SampleUtterancesList),
}).annotate({ identifier: "Intent_1" });

const BotLocale_1 = Schema.Struct({
  NluConfidenceThreshold: ConfidenceThreshold,
  LocaleId: LocaleId,
  Description: Schema.optionalKey(Description),
  GenerativeAISettings: Schema.optionalKey(GenerativeAISettings),
  CustomVocabulary: Schema.optionalKey(CustomVocabulary),
  SpeechRecognitionSettings: Schema.optionalKey(SpeechRecognitionSettings),
  SlotTypes: Schema.optionalKey(ResourceInputItems_2),
  UnifiedSpeechSettings: Schema.optionalKey(UnifiedSpeechSettings),
  AudioFillerSettings: Schema.optionalKey(AudioFillerSettings),
  SpeechDetectionSensitivity: Schema.optionalKey(SpeechDetectionSensitivity),
  Intents: Schema.optionalKey(
    Schema.Array(Intent_1).check(Schema.isMaxLength(1000), Schema.isUnique()),
  ),
  VoiceSettings: Schema.optionalKey(VoiceSettings),
}).annotate({ identifier: "BotLocale_1" });

export type AWSBotProps = typeof AWSBotPropsSchema.Type;

export const AWSBotResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lex",
  resource: "bot",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSBotPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Description),
    ErrorLogSettings: Schema.optionalKey(ResourceInputProperties),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      RoleArn,
    ]),
    Name: Name,
    BotTags: Schema.optionalKey(ResourceInputItems),
    TestBotAliasTags: Schema.optionalKey(ResourceInputItems_1),
    AutoBuildBotLocales: Schema.optionalKey(Schema.Boolean),
    BotLocales: Schema.optionalKey(
      Schema.Array(BotLocale).check(Schema.isUnique()),
    ),
    IdleSessionTTLInSeconds: Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(86400),
    ),
    BotFileS3Location: Schema.optionalKey(S3Location),
    Replication: Schema.optionalKey(Replication),
    TestBotAliasSettings: Schema.optionalKey(TestBotAliasSettings),
    DataPrivacy: ResourceInputProperties_1,
  }),
  AWSBotResourceSchema,
);

export type AWSBotOutputs = typeof AWSBotOutputsSchema.Type;

export const AWSBotOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(BotArn),
});

export type AWSBotRequest = typeof AWSBotRequestSchema.Type;

export const AWSBotRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Description),
  ErrorLogSettings: Schema.optionalKey(ResourceInputProperties),
  RoleArn: RoleArn,
  Name: Name,
  BotTags: Schema.optionalKey(ResourceInputItems),
  TestBotAliasTags: Schema.optionalKey(ResourceInputItems_1),
  AutoBuildBotLocales: Schema.optionalKey(Schema.Boolean),
  BotLocales: Schema.optionalKey(
    Schema.Array(BotLocale_1).check(Schema.isUnique()),
  ),
  IdleSessionTTLInSeconds: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(86400),
  ),
  BotFileS3Location: Schema.optionalKey(S3Location),
  Replication: Schema.optionalKey(Replication),
  TestBotAliasSettings: Schema.optionalKey(TestBotAliasSettings),
  DataPrivacy: ResourceInputProperties_1,
});

/**
 * The AWSBotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lex"),
  resource: Schema.tag("bot"),
});

/**
 * The AWSBotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBotResource<Props = AWSBotProps> extends ResourceDeclaration<
  typeof AWSBotResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBotOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBotOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBotOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBotDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBotResource(fields);
}

/**
 * The AWSBot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBot = Effect.fn("AWSBot")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBotProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBotPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSBotResourceTypeSchema, {
    propsSchema: AWSBotPropsSchema,
    requestSchema: AWSBotRequestSchema,
    outputsSchema: AWSBotOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSBotResource = createAWSBotDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type Description = string;

type ResourceInputProperties = {
  readonly Enabled: boolean;
};

type RoleArn = string;

type Name = string;

type Tag = {
  readonly Value: string;
  readonly Key: string;
};

type ResourceInputItems = globalThis.ReadonlyArray<Tag>;

type ResourceInputItems_1 = globalThis.ReadonlyArray<Tag>;

type ConfidenceThreshold = number;

type LocaleId = string;

type BedrockModelSpecification = {
  readonly ModelArn: string;
  readonly BedrockTraceStatus?: "ENABLED" | "DISABLED";
  readonly BedrockModelCustomPrompt?: string;
  readonly BedrockGuardrailConfiguration?: {
    readonly BedrockGuardrailVersion?: string;
    readonly BedrockGuardrailIdentifier?: string;
  };
};

type IntentDisambiguationSettings = {
  readonly MaxDisambiguationIntents?: number;
  readonly Enabled: boolean;
  readonly CustomDisambiguationMessage?: string;
};

type GenerativeAISettings = {
  readonly RuntimeSettings?: {
    readonly SlotResolutionImprovementSpecification?: {
      readonly Enabled: boolean;
      readonly BedrockModelSpecification?: BedrockModelSpecification;
    };
    readonly NluImprovementSpecification?: {
      readonly AssistedNluMode?: "Primary" | "Fallback";
      readonly IntentDisambiguationSettings?: IntentDisambiguationSettings;
      readonly Enabled: boolean;
    };
  };
  readonly BuildtimeSettings?: {
    readonly DescriptiveBotBuilderSpecification?: {
      readonly Enabled: boolean;
      readonly BedrockModelSpecification?: BedrockModelSpecification;
    };
    readonly SampleUtteranceGenerationSpecification?: {
      readonly Enabled: boolean;
      readonly BedrockModelSpecification?: BedrockModelSpecification;
    };
  };
};

type CustomVocabularyItem = {
  readonly DisplayAs?: string;
  readonly Phrase: string;
  readonly Weight?: number;
};

type CustomVocabularyItems = globalThis.ReadonlyArray<CustomVocabularyItem>;

type CustomVocabulary = {
  readonly CustomVocabularyItems: CustomVocabularyItems;
};

type SpeechModelPreference = "Standard" | "Neural" | "Deepgram" | "Advanced";

type SecretsManagerSecretArn = string;

type DeepgramModelId = string;

type DeepgramSpeechModelConfig = {
  readonly ApiTokenSecretArn: SecretsManagerSecretArn;
  readonly ModelId?: DeepgramModelId;
};

type SpeechModelConfig = {
  readonly DeepgramConfig?: DeepgramSpeechModelConfig;
};

type SpeechRecognitionSettings = {
  readonly SpeechModelPreference?: SpeechModelPreference;
  readonly SpeechModelConfig?: SpeechModelConfig;
};

type SampleValue = {
  readonly Value: string;
};

type SynonymList = globalThis.ReadonlyArray<SampleValue>;

type SlotTypeValue = {
  readonly Synonyms?: SynonymList;
  readonly SampleValue: SampleValue;
};

type SlotTypeValues = globalThis.ReadonlyArray<SlotTypeValue>;

type ParentSlotTypeSignature = string;

type AudioRecognitionStrategy = "UseSlotValuesAsCustomVocabulary";

type AdvancedRecognitionSetting = {
  readonly AudioRecognitionStrategy?: AudioRecognitionStrategy;
};

type SlotValueRegexFilter = {
  readonly Pattern: string;
};

type SlotValueResolutionStrategy =
  | "ORIGINAL_VALUE"
  | "TOP_RESOLUTION"
  | "CONCATENATION";

type SlotValueSelectionSetting = {
  readonly AdvancedRecognitionSetting?: AdvancedRecognitionSetting;
  readonly RegexFilter?: SlotValueRegexFilter;
  readonly ResolutionStrategy: SlotValueResolutionStrategy;
};

type SlotTypeName = string;

type SlotTypeId = string;

type SubSlotTypeComposition =
  | {
      readonly SlotTypeName?: SlotTypeName;
      readonly SlotTypeId: SlotTypeId;
      readonly Name: string;
    }
  | {
      readonly SlotTypeName: SlotTypeName;
      readonly SlotTypeId?: SlotTypeId;
      readonly Name: string;
    };

type CompositeSlotTypeSetting = {
  readonly SubSlots?: globalThis.ReadonlyArray<SubSlotTypeComposition>;
};

type S3BucketName = string;

type S3ObjectKey = string;

type GrammarSlotTypeSource = {
  readonly KmsKeyArn?: string;
  readonly S3BucketName: S3BucketName;
  readonly S3ObjectKey: S3ObjectKey;
};

type GrammarSlotTypeSetting = {
  readonly Source?: GrammarSlotTypeSource;
};

type ExternalSourceSetting = {
  readonly GrammarSlotTypeSetting?: GrammarSlotTypeSetting;
};

type SlotType = {
  readonly SlotTypeValues?: SlotTypeValues;
  readonly Description?: Description;
  readonly ParentSlotTypeSignature?: ParentSlotTypeSignature;
  readonly ValueSelectionSetting?: SlotValueSelectionSetting;
  readonly CompositeSlotTypeSetting?: CompositeSlotTypeSetting;
  readonly ExternalSourceSetting?: ExternalSourceSetting;
  readonly Name: Name;
};

type ResourceInputItems_2 = globalThis.ReadonlyArray<SlotType>;

type UnifiedSpeechSettings = {
  readonly SpeechFoundationModel: {
    readonly ModelArn: string;
    readonly VoiceId?: string;
  };
};

type AudioFillerSettings = {
  readonly Enabled: boolean;
  readonly AudioType?:
    | "MELODY_CHIPPER_CHIME"
    | "MELODY_CURIOUS_CRAWL"
    | "MELODY_RISING_RIPPLE"
    | "MELODY_PATIENT_PING"
    | "MELODY_PONDERING_PONG"
    | "TYPING_KINETIC_KEYS"
    | "TYPING_QUIET_QWERTY";
  readonly MinimumPlayDurationInMilliseconds?: number;
  readonly ResponseDeliveryDelayInMilliseconds?: number;
  readonly StartDelayInMilliseconds?: number;
};

type SpeechDetectionSensitivity =
  | "Default"
  | "HighNoiseTolerance"
  | "MaximumNoiseTolerance";

type QInConnectIntentConfiguration = {
  readonly QInConnectAssistantConfiguration?: {
    readonly AssistantArn: string;
  };
};

type ParentIntentSignature = string;

type CustomPayload = {
  readonly Value: string;
};

type AttachmentTitle = string;

type AttachmentUrl = string;

type Button = {
  readonly Value: string;
  readonly Text: string;
};

type ImageResponseCard = {
  readonly Subtitle?: AttachmentTitle;
  readonly Title: AttachmentTitle;
  readonly ImageUrl?: AttachmentUrl;
  readonly Buttons?: globalThis.ReadonlyArray<Button>;
};

type PlainTextMessage = {
  readonly Value: string;
};

type SSMLMessage = {
  readonly Value: string;
};

type Message = {
  readonly CustomPayload?: CustomPayload;
  readonly ImageResponseCard?: ImageResponseCard;
  readonly PlainTextMessage?: PlainTextMessage;
  readonly SSMLMessage?: SSMLMessage;
};

type MessageGroup = {
  readonly Message: Message;
  readonly Variations?: globalThis.ReadonlyArray<Message>;
};

type MessageGroupsList = globalThis.ReadonlyArray<MessageGroup>;

type ResponseSpecification = {
  readonly MessageGroupsList: MessageGroupsList;
  readonly AllowInterrupt?: boolean;
};

type DialogActionType =
  | "CloseIntent"
  | "ConfirmIntent"
  | "ElicitIntent"
  | "ElicitSlot"
  | "StartIntent"
  | "FulfillIntent"
  | "EndConversation"
  | "EvaluateConditional"
  | "InvokeDialogCodeHook";

type DialogAction = {
  readonly Type: DialogActionType;
  readonly SlotToElicit?: Name;
  readonly SuppressNextMessage?: boolean;
};

type SessionAttribute = {
  readonly Value?: string;
  readonly Key: string;
};

type ResourceInputItems_3 = globalThis.ReadonlyArray<SessionAttribute>;

type SlotShape = "Scalar" | "List";

type SlotValue = {
  readonly InterpretedValue?: string;
};

type SlotValues = globalThis.ReadonlyArray<SlotValueOverride_1>;

type SlotValueOverride_1 = {
  readonly Shape?: SlotShape;
  readonly Value?: SlotValue;
  readonly Values?: SlotValues;
};

type SlotValueOverride = {
  readonly Shape?: SlotShape;
  readonly Value?: SlotValue;
  readonly Values?: SlotValues;
};

type SlotValueOverrideMap = {
  readonly SlotName?: Name;
  readonly SlotValueOverride?: SlotValueOverride;
};

type IntentOverride = {
  readonly Slots?: globalThis.ReadonlyArray<SlotValueOverrideMap>;
  readonly Name?: Name;
};

type DialogState = {
  readonly DialogAction?: DialogAction;
  readonly SessionAttributes?: ResourceInputItems_3;
  readonly Intent?: IntentOverride;
};

type DefaultConditionalBranch = {
  readonly Response?: ResponseSpecification;
  readonly NextStep?: DialogState;
};

type ConditionExpression = string;

type Condition = {
  readonly ExpressionString: ConditionExpression;
};

type DialogState_1 = {
  readonly DialogAction?: DialogAction;
  readonly SessionAttributes?: ResourceInputItems_3;
  readonly Intent?: IntentOverride;
};

type ConditionalBranch = {
  readonly Condition: Condition;
  readonly Response?: ResponseSpecification;
  readonly Name: Name;
  readonly NextStep: DialogState_1;
};

type ConditionalBranches = globalThis.ReadonlyArray<ConditionalBranch>;

type ConditionalSpecification = {
  readonly DefaultBranch: DefaultConditionalBranch;
  readonly IsActive: boolean;
  readonly ConditionalBranches: ConditionalBranches;
};

type PostDialogCodeHookInvocationSpecification = {
  readonly SuccessResponse?: ResponseSpecification;
  readonly FailureConditional?: ConditionalSpecification;
  readonly TimeoutNextStep?: DialogState;
  readonly SuccessConditional?: ConditionalSpecification;
  readonly TimeoutResponse?: ResponseSpecification;
  readonly SuccessNextStep?: DialogState;
  readonly FailureResponse?: ResponseSpecification;
  readonly FailureNextStep?: DialogState;
  readonly TimeoutConditional?: ConditionalSpecification;
};

type DialogCodeHookInvocationSetting = {
  readonly EnableCodeHookInvocation: boolean;
  readonly InvocationLabel?: Name;
  readonly IsActive: boolean;
  readonly PostCodeHookSpecification: PostDialogCodeHookInvocationSpecification;
};

type InitialResponseSetting = {
  readonly CodeHook?: DialogCodeHookInvocationSetting;
  readonly InitialResponse?: ResponseSpecification;
  readonly Conditional?: ConditionalSpecification;
  readonly NextStep?: DialogState;
};

type BedrockAgentIntentConfiguration = {
  readonly BedrockAgentConfiguration?: {
    readonly BedrockAgentId?: string;
    readonly BedrockAgentAliasId?: string;
  };
  readonly BedrockAgentIntentKnowledgeBaseConfiguration?: {
    readonly BedrockModelConfiguration: BedrockModelSpecification;
    readonly BedrockKnowledgeBaseArn: string;
  };
};

type PostFulfillmentStatusSpecification = {
  readonly SuccessResponse?: ResponseSpecification;
  readonly FailureConditional?: ConditionalSpecification;
  readonly TimeoutNextStep?: DialogState;
  readonly SuccessConditional?: ConditionalSpecification;
  readonly TimeoutResponse?: ResponseSpecification;
  readonly SuccessNextStep?: DialogState;
  readonly FailureResponse?: ResponseSpecification;
  readonly FailureNextStep?: DialogState;
  readonly TimeoutConditional?: ConditionalSpecification;
};

type FulfillmentUpdateResponseSpecification = {
  readonly MessageGroups: MessageGroupsList;
  readonly AllowInterrupt?: boolean;
  readonly FrequencyInSeconds: number;
};

type FulfillmentStartResponseSpecification = {
  readonly DelayInSeconds: number;
  readonly MessageGroups: MessageGroupsList;
  readonly AllowInterrupt?: boolean;
};

type FulfillmentUpdatesSpecification = {
  readonly UpdateResponse?: FulfillmentUpdateResponseSpecification;
  readonly Active: boolean;
  readonly TimeoutInSeconds?: number;
  readonly StartResponse?: FulfillmentStartResponseSpecification;
};

type FulfillmentCodeHookSetting = {
  readonly PostFulfillmentStatusSpecification?: PostFulfillmentStatusSpecification;
  readonly FulfillmentUpdatesSpecification?: FulfillmentUpdatesSpecification;
  readonly IsActive?: boolean;
  readonly Enabled: boolean;
};

type PromptMaxRetries = number;

type TextInputSpecification = {
  readonly StartTimeoutMs: number;
};

type AllowedInputTypes = {
  readonly AllowDTMFInput: boolean;
  readonly AllowAudioInput: boolean;
};

type DTMFSpecification = {
  readonly DeletionCharacter: string;
  readonly EndTimeoutMs: number;
  readonly EndCharacter: string;
  readonly MaxLength: number;
};

type AudioSpecification = {
  readonly EndTimeoutMs: number;
  readonly MaxLengthMs: number;
};

type AudioAndDTMFInputSpecification = {
  readonly DTMFSpecification?: DTMFSpecification;
  readonly AudioSpecification?: AudioSpecification;
  readonly StartTimeoutMs: number;
};

type PromptAttemptSpecification = {
  readonly TextInputSpecification?: TextInputSpecification;
  readonly AllowInterrupt?: boolean;
  readonly AllowedInputTypes: AllowedInputTypes;
  readonly AudioAndDTMFInputSpecification?: AudioAndDTMFInputSpecification;
};

type MessageSelectionStrategy = "Random" | "Ordered";

type PromptSpecification = {
  readonly MaxRetries: PromptMaxRetries;
  readonly MessageGroupsList: MessageGroupsList;
  readonly PromptAttemptsSpecification?: {
    readonly [x: string]: PromptAttemptSpecification;
  };
  readonly AllowInterrupt?: boolean;
  readonly MessageSelectionStrategy?: MessageSelectionStrategy;
};

type ElicitationCodeHookInvocationSetting = {
  readonly EnableCodeHookInvocation: boolean;
  readonly InvocationLabel?: Name;
};

type IntentConfirmationSetting = {
  readonly PromptSpecification: PromptSpecification;
  readonly ConfirmationResponse?: ResponseSpecification;
  readonly DeclinationConditional?: ConditionalSpecification;
  readonly FailureConditional?: ConditionalSpecification;
  readonly ConfirmationConditional?: ConditionalSpecification;
  readonly IsActive?: boolean;
  readonly FailureResponse?: ResponseSpecification;
  readonly CodeHook?: DialogCodeHookInvocationSetting;
  readonly DeclinationNextStep?: DialogState;
  readonly ElicitationCodeHook?: ElicitationCodeHookInvocationSetting;
  readonly ConfirmationNextStep?: DialogState;
  readonly FailureNextStep?: DialogState;
  readonly DeclinationResponse?: ResponseSpecification;
};

type StillWaitingResponseTimeout = number;

type StillWaitingResponseFrequency = number;

type StillWaitingResponseSpecification = {
  readonly MessageGroupsList: MessageGroupsList;
  readonly TimeoutInSeconds: StillWaitingResponseTimeout;
  readonly AllowInterrupt?: boolean;
  readonly FrequencyInSeconds: StillWaitingResponseFrequency;
};

type WaitAndContinueSpecification = {
  readonly WaitingResponse: ResponseSpecification;
  readonly StillWaitingResponse?: StillWaitingResponseSpecification;
  readonly IsActive?: boolean;
  readonly ContinueResponse: ResponseSpecification;
};

type SlotConstraint = "Required" | "Optional";

type SlotCaptureSetting = {
  readonly CaptureConditional?: ConditionalSpecification;
  readonly FailureConditional?: ConditionalSpecification;
  readonly CaptureResponse?: ResponseSpecification;
  readonly CaptureNextStep?: DialogState;
  readonly FailureResponse?: ResponseSpecification;
  readonly CodeHook?: DialogCodeHookInvocationSetting;
  readonly FailureNextStep?: DialogState;
  readonly ElicitationCodeHook?: ElicitationCodeHookInvocationSetting;
};

type Utterance = string;

type SampleUtterance = {
  readonly Utterance: Utterance;
};

type SampleUtterancesList = globalThis.ReadonlyArray<SampleUtterance>;

type SlotDefaultValue = {
  readonly DefaultValue: string;
};

type SlotDefaultValueSpecification = {
  readonly DefaultValueList: globalThis.ReadonlyArray<SlotDefaultValue>;
};

type SlotValueElicitationSetting = {
  readonly PromptSpecification?: PromptSpecification;
  readonly WaitAndContinueSpecification?: WaitAndContinueSpecification;
  readonly SlotConstraint: SlotConstraint;
  readonly SlotCaptureSetting?: SlotCaptureSetting;
  readonly SampleUtterances?: SampleUtterancesList;
  readonly DefaultValueSpecification?: SlotDefaultValueSpecification;
};

type SubSlotValueElicitationSetting = {
  readonly PromptSpecification?: PromptSpecification;
  readonly WaitAndContinueSpecification?: WaitAndContinueSpecification;
  readonly SampleUtterances?: SampleUtterancesList;
  readonly DefaultValueSpecification?: SlotDefaultValueSpecification;
};

type Specifications =
  | {
      readonly SlotTypeName?: SlotTypeName;
      readonly ValueElicitationSetting: SubSlotValueElicitationSetting;
      readonly SlotTypeId: SlotTypeId;
    }
  | {
      readonly SlotTypeName: SlotTypeName;
      readonly ValueElicitationSetting: SubSlotValueElicitationSetting;
      readonly SlotTypeId?: SlotTypeId;
    };

type SubSlotSetting = {
  readonly Expression?: string;
  readonly SlotSpecifications?: {
    readonly [x: string]: Specifications;
  };
};

type ObfuscationSetting = {
  readonly ObfuscationSettingType: "None" | "DefaultObfuscation";
};

type MultipleValuesSetting = {
  readonly AllowMultipleValues?: boolean;
};

type Slot = {
  readonly Description?: Description;
  readonly SlotTypeName: SlotTypeName;
  readonly ValueElicitationSetting: SlotValueElicitationSetting;
  readonly SubSlotSetting?: SubSlotSetting;
  readonly ObfuscationSetting?: ObfuscationSetting;
  readonly Name: Name;
  readonly MultipleValuesSetting?: MultipleValuesSetting;
};

type QnAKendraConfiguration = {
  readonly QueryFilterString?: string;
  readonly QueryFilterStringEnabled: boolean;
  readonly KendraIndex: string;
  readonly ExactResponse: boolean;
};

type QnAIntentConfiguration = {
  readonly BedrockModelConfiguration: BedrockModelSpecification;
  readonly DataSourceConfiguration: {
    readonly BedrockKnowledgeStoreConfiguration?: {
      readonly BKBExactResponseFields?: {
        readonly AnswerField?: string;
      };
      readonly ExactResponse?: boolean;
      readonly BedrockKnowledgeBaseArn?: string;
    };
    readonly KendraConfiguration?: QnAKendraConfiguration;
    readonly OpensearchConfiguration?: {
      readonly IndexName?: string;
      readonly DomainEndpoint?: string;
      readonly ExactResponseFields?: {
        readonly QuestionField?: string;
        readonly AnswerField?: string;
      };
      readonly ExactResponse?: boolean;
      readonly IncludeFields?: globalThis.ReadonlyArray<string>;
    };
  };
};

type DialogCodeHookSetting = {
  readonly Enabled: boolean;
};

type InputContext = {
  readonly Name: Name;
};

type InputContextsList = globalThis.ReadonlyArray<InputContext>;

type QueryFilterString = string;

type KendraIndexArn = string;

type KendraConfiguration = {
  readonly QueryFilterString?: QueryFilterString;
  readonly QueryFilterStringEnabled?: boolean;
  readonly KendraIndex: KendraIndexArn;
};

type IntentClosingSetting = {
  readonly IsActive?: boolean;
  readonly ClosingResponse?: ResponseSpecification;
  readonly Conditional?: ConditionalSpecification;
  readonly NextStep?: DialogState;
};

type DisplayName = string;

type ContextTurnsToLive = number;

type ContextTimeToLiveInSeconds = number;

type OutputContext = {
  readonly TurnsToLive: ContextTurnsToLive;
  readonly TimeToLiveInSeconds: ContextTimeToLiveInSeconds;
  readonly Name: Name;
};

type OutputContextsList = globalThis.ReadonlyArray<OutputContext>;

type PriorityValue = number;

type SlotPriority = {
  readonly Priority: PriorityValue;
  readonly SlotName: Name;
};

type SlotPrioritiesList = globalThis.ReadonlyArray<SlotPriority>;

type Intent = {
  readonly QInConnectIntentConfiguration?: QInConnectIntentConfiguration;
  readonly Description?: Description;
  readonly ParentIntentSignature?: ParentIntentSignature;
  readonly InitialResponseSetting?: InitialResponseSetting;
  readonly BedrockAgentIntentConfiguration?: BedrockAgentIntentConfiguration;
  readonly FulfillmentCodeHook?: FulfillmentCodeHookSetting;
  readonly IntentConfirmationSetting?: IntentConfirmationSetting;
  readonly Name: Name;
  readonly Slots?: globalThis.ReadonlyArray<Slot>;
  readonly QnAIntentConfiguration?: QnAIntentConfiguration;
  readonly DialogCodeHook?: DialogCodeHookSetting;
  readonly InputContexts?: InputContextsList;
  readonly KendraConfiguration?: KendraConfiguration;
  readonly IntentClosingSetting?: IntentClosingSetting;
  readonly DisplayName?: DisplayName;
  readonly OutputContexts?: OutputContextsList;
  readonly SlotPriorities?: SlotPrioritiesList;
  readonly SampleUtterances?: SampleUtterancesList;
};

type VoiceSettings = {
  readonly VoiceId: string;
  readonly Engine?: "standard" | "neural" | "long-form" | "generative";
};

type BotLocale = {
  readonly NluConfidenceThreshold: ConfidenceThreshold;
  readonly LocaleId: LocaleId;
  readonly Description?: Description;
  readonly GenerativeAISettings?: GenerativeAISettings;
  readonly CustomVocabulary?: CustomVocabulary;
  readonly SpeechRecognitionSettings?: SpeechRecognitionSettings;
  readonly SlotTypes?: ResourceInputItems_2;
  readonly UnifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly AudioFillerSettings?: AudioFillerSettings;
  readonly SpeechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly Intents?: globalThis.ReadonlyArray<Intent>;
  readonly VoiceSettings?: VoiceSettings;
};

type S3Location = {
  readonly S3ObjectVersion?: string;
  readonly S3Bucket: S3BucketName;
  readonly S3ObjectKey: S3ObjectKey;
};

type ReplicaRegion = string;

type Replication = {
  readonly ReplicaRegions: globalThis.ReadonlyArray<ReplicaRegion>;
};

type LambdaCodeHook = {
  readonly LambdaArn: string;
  readonly CodeHookInterfaceVersion: string;
};

type CodeHookSpecification = {
  readonly LambdaCodeHook: LambdaCodeHook;
};

type BotAliasLocaleSettings = {
  readonly CodeHookSpecification?: CodeHookSpecification;
  readonly Enabled: boolean;
};

type BotAliasLocaleSettingsItem = {
  readonly LocaleId: string;
  readonly BotAliasLocaleSetting: BotAliasLocaleSettings;
};

type BotAliasLocaleSettingsList =
  globalThis.ReadonlyArray<BotAliasLocaleSettingsItem>;

type CloudWatchLogGroupLogDestination = {
  readonly CloudWatchLogGroupArn: string;
  readonly LogPrefix: string;
};

type TextLogDestination = {
  readonly CloudWatch: CloudWatchLogGroupLogDestination;
};

type TextLogSetting = {
  readonly Destination: TextLogDestination;
  readonly Enabled: boolean;
};

type TextLogSettings = globalThis.ReadonlyArray<TextLogSetting>;

type S3BucketLogDestination = {
  readonly KmsKeyArn?: string;
  readonly LogPrefix: string;
  readonly S3BucketArn: string;
};

type AudioLogDestination = {
  readonly S3Bucket: S3BucketLogDestination;
};

type AudioLogSetting = {
  readonly Destination: AudioLogDestination;
  readonly Enabled: boolean;
};

type AudioLogSettings = globalThis.ReadonlyArray<AudioLogSetting>;

type ConversationLogSettings = {
  readonly TextLogSettings?: TextLogSettings;
  readonly AudioLogSettings?: AudioLogSettings;
};

type TestBotAliasSettings = {
  readonly Description?: Description;
  readonly BotAliasLocaleSettings?: BotAliasLocaleSettingsList;
  readonly ConversationLogSettings?: ConversationLogSettings;
  readonly SentimentAnalysisSettings?: {
    readonly DetectSentiment: boolean;
  };
};

type ResourceInputProperties_1 = {
  readonly ChildDirected: boolean;
};

type Id = string;

type BotArn = string;

type SlotValues_1 = globalThis.ReadonlyArray<SlotValueOverride_2>;

type SlotValueOverride_2 = {
  readonly Shape?: SlotShape;
  readonly Value?: SlotValue;
  readonly Values?: SlotValues_1;
};

type SlotValueOverrideMap_1 = {
  readonly SlotName?: Name;
  readonly SlotValueOverride?: SlotValueOverride_2;
};

type IntentOverride_1 = {
  readonly Slots?: globalThis.ReadonlyArray<SlotValueOverrideMap_1>;
  readonly Name?: Name;
};

type DialogState_2 = {
  readonly DialogAction?: DialogAction;
  readonly SessionAttributes?: ResourceInputItems_3;
  readonly Intent?: IntentOverride_1;
};

type DefaultConditionalBranch_1 = {
  readonly Response?: ResponseSpecification;
  readonly NextStep?: DialogState_2;
};

type ConditionalBranch_1 = {
  readonly Condition: Condition;
  readonly Response?: ResponseSpecification;
  readonly Name: Name;
  readonly NextStep: DialogState_2;
};

type ConditionalBranches_1 = globalThis.ReadonlyArray<ConditionalBranch_1>;

type ConditionalSpecification_1 = {
  readonly DefaultBranch: DefaultConditionalBranch_1;
  readonly IsActive: boolean;
  readonly ConditionalBranches: ConditionalBranches_1;
};

type PostDialogCodeHookInvocationSpecification_1 = {
  readonly SuccessResponse?: ResponseSpecification;
  readonly FailureConditional?: ConditionalSpecification_1;
  readonly TimeoutNextStep?: DialogState_2;
  readonly SuccessConditional?: ConditionalSpecification_1;
  readonly TimeoutResponse?: ResponseSpecification;
  readonly SuccessNextStep?: DialogState_2;
  readonly FailureResponse?: ResponseSpecification;
  readonly FailureNextStep?: DialogState_2;
  readonly TimeoutConditional?: ConditionalSpecification_1;
};

type DialogCodeHookInvocationSetting_1 = {
  readonly EnableCodeHookInvocation: boolean;
  readonly InvocationLabel?: Name;
  readonly IsActive: boolean;
  readonly PostCodeHookSpecification: PostDialogCodeHookInvocationSpecification_1;
};

type InitialResponseSetting_1 = {
  readonly CodeHook?: DialogCodeHookInvocationSetting_1;
  readonly InitialResponse?: ResponseSpecification;
  readonly Conditional?: ConditionalSpecification_1;
  readonly NextStep?: DialogState_2;
};

type PostFulfillmentStatusSpecification_1 = {
  readonly SuccessResponse?: ResponseSpecification;
  readonly FailureConditional?: ConditionalSpecification_1;
  readonly TimeoutNextStep?: DialogState_2;
  readonly SuccessConditional?: ConditionalSpecification_1;
  readonly TimeoutResponse?: ResponseSpecification;
  readonly SuccessNextStep?: DialogState_2;
  readonly FailureResponse?: ResponseSpecification;
  readonly FailureNextStep?: DialogState_2;
  readonly TimeoutConditional?: ConditionalSpecification_1;
};

type FulfillmentCodeHookSetting_1 = {
  readonly PostFulfillmentStatusSpecification?: PostFulfillmentStatusSpecification_1;
  readonly FulfillmentUpdatesSpecification?: FulfillmentUpdatesSpecification;
  readonly IsActive?: boolean;
  readonly Enabled: boolean;
};

type IntentConfirmationSetting_1 = {
  readonly PromptSpecification: PromptSpecification;
  readonly ConfirmationResponse?: ResponseSpecification;
  readonly DeclinationConditional?: ConditionalSpecification_1;
  readonly FailureConditional?: ConditionalSpecification_1;
  readonly ConfirmationConditional?: ConditionalSpecification_1;
  readonly IsActive?: boolean;
  readonly FailureResponse?: ResponseSpecification;
  readonly CodeHook?: DialogCodeHookInvocationSetting_1;
  readonly DeclinationNextStep?: DialogState_2;
  readonly ElicitationCodeHook?: ElicitationCodeHookInvocationSetting;
  readonly ConfirmationNextStep?: DialogState_2;
  readonly FailureNextStep?: DialogState_2;
  readonly DeclinationResponse?: ResponseSpecification;
};

type SlotCaptureSetting_1 = {
  readonly CaptureConditional?: ConditionalSpecification_1;
  readonly FailureConditional?: ConditionalSpecification_1;
  readonly CaptureResponse?: ResponseSpecification;
  readonly CaptureNextStep?: DialogState_2;
  readonly FailureResponse?: ResponseSpecification;
  readonly CodeHook?: DialogCodeHookInvocationSetting_1;
  readonly FailureNextStep?: DialogState_2;
  readonly ElicitationCodeHook?: ElicitationCodeHookInvocationSetting;
};

type SlotValueElicitationSetting_1 = {
  readonly PromptSpecification?: PromptSpecification;
  readonly WaitAndContinueSpecification?: WaitAndContinueSpecification;
  readonly SlotConstraint: SlotConstraint;
  readonly SlotCaptureSetting?: SlotCaptureSetting_1;
  readonly SampleUtterances?: SampleUtterancesList;
  readonly DefaultValueSpecification?: SlotDefaultValueSpecification;
};

type Slot_1 = {
  readonly Description?: Description;
  readonly SlotTypeName: SlotTypeName;
  readonly ValueElicitationSetting: SlotValueElicitationSetting_1;
  readonly SubSlotSetting?: SubSlotSetting;
  readonly ObfuscationSetting?: ObfuscationSetting;
  readonly Name: Name;
  readonly MultipleValuesSetting?: MultipleValuesSetting;
};

type IntentClosingSetting_1 = {
  readonly IsActive?: boolean;
  readonly ClosingResponse?: ResponseSpecification;
  readonly Conditional?: ConditionalSpecification_1;
  readonly NextStep?: DialogState_2;
};

type Intent_1 = {
  readonly QInConnectIntentConfiguration?: QInConnectIntentConfiguration;
  readonly Description?: Description;
  readonly ParentIntentSignature?: ParentIntentSignature;
  readonly InitialResponseSetting?: InitialResponseSetting_1;
  readonly BedrockAgentIntentConfiguration?: BedrockAgentIntentConfiguration;
  readonly FulfillmentCodeHook?: FulfillmentCodeHookSetting_1;
  readonly IntentConfirmationSetting?: IntentConfirmationSetting_1;
  readonly Name: Name;
  readonly Slots?: globalThis.ReadonlyArray<Slot_1>;
  readonly QnAIntentConfiguration?: QnAIntentConfiguration;
  readonly DialogCodeHook?: DialogCodeHookSetting;
  readonly InputContexts?: InputContextsList;
  readonly KendraConfiguration?: KendraConfiguration;
  readonly IntentClosingSetting?: IntentClosingSetting_1;
  readonly DisplayName?: DisplayName;
  readonly OutputContexts?: OutputContextsList;
  readonly SlotPriorities?: SlotPrioritiesList;
  readonly SampleUtterances?: SampleUtterancesList;
};

type BotLocale_1 = {
  readonly NluConfidenceThreshold: ConfidenceThreshold;
  readonly LocaleId: LocaleId;
  readonly Description?: Description;
  readonly GenerativeAISettings?: GenerativeAISettings;
  readonly CustomVocabulary?: CustomVocabulary;
  readonly SpeechRecognitionSettings?: SpeechRecognitionSettings;
  readonly SlotTypes?: ResourceInputItems_2;
  readonly UnifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly AudioFillerSettings?: AudioFillerSettings;
  readonly SpeechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly Intents?: globalThis.ReadonlyArray<Intent_1>;
  readonly VoiceSettings?: VoiceSettings;
};
