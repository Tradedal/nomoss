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
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServiceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServiceException = typeof InternalServiceException.Type;

export const InvalidRequestException = InternalServiceException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = InternalServiceException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const SentimentValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SentimentValue" }),
);

export type SentimentValue = typeof SentimentValue.Type;

export const InteractionStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InteractionStage" }),
);

export type InteractionStage = typeof InteractionStage.Type;

export const InputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputType" }),
);

export type InputType = typeof InputType.Type;

export const PostContactSummaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PostContactSummaryStatus" }),
);

export type PostContactSummaryStatus = typeof PostContactSummaryStatus.Type;

export const PostContactSummaryFailureCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PostContactSummaryFailureCode" }),
);

export type PostContactSummaryFailureCode =
  typeof PostContactSummaryFailureCode.Type;

export const ExtractedInformationFailureCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ExtractedInformationFailureCode" }),
);

export type ExtractedInformationFailureCode =
  typeof ExtractedInformationFailureCode.Type;

export const AutomatedInteractionSummaryStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AutomatedInteractionSummaryStatus" }),
  );

export type AutomatedInteractionSummaryStatus =
  typeof AutomatedInteractionSummaryStatus.Type;

export const AutomatedInteractionSummaryFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedInteractionSummaryFailureCode",
    }),
  );

export type AutomatedInteractionSummaryFailureCode =
  typeof AutomatedInteractionSummaryFailureCode.Type;

export const TagComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagComparisonType" }),
);

export type TagComparisonType = typeof TagComparisonType.Type;

export const CharacterOffsets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BeginOffsetChar: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndOffsetChar: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CharacterOffsets" }),
);

export type CharacterOffsets = typeof CharacterOffsets.Type;

export const PointOfInterest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BeginOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "PointOfInterest" }),
);

export type PointOfInterest = typeof PointOfInterest.Type;

export const PostContactSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1762)),
      ),
    ),
    Status: PostContactSummaryStatus,
    FailureCode: optionalKey(
      optionalRestJsonMember(PostContactSummaryFailureCode),
    ),
  }).annotate({ identifier: "PostContactSummary" }),
);

export type PostContactSummary = typeof PostContactSummary.Type;

export const AutomatedInteractionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Content: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1762)),
        ),
      ),
      Status: AutomatedInteractionSummaryStatus,
      FailureCode: optionalKey(
        optionalRestJsonMember(AutomatedInteractionSummaryFailureCode),
      ),
    }).annotate({ identifier: "AutomatedInteractionSummary" }),
);

export type AutomatedInteractionSummary =
  typeof AutomatedInteractionSummary.Type;

export const TagCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    TagValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    ComparisonType: optionalKey(optionalRestJsonMember(TagComparisonType)),
  }).annotate({ identifier: "TagCondition" }),
);

export type TagCondition = typeof TagCondition.Type;

export const IssueDetected = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CharacterOffsets: CharacterOffsets,
  }).annotate({ identifier: "IssueDetected" }),
);

export type IssueDetected = typeof IssueDetected.Type;

export const ExtractedInformationValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    PointsOfInterest: Schema_Array(PointOfInterest).check(
      isMinLength(0),
      isMaxLength(20),
    ),
  }).annotate({ identifier: "ExtractedInformationValue" }),
);

export type ExtractedInformationValue = typeof ExtractedInformationValue.Type;

export const CategoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PointsOfInterest: Schema_Array(PointOfInterest).check(
      isMinLength(0),
      isMaxLength(20),
    ),
    RuleId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CategoryDetails" }),
);

export type CategoryDetails = typeof CategoryDetails.Type;

export const CategoriesAttributeAndCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TagConditions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TagCondition).check(isMinLength(0), isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "CategoriesAttributeAndCondition" }),
);

export type CategoriesAttributeAndCondition =
  typeof CategoriesAttributeAndCondition.Type;

export const Transcript = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ParticipantId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ParticipantRole: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    Content: Schema_String.check(isMinLength(1), schemaPattern),
    BeginOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Sentiment: optionalKey(optionalRestJsonMember(SentimentValue)),
    IssuesDetected: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IssueDetected).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    LanguageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    InteractionStage: optionalKey(optionalRestJsonMember(InteractionStage)),
    InputType: optionalKey(optionalRestJsonMember(InputType)),
  }).annotate({ identifier: "Transcript" }),
);

export type Transcript = typeof Transcript.Type;

export const ExtractedInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExtractionDefinitionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ExtractionDefinitionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern,
    ),
    ExtractionDefinitionDisplayLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(25)),
      ),
    ),
    ExtractedValues: optionalKey(
      optionalRestJsonMember(Schema_Array(ExtractedInformationValue)),
    ),
    FailureCode: optionalKey(
      optionalRestJsonMember(ExtractedInformationFailureCode),
    ),
    InteractionStage: optionalKey(optionalRestJsonMember(InteractionStage)),
  }).annotate({ identifier: "ExtractedInformation" }),
);

export type ExtractedInformation = typeof ExtractedInformation.Type;

export const MatchedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CategoryDetails).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(150).annotate({
      expected: "a value with at most 150 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ).annotate({
      identifier: "MatchedDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MatchedDetails = typeof MatchedDetails.Type;

export const CategoriesAttributeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OrConditions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CategoriesAttributeAndCondition).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
    ),
    AndCondition: optionalKey(
      optionalRestJsonMember(CategoriesAttributeAndCondition),
    ),
    TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
  }).annotate({ identifier: "CategoriesAttributeFilter" }),
);

export type CategoriesAttributeFilter = typeof CategoriesAttributeFilter.Type;

export const Categories = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchedCategories: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ).check(isMinLength(0), isMaxLength(150)),
    MatchedDetails: MatchedDetails,
    InteractionStage: optionalKey(optionalRestJsonMember(InteractionStage)),
  }).annotate({ identifier: "Categories" }),
);

export type Categories = typeof Categories.Type;

export const RealTimeContactAnalysisSegmentsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CategoriesAttributeFilter: optionalKey(
        optionalRestJsonMember(CategoriesAttributeFilter),
      ),
    }).annotate({ identifier: "RealTimeContactAnalysisSegmentsFilter" }),
  );

export type RealTimeContactAnalysisSegmentsFilter =
  typeof RealTimeContactAnalysisSegmentsFilter.Type;

export const RealtimeContactAnalysisSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Transcript: optionalKey(optionalRestJsonMember(Transcript)),
      Categories: optionalKey(optionalRestJsonMember(Categories)),
      PostContactSummary: optionalKey(
        optionalRestJsonMember(PostContactSummary),
      ),
      ExtractedInformation: optionalKey(
        optionalRestJsonMember(ExtractedInformation),
      ),
      AutomatedInteractionSummary: optionalKey(
        optionalRestJsonMember(AutomatedInteractionSummary),
      ),
    }).annotate({ identifier: "RealtimeContactAnalysisSegment" }),
);

export type RealtimeContactAnalysisSegment =
  typeof RealtimeContactAnalysisSegment.Type;

export const ListRealtimeContactAnalysisSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(131070),
            schemaPattern,
          ),
        ),
      ),
      ListFilter: optionalKey(
        optionalRestJsonMember(RealTimeContactAnalysisSegmentsFilter),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsRequest =
  typeof ListRealtimeContactAnalysisSegmentsRequest.Type;

export const ListRealtimeContactAnalysisSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Segments: Schema_Array(RealtimeContactAnalysisSegment).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(131070),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsResponseContent =
  typeof ListRealtimeContactAnalysisSegmentsResponseContent.Type;
