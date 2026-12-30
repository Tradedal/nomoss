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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9-_.\\\\+]*$", "u"),
);

const TopicConfigOptions = Schema.Struct({
  QBusinessInsightsEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Model for configuration of a Topic",
  identifier: "TopicConfigOptions",
});

const CustomInstructions = Schema.Struct({
  CustomInstructionsString: Schema.String.check(Schema.isMaxCodePoints(10000)),
}).annotate({ identifier: "CustomInstructions" });

const TopicTimeGranularity = Schema.Literals([
  "SECOND",
  "MINUTE",
  "HOUR",
  "DAY",
  "WEEK",
  "MONTH",
  "QUARTER",
  "YEAR",
]).annotate({ identifier: "TopicTimeGranularity" });

const DataAggregation = Schema.Struct({
  DatasetRowDateGranularity: Schema.optionalKey(TopicTimeGranularity),
  DefaultDateColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "DataAggregation" });

const FilterClass = Schema.Literals([
  "ENFORCED_VALUE_FILTER",
  "CONDITIONAL_VALUE_FILTER",
  "NAMED_VALUE_FILTER",
]).annotate({ identifier: "FilterClass" });

const NamedFilterType = Schema.Literals([
  "CATEGORY_FILTER",
  "NUMERIC_EQUALITY_FILTER",
  "NUMERIC_RANGE_FILTER",
  "DATE_RANGE_FILTER",
  "RELATIVE_DATE_FILTER",
]).annotate({ identifier: "NamedFilterType" });

const CategoryFilterFunction = Schema.Literals(["EXACT", "CONTAINS"]).annotate({
  identifier: "CategoryFilterFunction",
});

const CategoryFilterType = Schema.Literals([
  "CUSTOM_FILTER",
  "CUSTOM_FILTER_LIST",
  "FILTER_LIST",
]).annotate({ identifier: "CategoryFilterType" });

const ConstantType = Schema.Literals([
  "SINGULAR",
  "RANGE",
  "COLLECTIVE",
]).annotate({ identifier: "ConstantType" });

