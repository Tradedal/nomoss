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
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{19}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w \\-\\.',@:;/]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9-_]{0,126}[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z\\-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w \\-\\.',@:;]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(DRAFT|[1-9][0-9]*)$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:elemental-inference[a-z\\-]*:[a-z0-9\\-]+:[0-9]{12}:[a-z\\-]+\\/[a-zA-Z0-9]{1,19}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z_][A-Za-z0-9_]{0,63}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{N} .,?!'\"\u2019\u201C\u201D()\\-:;/&%]*$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9-]{1,63}[.][a-z0-9-.:]{1,76}|arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:(custom-model|provisioned-model)\\/.+)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

export const AssociateFeedResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
      id: Schema_String.check(schemaPattern),
    }),
);

export type AssociateFeedResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerErrorException = AccessDeniedException;

export type InternalServerErrorException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const TooManyRequestException = AccessDeniedException;

export type TooManyRequestException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateQuestionSetVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      sha256: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreateQuestionSetVersionRequest = {
  readonly id: typeof Schema_String.Type;
  readonly sha256?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const DeleteDictionaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(19),
      schemaPattern_4,
    ),
  }),
);

export type DeleteDictionaryRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
  }),
);

export type DeleteFeedRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteFeedPolicyRequest = DeleteFeedRequest;

export type DeleteFeedPolicyRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteFunctionRequest = DeleteFeedRequest;

export type DeleteFunctionRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteQuestionSetRequest = DeleteFeedRequest;

export type DeleteQuestionSetRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteQuestionSetResponseContent = AssociateFeedResponseContent;

export type DeleteQuestionSetResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const DeleteQuestionSetVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      questionSetVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_9,
      ),
    }),
);

export type DeleteQuestionSetVersionRequest = {
  readonly id: typeof Schema_String.Type;
  readonly questionSetVersion: typeof Schema_String.Type;
};

export const DeleteScheduleActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      actionName: Schema_String.check(schemaPattern_3),
    }),
);

export type DeleteScheduleActionRequest = {
  readonly id: typeof Schema_String.Type;
  readonly actionName: typeof Schema_String.Type;
};

export const DeleteScheduleActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actionName: Schema_String.check(schemaPattern_3),
    }),
  );

export type DeleteScheduleActionResponseContent = {
  readonly actionName: typeof Schema_String.Type;
};

export const DisassociateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    associatedResourceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    dryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DisassociateFeedRequest = {
  readonly id: typeof Schema_String.Type;
  readonly associatedResourceName: typeof Schema_String.Type;
  readonly dryRun?: typeof Schema_Boolean.Type;
};

export const DisassociateFeedResponseContent = AssociateFeedResponseContent;

export type DisassociateFeedResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const ExportDictionaryEntriesRequest = DeleteDictionaryRequest;

export type ExportDictionaryEntriesRequest = {
  readonly id: typeof Schema_String.Type;
};

export const ExportDictionaryEntriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entries: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(40960))),
      ),
    }),
  );

export type ExportDictionaryEntriesResponseContent = {
  readonly entries?: typeof Schema_String.Type;
};

export const GetDictionaryRequest = DeleteDictionaryRequest;

export type GetDictionaryRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetFeedRequest = DeleteFeedRequest;

export type GetFeedRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetFeedPolicyRequest = DeleteFeedRequest;

export type GetFeedPolicyRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetFeedPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policy: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    }),
);

export type GetFeedPolicyResponseContent = {
  readonly policy: typeof Schema_String.Type;
};

export const GetFixtureRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fixtureId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }),
);

export type GetFixtureRequest = {
  readonly fixtureId: typeof Schema_String.Type;
};

export const GatewayTimedOutException = AccessDeniedException;

export type GatewayTimedOutException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException = {
  readonly message: typeof Schema_String.Type;
};

export const GetFunctionRequest = DeleteFeedRequest;

export type GetFunctionRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetQuestionSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    questionSetVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type GetQuestionSetRequest = {
  readonly id: typeof Schema_String.Type;
  readonly questionSetVersion?: typeof Schema_String.Type;
};

export const ListDictionariesRequest = /* @__PURE__ */ initializeSchema(() =>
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDictionariesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFeedsRequest = ListDictionariesRequest;

export type ListFeedsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFunctionsRequest = ListDictionariesRequest;

export type ListFunctionsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQuestionSetVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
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

export type ListQuestionSetVersionsRequest = {
  readonly id: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQuestionSetsRequest = ListDictionariesRequest;

export type ListQuestionSetsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListScheduleActionsRequest = ListQuestionSetVersionsRequest;

export type ListScheduleActionsRequest = {
  readonly id: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_10),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const PutFeedPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    policy: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }),
);

