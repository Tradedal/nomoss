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
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{19}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w \\-\\.',@:;/]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9-_]{0,126}[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws[a-z\\-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:elemental-inference[a-z\\-]*:[a-z0-9\\-]+:[0-9]{12}:[a-z]+\\/[a-zA-Z0-9]{1,19}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w \\-\\.',@:;]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

export const AssociateFeedResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String,
      id: Schema_String.check(schemaPattern),
    }),
);

export type AssociateFeedResponseContent =
  typeof AssociateFeedResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerErrorException = AccessDeniedException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const TooManyRequestException = AccessDeniedException;

export type TooManyRequestException = typeof TooManyRequestException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteDictionaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(19),
      schemaPattern_4,
    ),
  }),
);

export type DeleteDictionaryRequest = typeof DeleteDictionaryRequest.Type;

export const DeleteFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
  }),
);

export type DeleteFeedRequest = typeof DeleteFeedRequest.Type;

export const DeleteFeedPolicyRequest = DeleteFeedRequest;

export type DeleteFeedPolicyRequest = typeof DeleteFeedPolicyRequest.Type;

export const DeleteScheduleActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern),
      actionName: Schema_String.check(schemaPattern_3),
    }),
);

export type DeleteScheduleActionRequest =
  typeof DeleteScheduleActionRequest.Type;

export const DeleteScheduleActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionName: Schema_String.check(schemaPattern_3),
    }),
  );

export type DeleteScheduleActionResponseContent =
  typeof DeleteScheduleActionResponseContent.Type;

export const DisassociateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    associatedResourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DisassociateFeedRequest = typeof DisassociateFeedRequest.Type;

export const DisassociateFeedResponseContent = AssociateFeedResponseContent;

export type DisassociateFeedResponseContent =
  typeof DisassociateFeedResponseContent.Type;

export const ExportDictionaryEntriesRequest = DeleteDictionaryRequest;

export type ExportDictionaryEntriesRequest =
  typeof ExportDictionaryEntriesRequest.Type;

export const ExportDictionaryEntriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(40960)),
        ),
      ),
    }),
  );

export type ExportDictionaryEntriesResponseContent =
  typeof ExportDictionaryEntriesResponseContent.Type;

export const GetDictionaryRequest = DeleteDictionaryRequest;

export type GetDictionaryRequest = typeof GetDictionaryRequest.Type;

export const GetFeedRequest = DeleteFeedRequest;

export type GetFeedRequest = typeof GetFeedRequest.Type;

export const GetFeedPolicyRequest = DeleteFeedRequest;

export type GetFeedPolicyRequest = typeof GetFeedPolicyRequest.Type;

export const GetFeedPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
);

export type GetFeedPolicyResponseContent =
  typeof GetFeedPolicyResponseContent.Type;

export const GetFixtureRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fixtureId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }),
);

export type GetFixtureRequest = typeof GetFixtureRequest.Type;

export const GatewayTimedOutException = AccessDeniedException;

export type GatewayTimedOutException = typeof GatewayTimedOutException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ListDictionariesRequest = /* @__PURE__ */ initializeSchema(() =>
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDictionariesRequest = typeof ListDictionariesRequest.Type;

export const ListFeedsRequest = ListDictionariesRequest;

export type ListFeedsRequest = typeof ListFeedsRequest.Type;

export const ListScheduleActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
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

export type ListScheduleActionsRequest = typeof ListScheduleActionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_6),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutFeedPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type PutFeedPolicyRequest = typeof PutFeedPolicyRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_6),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const DictionaryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DictionaryLanguage" }),
);

export type DictionaryLanguage = typeof DictionaryLanguage.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256)),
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

export const DictionaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DictionaryStatus" }),
);

export type DictionaryStatus = typeof DictionaryStatus.Type;

export const FeedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedStatus" }),
);

export type FeedStatus = typeof FeedStatus.Type;

export const FeedAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    associatedResourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "FeedAssociation" }),
);

export type FeedAssociation = typeof FeedAssociation.Type;

export const ScheduleActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleActionStatus" }),
);

