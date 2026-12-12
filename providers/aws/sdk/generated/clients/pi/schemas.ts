// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^report-[0-9a-f]{17}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_\\.:/*)( ]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_=-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:pi:.*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.|\\n)*$", "u")),
);

export const InvalidArgumentException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidArgumentException = {
  readonly Message?: typeof Schema_String.Type;
};

export const NotAuthorizedException = InvalidArgumentException;

export type NotAuthorizedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServiceError = InvalidArgumentException;

export type InternalServiceError = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("RDS"), Schema_Literal("DOCDB")]).annotate({
    identifier: "ServiceType",
  }),
);

export type ServiceType = "RDS" | "DOCDB";

export const IdentifierString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "IdentifierString" }),
  ),
);

export type IdentifierString = typeof Schema_String.Type;

export const AnalysisReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "AnalysisReportId" }),
  ),
);

export type AnalysisReportId = typeof Schema_String.Type;

export const RequestString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "RequestString" }),
  ),
);

export type RequestString = typeof Schema_String.Type;

export const SanitizedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "SanitizedString" }),
  ),
);

export type SanitizedString = typeof Schema_String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_5.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const TextFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PLAIN_TEXT"),
    Schema_Literal("MARKDOWN"),
  ]).annotate({ identifier: "TextFormat" }),
);

export type TextFormat = "PLAIN_TEXT" | "MARKDOWN";

export const AcceptLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EN_US").annotate({ identifier: "AcceptLanguage" }),
);

export type AcceptLanguage = "EN_US";

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof Schema_String.Type;

export const PeriodAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("END_TIME"),
    Schema_Literal("START_TIME"),
  ]).annotate({ identifier: "PeriodAlignment" }),
);

export type PeriodAlignment = "END_TIME" | "START_TIME";

export const FineGrainedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DescribeDimensionKeys"),
    Schema_Literal("GetDimensionKeyDetails"),
    Schema_Literal("GetResourceMetrics"),
  ]).annotate({ identifier: "FineGrainedAction" }),
);

export type FineGrainedAction =
  | "DescribeDimensionKeys"
  | "GetDimensionKeyDetails"
  | "GetResourceMetrics";

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_6.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const AdditionalMetricsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "AdditionalMetricsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalMetricsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const DetailStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "DetailStatus" }),
);

export type DetailStatus = "AVAILABLE" | "PROCESSING" | "UNAVAILABLE";

export const AnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "AnalysisStatus" }),
);

export type AnalysisStatus = "RUNNING" | "SUCCEEDED" | "FAILED";

export const DataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DataPoint" }),
);

export type DataPoint = {
  readonly Timestamp: typeof Schema_Number.Type;
  readonly Value: typeof Schema_Number.Type;
};

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Schema_String.Type;

export const MarkdownString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8000),
    schemaPattern_8.annotate({ identifier: "MarkdownString" }),
  ),
);

export type MarkdownString = typeof Schema_String.Type;

export const ContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CAUSAL"),
    Schema_Literal("CONTEXTUAL"),
  ]).annotate({ identifier: "ContextType" }),
);

export type ContextType = "CAUSAL" | "CONTEXTUAL";

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LOW"),
    Schema_Literal("MEDIUM"),
    Schema_Literal("HIGH"),
  ]).annotate({ identifier: "Severity" }),
);

export type Severity = "LOW" | "MEDIUM" | "HIGH";

export const FeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
    Schema_Literal("UNSUPPORTED"),
    Schema_Literal("ENABLED_PENDING_REBOOT"),
    Schema_Literal("DISABLED_PENDING_REBOOT"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "FeatureStatus" }),
);

export type FeatureStatus =
  | "ENABLED"
  | "DISABLED"
  | "UNSUPPORTED"
  | "ENABLED_PENDING_REBOOT"
  | "DISABLED_PENDING_REBOOT"
  | "UNKNOWN";

export const DescriptiveString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_7.annotate({ identifier: "DescriptiveString" }),
  ),
);

export type DescriptiveString = typeof Schema_String.Type;

export const GetResourceMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceType: ServiceType,
    Identifier: IdentifierString,
  }),
);

export type GetResourceMetadataRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
};

export const CreatePerformanceAnalysisReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisReportId: Schema_optionalKey(AnalysisReportId),
    }),
  );

export type CreatePerformanceAnalysisReportResponse = {
  readonly AnalysisReportId?: AnalysisReportId;
};

export const DeletePerformanceAnalysisReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      AnalysisReportId: AnalysisReportId,
    }),
  );

export type DeletePerformanceAnalysisReportRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly AnalysisReportId: AnalysisReportId;
};

export const MetricQueryFilterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RequestString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "MetricQueryFilterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetricQueryFilterMap = Readonly<
  Record<typeof Schema_String.Type, RequestString>
>;