export type PutFeedPolicyRequest = {
  readonly id: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_10),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const DictionaryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DictionaryLanguage" }),
);

export type DictionaryLanguage = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMaxCodePoints(256))).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DictionaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DictionaryStatus" }),
);

export type DictionaryStatus = typeof Schema_String.Type;

export const FeedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedStatus" }),
);

export type FeedStatus = typeof Schema_String.Type;

export const FeedAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associatedResourceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "FeedAssociation" }),
);

export type FeedAssociation = {
  readonly associatedResourceName: typeof Schema_String.Type;
};

export const EventBridgeDeliveryMode: Codec<EventBridgeDeliveryMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "EventBridgeDeliveryMode" }),
  );

export type EventBridgeDeliveryMode = typeof Schema_String.Type;

export const FunctionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionStatus" }),
);

export type FunctionStatus = typeof Schema_String.Type;

export const ContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextType" }),
);

export type ContextType = typeof Schema_String.Type;

export const YesNoQuestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_12),
    question: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "YesNoQuestion" }),
);

export type YesNoQuestion = {
  readonly name: typeof Schema_String.Type;
  readonly question: typeof Schema_String.Type;
};

export const ScheduleActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleActionStatus" }),
);

export type ScheduleActionStatus = typeof Schema_String.Type;

export const Competitor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    isHome: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Competitor" }),
);

export type Competitor = {
  readonly name?: typeof Schema_String.Type;
  readonly isHome?: typeof Schema_Boolean.Type;
};

export const QuestionSetVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_7,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    sha256: Schema_String.check(schemaPattern_8),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "QuestionSetVersionSummary" }),
);

export type QuestionSetVersionSummary = {
  readonly version: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sha256: typeof Schema_String.Type;
  readonly lastModifiedAt: typeof Schema_Number.Type;
};

export const QuestionSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    id: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    latestVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "QuestionSetSummary" }),
);

export type QuestionSetSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
};

export const DataSourceSport = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceSport" }),
);

export type DataSourceSport = typeof Schema_String.Type;

export const OutputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputStatus" }),
);

export type OutputStatus = typeof Schema_String.Type;

export const PassthroughFunctionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "PassthroughFunctionTarget" }),
);

export type PassthroughFunctionTarget = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const QuestionOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_12),
    text: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "QuestionOption" }),
);

export type QuestionOption = {
  readonly name: typeof Schema_String.Type;
  readonly text: typeof Schema_String.Type;
};

export const FixedModeScheduleActionStartSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scheduledAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "FixedModeScheduleActionStartSettings" }),
  );

export type FixedModeScheduleActionStartSettings = {
  readonly scheduledAt: typeof Schema_Number.Type;
};

export const RemoveClippingDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      outputName: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "RemoveClippingDataSourceConfiguration" }),
  );

export type RemoveClippingDataSourceConfiguration = {
  readonly outputName: typeof Schema_String.Type;
};

export const ScheduleActionErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleActionErrorCode" }),
);

export type ScheduleActionErrorCode = typeof Schema_String.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterName" }),
);

export type FilterName = typeof Schema_String.Type;

export const BedrockApi = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BedrockApi" }),
);

export type BedrockApi = typeof Schema_String.Type;

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fixtureId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = {
  readonly fixtureId: typeof Schema_String.Type;
};

export const TemplateGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    templateUris: Schema_Array(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(255),
        schemaPattern_15,
      ),
    ).check(isMinLength(1), isMaxLength(2)),
  }).annotate({ identifier: "TemplateGroup" }),
);

export type TemplateGroup = {
  readonly name: typeof Schema_String.Type;
  readonly templateUris: ReadonlyArray<typeof Schema_String.Type>;
};

export const TranscriptionLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscriptionLanguage" }),
);

export type TranscriptionLanguage = typeof Schema_String.Type;

export const AspectRatio = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    width: Schema_Number.check(Schema_isFinite()),
    height: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AspectRatio" }),
);

export type AspectRatio = {
  readonly width: typeof Schema_Number.Type;
  readonly height: typeof Schema_Number.Type;
};

export const ProfanityFilterMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfanityFilterMode" }),
);

export type ProfanityFilterMode = typeof Schema_String.Type;

export const SummaryGenerationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SummaryGenerationMode" }),
);

export type SummaryGenerationMode = typeof Schema_String.Type;

export const ExtendedAnalysisMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExtendedAnalysisMode" }),
);

export type ExtendedAnalysisMode = typeof Schema_String.Type;

export const SubtitlingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputName: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "SubtitlingSettings" }),
);

export type SubtitlingSettings = {
  readonly outputName: typeof Schema_String.Type;
};

export const ContextualMetadataSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputName: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "ContextualMetadataSettings" }),
);

export type ContextualMetadataSettings = {
  readonly outputName: typeof Schema_String.Type;
};