export type ScheduleActionStatus = typeof ScheduleActionStatus.Type;

export const Competitor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isHome: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Competitor" }),
);

export type Competitor = typeof Competitor.Type;

export const DataSourceSport = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceSport" }),
);

export type DataSourceSport = typeof DataSourceSport.Type;

export const OutputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputStatus" }),
);

export type OutputStatus = typeof OutputStatus.Type;

export const FixedModeScheduleActionStartSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "FixedModeScheduleActionStartSettings" }),
  );

export type FixedModeScheduleActionStartSettings =
  typeof FixedModeScheduleActionStartSettings.Type;

export const RemoveClippingDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputName: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "RemoveClippingDataSourceConfiguration" }),
  );

export type RemoveClippingDataSourceConfiguration =
  typeof RemoveClippingDataSourceConfiguration.Type;

export const ScheduleActionErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleActionErrorCode" }),
);

export type ScheduleActionErrorCode = typeof ScheduleActionErrorCode.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterName" }),
);

export type FilterName = typeof FilterName.Type;

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fixtureId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = typeof DataSourceConfiguration.Type;

export const TemplateGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    templateUris: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
  }).annotate({ identifier: "TemplateGroup" }),
);

export type TemplateGroup = typeof TemplateGroup.Type;

export const TranscriptionLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscriptionLanguage" }),
);

export type TranscriptionLanguage = typeof TranscriptionLanguage.Type;

export const AspectRatio = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    width: Schema_Number.check(Schema_isFinite()),
    height: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AspectRatio" }),
);

export type AspectRatio = typeof AspectRatio.Type;

export const ProfanityFilterMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfanityFilterMode" }),
);

export type ProfanityFilterMode = typeof ProfanityFilterMode.Type;

export const SummaryGenerationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SummaryGenerationMode" }),
);

export type SummaryGenerationMode = typeof SummaryGenerationMode.Type;

export const ExtendedAnalysisMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExtendedAnalysisMode" }),
);

export type ExtendedAnalysisMode = typeof ExtendedAnalysisMode.Type;

export const UpdateDictionaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(19),
      schemaPattern_4,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    language: Schema_optionalKey(optionalRestJsonMember(DictionaryLanguage)),
    entries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(40960)),
      ),
    ),
  }),
);

export type UpdateDictionaryRequest = typeof UpdateDictionaryRequest.Type;

export const CreateDictionaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    language: DictionaryLanguage,
    entries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(40960)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDictionaryRequest = typeof CreateDictionaryRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_6),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDictionaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_3),
      arn: Schema_String,
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_4,
      ),
      language: DictionaryLanguage,
      status: DictionaryStatus,
      references: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDictionaryResponseContent =
  typeof CreateDictionaryResponseContent.Type;

export const DeleteDictionaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String,
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_4,
      ),
      status: DictionaryStatus,
    }),
);

export type DeleteDictionaryResponseContent =
  typeof DeleteDictionaryResponseContent.Type;

export const GetDictionaryResponseContent = CreateDictionaryResponseContent;

export type GetDictionaryResponseContent =
  typeof GetDictionaryResponseContent.Type;

export const UpdateDictionaryResponseContent = CreateDictionaryResponseContent;

export type UpdateDictionaryResponseContent =
  typeof UpdateDictionaryResponseContent.Type;

export const DictionarySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(19),
      schemaPattern_4,
    ),
    name: Schema_String.check(schemaPattern_3),
    language: DictionaryLanguage,
    status: DictionaryStatus,
  }).annotate({ identifier: "DictionarySummary" }),
);

export type DictionarySummary = typeof DictionarySummary.Type;

export const DeleteFeedResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    id: Schema_String.check(schemaPattern),
    status: FeedStatus,
  }),
);

export type DeleteFeedResponseContent = typeof DeleteFeedResponseContent.Type;

export const FeedSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    id: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    association: Schema_optionalKey(optionalRestJsonMember(FeedAssociation)),
    status: FeedStatus,
  }).annotate({ identifier: "FeedSummary" }),
);

export type FeedSummary = typeof FeedSummary.Type;