export const DimensionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RequestString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "DimensionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DimensionMap = Readonly<
  Record<typeof Schema_String.Type, RequestString>
>;

export const GetDimensionKeyDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      Group: RequestString,
      GroupIdentifier: RequestString,
      RequestedDimensions: Schema_optionalKey(
        Schema_Array(SanitizedString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type GetDimensionKeyDetailsRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly Group: RequestString;
  readonly GroupIdentifier: RequestString;
  readonly RequestedDimensions?: ReadonlyArray<SanitizedString>;
};

export const DimensionGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: SanitizedString,
    Dimensions: Schema_optionalKey(
      Schema_Array(SanitizedString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }).annotate({ identifier: "DimensionGroup" }),
);

export type DimensionGroup = {
  readonly Group: SanitizedString;
  readonly Dimensions?: ReadonlyArray<SanitizedString>;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListAvailableResourceMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      MetricTypes: Schema_Array(SanitizedString),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type ListAvailableResourceMetricsRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly MetricTypes: ReadonlyArray<SanitizedString>;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListPerformanceAnalysisReportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      ListTags: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type ListPerformanceAnalysisReportsRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly ListTags?: typeof Schema_Boolean.Type;
};

export const GetPerformanceAnalysisReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      AnalysisReportId: AnalysisReportId,
      TextFormat: Schema_optionalKey(TextFormat),
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    }),
  );

export type GetPerformanceAnalysisReportRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly AnalysisReportId: AnalysisReportId;
  readonly TextFormat?: TextFormat;
  readonly AcceptLanguage?: AcceptLanguage;
};

export const ListPerformanceAnalysisReportRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      AnalysisReportId: AnalysisReportId,
      RecommendationIds: Schema_optionalKey(Schema_Array(String1)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPerformanceAnalysisReportRecommendationsRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly AnalysisReportId: AnalysisReportId;
  readonly RecommendationIds?: ReadonlyArray<String1>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DimensionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(String1),
  }).annotate({ identifier: "DimensionDetail" }),
);

export type DimensionDetail = {
  readonly Identifier?: String1;
};

export const ListAvailableResourceDimensionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      Metrics: Schema_Array(SanitizedString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      AuthorizedActions: Schema_optionalKey(
        Schema_Array(FineGrainedAction).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    }),
  );

export type ListAvailableResourceDimensionsRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly Metrics: ReadonlyArray<SanitizedString>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly AuthorizedActions?: ReadonlyArray<FineGrainedAction>;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceType: ServiceType,
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ServiceType: ServiceType;
  readonly ResourceARN: AmazonResourceName;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceType: ServiceType,
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ServiceType: ServiceType;
  readonly ResourceARN: AmazonResourceName;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const DimensionKeyDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(String1),
    Dimension: Schema_optionalKey(String1),
    Status: Schema_optionalKey(DetailStatus),
  }).annotate({ identifier: "DimensionKeyDetail" }),
);

export type DimensionKeyDetail = {
  readonly Value?: String1;
  readonly Dimension?: String1;
  readonly Status?: DetailStatus;
};

export const ResponseResourceMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: Schema_optionalKey(String1),
    Description: Schema_optionalKey(Description),
    Unit: Schema_optionalKey(String1),
  }).annotate({ identifier: "ResponseResourceMetric" }),
);

export type ResponseResourceMetric = {
  readonly Metric?: String1;
  readonly Description?: Description;
  readonly Unit?: String1;
};

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecommendationId: Schema_optionalKey(String1),
    RecommendationDescription: Schema_optionalKey(MarkdownString),
    RecommendationDetails: Schema_optionalKey(MarkdownString),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = {
  readonly RecommendationId?: String1;
  readonly RecommendationDescription?: MarkdownString;
  readonly RecommendationDetails?: MarkdownString;
};

export const FeatureMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(FeatureStatus),
  }).annotate({ identifier: "FeatureMetadata" }),
);

export type FeatureMetadata = {
  readonly Status?: FeatureStatus;
};

export const DescriptiveMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DescriptiveString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2000),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "DescriptiveMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DescriptiveMap = Readonly<
  Record<typeof Schema_String.Type, DescriptiveString>
>;

export const ResponsePartitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: DimensionMap,
  }).annotate({ identifier: "ResponsePartitionKey" }),
);

export type ResponsePartitionKey = {
  readonly Dimensions: DimensionMap;
};

export const DimensionKeyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_optionalKey(DimensionMap),
    Total: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AdditionalMetrics: Schema_optionalKey(AdditionalMetricsMap),
    Partitions: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DimensionKeyDescription" }),
);

export type DimensionKeyDescription = {
  readonly Dimensions?: DimensionMap;
  readonly Total?: typeof Schema_Number.Type;
  readonly AdditionalMetrics?: AdditionalMetricsMap;
  readonly Partitions?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const ResponseResourceMetricKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: String1,
    Dimensions: Schema_optionalKey(DimensionMap),
  }).annotate({ identifier: "ResponseResourceMetricKey" }),
);