export const ClippingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputName: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "ClippingSettings" }),
);

export type ClippingSettings = {
  readonly outputName: typeof Schema_String.Type;
};

export const QuestionSetReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    questionSetId: Schema_String.check(schemaPattern),
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "QuestionSetReference" }),
);

export type QuestionSetReference = {
  readonly questionSetId: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const FixedIntervalTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    intervalSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }).annotate({ identifier: "FixedIntervalTrigger" }),
);

export type FixedIntervalTrigger = {
  readonly intervalSeconds: typeof Schema_Number.Type;
};

export const ShotTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ShotTrigger" }),
);

export type ShotTrigger = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const SceneTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SceneTrigger" }),
);

export type SceneTrigger = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ClipTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ClipTrigger" }),
);

export type ClipTrigger = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FrameSize = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    widthPixels: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1280).annotate({
        expected: "a value less than or equal to 1280",
      }),
    ),
    heightPixels: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(720).annotate({
        expected: "a value less than or equal to 720",
      }),
    ),
  }).annotate({ identifier: "FrameSize" }),
);

export type FrameSize = {
  readonly widthPixels: typeof Schema_Number.Type;
  readonly heightPixels: typeof Schema_Number.Type;
};

export const FrameSamplingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FrameSamplingMode" }),
);

export type FrameSamplingMode = typeof Schema_String.Type;

export const UpdateDictionaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(19),
      schemaPattern_4,
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    language: optionalKey(optionalRestJsonMember(DictionaryLanguage)),
    entries: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(40960))),
    ),
  }),
);

export type UpdateDictionaryRequest = {
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly language?: DictionaryLanguage;
  readonly entries?: typeof Schema_String.Type;
};

export const CreateDictionaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    language: DictionaryLanguage,
    entries: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(40960))),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDictionaryRequest = {
  readonly name: typeof Schema_String.Type;
  readonly language: DictionaryLanguage;
  readonly entries?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_10),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateDictionaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      arn: Schema_String,
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      language: DictionaryLanguage,
      status: DictionaryStatus,
      references: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDictionaryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly language: DictionaryLanguage;
  readonly status: DictionaryStatus;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const DeleteDictionaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      status: DictionaryStatus,
    }),
);

export type DeleteDictionaryResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status: DictionaryStatus;
};

export const GetDictionaryResponseContent = CreateDictionaryResponseContent;

export type GetDictionaryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly language: DictionaryLanguage;
  readonly status: DictionaryStatus;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const UpdateDictionaryResponseContent = CreateDictionaryResponseContent;

export type UpdateDictionaryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly language: DictionaryLanguage;
  readonly status: DictionaryStatus;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const DictionarySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(19),
      schemaPattern_4,
    ),
    name: Schema_String.check(schemaPattern_3),
    language: DictionaryLanguage,
    status: DictionaryStatus,
  }).annotate({ identifier: "DictionarySummary" }),
);

export type DictionarySummary = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly language: DictionaryLanguage;
  readonly status: DictionaryStatus;
};

export const DeleteFeedResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    id: Schema_String.check(schemaPattern),
    status: FeedStatus,
  }),
);

export type DeleteFeedResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status: FeedStatus;
};

export const FeedSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    id: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    association: optionalKey(optionalRestJsonMember(FeedAssociation)),
    status: FeedStatus,
  }).annotate({ identifier: "FeedSummary" }),
);

export type FeedSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly association?: FeedAssociation;
  readonly status: FeedStatus;
};

export const DeleteFunctionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
      id: Schema_String.check(schemaPattern),
      status: FunctionStatus,
    }),
);

export type DeleteFunctionResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status: FunctionStatus;
};

export const GetFixtureResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fixtureId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    name: Schema_String,
    fixtureGroup: optionalKey(optionalRestJsonMember(Schema_String)),
    scheduledStart: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_String,
    competitors: Schema_Array(Competitor).check(isMaxLength(30)),
  }),
);

export type GetFixtureResponseContent = {
  readonly fixtureId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly fixtureGroup?: typeof Schema_String.Type;
  readonly scheduledStart?: typeof Schema_String.Type;
  readonly status: typeof Schema_String.Type;
  readonly competitors: ReadonlyArray<Competitor>;
};

export const FixtureSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fixtureId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    name: Schema_String,
    fixtureGroup: optionalKey(optionalRestJsonMember(Schema_String)),
    scheduledStart: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_String,
    competitors: Schema_Array(Competitor).check(isMaxLength(30)),
  }).annotate({ identifier: "FixtureSummary" }),
);

export type FixtureSummary = {
  readonly fixtureId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly fixtureGroup?: typeof Schema_String.Type;
  readonly scheduledStart?: typeof Schema_String.Type;
  readonly status: typeof Schema_String.Type;
  readonly competitors: ReadonlyArray<Competitor>;
};