const CollectiveConstant = Schema.Struct({
  ValueList: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CollectiveConstant" });

const TopicCategoryFilterConstant = Schema.Struct({
  ConstantType: Schema.optionalKey(ConstantType),
  SingularConstant: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  CollectiveConstant: Schema.optionalKey(CollectiveConstant),
}).annotate({ identifier: "TopicCategoryFilterConstant" });

const TopicCategoryFilter = Schema.Struct({
  CategoryFilterFunction: Schema.optionalKey(CategoryFilterFunction),
  CategoryFilterType: Schema.optionalKey(CategoryFilterType),
  Constant: Schema.optionalKey(TopicCategoryFilterConstant),
  Inverse: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TopicCategoryFilter" });

const TopicSingularFilterConstant = Schema.Struct({
  ConstantType: Schema.optionalKey(ConstantType),
  SingularConstant: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "TopicSingularFilterConstant" });

const NamedFilterAggType = Schema.Literals([
  "NO_AGGREGATION",
  "SUM",
  "AVERAGE",
  "COUNT",
  "DISTINCT_COUNT",
  "MAX",
  "MEDIAN",
  "MIN",
  "STDEV",
  "STDEVP",
  "VAR",
  "VARP",
]).annotate({ identifier: "NamedFilterAggType" });

const TopicNumericEqualityFilter = Schema.Struct({
  Constant: Schema.optionalKey(TopicSingularFilterConstant),
  Aggregation: Schema.optionalKey(NamedFilterAggType),
}).annotate({ identifier: "TopicNumericEqualityFilter" });

const RangeConstant = Schema.Struct({
  Minimum: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  Maximum: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "RangeConstant" });

const TopicRangeFilterConstant = Schema.Struct({
  ConstantType: Schema.optionalKey(ConstantType),
  RangeConstant: Schema.optionalKey(RangeConstant),
}).annotate({ identifier: "TopicRangeFilterConstant" });

const TopicNumericRangeFilter = Schema.Struct({
  Inclusive: Schema.optionalKey(Schema.Boolean),
  Constant: Schema.optionalKey(TopicRangeFilterConstant),
  Aggregation: Schema.optionalKey(NamedFilterAggType),
}).annotate({ identifier: "TopicNumericRangeFilter" });

const TopicDateRangeFilter = Schema.Struct({
  Inclusive: Schema.optionalKey(Schema.Boolean),
  Constant: Schema.optionalKey(TopicRangeFilterConstant),
}).annotate({ identifier: "TopicDateRangeFilter" });

const TopicRelativeDateFilterFunction = Schema.Literals([
  "PREVIOUS",
  "THIS",
  "LAST",
  "NEXT",
  "NOW",
]).annotate({ identifier: "TopicRelativeDateFilterFunction" });

const TopicRelativeDateFilter = Schema.Struct({
  TimeGranularity: Schema.optionalKey(TopicTimeGranularity),
  RelativeDateFilterFunction: Schema.optionalKey(
    TopicRelativeDateFilterFunction,
  ),
  Constant: Schema.optionalKey(TopicSingularFilterConstant),
}).annotate({ identifier: "TopicRelativeDateFilter" });

const TopicFilter = Schema.Struct({
  FilterDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  FilterClass: Schema.optionalKey(FilterClass),
  FilterName: Schema.String.check(Schema.isMaxCodePoints(256)),
  FilterSynonyms: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(256))),
  ),
  OperandFieldName: Schema.String.check(Schema.isMaxCodePoints(256)),
  FilterType: Schema.optionalKey(NamedFilterType),
  CategoryFilter: Schema.optionalKey(TopicCategoryFilter),
  NumericEqualityFilter: Schema.optionalKey(TopicNumericEqualityFilter),
  NumericRangeFilter: Schema.optionalKey(TopicNumericRangeFilter),
  DateRangeFilter: Schema.optionalKey(TopicDateRangeFilter),
  RelativeDateFilter: Schema.optionalKey(TopicRelativeDateFilter),
}).annotate({ identifier: "TopicFilter" });

const ResourceInputItems = Schema.Array(TopicFilter);

const ResourceInputItems_1 = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(256)),
);

const ColumnDataRole = Schema.Literals(["DIMENSION", "MEASURE"]).annotate({
  identifier: "ColumnDataRole",
});

const DefaultAggregation = Schema.Literals([
  "SUM",
  "MAX",
  "MIN",
  "COUNT",
  "DISTINCT_COUNT",
  "AVERAGE",
  "MEDIAN",
  "STDEV",
  "STDEVP",
  "VAR",
  "VARP",
]).annotate({ identifier: "DefaultAggregation" });

const ColumnOrderingType = Schema.Literals([
  "GREATER_IS_BETTER",
  "LESSER_IS_BETTER",
  "SPECIFIED",
]).annotate({ identifier: "ColumnOrderingType" });

const UndefinedSpecifiedValueType = Schema.Literals(["LEAST", "MOST"]).annotate(
  { identifier: "UndefinedSpecifiedValueType" },
);

const ComparativeOrder = Schema.Struct({
  UseOrdering: Schema.optionalKey(ColumnOrderingType),
  SpecifedOrder: Schema.optionalKey(Schema.Array(Schema.String)),
  TreatUndefinedSpecifiedValues: Schema.optionalKey(
    UndefinedSpecifiedValueType,
  ),
}).annotate({ identifier: "ComparativeOrder" });

const TypeParameters = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TypeParameters" });

const ResourceInputItems_2 = Schema.Array(Schema.String);

const ResourceInputItems_3 = Schema.Array(Schema.String);

const SemanticType = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  SubTypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  TypeParameters: Schema.optionalKey(TypeParameters),
  TruthyCellValue: Schema.optionalKey(Schema.String),
  TruthyCellValueSynonyms: Schema.optionalKey(ResourceInputItems_2),
  FalseyCellValue: Schema.optionalKey(Schema.String),
  FalseyCellValueSynonyms: Schema.optionalKey(ResourceInputItems_3),
}).annotate({ identifier: "SemanticType" });