export type ResponseResourceMetricKey = {
  readonly Metric: String1;
  readonly Dimensions?: DimensionMap;
};

export const DescribeDimensionKeysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Metric: RequestString,
      PeriodInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      GroupBy: DimensionGroup,
      AdditionalMetrics: Schema_optionalKey(
        Schema_Array(SanitizedString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
      PartitionBy: Schema_optionalKey(DimensionGroup),
      Filter: Schema_optionalKey(MetricQueryFilterMap),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeDimensionKeysRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly Metric: RequestString;
  readonly PeriodInSeconds?: typeof Schema_Number.Type;
  readonly GroupBy: DimensionGroup;
  readonly AdditionalMetrics?: ReadonlyArray<SanitizedString>;
  readonly PartitionBy?: DimensionGroup;
  readonly Filter?: MetricQueryFilterMap;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const MetricQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: SanitizedString,
    GroupBy: Schema_optionalKey(DimensionGroup),
    Filter: Schema_optionalKey(MetricQueryFilterMap),
  }).annotate({ identifier: "MetricQuery" }),
);

export type MetricQuery = {
  readonly Metric: SanitizedString;
  readonly GroupBy?: DimensionGroup;
  readonly Filter?: MetricQueryFilterMap;
};

export const DimensionGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(String1),
    Dimensions: Schema_optionalKey(Schema_Array(DimensionDetail)),
  }).annotate({ identifier: "DimensionGroupDetail" }),
);

export type DimensionGroupDetail = {
  readonly Group?: String1;
  readonly Dimensions?: ReadonlyArray<DimensionDetail>;
};

export const CreatePerformanceAnalysisReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: ServiceType,
      Identifier: IdentifierString,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreatePerformanceAnalysisReportRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceType: ServiceType,
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ServiceType: ServiceType;
  readonly ResourceARN: AmazonResourceName;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AnalysisReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnalysisReportId: Schema_optionalKey(String1),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(AnalysisStatus),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "AnalysisReportSummary" }),
);

export type AnalysisReportSummary = {
  readonly AnalysisReportId?: String1;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Status?: AnalysisStatus;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetDimensionKeyDetailsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Dimensions: Schema_optionalKey(Schema_Array(DimensionKeyDetail)),
    }),
);

export type GetDimensionKeyDetailsResponse = {
  readonly Dimensions?: ReadonlyArray<DimensionKeyDetail>;
};

export const ListAvailableResourceMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Metrics: Schema_optionalKey(Schema_Array(ResponseResourceMetric)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAvailableResourceMetricsResponse = {
  readonly Metrics?: ReadonlyArray<ResponseResourceMetric>;
  readonly NextToken?: NextToken;
};

export const ListPerformanceAnalysisReportRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Recommendations: Schema_optionalKey(Schema_Array(Recommendation)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPerformanceAnalysisReportRecommendationsResponse = {
  readonly Recommendations?: ReadonlyArray<Recommendation>;
  readonly NextToken?: NextToken;
};

export const FeatureMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FeatureMetadata).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "FeatureMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FeatureMetadataMap = Readonly<
  Record<typeof Schema_String.Type, FeatureMetadata>
>;

export const PerformanceInsightsMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: Schema_optionalKey(DescriptiveString),
    DisplayName: Schema_optionalKey(DescriptiveString),
    Dimensions: Schema_optionalKey(DescriptiveMap),
    Filter: Schema_optionalKey(DescriptiveMap),
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PerformanceInsightsMetric" }),
);

export type PerformanceInsightsMetric = {
  readonly Metric?: DescriptiveString;
  readonly DisplayName?: DescriptiveString;
  readonly Dimensions?: DescriptiveMap;
  readonly Filter?: DescriptiveMap;
  readonly Value?: typeof Schema_Number.Type;
};

export const DescribeDimensionKeysResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AlignedStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AlignedEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PartitionKeys: Schema_optionalKey(Schema_Array(ResponsePartitionKey)),
      Keys: Schema_optionalKey(Schema_Array(DimensionKeyDescription)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeDimensionKeysResponse = {
  readonly AlignedStartTime?: typeof Schema_Number.Type;
  readonly AlignedEndTime?: typeof Schema_Number.Type;
  readonly PartitionKeys?: ReadonlyArray<ResponsePartitionKey>;
  readonly Keys?: ReadonlyArray<DimensionKeyDescription>;
  readonly NextToken?: NextToken;
};

export const MetricKeyDataPoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(ResponseResourceMetricKey),
    DataPoints: Schema_optionalKey(Schema_Array(DataPoint)),
  }).annotate({ identifier: "MetricKeyDataPoints" }),
);