export const ListQuestionSetVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versions: Schema_Array(QuestionSetVersionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListQuestionSetVersionsResponseContent = {
  readonly versions: ReadonlyArray<QuestionSetVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQuestionSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      questionSets: Schema_Array(QuestionSetSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListQuestionSetsResponseContent = {
  readonly questionSets: ReadonlyArray<QuestionSetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateOutputStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputName: Schema_String.check(schemaPattern_3),
    status: OutputStatus,
  }).annotate({ identifier: "UpdateOutputStatus" }),
);

export type UpdateOutputStatus = {
  readonly outputName: typeof Schema_String.Type;
  readonly status: OutputStatus;
};

export const YesNoPerOptionQuestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_12),
    question: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_13,
    ),
    options: Schema_Array(QuestionOption).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }).annotate({ identifier: "YesNoPerOptionQuestion" }),
);

export type YesNoPerOptionQuestion = {
  readonly name: typeof Schema_String.Type;
  readonly question: typeof Schema_String.Type;
  readonly options: ReadonlyArray<QuestionOption>;
};

export const ChooseOneQuestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_12),
    question: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_13,
    ),
    options: Schema_Array(QuestionOption).check(
      isMinLength(2),
      isMaxLength(26),
    ),
  }).annotate({ identifier: "ChooseOneQuestion" }),
);

export type ChooseOneQuestion = {
  readonly name: typeof Schema_String.Type;
  readonly question: typeof Schema_String.Type;
  readonly options: ReadonlyArray<QuestionOption>;
};

export const ScheduleActionStartConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          fixedModeScheduleActionStartSettings:
            FixedModeScheduleActionStartSettings,
        }).annotate({ title: "fixedModeScheduleActionStartSettings" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ScheduleActionStartConfiguration" }),
  );

export type ScheduleActionStartConfiguration = {
  readonly fixedModeScheduleActionStartSettings: FixedModeScheduleActionStartSettings;
};

export const ScheduleActionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: ScheduleActionErrorCode,
    errorMessage: Schema_String,
  }).annotate({ identifier: "ScheduleActionError" }),
);

export type ScheduleActionError = {
  readonly errorCode: ScheduleActionErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: FilterName,
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMaxLength(10)),
  }).annotate({ identifier: "SearchFilter" }),
);

export type SearchFilter = {
  readonly name: FilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const BedrockFunctionTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    api: BedrockApi,
    model: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "BedrockFunctionTarget" }),
);

export type BedrockFunctionTarget = {
  readonly api: BedrockApi;
  readonly model: typeof Schema_String.Type;
};

export const UpdateClippingDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      outputName: Schema_String.check(schemaPattern_3),
      dataSourceConfiguration: DataSourceConfiguration,
    }).annotate({ identifier: "UpdateClippingDataSourceConfiguration" }),
  );

export type UpdateClippingDataSourceConfiguration = {
  readonly outputName: typeof Schema_String.Type;
  readonly dataSourceConfiguration: DataSourceConfiguration;
};

export const ClippingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    callbackMetadata: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_6),
      ),
    ),
    dataSourceConfiguration: optionalKey(
      optionalRestJsonMember(DataSourceConfiguration),
    ),
  }).annotate({ identifier: "ClippingConfig" }),
);

export type ClippingConfig = {
  readonly callbackMetadata?: typeof Schema_String.Type;
  readonly dataSourceConfiguration?: DataSourceConfiguration;
};

export const CroppingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateGroup).check(isMinLength(1), isMaxLength(4)),
      ),
    ),
  }).annotate({ identifier: "CroppingConfig" }),
);

export type CroppingConfig = {
  readonly templateGroups?: ReadonlyArray<TemplateGroup>;
};

export const SubtitlingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    language: TranscriptionLanguage,
    aspectRatio: optionalKey(optionalRestJsonMember(AspectRatio)),
    dictionary: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
    ),
    profanityFilter: optionalKey(optionalRestJsonMember(ProfanityFilterMode)),
  }).annotate({ identifier: "SubtitlingConfig" }),
);

export type SubtitlingConfig = {
  readonly language: TranscriptionLanguage;
  readonly aspectRatio?: AspectRatio;
  readonly dictionary?: typeof Schema_String.Type;
  readonly profanityFilter?: ProfanityFilterMode;
};

export const CustomQuestionsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shot: optionalKey(optionalRestJsonMember(QuestionSetReference)),
    scene: optionalKey(optionalRestJsonMember(QuestionSetReference)),
  }).annotate({ identifier: "CustomQuestionsConfig" }),
);

export type CustomQuestionsConfig = {
  readonly shot?: QuestionSetReference;
  readonly scene?: QuestionSetReference;
};