export const GetFixtureResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fixtureId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    name: Schema_String,
    fixtureGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scheduledStart: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_String,
    competitors: Schema_Array(Competitor).check(Schema_isMaxLength(30)),
  }),
);

export type GetFixtureResponseContent = typeof GetFixtureResponseContent.Type;

export const FixtureSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fixtureId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    name: Schema_String,
    fixtureGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scheduledStart: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_String,
    competitors: Schema_Array(Competitor).check(Schema_isMaxLength(30)),
  }).annotate({ identifier: "FixtureSummary" }),
);

export type FixtureSummary = typeof FixtureSummary.Type;

export const UpdateOutputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outputName: Schema_String.check(schemaPattern_3),
    status: OutputStatus,
  }).annotate({ identifier: "UpdateOutputStatus" }),
);

export type UpdateOutputStatus = typeof UpdateOutputStatus.Type;

export const ScheduleActionStartConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          fixedModeScheduleActionStartSettings:
            FixedModeScheduleActionStartSettings,
        }).annotate({ title: "fixedModeScheduleActionStartSettings" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ScheduleActionStartConfiguration" }),
  );

export type ScheduleActionStartConfiguration =
  typeof ScheduleActionStartConfiguration.Type;

export const ScheduleActionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: ScheduleActionErrorCode,
    errorMessage: Schema_String,
  }).annotate({ identifier: "ScheduleActionError" }),
);

export type ScheduleActionError = typeof ScheduleActionError.Type;

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FilterName,
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).check(Schema_isMaxLength(10)),
  }).annotate({ identifier: "SearchFilter" }),
);

export type SearchFilter = typeof SearchFilter.Type;

export const UpdateClippingDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputName: Schema_String.check(schemaPattern_3),
      dataSourceConfiguration: DataSourceConfiguration,
    }).annotate({ identifier: "UpdateClippingDataSourceConfiguration" }),
  );

export type UpdateClippingDataSourceConfiguration =
  typeof UpdateClippingDataSourceConfiguration.Type;

export const ClippingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    callbackMetadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
    ),
    dataSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfiguration),
    ),
  }).annotate({ identifier: "ClippingConfig" }),
);

export type ClippingConfig = typeof ClippingConfig.Type;

export const CroppingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateGroup).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
    ),
  }).annotate({ identifier: "CroppingConfig" }),
);

export type CroppingConfig = typeof CroppingConfig.Type;

export const SubtitlingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    language: TranscriptionLanguage,
    aspectRatio: Schema_optionalKey(optionalRestJsonMember(AspectRatio)),
    dictionary: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
    ),
    profanityFilter: Schema_optionalKey(
      optionalRestJsonMember(ProfanityFilterMode),
    ),
  }).annotate({ identifier: "SubtitlingConfig" }),
);

export type SubtitlingConfig = typeof SubtitlingConfig.Type;

export const ContextualMetadataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summaryGeneration: Schema_optionalKey(
      optionalRestJsonMember(SummaryGenerationMode),
    ),
    extendedAnalysis: Schema_optionalKey(
      optionalRestJsonMember(ExtendedAnalysisMode),
    ),
  }).annotate({ identifier: "ContextualMetadataConfig" }),
);

export type ContextualMetadataConfig = typeof ContextualMetadataConfig.Type;

export const ListDictionariesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dictionaries: Schema_Array(DictionarySummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDictionariesResponseContent =
  typeof ListDictionariesResponseContent.Type;

export const ListFeedsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    feeds: Schema_Array(FeedSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFeedsResponseContent = typeof ListFeedsResponseContent.Type;

export const SearchFixturesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fixtures: Schema_Array(FixtureSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchFixturesResponseContent =
  typeof SearchFixturesResponseContent.Type;

export const SearchFixturesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sport: DataSourceSport,
    startDate: Schema_String.check(schemaPattern_7),
    endDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFilter).check(Schema_isMaxLength(10)),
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchFixturesRequest = typeof SearchFixturesRequest.Type;

export const ScheduleActionOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        updateOutputStatus: UpdateOutputStatus,
      }).annotate({ title: "updateOutputStatus" }),
      Schema_Struct({
        updateClippingDataSourceConfiguration:
          UpdateClippingDataSourceConfiguration,
      }).annotate({ title: "updateClippingDataSourceConfiguration" }),
      Schema_Struct({
        removeClippingDataSourceConfiguration:
          RemoveClippingDataSourceConfiguration,
      }).annotate({ title: "removeClippingDataSourceConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ScheduleActionOperation" }),
);