export type MetricKeyDataPoints = {
  readonly Key?: ResponseResourceMetricKey;
  readonly DataPoints?: ReadonlyArray<DataPoint>;
};

export const GetResourceMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceType: ServiceType,
    Identifier: IdentifierString,
    MetricQueries: Schema_Array(MetricQuery).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(15),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    PeriodInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
    PeriodAlignment: Schema_optionalKey(PeriodAlignment),
  }),
);

export type GetResourceMetricsRequest = {
  readonly ServiceType: ServiceType;
  readonly Identifier: IdentifierString;
  readonly MetricQueries: ReadonlyArray<MetricQuery>;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly PeriodInSeconds?: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly PeriodAlignment?: PeriodAlignment;
};

export const MetricDimensionGroups = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: Schema_optionalKey(String1),
    Groups: Schema_optionalKey(Schema_Array(DimensionGroupDetail)),
  }).annotate({ identifier: "MetricDimensionGroups" }),
);

export type MetricDimensionGroups = {
  readonly Metric?: String1;
  readonly Groups?: ReadonlyArray<DimensionGroupDetail>;
};

export const ListPerformanceAnalysisReportsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisReports: Schema_optionalKey(Schema_Array(AnalysisReportSummary)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPerformanceAnalysisReportsResponse = {
  readonly AnalysisReports?: ReadonlyArray<AnalysisReportSummary>;
  readonly NextToken?: NextToken;
};

export const GetResourceMetadataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_optionalKey(String1),
      Features: Schema_optionalKey(FeatureMetadataMap),
    }),
);

export type GetResourceMetadataResponse = {
  readonly Identifier?: String1;
  readonly Features?: FeatureMetadataMap;
};

export const Data = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PerformanceInsightsMetric: Schema_optionalKey(PerformanceInsightsMetric),
  }).annotate({ identifier: "Data" }),
);

export type Data = {
  readonly PerformanceInsightsMetric?: PerformanceInsightsMetric;
};

export const GetResourceMetricsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlignedStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AlignedEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Identifier: Schema_optionalKey(String1),
    MetricList: Schema_optionalKey(Schema_Array(MetricKeyDataPoints)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetResourceMetricsResponse = {
  readonly AlignedStartTime?: typeof Schema_Number.Type;
  readonly AlignedEndTime?: typeof Schema_Number.Type;
  readonly Identifier?: String1;
  readonly MetricList?: ReadonlyArray<MetricKeyDataPoints>;
  readonly NextToken?: NextToken;
};

export const ListAvailableResourceDimensionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricDimensions: Schema_optionalKey(Schema_Array(MetricDimensionGroups)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAvailableResourceDimensionsResponse = {
  readonly MetricDimensions?: ReadonlyArray<MetricDimensionGroups>;
  readonly NextToken?: NextToken;
};

export const Insight: Schema_Codec<Insight> = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightId: String1,
      InsightType: Schema_optionalKey(String1),
      Context: Schema_optionalKey(ContextType),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Severity: Schema_optionalKey(Severity),
      SupportingInsights: Schema_optionalKey(
        Schema_Array(Schema_suspend((): Schema_Codec<Insight> => Insight)),
      ),
      Description: Schema_optionalKey(MarkdownString),
      Recommendations: Schema_optionalKey(Schema_Array(Recommendation)),
      InsightData: Schema_optionalKey(Schema_Array(Data)),
      BaselineData: Schema_optionalKey(Schema_Array(Data)),
    }).annotate({ identifier: "Insight" }),
);

export type Insight = {
  readonly InsightId: String1;
  readonly InsightType?: String1;
  readonly Context?: ContextType;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Severity?: Severity;
  readonly SupportingInsights?: ReadonlyArray<Insight>;
  readonly Description?: MarkdownString;
  readonly Recommendations?: ReadonlyArray<Recommendation>;
  readonly InsightData?: ReadonlyArray<Data>;
  readonly BaselineData?: ReadonlyArray<Data>;
};

export const AnalysisReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnalysisReportId: AnalysisReportId,
    Identifier: Schema_optionalKey(IdentifierString),
    ServiceType: Schema_optionalKey(ServiceType),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(AnalysisStatus),
    Insights: Schema_optionalKey(Schema_Array(Insight)),
  }).annotate({ identifier: "AnalysisReport" }),
);

export type AnalysisReport = {
  readonly AnalysisReportId: AnalysisReportId;
  readonly Identifier?: IdentifierString;
  readonly ServiceType?: ServiceType;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Status?: AnalysisStatus;
  readonly Insights?: ReadonlyArray<Insight>;
};

export const GetPerformanceAnalysisReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisReport: Schema_optionalKey(AnalysisReport),
    }),
  );

export type GetPerformanceAnalysisReportResponse = {
  readonly AnalysisReport?: AnalysisReport;
};