export const Trigger = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fixedInterval: FixedIntervalTrigger,
      }).annotate({ title: "fixedInterval" }),
      Struct({
        perShot: ShotTrigger,
      }).annotate({ title: "perShot" }),
      Struct({
        perScene: SceneTrigger,
      }).annotate({ title: "perScene" }),
      Struct({
        perClip: ClipTrigger,
      }).annotate({ title: "perClip" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Trigger" }),
);

export type Trigger =
  | {
      readonly fixedInterval: FixedIntervalTrigger;
    }
  | {
      readonly perShot: ShotTrigger;
    }
  | {
      readonly perScene: SceneTrigger;
    }
  | {
      readonly perClip: ClipTrigger;
    };

export const FrameSamplingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: FrameSamplingMode,
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FrameSamplingStrategy" }),
);

export type FrameSamplingStrategy = {
  readonly mode: FrameSamplingMode;
  readonly count?: typeof Schema_Number.Type;
};

export const ListDictionariesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dictionaries: Schema_Array(DictionarySummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDictionariesResponseContent = {
  readonly dictionaries: ReadonlyArray<DictionarySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFeedsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feeds: Schema_Array(FeedSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFeedsResponseContent = {
  readonly feeds: ReadonlyArray<FeedSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchFixturesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fixtures: Schema_Array(FixtureSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchFixturesResponseContent = {
  readonly fixtures: ReadonlyArray<FixtureSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateQuestionSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    yesNo: optionalKey(
      optionalRestJsonMember(
        Schema_Array(YesNoQuestion).check(isMaxLength(50)),
      ),
    ),
    yesNoPerOption: optionalKey(
      optionalRestJsonMember(
        Schema_Array(YesNoPerOptionQuestion).check(isMaxLength(10)),
      ),
    ),
    chooseOne: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ChooseOneQuestion).check(isMaxLength(10)),
      ),
    ),
    name: Schema_String.check(schemaPattern_3),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateQuestionSetRequest = {
  readonly yesNo?: ReadonlyArray<YesNoQuestion>;
  readonly yesNoPerOption?: ReadonlyArray<YesNoPerOptionQuestion>;
  readonly chooseOne?: ReadonlyArray<ChooseOneQuestion>;
  readonly name: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateQuestionSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      yesNo: optionalKey(
        optionalRestJsonMember(
          Schema_Array(YesNoQuestion).check(isMaxLength(50)),
        ),
      ),
      yesNoPerOption: optionalKey(
        optionalRestJsonMember(
          Schema_Array(YesNoPerOptionQuestion).check(isMaxLength(10)),
        ),
      ),
      chooseOne: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ChooseOneQuestion).check(isMaxLength(10)),
        ),
      ),
      arn: Schema_String,
      id: Schema_String.check(schemaPattern),
      name: Schema_String.check(schemaPattern_3),
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_7,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      latestVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      sha256: Schema_String.check(schemaPattern_8),
      references: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateQuestionSetResponseContent = {
  readonly yesNo?: ReadonlyArray<YesNoQuestion>;
  readonly yesNoPerOption?: ReadonlyArray<YesNoPerOptionQuestion>;
  readonly chooseOne?: ReadonlyArray<ChooseOneQuestion>;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly sha256: typeof Schema_String.Type;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const CreateQuestionSetVersionResponseContent =
  CreateQuestionSetResponseContent;

export type CreateQuestionSetVersionResponseContent = {
  readonly yesNo?: ReadonlyArray<YesNoQuestion>;
  readonly yesNoPerOption?: ReadonlyArray<YesNoPerOptionQuestion>;
  readonly chooseOne?: ReadonlyArray<ChooseOneQuestion>;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly sha256: typeof Schema_String.Type;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const GetQuestionSetResponseContent = CreateQuestionSetResponseContent;

export type GetQuestionSetResponseContent = {
  readonly yesNo?: ReadonlyArray<YesNoQuestion>;
  readonly yesNoPerOption?: ReadonlyArray<YesNoPerOptionQuestion>;
  readonly chooseOne?: ReadonlyArray<ChooseOneQuestion>;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly sha256: typeof Schema_String.Type;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const UpdateQuestionSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    yesNo: optionalKey(
      optionalRestJsonMember(
        Schema_Array(YesNoQuestion).check(isMaxLength(50)),
      ),
    ),
    yesNoPerOption: optionalKey(
      optionalRestJsonMember(
        Schema_Array(YesNoPerOptionQuestion).check(isMaxLength(10)),
      ),
    ),
    chooseOne: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ChooseOneQuestion).check(isMaxLength(10)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type UpdateQuestionSetRequest = {
  readonly id: typeof Schema_String.Type;
  readonly yesNo?: ReadonlyArray<YesNoQuestion>;
  readonly yesNoPerOption?: ReadonlyArray<YesNoPerOptionQuestion>;
  readonly chooseOne?: ReadonlyArray<ChooseOneQuestion>;
  readonly name?: typeof Schema_String.Type;
};

export const UpdateQuestionSetResponseContent =
  CreateQuestionSetResponseContent;

export type UpdateQuestionSetResponseContent = {
  readonly yesNo?: ReadonlyArray<YesNoQuestion>;
  readonly yesNoPerOption?: ReadonlyArray<YesNoPerOptionQuestion>;
  readonly chooseOne?: ReadonlyArray<ChooseOneQuestion>;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly sha256: typeof Schema_String.Type;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const SearchFixturesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sport: DataSourceSport,
    startDate: Schema_String.check(schemaPattern_11),
    endDate: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    filters: optionalKey(
      optionalRestJsonMember(Schema_Array(SearchFilter).check(isMaxLength(10))),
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

export type SearchFixturesRequest = {
  readonly sport: DataSourceSport;
  readonly startDate: typeof Schema_String.Type;
  readonly endDate?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<SearchFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const FunctionTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        bedrock: BedrockFunctionTarget,
      }).annotate({ title: "bedrock" }),
      Struct({
        passthrough: PassthroughFunctionTarget,
      }).annotate({ title: "passthrough" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FunctionTarget" }),
);

export type FunctionTarget =
  | {
      readonly bedrock: BedrockFunctionTarget;
    }
  | {
      readonly passthrough: PassthroughFunctionTarget;
    };

export const ScheduleActionOperation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        updateOutputStatus: UpdateOutputStatus,
      }).annotate({ title: "updateOutputStatus" }),
      Struct({
        updateClippingDataSourceConfiguration:
          UpdateClippingDataSourceConfiguration,
      }).annotate({ title: "updateClippingDataSourceConfiguration" }),
      Struct({
        removeClippingDataSourceConfiguration:
          RemoveClippingDataSourceConfiguration,
      }).annotate({ title: "removeClippingDataSourceConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ScheduleActionOperation" }),
);

export type ScheduleActionOperation =
  | {
      readonly updateOutputStatus: UpdateOutputStatus;
    }
  | {
      readonly updateClippingDataSourceConfiguration: UpdateClippingDataSourceConfiguration;
    }
  | {
      readonly removeClippingDataSourceConfiguration: RemoveClippingDataSourceConfiguration;
    };

export const ContextualMetadataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    summaryGeneration: optionalKey(
      optionalRestJsonMember(SummaryGenerationMode),
    ),
    extendedAnalysis: optionalKey(optionalRestJsonMember(ExtendedAnalysisMode)),
    customQuestions: optionalKey(optionalRestJsonMember(CustomQuestionsConfig)),
  }).annotate({ identifier: "ContextualMetadataConfig" }),
);