export type ScheduleActionOperation = typeof ScheduleActionOperation.Type;

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cropping: CroppingConfig,
      }).annotate({ title: "cropping" }),
      Schema_Struct({
        clipping: ClippingConfig,
      }).annotate({ title: "clipping" }),
      Schema_Struct({
        subtitling: SubtitlingConfig,
      }).annotate({ title: "subtitling" }),
      Schema_Struct({
        contextualMetadata: ContextualMetadataConfig,
      }).annotate({ title: "contextualMetadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = typeof OutputConfig.Type;

export const CreateScheduleActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern),
      actionName: Schema_String.check(schemaPattern_3),
      startConfiguration: ScheduleActionStartConfiguration,
      operations: Schema_Array(ScheduleActionOperation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type CreateScheduleActionRequest =
  typeof CreateScheduleActionRequest.Type;

export const CreateScheduleActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionName: Schema_String.check(schemaPattern_3),
      startConfiguration: ScheduleActionStartConfiguration,
      operations: Schema_Array(ScheduleActionOperation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      status: ScheduleActionStatus,
      error: Schema_optionalKey(optionalRestJsonMember(ScheduleActionError)),
    }),
  );

export type CreateScheduleActionResponseContent =
  typeof CreateScheduleActionResponseContent.Type;

export const ScheduleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionName: Schema_String.check(schemaPattern_3),
    startConfiguration: ScheduleActionStartConfiguration,
    operations: Schema_Array(ScheduleActionOperation).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    status: ScheduleActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(ScheduleActionError)),
  }).annotate({ identifier: "ScheduleAction" }),
);

export type ScheduleAction = typeof ScheduleAction.Type;

export const CreateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    outputConfig: OutputConfig,
    status: OutputStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
    ),
  }).annotate({ identifier: "CreateOutput" }),
);

export type CreateOutput = typeof CreateOutput.Type;

export const GetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    outputConfig: OutputConfig,
    status: OutputStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
    ),
    fromAssociation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GetOutput" }),
);

export type GetOutput = typeof GetOutput.Type;

export const UpdateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    outputConfig: OutputConfig,
    status: OutputStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
    ),
    fromAssociation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "UpdateOutput" }),
);

export type UpdateOutput = typeof UpdateOutput.Type;

export const ListScheduleActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduleActions: Schema_Array(ScheduleAction).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListScheduleActionsResponseContent =
  typeof ListScheduleActionsResponseContent.Type;

export const AssociateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern),
    associatedResourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    outputs: Schema_Array(CreateOutput),
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type AssociateFeedRequest = typeof AssociateFeedRequest.Type;

export const CreateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    accessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    outputs: Schema_Array(CreateOutput),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFeedRequest = typeof CreateFeedRequest.Type;

export const CreateFeedResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    name: Schema_String.check(schemaPattern_3),
    id: Schema_String.check(schemaPattern),
    dataEndpoints: Schema_Array(Schema_String),
    outputs: Schema_Array(GetOutput),
    accessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    status: FeedStatus,
    association: Schema_optionalKey(optionalRestJsonMember(FeedAssociation)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFeedResponseContent = typeof CreateFeedResponseContent.Type;

export const GetFeedResponseContent = CreateFeedResponseContent;

export type GetFeedResponseContent = typeof GetFeedResponseContent.Type;

export const UpdateFeedResponseContent = CreateFeedResponseContent;

export type UpdateFeedResponseContent = typeof UpdateFeedResponseContent.Type;

export const UpdateFeedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    accessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_String.check(schemaPattern),
    outputs: Schema_Array(UpdateOutput),
  }),
);

export type UpdateFeedRequest = typeof UpdateFeedRequest.Type;