const AuthorSpecifiedAggregation = Schema.Literals([
  "COUNT",
  "DISTINCT_COUNT",
  "MIN",
  "MAX",
  "MEDIAN",
  "SUM",
  "AVERAGE",
  "STDEV",
  "STDEVP",
  "VAR",
  "VARP",
  "PERCENTILE",
]).annotate({ identifier: "AuthorSpecifiedAggregation" });

const ResourceInputItems_4 = Schema.Array(AuthorSpecifiedAggregation);

const ResourceInputItems_5 = Schema.Array(AuthorSpecifiedAggregation);

const DisplayFormat = Schema.Literals([
  "AUTO",
  "PERCENT",
  "CURRENCY",
  "NUMBER",
  "DATE",
  "STRING",
]).annotate({ identifier: "DisplayFormat" });

const TopicNumericSeparatorSymbol = Schema.Literals(["COMMA", "DOT"]).annotate({
  identifier: "TopicNumericSeparatorSymbol",
});

const NumberScale = Schema.Literals([
  "NONE",
  "AUTO",
  "THOUSANDS",
  "MILLIONS",
  "BILLIONS",
  "TRILLIONS",
  "LAKHS",
  "CRORES",
]).annotate({ identifier: "NumberScale" });

const NegativeFormat = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  Suffix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "NegativeFormat" });

const DisplayFormatOptions = Schema.Struct({
  UseBlankCellFormat: Schema.optionalKey(Schema.Boolean),
  BlankCellFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  DateFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  DecimalSeparator: Schema.optionalKey(TopicNumericSeparatorSymbol),
  GroupingSeparator: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  UseGrouping: Schema.optionalKey(Schema.Boolean),
  FractionDigits: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  Suffix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  UnitScaler: Schema.optionalKey(NumberScale),
  NegativeFormat: Schema.optionalKey(NegativeFormat),
  CurrencySymbol: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "DisplayFormatOptions" });

const DefaultFormatting = Schema.Struct({
  DisplayFormat: Schema.optionalKey(DisplayFormat),
  DisplayFormatOptions: Schema.optionalKey(DisplayFormatOptions),
}).annotate({ identifier: "DefaultFormatting" });