export type ContextualMetadataConfig = {
  readonly summaryGeneration?: SummaryGenerationMode;
  readonly extendedAnalysis?: ExtendedAnalysisMode;
  readonly customQuestions?: CustomQuestionsConfig;
};

export const FrameSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frameSampling: FrameSamplingStrategy,
    frameSize: optionalKey(optionalRestJsonMember(FrameSize)),
  }).annotate({ identifier: "FrameSettings" }),
);

export type FrameSettings = {
  readonly frameSampling: FrameSamplingStrategy;
  readonly frameSize?: FrameSize;
};

export const CreateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    target: FunctionTarget,
    requestExpression: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(5120),
    ),
    responseExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(5120),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    eventBridgeDelivery: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<EventBridgeDeliveryMode> => EventBridgeDeliveryMode,
        ).annotate({ default: "DISABLED" }),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFunctionRequest = {
  readonly name: typeof Schema_String.Type;
  readonly target: FunctionTarget;
  readonly requestExpression: typeof Schema_String.Type;
  readonly responseExpression?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventBridgeDelivery?: EventBridgeDeliveryMode;
  readonly tags?: TagMap;
};

export const CreateFunctionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      target: FunctionTarget,
      requestExpression: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(5120),
      ),
      responseExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(5120),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      eventBridgeDelivery: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<EventBridgeDeliveryMode> => EventBridgeDeliveryMode,
          ).annotate({ default: "DISABLED" }),
        ),
      ),
      arn: Schema_String,
      id: Schema_String.check(schemaPattern),
      status: FunctionStatus,
      references: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      contextTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ContextType).check(isMaxLength(10)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateFunctionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly target: FunctionTarget;
  readonly requestExpression: typeof Schema_String.Type;
  readonly responseExpression?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventBridgeDelivery?: EventBridgeDeliveryMode;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status: FunctionStatus;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly contextTypes?: ReadonlyArray<ContextType>;
  readonly tags?: TagMap;
};

