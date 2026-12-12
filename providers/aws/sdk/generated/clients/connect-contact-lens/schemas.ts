// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

export const ListRealtimeContactAnalysisSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(131070),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsRequest =
  typeof ListRealtimeContactAnalysisSegmentsRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServiceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export const CharacterOffsets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffsetChar: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndOffsetChar: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CharacterOffsets" }),
);

export type CharacterOffsets = typeof CharacterOffsets.Type;

export const PointOfInterest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "PointOfInterest" }),
);

export type PointOfInterest = typeof PointOfInterest.Type;

export const PostContactSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1762),
        ),
      ),
    ),
    Status: PostContactSummaryStatus,
    FailureCode: Schema_optionalKey(
      optionalRestJsonMember(PostContactSummaryFailureCode),
    ),
  }).annotate({ identifier: "PostContactSummary" }),
);

export type PostContactSummary = typeof PostContactSummary.Type;

export const IssueDetected = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CharacterOffsets: CharacterOffsets,
  }).annotate({ identifier: "IssueDetected" }),
);

export type IssueDetected = typeof IssueDetected.Type;

export const ExtractedInformationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    PointsOfInterest: Schema_Array(PointOfInterest).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "ExtractedInformationValue" }),
);

export type ExtractedInformationValue = typeof ExtractedInformationValue.Type;

export const CategoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PointsOfInterest: Schema_Array(PointOfInterest).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "CategoryDetails" }),
);

export type CategoryDetails = typeof CategoryDetails.Type;

export const Transcript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    ParticipantId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    ParticipantRole: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    Content: Schema_String.check(Schema_isMinLength(1), schemaPattern),
    BeginOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndOffsetMillis: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Sentiment: Schema_optionalKey(optionalRestJsonMember(SentimentValue)),
    IssuesDetected: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IssueDetected).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "Transcript" }),
);

export type Transcript = typeof Transcript.Type;

export const ExtractedInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtractionDefinitionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    ExtractionDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    ExtractionDefinitionDisplayLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(25),
        ),
      ),
    ),
    ExtractedValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExtractedInformationValue)),
    ),
    FailureCode: Schema_optionalKey(
      optionalRestJsonMember(ExtractedInformationFailureCode),
    ),
  }).annotate({ identifier: "ExtractedInformation" }),
);

export type ExtractedInformation = typeof ExtractedInformation.Type;

export const MatchedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CategoryDetails).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(150).annotate({
      expected: "a value with at most 150 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ).annotate({
      identifier: "MatchedDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MatchedDetails = typeof MatchedDetails.Type;

export const Categories = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MatchedCategories: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(150)),
    MatchedDetails: MatchedDetails,
  }).annotate({ identifier: "Categories" }),
);

export type Categories = typeof Categories.Type;

export const RealtimeContactAnalysisSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Transcript: Schema_optionalKey(optionalRestJsonMember(Transcript)),
      Categories: Schema_optionalKey(optionalRestJsonMember(Categories)),
      PostContactSummary: Schema_optionalKey(
        optionalRestJsonMember(PostContactSummary),
      ),
      ExtractedInformation: Schema_optionalKey(
        optionalRestJsonMember(ExtractedInformation),
      ),
    }).annotate({ identifier: "RealtimeContactAnalysisSegment" }),
);

export type RealtimeContactAnalysisSegment =
  typeof RealtimeContactAnalysisSegment.Type;

export const ListRealtimeContactAnalysisSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Segments: Schema_Array(RealtimeContactAnalysisSegment).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(131070),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsResponseContent =
  typeof ListRealtimeContactAnalysisSegmentsResponseContent.Type;