const CellValueSynonym = Schema.Struct({
  CellValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  Synonyms: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CellValueSynonym" });

const ResourceInputItems_6 = Schema.Array(CellValueSynonym);

const TopicColumn = Schema.Struct({
  ColumnName: Schema.String.check(Schema.isMaxCodePoints(256)),
  ColumnFriendlyName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  ColumnDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  ColumnSynonyms: Schema.optionalKey(ResourceInputItems_1),
  ColumnDataRole: Schema.optionalKey(ColumnDataRole),
  Aggregation: Schema.optionalKey(DefaultAggregation),
  IsIncludedInTopic: Schema.optionalKey(Schema.Boolean),
  DisableIndexing: Schema.optionalKey(Schema.Boolean),
  ComparativeOrder: Schema.optionalKey(ComparativeOrder),
  SemanticType: Schema.optionalKey(SemanticType),
  TimeGranularity: Schema.optionalKey(TopicTimeGranularity),
  AllowedAggregations: Schema.optionalKey(ResourceInputItems_4),
  NotAllowedAggregations: Schema.optionalKey(ResourceInputItems_5),
  DefaultFormatting: Schema.optionalKey(DefaultFormatting),
  NeverAggregateInFilter: Schema.optionalKey(Schema.Boolean),
  CellValueSynonyms: Schema.optionalKey(ResourceInputItems_6),
  NonAdditive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TopicColumn" });

const ResourceInputItems_7 = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(256)),
);

const ResourceInputItems_8 = Schema.Array(AuthorSpecifiedAggregation);

const ResourceInputItems_9 = Schema.Array(AuthorSpecifiedAggregation);

const ResourceInputItems_10 = Schema.Array(CellValueSynonym);

const TopicCalculatedField = Schema.Struct({
  CalculatedFieldName: Schema.String.check(Schema.isMaxCodePoints(256)),
  CalculatedFieldDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  CalculatedFieldSynonyms: Schema.optionalKey(ResourceInputItems_7),
  IsIncludedInTopic: Schema.optionalKey(Schema.Boolean),
  DisableIndexing: Schema.optionalKey(Schema.Boolean),
  ColumnDataRole: Schema.optionalKey(ColumnDataRole),
  TimeGranularity: Schema.optionalKey(TopicTimeGranularity),
  DefaultFormatting: Schema.optionalKey(DefaultFormatting),
  Aggregation: Schema.optionalKey(DefaultAggregation),
  ComparativeOrder: Schema.optionalKey(ComparativeOrder),
  SemanticType: Schema.optionalKey(SemanticType),
  AllowedAggregations: Schema.optionalKey(ResourceInputItems_8),
  NotAllowedAggregations: Schema.optionalKey(ResourceInputItems_9),
  NeverAggregateInFilter: Schema.optionalKey(Schema.Boolean),
  CellValueSynonyms: Schema.optionalKey(ResourceInputItems_10),
  NonAdditive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TopicCalculatedField" });

const ResourceInputItems_11 = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(256)),
);

const SemanticEntityType = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  SubTypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  TypeParameters: Schema.optionalKey(TypeParameters),
}).annotate({ identifier: "SemanticEntityType" });

const PropertyRole = Schema.Literals(["PRIMARY", "ID"]).annotate({
  identifier: "PropertyRole",
});

const PropertyUsage = Schema.Literals([
  "INHERIT",
  "DIMENSION",
  "MEASURE",
]).annotate({ identifier: "PropertyUsage" });

const NamedEntityAggType = Schema.Literals([
  "SUM",
  "MIN",
  "MAX",
  "COUNT",
  "AVERAGE",
  "DISTINCT_COUNT",
  "STDEV",
  "STDEVP",
  "VAR",
  "VARP",
  "PERCENTILE",
  "MEDIAN",
  "CUSTOM",
]).annotate({ identifier: "NamedEntityAggType" });

const AggregationFunctionParameters = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "AggregationFunctionParameters" });

const NamedEntityDefinitionMetric = Schema.Struct({
  Aggregation: Schema.optionalKey(NamedEntityAggType),
  AggregationFunctionParameters: Schema.optionalKey(
    AggregationFunctionParameters,
  ),
}).annotate({ identifier: "NamedEntityDefinitionMetric" });

const NamedEntityDefinition = Schema.Struct({
  FieldName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  PropertyName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  PropertyRole: Schema.optionalKey(PropertyRole),
  PropertyUsage: Schema.optionalKey(PropertyUsage),
  Metric: Schema.optionalKey(NamedEntityDefinitionMetric),
}).annotate({ identifier: "NamedEntityDefinition" });

const TopicNamedEntity = Schema.Struct({
  EntityName: Schema.String.check(Schema.isMaxCodePoints(256)),
  EntityDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  EntitySynonyms: Schema.optionalKey(ResourceInputItems_11),
  SemanticEntityType: Schema.optionalKey(SemanticEntityType),
  Definition: Schema.optionalKey(Schema.Array(NamedEntityDefinition)),
}).annotate({ identifier: "TopicNamedEntity" });

const DatasetMetadata = Schema.Struct({
  DatasetArn: Schema.String,
  DatasetName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  DatasetDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  DataAggregation: Schema.optionalKey(DataAggregation),
  Filters: Schema.optionalKey(ResourceInputItems),
  Columns: Schema.optionalKey(Schema.Array(TopicColumn)),
  CalculatedFields: Schema.optionalKey(Schema.Array(TopicCalculatedField)),
  NamedEntities: Schema.optionalKey(Schema.Array(TopicNamedEntity)),
}).annotate({ identifier: "DatasetMetadata" });