export const GetFunctionResponseContent = CreateFunctionResponseContent;

export type GetFunctionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly target: FunctionTarget;
  readonly requestExpression: typeof Schema_String.Type;
  readonly responseExpression?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventBridgeDelivery?: EventBridgeDeliveryMode;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status: FunctionStatus;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly contextTypes?: ReadonlyArray<ContextType>;
  readonly tags?: TagMap;
};

export const UpdateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    target: optionalKey(optionalRestJsonMember(FunctionTarget)),
    requestExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(5120),
        ),
      ),
    ),
    responseExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(5120),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    eventBridgeDelivery: optionalKey(
      optionalRestJsonMember(EventBridgeDeliveryMode),
    ),
  }),
);

export type UpdateFunctionRequest = {
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly target?: FunctionTarget;
  readonly requestExpression?: typeof Schema_String.Type;
  readonly responseExpression?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventBridgeDelivery?: EventBridgeDeliveryMode;
};

export const UpdateFunctionResponseContent = CreateFunctionResponseContent;

export type UpdateFunctionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly target: FunctionTarget;
  readonly requestExpression: typeof Schema_String.Type;
  readonly responseExpression?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventBridgeDelivery?: EventBridgeDeliveryMode;
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status: FunctionStatus;
  readonly references?: ReadonlyArray<typeof Schema_String.Type>;
  readonly contextTypes?: ReadonlyArray<ContextType>;
  readonly tags?: TagMap;
};

export const FunctionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    id: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    status: FunctionStatus,
    target: optionalKey(optionalRestJsonMember(FunctionTarget)),
    contextTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(ContextType).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "FunctionSummary" }),
);

export type FunctionSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: FunctionStatus;
  readonly target?: FunctionTarget;
  readonly contextTypes?: ReadonlyArray<ContextType>;
};

export const CreateScheduleActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      actionName: Schema_String.check(schemaPattern_3),
      startConfiguration: ScheduleActionStartConfiguration,
      operations: Schema_Array(ScheduleActionOperation).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type CreateScheduleActionRequest = {
  readonly id: typeof Schema_String.Type;
  readonly actionName: typeof Schema_String.Type;
  readonly startConfiguration: ScheduleActionStartConfiguration;
  readonly operations: ReadonlyArray<ScheduleActionOperation>;
};

export const CreateScheduleActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actionName: Schema_String.check(schemaPattern_3),
      startConfiguration: ScheduleActionStartConfiguration,
      operations: Schema_Array(ScheduleActionOperation).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      status: ScheduleActionStatus,
      error: optionalKey(optionalRestJsonMember(ScheduleActionError)),
    }),
  );

export type CreateScheduleActionResponseContent = {
  readonly actionName: typeof Schema_String.Type;
  readonly startConfiguration: ScheduleActionStartConfiguration;
  readonly operations: ReadonlyArray<ScheduleActionOperation>;
  readonly status: ScheduleActionStatus;
  readonly error?: ScheduleActionError;
};

export const ScheduleAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: Schema_String.check(schemaPattern_3),
    startConfiguration: ScheduleActionStartConfiguration,
    operations: Schema_Array(ScheduleActionOperation).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    status: ScheduleActionStatus,
    error: optionalKey(optionalRestJsonMember(ScheduleActionError)),
  }).annotate({ identifier: "ScheduleAction" }),
);

export type ScheduleAction = {
  readonly actionName: typeof Schema_String.Type;
  readonly startConfiguration: ScheduleActionStartConfiguration;
  readonly operations: ReadonlyArray<ScheduleActionOperation>;
  readonly status: ScheduleActionStatus;
  readonly error?: ScheduleActionError;
};

export const FunctionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionArn: Schema_String,
    trigger: Trigger,
    frameSettings: optionalKey(optionalRestJsonMember(FrameSettings)),
    subtitlingSettings: optionalKey(optionalRestJsonMember(SubtitlingSettings)),
    contextualMetadataSettings: optionalKey(
      optionalRestJsonMember(ContextualMetadataSettings),
    ),
    clippingSettings: optionalKey(optionalRestJsonMember(ClippingSettings)),
  }).annotate({ identifier: "FunctionConfig" }),
);

export type FunctionConfig = {
  readonly functionArn: typeof Schema_String.Type;
  readonly trigger: Trigger;
  readonly frameSettings?: FrameSettings;
  readonly subtitlingSettings?: SubtitlingSettings;
  readonly contextualMetadataSettings?: ContextualMetadataSettings;
  readonly clippingSettings?: ClippingSettings;
};

export const ListFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      functions: Schema_Array(FunctionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFunctionsResponseContent = {
  readonly functions: ReadonlyArray<FunctionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListScheduleActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scheduleActions: Schema_Array(ScheduleAction).check(isMaxLength(100)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListScheduleActionsResponseContent = {
  readonly scheduleActions: ReadonlyArray<ScheduleAction>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cropping: CroppingConfig,
      }).annotate({ title: "cropping" }),
      Struct({
        clipping: ClippingConfig,
      }).annotate({ title: "clipping" }),
      Struct({
        subtitling: SubtitlingConfig,
      }).annotate({ title: "subtitling" }),
      Struct({
        contextualMetadata: ContextualMetadataConfig,
      }).annotate({ title: "contextualMetadata" }),
      Struct({
        function: FunctionConfig,
      }).annotate({ title: "function" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig =
  | {
      readonly cropping: CroppingConfig;
    }
  | {
      readonly clipping: ClippingConfig;
    }
  | {
      readonly subtitling: SubtitlingConfig;
    }
  | {
      readonly contextualMetadata: ContextualMetadataConfig;
    }
  | {
      readonly function: FunctionConfig;
    };

export const CreateOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    outputConfig: OutputConfig,
    status: OutputStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_6),
      ),
    ),
  }).annotate({ identifier: "CreateOutput" }),
);

export type CreateOutput = {
  readonly name: typeof Schema_String.Type;
  readonly outputConfig: OutputConfig;
  readonly status: OutputStatus;
  readonly description?: typeof Schema_String.Type;
};

export const GetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    outputConfig: OutputConfig,
    status: OutputStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_6),
      ),
    ),
    fromAssociation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GetOutput" }),
);

export type GetOutput = {
  readonly name: typeof Schema_String.Type;
  readonly outputConfig: OutputConfig;
  readonly status: OutputStatus;
  readonly description?: typeof Schema_String.Type;
  readonly fromAssociation?: typeof Schema_Boolean.Type;
};

export const UpdateOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    outputConfig: OutputConfig,
    status: OutputStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_6),
      ),
    ),
    fromAssociation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "UpdateOutput" }),
);

export type UpdateOutput = {
  readonly name: typeof Schema_String.Type;
  readonly outputConfig: OutputConfig;
  readonly status: OutputStatus;
  readonly description?: typeof Schema_String.Type;
  readonly fromAssociation?: typeof Schema_Boolean.Type;
};

export const AssociateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    associatedResourceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    outputs: Schema_Array(CreateOutput),
    dryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type AssociateFeedRequest = {
  readonly id: typeof Schema_String.Type;
  readonly associatedResourceName: typeof Schema_String.Type;
  readonly outputs: ReadonlyArray<CreateOutput>;
  readonly dryRun?: typeof Schema_Boolean.Type;
};

export const CreateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    accessRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    outputs: Schema_Array(CreateOutput),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFeedRequest = {
  readonly name: typeof Schema_String.Type;
  readonly accessRoleArn?: typeof Schema_String.Type;
  readonly outputs: ReadonlyArray<CreateOutput>;
  readonly tags?: TagMap;
};

export const CreateFeedResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    name: Schema_String.check(schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    dataEndpoints: Schema_Array(Schema_String),
    outputs: Schema_Array(GetOutput),
    accessRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    status: FeedStatus,
    association: optionalKey(optionalRestJsonMember(FeedAssociation)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFeedResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly dataEndpoints: ReadonlyArray<typeof Schema_String.Type>;
  readonly outputs: ReadonlyArray<GetOutput>;
  readonly accessRoleArn?: typeof Schema_String.Type;
  readonly status: FeedStatus;
  readonly association?: FeedAssociation;
  readonly tags?: TagMap;
};

export const GetFeedResponseContent = CreateFeedResponseContent;

export type GetFeedResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly dataEndpoints: ReadonlyArray<typeof Schema_String.Type>;
  readonly outputs: ReadonlyArray<GetOutput>;
  readonly accessRoleArn?: typeof Schema_String.Type;
  readonly status: FeedStatus;
  readonly association?: FeedAssociation;
  readonly tags?: TagMap;
};

export const UpdateFeedResponseContent = CreateFeedResponseContent;

export type UpdateFeedResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly dataEndpoints: ReadonlyArray<typeof Schema_String.Type>;
  readonly outputs: ReadonlyArray<GetOutput>;
  readonly accessRoleArn?: typeof Schema_String.Type;
  readonly status: FeedStatus;
  readonly association?: FeedAssociation;
  readonly tags?: TagMap;
};

export const UpdateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    accessRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_String.check(schemaPattern),
    outputs: Schema_Array(UpdateOutput),
  }),
);

export type UpdateFeedRequest = {
  readonly name: typeof Schema_String.Type;
  readonly accessRoleArn?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly outputs: ReadonlyArray<UpdateOutput>;
};