const ResourceInputItems_12 = Schema.Array(Schema.String).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(20),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputItems_13 = Schema.Array(Tag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(200),
);

const TopicUserExperienceVersion = Schema.Literals([
  "LEGACY",
  "NEW_READER_EXPERIENCE",
]).annotate({ identifier: "TopicUserExperienceVersion" });

const TypeParameters_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TypeParameters_1" });

const SemanticType_1 = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  SubTypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  TypeParameters: Schema.optionalKey(TypeParameters_1),
  TruthyCellValue: Schema.optionalKey(Schema.String),
  TruthyCellValueSynonyms: Schema.optionalKey(ResourceInputItems_2),
  FalseyCellValue: Schema.optionalKey(Schema.String),
  FalseyCellValueSynonyms: Schema.optionalKey(ResourceInputItems_3),
}).annotate({ identifier: "SemanticType_1" });

const TopicColumn_1 = Schema.Struct({
  ColumnName: Schema.String.check(Schema.isMaxCodePoints(256)),
  ColumnFriendlyName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  ColumnDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  ColumnSynonyms: Schema.optionalKey(ResourceInputItems_1),
  ColumnDataRole: Schema.optionalKey(ColumnDataRole),
  Aggregation: Schema.optionalKey(DefaultAggregation),
  IsIncludedInTopic: Schema.optionalKey(Schema.Boolean),
  DisableIndexing: Schema.optionalKey(Schema.Boolean),
  ComparativeOrder: Schema.optionalKey(ComparativeOrder),
  SemanticType: Schema.optionalKey(SemanticType_1),
  TimeGranularity: Schema.optionalKey(TopicTimeGranularity),
  AllowedAggregations: Schema.optionalKey(ResourceInputItems_4),
  NotAllowedAggregations: Schema.optionalKey(ResourceInputItems_5),
  DefaultFormatting: Schema.optionalKey(DefaultFormatting),
  NeverAggregateInFilter: Schema.optionalKey(Schema.Boolean),
  CellValueSynonyms: Schema.optionalKey(ResourceInputItems_6),
  NonAdditive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TopicColumn_1" });

const TopicCalculatedField_1 = Schema.Struct({
  CalculatedFieldName: Schema.String.check(Schema.isMaxCodePoints(256)),
  CalculatedFieldDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  CalculatedFieldSynonyms: Schema.optionalKey(ResourceInputItems_7),
  IsIncludedInTopic: Schema.optionalKey(Schema.Boolean),
  DisableIndexing: Schema.optionalKey(Schema.Boolean),
  ColumnDataRole: Schema.optionalKey(ColumnDataRole),
  TimeGranularity: Schema.optionalKey(TopicTimeGranularity),
  DefaultFormatting: Schema.optionalKey(DefaultFormatting),
  Aggregation: Schema.optionalKey(DefaultAggregation),
  ComparativeOrder: Schema.optionalKey(ComparativeOrder),
  SemanticType: Schema.optionalKey(SemanticType_1),
  AllowedAggregations: Schema.optionalKey(ResourceInputItems_8),
  NotAllowedAggregations: Schema.optionalKey(ResourceInputItems_9),
  NeverAggregateInFilter: Schema.optionalKey(Schema.Boolean),
  CellValueSynonyms: Schema.optionalKey(ResourceInputItems_10),
  NonAdditive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TopicCalculatedField_1" });

const SemanticEntityType_1 = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  SubTypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  TypeParameters: Schema.optionalKey(TypeParameters_1),
}).annotate({ identifier: "SemanticEntityType_1" });

const AggregationFunctionParameters_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "AggregationFunctionParameters_1" });

const NamedEntityDefinitionMetric_1 = Schema.Struct({
  Aggregation: Schema.optionalKey(NamedEntityAggType),
  AggregationFunctionParameters: Schema.optionalKey(
    AggregationFunctionParameters_1,
  ),
}).annotate({ identifier: "NamedEntityDefinitionMetric_1" });

const NamedEntityDefinition_1 = Schema.Struct({
  FieldName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  PropertyName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  PropertyRole: Schema.optionalKey(PropertyRole),
  PropertyUsage: Schema.optionalKey(PropertyUsage),
  Metric: Schema.optionalKey(NamedEntityDefinitionMetric_1),
}).annotate({ identifier: "NamedEntityDefinition_1" });

const TopicNamedEntity_1 = Schema.Struct({
  EntityName: Schema.String.check(Schema.isMaxCodePoints(256)),
  EntityDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  EntitySynonyms: Schema.optionalKey(ResourceInputItems_11),
  SemanticEntityType: Schema.optionalKey(SemanticEntityType_1),
  Definition: Schema.optionalKey(Schema.Array(NamedEntityDefinition_1)),
}).annotate({ identifier: "TopicNamedEntity_1" });

const DatasetMetadata_1 = Schema.Struct({
  DatasetArn: Schema.String,
  DatasetName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  DatasetDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  DataAggregation: Schema.optionalKey(DataAggregation),
  Filters: Schema.optionalKey(ResourceInputItems),
  Columns: Schema.optionalKey(Schema.Array(TopicColumn_1)),
  CalculatedFields: Schema.optionalKey(Schema.Array(TopicCalculatedField_1)),
  NamedEntities: Schema.optionalKey(Schema.Array(TopicNamedEntity_1)),
}).annotate({ identifier: "DatasetMetadata_1" });

export type AWSTopicProps = typeof AWSTopicPropsSchema.Type;

export const AWSTopicResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "topic",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AwsAccountId"], ["FolderArns"], ["TopicId"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/AwsAccountId", "/properties/TopicId"],
});

export const AWSTopicPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AwsAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(12),
        resourcePattern_2,
      ),
    ),
    ConfigOptions: Schema.optionalKey(TopicConfigOptions),
    CustomInstructions: Schema.optionalKey(CustomInstructions),
    DataSets: Schema.optionalKey(Schema.Array(DatasetMetadata)),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ),
    FolderArns: Schema.optionalKey(ResourceInputItems_12),
    Name: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_13),
    TopicId: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ),
    UserExperienceVersion: Schema.optionalKey(TopicUserExperienceVersion),
  }),
  AWSTopicResourceSchema,
);

export type AWSTopicOutputs = typeof AWSTopicOutputsSchema.Type;

export const AWSTopicOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  TopicId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
});

export type AWSTopicRequest = typeof AWSTopicRequestSchema.Type;

export const AWSTopicRequestSchema = Schema.Struct({
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  ConfigOptions: Schema.optionalKey(TopicConfigOptions),
  CustomInstructions: Schema.optionalKey(CustomInstructions),
  DataSets: Schema.optionalKey(Schema.Array(DatasetMetadata_1)),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  FolderArns: Schema.optionalKey(ResourceInputItems_12),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_13),
  TopicId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  UserExperienceVersion: Schema.optionalKey(TopicUserExperienceVersion),
});

/**
 * The AWSTopicResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTopicResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("topic"),
});

/**
 * The AWSTopicResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTopicResource<
  Props = AWSTopicProps,
> extends ResourceDeclaration<typeof AWSTopicResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTopicOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSTopicOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The TopicId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TopicId() {
    return this.readOutput(
      "TopicId",
      Schema.requiredKey(AWSTopicOutputsSchema.fields.TopicId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTopicOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTopicOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTopicDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTopicDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTopicResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTopicResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTopicResource(fields);
}

/**
 * The AWSTopic function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTopic = Effect.fn("AWSTopic")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTopicProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTopicPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTopicResourceTypeSchema, {
    propsSchema: AWSTopicPropsSchema,
    requestSchema: AWSTopicRequestSchema,
    outputsSchema: AWSTopicOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTopicResource = createAWSTopicDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
